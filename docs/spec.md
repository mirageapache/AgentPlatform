# Agent 平台｜系統規劃書 v0.16

> 術語定義見根目錄 [`CONTEXT.md`](../CONTEXT.md)；重大架構決策見 [`docs/adr/`](./adr/)；版本變更紀錄見 [`spec-changelog.md`](./spec-changelog.md)。

**閱讀方式**

- 第 1–4 節是總覽：要做什麼、系統由哪些概念組成、起步時的架構長什麼樣。
- 第 5 節依開發階段（P0–P6）說明每一階段要加入的功能與機制。**實作某一階段時，只需要讀該階段與它之前的內容。**
- 第 6 節是完整參考（最終的服務拓撲、API、資料表、前端），實作時查閱用。

## 1. 目標與範圍

**目標**：基於 Ollama 提供之模型，搭配自建 Vue 3 前端與 FastAPI 後端，實作 ChatGPT / Claude 的網頁應用，並藉此學習地端模型的架設、串接與維運。

**三大功能**

1. 多模態對話
2. 知識庫 + RAG（第一個 Knowledge Source 為 DevNote 開發筆記庫）
3. 多步驟工作：模型在對話中自行判斷是否需要工具，在該對話的 Workspace 內搜尋筆記、讀寫檔案、執行程式，並可在使用者開啟後上網查證資料

**非目標（v1 不做）**：多人協作、商業化、行動 App、模型微調、雲端部署。

**設計原則**：單機優先；模型層可抽換（只依賴 Ollama 與 STT 服務的 HTTP API）；所有 agent 動作可追蹤、可中斷、可人工核准；模型與資料留在本機，預設不連網。

## 2. 核心概念

整個系統只有四個核心概念，其餘都是它們的延伸。

| 概念 | 一句話 | 例子 |
|---|---|---|
| **Conversation** | 使用者與助理之間的一串訊息 | 側邊欄裡的一筆對話 |
| **Run** | 為了回應一則 user 訊息、產生一則 assistant 回覆的完整過程 | 「幫我整理 Docker 筆記」從送出到回覆完成 |
| **Step** | Run 中的一個單位：一次模型呼叫，或一次工具呼叫 | 呼叫模型 → 呼叫 `search_notes` → 再呼叫模型 |
| **Workspace** | `workspace/` 下一個具名資料夾，agent 唯一能讀寫檔案的範圍；每個對話都綁定一個 | `workspace/20261225-a1b2/` |

```mermaid
erDiagram
    WORKSPACE ||--o{ CONVERSATION : "綁定（每個對話一個，第一則訊息後鎖定）"
    CONVERSATION ||--o{ MESSAGE : "包含"
    CONVERSATION ||--o{ ATTACHMENT : "擁有"
    CONVERSATION ||--o{ RUN : "每則 user 訊息觸發一個"
    RUN ||--|{ STEP : "由一或多個組成"
    RUN ||--o{ ARTIFACT : "產生"
    WORKSPACE ||--o{ ARTIFACT : "存放"
    WORKSPACE ||--o{ ALLOWLIST_RULE : "設定"
```

**對話沒有模式之分**（ADR 0002、ADR 0003）：

- **每個對話都綁定一個 Workspace**。建立對話時自動建立，不需要使用者選擇；想沿用既有的 Workspace 時可以手動指定（見 P4）。
- **每個 Run 由模型自行判斷要不要使用工具**，使用者不需要切換「聊天」與「agent」模式：
  - 不需要工具：直接回答，Run 只有一個 Step（一次模型呼叫）。
  - 需要工具：Run 有多個 Step，模型呼叫工具、在 Workspace 中產出檔案。
- 模型能使用哪些工具，由對話的 Permission Ceiling 決定；連網的工具另外由 Web Access 開關控制（P6）。
- P1–P3 還沒有工具，所有 Run 都只有一個 Step；Workspace 與工具從 P4 開始加入。

**與工具相關的延伸概念**（P4、P5 才會用到）

- **Tool Level**：工具依危險程度分為 L0（唯讀）、L1（寫入 Workspace）、L2（執行程式）。等級屬於工具本身。
- **Permission Ceiling**：對話層級的設定，代表允許使用的最高 Tool Level；超過上限的工具不會提供給模型。
- **Approval**：使用者對單一工具呼叫的放行或拒絕。
- **Allowlist Rule**：「工具 + Workspace 內路徑 glob」，設定在 Workspace 上，符合者免核准；L2 永遠不能列入。
- **Artifact**：某個 Run 在 Workspace 中新增或修改的檔案。
- **Web Access**（P6）：對話層級的開關，預設關閉；開啟後模型才能搜尋與讀取網頁。

## 3. 模型與硬體策略

| 角色 | 用途 | 選型原則 |
|---|---|---|
| Chat 模型 | 對話、RAG 回答、agent 規劃 | 4B–12B 量化，需支援 tool calling。預設 `gemma4:e4b`；`gemma4:12b` 為可選的備用模型（見「P0 實測結果」） |
| Vision 模型 | 圖片理解 | 由 Chat 模型兼任，不另外載入模型；含圖片的訊息建議使用 `gemma4:12b`（見「P0 實測結果」） |
| Embedding 模型 | RAG 向量化 | 小型專用模型，全系統只用一個。暫定 `embeddinggemma`（768 維，見「P0 實測結果」） |
| STT 模型 | 語音轉文字 | Whisper 系列，需支援中英混合。暫定 `large-v3-turbo`（q5 量化，見「P0 實測結果」），備用候選為 Breeze ASR 25（尚未實測） |

- 不採用中國廠商的模型（例如 Qwen、DeepSeek、bge），適用於所有角色。
- 24GB 統一記憶體，Ollama 回報 GPU 可用約 17.8GB。原訂模型加 KV cache 控制在 10–12GB 內，但 `gemma4:12b` 實測最高用到 16.3GB，記憶體預算以 17GB 計。
- 同時載入多個模型會吃記憶體。Ollama 會依 `OLLAMA_KEEP_ALIVE` 卸載閒置模型，P0 實測中 Chat 與 Embedding 模型可以同時留在記憶體，兩個 Chat 模型則不行。
- 型號不寫死在程式：設定檔提供初值，Chat 模型由使用者在 `/settings` 管理（ADR 0004）。
- **模型能力標記**：每個 Chat 模型標記 `tools`、`vision` 能力，初值取自 Ollama 回報的能力，可在 `/settings` 修改（見 P1「模型管理」）。選用不具備 `tools` 能力的模型時，Run 不提供工具定義、只做一次模型呼叫，前端在模型選單上標示；含圖片的訊息只能選擇具備 `vision` 能力的模型。
- **Embedding 模型全系統唯一**：寫在設定檔，目前使用的模型與維度記錄在 `system_meta`。更換模型時，知識庫與所有附件片段一律重算。
- Ollama 裝在 macOS 本機（才能用 Metal GPU），其餘服務走 Docker。
- Ollama 不提供語音轉文字，STT 另以 whisper.cpp 的 `whisper-server` 跑在 macOS 本機（同樣能用 Metal）。它會常駐載入模型，不像 Ollama 會自動卸載，需把它的記憶體算進預算（`large-v3-turbo` q5 量化版實測約 0.8GB）。

**P0 實測結果（`gemma4:12b`，2026-12-27）**

原始資料與報告在 `api/tests/tool_eval/results/`。

| 項目 | 結果 |
|---|---|
| 能力標記 | `tools`、`vision` 皆已實測 |
| 工具判斷（L1） | 誤用 0/60、格式錯誤 0/59、漏用 4/59（7%），達標 |
| 工具判斷（L0） | 誤用 0/60、格式錯誤 0/39、漏用 7/39（18%），達標但接近 20% 的門檻 |
| 附上工具定義的影響 | 生成速度約 30 tokens/s，幾乎不變；20 題盲測為有附較好 3、沒附較好 3、平手 14 |
| 記憶體 | 剛載入 7.7GB，隨請求累積到約 13.5–16GB 後回落；`num_ctx` 8192 與 16384、並行數 1 與 2 的最高值相近 |
| 讀入速度 | 沒有快取可用時約 225 tokens/s：12k tokens 的 prompt 要等約 54 秒才開始回答 |

- **`num_ctx` 以 16384 為目標**：單獨執行時記憶體放得下，與 embedding 模型、whisper-server 同時執行也放得下（見下方）。
- 以上是 `gemma4:12b` 的結果；之後與 `gemma4:e4b` 比較，預設 Chat 模型改為 `gemma4:e4b`（見「`gemma4:e4b` 與 `gemma4:12b` 的比較」）。
- **prompt 長度的主要限制是讀入時間**，不是記憶體。開頭與前次相同的部分可以重用快取，因此不變的內容應放在前面。
- 工具判斷只測了模型的第一次回應，多個 Step 的穩定度要到 P4 驗證。

**P0 實測結果（STT，2026-12-27）**

紀錄在 `api/tests/stt_eval/README.md`。樣本是一位語者的 8 句中英夾雜句子（17 個技術名詞）。

| 項目 | 結果（`large-v3-turbo` q5 量化，574MB） |
|---|---|
| 速度 | 每段 7–10 秒的錄音約 0.7 秒 |
| 技術名詞 | 17 個中對 13–14 個；Docker Compose、PostgreSQL 每次都錯 |
| 簡繁 | 不給 initial prompt 時 8 句有 2 句輸出簡體；給繁體 prompt 後全部是繁體 |
| whisper-server 記憶體 | 約 0.8GB |

- 未量化的 `large-v3-turbo`（1.6GB）沒有明顯較好，因此採用量化版。
- 在 initial prompt 放入名詞清單只修正了少數錯誤。
- **備用候選：Breeze ASR 25**（聯發科，Apache 2.0，尚未下載與實測）。以 Whisper large-v2 微調，針對台灣華語與中英夾雜；開發者公布的中英夾雜測試（ASCEND-MIX）錯誤率為 16.38%，Whisper large-v3 為 25.13%。
  - 有 whisper.cpp 可用的 ggml 格式，預期只需更換模型檔與設定檔。ggml 檔由第三方轉換，也可以用官方模型自行轉換。
  - q5 量化版約 1.1GB，大於目前的 574MB；採用前以 P0 的同一份稿子比較技術名詞、速度與記憶體。

**P0 實測結果（Embedding，2026-12-27）**

紀錄在 `api/tests/rag_eval/README.md`。語料是當時本機的 DevNote（舊版，11 篇筆記，切成 228 塊），題目 36 題，只用向量檢索。

| 模型 | 第 1 名命中 | recall@5 | 可讀入長度 | 記憶體 |
|---|---|---|---|---|
| `embeddinggemma`（768 維） | 34/36 | 35/36 | 2,048 tokens | 0.68GB |
| `nomic-embed-text-v2-moe`（768 維） | 31/36 | 35/36 | 512 tokens | 0.59GB |
| `granite-embedding:278m`（768 維） | 29/36 | 34/36 | 512 tokens | 0.18GB |

- 採用 `embeddinggemma`：另外兩個模型超過 512 tokens 就截斷，容不下 P3 所訂的切塊長度。
- 228 塊的向量化約 5 秒。
- 以上是在舊版的 DevNote 上比較的。更新到 19 篇（467 塊）後重跑 `embeddinggemma`，第 1 名命中 33/36、recall@5 35/36，結果幾乎不變。題目補到 81 題後為 70/81、78/81；加上模型建議的查詢與文件前綴為 72/81、80/81，是否加前綴留到 P3 確認。
- 題目偏簡單，三者的 recall@5 都接近滿分，這次的結果不能當作 P3 的基準值。

**P0 實測結果（同時執行，2026-12-27）**

紀錄在 `api/tests/tool_eval/results/memory.gemma4_12b.md`。`gemma4:12b`（`num_ctx` 16384）、`embeddinggemma`、whisper-server 同時載入，Docker 沒有啟動。

