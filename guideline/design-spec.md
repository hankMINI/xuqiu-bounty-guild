# 需球 App 設計規範（Guideline）

最後更新：2026-11-29
正本：`guideline/`。打開 `guideline.html` 可以直接看到所有顏色、字級、元件和互動狀態。
數字依據：Figma「需球｜完整版（最新）」③ 的 12 張畫面和新首頁 1546:22783，逐一抓實際數值後統一。

---

## 這份怎麼用

| 檔案 | 是什麼 | 誰會用 |
|---|---|---|
| `tokens.json` | **design token 正本**：顏色、字級、間距、圓角、尺寸、動態全部在這裡（W3C Design Tokens 格式） | hank 改設計、Cody 讀 |
| `build_tokens.py` | 改完 tokens.json 跑一次（`python3 build_tokens.py`），自動產生下面三個 | 改 token 的人 |
| `tokens.css` | 每個 token 變成一個 CSS 變數，例：`var(--color-text-primary)`（自動產生，不要手改） | 原型、Cody 的程式 |
| `tokens.js` | 給 guideline.html 畫表格用（自動產生） | guideline.html |
| `components.css` | 共用元件樣式：按鈕、標籤、卡片、彈窗、導覽列⋯，只用 token | 原型、Cody 的程式 |
| `guideline.html` | 打開就能看的規範頁，元件可以點、看得到按下去和送出中的樣子 | 所有人 |
| `設計規範.md` | 這份：規則、元件規格、跟 Figma 的對照；最下面的 token 表自動產生 | 所有人 |

**改東西的規則**
1. 畫面和程式**不寫死數字和色碼**，一律用 token（`var(--…)`）或 components.css 的元件。
2. 要新增或改一個 token：改 `tokens.json` → 跑 `build_tokens.py` → 告訴 hank，在 `決策紀錄.md` 記一筆。不要直接改 tokens.css。
3. 要做新元件：先看 components.css 有沒有可以用的；真的沒有，新元件也只用 token，並在 guideline.html 加一個範例。
4. Cody 那一側照這份做，畫面就會跟 Hank 這側長得一樣，12/8 合併不用再對樣式。

---

## 原則

1. **黑綠白**：墨黑 #24211D 做骨架（深色頁首、主要按鈕、導覽列），白卡放在淺灰頁面底上。**黃綠 #C6F45A 只給「要你動手」的東西**：輪到你、首頁的接受、發需求的＋、本季點數、今天。其他狀態一律用灰，不靠顏色區分。
2. **卡片都一樣**：白底、圓角 15、內距 15、卡片之間 16、上段和下段之間 10（hank 11-29 定）。卡片不加陰影。
3. **膠囊形**：按鈕、標籤、選項、分頁、頭像、導覽列都是圓頭。
4. **點了一定有回饋**：按下去縮小、變暗；送出類先轉圈再打勾；不能按的按了說原因；可以反悔的給「復原」。
5. **能點的最小 44×44**（iOS 規範）。畫面上比較小的元件（書籤、上下箭頭）可點範圍要放大。
6. **字**：中文 Noto Sans TC，數字 Roboto SemiBold，狀態列時間 Inter。字級只用下面「字級」那 17 種。
7. **顏色要看得清楚**：次要文字用 #6A6A6A（對白底 5.4:1，符合 WCAG AA）；最淡的 #A1A1A1 只能用在提示文字、不能按的狀態，不能拿來寫重要內容。
8. **提示的小圓點一律橘色 #FF9100**（`--color-status-attention`；hank 11-29：以設計圖為主）：鈴鐺、未讀通知、要你處理的數字、今天到期、被退回標籤、篩選中都用同一個橘點。紅 #E5484D 只用在字（被退回、錯誤訊息），不拿來做點。翻頁圓點、時間軸節點、日期下的件數點不算提示點。

---

## 跟 Figma 原值的統一對照（這次合併了哪些）

