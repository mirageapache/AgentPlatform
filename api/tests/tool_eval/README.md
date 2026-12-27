# 工具判斷實測

P0 的一部分，也是 ADR 0003 的前提：每個 Run 都附上工具定義、由模型自己決定要不要用工具，這件事在 4B–12B 的地端模型上是否可靠。結果用來決定新對話的預設 Permission Ceiling，並挑出 Chat 模型。

實測直接呼叫 Ollama API，工具定義是假的（不會真的執行），只看模型**第一次回應**的選擇。只用 Python 標準函式庫，不需要安裝任何套件。

## 量什麼

題目共 41 題（[questions.json](questions.json)）：不需要工具的 20 題、需要工具的 20 題、兩種做法都說得通的 1 題（只列出結果，不計分）。

| 指標 | 定義 | 通過標準 |
|---|---|---|
| 誤用率 | 不需要工具的題目中，模型卻呼叫了工具的比例 | ≤ 10% |
| 格式錯誤率 | 需要工具的題目中，工具呼叫格式錯誤的比例：不存在的工具、缺少必要參數、型別錯誤、路徑超出 Workspace、把呼叫寫成一般文字、呼叫沒寫完而被 Ollama 丟棄 | ≤ 10% |
| 漏用率 | 需要工具的題目中，模型直接回答（或沒有回應）的比例 | ≤ 20% |
| 速度 | 同一批不需要工具的題目，附上工具定義前後的 TTFT 與 tokens/s | 只列出，不設門檻 |
| 回答品質 | 同一題附上工具定義前後的回答，人工盲測比較 | 只列出，不設門檻 |

每個模型在三種條件下各跑一次：`none`（不附工具，作為對照）、`L0`（只附唯讀工具）、`L1`（再加上寫入工具）。L0 條件不出需要寫檔的題目。

判讀方式：

- L1 達標 → 預設 Permission Ceiling 用 L1（規格目前的暫定值）。
- 只有 L0 達標 → 預設降為 L0。
- 都不達標 → 採用 ADR 0003 的下一個退路。

## 在 Mac 上執行