| 項目 | 結果 |
|---|---|
| 記憶體 | 三者合計最高約 17.7GB；系統可用記憶體最低 25%，swap 增加約 2.2GB |
| 模型切換 | Chat 與 Embedding 模型可以同時留在記憶體，輪流使用不需要重新載入 |
| 生成速度 | 單獨 40 tokens/s；與向量化、語音辨識同時進行時 21 tokens/s |
| 向量化 467 塊 | 單獨 8.5 秒；同時進行時 19.7 秒 |
| 語音辨識 8 段 | 單獨 5.1 秒；同時進行時 6.9 秒 |

- **放得下，但很緊**：Docker 的服務還沒算進去。P1 建立服務後要重測，並限制 Docker Desktop 的記憶體上限。
- 生成與向量化同時進行時，兩者都慢約一半，因此知識庫 ingest 必須先取得推論名額，且優先序最低。

**P0 實測結果（Vision，2026-12-27）**

紀錄在 `api/tests/vision_eval/README.md`。以 `gemma4:12b` 回答 9 張電腦畫面截圖的 15 個問題。

| 項目 | 結果 |
|---|---|
| 正確率 | 15 題中 13 題正確、1 題部分正確、1 題錯誤；涵蓋錯誤訊息、程式碼、表格、架構圖、長條圖、文字抄錄、介面截圖 |
| 圖片佔用的 context | 依圖片大小約 130–1,100 tokens；1920×1080 以上都是約 1,100 tokens |
| 讀入時間 | 0.7–4.7 秒；對同一張圖繼續提問時約 0.1 秒 |

- Chat 模型同時擔任 Vision 模型，不另外載入模型。
- 同一批題目 `gemma4:e4b` 只有 8 題正確、2 題部分正確、5 題錯誤，含圖片的訊息建議使用 `gemma4:12b`。
- 錯誤的一題是 1920×1080 畫面角落的小字，模型把版本號讀錯，而且沒有表示看不清楚；同一段文字裁切成小圖時讀得正確。
- 照片、手寫與翻拍沒有測。

**P0 實測結果（`gemma4:e4b` 與 `gemma4:12b` 的比較，2026-12-27）**

紀錄在 `api/tests/tool_eval/results/compare.gemma4_e4b.md`。

| 項目 | `gemma4:12b` | `gemma4:e4b` |
|---|---|---|
| 工具判斷：誤用率、格式錯誤率（L1） | 0/60、0/59 | 0/60、0/60 |
| 工具判斷：漏用率（L0 / L1，門檻 20%） | 18% / 7% | 15% / 18% |
| 其中寫檔案的漏用（L1） | 0/14 | 4/15 |
| 一般回答盲測（20 題，使用者評分） | 5 題較好 | 5 題較好（9 題平手、1 題未填） |
| 圖片理解（15 題） | 13 題正確 | 8 題正確 |
| 生成速度 | 30–40 tokens/s | 65–91 tokens/s |
| 讀入約 12k tokens 的 prompt | 54 秒 | 12 秒 |
| 記憶體最高值 | 16.3GB | 16.4GB |

- **預設 Chat 模型的初值為 `gemma4:e4b`**（使用者可在 `/settings` 更換，見 P1「模型管理」）：一般回答品質相當，生成快約 2 倍、讀入長 prompt 快約 4 倍，緩解了 prompt 讀入時間的限制。
- **`gemma4:12b` 為可選的備用模型**，定位是需要較深入思考或較高可靠度時使用：圖片理解與寫檔案的工具判斷實測較好；一般回答的盲測則沒有差別，`think` 模式也還沒有實測。
- 兩個模型的記憶體最高值相同，無法同時留在記憶體；切換模型時需要重新載入（約 4 秒）。
- `gemma4:e4b` 在 L1 仍達標，新對話的預設 Permission Ceiling 維持 L1，但漏用率離門檻很近。

## 4. 架構總覽

### 4.1 起步架構（P1）

P1 只需要以下服務。其餘服務在後續階段才加入（見 4.2）。

```mermaid
flowchart LR
    spa["Vue 3 SPA"]

    subgraph docker["Docker"]
        api["FastAPI api"]
        redis[("Redis<br/>(佇列 / 事件 Streams / 推論名額)")]
        worker["Celery worker<br/>(runs 佇列)"]
        beat["Celery beat<br/>(失聯回收)"]
        pg[("PostgreSQL + pgvector")]
    end

    subgraph host["macOS host"]
        ollama["Ollama"]
    end

    spa -- "POST 送出訊息 / GET SSE 訂閱" --> api
    api -- "排入 Run" --> redis
    redis --> worker
    worker -- "發布 Run 事件" --> redis
    redis -- "訂閱 Run 事件" --> api
    worker -- "HTTP（推論）" --> ollama
    api -- "HTTP（模型管理）" --> ollama
    api --> pg
    worker --> pg
    beat -- "排入定期工作" --> redis
```

一則訊息的路徑：前端 `POST` 訊息 → api 存入 DB、建立 Run 並排入佇列 → worker 呼叫 Ollama，把 token 等事件寫入 Redis Stream → api 讀取 stream，以 SSE 推給前端。

容器內以 `OLLAMA_BASE_URL=http://host.docker.internal:11434` 連到本機 Ollama。

### 4.2 各階段加入的元件

| 階段 | 新增服務 / 元件 | 原因 |
|---|---|---|
| P1 | db、redis、api、`worker`（`runs`）、beat；Ollama | 對話骨架與 Run 執行模型 |
| P2 | `worker-attachments`（`attachments` 佇列）、whisper-server（本機）、`data/uploads/` | 文件解析、語音輸入 |
| P3 | `worker-ingest`（`ingest` 佇列）、`data/kb/`、folder 類型 Source 的唯讀掛載 | 知識庫同步與 embedding |
| P4 | `workspace/` 掛載（api 唯讀、worker 讀寫） | Workspace 與 L0 工具 |
| P5 | `sandbox` 服務與 `sandbox` 網路 | L2 程式執行 |
| P6 | `egress` 服務與 `egress` 網路 | 連網搜尋與讀取網頁 |

完整的最終拓撲、掛載與網路劃分見第 6.1 節。

## 5. 依階段的功能規格

每個階段列出：要做的功能、該階段才需要的機制、驗收條件。時間為粗估。

### P0 模型實測（約 1 週）

- 安裝 Ollama 與 whisper.cpp，實測 4B–12B 模型的記憶體、速度、vision、tool calling、embedding，以及 Whisper 各尺寸的中英混合辨識率與速度。
- **工具判斷實測**（ADR 0003 的前提）：準備一組混合題目，需要工具與不需要工具的各半，以假的工具定義直接呼叫 Ollama API（不需要先實作工具）。量測三件事：
  - 誤用率：不需要工具卻呼叫工具，或輸出格式錯誤的工具呼叫。
  - 漏用率：需要工具卻直接回答。
  - 附上工具定義前後，一般回答的品質與速度是否變差。
- **驗收**：決定模型清單與能力標記（含 STT 模型）、`num_ctx`，回填第 3 節；量出工具判斷的誤用率與漏用率，據此決定新對話的預設 Permission Ceiling（見 P4）。

### P1 對話骨架與 Run 執行模型（2–3 週）

這是之後所有功能的地基。

**對話功能**

- 串流、停止、重新生成、編輯後重送、自動產生標題、中途切換模型（下一個 Run 生效）。
- 新對話使用預設 Chat 模型，可在 `ModelPicker` 改用其他已啟用的 Chat 模型（例如 `gemma4:12b`）。預設 Chat 模型由使用者在 `/settings` 設定，初值為 `gemma4:e4b`。
- 輸出為 Markdown 富文字、程式碼區塊、表格、Mermaid 圖。不自動載入外部圖片（見 6.4「外部資源」）。

**Run 執行模型**

- 每則 user 訊息觸發一個 Run。**一個對話同時只能有一個進行中的 Run**（DB 以部分唯一索引保證），進行中時送出新訊息會回 409。
- Run 一律由 worker 執行，不在 api 的請求生命週期內。執行過程的事件寫入 Redis Streams（每個 Run 一個 stream），api 的 `GET /api/runs/{id}/events` 讀取該 stream 並轉為 SSE，支援 `Last-Event-ID` 接續；重新整理頁面後可以繼續訂閱進行中的 Run。
- **取消**：只有 `POST /api/runs/{id}/cancel` 會取消 Run（並中止對 Ollama 的請求）；客戶端斷線不會中止 Run。

Run 流程（P1 版本，之後的階段會在第 2、4 步加入檢索與工具）：

1. 存 user 訊息，建立 Run（`queued`）並排入 `runs` 佇列；worker 取得後轉為 `running`（見「Run 的狀態轉換」）
2. 組 prompt：system + 歷史，依 token 預算截斷最舊的訊息（見「Prompt 的順序與快取」）
3. 取得推論名額，串流呼叫 Ollama
4. 將 token 等事件發布到 Redis Stream
5. 完成後存 assistant 訊息與耗時、tokens/s，第一個 Run 完成後產生標題

**Prompt 的順序與快取**

Ollama 會重用與前一次請求開頭相同的部分，只重新讀入不同之處以後的內容。讀入速度有限（`gemma4:e4b` 約 1,050 tokens/s、`gemma4:12b` 約 225 tokens/s），因此 prompt 的原則是**不變的內容放前面，每回合會變的內容放最後**。P0 實測見 `api/tests/tool_eval/results/prompt-order.md`。

完整的順序（各階段加入的部分標在後面）：

1. system prompt 與工具定義（工具定義 P4）
2. 全文附件（P2）
3. 歷史訊息
4. 這一回合的現在時間、知識庫片段（P3）與 user 訊息

- **system prompt 不放每回合會變的內容**（例如現在的時間），一律放在最後一則 user 訊息（見「現在時間與即時資訊」）。
- **現在時間與知識庫片段只放在這一回合**，不留在歷史中；歷史裡的 user 訊息只保留使用者的原文。
- **截斷歷史時一次多截一些**：超過 token 預算時，從最舊的訊息開始截到預算的一半左右，而不是每回合只截掉一則。每次截斷都會讓其後的歷史全部重新讀入，分批截斷可以讓這件事每隔多個回合才發生一次。
- 產生標題等其他請求不會讓對話的快取失效（P0 實測）。
- 實測中以這個順序，第 3 回合起每回合只需重新讀入前一回合的問答與新的知識庫片段（約 2,400 tokens：`gemma4:e4b` 約 2.4 秒、`gemma4:12b` 約 11.5 秒）；附件排在歷史之後時，每回合都要重新讀入幾乎整個 prompt（約 6 秒與 29 秒）。

**現在時間與即時資訊**

模型不知道現在的時間，只能由 worker 在組 prompt 時寫入。

- **每個 Run 都附上**，不判斷問題是否和時間有關。格式包含日期、星期、時間與時區，例如 `現在時間：2026-12-28（週一）19:10，Asia/Taipei`；星期由程式算好，不讓模型推算。這段文字不寫入 `messages`，畫面上也不顯示。
- **同一個 Run 內固定不變**：以 `runs.created_at` 換算，等待核准後重建 prompt 時內容相同。重新生成會建立新的 Run，因此使用新的時間。
- **時區取自使用者的電腦**：容器的時區預設是 UTC，不會跟隨電腦的設定，因此由前端以 `Intl.DateTimeFormat().resolvedOptions().timeZone` 取得，在每個 API 請求的 `X-Timezone` 標頭帶上（例如 `Asia/Taipei`）。api 建立 Run 時存入 `runs.timezone`；電腦的時區改變時，從下一個 Run 開始生效。
- 標頭不存在或不是有效的時區名稱時，使用設定檔的預設時區（初值 `Asia/Taipei`），不拒絕請求。
- 資料庫的時間一律存 UTC（`timestamptz`），只在組 prompt 與產生日期名稱（例如自動建立的 Workspace）時換算。
- **沒有即時資訊時要直說**：P6 之前沒有連網的工具，P6 之後也只有開啟 Web Access 的對話才有，否則無法取得天氣、新聞、股價等資訊。system prompt 需寫明「沒有工具可查的即時資訊，直接說明無法取得，不要猜測」。加入這段文字與現在時間後，要重跑 `api/tests/tool_eval/`（P0 的實測沒有包含這兩項）。

