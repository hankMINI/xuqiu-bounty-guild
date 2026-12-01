# 需球 Bounty Guild｜App

敘事設計課期末專題（第一組）。Hank 做發需求那一側（A1–A5），Cody 做接需求那一側（B0–B5）。12/8 合併跑一次完整流程，12/15 發表。

## 怎麼打開

**主要版本：3D 辦公室版（桌機）：https://hankmini.github.io/xuqiu-bounty-guild/**（總入口會自動跳到 `office/`）
用電腦打開。整層辦公室的 3D 俯視圖，左邊圖示列展開功能面板；Hank 的 A1–A5 和 Cody 的 C1–C7 都在裡面（Cody 的畫面是照他的 cody.js 規則重畫成桌機版）。

手機版原型（舊的主版本，保留）：https://hankmini.github.io/xuqiu-bounty-guild/hank/　｜　設計規範：https://hankmini.github.io/xuqiu-bounty-guild/guideline/guideline.html

**頁面架構圖（誰做到哪、每頁編號）：https://hankmini.github.io/xuqiu-bounty-guild/hank/sitemap.html**　要討論哪一頁，說編號就好（例：N3 是發需求的 AI 收斂需求單）。這頁是程式從 App 產生的，縮圖是 App 的即時畫面，不手改。

| 要看什麼 | 打開哪個檔 |
|---|---|
| 3D 辦公室版（主要版本，桌機） | `office/index.html`：Hank 的 A1–A5＋Cody 的 C1–C7、傳球動畫、協作地圖 |
| 手機版原型（保留） | `hank/index.html`：電腦打開有左邊流程目錄，手機打開是全螢幕 |
| 設計規範（顏色、字級、間距、圓角、元件） | `guideline/guideline.html` |
| 頁面架構圖（每頁編號、誰做、做到哪、按鈕去哪） | `hank/sitemap.html` |

直接用瀏覽器打開就可以，不用安裝任何東西。

## 資料夾（照 Cody 定的合作方式）

| 資料夾 | 誰的 | 放什麼 |
|---|---|---|
| `guideline/` | 共用 | design token（`tokens.json` 是正本）和共用元件樣式（`components.css`）。兩邊的畫面都讀這份，不各自另外定顏色和尺寸 |
| `hank/` | Hank | A1–A5：登入、首頁、新任務通知、任務清單、工作細節、行事曆、發需求 5 步 |
| `cody/` | Cody | B0–B5：專案會議室、交件、驗收、處理退回、點數入帳、協作地圖 |
| `office/` | Hank | 3D 辦公室版（主要版本）。正本在 Hank 電腦裡，這裡是放上網路的複製檔；Cody 的新修改請傳給 Hank 套進來 |

規則：
1. 各自的畫面放各自的資料夾，**不直接改對方的檔案**；要改對方的東西用講的。
2. 樣式只用 `guideline/` 的 token（`var(--color-text-primary)` 這種）。要新增或改 token：改 `guideline/tokens.json`，跑 `python3 guideline/build_tokens.py`，再告訴對方。
3. 交接點是「確認送出」。Hank 原型裡點到 Cody 那側的地方，都會到一頁「Cody 待補」，寫了那頁之後要有什麼（清單在 `cody/README.md`）。
4. 示範資料目前寫在 `hank/index.html` 的 `SEED_TASKS`（每個任務的欄位：編號、分類、發起人、狀態、期限、難易度、需要的技能、需求單）。等 Cody 的資料格式定了，再一起整理成共用的資料檔。

## 注意

- 人名都是假的；`hank/avatars/` 的頭像是 AI 產生的虛構人物。
- 原型的資料存在自己瀏覽器裡；電腦版左邊有「重設示範資料」可以回到一開始。
