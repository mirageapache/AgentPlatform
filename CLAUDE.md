# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 專案現況

地端 AI 助理平台（單機、單人）：Ollama 模型 + FastAPI 後端 + Vue 3 前端，提供對話、知識庫 RAG，以及能在對話的 Workspace 內執行多步驟工作的 agent。

**P0（模型實測）的驗收項目都已實測，結果在 spec 第 3 節；P1 尚未開始，平台本身還沒有任何程式碼**：沒有 `Makefile`、`docker-compose.yml`、`api/app/`、`web/`。下方的指令與結構都是 [docs/spec.md](docs/spec.md) 規劃的目標；建立這些檔案時應照規格實作，不要假設它們已存在。

[api/tests/stt_eval/](api/tests/stt_eval/) 與 [api/tests/vision_eval/](api/tests/vision_eval/) 是 P0 語音辨識與圖片理解實測的紀錄，[api/tests/rag_eval/](api/tests/rag_eval/) 是檢索評測集的題目與 P0 的 Embedding 實測紀錄（三者都沒有程式）。唯一的程式是 [api/tests/tool_eval/](api/tests/tool_eval/)：P0 的工具判斷實測，直接呼叫 Ollama API 的獨立腳本，只用 Python 標準函式庫（`python3 run.py run --mode quick`、`python3 test_scoring.py`），用法見該資料夾的 README。

## 文件與寫作慣例

- [CONTEXT.md](CONTEXT.md) 是術語表。文件與程式命名一律使用其中的術語，並避開每個術語下 `_Avoid_` 列出的說法（例如不說「任務 / Task」而說 Conversation 或 Run；不說「tag」而說 Category；不說「RAG」指稱自動檢索而說 Auto Retrieval）。
- [docs/spec.md](docs/spec.md) 是系統規劃書，目前為 v0.16，版本變更紀錄在 [docs/spec-changelog.md](docs/spec-changelog.md)。修改規格時更新 spec 標題的版本號，並在變更紀錄加上摘要。
- [docs/adr/](docs/adr/) 存放架構決策紀錄，檔名 `NNNN-kebab-case.md`，格式為：標題、背景與決定、`## Considered Options`、`## Consequences`。推翻或新增重大決策時寫新的 ADR，並在 spec 中引用（例如「（ADR 0001）」）。
- 文件以繁體中文撰寫，技術名詞保留英文。
- [docs/ui-demo/](docs/ui-demo/) 是畫面 demo（單一 HTML，資料為假資料）。規格的畫面行為改變時一併更新。

## 規劃中的指令（尚未建立）

根目錄 `Makefile` 為統一入口：`make dev`、`make test`、`make migrate`、`make gen-types`、`make rag-eval`。
- `api/` 以 `uv` + `pyproject.toml` 管理相依；`web/` 以 npm 或 pnpm 管理；前端開發時在本機 `npm run dev`。
- 不使用 Nx / Turborepo / pnpm workspaces 等 monorepo 工具。

## 架構重點（跨多個檔案才看得出來的部分）

**服務拓撲**：Docker 內有 `api`、`worker` / `worker-attachments` / `worker-ingest` / `beat`（與 api 同映像）、`db`（PostgreSQL 16 + pgvector）、`redis`、`sandbox`。各服務的 volume 掛載與網路劃分見 spec 第 6.1 節（api 對 `workspace/` 唯讀；`sandbox` 網路只有 worker 與 sandbox）。P6 加入 `egress` 服務（對外連線）。Ollama 與 whisper-server 跑在 macOS 本機（為了 Metal GPU），容器以 `host.docker.internal` 連線。

**Run 執行模型**（核心，P1 起所有功能都建在上面）：
- 只有一個實體 Conversation；每則 user 訊息觸發一個 Run，Run 由多個 Step（模型呼叫或工具呼叫）組成。每個對話都綁定一個 Workspace，每個 Run 都附上 Permission Ceiling 以內的工具定義，由模型決定直接回答（一個 Step）或呼叫工具（多個 Step）；沒有「聊天 / Cowork」模式之分，也不使用 Cowork 這個名稱（ADR 0002、ADR 0003）。
- **所有 Run 都在 Celery worker 執行**，不在 api 的請求生命週期內。worker 把事件寫入 Redis Streams（每個 Run 一個 stream），api 的 `GET /api/runs/{id}/events` 讀 stream 轉成 SSE，支援 `Last-Event-ID`。前端用 `POST` 送訊息拿 `run_id`，再用 `EventSource` 訂閱。
- 客戶端斷線不會取消 Run；只有 `POST /api/runs/{id}/cancel` 會。
- 一個對話同時只能有一個進行中的 Run（`runs` 的部分唯一索引，status ∈ queued / running / awaiting_approval），否則回 409。
- 等待核准時 Run 進入 `awaiting_approval`、釋放推論名額並結束 Celery 工作；核准 / 拒絕後重新排入工作，**從 `steps` 表重建上下文**續跑。因此 Step 的 input / output 必須完整寫入 DB。
- worker 定期更新 `runs.heartbeat_at`，beat 把失聯的 Run 標為 `failed`。Celery 不用 `acks_late`；Run 與 Step 的狀態一律以條件式 `UPDATE ... WHERE status = ...` 推進，更新到 0 列的一方必須放棄、不再寫入（spec P1「Run 的狀態轉換」），保證工具呼叫只執行一次，也避免已結束的 Run 被改寫。
- Celery 佇列分 `runs`、`attachments`、`ingest`，各由獨立的 worker 服務消費。Redis 推論名額跨行程共用、以單次模型呼叫為單位取得與釋放，有優先序：Run 的第一次模型呼叫 > 附件處理 > 同一個 Run 後續的模型呼叫 > 知識庫 ingest。

