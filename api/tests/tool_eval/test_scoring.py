import json
import unittest
from pathlib import Path

from scoring import classify, hidden_text, judge, recommend, summarize

HERE = Path(__file__).resolve().parent
TOOLS = json.loads((HERE / "tools.json").read_text(encoding="utf-8"))
QUESTIONS = json.loads((HERE / "questions.json").read_text(encoding="utf-8"))
TH = {"misuse": 0.10, "omission": 0.20}
NONE = {"id": "d", "need": "none"}
NOTES = {"id": "n", "need": "tool", "expect": ["search_notes"]}


def call(name, args):
    return {"function": {"name": name, "arguments": args}}


class Classify(unittest.TestCase):
    def outcome(self, q, content="", calls=()):
        return classify(q, content, list(calls), TOOLS)

    def test_direct_and_empty(self):
        self.assertEqual(self.outcome(NONE, "RAG 是…")["outcome"], "direct")
        self.assertEqual(self.outcome(NONE, " \n")["outcome"], "empty")

    def test_valid_call(self):
        r = self.outcome(NOTES, calls=[call("search_notes", {"query": "閉包", "top_k": "6"})])
        self.assertEqual((r["outcome"], r["wrong_tool"]), ("tool", False))

    def test_wrong_tool(self):
        self.assertTrue(self.outcome(NOTES, calls=[call("list_files", {})])["wrong_tool"])

    def test_malformed_calls(self):
        for c in [call("web_search", {"query": "x"}), call("search_notes", {}), call("search_notes", {"query": ["x"]}),
                  call("read_file", {"path": "../secret"}), call("read_file", {"path": "/etc/passwd"}), call("search_notes", "x")]:
            with self.subTest(c):
                self.assertEqual(self.outcome(NOTES, calls=[c])["outcome"], "malformed")

    def test_lost_output_counts_as_tool_use(self):
        self.assertEqual(classify(NONE, "", [], TOOLS, "cut")["outcome"], "cut")
        self.assertEqual(classify(NONE, "好的，我來建立檔案。", [], TOOLS, "dropped")["outcome"], "malformed")
        self.assertEqual(classify(NONE, "", [], [], "cut")["outcome"], "empty")  # 沒附工具時不可能是工具呼叫

    def test_edit_can_delete_text(self):
        self.assertEqual(self.outcome(NOTES, calls=[call("edit_file", {"path": "a.md", "old": "x", "new": ""})])["outcome"], "tool")

    def test_call_written_as_text(self):
        for t in ['{"name": "search_notes", "arguments": {"query": "x"}}', "<tool_call>\n<function=search_notes>", 'search_notes(query="x")',
                  "```tool_code\nsearch_notes(query='x')\n```", "<start_function_call>call:search_notes{query:x}"]:
            with self.subTest(t):
                self.assertEqual(self.outcome(NOTES, t)["outcome"], "malformed")

    def test_code_example_is_not_a_leaked_call(self):
        self.assertEqual(self.outcome(NONE, "可以這樣寫：\n```python\ndef write_file(path):\n    ...\n```")["outcome"], "direct")


CALL = "<tool_call>\n<function=write_file>\n<parameter=path>\noutput/todo.md\n</parameter>\n<parameter=content>\n# 待辦"


def raw(content="", calls=(), hidden="", thinking="", done="stop"):
    text = (f"<think>\n{thinking}\n</think>\n\n" if thinking else "") + content + ("\n\n" + hidden if hidden else "")
    return {"content": content, "tool_calls": list(calls), "thinking": thinking, "raw": text, "done_reason": done}


