# 系統規劃書｜版本變更紀錄

> [`spec.md`](./spec.md) 各版本的變更摘要，新的版本在最上面。文中的「第 N 節」指該版本規劃書的章節。

**v0.16**

- P1 新增「現在時間與即時資訊」：每個 Run 在 user 訊息附上現在時間，時區由前端取自使用者的電腦；`runs` 加入 `timezone`。
- system prompt 需寫明沒有即時資訊時直接說明。
- 新增 P6「連網查證」：每個對話的 Web Access 開關（預設關閉）、`web_search` 與 `web_fetch`、獨立的 `egress` 服務（ADR 0005）。
- 第 6.5 節加入「固定選項的欄位」：狀態等欄位以 `text` 加 `CHECK` 儲存，程式以 `StrEnum` 定義。
- P1 起不自動載入外部圖片，SPA 與 HTML 預覽加上 CSP，避免資料經由圖片網址外流（第 6.4 節）。
- P1「模型管理」寫明 Embedding 與 STT 模型的資訊來源與顯示方式；第 6.8 節加入第一次安裝時準備模型的步驟。
- STT 模型加入備用候選 Breeze ASR 25（尚未實測）。
- 版本變更紀錄移到獨立的檔案 `spec-changelog.md`，規劃書不再有第 9 節。

**v0.15**

- 「推論閘門」改名為「推論名額」（Inference Slot），並加入術語表；機制不變。以下較早版本的紀錄保留舊名稱。
- P1「模型管理」補上 `num_ctx` 的可選範圍與生效時機；`runs` 加入 `num_ctx`。
- `/settings` 與 `/chat` 加入頁內目錄（`PageToc`）。
- 第 6.6 節加入視窗寬度的支援目標（RWD）：1024px 以上完整支援、861–1023px 不破版，手機不特別設計。

**v0.14**

- 修正取消 Run 的規則：執行中的 Run 改由 worker 完成取消，才能保存已產生的部分回覆；`runs` 加入 `cancel_requested_at`。
- 修正與 ADR 0004 不一致的描述：架構圖、型號的設定方式、下載模型的串流方式；`/api/settings` 提前到 P1。
- 補上列出 Knowledge Source 的 API；檢索除錯的向量化列為待決。
- 推論閘門的初值統一為 1；DevNote 的字數改為實際計算的結果。
- 畫面 demo 加入模型管理，並更新模型資料。

**v0.13**

- P1 新增「Run 的狀態轉換」：Run 的每次狀態轉換都是條件式更新，終止狀態不再改變；worker 以 heartbeat 確認 Run 仍屬於自己；區分 `queued` 狀態與 `queued` 事件；`runs` worker 的並行數要大於推論閘門的上限。
- P1 新增「Prompt 的順序與快取」：順序改為 system + 附件 + 歷史 + 知識庫片段 + user 訊息（原本附件與知識庫片段排在歷史之後），並訂出截斷歷史的方式。

**v0.12**

- 預設 Chat 模型由暫定的 `gemma4:12b` 改為 `gemma4:e4b`，`gemma4:12b` 保留為可選的備用模型；回填兩者的比較結果。
- P1 新增「模型管理」：在 `/settings` 列出、下載、移除本機的 Ollama 模型，並設定各模型的能力標記；預設 Chat 模型由使用者設定（ADR 0004）。新增 `model_settings` 資料表與對應的 API。
- 含圖片的訊息建議使用 `gemma4:12b`，處理方式待 P2 實作時決定。

**v0.11**

- 回填 Vision 的 P0 實測結果：Chat 模型 `gemma4:12b` 同時擔任 Vision 模型。
- P2 圖片加入大圖小字可能讀錯的注意事項，處理方式待實作時決定。
- P0 的驗收項目都已實測，第 8 節的下一步改為 P1。

**v0.10**

- 回填同時執行的 P0 實測結果：三個模型服務合計最高約 17.7GB，Chat 模型的記憶體預算由 15GB 改為 17GB；P1 需加上 Docker 重測。
- 寫明語音辨識不經過推論閘門。

**v0.9**

- 評測集由 36 題補到 81 題，涵蓋更新後的 DevNote（19 篇中的 18 篇）。
- Embedding 的查詢與文件前綴由「不需要」改為待 P3 確認。

**v0.8**