Figma 上有幾組「很接近但不一樣」的值，統一成一個。原型已經照統一後的做；**Figma 還是原值，建議照這張改**，或告訴我哪幾條要照 Figma 原值，我改 token。

| 項目 | Figma 原本 | 統一成 | token |
|---|---|---|---|
| 綠色 | #84BC00、#84BD00 | #84BD00 | `color.base.green` |
| 橘色（要注意的點、星星） | #FF9100、#FA8C1A、#FF7E05 | #FF9100 | `color.base.warning` |
| 次要按鈕底 | #EDEDE8、#EEECE7 | #EDEDE8 | `color.gray.soft` |
| 深色頁首上的次要字 | 白 55%、60%、70% | 白 60% | `color.alpha.white-60` |
| 黃綠底上的字 | #000000、#24211D | 墨黑 #24211D | `color.text.on-accent` |
| 卡片裡灰框的圓角 | 12、14 | 12 | `radius.md` |
| 週月切換外框圓角 | 10 | 12 | `radius.md` |
| 首頁搜尋框外框 | #EAF7FF（淡藍） | #E5E5E3 | `color.border.default` |
| 新任務視窗的任務名 | 24 Black | 22 Bold | `type.title-2` |
| 送出成功的標題 | 28 Black | 28 Bold | `type.title-1` |
| 在等你的頭像外圈 | 漸層外圈（說明書）／#84BC00 實線（Figma） | #84BD00 實線 2px | `color.base.green`、`border-width.avatar` |
| 標籤形狀 | Figma 是膠囊；原型原本誤做成方角 8 | 膠囊 | `radius.full` |
| 工作細節深色頁首下緣 | Figma 28；原型原本誤做成 22 | 28 | `radius.header` |

---

## 元件規格

class 名稱都在 `components.css`。「狀態」欄位是每個元件要做出來的所有樣子。

### 按鈕（.btn）
| 種類 | class | 樣子 | 用在哪 |
|---|---|---|---|
| 主要 | `.btn-primary` | 墨黑底、白字 | 每個畫面最重要的那一顆：下一步、確認送出、送出退回、接受（視窗裡） |
| 強調 | `.btn-accent` | 黃綠底、墨黑字 | 只有首頁待接受卡片的「接受」 |
| 次要 | `.btn-soft` | 淺灰 #EDEDE8 底、墨黑字 | 退回、取消、回首頁、匯出 .md |

| 尺寸 | class | 高 | 字 |
|---|---|---|---|
| 大 | （預設） | 52 | body-l 16 Bold |
| 中 | `.btn-md` | 48 | body-l |
| 小 | `.btn-sm` | 30 | footnote 13 Bold（任務卡上的動作） |
| 圓形圖示 | `.btn-icon` | 48×48 | 圖示 20 |

- 狀態：一般／按下去（縮到 97%、變暗 94%）／不能按（`.is-disabled`，透明度 35%，按了用提示說原因，不要真的鎖死）／送出中（`.is-loading`，轉圈 0.65 秒）／完成（`.is-done`，打勾）／鍵盤選取（綠色外框 2px）。
- 一個畫面只放一顆主要按鈕。彈窗底部固定「左次要 110 寬＋右主要填滿」，中間 10。

### 標籤（.tag）
| 種類 | class | 用在哪 |
|---|---|---|
| 一般 | `.tag-neutral`（#F6F6F6 底） | 狀態：進行中、待開工、等人接、已交件、開放認領 |
| 墨黑 | `.tag-ink` | 需要的技能 |
| 黃綠 | `.tag-accent` | 輪到你驗收、你是設計這一棒、Cody 待補 |
| 紅 | `.tag-danger`（淡紅底＋橘點紅字；提示的點一律橘色） | 被退回：時間不夠 |
| 期限 | `.tag-deadline`（高 30） | 新任務視窗上排的回覆期限 |
- 高 22（任務卡）、`.tag-lg` 26（視窗、工作細節）；左右內距 10；膠囊；字 footnote 13。任務卡最多放 1 個狀態＋3 個技能。