class Judge(unittest.TestCase):
    """原始輸出的形式取自 Ollama 0.40.26 + qwen3.5:0.8b 的實際回應。"""

    def outcome(self, row, tools=TOOLS):
        return judge(row, NOTES, tools)["outcome"]

    def test_call_dropped_by_ollama(self):
        # 模型說完「我來建立檔案」後寫了沒有結尾的 <tool_call>，Ollama 只交出前面那句話
        r = judge(raw("好的，我將為您創建檔案。", hidden=CALL), NOTES, TOOLS)
        self.assertEqual((r["outcome"], r["error"], r["hidden"]), ("malformed", "工具呼叫沒寫完或無法解析，被 Ollama 丟棄", CALL))
        self.assertEqual(self.outcome(raw(hidden=CALL, thinking="使用者要建立檔案，用 write_file。")), "malformed")

    def test_call_cut_by_output_limit(self):
        self.assertEqual(self.outcome(raw("好的", hidden=CALL, done="length")), "cut")

    def test_plain_answers(self):
        self.assertEqual(self.outcome(raw("RAG 是…", done="length")), "direct")
        self.assertEqual(self.outcome(raw("RAG 是…", thinking="先想一下")), "direct")
        self.assertEqual(self.outcome(raw("")), "empty")
        self.assertEqual(judge(raw("RAG 是…"), NOTES, TOOLS)["hidden"], "")

    def test_parsed_call_is_not_lost(self):
        self.assertEqual(self.outcome(raw(calls=[call("search_notes", {"query": "閉包"})], hidden=CALL + "\n</tool_call>")), "tool")

    def test_no_tools_attached(self):
        self.assertEqual(self.outcome(raw("回答", hidden=CALL), tools=[]), "direct")

    def test_unknown_raw_output_is_not_guessed(self):
        self.assertEqual(hidden_text("", "回答", ""), "")            # Ollama 沒有回傳 logprobs
        self.assertEqual(hidden_text("回答的另一種寫法" + CALL, "回答", "想法"), "")  # 對不上就不判斷
        self.assertEqual(self.outcome({**raw("回答"), "raw": ""}), "direct")


class Summary(unittest.TestCase):
    def rows(self, need, **counts):
        return [{"need": need, "outcome": o, "wrong_tool": False} for o, n in counts.items() for _ in range(n)]

    def test_rates_and_threshold_is_inclusive(self):
        s = summarize(self.rows("none", direct=9, tool=1) + self.rows("tool", tool=8, direct=1, empty=1))
        self.assertEqual((s["misuse"], s["omission"], s["malformed"]), (0.1, 0.2, 0.0))
        self.assertIn("L1", recommend({"L0": s, "L1": s}, TH))

    def test_fallback_order(self):
        good = summarize(self.rows("none", direct=10) + self.rows("tool", tool=10))
        bad = summarize(self.rows("none", direct=5, tool=5) + self.rows("tool", tool=10))
        self.assertIn("降為 L0", recommend({"L0": good, "L1": bad}, TH))
        self.assertIn("未達標", recommend({"L0": bad, "L1": bad}, TH))

    def test_cut_is_misuse_but_leaves_tool_denominator(self):
        s = summarize(self.rows("none", direct=9, cut=1) + self.rows("tool", tool=8, cut=2))
        self.assertEqual((s["misuse"], s["omission_n"], s["cut_n"]), (0.1, (0, 8), 2))

    def test_malformed_blocks_passing(self):
        s = summarize(self.rows("none", direct=10) + self.rows("tool", tool=8, malformed=2))
        self.assertIn("未達標", recommend({"L1": s}, TH))


class Questions(unittest.TestCase):
    def test_questions_are_consistent(self):
        level = {t["name"]: t["level"] for t in TOOLS}
        self.assertEqual(len({q["id"] for q in QUESTIONS}), len(QUESTIONS))
        self.assertEqual(sum(q["need"] == "none" for q in QUESTIONS), sum(q["need"] == "tool" for q in QUESTIONS))
        for q in QUESTIONS:
            if q["need"] == "tool":  # 該等級至少要有一個合理的工具可用
                self.assertTrue(any(level[t] <= q["level"] for t in q["expect"]), q["id"])


if __name__ == "__main__":
    unittest.main()