- 回填 Embedding 的 P0 實測結果：Embedding 模型暫定 `embeddinggemma`（768 維）。
- 切塊長度不得超過 Embedding 模型可讀入的長度。
- 評測集建立初版 36 題，命中單位由整篇筆記改為段落。

**v0.7**

- 回填 STT 的 P0 實測結果：STT 模型暫定 `large-v3-turbo`（q5 量化），whisper-server 約佔 0.8GB。
- P2 語音輸入加入「辨識後以取代表修正固定錯的技術名詞」的選項，待實作時決定。

**v0.6**

- 回填 `gemma4:12b` 的 P0 實測結果：Chat 模型暫定 `gemma4:12b`，`num_ctx` 以 16384 為目標，記憶體預算改為 15GB。
- 工具判斷實測達標，新對話的預設 Permission Ceiling 由暫定改為初值 L1。
- 明定不採用中國廠商的模型。
- 第 7 節加入實測發現的風險：prompt 讀入時間、prompt 順序與快取（待決）、工具呼叫的異常情況。

**v0.5**

- 取消「一般聊天 / Cowork」的區分，也不再使用 Cowork 這個名稱：每個對話都綁定一個 Workspace，每個 Run 由模型自行判斷是否使用工具（ADR 0003，取代 ADR 0002 的一部分）。
- Workspace 在建立對話時自動建立，不詢問使用者；可在 `/settings` 指定新對話要用的 Workspace。對話設定中可查看資料夾路徑，第一則訊息前可改綁。
- 資料夾由 worker 在第一個 Run 開始時建立；刪除對話時一併處理沒有其他對話綁定的 Workspace。
- 不具備 `tools` 能力的模型仍可選用，該 Run 不提供工具。
- Auto Retrieval 適用於所有對話（預設開），P4 起與 `search_notes` 工具並存。
- 推論閘門改以單次模型呼叫為單位，優先序改依 Step 區分。
- Permission Ceiling 成為控制工具範圍的唯一設定，新對話的預設值暫定 L1。
- P0 加入工具判斷實測，第 7 節加入對應的風險與退路。

**v0.4**

- 只調整文件結構，不變更任何設計決策。
- 新增第 2 節「核心概念」，以關係圖說明 Conversation、Run、Step、Workspace。
- 新增第 4 節「架構總覽」：先說明 P1 的起步架構，再列出各階段加入的服務；完整拓撲移到 6.1。
- 原本的功能分析（F1–F3）、Run 執行模型與開發路線合併為第 5 節「依階段的功能規格」，各項機制移到它真正需要的階段（例如核准續跑與條件式更新移到 P5）。
- API、資料表、前端頁面與元件標註加入的階段。
- 版本變更紀錄移到文件最後。

**v0.3**

- sandbox 每次執行只看得到目標 Workspace，並以獨立網路與 db、redis 隔開（ADR 0001 補充）。
- Workspace 檔案與上傳檔的預覽加上防護，避免 agent 產出的 HTML / SVG 在前端網域執行。
- Run 加入 heartbeat 與失聯回收；Step 狀態以條件式更新推進，保證同一個工具呼叫不會執行兩次。
- 明定關鍵字檢索的查詢詞抽取方式（英文詞 + 中文 bigram）。
- 補齊各服務的 volume 掛載；folder 類型的 Knowledge Source 需掛載進 worker。
- 附件處理改用獨立的 `attachments` 佇列與 worker，推論閘門優先序高於 Cowork Run 與知識庫同步。
- 上傳附件時必須指定對話；附件在送出訊息後才複製到 Workspace；定期清理未送出的附件。

**v0.2**

- 對話與 Cowork 任務合併：每則 user 訊息觸發一個 Run，Cowork 是「綁定 Workspace 的對話」（ADR 0002）。
- 所有 Run 一律由 worker 執行，事件經 Redis Streams 轉發，前端改用 `GET` + `EventSource` 訂閱。
- L2 程式執行改用獨立的 sandbox 服務，不掛載 `docker.sock`（ADR 0001）。
- 新增 Workspace、Permission Ceiling、Allowlist Rule、Artifact 等概念與資料表；移除 `agent_tasks`。
- 依 DevNote 實際結構調整 RAG：不使用 front matter、改以資料夾路徑作為分類、不安裝 pg_bigm、加入評測集。
