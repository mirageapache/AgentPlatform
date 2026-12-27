# 記憶體與讀入速度實測：gemma4:12b

日期：2026-12-27。環境：M4 Pro、24 GB、Ollama 0.40.26（MLX 執行環境）、`think=false`。

記憶體取自 `ollama ps`，在每個請求**結束後**量測，生成當下的瞬間用量可能更高。抽查時與 `footprint` 量到的行程佔用大致相符。量測用的是一次性腳本，沒有保存在 repo。

## 記憶體

| 情境 | 並行數 | 剛載入 | 量到的最高值 |
|---|---|---|---|
| `num_ctx` 8192，重播 18 個實測題目 | 2（Ollama 自動選擇） | 7.7 GB | 13.5 GB |
| `num_ctx` 8192，21 個短請求 | 1 | 7.7 GB | 14.8 GB |
| `num_ctx` 16384，30 個短請求 | 1 | 7.7 GB | 14.7 GB |
| `num_ctx` 16384，接著 4 份 12,114 tokens 的長 prompt | 1 | — | 12.5 GB |

另外，full 模式第一次執行中斷後，`ollama ps` 顯示 14 GB（`num_ctx` 8192、Ollama 0.40.15）。

- 每個短請求（約 560 tokens）讓記憶體增加約 0.5 GB，累積到約 13.5–15 GB 後降下來一批，再重新累積。與輸出長短、串流、logprobs、工具定義沒有明顯關係。
- 推測是 Ollama 保留的 prompt 快取：紀錄檔可看到 `prefix_cache` 命中，但沒有記錄快取大小或清除時機，因此沒有直接證實。
- `OLLAMA_NUM_PARALLEL=1` 沒有降低最高值。
- `ollama serve --help` 沒有列出限制快取大小的設定。
- `num_ctx` 8192、並行 1 的那一輪原定 45 個請求，在第 22 個因下述錯誤中止，最高值只涵蓋前 21 個。

## 讀入與生成速度（`num_ctx` 16384，沒有快取可用）

| prompt tokens | 讀入時間 | 讀入速度 | 生成速度 |
|---|---|---|---|
| 12,114 | 53–54 秒 | 約 225 tokens/s | 31–36 tokens/s |

`num_ctx` 8192 時，約 5,800 tokens 的 prompt 整個請求約 25 秒（輸出 14–29 tokens），讀入速度相近。

紀錄檔顯示，開頭相同的 prompt 會重用已處理的部分，例如相同的 system prompt 與工具定義。多輪對話的實際等待時間沒有量測。

## 實測時發現的 Ollama 行為

輸出上限設為 16 tokens 時，有一次工具呼叫的 JSON 被截斷，Ollama 在串流中回傳錯誤（`invalid arguments in call to tool "search_notes": unexpected end of JSON input`），而不是正常結束。`ollama_client` 需要處理這種錯誤。

## 尚未量測

- 與 embedding 模型、whisper-server 同時執行時的記憶體。16384 那輪結束時，系統 swap 已用 2.7 GB，來源不明。
- 記憶體吃緊時，Ollama 會不會提早釋放快取。