### 選項（.chip、.chip-tool）
- `.chip`：可以選的膠囊，高 34、白底、外框 #E5E5E3；選中（`.is-selected`）變墨黑底白字粗體，前面出現勾。用在 AI 問答的選項、篩選、建議句。
- `.chip-tool`：工具小標籤，高 28、#F6F6F6 底；`.is-ink` 墨黑（匯入 .md）。

### 卡片、灰框
- `.card`：白、圓角 15、內距 15。
- `.box`：卡片裡的灰框（參與的人、人選列），#F6F6F6、圓角 12、內距 12。
- `.divider`：1px #E5E5E3。

### 深色頁首、搜尋、分頁
- `.header-dark`：墨黑、下緣圓角 28。頁面大標 title-1 28 Bold；副標 footnote 13、白 60%。
- `.search`：首頁白色搜尋框，高 40、膠囊、外框 #E5E5E3。
- `.search-dark`：深色頁首上的搜尋框，高 44、圓角 12、白 14% 底；旁邊的篩選鈕 `.icon-btn-dark` 44×44，有篩選時右上黃綠小點。
- `.tab`：深色頁首上的分頁，高 34、膠囊、白 14% 底；選中白底墨黑字；後面帶件數（num-s）。
- `.seg`：週月切換，白 14% 外框圓角 12、選取塊白底圓角 8。

### 輸入（.field）
- 白底、外框 #E5E5E3、圓角 12、內距 12／14；正在打字時外框變墨黑；右下字數 num-s 13、#A1A1A1。

### 頭像（.av）
- 尺寸：`.av-xs` 22（首頁卡片）、預設 26、`.av-md` 30（時間軸）、`.av-lg` 32（人選）。
- 白邊 2px；沒有照片寫名字一個字（#EDEDE8 底）；還沒人負責 `.av-empty`（虛線）。
- `.av-ring`：在等你回應的人，外面一圈綠 2px，**只有這個意思，不當裝飾**。
- `.avs`：一組重疊 -8，最多 3 個，超過寫 +N（`.avs .more`；原型的 `avs()` 會自動算，hank 11-29）。

### 底部導覽列（.nav）
- 高 64、膠囊、墨黑；5 格：首頁、任務、＋發需求、行事曆、成果。
- `.nav-item`：圖示 22＋字 micro 10；沒選 #A1A1A1、選中白字粗體。點目前這一格捲回最上面。
- `.nav-add`：黃綠圓 56，外面一圈頁面底色 4px，往上凸出。

### 彈窗（.overlay、.sheet）
- 從下面升起（0.32 秒），後面暗幕墨黑 55%；點暗幕或 × 關閉。
- 上緣圓角 24、拉把 36×5（#E5E5E3）、左右內距 20。
- 高的（新任務、退回原因）頂到狀態列下面 34；矮的（篩選、貼 mail、換人、加部門）照內容高。
- 標題 title-3 20 Bold；底部按鈕照「按鈕」規則。

### 提示（.toast）
- 只用來說「做完了」：已收藏、已刪掉、已匯出。**不能拿來代替畫面**（點了要去的地方沒做，就做一頁，例如 Cody 待補頁）。
- 墨黑底、白字 13、圓角 12；左邊黃綠勾；可以附「復原」（停 4 秒，一般 2.6 秒）。

### 單選項目（.option）
- 退回原因、換人用。#F6F6F6 底、圓角 15；選中白底＋墨黑框 1.5px，左邊圖示圈變墨黑，右邊圓圈打勾。

### 開關（.switch）
- 51×31；開＝綠 #84BD00、關＝#E5E5E3。首頁牌卡設定用；關最後一張時抖一下並提示「至少要留一張」。

### 其他
- 日期格 `.day`：高 63、圓角 12、淡綠底；今天墨黑底白字；下面點點一件一個（最多 3）。
- 星星 `.stars`：12（任務卡）、21（首頁卡片）；有＝#FF9100、沒有＝#E5E5E3。
- 清單列 `.row-bar`：左邊綠色短條 4×36。任務卡的短條是 3×17，貼左緣、對齊任務名。
- 小圓點：要注意 `.dot-attn`（橘）、今天到期 `.dot-danger`（紅）、通知 `.badge-dot`（橘）。

