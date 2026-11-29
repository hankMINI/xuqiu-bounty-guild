/* 由 _工具/更新架構圖.py 產生，不要手改。 */
window.MAP = {
 "generated": "2026-11-29 18:56",
 "proto": "index.html",
 "groups": [
  {
   "name": "開始",
   "note": "Cody 分工 A1"
  },
  {
   "name": "首頁",
   "note": "Cody 分工 A2、B0"
  },
  {
   "name": "接需求",
   "note": "Cody 分工 B1（畫面 Hank 做）"
  },
  {
   "name": "看任務",
   "note": "Cody 分工 A2、A5、B0"
  },
  {
   "name": "發需求",
   "note": "Cody 分工 A3、A4"
  },
  {
   "name": "Cody 待補",
   "note": "Cody 分工 A5、B2–B5"
  }
 ],
 "nodes": [
  {
   "key": "login",
   "group": "開始",
   "code": "S1",
   "cody": "A1",
   "name": "登入（帳號密碼）",
   "spec": "細節規格 › 登入",
   "owner": "hank",
   "built": true,
   "f": [
    "F-01"
   ],
   "desc": "「需求來了」那張直接輸入公司帳號密碼；示範帳密已填好",
   "features": [
    {
     "id": "F-01",
     "name": "登入、判斷職級",
     "status": "做一半（職級判斷、示範身分切換還沒做）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "forgot",
   "group": "開始",
   "code": "S2",
   "cody": "A1",
   "name": "忘記密碼",
   "spec": "細節規格 › 登入",
   "owner": "hank",
   "built": true,
   "f": [
    "F-01"
   ],
   "desc": "忘記密碼：說明找公司重設，示範用 0000 看登入失敗",
   "features": [
    {
     "id": "F-01",
     "name": "登入、判斷職級",
     "status": "做一半（職級判斷、示範身分切換還沒做）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "me",
   "group": "開始",
   "code": "S3",
   "cody": "A1",
   "name": "我的帳號（登出）",
   "spec": "細節規格 › 登入",
   "owner": "hank",
   "built": true,
   "f": [
    "F-01"
   ],
   "desc": "右上頭像打開；登出回登入，切換示範身分之後再做",
   "features": [
    {
     "id": "F-01",
     "name": "登入、判斷職級",
     "status": "做一半（職級判斷、示範身分切換還沒做）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "home",
   "group": "首頁",
   "code": "H1",
   "cody": "A2",
   "name": "首頁（疊卡＋個人化助手）",
   "spec": "細節規格 › 個人工作總覽",
   "owner": "hank",
   "built": true,
   "f": [
    "F-02"
   ],
   "desc": "職員首頁：待接受疊卡＋4 張小工具",
   "features": [
    {
     "id": "F-02",
     "name": "個人工作總覽（職員）",
     "status": "做好了（App 流程原型）",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "notif",
   "group": "首頁",
   "code": "H2",
   "cody": "B0",
   "name": "通知中心",
   "spec": "細節規格 › 通知中心",
   "owner": "hank",
   "built": true,
   "f": [
    "F-20"
   ],
   "desc": "右上鈴鐺進來；點一則跳到那件事",
   "features": [
    {
     "id": "F-20",
     "name": "通知中心",
     "status": "做好了（App 流程原型：5 則示範、已讀、點了跳過去）",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "cards",
   "group": "首頁",
   "code": "H3",
   "cody": "A2",
   "name": "首頁牌卡設定",
   "spec": "細節規格 › 個人工作總覽（F-25）",
   "owner": "hank",
   "built": true,
   "f": [
    "F-25"
   ],
   "desc": "首頁小工具開關、排順序",
   "features": [
    {
     "id": "F-25",
     "name": "首頁牌卡設定",
     "status": "做好了（App 流程原型：開關、上下移，存在這台手機）",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "newtask",
   "group": "接需求",
   "code": "R1",
   "cody": "B1",
   "name": "新任務視窗（接受）",
   "spec": "細節規格 › 新任務通知",
   "owner": "hank",
   "built": true,
   "f": [
    "F-11"
   ],
   "desc": "新任務視窗：接受或退回（畫面 Hank 做，接受後交給 Cody）",
   "features": [
    {
     "id": "F-11",
     "name": "新任務通知",
     "status": "做好了（畫面）；接受之後 Cody 延伸",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "reject",
   "group": "接需求",
   "code": "R2",
   "cody": "B1",
   "name": "退回原因",
   "spec": "規則表 › 退回往上送",
   "owner": "hank",
   "built": true,
   "f": [
    "F-11"
   ],
   "desc": "退回要選原因，先送給發起人（往上送是 Cody 的 C4）",
   "features": [
    {
     "id": "F-11",
     "name": "新任務通知",
     "status": "做好了（畫面）；接受之後 Cody 延伸",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "claim",
   "group": "接需求",
   "code": "R3",
   "cody": "B1",
   "name": "開放認領（我來接）",
   "spec": "細節規格 › 新任務通知、任務清單",
   "owner": "hank",
   "built": true,
   "f": [
    "F-11",
    "F-19"
   ],
   "desc": "任務清單「開放認領」的我來接",
   "features": [
    {
     "id": "F-11",
     "name": "新任務通知",
     "status": "做好了（畫面）；接受之後 Cody 延伸",
     "kind": "做好了"
    },
    {
     "id": "F-19",
     "name": "任務清單",
     "status": "做好了（App 流程原型）",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "list",
   "group": "看任務",
   "code": "T1",
   "cody": "A2",
   "name": "任務清單",
   "spec": "細節規格 › 任務清單",
   "owner": "hank",
   "built": true,
   "f": [
    "F-19",
    "F-30",
    "F-27"
   ],
   "desc": "分頁、搜尋、收藏；首頁原本的五個分頁搬來這裡",
   "features": [
    {
     "id": "F-19",
     "name": "任務清單",
     "status": "做好了（App 流程原型）",
     "kind": "做好了"
    },
    {
     "id": "F-30",
     "name": "搜尋",
     "status": "做好了（App 流程原型：首頁點搜尋到任務清單，可以打編號、名稱、技能、部門）",
     "kind": "做好了"
    },
    {
     "id": "F-27",
     "name": "收藏",
     "status": "做好了（App 流程原型；延伸，待確認）",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "filter",
   "group": "看任務",
   "code": "T2",
   "cody": "A2",
   "name": "篩選",
   "spec": "細節規格 › 任務清單",
   "owner": "hank",
   "built": true,
   "f": [
    "F-19"
   ],
   "desc": "任務清單的篩選條件",
   "features": [
    {
     "id": "F-19",
     "name": "任務清單",
     "status": "做好了（App 流程原型）",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "detail",
   "group": "看任務",
   "code": "T3",
   "cody": "A5",
   "name": "工作細節（#1188）",
   "spec": "細節規格 › 工作細節",
   "owner": "hank",
   "built": true,
   "f": [
    "F-28",
    "F-29"
   ],
   "desc": "工作細節：交接進度、需求單、修改項目、匯出 .md",
   "features": [
    {
     "id": "F-28",
     "name": "工作細節＋交接進度",
     "status": "做好了（App 流程原型：每一件都能看，底部按鈕依狀態換；交件、驗收、修改項目、匯入 .md 到 Cody 待補頁）",
     "kind": "做好了"
    },
    {
     "id": "F-29",
     "name": ".md 匯入匯出＋AI 分析",
     "status": "做一半（App 流程原型：發需求①「匯入 .md」可以選檔，選完跳到需求單，但內容還沒真的讀進去；工作細節「匯出 .md」會真的下載；工作細節「匯入 .md」到 Cody 待補頁；AI 分析是寫死的示範）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "cal",
   "group": "看任務",
   "code": "T4",
   "cody": "B0",
   "name": "行事曆（週）",
   "spec": "細節規格 › 行事曆",
   "owner": "hank",
   "built": true,
   "f": [
    "F-26"
   ],
   "desc": "行事曆（週）：導覽列第四格、首頁這週行程",
   "features": [
    {
     "id": "F-26",
     "name": "行事曆",
     "status": "做好了（App 流程原型：週、月、換週換月）",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "calm",
   "group": "看任務",
   "code": "T5",
   "cody": "B0",
   "name": "行事曆（月）",
   "spec": "細節規格 › 行事曆",
   "owner": "hank",
   "built": true,
   "f": [
    "F-26"
   ],
   "desc": "行事曆（月）",
   "features": [
    {
     "id": "F-26",
     "name": "行事曆",
     "status": "做好了（App 流程原型：週、月、換週換月）",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "s1",
   "group": "發需求",
   "code": "N1",
   "cody": "A3",
   "name": "① 一句話說需求",
   "spec": "細節規格 › 發需求；流程 1",
   "owner": "hank",
   "built": true,
   "f": [
    "F-06",
    "F-29"
   ],
   "desc": "一句話說需求；可以貼 mail、附截圖、匯入 .md",
   "features": [
    {
     "id": "F-06",
     "name": "一句話說需求",
     "status": "做好了",
     "kind": "做好了"
    },
    {
     "id": "F-29",
     "name": ".md 匯入匯出＋AI 分析",
     "status": "做一半（App 流程原型：發需求①「匯入 .md」可以選檔，選完跳到需求單，但內容還沒真的讀進去；工作細節「匯出 .md」會真的下載；工作細節「匯入 .md」到 Cody 待補頁；AI 分析是寫死的示範）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "mail",
   "group": "發需求",
   "code": "N1a",
   "cody": "A3",
   "name": "貼 mail",
   "spec": "細節規格 › 發需求",
   "owner": "hank",
   "built": true,
   "f": [
    "F-06"
   ],
   "desc": "貼 mail：把信件內容貼進來當需求原文",
   "features": [
    {
     "id": "F-06",
     "name": "一句話說需求",
     "status": "做好了",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "s2",
   "group": "發需求",
   "code": "N2",
   "cody": "A3",
   "name": "② AI 一問一答",
   "spec": "流程 1 第 2 步",
   "owner": "hank",
   "built": true,
   "f": [
    "F-07"
   ],
   "desc": "AI 一次問一題，最多 5 題，可以跳過",
   "features": [
    {
     "id": "F-07",
     "name": "AI 一問一答",
     "status": "做一半（App 流程原型：示範對話，題目是寫死的，可以選、打字、跳過；不是真的 AI）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "s3",
   "group": "發需求",
   "code": "N3",
   "cody": "A3",
   "name": "③ AI 收斂需求單",
   "spec": "流程 1 第 3 步",
   "owner": "hank",
   "built": true,
   "f": [
    "F-08"
   ],
   "desc": "三欄需求單：要什麼、做到哪、為什麼",
   "features": [
    {
     "id": "F-08",
     "name": "AI 收斂需求單",
     "status": "做一半（App 流程原型：內容是寫死的示範，第 2 題勾的欄位會帶進「做到哪」第一條；每欄少於 4 個字送不出去；不是真的 AI）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "s4",
   "group": "發需求",
   "code": "N4",
   "cody": "A4",
   "name": "④ AI 推薦發送名單",
   "spec": "流程 1 第 4 步",
   "owner": "hank",
   "built": true,
   "f": [
    "F-09"
   ],
   "desc": "AI 推薦多個部門和人選，附理由",
   "features": [
    {
     "id": "F-09",
     "name": "AI 推薦發送名單",
     "status": "做一半（App 流程原型：多個部門、刪部門、加部門、換人附理由都能點；推薦是寫死的示範，不是真的 AI）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "swap",
   "group": "發需求",
   "code": "N4a",
   "cody": "A4",
   "name": "換人",
   "spec": "細節規格 › 發需求",
   "owner": "hank",
   "built": true,
   "f": [
    "F-09"
   ],
   "desc": "換人：看建議理由，選別人",
   "features": [
    {
     "id": "F-09",
     "name": "AI 推薦發送名單",
     "status": "做一半（App 流程原型：多個部門、刪部門、加部門、換人附理由都能點；推薦是寫死的示範，不是真的 AI）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "adddept",
   "group": "發需求",
   "code": "N4b",
   "cody": "A4",
   "name": "加部門",
   "spec": "細節規格 › 發需求",
   "owner": "hank",
   "built": true,
   "f": [
    "F-09"
   ],
   "desc": "加部門",
   "features": [
    {
     "id": "F-09",
     "name": "AI 推薦發送名單",
     "status": "做一半（App 流程原型：多個部門、刪部門、加部門、換人附理由都能點；推薦是寫死的示範，不是真的 AI）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "s5",
   "group": "發需求",
   "code": "N5",
   "cody": "A4",
   "name": "⑤ 送出成功",
   "spec": "流程 1 第 5 步（交接點）",
   "owner": "hank",
   "built": true,
   "f": [
    "F-10"
   ],
   "desc": "確認送出＝交接點；之後是 Cody 那側",
   "features": [
    {
     "id": "F-10",
     "name": "確認送出",
     "status": "做好了",
     "kind": "做好了"
    }
   ]
  },
  {
   "key": "c-room",
   "group": "Cody 待補",
   "code": "C1",
   "cody": "A5",
   "name": "專案會議室",
   "spec": "頁面地圖 › App 流程原型（Cody 待補頁）",
   "owner": "cody",
   "built": true,
   "f": [
    "F-12",
    "F-13",
    "F-14",
    "F-15"
   ],
   "desc": "接受之後的第一頁",
   "features": [
    {
     "id": "F-12",
     "name": "專案會議室",
     "status": "規劃中",
     "kind": "規劃中"
    },
    {
     "id": "F-13",
     "name": "開工會議錄音、AI 會議記錄",
     "status": "規劃中",
     "kind": "規劃中"
    },
    {
     "id": "F-14",
     "name": "主任務單與子任務",
     "status": "規劃中",
     "kind": "規劃中"
    },
    {
     "id": "F-15",
     "name": "主管定難易度、派工",
     "status": "規劃中",
     "kind": "規劃中"
    }
   ]
  },
  {
   "key": "c-deliver",
   "group": "Cody 待補",
   "code": "C2",
   "cody": "B3",
   "name": "交件",
   "spec": "頁面地圖 › App 流程原型（Cody 待補頁）",
   "owner": "cody",
   "built": true,
   "f": [
    "F-17"
   ],
   "desc": "照做到哪打勾、交件給下一棒",
   "features": [
    {
     "id": "F-17",
     "name": "打勾、交件",
     "status": "規劃中",
     "kind": "規劃中"
    }
   ]
  },
  {
   "key": "c-review",
   "group": "Cody 待補",
   "code": "C3",
   "cody": "B3、B4",
   "name": "驗收",
   "spec": "頁面地圖 › App 流程原型（Cody 待補頁）",
   "owner": "cody",
   "built": true,
   "f": [
    "F-18"
   ],
   "desc": "逐條驗收、點數入帳、留評語",
   "features": [
    {
     "id": "F-18",
     "name": "驗收、點數入帳",
     "status": "規劃中",
     "kind": "規劃中"
    }
   ]
  },
  {
   "key": "c-backresp",
   "group": "Cody 待補",
   "code": "C4",
   "cody": "B2",
   "name": "處理退回",
   "spec": "頁面地圖 › App 流程原型（Cody 待補頁）",
   "owner": "cody",
   "built": true,
   "f": [
    "F-16"
   ],
   "desc": "看退回原因；延期、改小或往上送",
   "features": [
    {
     "id": "F-16",
     "name": "退回往上送",
     "status": "規劃中",
     "kind": "規劃中"
    }
   ]
  },
  {
   "key": "c-revision",
   "group": "Cody 待補",
   "code": "C5",
   "cody": "B3",
   "name": "修改項目",
   "spec": "頁面地圖 › App 流程原型（Cody 待補頁）",
   "owner": "cody",
   "built": true,
   "f": [
    "F-28",
    "F-29"
   ],
   "desc": "修改項目、匯入 .md 比對",
   "features": [
    {
     "id": "F-28",
     "name": "工作細節＋交接進度",
     "status": "做好了（App 流程原型：每一件都能看，底部按鈕依狀態換；交件、驗收、修改項目、匯入 .md 到 Cody 待補頁）",
     "kind": "做好了"
    },
    {
     "id": "F-29",
     "name": ".md 匯入匯出＋AI 分析",
     "status": "做一半（App 流程原型：發需求①「匯入 .md」可以選檔，選完跳到需求單，但內容還沒真的讀進去；工作細節「匯出 .md」會真的下載；工作細節「匯入 .md」到 Cody 待補頁；AI 分析是寫死的示範）",
     "kind": "做一半"
    }
   ]
  },
  {
   "key": "c-mine",
   "group": "Cody 待補",
   "code": "C6",
   "cody": "B3–B5",
   "name": "我的成果",
   "spec": "頁面地圖 › App 流程原型（Cody 待補頁）",
   "owner": "cody",
   "built": true,
   "f": [
    "F-21"
   ],
   "desc": "我的成果：點數、評語、互評準備",
   "features": [
    {
     "id": "F-21",
     "name": "我的成果",
     "status": "規劃中（App 流程原型是 Cody 待補頁：導覽列「成果」、通知「驗收通過」會到；第四版舊原型做一半：年度圖表月份字待修、還沒改成點數）",
     "kind": "規劃中"
    }
   ]
  },
  {
   "key": "p-manager",
   "group": "首頁",
   "code": "H4",
   "cody": "A2",
   "f": [
    "F-03"
   ],
   "owner": "hank",
   "name": "部門管理總覽（主管首頁）",
   "desc": "團隊｜我的切換；待指派、卡住的、組員狀態、團隊效益",
   "spec": "",
   "built": false,
   "features": [
    {
     "id": "F-03",
     "name": "部門管理總覽（主管）",
     "status": "規劃中",
     "kind": "規劃中"
    }
   ]
  },
  {
   "key": "p-boss",
   "group": "首頁",
   "code": "H5",
   "cody": "A2",
   "f": [
    "F-04"
   ],
   "owner": "hank",
   "name": "事業群決策總覽（老闆首頁）",
   "desc": "等你決定、重點專案、需求流向",
   "spec": "",
   "built": false,
   "features": [
    {
     "id": "F-04",
     "name": "事業群決策總覽（老闆）",
     "status": "規劃中",
     "kind": "規劃中"
    }
   ]
  },
  {
   "key": "p-chair",
   "group": "首頁",
   "code": "H6",
   "cody": "A2",
   "f": [
    "F-05"
   ],
   "owner": "hank",
   "name": "全公司總覽（董事長）",
   "desc": "用老闆首頁切到全公司，不另外做畫面",
   "spec": "",
   "built": false,
   "features": [
    {
     "id": "F-05",
     "name": "全公司總覽（董事長）",
     "status": "規劃中",
     "kind": "規劃中"
    }
   ]
  },
  {
   "key": "p-team",
   "group": "首頁",
   "code": "H7",
   "cody": "延伸",
   "f": [
    "F-22"
   ],
   "owner": "tbd",
   "name": "團隊報表（主管的第五格）",
   "desc": "產出、品質、協作、團隊健康；匯出半年報告",
   "spec": "",
   "built": false,
   "features": [
    {
     "id": "F-22",
     "name": "團隊報表",
     "status": "規劃中",
     "kind": "規劃中"
    }
   ]
  },
  {
   "key": "p-map",
   "group": "Cody 待補",
   "code": "C7",
   "cody": "B5",
   "f": [
    "F-23"
   ],
   "owner": "cody",
   "name": "協作地圖（老闆、董事長的第五格）",
   "desc": "部門之間誰幫誰",
   "spec": "",
   "built": false,
   "features": [
    {
     "id": "F-23",
     "name": "協作地圖",
     "status": "規劃中",
     "kind": "規劃中"
    }
   ]
  }
 ],
 "edges": [
  {
   "type": "update",
   "to": null,
   "from": "login",
   "i": 0,
   "label": "顯示密碼"
  },
  {
   "type": "sheet",
   "to": "forgot",
   "from": "login",
   "i": 1,
   "label": "忘記密碼？"
  },
  {
   "type": "go",
   "to": "home",
   "from": "login",
   "i": 2,
   "label": "用公司帳號登入"
  },
  {
   "type": "close",
   "to": null,
   "from": "forgot",
   "i": 0,
   "label": "關閉"
  },
  {
   "type": "close",
   "to": null,
   "from": "forgot",
   "i": 1,
   "label": "知道了"
  },
  {
   "type": "close",
   "to": null,
   "from": "me",
   "i": 0,
   "label": "關閉"
  },
  {
   "type": "toast",
   "to": null,
   "note": "示範身分切換（主管、老闆、董事長）之後再做",
   "from": "me",
   "i": 1,
   "label": "切換示範身分 主管、老闆、董事長的首頁之後再做"
  },
  {
   "type": "go",
   "to": "login",
   "from": "me",
   "i": 2,
   "label": "登出"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 0,
   "label": "搜尋任務、編號或人"
  },
  {
   "type": "go",
   "to": "notif",
   "from": "home",
   "i": 1,
   "label": "通知（有新通知）"
  },
  {
   "type": "sheet",
   "to": "me",
   "from": "home",
   "i": 2,
   "label": "我的帳號"
  },
  {
   "type": "sheet",
   "to": "reject",
   "from": "home",
   "i": 3,
   "label": "退回"
  },
  {
   "type": "sheet",
   "to": "newtask",
   "from": "home",
   "i": 4,
   "label": "接受"
  },
  {
   "type": "same",
   "to": null,
   "from": "home",
   "i": 5,
   "label": "第 1 件：首頁 Banner 換圖"
  },
  {
   "type": "update",
   "to": null,
   "from": "home",
   "i": 6,
   "label": "第 2 件：會員中心圖示統一"
  },
  {
   "type": "update",
   "to": null,
   "from": "home",
   "i": 7,
   "label": "第 3 件：年度回顧影片封面"
  },
  {
   "type": "go",
   "to": "cards",
   "from": "home",
   "i": 8,
   "label": "編輯"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 9,
   "label": "輪到你 4 今天 1 件要交"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "home",
   "i": 10,
   "label": "課程頁面調整 回應退回・阿凱（研發）時間不夠 11/29 退回"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "home",
   "i": 11,
   "label": "大客戶 Demo 版型 交件・Leo（業務部） 今天 18:00"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "home",
   "i": 12,
   "label": "招生頁表單精簡 去驗收・阿哲（設計處）交件了 明天"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 13,
   "label": "我發出的需求 5 招生頁表單精簡 交件了，等你驗收"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 14,
   "label": "1 等人接"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 15,
   "label": "2 進行中"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 16,
   "label": "1 等你驗收"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 17,
   "label": "1 被退回"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 18,
   "label": "我接的需求 5 年終活動主視覺 等小芸（行銷）驗收"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 19,
   "label": "1 待開工"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 20,
   "label": "2 進行中"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 21,
   "label": "1 等上一棒"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 22,
   "label": "1 已交件"
  },
  {
   "type": "go",
   "to": "cal",
   "from": "home",
   "i": 23,
   "label": "這週期限 8 今天 2 件，這週還有 6 件"
  },
  {
   "type": "go",
   "to": "cal",
   "from": "home",
   "i": 24,
   "label": "一 11/30"
  },
  {
   "type": "go",
   "to": "cal",
   "from": "home",
   "i": 25,
   "label": "二 12/1"
  },
  {
   "type": "go",
   "to": "cal",
   "from": "home",
   "i": 26,
   "label": "三 12/2"
  },
  {
   "type": "go",
   "to": "cal",
   "from": "home",
   "i": 27,
   "label": "四 12/3"
  },
  {
   "type": "go",
   "to": "cal",
   "from": "home",
   "i": 28,
   "label": "五 12/4"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已經在首頁",
   "from": "home",
   "i": 29,
   "label": "首頁"
  },
  {
   "type": "go",
   "to": "list",
   "from": "home",
   "i": 30,
   "label": "任務"
  },
  {
   "type": "go",
   "to": "s1",
   "from": "home",
   "i": 31,
   "label": "發需求"
  },
  {
   "type": "go",
   "to": "cal",
   "from": "home",
   "i": 32,
   "label": "行事曆"
  },
  {
   "type": "go",
   "to": "c-mine",
   "from": "home",
   "i": 33,
   "label": "成果"
  },
  {
   "type": "sheet",
   "to": "newtask",
   "from": "home",
   "i": 34,
   "label": "需球 現在 小雯（人資市集・PM）發了一個新任務給你：首頁 Banner 換圖"
  },
  {
   "type": "back",
   "to": null,
   "from": "notif",
   "i": 0,
   "label": "返回"
  },
  {
   "type": "toast",
   "to": null,
   "note": "全部已讀",
   "from": "notif",
   "i": 1,
   "label": "全部已讀"
  },
  {
   "type": "sheet",
   "to": "newtask",
   "from": "notif",
   "i": 2,
   "label": "新任務 小雯（人資市集・PM）發了「首頁 Banner 換圖」給你 10 分鐘前"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "notif",
   "i": 3,
   "label": "待你驗收 阿哲（設計處・設計師）交件「招生頁表單精簡」 09:10"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "notif",
   "i": 4,
   "label": "被退回 阿凱（研發處・工程師）退回「課程頁面調整」，原因：時間不夠 昨天"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "notif",
   "i": 5,
   "label": "上一棒交件 Amy（行銷・企劃）交了「職涯博覽會活動頁」的文案，輪到你 11/2"
  },
  {
   "type": "go",
   "to": "c-mine",
   "from": "notif",
   "i": 6,
   "label": "驗收通過 小芸（行銷・企劃）驗收「11 月電子報版頭」，+2 點 11/27"
  },
  {
   "type": "back",
   "to": null,
   "from": "cards",
   "i": 0,
   "label": "返回"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已經在最前面或最後面了",
   "from": "cards",
   "i": 1,
   "label": "往上"
  },
  {
   "type": "update",
   "to": null,
   "from": "cards",
   "i": 2,
   "label": "往下"
  },
  {
   "type": "toast",
   "to": null,
   "note": "輪到你從首頁拿掉",
   "from": "cards",
   "i": 3,
   "label": "輪到你"
  },
  {
   "type": "update",
   "to": null,
   "from": "cards",
   "i": 4,
   "label": "往上"
  },
  {
   "type": "update",
   "to": null,
   "from": "cards",
   "i": 5,
   "label": "往下"
  },
  {
   "type": "toast",
   "to": null,
   "note": "我發出的需求從首頁拿掉",
   "from": "cards",
   "i": 6,
   "label": "我發出的需求"
  },
  {
   "type": "update",
   "to": null,
   "from": "cards",
   "i": 7,
   "label": "往上"
  },
  {
   "type": "update",
   "to": null,
   "from": "cards",
   "i": 8,
   "label": "往下"
  },
  {
   "type": "toast",
   "to": null,
   "note": "我接的需求從首頁拿掉",
   "from": "cards",
   "i": 9,
   "label": "我接的需求"
  },
  {
   "type": "update",
   "to": null,
   "from": "cards",
   "i": 10,
   "label": "往上"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已經在最前面或最後面了",
   "from": "cards",
   "i": 11,
   "label": "往下"
  },
  {
   "type": "toast",
   "to": null,
   "note": "這週期限從首頁拿掉",
   "from": "cards",
   "i": 12,
   "label": "這週期限"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已收藏，在任務清單「收藏」分頁",
   "from": "newtask",
   "i": 0,
   "label": "收藏"
  },
  {
   "type": "close",
   "to": null,
   "from": "newtask",
   "i": 1,
   "label": "關閉"
  },
  {
   "type": "sheet",
   "to": "reject",
   "from": "newtask",
   "i": 2,
   "label": "退回"
  },
  {
   "type": "go",
   "to": "c-room",
   "from": "newtask",
   "i": 3,
   "label": "接受"
  },
  {
   "type": "close",
   "to": null,
   "from": "reject",
   "i": 0,
   "label": "關閉"
  },
  {
   "type": "same",
   "to": null,
   "from": "reject",
   "i": 1,
   "label": "時間不夠 先送給發起人：延期或把需求改小"
  },
  {
   "type": "update",
   "to": null,
   "from": "reject",
   "i": 2,
   "label": "人力不夠 送給設計處主管：部門內調人"
  },
  {
   "type": "update",
   "to": null,
   "from": "reject",
   "i": 3,
   "label": "設備不夠 送給事業群老闆"
  },
  {
   "type": "update",
   "to": null,
   "from": "reject",
   "i": 4,
   "label": "預算不夠 送給事業群老闆"
  },
  {
   "type": "sheet",
   "to": "newtask",
   "from": "reject",
   "i": 5,
   "label": "取消"
  },
  {
   "type": "close",
   "to": null,
   "from": "reject",
   "i": 6,
   "label": "送出退回"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已收藏，在任務清單「收藏」分頁",
   "from": "claim",
   "i": 0,
   "label": "收藏"
  },
  {
   "type": "close",
   "to": null,
   "from": "claim",
   "i": 1,
   "label": "關閉"
  },
  {
   "type": "close",
   "to": null,
   "from": "claim",
   "i": 2,
   "label": "先不用"
  },
  {
   "type": "go",
   "to": "c-room",
   "from": "claim",
   "i": 3,
   "label": "我來接"
  },
  {
   "type": "sheet",
   "to": "filter",
   "from": "list",
   "i": 0,
   "label": "篩選"
  },
  {
   "type": "same",
   "to": null,
   "from": "list",
   "i": 1,
   "label": "全部任務 10"
  },
  {
   "type": "update",
   "to": null,
   "from": "list",
   "i": 2,
   "label": "開放認領 3"
  },
  {
   "type": "update",
   "to": null,
   "from": "list",
   "i": 3,
   "label": "指派給我 5"
  },
  {
   "type": "update",
   "to": null,
   "from": "list",
   "i": 4,
   "label": "我發出的 5"
  },
  {
   "type": "update",
   "to": null,
   "from": "list",
   "i": 5,
   "label": "被退回的 1"
  },
  {
   "type": "update",
   "to": null,
   "from": "list",
   "i": 6,
   "label": "收藏 2"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 7,
   "label": "#1179・開發・我發給阿凱（工程師） 課程頁面調整 被退回：時間不夠 頁面調整"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已收藏，在任務清單「收藏」分頁",
   "from": "list",
   "i": 8,
   "label": "收藏"
  },
  {
   "type": "go",
   "to": "c-backresp",
   "from": "list",
   "i": 9,
   "label": "回應退回"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 10,
   "label": "#1201・設計・Leo（客戶經理）發的 大客戶 Demo 版型 進行中 版型設"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已取消收藏 復原",
   "from": "list",
   "i": 11,
   "label": "收藏"
  },
  {
   "type": "go",
   "to": "c-deliver",
   "from": "list",
   "i": 12,
   "label": "去交件"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 13,
   "label": "#1196・設計・我發給阿哲（設計師） 招生頁表單精簡 輪到你驗收 表單 UX "
  },
  {
   "type": "toast",
   "to": null,
   "note": "已收藏，在任務清單「收藏」分頁",
   "from": "list",
   "i": 14,
   "label": "收藏"
  },
  {
   "type": "go",
   "to": "c-review",
   "from": "list",
   "i": 15,
   "label": "去驗收"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 16,
   "label": "#1188・活動・小雯（PM）發的 職涯博覽會活動頁 進行中 活動頁 前端 文案"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已取消收藏 復原",
   "from": "list",
   "i": 17,
   "label": "收藏"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 18,
   "label": "#1190・開發・阿凱（工程師）發的 按鈕元件可行性回覆 待開工 元件 可行性 "
  },
  {
   "type": "toast",
   "to": null,
   "note": "已收藏，在任務清單「收藏」分頁",
   "from": "list",
   "i": 19,
   "label": "收藏"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 20,
   "label": "#1172・設計・小芸（企劃）發的 年終活動主視覺 已交件 主視覺 插畫 難易度"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已收藏，在任務清單「收藏」分頁",
   "from": "list",
   "i": 21,
   "label": "收藏"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 22,
   "label": "看進度"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 23,
   "label": "#1199・內容文案・我發給小芸（企劃） 徵才頁文案更新 進行中 文案 難易度 "
  },
  {
   "type": "toast",
   "to": null,
   "note": "已收藏，在任務清單「收藏」分頁",
   "from": "list",
   "i": 24,
   "label": "收藏"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 25,
   "label": "#1193・設計・小芸（企劃）發的 尾牙邀請卡 等上一棒 插畫 印刷 難易度 行"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已收藏，在任務清單「收藏」分頁",
   "from": "list",
   "i": 26,
   "label": "收藏"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 27,
   "label": "#1185・資料・我發給阿凱（工程師） 數據儀表板匯出 進行中 資料 前端 難易"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已收藏，在任務清單「收藏」分頁",
   "from": "list",
   "i": 28,
   "label": "收藏"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "list",
   "i": 29,
   "label": "#1205・設計・我發給設計處、研發處 結帳頁改版 等人接 改版 前端 UX 難"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已收藏，在任務清單「收藏」分頁",
   "from": "list",
   "i": 30,
   "label": "收藏"
  },
  {
   "type": "go",
   "to": "home",
   "from": "list",
   "i": 31,
   "label": "首頁"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已經在任務",
   "from": "list",
   "i": 32,
   "label": "任務"
  },
  {
   "type": "go",
   "to": "s1",
   "from": "list",
   "i": 33,
   "label": "發需求"
  },
  {
   "type": "go",
   "to": "cal",
   "from": "list",
   "i": 34,
   "label": "行事曆"
  },
  {
   "type": "go",
   "to": "c-mine",
   "from": "list",
   "i": 35,
   "label": "成果"
  },
  {
   "type": "close",
   "to": null,
   "from": "filter",
   "i": 0,
   "label": "關閉"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 1,
   "label": "設計"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 2,
   "label": "開發"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 3,
   "label": "內容文案"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 4,
   "label": "活動"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 5,
   "label": "資料"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 6,
   "label": "其他"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 7,
   "label": "輪到你"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 8,
   "label": "待開工"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 9,
   "label": "進行中"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 10,
   "label": "等上一棒"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 11,
   "label": "已交件"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 12,
   "label": "等人接"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 13,
   "label": "等你驗收"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 14,
   "label": "被退回"
  },
  {
   "type": "same",
   "to": null,
   "from": "filter",
   "i": 15,
   "label": "全部"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 16,
   "label": "今天"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 17,
   "label": "這週"
  },
  {
   "type": "update",
   "to": null,
   "from": "filter",
   "i": 18,
   "label": "下週以後"
  },
  {
   "type": "toast",
   "to": null,
   "note": "還沒有選任何條件",
   "from": "filter",
   "i": 19,
   "label": "清除"
  },
  {
   "type": "close",
   "to": null,
   "from": "filter",
   "i": 20,
   "label": "看 10 件"
  },
  {
   "type": "back",
   "to": null,
   "from": "detail",
   "i": 0,
   "label": "返回"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已取消收藏 復原",
   "from": "detail",
   "i": 1,
   "label": "收藏"
  },
  {
   "type": "download",
   "to": null,
   "note": "1188-職涯博覽會活動頁.md",
   "from": "detail",
   "i": 2,
   "label": "匯出 .md"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已取消追蹤",
   "from": "detail",
   "i": 3,
   "label": "追蹤中"
  },
  {
   "type": "go",
   "to": "c-revision",
   "from": "detail",
   "i": 4,
   "label": "新增"
  },
  {
   "type": "go",
   "to": "c-deliver",
   "from": "detail",
   "i": 5,
   "label": "設計稿（Figma） 第 2 版・11/30 15:10"
  },
  {
   "type": "go",
   "to": "c-deliver",
   "from": "detail",
   "i": 6,
   "label": "設計說明.md 給研發的欄位清單和互動說明"
  },
  {
   "type": "download",
   "to": null,
   "note": "1188-職涯博覽會活動頁.md",
   "from": "detail",
   "i": 7,
   "label": "匯出 .md"
  },
  {
   "type": "go",
   "to": "c-revision",
   "from": "detail",
   "i": 8,
   "label": "匯入 .md"
  },
  {
   "type": "go",
   "to": "c-deliver",
   "from": "detail",
   "i": 9,
   "label": "交件給下一棒：研發處"
  },
  {
   "type": "same",
   "to": null,
   "from": "cal",
   "i": 0,
   "label": "週"
  },
  {
   "type": "update",
   "to": null,
   "from": "cal",
   "i": 1,
   "label": "月"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已經在今天",
   "from": "cal",
   "i": 2,
   "label": "今天"
  },
  {
   "type": "update",
   "to": null,
   "from": "cal",
   "i": 3,
   "label": "上一週"
  },
  {
   "type": "update",
   "to": null,
   "from": "cal",
   "i": 4,
   "label": "下一週"
  },
  {
   "type": "same",
   "to": null,
   "from": "cal",
   "i": 5,
   "label": "一 30"
  },
  {
   "type": "update",
   "to": null,
   "from": "cal",
   "i": 6,
   "label": "二 1"
  },
  {
   "type": "update",
   "to": null,
   "from": "cal",
   "i": 7,
   "label": "三 2"
  },
  {
   "type": "update",
   "to": null,
   "from": "cal",
   "i": 8,
   "label": "四 3"
  },
  {
   "type": "update",
   "to": null,
   "from": "cal",
   "i": 9,
   "label": "五 4"
  },
  {
   "type": "update",
   "to": null,
   "from": "cal",
   "i": 10,
   "label": "六 5"
  },
  {
   "type": "update",
   "to": null,
   "from": "cal",
   "i": 11,
   "label": "日 6"
  },
  {
   "type": "sheet",
   "to": "newtask",
   "from": "cal",
   "i": 12,
   "label": "首頁 Banner 換圖 待接受・小雯（人資市集・PM） 今天回覆"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "cal",
   "i": 13,
   "label": "大客戶 Demo 版型 我接的・Leo（業務部・客戶經理） 18:00 交件"
  },
  {
   "type": "sheet",
   "to": "newtask",
   "from": "cal",
   "i": 14,
   "label": "會員中心圖示統一 待接受・阿凱（研發處・工程師） 12:00 前回覆"
  },
  {
   "type": "sheet",
   "to": "newtask",
   "from": "cal",
   "i": 15,
   "label": "年度回顧影片封面 待接受・Amy（行銷・企劃） 18:00 前回覆"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "cal",
   "i": 16,
   "label": "招生頁表單精簡 我發的・阿哲（設計處・設計師） 輪到你驗收"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "cal",
   "i": 17,
   "label": "職涯博覽會活動頁 我接的・設計稿交件・小雯（人資市集・PM） 18:00 交件"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "cal",
   "i": 18,
   "label": "按鈕元件可行性回覆 我接的・阿凱（研發處・工程師） 18:00 前回覆"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "cal",
   "i": 19,
   "label": "年終活動上線 我參與的專案・主任務 上線日"
  },
  {
   "type": "go",
   "to": "home",
   "from": "cal",
   "i": 20,
   "label": "首頁"
  },
  {
   "type": "go",
   "to": "list",
   "from": "cal",
   "i": 21,
   "label": "任務"
  },
  {
   "type": "go",
   "to": "s1",
   "from": "cal",
   "i": 22,
   "label": "發需求"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已經在行事曆",
   "from": "cal",
   "i": 23,
   "label": "行事曆"
  },
  {
   "type": "go",
   "to": "c-mine",
   "from": "cal",
   "i": 24,
   "label": "成果"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 0,
   "label": "週"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 1,
   "label": "月"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 2,
   "label": "今天"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 3,
   "label": "上個月"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 4,
   "label": "下個月"
  },
  {
   "type": "same",
   "to": null,
   "from": "calm",
   "i": 5,
   "label": "30"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 6,
   "label": "1"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 7,
   "label": "2"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 8,
   "label": "3"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 9,
   "label": "4"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 10,
   "label": "5"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 11,
   "label": "6"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 12,
   "label": "7"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 13,
   "label": "8"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 14,
   "label": "9"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 15,
   "label": "10"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 16,
   "label": "11"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 17,
   "label": "12"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 18,
   "label": "13"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 19,
   "label": "14"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 20,
   "label": "15"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 21,
   "label": "16"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 22,
   "label": "17"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 23,
   "label": "18"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 24,
   "label": "19"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 25,
   "label": "20"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 26,
   "label": "21"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 27,
   "label": "22"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 28,
   "label": "23"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 29,
   "label": "24"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 30,
   "label": "25"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 31,
   "label": "26"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 32,
   "label": "27"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 33,
   "label": "28"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 34,
   "label": "29"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 35,
   "label": "30"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 36,
   "label": "31"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 37,
   "label": "1"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 38,
   "label": "2"
  },
  {
   "type": "update",
   "to": null,
   "from": "calm",
   "i": 39,
   "label": "3"
  },
  {
   "type": "sheet",
   "to": "newtask",
   "from": "calm",
   "i": 40,
   "label": "首頁 Banner 換圖 待接受・小雯（人資市集・PM） 今天回覆"
  },
  {
   "type": "go",
   "to": "detail",
   "from": "calm",
   "i": 41,
   "label": "大客戶 Demo 版型 我接的・Leo（業務部・客戶經理） 18:00 交件"
  },
  {
   "type": "go",
   "to": "home",
   "from": "calm",
   "i": 42,
   "label": "首頁"
  },
  {
   "type": "go",
   "to": "list",
   "from": "calm",
   "i": 43,
   "label": "任務"
  },
  {
   "type": "go",
   "to": "s1",
   "from": "calm",
   "i": 44,
   "label": "發需求"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已經在行事曆",
   "from": "calm",
   "i": 45,
   "label": "行事曆"
  },
  {
   "type": "go",
   "to": "c-mine",
   "from": "calm",
   "i": 46,
   "label": "成果"
  },
  {
   "type": "back",
   "to": null,
   "from": "s1",
   "i": 0,
   "label": "關閉"
  },
  {
   "type": "sheet",
   "to": "mail",
   "from": "s1",
   "i": 1,
   "label": "貼 mail"
  },
  {
   "type": "update",
   "to": null,
   "from": "s1",
   "i": 2,
   "label": "幫我改招生頁的報名表單"
  },
  {
   "type": "update",
   "to": null,
   "from": "s1",
   "i": 3,
   "label": "年終活動要一張主視覺"
  },
  {
   "type": "go",
   "to": "s2",
   "from": "s1",
   "i": 4,
   "label": "下一步"
  },
  {
   "type": "close",
   "to": null,
   "from": "mail",
   "i": 0,
   "label": "關閉"
  },
  {
   "type": "close",
   "to": null,
   "from": "mail",
   "i": 1,
   "label": "取消"
  },
  {
   "type": "toast",
   "to": null,
   "note": "還沒貼內容",
   "from": "mail",
   "i": 2,
   "label": "加進需求"
  },
  {
   "type": "back",
   "to": null,
   "from": "s2",
   "i": 0,
   "label": "上一步"
  },
  {
   "type": "go",
   "to": "s3",
   "from": "s2",
   "i": 1,
   "label": "直接整理"
  },
  {
   "type": "update",
   "to": null,
   "from": "s2",
   "i": 2,
   "label": "姓名"
  },
  {
   "type": "update",
   "to": null,
   "from": "s2",
   "i": 3,
   "label": "電話"
  },
  {
   "type": "update",
   "to": null,
   "from": "s2",
   "i": 4,
   "label": "Email"
  },
  {
   "type": "update",
   "to": null,
   "from": "s2",
   "i": 5,
   "label": "學校科系"
  },
  {
   "type": "update",
   "to": null,
   "from": "s2",
   "i": 6,
   "label": "想參加的場次"
  },
  {
   "type": "update",
   "to": null,
   "from": "s2",
   "i": 7,
   "label": "其他"
  },
  {
   "type": "go",
   "to": "s3",
   "from": "s2",
   "i": 8,
   "label": "跳過這題"
  },
  {
   "type": "go",
   "to": "s3",
   "from": "s2",
   "i": 9,
   "label": "送出回答"
  },
  {
   "type": "back",
   "to": null,
   "from": "s3",
   "i": 0,
   "label": "上一步"
  },
  {
   "type": "toast",
   "to": null,
   "note": "直接改文字，改完再按一次筆",
   "from": "s3",
   "i": 1,
   "label": "改要什麼"
  },
  {
   "type": "toast",
   "to": null,
   "note": "直接改文字，改完再按一次筆",
   "from": "s3",
   "i": 2,
   "label": "改做到哪"
  },
  {
   "type": "toast",
   "to": null,
   "note": "直接改文字，改完再按一次筆",
   "from": "s3",
   "i": 3,
   "label": "改為什麼"
  },
  {
   "type": "go",
   "to": "s4",
   "from": "s3",
   "i": 4,
   "label": "下一步：找誰做"
  },
  {
   "type": "back",
   "to": null,
   "from": "s4",
   "i": 0,
   "label": "上一步"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已刪掉設計處 復原",
   "from": "s4",
   "i": 1,
   "label": "刪掉設計處"
  },
  {
   "type": "sheet",
   "to": "swap",
   "from": "s4",
   "i": 2,
   "label": "換人"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已刪掉研發處 復原",
   "from": "s4",
   "i": 3,
   "label": "刪掉研發處"
  },
  {
   "type": "sheet",
   "to": "swap",
   "from": "s4",
   "i": 4,
   "label": "換人"
  },
  {
   "type": "toast",
   "to": null,
   "note": "已刪掉行銷處 復原",
   "from": "s4",
   "i": 5,
   "label": "刪掉行銷處"
  },
  {
   "type": "sheet",
   "to": "swap",
   "from": "s4",
   "i": 6,
   "label": "換人"
  },
  {
   "type": "sheet",
   "to": "adddept",
   "from": "s4",
   "i": 7,
   "label": "加部門"
  },
  {
   "type": "go",
   "to": "s5",
   "from": "s4",
   "i": 8,
   "label": "確認送出"
  },
  {
   "type": "close",
   "to": null,
   "from": "swap",
   "i": 0,
   "label": "關閉"
  },
  {
   "type": "same",
   "to": null,
   "from": "swap",
   "i": 1,
   "label": "阿哲（設計師） AI 建議 手上 1 個任務，做過招生頁表單"
  },
  {
   "type": "update",
   "to": null,
   "from": "swap",
   "i": 2,
   "label": "H Hank（產品設計師） 你自己：手上 2 個任務，做過招生頁"
  },
  {
   "type": "close",
   "to": null,
   "from": "swap",
   "i": 3,
   "label": "好了"
  },
  {
   "type": "close",
   "to": null,
   "from": "adddept",
   "i": 0,
   "label": "關閉"
  },
  {
   "type": "close",
   "to": null,
   "from": "adddept",
   "i": 1,
   "label": "資料處 負責：報名數據追蹤・建議 小安（資料分析師）"
  },
  {
   "type": "close",
   "to": null,
   "from": "adddept",
   "i": 2,
   "label": "客服處 負責：報名問題回覆・建議 小瑜（客服專員）"
  },
  {
   "type": "close",
   "to": null,
   "from": "adddept",
   "i": 3,
   "label": "法務處 負責：個資同意條款・建議 林律師（律師）"
  },
  {
   "type": "go",
   "to": "list",
   "from": "s5",
   "i": 0,
   "label": "看我發出的需求"
  },
  {
   "type": "go",
   "to": "home",
   "from": "s5",
   "i": 1,
   "label": "回首頁"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-room",
   "i": 0,
   "label": "返回"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-room",
   "i": 1,
   "label": "返回"
  },
  {
   "type": "go",
   "to": "home",
   "from": "c-room",
   "i": 2,
   "label": "回首頁"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-deliver",
   "i": 0,
   "label": "返回"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-deliver",
   "i": 1,
   "label": "返回"
  },
  {
   "type": "go",
   "to": "home",
   "from": "c-deliver",
   "i": 2,
   "label": "回首頁"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-review",
   "i": 0,
   "label": "返回"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-review",
   "i": 1,
   "label": "返回"
  },
  {
   "type": "go",
   "to": "home",
   "from": "c-review",
   "i": 2,
   "label": "回首頁"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-backresp",
   "i": 0,
   "label": "返回"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-backresp",
   "i": 1,
   "label": "返回"
  },
  {
   "type": "go",
   "to": "home",
   "from": "c-backresp",
   "i": 2,
   "label": "回首頁"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-revision",
   "i": 0,
   "label": "返回"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-revision",
   "i": 1,
   "label": "返回"
  },
  {
   "type": "go",
   "to": "home",
   "from": "c-revision",
   "i": 2,
   "label": "回首頁"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-mine",
   "i": 0,
   "label": "返回"
  },
  {
   "type": "back",
   "to": null,
   "from": "c-mine",
   "i": 1,
   "label": "返回"
  },
  {
   "type": "go",
   "to": "home",
   "from": "c-mine",
   "i": 2,
   "label": "回首頁"
  }
 ],
 "errors": [],
 "problems": []
};
