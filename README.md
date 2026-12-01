# 需球 Bounty Guild｜App

敘事設計課期末專題（第一組）。Hank 做發需求那一側（A1–A5），Cody 做接需求那一側（B0–B5）。12/8 合併跑一次完整流程，12/15 發表。

## 怎麼打開

**主要版本：3D 辦公室版（桌機）：https://hankmini.github.io/xuqiu-bounty-guild/**（總入口會自動跳到 `office/`）
用電腦打開。整層辦公室的 3D 俯視圖，左邊圖示列展開功能面板；Hank 的 A1–A5 和 Cody 的 C1–C7 都在裡面（Cody 的畫面是照他的 cody.js 規則重畫成桌機版）。
手機版已經拿掉（hank 12-01），只做桌機辦公室版。　｜　設計規範：https://hankmini.github.io/xuqiu-bounty-guild/guideline/guideline.html


| 要看什麼 | 打開哪個檔 |
|---|---|
| 3D 辦公室版（主要版本，桌機） | `office/index.html`：Hank 的 A1–A5＋Cody 的 C1–C7、傳球動畫、協作地圖 |
| 設計規範（顏色、字級、間距、圓角、元件） | `guideline/guideline.html` |

直接用瀏覽器打開就可以，不用安裝任何東西。

## 資料夾（照 Cody 定的合作方式）

| 資料夾 | 誰的 | 放什麼 |
|---|---|---|
| `guideline/` | 共用 | design token（`tokens.json` 是正本）和共用元件樣式（`components.css`）。兩邊的畫面都讀這份，不各自另外定顏色和尺寸 |
| `office/` | Hank | 3D 辦公室版（主要版本）。正本在 Hank 電腦裡，這裡是放上網路的複製檔；Cody 的新修改請傳給 Hank 套進來 |

規則：
1. 各自的畫面放各自的資料夾，**不直接改對方的檔案**；要改對方的東西用講的。
2. 樣式只用 `guideline/` 的 token（`var(--color-text-primary)` 這種）。要新增或改 token：改 `guideline/tokens.json`，跑 `python3 guideline/build_tokens.py`，再告訴對方。
3. 交接點是「確認送出」。Cody 那側（C1–C7）已經重畫在辦公室版裡；Cody 有新的修改，傳給 Hank 套進 `office/`。

## 注意

- 人名都是假的；`office/avatars/` 的頭像是組員網站的 3D 角色。
- 原型的資料存在自己瀏覽器裡；電腦版左邊有「重設示範資料」可以回到一開始。