**重新生成與編輯後重送**

- 訊息結構為線性。編輯第 k 則等於把 k 之後的所有訊息標為被取代，再以新內容建立 Run；重新生成等於把最後一則 assistant 訊息標為被取代，再建立 Run。
- 被取代的訊息採軟刪除（`superseded_at`），不納入 prompt 歷史。之後若改成分支樹，只需加上 `parent_id` 做遷移。

**推論名額（P1 版本）**：以 Redis 實作，跨行程共用，限制同時推論數（名額初值 1）。排隊中的 Run 發出 `queued` 事件回報排隊位置。優先序在 P2 加入。

**失聯回收與不重複執行**

- api 排入 Run 時把 `runs.heartbeat_at` 設為現在。worker 取得工作後每 10 秒更新一次，排隊等待推論名額時也要更新。
- beat 每分鐘檢查一次，下列 Run 會被標為 `failed`（`error = worker_lost`）、發布 `error` 事件，對話隨即解除鎖定：
  - `running` 的 Run：`heartbeat_at` 超過 60 秒未更新。
  - `queued` 的 Run：`heartbeat_at` 超過 10 分鐘未更新。
- Celery 工作在取得時就 ack（不使用 `acks_late`），因此 worker 崩潰時工作不會被重送；改由失聯回收把 Run 標為失敗，使用者再重新生成。
- 以上數值皆為初值。

**Run 的狀態轉換**

Run 的狀態只能依下表前進。每一次轉換都是條件式更新（`UPDATE runs SET status = … WHERE id = ? AND status = …`），**更新到 0 列的一方必須放棄，不能再寫入任何資料**。`done`、`failed`、`cancelled` 是終止狀態，不會再改變；要重試就建立新的 Run（重新生成）。

| 轉換 | 由誰執行 | 條件 | 沒有更新到時 |
|---|---|---|---|
| `queued` → `running` | worker 取得工作時 | 狀態是 `queued` | 直接結束工作，不呼叫模型（Run 已被取消或回收） |
| `running` → `done` | worker 完成時 | 狀態是 `running` | 丟棄結果 |
| `running` → `failed` | worker 發生錯誤時 | 狀態是 `running` | 不做任何事 |
| `queued` / `running` → `failed`（已有取消要求時為 `cancelled`） | beat 失聯回收 | 狀態相同，且 `heartbeat_at` 仍早於門檻 | 不做任何事（worker 已恢復或 Run 已結束） |
| `running` → `awaiting_approval`（P5） | worker 遇到需要核准的工具呼叫 | 狀態是 `running`，且沒有取消要求 | 有取消要求時改為取消，否則結束工作 |
| `awaiting_approval` → `queued`（P5） | api 收到核准或拒絕，排入接續工作 | 狀態是 `awaiting_approval` | 回 409 |
| `queued` / `awaiting_approval` → `cancelled` | api 收到取消 | 狀態是兩者之一 | 改走下一列；Run 已結束則回 409 |
| `running` → `cancelled` | worker 看到取消要求後 | 狀態是 `running` | 不做任何事 |

- **worker 以 heartbeat 確認 Run 沒有被回收**：失聯回收只更新資料庫，不會讓 worker 停下來；worker 如果只是暫時卡住，恢復後並不知道 Run 已經結束。因此更新 `heartbeat_at` 也是條件式更新（`WHERE id = ? AND status = 'running'`），更新到 0 列代表 Run 已被 beat 回收，worker 立刻中止對 Ollama 的請求、停止發布事件、不再寫入。卡住後又恢復的 worker，最多再多跑一個 heartbeat 週期（10 秒）。
- **結果與狀態在同一個交易寫入**：先做條件式更新，成功才寫入 assistant 訊息與 Step 的 output。
- **取消執行中的 Run**：api 只記錄取消要求（條件式更新 `runs.cancel_requested_at`）並透過 Redis 通知 worker，回 202；由 worker 中止對 Ollama 的請求、保存已產生的部分回覆，再轉為 `cancelled`。worker 在 token 之間檢查通知，heartbeat 時也會讀取 `cancel_requested_at`，因此通知遺失時最多晚 10 秒。worker 已失聯時由失聯回收處理：有取消要求的 Run 標為 `cancelled`，而不是 `failed`。
- **assistant 訊息**：Run 第一次轉為 `running` 時建立（`streaming`），P5 的接續工作沿用同一則；進入 `awaiting_approval` 時先保存已產生的內容；轉為終止狀態時，在同一個交易把它設為 `complete` / `error` / `cancelled`。由 worker 自己結束的 Run（含取消）會保存已產生的部分回覆；由 beat 回收的 Run 無法保存，內容為空。
- **終止事件**：每個 Run 的事件流以一個終止事件結束，由完成狀態轉換的一方發布：`run_done`（附最終狀態 `done` 或 `cancelled`）或 `error`（`failed`）。api 送出終止事件後關閉 SSE，前端忽略終止事件之後的事件。
- **`queued` 狀態與 `queued` 事件不同**：狀態 `queued` 表示工作還在 Celery 佇列中、沒有 worker 取得；事件 `queued` 表示 worker 已取得工作、正在排隊等待推論名額，此時狀態已是 `running`，由 worker 更新 heartbeat。
- **`runs` worker 的並行數要大於推論名額**（初值：並行 4、名額 1）：讓 Run 排隊等待名額，而不是在 Celery 佇列中排隊。這樣長時間的 Run 不會讓其他 Run 停在 `queued` 而被失聯回收誤判；Run 主要在等待 Ollama 回應，並行數高不會增加 GPU 負擔。

**模型管理**（ADR 0004）

在 `/settings` 管理這台電腦上的地端模型，之後有新模型釋出時可以直接下載使用，不必修改設定檔。

- **列出已安裝的模型**：來源是 Ollama 的模型清單，顯示名稱、檔案大小、Ollama 回報的能力（`tools` / `vision` / embedding）與是否已載入記憶體。
- **下載**：輸入 Ollama 模型庫的模型名稱（例如 `gemma4:e4b`）下載，顯示進度，可以取消；同時顯示磁碟剩餘空間。
- **移除**：刪除模型檔。Embedding 模型、預設 Chat 模型、進行中的 Run 正在使用的模型不可移除；要移除預設 Chat 模型，需先把預設改成另一個模型。對話原本選用的模型被移除後，改用預設 Chat 模型。
- **預設 Chat 模型可以更換**：使用者依自己的需求，把任何一個已啟用、已安裝的 Chat 模型設為預設，存於 `system_meta` 的 `default_chat_model`，從下一個新對話開始生效；既有的對話維持各自選用的模型。
- **每個 Chat 模型的設定**：是否顯示在 `ModelPicker`、能力標記、`num_ctx`。能力標記的初值取自 Ollama，使用者可以修改。這些設定存於 `model_settings`，設定檔只提供初值（預設 Chat 模型、Embedding 模型、預設的 `num_ctx`）。
- **`num_ctx` 的可選範圍**：從固定選項中選擇（8192、16384、32768），不能自由輸入。超過模型支援長度（取自 Ollama）的選項不提供；預設值超過時，初值改用可選的最大值。大於 16384 的選項標示「記憶體未實測」，因為 P0 只測到 16384。
- **`num_ctx` 的生效時機**：修改後從下一個 Run 開始生效。api 建立 Run 時把當時的值記錄在 `runs.num_ctx`，整個 Run（包含等待核准後的接續工作）都使用這個值。Ollama 在 `num_ctx` 改變時通常會重新載入模型，因此修改後的第一次回覆會比較慢。
- **新下載的模型標示為「未實測」**：Ollama 回報的能力不代表工具判斷可靠。設為預設 Chat 模型之前，建議先跑 `api/tests/tool_eval/`；新對話的預設 Permission Ceiling（L1）是依實測過的模型決定的。
- **Embedding 模型只顯示、不切換**：它同樣由 Ollama 管理，但全系統唯一，更換需要重算所有向量，是另一個獨立的操作。這裡顯示設定檔指定的名稱，以及 Ollama 回報的大小；還沒安裝時顯示提示與下載按鈕，下載方式與 Chat 模型相同。
- **STT 模型只顯示名稱與狀態**（P2）：它由 whisper-server 載入，不由 Ollama 管理，因此不能在這裡下載、切換或移除。
  - 名稱來自設定檔，因為 whisper-server 沒有回報模型名稱的 API。更換模型檔時，設定檔要一起修改，否則顯示的名稱會與實際不同。
  - 狀態由 api 透過 `services/stt_client.py` 查詢 whisper-server 的 `GET /health`：回 200 為「可用」，回 503 為「載入中」，連不上或逾時（初值 2 秒）為「無法連線」。查詢失敗不影響模型清單的其他內容。
- **模型管理不是推論**，不需要推論名額。清單、下載與移除由 api 透過 `services/ollama_client.py` 直接呼叫 Ollama；下載進度以 SSE 回傳，連線中斷時下載隨之取消，重新下載會從已完成的部分接續。
- **切換 Chat 模型時先卸載前一個**：兩個 Chat 模型的記憶體最高值都約 16GB，不能同時留在記憶體。做法與是否需要設定 `OLLAMA_MAX_LOADED_MODELS` 待實測。

**本階段用到的資料表**：`conversations`、`messages`、`runs`、`steps`（每個 Run 一個 `model_call` Step）、`system_meta`、`model_settings`。

**驗收**：能穩定多輪對話、可停止、重新整理後可接續進行中的 Run、可載入歷史；強制終止 worker 後，Run 會被標為失敗，對話可繼續使用。

### P2 多模態輸入（2–3 週）

**輸入類型**：文字、圖片、文件（txt、md、程式碼、PDF、Word、Excel）、語音。

**圖片**

- 只有「最近一則帶圖片的 user 訊息」送出原圖；更早的圖片改成文字佔位，例如 `[圖片：screenshot.png]`。模型對舊圖片的理解已保存在它當時的回覆裡。
- 含圖片的訊息只能選擇具備 `vision` 能力的模型。
- P0 實測中 `gemma4:e4b` 的圖片理解明顯不如 `gemma4:12b`。含圖片的訊息是否自動改用 `gemma4:12b`、或只在 `ModelPicker` 提示，於本階段實作時決定。
- 大圖會被縮小後才交給模型（P0 實測：一張圖最多約 1,100 tokens），整個螢幕的截圖裡的小字可能讀錯。是否在 `Composer` 提示使用者裁切、或提供裁切功能，於本階段實作時決定。

**文件解析**

PDF、Word、Excel 需先轉成文字才能交給 LLM。解析器使用現成套件，不自行實作檔案格式；自行實作的是外層的分派、正規化與長度控制。

- **統一介面**：`services/parsers/` 對外只提供 `parse(file) -> Markdown`，內部依 MIME 類型分派。v1 一律先用 MarkItDown（MIT 授權，PDF / DOCX / XLSX / PPTX 皆可轉 Markdown），品質不足的格式再單獨替換（PDF 可換 `pymupdf4llm` 或 Docling），呼叫端不需修改。
- **統一輸出 Markdown**：LLM 對 Markdown 理解良好，且可直接沿用 P3 依標題切塊的管線。
- **歸屬於對話**：上傳時必須指定 `conversation_id`（新對話在加入第一個附件時就先建立）。附件片段的檢索範圍以 `attachments.conversation_id` 限定。
- **背景執行**：上傳後由 `attachments` 佇列的 worker 解析，`attachments.parse_status` 記錄 pending / done / failed / unsupported，前端顯示解析中狀態；解析完成前不可送出訊息。
- **長度控制**：解析後計算 token 數。
  - 低於門檻（初值 4k tokens，依 `num_ctx` 調整）：全文放入 prompt。
  - 超過門檻：切塊、向量化後存為**附件片段**（`attachment_excerpts`），對話時只檢索本對話附件中的相關片段。附件片段只屬於該對話，不屬於知識庫；切塊與檢索程式碼與 P3 共用。
