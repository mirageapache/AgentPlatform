# 語音辨識實測（P0）

日期：2026-12-27。環境：M4 Pro、24 GB、whisper.cpp 1.9.6（Homebrew）、ffmpeg 9.1。

目的是選定 STT 模型，並確認中英夾雜的技術名詞辨識到什麼程度。只有 8 句、一位語者，結果只能看出明顯的問題，不足以比較相近的模型。

## 做法

- 語者照下方的稿子以平常語氣唸，一句一個檔案（語音備忘錄，m4a，每段 7–10 秒）。錄音是個人聲音，沒有放進版控。
- 以 ffmpeg 轉成 16kHz 單聲道 WAV，再用 `whisper-cli -l zh` 辨識，每個設定各跑一次。
- 比對的是文字，沒有人工重聽錄音；語者實際多唸或少唸的字無法與辨識錯誤區分。

稿子（17 個技術名詞）：

1. 幫我查一下筆記裡 Docker Compose 的 volume 要怎麼設定。
2. 我想把這個 API 從 REST 改成 GraphQL，有什麼需要注意的地方？
3. 請解釋 JavaScript 的 closure 是什麼，並且給我一個簡單的範例。
4. PostgreSQL 的 index 太多會不會影響寫入效能？
5. 這個 Vue component 的 props 更新了，可是畫面沒有重新 render。
6. 把 uploads 資料夾裡的會議紀錄整理成摘要，存成 Markdown 檔。
7. 我昨天部署到 Cloud Run 之後，一直出現 503 的錯誤，要從哪裡開始查？
8. 下週三下午三點要跟客戶開會，請幫我列出需要準備的資料。

三種 initial prompt：

- **無**
- **繁體提示**：`以下是繁體中文的句子，夾雜英文技術名詞。`
- **繁體提示 + 名詞清單**：上一句後面接「例如 Docker Compose、volume、REST、…」，清單包含稿子裡的名詞，因此這一欄是偏樂觀的結果。

## 結果

| 項目 | `large-v3-turbo-q5_0`（574 MB） | `large-v3-turbo`（1.6 GB） |
|---|---|---|
| 技術名詞正確數：無提示 / 繁體提示 / 加名詞清單 | 13 / 13 / 14 | 13 / 13 / 13 |
| 無提示時輸出簡體的句數 | 2 | 1 |
| 有提示時輸出簡體的句數 | 0 | 0 |
| 8 段的辨識時間（`whisper-cli`，含載入） | 約 5.6 秒 | 約 5.3 秒 |

各名詞的辨識結果：

| 原稿 | q5_0 | 未量化 |
|---|---|---|
| Docker Compose | DAC Composter、大顆 composter、Duck Compose | DACCompost、大顆 Compost、Duck Compose |
| PostgreSQL | Progress Seql、Progress SQL | Progress SQL、Progress Seql |
| Vue | view；加名詞清單後正確 | view、ViewComponent |
| uploads | アップロード（日文） | Upload |
| 摘要 | 災藥、栽藥；加名詞清單後正確 | 正確 |
| 資料夾 | 資料牆、資料卡 | 資料卡 |

- 其餘 13 個名詞（API、REST、GraphQL、JavaScript、closure、index、component、props、render、volume、Markdown、Cloud Run、503）在所有設定下都正確。
- Docker Compose、PostgreSQL、資料夾在六次辨識中沒有一次正確。
- 有提示時偶爾漏字或多字：q5_0 的第 3 句漏掉「是什麼」；未量化的第 2 句多出「囉。」。
- 純中文的第 8 句只有「列出」變成「列」。

## whisper-server 的記憶體

`whisper-server -m ggml-large-v3-turbo-q5_0.bin -l zh`，以 `footprint` 量測：

| 時間點 | 記憶體 |
|---|---|
| 啟動後閒置 | 806 MB |
| 辨識 24 次後 | 829 MB（也是峰值） |

以 HTTP 送 8 段錄音共 5.1 秒。未量化模型的記憶體沒有量到。

## 結論

- STT 模型暫定 `large-v3-turbo-q5_0`：準確度與未量化版分不出高下，檔案與記憶體較小。
- 繁體的 initial prompt 是必要的。OpenCC 的簡繁轉換這次沒有測。
- 名詞清單的幫助有限，換模型也解決不了固定錯的名詞；辨識結果必須先讓使用者確認再送出。

## 尚未量測

- 較小的模型（small、medium）。
- 較長的錄音（接近 2 分鐘的上限）、其他語者與收音環境。

與 Chat 模型、Embedding 模型同時執行的結果見 [memory.gemma4_12b.md](../tool_eval/results/memory.gemma4_12b.md)。
