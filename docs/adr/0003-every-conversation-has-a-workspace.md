# 每個對話都綁定 Workspace，由模型決定是否使用工具

v0.2–v0.4 以「對話是否綁定 Workspace」區分一般聊天與 Cowork（ADR 0002）：使用者在建立對話時選擇要不要綁定，未綁定的對話沒有工具。這要求使用者在開口前就判斷這次需不需要工具；而 Workspace 在第一則訊息後鎖定，中途才發現需要工具時只能開新對話。因此改為：每個對話在建立時自動綁定一個 Workspace，每個 Run 都附上 Permission Ceiling 以內的工具定義，由模型自行判斷要直接回答（一個 Step）還是呼叫工具（多個 Step）。「Cowork」這個名稱不再使用。

ADR 0002「只保留 Conversation 一個實體」的決定不變，本篇取代的是其中「一般聊天沒有工具、Cowork 是綁定 Workspace 的對話」的區分。

> 前提已於 2026-12-27 實測：`gemma4:e4b` 與 `gemma4:12b` 的工具判斷都通過標準，預設 Permission Ceiling 為 L1（spec 第 3 節）。只測了模型的第一次回應，多個 Step 的穩定度待 P4 驗證。

## Considered Options

- **維持手動綁定（ADR 0002 原案）**：未綁定的對話不附工具定義，小模型的一般回答最穩定，但使用者要先選模式。
- **第一次需要寫檔時才建立 Workspace**：不會產生用不到的 Workspace，但唯讀工具（`list_files`、`read_file`）與上傳檔複製在那之前沒有作用範圍，規則會分成兩段。
- **預設只開放 L0，需要寫檔時再請使用者調高 Permission Ceiling**：較保守，但等於又回到手動切換。保留為退路（見 Consequences）。

## Consequences

- 這個決定的前提是小模型能可靠地判斷何時該用工具，決定時尚未驗證。P0 加入混合題目實測（誤用率、漏用率、附上工具定義後的一般回答品質）。結果不理想時的退路，依序為：新對話的預設 Permission Ceiling 降為 L0、在 Permission Ceiling 加入「不使用工具」的選項、回到由使用者明確開啟工具。
- Permission Ceiling 成為控制工具範圍的唯一設定。安全邊界不變：L1 需核准或符合 Allowlist Rule，L2 一律需核准、不可列入 Allowlist Rule。
- 核准要求可能出現在任何對話中。自動檢索帶進 prompt 的筆記片段也可能誘導模型呼叫工具，影響範圍仍由核准機制與 Workspace 邊界限制。
- 不能再用「對話是否綁定 Workspace」決定行為，三處規則隨之改變：
  - Auto Retrieval 適用於所有對話，並與 `search_notes` 工具並存。
  - 不具備 `tools` 能力的模型仍可選用，只是該 Run 沒有工具。
  - 推論閘門的優先序改以 Step 區分（Run 的第一次模型呼叫優先於後續的模型呼叫），閘門因此以單次模型呼叫為單位取得與釋放。
- Workspace 的數量會隨對話增加。資料夾延後到第一個 Run 才由 worker 建立；刪除對話時一併處理沒有其他對話綁定的 Workspace。
- 自動建立的 Workspace 沒有 Allowlist Rule，每次寫入都要核准。是否提供「新 Workspace 的預設規則」留待 P5 決定。
