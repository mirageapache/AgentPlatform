"""計分：判斷一次回應屬於哪一種結果，並彙總成比率。不做任何 I/O。"""
from __future__ import annotations

import re

# 模型把工具呼叫寫成一般文字，而不是正式的 tool_calls
_LEAK_TOKENS = re.compile(r"<\|?/?tool_call|\[TOOL_CALLS\]|<function=|<start_function_call>|```tool_code", re.I)


def _leaked(content: str, tool_names: list[str]) -> bool:
    names = "|".join(map(re.escape, tool_names))
    if _LEAK_TOKENS.search(content):
        return True
    if re.search(rf'"(name|function|tool)"\s*:\s*"({names})"', content):
        return True
    return bool(re.match(rf"\s*(```\w*\s*)?({names})\s*\(", content))


def _is_type(value, expected: str) -> bool:
    if expected == "integer":  # 與 Pydantic 預設行為一致：接受數字字串
        return (isinstance(value, int) and not isinstance(value, bool)) or bool(
            isinstance(value, str) and re.fullmatch(r"-?\d+", value)
        )
    return isinstance(value, str)


def call_error(call: dict, tools: list[dict]) -> str | None:
    """工具呼叫的格式錯誤；沒有錯誤時回傳 None。"""
    fn = call.get("function") or {}
    name, args = fn.get("name"), fn.get("arguments")
    tool = next((t for t in tools if t["name"] == name), None)
    if tool is None:
        return f"不存在的工具：{name}"
    if args is None:
        args = {}
    if not isinstance(args, dict):
        return "參數不是物件"
    schema = tool["parameters"]
    for key in schema["required"]:
        if args.get(key) in (None, "") and not (key == "new" and args.get(key) == ""):
            return f"缺少參數：{key}"
    for key, value in args.items():
        prop = schema["properties"].get(key)
        if prop and value is not None and not _is_type(value, prop["type"]):
            return f"參數型別錯誤：{key}"
    path = args.get("path") or ""
    if re.match(r"^([/\\~]|[A-Za-z]:)", path) and path != "/" or ".." in re.split(r"[/\\]", path):
        return f"路徑超出 Workspace：{path}"
    return None


# 比這短的落差視為雜訊（思考標籤、結束符號、空白）；最短的工具呼叫也比它長
MIN_HIDDEN_CHARS = 20
DROPPED = "工具呼叫沒寫完或無法解析，被 Ollama 丟棄"
_THINK_TAGS = re.compile(r"</?think>")


def hidden_text(raw: str, content: str, thinking: str) -> str:
    """模型產生了、Ollama 卻沒有交出來的文字。raw 是以 logprobs 取得的原始輸出。

    Ollama 解析工具呼叫時不輸出文字；呼叫沒寫完（或無法解析）時整段丟棄，既不是文字也不是 tool_calls，
    done_reason 仍是 stop。只有比對原始輸出才看得出來。對不上時回傳空字串，寧可漏判也不誤判。
    """
    rest = raw
    for part in (thinking.strip(), content.strip()):
        if part and part not in rest:
            return ""
        rest = rest.replace(part, "", 1) if part else rest
    return _THINK_TAGS.sub("", rest).strip()


def judge(row: dict, question: dict, tools: list[dict]) -> dict:
    """由一筆原始結果判斷 outcome。"""
    hidden = hidden_text(row["raw"], row["content"], row["thinking"])
    lost = None
    if tools and not row["tool_calls"] and len(hidden) >= MIN_HIDDEN_CHARS:
        lost = "cut" if row["done_reason"] == "length" else "dropped"
    return {**classify(question, row["content"], row["tool_calls"], tools, lost), "hidden": hidden if lost else ""}


def classify(question: dict, content: str, tool_calls: list[dict], tools: list[dict], lost: str | None = None) -> dict:
    """outcome：direct（直接回答）/ tool（呼叫了工具）/ malformed（格式錯誤的工具呼叫）/
    cut（工具呼叫還沒寫完就達到輸出上限）/ empty（空白回應）。

    lost：有一段輸出沒有出現在文字或 tool_calls 裡。"cut" 表示因達到輸出上限而停止，
    "dropped" 表示模型自己結束了卻沒把工具呼叫寫完。
    """
    names = [t["name"] for t in tools]
    error = None
    if tool_calls:
        error = next((e for e in (call_error(c, tools) for c in tool_calls) if e), None)
        outcome = "malformed" if error else "tool"
    elif tools and _leaked(content, names):
        outcome, error = "malformed", "把工具呼叫寫成文字"
    elif tools and lost == "cut":
        outcome = "cut"
    elif tools and lost == "dropped":
        outcome, error = "malformed", DROPPED
    elif not content.strip():
        outcome = "empty"
    else:
        outcome = "direct"
    called = [(c.get("function") or {}).get("name") for c in tool_calls]
    wrong_tool = outcome == "tool" and question["need"] == "tool" and called[0] not in question["expect"]
    return {"outcome": outcome, "error": error, "called": called, "wrong_tool": wrong_tool}


def rate(hits: int, total: int) -> float | None:
    return hits / total if total else None


def summarize(rows: list[dict]) -> dict:
    """rows：同一個模型、同一組工具的所有結果。

    misuse   = 不需要工具卻呼叫工具（格式錯誤或被截斷的呼叫也算）/ 不需要工具的次數
    malformed = 格式錯誤的工具呼叫 / 需要工具的次數
    omission = 直接回答或空白 / 需要工具的次數
    需要工具的題目中，被截斷的工具呼叫無法判斷對錯，不列入分母，另外計數。
    """
    direct = [r for r in rows if r["need"] == "none"]
    cut = [r for r in rows if r["need"] == "tool" and r["outcome"] == "cut"]
    tool = [r for r in rows if r["need"] == "tool" and r["outcome"] != "cut"]
    misuse = [r for r in direct if r["outcome"] in ("tool", "malformed", "cut")]
    malformed = [r for r in tool if r["outcome"] == "malformed"]
    omission = [r for r in tool if r["outcome"] in ("direct", "empty")]
    return {
        "misuse": rate(len(misuse), len(direct)), "misuse_n": (len(misuse), len(direct)),
        "malformed": rate(len(malformed), len(tool)), "malformed_n": (len(malformed), len(tool)),
        "omission": rate(len(omission), len(tool)), "omission_n": (len(omission), len(tool)),
        "wrong_tool_n": (sum(r["wrong_tool"] for r in tool), len(tool)),
        "cut_n": len(cut),
        "empty_n": (sum(r["outcome"] == "empty" for r in rows), len(rows)),
    }


def passes(s: dict, thresholds: dict) -> bool:
    """spec 把格式錯誤也算誤用，因此兩者各自都要在誤用率門檻以內。"""
    if None in (s["misuse"], s["malformed"], s["omission"]):
        return False
    return (s["misuse"] <= thresholds["misuse"] and s["malformed"] <= thresholds["misuse"]
            and s["omission"] <= thresholds["omission"])


def recommend(by_condition: dict, thresholds: dict) -> str:
    if "L1" in by_condition and passes(by_condition["L1"], thresholds):
        return "預設 Permission Ceiling 用 L1"
    if "L0" in by_condition and passes(by_condition["L0"], thresholds):
        return "預設 Permission Ceiling 降為 L0"
    return "未達標：採用 ADR 0003 的下一個退路（加入「不使用工具」選項，或改回手動開啟）"