- **Prompt 組裝**：順序變為 system + 附件內容 + 歷史（附件排在歷史之前，見 P1「Prompt 的順序與快取」）。全文附件在 token 預算內每回合都帶上；預算不足時，從最舊的附件開始降級為附件片段檢索，而不是直接丟棄。對話中途加入的附件接在既有附件之後，該回合會重新讀入全部歷史一次。
- **Excel**：小表轉 Markdown 表格；大表只提供欄位名稱與前 N 列預覽。小模型讀大表、做計算都不可靠，實際分析交由 L2 工具以 pandas 執行（P5）。
- **清理**：上傳後 24 小時（初值）仍未隨訊息送出的附件，由 beat 定期刪除檔案與附件片段；沒有任何訊息的對話一併刪除，也不顯示在側邊欄。
- **v1 不支援**：
  - 掃描檔 PDF：沒有文字層，需 OCR 或交給 vision 模型逐頁辨識，速度慢。解析結果為空時回報不支援。
  - 舊版 `.doc` / `.xls`：需先以 LibreOffice 轉檔。

**語音輸入**

v1 只做「錄音 → 轉文字 → 送出」，不做即時邊講邊轉，也不保存音檔。

```mermaid
sequenceDiagram
    actor U as 使用者
    participant W as Vue Composer
    participant A as FastAPI
    participant S as whisper-server

    U->>W: 按下錄音
    W->>W: getUserMedia + MediaRecorder 錄音
    U->>W: 停止錄音
    W->>A: POST /api/stt（multipart 音檔）
    A->>A: ffmpeg 轉成 16kHz 單聲道 WAV
    A->>S: POST /inference（language=zh）
    S-->>A: 辨識文字
    A->>A: OpenCC 簡轉繁
    A-->>W: { text, duration }
    W->>U: 文字填入輸入框
    U->>W: 檢查、修改後送出
    Note over W,A: 之後與一般文字訊息相同，POST /api/conversations/{id}/messages
```

- **錄音**：瀏覽器以 `MediaRecorder` 錄音，Chrome 產出 webm/opus，Safari 產出 mp4/aac，因此後端要負責轉檔。`getUserMedia` 只能在安全環境（HTTPS 或 `localhost`）使用。
- **轉檔**：whisper.cpp 需要 16kHz 單聲道 WAV，api 容器需安裝 ffmpeg。
- **辨識**：同步請求，單次錄音上限 2 分鐘（初值），超過則前端自動停止。
- **簡繁轉換**：Whisper 的中文常輸出簡體，指定 `language=zh` 並以繁體 initial prompt 引導（P0 實測：不給 prompt 就會出現簡體），最後再以 OpenCC 轉成繁體保底。
- **技術名詞**：initial prompt 可放入常用技術名詞，但 P0 實測的幫助有限。固定辨識錯的名詞（例如 PostgreSQL 變成「Progress SQL」）可在辨識後以取代表修正，是否採用於本階段實作時決定。
- **先填入、不直接送出**：辨識結果填入輸入框讓使用者確認。中英夾雜的技術名詞容易辨識錯，直接送出會讓 LLM 根據錯字回答。
- **不採用瀏覽器 Web Speech API**：Chrome 的實作會把音訊送到 Google 伺服器，違反地端原則。
- 容器內以 `STT_BASE_URL=http://host.docker.internal:<port>` 連到本機 whisper-server；`services/stt_client.py` 是唯一呼叫它的地方。
- **不佔用推論名額**：辨識由 api 直接呼叫，會與進行中的推論共用 GPU。P0 實測中，與生成、向量化同時進行時，8 段錄音由 5.1 秒增加為 6.9 秒，可以接受。

**本階段加入的機制**

- **推論名額的優先序**：對話 Run > 附件處理。附件處理不與其他背景工作共用佇列，因為文件解析完成前使用者無法送出訊息。（P3、P4 會再加入其他層級，完整排序見 6.7。）
- **上傳檔預覽安全**：`GET /api/uploads/{id}` 套用第 6.4 節的預覽安全規則。

**驗收**：貼圖提問可得到合理回答；上傳 PDF / Word / Excel 可針對內容提問；錄音可轉成正確的繁體文字。

### P3 知識庫 + RAG（2–3 週）

知識庫是所有 Knowledge Source 的集合。第一個 Source 是 DevNote（`github.com/mirageapache/DevNote`），實際結構如下：

- Obsidian vault，19 篇筆記、約 21 萬字（以 `embeddinggemma` 計約 10 萬 tokens；2026-12-27 計算，不含 `README.md` 與 `CLAUDE.md`），繁體中文夾雜英文技術名詞。
- 沒有 YAML front matter，也就沒有 tags。筆記格式為 `# 標題` → `>` 引言（說明目的與範圍）→ `---` → `##` 段落。
- 頂層資料夾以 emoji 前綴表示主題分類（例如 `⚙️DevOps 與部署`），檔名含中文、空格與 `[]`。
- `README.md` 是手動維護的目錄頁，另有 `CLAUDE.md`、`.obsidian/` 設定檔，還有少量 `[[wikilink]]`。

語料量雖小，總量仍遠超地端模型的 `num_ctx`（16k），無法整包放進 prompt，因此 RAG 是必要的。

**管線**

1. **取得來源**：git 類型 `git clone / pull` 到 `data/kb/`；folder 類型必須在 `docker-compose.yml` 中以唯讀方式掛載進 worker（例如 `/sources/<name>`），`kb_sources.uri` 記錄容器內路徑，因此新增 folder Source 需修改 compose 並重啟 worker。每個 Source 有自己的排除清單（存於 `kb_sources.config`），DevNote 預設排除 `README.md`、`CLAUDE.md`、`.obsidian/`。
2. **解析**：讀取 `.md`，取 `# 標題` 與開頭的 `>` 引言作為文件摘要，解析 `##` / `###` 標題階層。**Category** 為筆記在 Source 內的資料夾路徑（例如 `🗃️資料庫系統/MongoDB`），取代 tags。`[[wikilink]]` 保留為純文字。
3. **切塊**：依 `##` / `###` 標題切，每塊約 500–800 tokens、小幅重疊（不得超過 Embedding 模型可讀入的長度，`embeddinggemma` 為 2,048 tokens，超過的部分會被截斷）；程式碼區塊不可被切斷；每塊附 metadata（檔案路徑、Category、標題路徑、commit、mtime）。
4. **向量化**：由 `ingest` 佇列的 worker 呼叫 Ollama 的 embedding（全系統唯一模型），存入 pgvector。
5. **檢索**：向量 top 20 + 關鍵字 top 20（見下方「中文關鍵字檢索」），以 RRF 合併，取前 5–6 塊（可選：再用 chat 模型重排）。
6. **生成**：把片段以 `[1] [2]` 編號放入 prompt，要求回答引用編號；後端發出 `citation` 事件，前端顯示來源晶片，可點開看原文。
7. **增量同步**：以檔案內容 hash 判斷新增 / 修改 / 刪除，只重算變動檔案。

**中文關鍵字檢索**：PostgreSQL 內建全文檢索對中文分詞很弱。v1 不安裝 pg_bigm / zhparser（需自訂 Postgres 映像），改以 `ILIKE` 子字串比對作為關鍵字檢索；語料小，循序掃描也夠快。使用者的問題是一整句話，不能直接拿來比對，因此以規則抽取查詢詞，不額外呼叫模型：

1. 英文、數字與程式識別字（例如 `pgvector`、`HNSW`、`useEffect`）各為一個查詢詞，不分大小寫。
2. 中文部分先以標點與停用詞（例如「如何」「什麼」「怎麼」「的」）切開，每段再取相鄰兩字（bigram）作為查詢詞。
3. 每塊的關鍵字分數為命中的不同查詢詞的權重總和（初值：英文詞 2、中文 bigram 1），比對範圍包含 `content` 與 `heading_path`。依分數取 top 20，再與向量結果以 RRF 合併。

`search_notes` 工具（P4）收到的查詢字串走相同流程。若評測集顯示關鍵字召回不足，先比較改由模型抽關鍵字的效果；語料大幅成長時，再評估 pg_bigm。

**兩個入口**

| 入口 | 說明 | 階段 |
|---|---|---|
| **Auto Retrieval（自動檢索）** | 每個 Run 開始前，系統以 user 訊息檢索一次、把片段放進 prompt。每個對話一個開關（預設開），範圍為全部 Source。 | P3 |
| `search_notes` 工具 | 模型在 Run 進行中自行決定何時查詢、用什麼詞查詢，供需要多次查詢的多步驟工作使用。 | P4 |

兩者並存，適用於所有對話：

- 小模型自行判斷何時查詢，不如自動檢索可靠，所以自動檢索預設開啟。
- 自動檢索只在 Run 開始時查一次，而且只能用使用者的原句查詢；`search_notes` 補足這個限制。
- 同一個 Run 中已經放進 prompt 的片段，`search_notes` 不再回傳，避免同一份內容重複佔用 context。

Run 流程在第 2 步前加入「（開啟自動檢索時）檢索知識庫」；prompt 順序變為 system + 附件內容 + 歷史 + 現在時間 + 知識庫片段 + 這一回合的 user 訊息；知識庫片段不留在歷史中。

**評測集**：在 `api/tests/rag_eval/` 維護「問題 → 應命中的筆記段落」，以 recall@5 量測。P0 已建立 81 題（由筆記標題寫成，涵蓋 19 篇筆記中的 18 篇；前 36 題筆記作者已看過）。本階段以正式的切塊與檢索管線量出基準值，之後每次調整切塊或檢索參數都重跑並與基準值比較。

**本階段加入的機制**：推論名額加入最低優先序的「知識庫 ingest」。

**驗收**：評測集建立完成並量出 recall@5 基準值；針對筆記提問，回答附正確來源。

### P4 Workspace 與唯讀工具（2–3 週）

從本階段起，每個對話都綁定一個 Workspace，每個 Run 都附上工具定義，由模型自行判斷要直接回答，還是在 Workspace 內規劃、呼叫工具、產出 Artifact（ADR 0003）。使用者不需要切換模式；過程可見、可中斷，危險動作需核准。

最大風險有兩個：**4B–12B 小模型的 tool calling 與長流程穩定度**不如雲端大模型，以及**小模型能否正確判斷何時該用工具**（P0 實測，見第 7 節）。因此分級達成：P4 只做 L0，P5 再做 L1 / L2。

| 等級 | 能力 | 工具 | 核准 | 階段 |
|---|---|---|---|---|
| L0 | 唯讀研究：搜尋筆記、讀檔、整理摘要 | `search_notes`、`list_files`、`read_file` | 不需要 | P4 |
| L1 | 寫入 Workspace：產出報告、改檔 | `write_file`、`edit_file` | 預設需核准，符合 Allowlist Rule 者免核准 | P5 |
| L2 | 執行程式 | `run_python` / `shell`（sandbox 服務，無網路，限 CPU / 記憶體 / 時間，只看得到目前的 Workspace） | 一律需核准，不可列入白名單 | P5 |
| L0（需開啟 Web Access） | 連網：搜尋、讀取網頁 | `web_search`、`web_fetch` | 對話用過 Private Content 後，每次搜尋都需核准（見 P6） | P6 |

**Workspace**

- `workspace/` 下一個具名的子資料夾，是 agent 唯一能讀寫檔案的範圍。
- **每個對話都綁定一個 Workspace**。建立對話時不詢問使用者，依 `/settings` 中「新對話的 Workspace」決定：
  - **自動建立**（預設）：為這個對話建立一個新的 Workspace，名稱為建立日期（依使用者電腦的時區）加短碼（例如 `20261225-a1b2`）。
  - **指定既有的 Workspace**：使用者選定一個 Workspace，之後的新對話都綁定它。
