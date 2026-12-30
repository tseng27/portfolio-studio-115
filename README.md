# 歷程製作所

115-1「多媒體與人工智慧科技」學習歷程網站。學生在瀏覽器填寫六個單元的紀錄，預覽後列印成 A4 PDF。

- 網站沒有後端。文字與圖片只存在學生自己的瀏覽器，可下載 JSON 備份並匯入還原。
- `example-portfolio.pdf` 是給學生參考的成品範例。
- 網站內的範例人物與經驗皆為虛構。**請勿把學生的備份檔、作品或名單放進這個公開儲存庫。**

## 修改方式

1. 編輯 `src/`：`base.html`（版面與樣式）、`ui.js`（內容與功能）、`book.js`（匯出的 A4 排版）、`art.js`（插圖）。
2. 執行 `node scripts/build.cjs` 產生 `index.html`。
3. 提交並推送，GitHub Pages 會更新網站。

圖示使用 [Lucide](https://lucide.dev)，授權文字附於 `index.html` 結尾。
