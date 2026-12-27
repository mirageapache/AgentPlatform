# 記憶體與讀入速度實測：gemma4:12b

日期：2026-12-27。環境：M4 Pro、24 GB、Ollama 0.40.26（MLX 執行環境）、`think=false`。

記憶體取自 `ollama ps`，在每個請求**結束後**量測，生成當下的瞬間用量可能更高。抽查時與 `footprint` 量到的行程佔用大致相符。量測用的是一次性腳本，沒有保存在 repo。

## 記憶體

| 情境 | 並行數 | 剛載入 | 量到的最高值 |
|---|---|---|---|
| `num_ctx` 8192，重播 18 個實測題目 | 2（Ollama 自動選擇） | 7.7 GB | 13.5 GB |
| `num_ctx` 8192，21 個短請求 | 1 | 7.7 GB | 14.8 GB |
| `num_ctx` 16384，30 個短請求 | 1 | 7.7 GB | 14.7 GB |
| `num_ctx` 16384，與另外兩個服務同時執行（見下方） | 1 | — | 16.3 GB |
| `num_ctx` 16384，接著 4 份 12,114 tokens 的長 prompt | 1 | — | 12.5 GB |

另外，full 模式第一次執行中斷後，`ollama ps` 顯示 14 GB（`num_ctx` 8192、Ollama 0.40.15）。

- 每個短請求（約 560 tokens）讓記憶體增加約 0.5 GB，累積到約 13.5–16 GB 後降下來一批，再重新累積。與輸出長短、串流、logprobs、工具定義沒有明顯關係。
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

## 與 Embedding 模型、whisper-server 同時執行

`gemma4:12b`（`num_ctx` 16384）、`embeddinggemma`、`whisper-server`（`large-v3-turbo` q5 量化），`OLLAMA_NUM_PARALLEL=1`。Docker 沒有啟動，Chrome 與 VS Code 開著。只跑了一輪，系統數字是每個步驟結束後的取樣。

| 步驟結束後 | Chat 模型 | Embedding 模型 | whisper-server | 系統可用記憶體 | swap |
|---|---|---|---|---|---|
| 開始前 | — | — | — | 88% | 2.1 GB |
| whisper-server 啟動並辨識 8 段 | — | — | 0.82 GB | 84% | 2.1 GB |
| 載入 Chat 模型，30 個短請求 | 12.0 GB | — | 0.68 GB | 31% | 2.1 GB |
| 載入 Embedding 模型，向量化 467 塊 | 11.8 GB | 0.68 GB | 0.68 GB | 28% | 2.1 GB |
| 再生成一次 | 11.2 GB | 0.68 GB | 0.68 GB | 33% | 3.9 GB |
| 三者同時工作 | 11.3 GB | 0.68 GB | 0.69 GB | 34% | 4.2 GB |
| 再 30 個短請求 | 15.6 GB | 0.68 GB | 0.69 GB | 25% | 4.3 GB |
| 生成與向量化交替 | 14.4 GB | 0.68 GB | 0.69 GB | 34% | 4.3 GB |
| 全部關閉 | — | — | — | 83% | 4.3 GB |

- Chat 模型在最後 30 個短請求中最高到 **16.3 GB**，是目前量到的最高值；當時三者合計約 17.7 GB。
- 載入 Embedding 模型沒有把 Chat 模型擠出記憶體，之後生成不需要重新載入。
- swap 是整個系統的數字，無法判斷換出的是哪些程式。生成速度沒有因此下降。

| 工作 | 單獨執行 | 三者同時 |
|---|---|---|
| 生成 400 tokens | 40.0 tokens/s | 20.9 tokens/s |
| 向量化 467 塊 | 8.5 秒（第一次含載入為 14.9 秒） | 19.7 秒 |
| 辨識 8 段錄音 | 5.1 秒 | 6.9 秒 |

生成與向量化輪流執行時沒有切換成本，速度與單獨執行相近。

## 尚未量測

- Docker 啟動後（PostgreSQL、Redis、api、各 worker）的記憶體。
- 長時間使用、或同時處理長 prompt 時的記憶體。
- 記憶體吃緊時，Ollama 會不會提早釋放快取。
