# L2 程式執行使用獨立的 sandbox 服務，不掛載 docker.sock

worker 本身跑在 Docker 內，若要為每次 L2 執行動態啟動容器，就必須把 `docker.sock` 掛給 worker，等同把主機 root 權限交給一個依 LLM 輸出行事的程式。因此改為在 compose 中常駐一個獨立的 `sandbox` 服務：只接在 `internal: true` 的網路（無對外連線）、只掛載 workspace、以 HTTP 接收要執行的程式碼並限制 CPU / 記憶體 / 時間。worker 透過該服務執行程式，永遠不接觸 Docker daemon。

## Considered Options

- **worker 掛載 docker.sock，每次執行起新容器**：隔離最乾淨，但 worker 一旦被 prompt injection 誘導，就能控制整台主機。
- **v1 不做 L2**：最安全，但 Excel 分析等需求（spec P2「文件解析」）就無法實現。

## Consequences

- sandbox 是常駐容器，前後兩次執行之間可能殘留狀態（暫存檔、行程）。因此每次執行都在新的子行程與新的 tmpfs `/tmp` 中進行，結束時終止整個行程群組。
- sandbox 掛載整個 `workspace/`，若直接執行程式碼，L2 就能讀寫其他 Workspace。因此子行程必須在獨立的 mount namespace 中只看到目標 Workspace，並以非 root、與 supervisor 不同的 uid 執行（v0.3 補充，細節見 spec P5「sandbox 隔離」）。建立 namespace 需要給 sandbox 容器額外的權限，這些權限不能給 worker。
- `internal: true` 的 `sandbox` 網路上只能有 worker 與 sandbox；db、redis、api 放在另一個網路，否則 sandbox 中的程式碼可以直接連到資料庫。