- **對話設定**顯示 Workspace 的名稱與資料夾路徑。第一則訊息送出前，可以在這裡改綁另一個既有的 Workspace（例如「整理筆記 → 再改寫報告」沿用同一個），因此一個 Workspace 可被多個對話共用。改綁後，原本自動建立、尚未使用的 Workspace 紀錄隨即刪除。
- 對話的 Workspace 在第一則訊息送出後鎖定，不可更換，因為歷史訊息中的路徑都是相對於它的。
- **資料夾由 worker 建立與刪除**：api 對 `workspace/` 只有唯讀權限。建立對話時只寫入 `workspaces` 資料表，資料夾在該對話的第一個 Run 開始時由 worker 建立，因此沒有送出過訊息的對話不會留下空資料夾。
- **刪除**：
  - 刪除 Workspace 時，若仍有對話綁定它，則禁止刪除並列出這些對話。
  - 刪除對話時，若它的 Workspace 沒有其他對話綁定：資料夾是空的或尚未建立，就一併刪除；裡面有檔案時詢問使用者是否一併刪除，預設保留。
- **上傳檔複製**：對話中上傳的檔案，除了照常解析供 prompt 使用，也會在訊息送出後、Run 開始時由 worker 複製一份到該 Workspace 的 `uploads/` 下（檔名重複時加上序號），讓工具（例如 L2 的 pandas）可以直接讀取。此時 Workspace 已因訊息送出而鎖定，不會複製到錯誤的位置。這些檔案是使用者上傳的，不記為 Artifact。

**Permission Ceiling**

- 對話層級的設定，代表允許使用的最高 Tool Level。超過上限的工具定義不會提供給模型；工具越少，小模型的 tool calling 越穩。
- 沒有另外的「開啟 / 關閉 agent」開關；連網的工具另外由 Web Access 控制（P6）。
- 新對話的預設值可在 `/settings` 調整，初值為 L1：查詢、讀檔與寫檔的工具會提供給模型，L2 需由使用者在對話設定中調高。P0 的工具判斷實測已達標（見第 3 節）。（P4 只有 L0 工具，效果等同 L0。）
- 隨時可以調整，從下一個 Run 開始生效。

**由模型決定是否使用工具**：每個 Run 都附上權限上限以內的工具定義（模型不具備 `tools` 能力時不附）。模型的第一次回應若沒有工具呼叫，Run 就以一個 Step 結束，行為與 P1 相同；若有工具呼叫，進入 agent 迴圈。

**Agent 迴圈**：規劃 → 選工具 → 執行 → 觀察 → 重複，直到完成或達到最大步數。每次模型呼叫與工具呼叫都是一個 Step。

Run 流程的第 3 步變為：附上權限上限以內的工具定義後呼叫模型，模型呼叫工具時進入 agent 迴圈；事件加入 `step_start`、`tool_call`、`tool_result`。

**可靠度設計**（也是你的 agent reliability 方向的練習場）

- 每步有逾時、重試（退避）、最大步數與總時間上限。
- 工具輸入用 Pydantic 驗證，格式錯誤時回饋給模型重試有限次數。
- 所有 Step 寫入 `steps`，可重播、可除錯。
- 取消 Run 時中止進行中的模型呼叫與工具。
- 路徑一律限制在 Workspace 內（防 path traversal 與 symlink 逃逸）。
- system prompt 明確要求「能直接回答就不要呼叫工具」。P0 的混合題目保留為回歸測試，調整 system prompt 或工具定義後重跑。

**本階段加入的機制**

- **推論名額改以單次模型呼叫為單位**：每次模型呼叫各自取得與釋放名額，工具執行期間不佔用。優先序依 Step 區分：Run 的第一次模型呼叫 > 附件處理 > 同一個 Run 後續的模型呼叫 > 知識庫 ingest。第一次模型呼叫優先，是因為使用者正在等第一個字；後續的模型呼叫屬於較長的多步驟工作，可以讓附件處理先行。
- **既有對話的遷移**：為 P1–P3 建立的每個對話各補建一個 Workspace、填入預設的 Permission Ceiling，之後 `conversations.workspace_id` 與 `permission_ceiling` 改為必填。

**驗收**：新對話不需任何設定，即可完成「整理某主題筆記成摘要」（模型自行呼叫工具）；單純的提問仍以一個 Step 直接回答；對話設定中可看到 Workspace 的資料夾路徑。

### P5 寫入、執行程式與核准（3 週以上）

**Approval**

- 核准的單位是單一工具呼叫，是否需要核准由工具本身的等級決定。
- **拒絕**不會終止 Run，而是把「被拒絕＋可選的理由」當作觀察結果回饋給模型，讓它換個做法。同一個 Run 連續被拒 N 次（初值 3）即終止。
- **等待核准**：Run 進入 `awaiting_approval` 狀態，結束目前的 Celery 工作（不佔用 worker，也不佔用推論名額）。核准或拒絕後重新排入一個接續工作，從 `steps` 重建上下文繼續執行。因此 Step 的 input / output 必須完整寫入 DB。等待核准沒有逾時，由使用者自行取消；`awaiting_approval` 的 Run 不在失聯回收範圍內。
- 接續工作排入時同樣把 `heartbeat_at` 設為現在。
- **不重複執行**：核准、拒絕與執行工具都以條件式更新推進 Step 狀態（例如 `UPDATE steps SET status = 'running' WHERE id = ? AND status = 'approved'`），只有更新成功的一方能繼續。重複送出的核准、或重複排入的接續工作，都不會讓同一個工具呼叫執行兩次。

**Allowlist Rule** = 工具 + Workspace 內的路徑 glob（例如 `write_file` 對 `output/**`），設定在 Workspace 上，符合者免核准。L2 工具永遠不能列入。自動建立的 Workspace 一開始沒有任何規則，每次寫入都需要核准；是否提供「新 Workspace 的預設規則」留待本階段實作時決定。

**Artifact**

- 某個 Run 在 Workspace 中新增或修改的檔案，記錄於 `artifacts`，顯示在該 Run 的回覆下方，可預覽或下載。
- 重新生成或編輯後重送時，被取代的 Run 所產生的 Artifact **不會還原**；送出前列出這些檔案提醒使用者。（之後可考慮讓每個 Workspace 都是 git repo，每個 Run 自動 commit，以支援還原。）
- 預覽套用第 6.4 節的預覽安全規則。

**sandbox 隔離**（ADR 0001）

L2 透過獨立的 `sandbox` 服務以 HTTP 執行，worker 不掛載 `docker.sock`。sandbox 只接在 `sandbox` 網路（`internal: true`），該網路上只有 `worker`（`runs`）與 sandbox，因此 sandbox 中執行的程式碼連不到 db、redis 與 api。

sandbox 容器掛載整個 `workspace/`，但執行的程式碼看不到其他 Workspace：

- sandbox 內分成常駐的 supervisor（接收 HTTP 請求）與每次執行時啟動的子行程。子行程以 nsjail 或 bubblewrap 啟動，在獨立的 mount namespace 中只把目標 Workspace bind 到 `/workspace`（可寫），根檔案系統唯讀，`/tmp` 為每次新建的 tmpfs。
- 子行程以非 root、與 supervisor 不同的 uid 執行，並丟棄所有 capability，因此無法終止或修改 supervisor。
- 執行結束（含逾時、取消）時終止整個行程群組並丟棄 `/tmp`，不會有狀態殘留到下一次執行。
- 建立 namespace 需要給 sandbox 容器額外的權限（自訂 seccomp profile 或 `CAP_SYS_ADMIN`）。這些權限只給 sandbox，不給 worker，子行程本身不保留任何權限。需先驗證這個做法在 Docker Desktop for Mac 上可行；若不可行，改為每個 Workspace 一個專屬 uid、目錄權限 `700`，子行程以該 uid 執行（同樣需實測檔案擁有者在 bind mount 上是否生效）。

**Prompt injection 的影響範圍**：筆記與檔案內容都可能含有注入指令，無法靠規則禁止它們「觸發動作」；每個對話都附上工具定義之後，自動檢索帶進 prompt 的筆記片段也可能誘導模型呼叫工具。防線在於：Allowlist Rule 只能涵蓋 Workspace 內的寫入、L2 一律人工核准，因此注入的最大傷害被限制在 Workspace 內。這個結論以「agent 不能連網、前端不載入外部資源」為前提；P6 加入連網後的限制見該階段。

**驗收**：產出 Artifact，並可核准或拒絕每個動作；被拒絕後模型能改變做法；L2 程式無法讀寫其他 Workspace、連不到 db 與 redis。

### P6 連網查證（時間待估）

讓模型能上網搜尋與讀取網頁，用來查證資料、回答即時問題（ADR 0005）。依賴 P5 的核准機制，因此排在其後。

**Web Access**

- 對話層級的開關，與 Permission Ceiling 分開，每個新對話都預設關閉，不提供「預設開啟」的設定。隨時可以調整，從下一個 Run 開始生效。
- 使用前需先在 `/settings` 選擇搜尋服務並填入 API key；沒有設定時開關不可用，並提示前往設定。
- 開啟後才提供連網工具的定義；模型不具備 `tools` 能力時同樣不提供。
- 開關旁說明：搜尋關鍵字會送到外部的搜尋服務，處理敏感內容的對話不應開啟。

**工具**

| 工具 | 行為 | 初值 |
|---|---|---|
| `web_search(query)` | 呼叫搜尋服務，回傳標題、網址與摘要 | 每次 5 筆；關鍵字最長 200 字元；每個 Run 最多 5 次 |
| `web_fetch(url)` | 讀取網頁並轉成純文字，只支援 HTML 與純文字 | 截到約 3,000 tokens；每個 Run 最多 5 次 |

- 天氣、新聞等即時問題也經由這兩個工具，不另做專用工具。
- 搜尋服務以介面隔開，第一個實作是 Tavily。實作前確認當時的額度，以及服務條款中查詢紀錄的保留方式。

**限制**（以程式執行，不靠 prompt）

1. **網址必須有來源**：`web_fetch` 只接受與下列之一完全相同的網址，否則把錯誤回饋給模型：使用者在這個對話中貼過的網址、這個對話的 `web_search` 回傳過的網址。筆記、附件、檔案與網頁內容中出現的網址都不算。
2. **關鍵字的核准**：對話用過 Private Content 之後，每次 `web_search` 都進入 P5 的核准流程，畫面顯示要送出的完整關鍵字。
   - Private Content 包括知識庫片段（Auto Retrieval 與 `search_notes`）、附件、Workspace 檔案（`list_files`、`read_file`）與 L2 的輸出。
   - 記錄於 `conversations.has_private_content`，在內容放進 prompt 之前設定，設定後不再改回，因為之後的歷史訊息可能仍含有這些內容。本階段的遷移把既有對話一律設為 true。
   - Auto Retrieval 預設開啟，所以多數對話的搜尋都需要核准。
3. **寫入改為一律核准**：Run 讀到搜尋結果或網頁後，記錄於 `runs.has_web_content`，該 Run 之後的工具呼叫不套用 Allowlist Rule。
4. 網路內容放進 prompt 時標明是不可信的外部資料；這只是輔助，不能當作防線。

**egress 服務**

- 平台中負責連到網際網路上任意網址的唯一服務，接在自己的 `egress` 網路，該網路上只有 `worker`（`runs`）與 egress，連不到 db、redis 與 api。HTML 轉純文字也在這裡完成，worker 只收到文字。
- **封鎖內部位址**：只允許 `http` / `https` 的 80 與 443 埠。解析網域後檢查 IP，拒絕私有、loopback、link-local 等非公開位址（含 IPv6），並直接連到檢查過的 IP，避免檢查後網域改指向別處。每次重新導向都重新檢查，最多 3 次。因此連不到本機的 Ollama、whisper-server 與區域網路的設備。
- 只送 `GET`，不帶 cookie 與登入資訊，不執行 JavaScript，限制回應大小與逾時。
- API key 由 worker 在每次請求帶入，egress 不保存。key 不寫入 log、`steps`、SSE 事件與 prompt。