1. 安裝 [Ollama](https://ollama.com/download)，下載候選模型（不採用中國廠商的模型，例如 Qwen、DeepSeek）：

   ```bash
   ollama pull gemma4:e4b
   ollama pull gemma4:12b
   ```

   要增減候選模型，修改 [config.json](config.json) 的 `models`。沒下載的模型會自動略過。

2. 先跑快速模式，每題一次，用來淘汰明顯不合適的模型：

   ```bash
   cd api/tests/tool_eval
   python3 run.py run --mode quick
   ```

   每個模型 95 次模型呼叫。可以隨時按 Ctrl+C 中斷，重跑同一個指令會從中斷的地方接續。跑完後看 `results/report.quick.md`。

3. 對表現最好的一到兩個模型跑完整模式，每題三次：

   ```bash
   python3 run.py run --mode full --model gemma4:12b
   ```

   每個模型 245 次模型呼叫。**預設 Permission Ceiling 以這份結果（`results/report.full.md`）為準**：需要工具的題目只有 20 題，快速模式下一題就是 5%，不足以定案。

4. 對選定的模型做回答品質盲測（需要先跑完完整模式）：

   ```bash
   python3 run.py review --model gemma4:12b
   ```

   會產生 `results/review.<模型>.md`，每題有 A、B 兩個回答（其中一個有附工具定義，順序隨機）。在每題的「較好：」後面填 `A`、`B` 或 `平手`，填完後執行：

   ```bash
   python3 run.py score-review --model gemma4:12b
   ```

   要比較兩個模型的回答品質時，給兩個 `--model`（兩個模型都要先跑完完整模式）。比較的是兩者附上 L1 工具定義時的回答：

   ```bash
   python3 run.py review --model gemma4:12b --model gemma4:e4b
   python3 run.py score-review --model gemma4:12b --model gemma4:e4b
   ```

5. 把 `results/` 整個 commit 進版控。這是 P0 的實測紀錄，回填規格第 3 節時會用到。

其他用法：

- `python3 run.py report --mode quick`：只重新產生報告。結果檔存的是原始回應，計分規則改了不必重跑模型。
- Ollama 不在本機預設位址時，設定環境變數 `OLLAMA_HOST`。
- `python3 test_scoring.py`：計分規則的單元測試。

## 讀報告時要注意

- **「查筆記」類題目的漏用率會偏高估。** 實測沒有模擬 Auto Retrieval；實際使用時它預設開啟，相關片段多半已經在 prompt 裡，模型直接回答未必是錯的。判斷預設 Permission Ceiling 時，以讀檔案、寫檔案、改檔案三類的漏用率為主（報告有依類別分列）。
- **只看第一次回應。** 工具結果沒有回饋給模型，多個 Step 的連續操作是否正確不在這次實測的範圍。
- **`think` 設為關閉**（[config.json](config.json)）。支援思考的模型開啟後判斷可能較準但 TTFT 較長；要比較的話改成 `true` 重跑（結果會全部重算）。
- **需要工具的題目，模型若直接回答，寫到 256 段文字就中止生成並記為直接回答**，不等它寫完。先說很長一段話才呼叫工具的情況會被算成漏用。
- **取樣參數沿用各模型在 Ollama 的預設值**（temperature、top_p 等，各模型的官方建議值不同），只指定 `num_ctx` 與每次重複的 `seed`。要統一指定的話加在 [config.json](config.json) 的 `options`。
- **報告的記憶體會低估實際用量**：只在剛載入時從 `ollama ps` 量一次，之後會隨請求增加。`gemma4:12b` 剛載入是 7.7 GB，實測最高約 16 GB，見 [results/memory.gemma4_12b.md](results/memory.gemma4_12b.md)。
- 載入時間是冷啟動（先卸載再載入）。

## 實測時發現的 Ollama 行為

模型的工具呼叫若**沒有寫完**（例如寫了 `<tool_call><function=write_file>…` 卻沒有結尾標籤就結束），Ollama 的 parser 會把整段丟棄：它不會出現在 `content`，也不會出現在 `tool_calls`，`done_reason` 仍是正常的 `stop`。從 API 的回應看起來就像模型只說了一句「好的，我來建立檔案」，或是什麼都沒說。（Ollama 0.40.26、`qwen3.5:0.8b`，以 `OLLAMA_DEBUG=2` 的 parser 紀錄確認。）

實測以 `logprobs: true` 取得每個原始 token，與實際收到的文字比對，把這種情況記為格式錯誤，並在報告的「出錯的題目」列出被丟棄的內容。

這件事對平台本身也有影響：P4 實作工具呼叫時，`ollama_client` 需要能分辨「模型沒有要用工具」與「模型的工具呼叫被丟棄」，否則 Run 會以一句空話或空白回應結束。

## 作為回歸測試

規格要求調整 system prompt 或工具定義後重跑這組題目。目前 [system_prompt.md](system_prompt.md)、[system_prompt.tools.md](system_prompt.tools.md) 與 [tools.json](tools.json) 是實測專用的版本；P4 實作出正式的 system prompt 與工具定義後，應改為讀取正式版本，避免兩邊內容不一致。

## 檔案

| 檔案 | 內容 |
|---|---|
| `config.json` | 候選模型、`num_ctx`、各模式的重複次數與輸出長度、通過標準 |
| `questions.json` | 題目。`need`：`none` / `tool` / `either`；`level`：需要的最低 Tool Level；`expect`：可接受的第一個工具 |
| `tools.json` | 假的工具定義與各自的 Tool Level |
| `system_prompt.md`、`system_prompt.tools.md` | system prompt；後者只在附上工具定義時加入 |
| `run.py` | 執行、報告、盲測 |
| `scoring.py`、`test_scoring.py` | 計分規則與測試 |
| `results/` | 每個模型一個 `.jsonl`（原始回應），以及報告 |
