# 需球 Bounty Guild｜接手說明（2026-12-04）

給拿到這包、要接著做的人。合作規則的短版在 `README.md`。

## 1. 怎麼打開

1. 下載：GitHub 頁面右上綠色「Code」→「Download ZIP」，或 `git clone https://github.com/hankMINI/xuqiu-bounty-guild.git`。
2. 用 Chrome 打開 `office/index.html`（3D 辦公室版，桌機用）。
3. 需要連網路：3D 引擎（three.js 0.170）和字型從網路載入，離線會是空白。
4. 如果直接點兩下開檔，3D 沒出來：在資料夾裡開終端機打 `python3 -m http.server`，再打開 http://localhost:8000/office/ 。
5. 示範資料存在你自己的瀏覽器裡；左邊選單有「重設示範資料」可以回到一開始。

## 2. 資料夾怎麼分

```
xuqiu-bounty-guild/
├─ index.html          總入口，自動跳到 office/
├─ README.md           專案簡介、合作規則
├─ HANDOFF.md          這份
├─ office/             3D 辦公室版（主要版本）
│  ├─ index.html       Hank：A 側畫面、共用示範資料、3D 辦公室
│  ├─ cody.js          Cody：C1–C7 的畫面和規則
│  ├─ cody.css         Cody：C1–C7 的樣式
│  └─ avatars/         3D 頭像
├─ guideline-office/   現在用的設計規範
│  ├─ tokens.css       顏色、字級、間距、圓角、毛玻璃、陰影的數值
│  └─ guideline.html   規範說明頁，瀏覽器打開看
└─ guideline/          手機版舊規範（辦公室版只借幾個基本色）
```

## 3. 誰負責哪一塊

| 區塊 | 誰 | 檔案 |
|---|---|---|
| A 側：登入、首頁（員工／主管／老闆）、任務清單、詳情、通知、發需求 5 步、第一次教學 | Hank | `office/index.html` |
| C 側：C1 專案會議室、C2 交件、C3 驗收、C4 處理回踢、C5 修改項目、C6 我的成果、C7 協作地圖 | Cody | `office/cody.js`、`office/cody.css` |
| 3D 辦公室（球、人物、動畫） | Hank | `office/index.html` 的 `<script type="module">` 那段 |
| 交接點 | 共同 | 「確認送出」：A 側送出的球，就是 C 側接到的球 |

`cody.js` 的載入順序已經排好：主檔的程式 → `cody.js` → 主檔最後的「開始」那段。
`cody.js` 用到的共用資料和小工具（`S` 示範資料、`P` 人、`show()` 開面板、`save()` 存檔⋯）都定義在主檔，直接用就好，不要另外再定一份。

小提醒：主檔後面幾段「統一視覺」的規則會再蓋過 `cody.css` 的一些顏色。改了顏色沒變的話，在 `index.html` 搜尋 `.c-` 就找得到，跟 Hank 講一聲再改。

## 4. 規範怎麼用

- 顏色、字級、間距一律用 `guideline-office/tokens.css` 的變數（例如 `var(--d-ink)`、`var(--d-sp-4)`），不要另外寫死數字。
- 現在的配色（12-04）：
  - 底色：暖米 #F4EFE7。
  - 文字：暖深棕 #24211D。
  - 卡片：白色毛玻璃。
  - 萊姆綠 #C6F45A：只當小點綴。要寫成字時用深綠 #4C7300。
  - 按鈕：一律深色。
  - 紅色：只給錯誤和被回踢。
- 桌機最小字 15px；字級 8 級、間距用 4 的倍數、圓角 4 種，細節看 `guideline-office/guideline.html`。

## 5. 改完怎麼上傳（Cody）

1. 切到 `cody` 分支：`git checkout cody`，先拉最新：`git pull origin main`。
2. 只改 `office/cody.js`、`office/cody.css`。
3. 打開 `office/index.html` 自己點一遍，確認沒壞。
4. `git add office/cody.js office/cody.css` → `git commit -m "說明改了什麼"` → `git push origin cody`。
5. 到 GitHub 開 Pull Request（`cody` → `main`），跟 Hank 說一聲。合進 `main` 後幾分鐘，線上網站就會更新。

不熟 git 的話，也可以直接把改好的 `cody.js`、`cody.css` 傳給 Hank，由 Hank 放上去。

## 6. 注意

- 人名都是假的，示範資料是編的。
- 這裡只有網站；設計過程、規格書、決策紀錄在 Hank 那邊，有疑問直接問。