**來源**：回答中以編號引用網頁，與知識庫引用的做法相同。網址由後端依工具結果填入，不採用模型寫出的網址；前端以晶片顯示網域，點選後在新分頁開啟。

**工具判斷實測**：動工前先以假的工具定義，在 `api/tests/tool_eval/` 加入需要與不需要上網的題目（例如天氣、最新版本、一般知識），沿用 P0 的通過標準。未達標時先調整工具說明與 system prompt，再決定是否實作。

**驗收**：

- 開啟 Web Access 後，能查證一個筆記中的說法並附上可點選的來源；關閉時直接說明無法上網。
- 對話用過筆記後，搜尋會先停下來顯示關鍵字；拒絕後模型能改用既有資料回答。
- 測試頁面中的注入指令要求開啟帶有筆記內容的網址時，`web_fetch` 會拒絕；要求寫入檔案時，即使符合 Allowlist Rule 也會停下來等核准。
- `web_fetch` 連不到 `localhost`、`host.docker.internal`、私有 IP，以及重新導向到這些位址的網址。

### 選配（v1 之後）

圖片生成與語音輸出（TTS）需另外的模型，與 Chat 模型同時跑會吃光 24GB，不放進 v1。

## 6. 參考：完整規格

本節描述 P6 完成後的最終狀態。各項在哪個階段加入，見第 5 節或表格中的「階段」欄。

### 6.1 完整服務拓撲

```mermaid
flowchart LR
    spa["Vue 3 SPA"]

    subgraph docker["Docker"]
        api["FastAPI api"]
        redis[("Redis<br/>(佇列 / 事件 Streams / 推論名額)")]
        workers["Celery workers<br/>(runs / attachments / ingest)"]
        beat["Celery beat<br/>(失聯回收 / 定期清理)"]
        pg[("PostgreSQL + pgvector")]
        sandbox["sandbox<br/>(sandbox 網路，無對外連線)"]
        egress["egress<br/>(egress 網路，對外連線)"]
        ws[/"workspace/<br/>(各 Workspace 子資料夾)"/]
        data[/"data/<br/>(uploads / kb)"/]
    end

    subgraph host["macOS host"]
        ollama["Ollama"]
        stt["whisper-server (STT)"]
        src[/"本機筆記資料夾<br/>(folder 類型 Source)"/]
    end

    internet(("搜尋服務 / 網頁"))

    spa -- "HTTP / SSE" --> api
    api -- "排入 Run / 附件處理 / 同步" --> redis
    beat -- "排入定期工作" --> redis
    redis --> workers
    workers -- "發布 Run 事件" --> redis
    redis -- "訂閱 Run 事件" --> api
    workers -- "HTTP（推論 / embedding）" --> ollama
    api -- "HTTP（模型管理）" --> ollama
    api -- "HTTP" --> stt
    api --> pg
    workers --> pg
    workers -- "HTTP（執行程式）" --> sandbox
    workers -- "HTTP（搜尋 / 讀取網頁）" --> egress
    egress --> internet
    api -. "掛載（唯讀）" .- ws
    workers -. "掛載" .- ws
    sandbox -. "掛載（每次執行只開放一個 Workspace）" .- ws
    api -. "掛載" .- data
    workers -. "掛載" .- data
    workers -. "掛載（唯讀）" .- src
```

**服務職責**

- **api**：處理 HTTP 請求、寫入 DB、排入工作、把 Run 事件轉成 SSE、提供 Workspace 檔案與上傳檔的預覽和下載。除了模型管理（清單、下載、移除）外，不直接呼叫 Ollama，也不做推論。
- **worker**：執行所有 Run（只有一個 Step 的問答也一樣）、附件處理與知識庫 ingest。Celery 分成 `runs`、`attachments`、`ingest` 三個佇列，各由獨立的 worker 服務消費（同一映像），任一種工作大量湧入都不會佔滿其他工作的 worker。
- **beat**：Celery beat，定期排入失聯 Run 回收、未送出附件清理等工作。
- **sandbox**：只接在 `sandbox` 網路，以 HTTP 接收要執行的程式碼；每次執行只看得到目標 Workspace（ADR 0001）。
- **egress**：只接在 `egress` 網路，代替 worker 呼叫搜尋服務與讀取網頁，封鎖內部位址；不掛載任何資料夾（ADR 0005，P6）。

**掛載**

| 服務 | 掛載 | 用途 | 階段 |
|---|---|---|---|
| api | `data/`（讀寫） | 寫入上傳檔、讀取解析結果 | P2 |
| api | `workspace/`（唯讀） | 檔案樹、預覽與下載 | P4 |
| 各 worker | `data/`（讀寫） | 解析附件、寫入解析後的 Markdown、知識庫 git 副本 | P2 |
| 各 worker | `workspace/`（讀寫） | 建立與刪除 Workspace 資料夾、L0 / L1 工具、把附件複製到 `uploads/` | P4 |
| 各 worker | folder 類型 Source（唯讀） | 讀取本機筆記資料夾 | P3 |
| sandbox | `workspace/` | 每次執行只開放目標 Workspace | P5 |

**網路**：`backend` 網路有 db、redis、api、各 worker 與 beat；`sandbox` 網路（`internal: true`）只有 `worker`（`runs`）與 sandbox；`egress` 網路（可對外連線）只有 `worker`（`runs`）與 egress。

### 6.2 後端模組結構

**技術**：Python 3.12、FastAPI、SQLAlchemy 2.0（async）、Alembic、httpx、Celery + Redis、Pydantic v2。

```
api/app/
  main.py  core/(config, logging)
  routers/(conversations, messages, runs, uploads, stt, models, kb, workspaces, settings)
  services/
    ollama_client.py    # 唯一與 Ollama 溝通的地方
    stt_client.py       # 唯一與 whisper-server 溝通的地方（含 ffmpeg 轉檔、OpenCC）
    inference_slots.py  # Redis 推論名額（跨行程、具優先序）
    run/(executor, prompt_builder, events)   # Run 執行、prompt 組裝、事件發布
    parsers/            # parse(file) -> Markdown，依 MIME 分派
    rag/(ingest, chunker, retriever)
    agent/(tools, policy, sandbox_client, egress_client)   # 工具定義、核准與白名單判斷、呼叫 sandbox 與 egress
  db/(models, session)   schemas/(含 events.py：SSE 事件定義)   workers/(celery_app, tasks)
```

### 6.3 API 清單

| Method | Path | 說明 | 階段 |
|---|---|---|---|
| GET / POST | /api/conversations | 列表 / 建立（可指定模型；P4 起一併綁定 Workspace：未指定時依設定自動建立，或使用設定中指定的 Workspace） | P1 |
| GET / PATCH / DELETE | /api/conversations/{id} | 讀取（含 Workspace 名稱與資料夾路徑）/ 修改標題、模型、權限上限、自動檢索開關、Workspace（第一則訊息後不可改）、P6 起的 Web Access（尚未設定搜尋服務時回 409）/ 刪除（可選擇一併刪除沒有其他對話綁定的 Workspace） | P1 |
| GET | /api/conversations/{id}/messages | 訊息列表（含被取代標記） | P1 |
| POST | /api/conversations/{id}/messages | 送出訊息並建立 Run，回傳 `run_id`；已有進行中的 Run 時回 409 | P1 |
| POST | /api/messages/{id}/regenerate | 重新生成 | P1 |
| POST | /api/messages/{id}/edit | 編輯後重送 | P1 |
| GET | /api/runs/{id} | Run 狀態與 Steps | P1 |
| GET | /api/runs/{id}/events | SSE Run 事件（支援 `Last-Event-ID`） | P1 |
| POST | /api/runs/{id}/cancel | 取消 Run；執行中的 Run 回 202，由 worker 完成取消；已結束的 Run 回 409 | P1 |
| GET | /api/models | 已安裝的模型清單：大小、能力（`tools` / `vision`）、是否啟用、是否為預設、是否已實測、`num_ctx` 與可選的值；另附 Embedding 模型的名稱、大小與是否已安裝，P2 起附 STT 模型的名稱與狀態 | P1 |
| PATCH | /api/models/{name} | （名稱可能含有 `/` 與 `:`，路由需能接受）修改模型設定：是否啟用、能力標記、`num_ctx`（不在可選的值之內時回 422）、設為預設 Chat 模型 | P1 |
| POST | /api/models/pull | 下載模型，以 SSE 回傳進度 | P1 |
| DELETE | /api/models/{name} | 移除模型；Embedding 模型、預設 Chat 模型或使用中的模型回 409 | P1 |
| POST | /api/uploads | 上傳圖片 / 文件，必須指定 `conversation_id`（文件於背景解析） | P2 |
| GET | /api/uploads/{id} | 查詢附件與解析狀態；預覽 / 下載（安全規則見 6.4） | P2 |
| POST | /api/stt | 上傳音檔，回傳辨識文字 | P2 |
| GET / POST | /api/kb/sources | 列表（含同步狀態）/ 新增 Knowledge Source（git / 資料夾） | P3 |
| POST | /api/kb/sources/{id}/sync | 觸發同步（背景工作） | P3 |
| GET | /api/kb/search?q= | 檢索除錯（查詢向量化的執行位置待決，見第 7 節） | P3 |
| GET / POST | /api/workspaces | 列表 / 建立 | P4 |
| DELETE | /api/workspaces/{id} | 刪除；仍有對話綁定時回 409 並列出這些對話 | P4 |
| GET | /api/workspaces/{id}/files | 檔案樹 | P4 |
| GET | /api/workspaces/{id}/files/{path} | 預覽 / 下載檔案（安全規則見 6.4） | P4 |
| GET / PATCH | /api/settings | 使用者可調整的設定，存於 `system_meta`：推論參數、system prompt；P4 起加入新對話的 Workspace（自動建立或指定）、預設 Permission Ceiling；P6 起加入搜尋服務與其 API key（只能寫入，讀取時只回傳是否已設定） | P1 |
| POST | /api/runs/{id}/steps/{n}/approve | 核准 / 拒絕（附可選理由）；該 Step 已不是待核准狀態時回 409 | P5 |
| GET / POST / DELETE | /api/workspaces/{id}/allowlist-rules | 管理 Allowlist Rule | P5 |

### 6.4 串流事件與預覽安全

**串流事件（SSE）**

- Run 的串流是 `GET /api/runs/{id}/events`，前端可直接使用 `EventSource`，斷線時自動以 `Last-Event-ID` 重連。
- 例外是下載模型（`POST /api/models/pull`）：`EventSource` 只能送 `GET`，因此前端以 `fetch` 讀取這個串流。它不需要重連，中斷就等於取消下載。
- Run 事件：`queued`（含排隊位置）、`run_start`、`token`、`citation`、`step_start`、`tool_call`、`tool_result`、`approval_required`、`artifact`、`title`、`run_done`、`error`。
- 實作：用 FastAPI 的 `StreamingResponse`（`media_type="text/event-stream"`），或 `sse-starlette` 套件。

**預覽安全規則**：Artifact 由 agent 產生，可能受 prompt injection 影響，上傳檔也一樣不可信，兩者都不能在 SPA 的網域中執行。`GET /api/workspaces/{id}/files/{path}` 與 `GET /api/uploads/{id}` 的規則如下：

