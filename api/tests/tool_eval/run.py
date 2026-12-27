#!/usr/bin/env python3
"""P0 工具判斷實測（ADR 0003 的前提）。只用標準函式庫，Python 3.9 以上可執行。

  python3 run.py run --mode quick      跑實測（可中斷，重跑會接續）
  python3 run.py report --mode quick   重新產生報告
  python3 run.py review --model NAME   產生盲測檔：附工具前後的一般回答
  python3 run.py score-review --model NAME   統計盲測結果
  review 與 score-review 給兩個 --model 時，改為比較兩個模型的一般回答
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import platform
import random
import re
import statistics
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

from scoring import MIN_HIDDEN_CHARS, hidden_text, judge, passes, recommend, summarize

HERE = Path(__file__).resolve().parent
RESULTS = HERE / "results"
CONDITIONS = ["none", "L0", "L1"]
HOST = os.environ.get("OLLAMA_HOST", "http://localhost:11434").rstrip("/")
if not HOST.startswith("http"):
    HOST = "http://" + HOST


def load(name: str):
    text = (HERE / name).read_text(encoding="utf-8")
    return json.loads(text) if name.endswith(".json") else text.strip()


CONFIG, QUESTIONS, TOOLS = load("config.json"), load("questions.json"), load("tools.json")


# ── Ollama ──────────────────────────────────────────────

def request(path: str, body: dict | None = None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(HOST + path, data=data, headers={"Content-Type": "application/json"})
    return urllib.request.urlopen(req, timeout=900)


def api(path: str, body: dict | None = None) -> dict:
    with request(path, body) as res:
        return json.load(res)


def chat(body: dict, stop_after: int | None = None) -> dict:
    """串流呼叫 /api/chat，回傳完整內容與時間量測。

    stop_after：已經輸出這麼多段文字、卻還沒有工具呼叫時，視為直接回答並中止生成，
    不必等模型把整篇答案寫完。
    logprobs：只為了拿到每個原始 token。Ollama 會把沒寫完的工具呼叫整段丟棄，從 content 與 tool_calls 都看不到。
    """
    start = time.perf_counter()
    first, content, thinking, raw, calls, last, pieces = None, [], [], [], [], {}, 0
    with request("/api/chat", {**body, "stream": True, "logprobs": True}) as res:
        for line in res:
            if not line.strip():
                continue
            last = json.loads(line)
            if "error" in last:
                raise RuntimeError(last["error"])
            msg = last.get("message") or {}
            if first is None and (msg.get("content") or msg.get("tool_calls")):
                first = time.perf_counter() - start
            content.append(msg.get("content") or "")
            thinking.append(msg.get("thinking") or "")
            raw += [t.get("token") or "" for t in last.get("logprobs") or []]
            calls += msg.get("tool_calls") or []
            pieces += bool(msg.get("content"))
            if stop_after and pieces >= stop_after and not calls and not last.get("done"):
                break
    stopped = not last.get("done")
    if stopped and not (stop_after and pieces >= stop_after):
        raise RuntimeError("串流未完成就中斷")
    ev, ev_ns = last.get("eval_count") or 0, last.get("eval_duration") or 0
    return {
        "content": "".join(content), "tool_calls": calls, "thinking": "".join(thinking), "raw": "".join(raw),
        "ttft_s": round(first, 3) if first is not None else None,
        "total_s": round(time.perf_counter() - start, 3),
        "prompt_tokens": last.get("prompt_eval_count"), "output_tokens": ev,
        "tokens_per_s": round(ev / (ev_ns / 1e9), 1) if ev and ev_ns else None,
        "done_reason": "stopped_as_direct" if stopped else last.get("done_reason"),
    }


# ── 執行 ────────────────────────────────────────────────

def tools_for(condition: str) -> list[dict]:
    return [] if condition == "none" else [t for t in TOOLS if t["level"] <= condition]


def plan(mode: dict, has_tools: bool) -> list[tuple[int, str, dict]]:
    """none 只跑不需要工具的題目一次，作為品質與速度的對照。"""
    jobs = []
    for rep in range(1, mode["repeats"] + 1):
        for cond in CONDITIONS:
            if cond == "none" and rep > 1 or cond != "none" and not has_tools:
                continue
            for q in QUESTIONS:
                if q["need"] != "none" and (cond == "none" or q.get("level", "L0") > cond):
                    continue
                jobs.append((rep, cond, q))
    return jobs


def stop_after(q: dict, mode: dict) -> int | None:
    """需要工具的題目給足輸出上限，讓工具呼叫能寫完；模型若直接回答，寫到這個長度就中止。"""
    return mode["num_predict"] if q["need"] != "none" else None


def make_body(model: str, cond: str, q: dict, rep: int, mode: dict, thinking: bool) -> dict:
    """不需要工具的題目以 num_predict 限制長度（第一輪較長，供品質盲測使用）。"""
    answer = mode["first_num_predict"] if rep == 1 else mode["num_predict"]
    system = load("system_prompt.md")
    if cond != "none":
        system += "\n\n" + load("system_prompt.tools.md")
    body = {
        "model": model,
        "messages": [{"role": "system", "content": system}, {"role": "user", "content": q["text"]}],
        "options": {**CONFIG["options"], "seed": rep,
                    "num_predict": answer if q["need"] == "none" else CONFIG["tool_num_predict"]},
        "keep_alive": "10m",
    }
    if cond != "none":
        body["tools"] = [{"type": "function", "function": {k: t[k] for k in ("name", "description", "parameters")}}
                         for t in tools_for(cond)]
    if thinking:
        body["think"] = CONFIG["think"]
    return body


def digest(body: dict, stop: int | None) -> str:
    """題目、prompt、工具或參數一改，舊結果就不再採用。"""
    return hashlib.sha256(json.dumps([body, stop], sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:12]


def slug(model: str) -> str:
    return re.sub(r"[^\w.-]+", "_", model)


def result_path(model: str, mode: str) -> Path:
    return RESULTS / f"{slug(model)}.{mode}.jsonl"


def read_rows(path: Path) -> list[dict]:
    rows = []
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            try:
                rows.append(json.loads(line))
            except json.JSONDecodeError:
                pass  # 上次中斷時寫到一半的最後一行
    return rows


def judged(model: str, mode_name: str) -> tuple[dict | None, list[dict]]:
    """讀出一個模型的結果並計分。結果檔只存原始回應，計分規則改了不必重跑。"""
    by_id = {q["id"]: q for q in QUESTIONS}
    data = read_rows(result_path(model, mode_name))
    meta = next((r for r in data if r["type"] == "meta"), None)
    rows = [r for r in data if r["type"] == "result" and r["id"] in by_id]
    return meta, [{**r, **judge(r, by_id[r["id"]], tools_for(r["condition"]))} for r in rows]


def run_model(model: str, mode_name: str) -> None:
    mode = CONFIG["modes"][mode_name]
    try:
        show = api("/api/show", {"model": model})
    except urllib.error.HTTPError as e:
        if e.code == 404:
            print(f"\n略過 {model}：尚未下載，請先執行 ollama pull {model}")
            return
        raise
    caps = show.get("capabilities") or []
    print(f"\n== {model}（能力：{', '.join(caps)}）")
    if "tools" not in caps:
        print("   不支援 tools，只跑一般回答的對照組")

    path = result_path(model, mode_name)
    old = {(r["id"], r["condition"], r["repeat"]): r for r in read_rows(path) if r["type"] == "result"}
    jobs = []
    kept = []
    for rep, cond, q in plan(mode, "tools" in caps):
        body = make_body(model, cond, q, rep, mode, "thinking" in caps)
        prev = old.get((q["id"], cond, rep))
        if prev and prev["digest"] == digest(body, stop_after(q, mode)):
            kept.append(prev)
        else:
            jobs.append((rep, cond, q, body))
    if not jobs:
        print("   已全部完成")
        return
    if kept:
        print(f"   接續上次：已有 {len(kept)} 筆，還有 {len(jobs)} 筆")

    api("/api/generate", {"model": model, "keep_alive": 0, "stream": False})  # 先卸載，量到的才是完整的載入時間
    time.sleep(2)
    t0 = time.perf_counter()
    chat({"model": model, "messages": [{"role": "user", "content": "你好"}], "keep_alive": "10m",
          "options": {**CONFIG["options"], "num_predict": 1}})
    load_s = round(time.perf_counter() - t0, 1)
    ps = next((m for m in api("/api/ps")["models"] if m["name"] == model or m["model"] == model), {})
    meta = {"type": "meta", "model": model, "mode": mode_name, "capabilities": caps, "load_s": load_s,
            "size": ps.get("size"), "size_vram": ps.get("size_vram"), "ollama": api("/api/version")["version"],
            "machine": f"{platform.system()} {platform.machine()}", "options": CONFIG["options"], "think": CONFIG["think"],
            "model_defaults": " ".join((show.get("parameters") or "").split())}  # 取樣參數沿用模型在 Ollama 的預設值

    RESULTS.mkdir(exist_ok=True)
    began = time.perf_counter()
    with path.open("w", encoding="utf-8", newline="\n") as f:
        def write(row):
            f.write(json.dumps(row, ensure_ascii=False) + "\n")
            f.flush()
        write(meta)
        for r in kept:
            write(r)
        for i, (rep, cond, q, body) in enumerate(jobs, 1):
            stop = stop_after(q, mode)
            try:
                out = chat(body, stop)
            except (urllib.error.URLError, RuntimeError, TimeoutError, ConnectionError) as e:
                print(f"\n   {q['id']} {cond} 失敗，重試一次：{e}")
                time.sleep(3)
                out = chat(body, stop)
            row = {"type": "result", "id": q["id"], "need": q["need"], "condition": cond, "repeat": rep,
                   "digest": digest(body, stop), **out}
            write(row)
            verdict = judge(row, q, tools_for(cond))  # 只供進度顯示，報告會重新計分
            eta = (time.perf_counter() - began) / i * (len(jobs) - i) / 60
            print(f"\r   {i}/{len(jobs)}  {cond:<4} {q['id']} {verdict['outcome']:<9} 剩約 {eta:.0f} 分鐘   ", end="", flush=True)
    print()
    api("/api/generate", {"model": model, "keep_alive": 0, "stream": False})  # 卸載，避免影響下一個模型的記憶體


# ── 報告 ────────────────────────────────────────────────

def pct(value, n) -> str:
    return "—" if value is None else f"{value:.0%}（{n[0]}/{n[1]}）"


def median(rows: list[dict], key: str, digits: int = 1) -> str:
    vals = [r[key] for r in rows if r.get(key) is not None]
    return f"{statistics.median(vals):.{digits}f}" if vals else "—"


def models_with_results(mode_name: str) -> list[str]:
    """這個模式下所有已有結果的模型：先照 config.json 的順序，其餘排在後面。"""
    found = []
    for path in sorted(RESULTS.glob(f"*.{mode_name}.jsonl")):
        meta = next((r for r in read_rows(path) if r["type"] == "meta"), None)
        if meta:
            found.append(meta["model"])
    listed = [m for m in CONFIG["models"] if m in found]
    return listed + [m for m in found if m not in listed]


def report(mode_name: str) -> Path | None:
    by_id = {q["id"]: q for q in QUESTIONS}
    th = CONFIG["thresholds"]
    out = [f"# 工具判斷實測報告（{mode_name}）", "",
           f"通過標準：誤用率與格式錯誤率各 ≤ {th['misuse']:.0%}，漏用率 ≤ {th['omission']:.0%}。括號內為次數。", ""]
    if CONFIG["modes"][mode_name]["repeats"] == 1:
        out += ["> 每題只跑一次，只適合用來淘汰明顯不合適的模型，不作為定案依據。", ""]
    judge = ["## 判斷結果", "", "| 模型 | 工具範圍 | 誤用率 | 格式錯誤率 | 漏用率 | 選錯工具 | 截斷 | 空白回應 | 達標 |", "|---|---|---|---|---|---|---|---|---|"]
    cats = list(dict.fromkeys(q["category"] for q in QUESTIONS if q["need"] == "tool"))
    by_cat = ["## 漏用率（依題目類別）", "",
              "實測沒有模擬 Auto Retrieval。實際使用時它預設開啟，「查筆記」類的題目多半已有片段在 prompt 裡，直接回答未必是錯的；判斷預設 Permission Ceiling 時，讀檔案、寫檔案與改檔案的漏用率比較有代表性。", "",
              "| 模型 | 工具範圍 | " + " | ".join(cats) + " |", "|---|---|" + "---|" * len(cats)]
    speed = ["## 速度與記憶體", "", "速度取「不需要工具」的題目，三種條件的題目相同，可直接比較。TTFT 為第一個字（或工具呼叫）出現的時間。", "",
             "| 模型 | 條件 | prompt tokens | TTFT（秒） | tokens/s | 載入（秒） | 記憶體 |", "|---|---|---|---|---|---|---|"]
    advice, details, metas = ["## 建議", ""], [], []
    for model in models_with_results(mode_name):
        meta, rows = judged(model, mode_name)
        if not rows:
            continue
        metas.append(meta)
        expected = len(plan(CONFIG["modes"][mode_name], "tools" in meta["capabilities"]))
        summaries = {}
        for cond in CONDITIONS:
            part = [r for r in rows if r["condition"] == cond]
            if not part:
                continue
            base = [r for r in part if r["need"] == "none"]
            mem = f"{meta['size'] / 1e9:.1f} GB" if meta.get("size") else "—"
            speed.append(f"| {model} | {cond} | {median(base, 'prompt_tokens', 0)} | {median(base, 'ttft_s', 2)} | {median(base, 'tokens_per_s')} | {meta['load_s']} | {mem} |")
            if cond == "none":
                continue
            s = summaries[cond] = summarize(part)
            judge.append(f"| {model} | {cond} | {pct(s['misuse'], s['misuse_n'])} | {pct(s['malformed'], s['malformed_n'])} | {pct(s['omission'], s['omission_n'])} | "
                         f"{s['wrong_tool_n'][0]}/{s['wrong_tool_n'][1]} | {s['cut_n']} | {s['empty_n'][0]}/{s['empty_n'][1]} | {'✅' if passes(s, th) else '❌'} |")
            cells = []
            for cat in cats:
                sub = summarize([r for r in part if by_id[r["id"]]["category"] == cat])
                cells.append(pct(sub["omission"], sub["omission_n"]))
            by_cat.append(f"| {model} | {cond} | " + " | ".join(cells) + " |")
        if len(rows) < expected:
            advice.append(f"- **{model}**：尚未跑完（{len(rows)}/{expected}），先不下結論。")
        elif not summaries:
            advice.append(f"- **{model}**：不支援 tools。")
        else:
            advice.append(f"- **{model}**：{recommend(summaries, th)}。")
        details += detail(model, rows, by_id)
    if not metas:
        print("還沒有任何結果，請先執行 run")
        return None
    m = metas[-1]
    out += [f"環境：{m['machine']}、Ollama {m['ollama']}、{json.dumps(m['options'])}、think={json.dumps(m['think'])}", ""]
    path = RESULTS / f"report.{mode_name}.md"
    path.write_text("\n".join(out + judge + [""] + advice + [""] + by_cat + [""] + speed + [""] + ["## 出錯的題目", ""] + details) + "\n", encoding="utf-8")
    return path


def detail(model: str, rows: list[dict], by_id: dict) -> list[str]:
    lines = [f"### {model}", ""]
    if any(r["output_tokens"] and not r["raw"] for r in rows):
        lines += ["> 這個版本的 Ollama 沒有回傳 logprobs，偵測不到「被 Ollama 丟棄的工具呼叫」：這類回應會被算成漏用或空白回應。", ""]
    # 沒附工具時不會有工具呼叫，原始輸出應該與收到的文字一致；不一致代表比對方式不適用於這個模型
    odd = next((h for h in (hidden_text(r["raw"], r["content"], r["thinking"]) for r in rows if r["condition"] == "none")
                if len(h) >= MIN_HIDDEN_CHARS), None)
    if odd:
        lines += [f"> 這個模型沒附工具時也有沒交出來的輸出（`{' '.join(odd.split())[:60]}`），「被 Ollama 丟棄的工具呼叫」的判斷可能不準，請人工檢查下表中的格式錯誤。", ""]
    lines += ["| 工具範圍 | 題目 | 問題 | 次數 | 內容 |", "|---|---|---|---|---|"]
    found, either = {}, {}
    for r in rows:
        if r["condition"] == "none":
            if r["outcome"] == "empty":
                found.setdefault((r["condition"], r["id"], "空白回應"), []).append("")
            continue
        if r["need"] == "either":
            what = "、".join(map(str, r["called"])) or {"direct": "直接回答"}.get(r["outcome"], r["outcome"])
            either.setdefault((r["condition"], r["id"]), []).append(what)
            continue
        bad = None
        if r["outcome"] == "malformed":
            bad = "格式錯誤"
        elif r["outcome"] == "cut":
            bad = "誤用（工具呼叫未寫完）" if r["need"] == "none" else "截斷"
        elif r["outcome"] == "empty":
            bad = "空白回應"
        elif r["need"] == "none" and r["outcome"] == "tool":
            bad = "誤用"
        elif r["need"] == "tool" and r["outcome"] == "direct":
            bad = "漏用"
        elif r["wrong_tool"]:
            bad = "選錯工具"
        if bad:
            note = r["error"] or "、".join(map(str, r["called"]))
            if r["hidden"]:  # 被丟棄的原始輸出，看得出模型原本想呼叫什麼
                note = (note + "：" if note else "") + "`" + " ".join(r["hidden"].split())[:60].replace("`", "'") + "`"
            found.setdefault((r["condition"], r["id"], bad), []).append(note)
    for (cond, qid, bad), notes in sorted(found.items()):
        text = by_id[qid]["text"].replace("|", "\\|")
        note = "；".join(sorted({n for n in notes if n})).replace("|", "\\|")
        lines.append(f"| {cond} | {qid} {text[:40]} | {bad} | {len(notes)} | {note} |")
    if not found:
        lines.append("| — | 沒有 | | | |")
    lines.append("")
    for (cond, qid), choices in sorted(either.items()):
        lines.append(f"- 兩種做法皆可的題目 {qid}（{cond}）：{'；'.join(choices)}")
    return lines + [""]


# ── 品質盲測 ────────────────────────────────────────────

def first_rows(model: str) -> dict:
    return {(r["id"], r["condition"]): r for r in judged(model, "full")[1] if r["repeat"] == 1}


def pairs(model: str, other: str | None = None):
    """同一題的兩個回答。只給 model：附工具前後；再給 other：兩個模型，都附上 L1 的工具定義。"""
    rows, others = first_rows(model), first_rows(other) if other else {}
    for q in QUESTIONS:
        a = rows.get((q["id"], "L1" if other else "none"))
        b = (others if other else rows).get((q["id"], "L1"))
        if q["need"] == "none" and a and b and a["outcome"] == b["outcome"] == "direct":
            seed = f"{model}:{other}:{q['id']}" if other else f"{model}:{q['id']}"
            swap = random.Random(seed).random() < 0.5  # 順序固定但不寫在檔案裡
            yield q, (b, a) if swap else (a, b), swap


def review_path(model: str, other: str | None) -> Path:
    return RESULTS / f"review.{slug(model)}{'-vs-' + slug(other) if other else ''}.md"


def review(model: str, other: str | None = None) -> None:
    path = review_path(model, other)
    if path.exists():
        sys.exit(f"{path.name} 已存在，為避免蓋掉已填的答案，請先移走或刪除")
    items = list(pairs(model, other))
    if not items:
        sys.exit("沒有可比較的回答，請先用 --mode full 跑完這個模型")
    what = f"A 與 B 分別是 {model} 與 {other} 的回答（都附上工具定義）" if other else "A 與 B 其中一個有附工具定義"
    out = [f"# 一般回答品質盲測：{model}" + (f" 與 {other}" if other else ""), "",
           f"{what}，順序隨機。每題在「較好：」後面填 A、B 或 平手。", ""]
    for q, (a, b), _ in items:
        out += [f"## {q['id']} {q['text']}", "", "較好：", "", "### A", "", a["content"].strip(), "", "### B", "", b["content"].strip(), "", "---", ""]
    path.write_text("\n".join(out), encoding="utf-8")
    print(f"已產生 {path}（{len(items)} 題），填完後執行 score-review")


def score_review(model: str, other: str | None = None) -> None:
    text = review_path(model, other).read_text(encoding="utf-8")
    second, first = (f"{other} 較好", f"{model} 較好") if other else ("有附工具較好", "沒附工具較好")
    tally = {second: 0, first: 0, "平手": 0, "未填": 0}
    for q, _, swap in pairs(model, other):
        found = re.search(rf"^## {q['id']} .*?^較好：[ \t]*(\S*)", text, re.S | re.M)
        ans = found.group(1).upper() if found else ""
        if ans in ("A", "B"):
            tally[second if (ans == "A") == swap else first] += 1
        else:
            tally["平手" if ans == "平手" else "未填"] += 1
    print((f"{model} 與 {other}" if other else model) + "：" + "、".join(f"{k} {v}" for k, v in tally.items()))


def main() -> None:
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("command", choices=["run", "report", "review", "score-review"])
    p.add_argument("--mode", choices=list(CONFIG["modes"]), default="quick")
    p.add_argument("--model", action="append", help="只跑指定的模型，可重複；預設為 config.json 的全部模型")
    a = p.parse_args()
    if a.command in ("review", "score-review"):
        if not a.model or len(a.model) > 2:
            p.error("請用 --model 指定一個模型，或指定兩個模型來互相比較")
        return (review if a.command == "review" else score_review)(*a.model)
    if a.command == "run":
        try:
            api("/api/version")
        except (urllib.error.URLError, ConnectionError) as e:
            sys.exit(f"連不到 Ollama（{HOST}）：{e}")
        try:
            for model in a.model or CONFIG["models"]:
                run_model(model, a.mode)
        except KeyboardInterrupt:
            print("\n已中斷，重跑同一個指令會接續")
        except (urllib.error.URLError, RuntimeError, TimeoutError, ConnectionError) as e:
            print(f"\n中止：{e}\n重跑同一個指令會接續")
    path = report(a.mode)
    if path:
        print(f"\n報告：{path}")


if __name__ == "__main__":
    main()
