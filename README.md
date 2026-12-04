# 需球 Bounty Guild｜App

敘事設計課期末專題（第一組）。Hank 做發需求那一側（A1–A5），Cody 做接需求那一側（C1–C7）。12/8 合併跑一次完整流程，12/15 發表。

**第一次拿到這包？先看 [`HANDOFF.md`](HANDOFF.md)（怎麼打開、自己那段在哪、怎麼改、怎麼上傳）。**

## 怎麼打開

- 線上（正式版）：https://hankmini.github.io/xuqiu-bounty-guild/ （總入口會自動跳到 `office/`，用電腦打開）
- 設計規範：https://hankmini.github.io/xuqiu-bounty-guild/guideline-office/guideline.html
- 下載到自己電腦：打開 `office/index.html`，需要連網路（3D 引擎和字型從網路載入）。

## 資料夾

| 路徑 | 誰的 | 放什麼 |
|---|---|---|
| `office/index.html` | Hank | 主檔：Hank 那側（登入、首頁、任務清單、詳情、通知、發需求 5 步）、共用示範資料、3D 辦公室 |
| `office/cody.js`、`office/cody.css` | Cody | Cody 那側（C1 專案會議室、C2 交件、C3 驗收、C4 處理回踢、C5 修改項目、C6 我的成果、C7 協作地圖）的畫面、規則、樣式 |
| `office/avatars/` | 共用 | 3D 頭像（組員網站的角色） |
| `guideline-office/` | 共用 | **現在用的設計規範**（辦公室版）：`tokens.css` 數值、`guideline.html` 說明頁 |
| `guideline/` | 共用 | 手機版舊規範；辦公室版只借幾個基本色，不用再照它做新東西 |
| `HANDOFF.md` | 共用 | 接手說明 |

## 合作規則

1. **各改各的檔**：Hank 改 `office/index.html`，Cody 改 `office/cody.js`、`office/cody.css`。要改對方的檔，用講的。
2. **`main` 是線上正式版**：推上 `main` 幾分鐘後線上網站就換掉，所以不直接在 `main` 改。
   - Cody 在 `cody` 分支改，自己確認畫面沒壞，再開 Pull Request 合進 `main`。
   - Hank 的正本在自己電腦，上傳前會先把 GitHub 上 Cody 改過的拉回去合併，不會蓋掉 Cody 的修改。
3. **樣式只用規範的數值**：顏色、字級、間距、圓角用 `guideline-office/tokens.css` 的變數（例如 `var(--d-ink)`、`var(--d-sp-4)`）。要新增或改數值，先跟對方講。
4. **交接點是「確認送出」**：Hank 那側送出的球，就是 Cody 那側接到的球；兩邊共用同一份示範資料（`S`）。

## 注意

- 人名都是假的，示範資料是編的。
- 原型的資料存在自己的瀏覽器裡；左邊選單有「重設示範資料」可以回到一開始。