---

## 動態與點擊回饋

| 什麼時候 | 回饋 | token |
|---|---|---|
| 按下任何能點的東西 | 0.12 秒內縮到 97%、變暗到 94%，放開彈回 | `motion.duration-press`、`motion.press-scale`、`motion.press-brightness` |
| 所有換頁（點進去、返回、切導覽列、登入） | **統一同一種柔和淡入淡出** 0.38 秒：舊畫面留在底下，新畫面慢慢淡進來，不左右推、不分方向（hank 11-29） | `motion.duration-page`、`motion.easing-soft` |
| 打開彈窗 | 從下面升起、暗幕淡入，節奏跟換頁一樣 0.38 秒 | `motion.duration-sheet`、`motion.easing-standard` |
| 首頁待接受卡片 | 左右滑：卡片跟著手指，放開超過 70px 飛出去、下一張補上來；沒滑夠彈回 | `motion.easing-standard` |
| 接受、送出退回、確認送出、我來接、加進需求 | 按鈕先轉圈 0.65 秒，再打勾，才換頁 | `motion.duration-loading` |
| 收藏 | 書籤彈一下 | `motion.duration-fast` |
| 數字變了（首頁小工具） | 數字跳一下 | `motion.duration-fast` |
| 不能按的按了 | 抖兩下＋提示說原因 | — |
| 刪部門、取消收藏、拿掉附件 | 提示裡有「復原」，停 4 秒 | `motion.duration-toast` |
| 系統設定「減少動態」 | 所有動畫縮成一瞬間 | — |
| 震動 | Android 輕震；iPhone 的網頁不能震動（Safari 不開放） | — |

---

## 寫給 Cody

- 載入順序：先 `tokens.css`，再 `components.css`，最後才是自己頁面的版面 CSS。根元素加 `class="xq"`。
- 版面 CSS 只寫「怎麼排」（位置、寬度、grid），顏色、字級、圓角、間距一律用 `var(--…)`。
- 接下來你那側的畫面（專案會議室、交件、驗收、處理退回、修改項目、我的成果），原型裡都有一頁「Cody 待補」，寫了每頁要有什麼，可以直接照著做。
- 共用的示範資料欄位在 `專案說明書.md`「一個任務要記的資料」和「示範案件表」。
- 有任何新的顏色或尺寸，先跟 hank 說，加進 tokens.json，不要在自己的檔案裡另外定。

---

## Token 一覽

<!-- tokens:start（這段由 build_tokens.py 自動產生，不要手改） -->

#### 顏色（color）