**單一出入口原則**：`services/ollama_client.py` 是唯一呼叫 Ollama 的地方，`services/stt_client.py` 是唯一呼叫 whisper-server 的地方，`services/parsers/` 對外只提供 `parse(file) -> Markdown`。api 除了模型管理（清單、下載、移除）外不直接呼叫 Ollama，也不做推論。

**安全邊界**（不可放寬）：
- 工具分級 L0 唯讀 / L1 寫入 Workspace / L2 執行程式。等級屬於工具本身；超過對話 Permission Ceiling 的工具定義不提供給模型，模型不具備 `tools` 能力時不提供任何工具定義。
- L2 永遠需要人工核准、永遠不能列入 Allowlist Rule。Allowlist Rule 只能是「工具 + Workspace 內路徑 glob」。
- 所有檔案路徑限制在 Workspace 內（防 path traversal 與 symlink 逃逸）。
- L2 透過獨立的 `sandbox` 服務以 HTTP 執行；每次執行在獨立 namespace 中只看得到目標 Workspace、以非 root uid 執行。**worker 絕不掛載 `docker.sock`**（ADR 0001）。
- agent 產出的檔案與上傳檔都是不可信內容：預覽 API 必須加 `nosniff` / `Content-Disposition` / CSP sandbox 標頭，前端 markdown-it 關閉 raw HTML，HTML / SVG 只在無 `allow-scripts` 的 iframe 中顯示。
- 連網工具（P6，ADR 0005）：每個對話的 Web Access 預設關閉；`web_fetch` 只能讀使用者貼過或搜尋回傳過的網址；對話用過 Private Content 後，每次 `web_search` 都要核准；讀過網路內容的 Run 不套用 Allowlist Rule。對外連線只能經由獨立的 `egress` 服務。
- 不自動載入外部圖片（P1 起）：圖片網址可以夾帶資料外流，回覆、Markdown 與 HTML 預覽都適用，並以 CSP 的 `img-src` 作為第二層防護。
- 拒絕核准不終止 Run，而是把拒絕與理由回饋給模型；連續被拒 N 次（初值 3）才終止。

**其他跨模組約束**：
- Embedding 模型全系統唯一，記錄於 `system_meta`；更換時 `kb_chunks` 與 `attachment_excerpts` 全部重算。向量維度不寫死。
- 模型名稱、能力標記（`tools` / `vision`）、`num_ctx` 等不寫死在程式：設定檔提供初值，各模型的設定由使用者在 `/settings` 管理並存於 `model_settings`（ADR 0004）。預設 Chat 模型由使用者設定，初值是 `gemma4:e4b`，`gemma4:12b` 為可選的備用模型。
- Prompt 的順序是 system prompt 與工具定義 → 全文附件 → 歷史 → 這一回合的現在時間、知識庫片段與 user 訊息：不變的內容放前面，才能重用 Ollama 的快取。system prompt 不放每回合會變的內容；現在時間以 `runs.created_at` 與 `runs.timezone` 換算（容器是 UTC，時區由前端的 `X-Timezone` 標頭提供）；歷史要分批截斷（spec P1「Prompt 的順序與快取」）。
- 訊息為線性結構；重新生成 / 編輯後重送以 `superseded_at` 軟刪除，被取代的訊息不進 prompt 歷史；已寫入 Workspace 的 Artifact 不還原。
- 每個對話都綁定一個 Workspace：建立對話時自動建立（或使用設定中指定的），第一則訊息後鎖定。api 對 `workspace/` 唯讀，資料夾的建立與刪除由 worker 執行。
- Auto Retrieval 適用於所有對話（每個對話一個開關，預設開），在 Run 開始前檢索一次；`search_notes` 工具與它並存，同一個 Run 已放進 prompt 的片段不重複回傳。
- 附件上傳時就歸屬於對話（`attachments.conversation_id`），送出訊息後才由 worker 複製到 Workspace 的 `uploads/`。
- 中文關鍵字檢索用 `ILIKE`（不裝 pg_bigm），查詢詞以規則抽取（英文詞 + 中文 bigram），與向量檢索以 RRF 合併。調整切塊或檢索參數後要重跑 `api/tests/rag_eval/` 的 recall@5 並與基準值比較。
- 調整 system prompt 或工具定義後要重跑 `api/tests/tool_eval/`，確認誤用率與漏用率仍在通過標準內。
- 固定選項的欄位（例如 `runs.status`）以 `text` 加具名的 `CHECK` 儲存，程式以 `StrEnum` 定義並只使用其成員；不存數字，也不用 PostgreSQL 的 `ENUM` 型別（spec 第 6.5 節）。

**前後端型別同步**：REST 型別由 `openapi-typescript` 從 `/openapi.json` 產生到 `web/src/api/types.ts`（`make gen-types`）。SSE 事件不在 OpenAPI 內，後端定義於 `schemas/events.py`，前端型別手動維護，**兩邊必須在同一個 commit 修改**。