- 路徑限制在 Workspace（或上傳目錄）內（防 path traversal 與 symlink 逃逸）。
- 一律回 `X-Content-Type-Options: nosniff`；下載加上 `Content-Disposition: attachment`。
- 預覽時，文字、程式碼與 Markdown 以純文字回傳，由前端渲染（見 6.6「UX 要點」）。
- HTML / SVG 只在不含 `allow-scripts` 的 `<iframe sandbox>` 中顯示，回應同時加上 `Content-Security-Policy: sandbox; default-src 'none'; img-src data:; style-src 'unsafe-inline'`，因此也不會載入外部資源。

**外部資源**：即使沒有連網工具，外部圖片也會讓資料外流。附件或筆記中的注入指令可以誘導模型輸出一張圖片，把內容夾帶在圖片網址裡，瀏覽器一顯示就會送出請求。因此從 P1 起：

- 回覆與 Markdown 預覽中，只顯示平台自己提供的圖片（`/api/` 下的路徑）。外部圖片改為顯示一個連結，標出替代文字與網域，由使用者決定要不要開啟。
- SPA 的頁面加上 CSP 作為第二層防護，至少包含 `img-src 'self' blob: data:` 與 `connect-src 'self'`；Mermaid 圖中的圖片也由它擋下。
- 外部連結加上 `rel="noopener noreferrer"`，在新分頁開啟，不預先載入。

### 6.5 資料庫（PostgreSQL 16 + pgvector）

使用 Alembic 管理遷移。單人使用，但各主表預留可為空的 `user_id`，方便日後擴充。

| 表 | 主要欄位 | 階段 |
|---|---|---|
| conversations | id (uuid), title, model, system_prompt, workspace_id (FK；P4 起必填，第一則訊息後鎖定), permission_ceiling (L0 / L1 / L2；P4 起必填), auto_retrieval (bool, 預設 true), web_access (bool, 預設 false；P6), has_private_content (bool, 預設 false；P6), created_at, updated_at | P1 |
| messages | id, conversation_id (FK), role, content, status (streaming / complete / error / cancelled), superseded_at (nullable), model, meta (jsonb：citations、tokens/s、耗時), created_at | P1 |
| runs | id, conversation_id (FK), user_message_id (FK), assistant_message_id (FK, nullable), model, num_ctx, timezone (建立 Run 時的時區名稱), status (queued / running / awaiting_approval / done / failed / cancelled), error, heartbeat_at (nullable), cancel_requested_at (nullable), has_web_content (bool, 預設 false；P6), created_at, finished_at | P1 |
| steps | id, run_id (FK), step_no, type (model_call / tool_call), tool_name, tool_level, input (jsonb), output (jsonb), status (pending_approval / approved / rejected / running / ok / failed), rejection_reason, duration_ms, created_at | P1 |
| model_settings | name (PK，Ollama 的模型名稱), enabled (bool：是否顯示在 `ModelPicker`), tools (bool), vision (bool), num_ctx, verified (bool：是否通過工具判斷實測), created_at | P1 |
| system_meta | key, value（例如 `embedding_model`、`embedding_dim`、`default_chat_model`；P4 起加入 `default_workspace_id`、`default_permission_ceiling`；P6 起加入 `search_provider`、`search_api_key`） | P1 |
| attachments | id, conversation_id (FK), message_id (FK, nullable：送出前尚未綁定訊息), kind (image / document), path, mime, size, sha256, parse_status (pending / done / failed / unsupported), text_path (解析後的 Markdown), workspace_copy_path (nullable), token_count, created_at | P2 |
| attachment_excerpts | id, attachment_id (FK), chunk_index, content, token_count, embedding (vector(N)) | P2 |
| kb_sources | id, name, type (git / folder), uri, branch, last_commit, last_synced_at, status, config (jsonb：排除清單等) | P3 |
| kb_documents | id, source_id (FK), path, sha256, title, summary, category, mtime, status | P3 |
| kb_chunks | id, document_id (FK), chunk_index, heading_path, content, token_count, embedding (vector(N)) | P3 |
| workspaces | id, name, path (`workspace/` 下的相對路徑，建立後不變), auto_created (bool：是否為建立對話時自動建立), created_at | P4 |
| allowlist_rules | id, workspace_id (FK), tool_name, path_glob, created_at | P5 |
| artifacts | id, run_id (FK), workspace_id (FK), path, change (created / modified), sha256, size, created_at | P5 |

> `conversations.workspace_id` 與 `permission_ceiling` 在 P1–P3 為空。P4 的遷移為既有對話各補建一個 Workspace、填入預設的權限上限，再把兩個欄位改為必填並加上外鍵。

**固定選項的欄位**

值只能是幾個固定選項的欄位，一律以 `text` 加 `CHECK` 約束儲存，程式以 `StrEnum` 定義：

- 適用的欄位：`conversations.permission_ceiling`、`messages.role` / `status`、`runs.status`、`steps.type` / `tool_level` / `status`、`attachments.kind` / `parse_status`、`kb_sources.type` / `status`、`kb_documents.status`、`artifacts.change`。模型名稱、工具名稱、MIME 等由外部決定或會持續增加的值不適用。
- **不存成數字**：直接查資料庫時看得懂，enum 的順序改變也不會讓舊資料的意思跟著變；以單人使用的資料量，節省的空間沒有意義。
- **不使用 PostgreSQL 的 `ENUM` 型別**：移除選項需要重建型別，而這些選項會隨階段增加與調整。
- 每個 `CHECK` 都要命名（例如 `ck_runs_status`）。增減選項時，`StrEnum` 與約束在同一個 commit 修改，並手寫遷移，因為 Alembic 的自動產生不會偵測 `CHECK` 的變更。
- 程式中只使用 enum 的成員，不手寫字串。存入資料庫與回傳 API 的都是 enum 的值（例如 `running`），不是成員名稱（`RUNNING`）；SQLAlchemy 的 `Enum` 型別預設存的是成員名稱，使用時要注意。

**索引與約束**

- `messages (conversation_id, created_at)`
- `runs (conversation_id)` 部分唯一索引，條件為 `status IN ('queued', 'running', 'awaiting_approval')`，保證一個對話同時只有一個進行中的 Run
- `runs (status, heartbeat_at)`：供失聯回收查詢
- `steps (run_id, step_no)`
- `artifacts (run_id)`
- `attachments (conversation_id)`、`attachments (message_id)`
- `workspaces` 唯一 `(name)`
- `kb_documents` 唯一 `(source_id, path)`
- `kb_chunks.embedding` 使用 HNSW（cosine）。附件片段的檢索範圍限定在單一對話，資料量小，不建向量索引

**刪除規則**

- 刪除對話：連帶刪除其訊息、Run、Step、附件、附件片段與 Artifact 紀錄。它的 Workspace 若仍有其他對話綁定則保留；沒有其他對話綁定時，空的 Workspace 一併刪除，有檔案的由使用者選擇是否刪除（預設保留）。
- 刪除 Workspace：仍有對話綁定時禁止（`ON DELETE RESTRICT`）。

**注意**：向量維度 N 取決於全系統唯一的 embedding 模型（記錄於 `system_meta`），更換模型需重算 `kb_chunks` 與 `attachment_excerpts`。圖片、文件與解析後的 Markdown 存在 Volume，資料庫只存路徑。語音音檔在辨識後即刪除，不入庫。

### 6.6 前端（Vue 3）

**技術**：Vue 3 + Vite + TypeScript、Pinia、Vue Router、Tailwind（或你的設計系統）、markdown-it + Shiki（程式碼高亮）、Mermaid。

串流：送出訊息是一般的 `POST`，回傳 `run_id` 後，以 `EventSource` 訂閱 `GET /api/runs/{id}/events`。除了下載模型的進度以外，不需要自行解析 `fetch` 串流；斷線重連與 `Last-Event-ID` 由瀏覽器處理。

**頁面**

| 路由 | 內容 | 階段 |
|---|---|---|
| /chat/:id? | 對話主畫面（側邊欄歷史 + 訊息區 + 輸入區）。Run 使用工具時，訊息中會顯示 Step 時間軸、核准與 Artifact；可展開對話設定與 Workspace 的檔案樹 | P1（工具相關部分 P4–P5） |
| /settings | 模型管理（已安裝的模型、下載、移除、預設 Chat 模型）、參數、system prompt、主題；P4 起加入新對話的 Workspace（自動建立或指定）與預設 Permission Ceiling；P6 起加入搜尋服務與 API key | P1 |
| /knowledge | Knowledge Source 管理、同步狀態、檢索測試 | P3 |
| /workspaces | Workspace 管理（列出各自綁定的對話）、Allowlist Rule 設定 | P4–P5 |

**主要元件**

| 階段 | 元件 |
|---|---|
| P1 | `ConversationList`、`MessageList`、`MessageItem`（Markdown 渲染）、`Composer`（多行輸入、送出 / 停止）、`ModelPicker`（只列出已啟用的 Chat 模型，標示 `tools` / `vision` 能力；訊息含圖片時只能選具備 `vision` 的模型）、`ModelManager`（`/settings` 的模型管理）、`PageToc`（`/settings` 與 `/chat` 共用的頁內目錄；對話的部分排在 P1 後段） |
| P2 | `Composer` 加入圖片 / 文件預覽、拖曳 / 貼上、錄音；`VoiceRecorder`（錄音、計時、上限自動停止） |
| P3 | `CitationChip` |
| P4 | `ConversationSettings`（Workspace 名稱與資料夾路徑、第一則訊息前可改綁、Permission Ceiling、自動檢索開關）、`RunTimeline`（嵌在 `MessageItem` 內）、`FileTree` |
| P5 | `ApprovalDialog`、`ArtifactViewer` |
| P6 | `ConversationSettings` 加入 Web Access 開關；`CitationChip` 支援網頁來源 |

**狀態（Pinia）**：`conversationStore`、`runStore`（訂閱中的 Run、事件、EventSource 連線）、`settingsStore`（P1）；`kbStore`（P3）；`workspaceStore`（P4）。

**視窗寬度（RWD）**

平台在電腦上使用，版面以桌面視窗為準，包括把視窗縮成半個螢幕、和編輯器並排的情況。手機不特別設計，也不列入驗收。

| 視窗寬度 | 目標 | 版面 |
|---|---|---|
| 1181px 以上 | 完整支援 | 側邊欄、內容、對話設定面板並排；`/settings` 的目錄固定在左側 |
| 1024–1180px | 完整支援 | 對話設定面板改為覆蓋在右側；`/settings` 的目錄改為右側的短線；表格縮小留白 |
| 861–1023px | 不破版 | 左右兩欄的頁面（`/workspaces`）改為一欄 |
| 860px 以下 | 盡量可用 | 側邊欄收進選單按鈕；不顯示頁內目錄 |

- 「完整支援」指所有內容與按鈕不需要橫向捲動就能看到和操作；「不破版」指頁面本身不出現橫向捲動、按鈕不被切掉，過寬的表格可以在自己的區塊內橫向捲動。
- P1 起每個頁面完成時，以 1280、1024、861px 三種寬度檢查。

**UX 要點**

- `/settings` 有頁內目錄（`PageToc`），項目由各區塊的標題產生，標示目前捲動到的區塊，點選後捲動到該區塊。顯示方式依視窗寬度而定：
  - 1181px 以上：固定在內容左側，直接顯示各區塊的名稱，捲動時留在原位。
  - 861–1180px：改為右側的短線，滑鼠滑過或以鍵盤聚焦時展開名稱；不需要捲動時不顯示。
  - 860px 以下：不顯示。
- `/chat` 使用同一個 `PageToc`，讓使用者在長對話中找回先前的提問；一律是右側的短線，滑過時展開，860px 以下不顯示：
  - 項目是每則 user 訊息，過長時截斷成一行；被取代的訊息不列入。有 4 則以上的 user 訊息、而且需要捲動時才顯示。
  - 位置是距離訊息區右緣約 50px；對話設定面板展開時，跟著訊息區往左移。
  - 短線最多 20 條，超過時一條代表多則訊息；展開的選單仍列出全部，可以捲動。
  - 點選目錄視為打斷自動捲動：回覆仍在產生時也停在該則訊息，直到使用者自己捲回底部或送出新訊息。