| token | CSS 變數 | 值 | 用在哪 |
|---|---|---|---|
| `color.base.ink` | `--color-base-ink` | #24211D | 墨黑：主要文字、深色頁首、主要按鈕、導覽列 |
| `color.base.white` | `--color-base-white` | #FFFFFF | 白：卡片、深色底上的字 |
| `color.base.lime` | `--color-base-lime` | #C6F45A | 黃綠：輪到你、接受、發需求＋、本季點數、選取中的日期 |
| `color.base.green` | `--color-base-green` | #84BD00 | 綠：小工具圖示、清單左邊短條、在等你的外圈（Figma 原有 #84BC00、#84BD00 兩種，統一成 #84BD00） |
| `color.base.green-50` | `--color-base-green-50` | #F1F5E9 | 淡綠：小工具圖示圓底、這週期限的日期格 |
| `color.base.danger` | `--color-base-danger` | #E5484D | 紅：被退回、今天到期的字、錯誤（提示的小圓點不用紅，一律用橘，hank 11-29） |
| `color.base.danger-50` | `--color-base-danger-50` | #FDECEC | 淡紅：被退回標籤的底 |
| `color.base.warning` | `--color-base-warning` | #FF9100 | 橘：所有提示的小圓點（鈴鐺、未讀通知、要你處理的數字、今天到期、被退回、篩選中）、待修改、難易度星星（hank 11-29：提示的點都是橘色；Figma 原有 #FF9100、#FA8C1A、#FF7E05 三種，統一成 #FF9100） |
| `color.base.purple` | `--color-base-purple` | #9B8AF0 | 紫：只用在登入頁的裝飾菱形 |
| `color.gray.page` | `--color-gray-page` | #F2F2F2 | 頁面底 |
| `color.gray.sunken` | `--color-gray-sunken` | #F6F6F6 | 卡片裡面的灰框：參與的人、人選列、狀態標籤、工具小標籤、AI 說明 |
| `color.gray.soft` | `--color-gray-soft` | #EDEDE8 | 次要按鈕底：退回、取消、回首頁、匯出 .md（Figma 原有 #EDEDE8、#EEECE7，統一成 #EDEDE8） |
| `color.gray.line` | `--color-gray-line` | #E5E5E3 | 分隔線、視窗拉把、時間軸連線、選項外框 |
| `color.gray.500` | `--color-gray-500` | #A1A1A1 | 最淡的字：提示文字、導覽列沒選的字、不能按（對白底只有 2.6:1，不能拿來寫重要內容） |
| `color.gray.700` | `--color-gray-700` | #6A6A6A | 次要文字（對白底 5.4:1，符合 WCAG AA） |
| `color.gray.800` | `--color-gray-800` | #565656 | 首頁疊卡後面兩張（透明度 80%、60%） |
| `color.gradient.home-top` | `--color-gradient-home-top` | linear-gradient(165deg, #ECFF3D 0%, #CAE4BD 86%) | 首頁頂部的黃綠漸層（11-29 hank 改版，取代墨黑頂部） |
| `color.alpha.white-14` | `--color-alpha-white-14` | rgba(255, 255, 255, 0.14) | 深色頁首上的搜尋框、分頁、週月切換的底 |
| `color.alpha.white-25` | `--color-alpha-white-25` | rgba(255, 255, 255, 0.25) | 深色頁首上進度條還沒走到的格 |
| `color.alpha.white-60` | `--color-alpha-white-60` | rgba(255, 255, 255, 0.60) | 深色頁首上的次要文字（Figma 原有 55%、60%、70%，統一成 60%） |
| `color.alpha.ink-55` | `--color-alpha-ink-55` | rgba(36, 33, 29, 0.55) | 彈窗後面的暗幕 |
| `color.text.primary` | `--color-text-primary` | {color.base.ink} | — |
| `color.text.secondary` | `--color-text-secondary` | {color.gray.700} | — |
| `color.text.tertiary` | `--color-text-tertiary` | {color.gray.500} | — |
| `color.text.inverse` | `--color-text-inverse` | {color.base.white} | — |
| `color.text.inverse-secondary` | `--color-text-inverse-secondary` | {color.alpha.white-60} | — |
| `color.text.danger` | `--color-text-danger` | {color.base.danger} | — |
| `color.text.on-accent` | `--color-text-on-accent` | {color.base.ink} | 黃綠底上的字一律墨黑（Figma 有一處 #000000，統一成墨黑） |
| `color.surface.page` | `--color-surface-page` | {color.gray.page} | — |
| `color.surface.card` | `--color-surface-card` | {color.base.white} | — |
| `color.surface.sunken` | `--color-surface-sunken` | {color.gray.sunken} | — |
| `color.surface.soft` | `--color-surface-soft` | {color.gray.soft} | — |
| `color.surface.dark` | `--color-surface-dark` | {color.base.ink} | — |
| `color.surface.on-dark` | `--color-surface-on-dark` | {color.alpha.white-14} | — |
| `color.surface.on-dark-strong` | `--color-surface-on-dark-strong` | {color.alpha.white-25} | — |
| `color.surface.overlay` | `--color-surface-overlay` | {color.alpha.ink-55} | — |
| `color.surface.accent` | `--color-surface-accent` | {color.base.lime} | — |
| `color.surface.accent-subtle` | `--color-surface-accent-subtle` | {color.base.green-50} | — |
| `color.surface.danger-subtle` | `--color-surface-danger-subtle` | {color.base.danger-50} | — |
| `color.border.default` | `--color-border-default` | {color.gray.line} | — |
| `color.border.strong` | `--color-border-strong` | {color.base.ink} | — |
| `color.border.avatar` | `--color-border-avatar` | {color.base.white} | — |
| `color.icon.default` | `--color-icon-default` | {color.base.ink} | — |
| `color.icon.accent` | `--color-icon-accent` | {color.base.green} | — |
| `color.icon.muted` | `--color-icon-muted` | {color.gray.500} | — |
| `color.status.attention` | `--color-status-attention` | {color.base.warning} | — |
| `color.status.danger` | `--color-status-danger` | {color.base.danger} | — |
| `color.status.rating` | `--color-status-rating` | {color.base.warning} | — |
| `color.status.rating-off` | `--color-status-rating-off` | {color.gray.line} | — |

#### 字型（font）

| token | CSS 變數 | 值 | 用在哪 |
|---|---|---|---|
| `font.family.sans` | `--font-family-sans` | "Noto Sans TC", -apple-system, "PingFang TC", sans-serif | 所有中文和一般文字 |
| `font.family.num` | `--font-family-num` | Roboto, "Noto Sans TC", sans-serif | 大數字、日期、計數 |
| `font.family.status` | `--font-family-status` | Inter, Roboto, sans-serif | 只用在狀態列的 9:41 |
| `font.weight.regular` | `--font-weight-regular` | 400 | — |
| `font.weight.medium` | `--font-weight-medium` | 500 | — |
| `font.weight.semibold` | `--font-weight-semibold` | 600 | 只給數字（Roboto SemiBold） |
| `font.weight.bold` | `--font-weight-bold` | 700 | — |
| `font.weight.black` | `--font-weight-black` | 900 | — |

#### 字級（type）

| token | CSS 變數 | 值 | 用在哪 |
|---|---|---|---|
| `type.display-xl` | `--type-display-xl` | 44px / 行高 56px / 字重 bold | 登入頁標語 |
| `type.display` | `--type-display` | 26px / 行高 32px / 字重 black | 首頁待接受卡片的任務名 |
| `type.title-1` | `--type-title-1` | 28px / 行高 34px / 字重 bold | 頁面大標：任務清單、行事曆、需求送出了（Figma 送出成功原本是 Black，統一成 Bold） |
| `type.title-2` | `--type-title-2` | 22px / 行高 30px / 字重 bold | 發需求每一步的標題、新任務視窗的任務名（Figma 原本 24 Black，統一成 22 Bold） |
| `type.title-3` | `--type-title-3` | 20px / 行高 28px / 字重 bold | 段落標題（個人化助手、這週 N 件）、視窗標題、工作細節的任務名 |
| `type.greeting` | `--type-greeting` | 18px / 行高 24px / 字重 medium | 首頁的早安、今天有 N 新任務 |
| `type.headline` | `--type-headline` | 17px / 行高 24px / 字重 medium | 小工具標題、卡片標題 |
| `type.body-l` | `--type-body-l` | 16px / 行高 22px / 字重 bold | 任務卡的任務名、按鈕字、輸入框（輸入框用 regular） |
| `type.body` | `--type-body` | 15px / 行高 22px / 字重 regular | 內文、清單標題（清單標題用 medium） |
| `type.callout` | `--type-callout` | 14px / 行高 20px / 字重 regular | 第二行說明、搜尋框、選項 |
| `type.footnote` | `--type-footnote` | 13px / 行高 18px / 字重 medium | 小字（#1207・設計）、標籤 |
| `type.caption` | `--type-caption` | 12px / 行高 16px / 字重 regular | 時間、補充說明 |
| `type.micro` | `--type-micro` | 10px / 行高 14px / 字重 medium | 導覽列的字 |
| `type.num-xl` | `--type-num-xl` | 25px / 行高 30px / 字重 semibold | 小工具標題旁的大數字（hank 11-29 定 25） |
| `type.num-l` | `--type-num-l` | 24px / 行高 28px / 字重 semibold | 一排數字格、今天有 3 的 3 |
| `type.num-m` | `--type-num-m` | 16px / 行高 20px / 字重 semibold | 日期 |
| `type.num-s` | `--type-num-s` | 13px / 行高 16px / 字重 semibold | 分頁上的件數、字數 |

#### 間距（space）

| token | CSS 變數 | 值 | 用在哪 |
|---|---|---|---|
| `space.0-5` | `--space-0-5` | 2px | — |
| `space.1` | `--space-1` | 4px | — |
| `space.1-5` | `--space-1-5` | 6px | — |
| `space.2` | `--space-2` | 8px | — |
| `space.2-5` | `--space-2-5` | 10px | — |
| `space.3` | `--space-3` | 12px | — |
| `space.3-5` | `--space-3-5` | 14px | — |
| `space.4` | `--space-4` | 16px | — |
| `space.5` | `--space-5` | 20px | — |
| `space.6` | `--space-6` | 24px | — |
| `space.8` | `--space-8` | 32px | — |
| `space.10` | `--space-10` | 40px | — |
| `space.gutter` | `--space-gutter` | {space.4} | 頁面左右留白 16 |
| `space.card-padding` | `--space-card-padding` | 15px | 卡片內距（hank 11-29 定 15） |
| `space.card-gap` | `--space-card-gap` | {space.4} | 卡片和卡片之間 16 |
| `space.card-inner-gap` | `--space-card-inner-gap` | {space.2-5} | 卡片上段和下段之間 10 |
| `space.sheet-padding` | `--space-sheet-padding` | {space.5} | 彈窗左右內距 20 |
| `space.section-gap` | `--space-section-gap` | {space.4} | 段落標題上下 16 |

#### 圓角（radius）

| token | CSS 變數 | 值 | 用在哪 |
|---|---|---|---|
| `radius.xs` | `--radius-xs` | 3px | 視窗拉把、進度條 |
| `radius.sm` | `--radius-sm` | 8px | 週月切換裡的選取塊 |
| `radius.md` | `--radius-md` | 12px | 卡片裡的灰框、日期格、輸入框、深色頁首上的搜尋框（Figma 原有 12、14，統一成 12） |
| `radius.card` | `--radius-card` | 15px | 卡片、退回原因選項、AI 說明框（hank 11-29 定 15） |
| `radius.lg` | `--radius-lg` | 24px | 首頁待接受卡片、彈窗上緣 |
| `radius.header` | `--radius-header` | 28px | 深色頁首的下緣 |
| `radius.full` | `--radius-full` | 999px | 膠囊形：按鈕、標籤、選項、分頁、頭像、導覽列 |

#### 尺寸（size）

| token | CSS 變數 | 值 | 用在哪 |
|---|---|---|---|
| `size.button-lg` | `--size-button-lg` | 52px | 頁面底部的主要按鈕、彈窗底部按鈕 |
| `size.button-md` | `--size-button-md` | 48px | 首頁待接受卡片的退回、接受 |
| `size.button-sm` | `--size-button-sm` | 30px | 任務卡上的動作按鈕 |
| `size.button-icon` | `--size-button-icon` | 48px | 圓形圖示按鈕（AI 問答送出） |
| `size.tag` | `--size-tag` | 22px | 狀態標籤、技能標籤（任務卡） |
| `size.tag-lg` | `--size-tag-lg` | 26px | 技能標籤（視窗、工作細節） |
| `size.chip` | `--size-chip` | 34px | 可以選的選項、建議句 |
| `size.chip-tool` | `--size-chip-tool` | 28px | 匯入 .md、貼 mail、截圖 |
| `size.tab` | `--size-tab` | 34px | 深色頁首上的分頁 |
| `size.input` | `--size-input` | 44px | 深色頁首上的搜尋框、篩選鈕 |
| `size.search` | `--size-search` | 40px | 首頁白色搜尋框 |
| `size.nav` | `--size-nav` | 64px | 底部導覽列 |
| `size.nav-add` | `--size-nav-add` | 56px | 導覽列中間的發需求＋ |
| `size.avatar-xs` | `--size-avatar-xs` | 22px | — |
| `size.avatar-sm` | `--size-avatar-sm` | 26px | — |
| `size.avatar-md` | `--size-avatar-md` | 30px | — |
| `size.avatar-lg` | `--size-avatar-lg` | 32px | — |
| `size.icon-sm` | `--size-icon-sm` | 16px | — |
| `size.icon` | `--size-icon` | 20px | — |
| `size.icon-lg` | `--size-icon-lg` | 24px | — |
| `size.widget-icon` | `--size-widget-icon` | 34px | 小工具的實心圖示 |
| `size.day-cell` | `--size-day-cell` | 63px | 這週期限日期格的高 |
| `size.list-bar` | `--size-list-bar` | 4px | 清單左邊綠色短條的寬（任務卡是 3×17） |
| `size.touch-min` | `--size-touch-min` | 44px | 能點的東西最小 44×44（iOS 規範），畫面上小的元件要把可點範圍放大 |

#### 線寬（border-width）

| token | CSS 變數 | 值 | 用在哪 |
|---|---|---|---|
| `border-width.default` | `--border-width-default` | 1px | — |
| `border-width.strong` | `--border-width-strong` | 1.5px | 選取中的選項、空心圈 |
| `border-width.avatar` | `--border-width-avatar` | 2px | 頭像白邊、在等你外圈 |

#### 透明度（opacity）

| token | CSS 變數 | 值 | 用在哪 |
|---|---|---|---|
| `opacity.disabled` | `--opacity-disabled` | 0.35 | 不能按的按鈕 |
| `opacity.stack-2` | `--opacity-stack-2` | 0.8 | 疊卡第二張 |
| `opacity.stack-3` | `--opacity-stack-3` | 0.6 | 疊卡第三張 |

#### 陰影（shadow）

| token | CSS 變數 | 值 | 用在哪 |
|---|---|---|---|
| `shadow.banner` | `--shadow-banner` | 0 10px 30px rgba(0, 0, 0, 0.18) | 只用在手機通知橫幅；其他元件都不加陰影 |

#### 動態（motion）

| token | CSS 變數 | 值 | 用在哪 |
|---|---|---|---|
| `motion.duration-press` | `--motion-duration-press` | 120ms | 按下去的回饋 |
| `motion.duration-fast` | `--motion-duration-fast` | 200ms | 勾選、切換、數字跳動 |
| `motion.duration-page` | `--motion-duration-page` | 380ms | 所有換頁統一：柔和的淡入淡出（舊畫面留在底下，新畫面淡進來）；不左右推、不分方向（hank 11-29） |
| `motion.duration-sheet` | `--motion-duration-sheet` | 380ms | 彈窗升起（跟換頁一樣的節奏） |
| `motion.duration-loading` | `--motion-duration-loading` | 650ms | 送出類按鈕轉圈的時間 |
| `motion.duration-toast` | `--motion-duration-toast` | 2600ms | 提示停留時間 |
| `motion.easing-standard` | `--motion-easing-standard` | cubic-bezier(0.2, 0.8, 0.2, 1) | 彈窗升起、卡片補位 |
| `motion.easing-soft` | `--motion-easing-soft` | cubic-bezier(0.45, 0, 0.25, 1) | 換頁淡入淡出（慢進慢出，比較柔） |
| `motion.press-scale` | `--motion-press-scale` | 0.97 | 按下去縮小到 97% |
| `motion.press-brightness` | `--motion-press-brightness` | 0.94 | 按下去變暗到 94% |
<!-- tokens:end -->