- 串流中逐 token 渲染但避免整段重繪；自動捲動可被使用者打斷。
- 顯示模型載入中、排隊中、出錯的狀態。
- Run 進行中（包括等待核准），輸入框只保留「停止」。
- 重新整理頁面後，自動接續訂閱進行中的 Run。
- 重新生成或編輯後重送時，若被取代的 Run 產生過 Artifact，先列出這些檔案提醒使用者。
- 顯示文件解析中 / 失敗、錄音中 / 辨識中的狀態；文件解析完成前不可送出。
- 引用來源以晶片顯示；Run 使用工具時，每個 Step 可展開看輸入與輸出。
- 建立新對話時不詢問模式或 Workspace。只有一個 Step 的 Run 不顯示時間軸，畫面與單純的問答相同。
- 模型輸出、Artifact 與上傳檔都視為不可信內容：markdown-it 關閉 raw HTML，Mermaid 使用 `securityLevel: 'strict'`，HTML / SVG 預覽只放在不含 `allow-scripts` 的 `<iframe sandbox>` 中；不自動載入外部圖片（見 6.4「外部資源」）。
- 輸入框下方顯示目前的工具上限與 Auto Retrieval 狀態；Web Access 開啟時一併標示，讓使用者知道這個對話會連網。

### 6.7 併發與設定

- **推論名額**：單機 GPU 只適合低併發。以 Redis 實作跨行程共用的推論名額（初值 1；P0 實測中兩個工作同時推論時，各自慢約一半），以單次模型呼叫為單位取得與釋放。完整優先序為：Run 的第一次模型呼叫 > 附件處理 > 同一個 Run 後續的模型呼叫 > 知識庫 ingest（embedding）。附件處理排在後續的模型呼叫之前，因為文件解析完成前使用者無法送出訊息。排隊中的 Run 發出 `queued` 事件回報排隊狀態。
- **設定集中管理**：預設 Chat 模型與 Embedding 模型的名稱、預設的 `num_ctx`（各模型的設定可在 `/settings` 修改，存於 `model_settings`）、temperature、檢索參數（含關鍵字權重與停用詞）、`KEEP_ALIVE`、Run 的最大步數與總時間、連續拒絕上限、新對話的預設 Permission Ceiling、heartbeat 與失聯回收門檻、未送出附件的保留時間、預設時區、連網工具的次數與長度上限。

### 6.8 專案結構與部署

採 monorepo：前後端分離是架構層面（SPA + API），程式碼放在同一個 repo。單人開發、前後端常需同步修改（API schema、SSE 事件），同一個 commit 即可改完，不會有版本對不上的問題。

```
AgentPlatform/
  CONTEXT.md            # 術語表
  docs/
    spec.md             # 本文件
    adr/                # 架構決策紀錄
    ui-demo/            # 畫面 demo（假資料）
  api/                  # FastAPI + Celery（uv + pyproject.toml）
    app/  alembic/  tests/(含 rag_eval/、tool_eval/ 與 P0 的實測紀錄)
  web/                  # Vue 3（package.json）
    src/
  sandbox/              # sandbox 服務（接收並執行程式碼）
  egress/               # egress 服務（搜尋與讀取網頁，P6）
  docker/               # 其他自訂映像
  docker-compose.yml
  Makefile              # 統一指令入口
  .gitignore            # 排除 data/、workspace/、.env
  workspace/            # 各 Workspace 子資料夾（掛載，不進版控）
  data/uploads/         # 使用者上傳（不進版控）
  data/kb/              # 知識庫 git 副本（不進版控）
```

**Monorepo 慣例**

- **不使用 monorepo 工具**：Nx、Turborepo、pnpm workspaces 是為管理多個 JS 套件設計的，本專案只有一個 Python 專案與一個前端專案，用不到。
- **相依套件各自管理**：`api/` 用 `uv`，`web/` 用 npm 或 pnpm。
- **統一指令入口**：根目錄 `Makefile` 提供 `make dev`、`make test`、`make migrate`、`make gen-types`、`make rag-eval` 等指令。
- **前後端型別同步**：以 `openapi-typescript` 讀取 FastAPI 的 `/openapi.json`，產生 `web/src/api/types.ts`（`make gen-types`）。後端改了 Pydantic schema，前端重新產生後即可在編譯時發現型別錯誤。
- **SSE 事件型別**：SSE 事件不會出現在 OpenAPI 文件中，事件格式在後端以 Pydantic model 定義（`schemas/events.py`），前端對應型別另行維護，兩邊需在同一個 commit 修改。
- **CI（若導入 GitHub Actions）**：以路徑過濾，只改 `web/` 時不跑 Python 測試，只改 `api/` 時不跑前端測試。

**部署**

Compose 服務（最終狀態）：
- `db`（pgvector 映像）、`redis`、`api`。
- `worker`（`runs` 佇列）、`worker-attachments`、`worker-ingest`、`beat`：四者與 api 使用同一映像。
- `sandbox`：只接 `sandbox` 網路，隔離方式見 P5「sandbox 隔離」。
- `egress`：只接 `egress` 網路，限制見 P6「egress 服務」。

網路與各服務的掛載見 6.1。前端開發時直接在本機 `npm run dev`。Ollama 與 whisper-server 不放進 Docker（Mac 容器用不到 GPU）。`api` 映像需安裝 ffmpeg。

**第一次安裝時準備模型**

平台不會自動下載模型，需先在 macOS 本機準備好：

| 模型 | 需要的階段 | 取得方式 |
|---|---|---|
| Chat 模型 | P1 | `ollama pull gemma4:e4b`，或啟動平台後在 `/settings` 下載 |
| Embedding 模型 | P2（附件片段） | `ollama pull embeddinggemma`，或在 `/settings` 下載 |
| STT 模型 | P2 | 從 Hugging Face 的 `ggerganov/whisper.cpp` 下載 `ggml-large-v3-turbo-q5_0.bin`（574MB），只能手動下載 |

- `ollama pull` 與 `/settings` 的下載結果相同：平台呼叫的是 Ollama 的 HTTP API（`POST /api/pull`），指令背後也是同一個 API。api 在容器內，不能執行本機的指令。
- whisper-server 需自行啟動並指定模型檔：`whisper-server -m <模型檔路徑> -l zh --port <port>`，port 與 `STT_BASE_URL` 一致。
- 表中的型號是設定檔的初值，換成其他模型時以設定檔為準。

## 7. 風險與待決事項

1. **小模型 agent 穩定度**：可能需要更嚴格的工具 schema、更短的步驟與更多重試；以權限上限減少提供給模型的工具數量；必要時只做 L0–L1。P0 實測中出現過三種情況，P4 需要處理：只說「我需要搜尋」卻沒有呼叫工具；不斷重複思考標記直到輸出上限，沒有任何內容；工具呼叫的 JSON 被截斷時，Ollama 在串流中回傳錯誤。
2. **模型自行判斷是否使用工具**（ADR 0003）：每個 Run 都附上工具定義，小模型可能在不需要時呼叫工具、需要時卻直接回答；工具定義也會佔用上下文，可能讓一般回答變差。`gemma4:e4b` 與 `gemma4:12b` 在 P0 的混合題目中都達標；兩者在「我剛剛上傳的檔案在講什麼？」都是 6 次全部漏用，因此上傳檔的檔名需要出現在 prompt 中。更換模型或調整 prompt 後結果不理想時的退路，依序為：新對話的預設 Permission Ceiling 降為 L0、在 Permission Ceiling 加入「不使用工具」的選項、改回由使用者明確開啟工具。
3. **記憶體壓力與讀入時間**：`gemma4:12b` 加上 embedding 模型與 whisper-server 最高約 17.7GB（預設的 `gemma4:e4b` 單獨執行的最高值相近，三者同時執行沒有另外量），實測時已用到 swap，而 Docker 的服務還沒算進去，P1 需重測。目前沒有找到限制 Ollama 快取大小的設定。放不下時的選項：更換 Chat 模型、降低 `num_ctx`（實測對最高值幾乎沒有影響，效果有限）、縮短 whisper-server 的常駐時間。RAG 片段、附件與長歷史會拉長等待第一個字的時間（`gemma4:12b` 約 225 tokens/s、`gemma4:e4b` 約 1,050 tokens/s），需限制片段數與附件長度，舊圖片以文字佔位取代。
   - prompt 的順序已依實測調整（P1「Prompt 的順序與快取」）。仍未實測的情況：歷史很長時截斷的代價、對話中途加入附件、含圖片的訊息。每回合的知識庫片段都要重新讀入，是讀入時間的下限。
4. **檢索品質**：`ILIKE` 加上規則式抽詞能比對中文子字串，但中文 bigram 會帶入雜訊，權重也很粗略；以評測集量化，若關鍵字召回不足，先試模型抽關鍵字，再評估 pg_bigm。另外，問題與筆記用詞不同時（P0 實測：問「兩步驟驗證」，筆記寫「多因素驗證（MFA）」），向量檢索與關鍵字檢索都可能找不到。
5. **安全**：sandbox 隔離、Workspace 路徑限制、核准機制、預覽防護，任何一項偷懶都可能讓 agent 動到不該動的檔案。sandbox 為了建立 namespace 需要額外的容器權限，設定錯誤反而會擴大風險；隔離方式在 P5 實測後定案。
6. **Run 的狀態與續跑**：Run 的狀態轉換（P1）要測試取消、失聯回收與 worker 恢復同時發生的情境。等待核准時要把 Run 的狀態完整寫入 DB，核准後再從 `steps` 重建上下文，實作比單一迴圈複雜，需要測試中斷與續跑的各種情境。
7. **模型選型**：預設的 `gemma4:e4b` 在 L1 的漏用率是 18%，離 20% 的門檻很近；寫檔案時有「說要存檔卻沒有呼叫工具」的情況（4/15），P5 需要偵測並重試，必要時改用 `gemma4:12b`。`gemma4:e4b` 的圖片理解明顯較差。Vision 只測了電腦畫面的截圖，照片與手寫的辨識能力未知。使用者自行下載的模型沒有經過實測，工具判斷可能不可靠。
8. **語音辨識品質**：P0 實測中，部分技術名詞（Docker Compose、PostgreSQL）每次都辨識錯，換成未量化的模型或加入名詞清單都沒有解決；簡繁轉換也可能轉錯詞。以「先填入輸入框讓使用者修改」降低影響，必要時加上辨識後的取代表，或改用備用候選 Breeze ASR 25（見第 3 節）。
9. **文件解析品質**：MarkItDown 對 PDF 的標題與表格還原有限，若 P2 實測不足，PDF 改用 `pymupdf4llm`（AGPL 授權）或 Docling（較重、較慢）。
10. **檢索除錯的向量化**（待決，P3 前決定）：`GET /api/kb/search` 需要把查詢向量化，但 api 不做推論（ADR 0004）。選項是交給 worker 執行再等待結果，或為這個端點開例外。
11. **連網的資料外流**（P6，ADR 0005）：開啟 Web Access 的對話同時具備私人資料、不可信內容與對外連線。程式限制擋得住自組網址與未經核准的關鍵字，但仍有殘餘風險：使用者沒有細看就核准、使用者自己寫在訊息中的私人內容被用作關鍵字、網頁內容經由回覆影響之後的 Run。
12. **連網對小模型的負擔**（P6）：工具變多可能影響工具判斷，搜尋結果與網頁也會佔用上下文、拉長讀入時間；`num_ctx` 16384 下是否足夠需實測。

## 8. 下一步

- P0 的驗收項目都已實測並回填第 3 節。尚未做的選項：以照片與手寫測試 vision、實測 `think` 模式。
- 開始 P1。啟動 Docker 的服務後，重測所有服務同時執行的記憶體。
- 之後可再細化：API 請求 / 回應 schema、資料表 DDL、工具定義與 prompt。
