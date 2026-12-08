/* 需球・辦公室版：Cody 那側（C1–C7）的畫面和規則。2026-12-04 從 需球-辦公室-外觀.html 拆出來，內容沒改。
   要在主檔的程式之後、「開始」那段之前載入（主檔已經這樣排好）；用到的共用資料和小工具（S、P、show、save⋯）都在主檔。 */
/* ======================================================================
   Cody 的畫面（C1–C7）辦公室版：規則照 Cody 的 cody.js（12-01 版，12-03 套上 12-02 懸賞版），畫面重畫成桌機面板，再接 3D 動畫
   - 點數規則照組員網站（12/2 定案）：出題要付懸賞點數，從部門季預算扣；回踢不扣分，可以重新議價（範圍、期限、點數）；照驗收標準通過才入帳
   Cody 的原始檔沒有動；這裡是複製他的規則
   C1 room 專案會議室｜C2 deliver 交件｜C3 review 驗收｜C4 backresp 處理回踢｜C5 revision 修改項目｜C6 mine 我的成果｜C7 map 協作地圖
   ====================================================================== */
(function () {
/* ---------- 資料（照 Cody） ---------- */
P.vivian = {n: "Vivian", dept: "UI/UX 組", role: "設計組長", letter: "V"};
P.boss = {n: "陳總", dept: "負責人室", role: "創意總監", letter: "陳"};
const CHAR = {boss: "ceo", leo: "sales", akai: "eng", xiaowen: "pm", vivian: "des", hank: "desA", azhe: "pmA", amy: "salesA", an: "salesB", jie: "engA", yu: "engB", xiaoyun: "pmB", mia: "desB"};
Object.entries(CHAR).forEach(([k, f]) => { if (P[k]) { P[k].img = `avatars/${f}.jpg`; delete P[k].letter; } });   // 頭像換成組員網站的 3D 角色（hank 12-01）
// 我（Hank）本季以前驗收通過的紀錄：點數是對方出的懸賞，本季合計 270
const HIST = [
  {id: "1168", title: "11 月電子報版頭", by: "xiaoyun", pts: 20, d: "2026-11-27", onTime: 1, first: 1, cmt: "版頭很吸睛，一次到位"},
  {id: "1161", title: "會員中心改版線稿", by: "akai", pts: 40, d: "2026-11-20", onTime: 1, first: 0, cmt: "修改回得很快，開發好接"},
  {id: "1155", title: "雙 11 活動 Banner", by: "amy", pts: 30, d: "2026-11-08", onTime: 1, first: 1, cmt: "三種尺寸都很完整"},
  {id: "1149", title: "招生頁主視覺", by: "xiaowen", pts: 30, d: "2026-11-03", onTime: 0, first: 1, cmt: "晚了一天，但品質很好"},
  {id: "1142", title: "客服流程圖", by: "yu", pts: 20, d: "2026-10-28", onTime: 1, first: 1, cmt: "客服終於看得懂流程了"},
  {id: "1137", title: "數據週報版型", by: "an", pts: 30, d: "2026-10-22", onTime: 1, first: 0, cmt: "圖表配色調過一次就很清楚"},
  {id: "1130", title: "年中客戶簡報", by: "leo", pts: 40, d: "2026-10-15", onTime: 1, first: 1, cmt: "客戶當場說好看"},
  {id: "1124", title: "個資同意頁版面", by: "lin", pts: 20, d: "2026-10-09", onTime: 1, first: 1, cmt: "條文排得很好讀"},
  {id: "1118", title: "設計元件整理", by: "azhe", pts: 40, d: "2026-10-03", onTime: 0, first: 1, cmt: "整理完大家都在用"},
  {id: "1102", title: "9 月電子報版頭", by: "xiaoyun", pts: 20, d: "2026-09-25", onTime: 1, first: 1, cmt: ""},
  {id: "1096", title: "官網圖示", by: "akai", pts: 30, d: "2026-09-12", onTime: 1, first: 1, cmt: ""}];
// 全工作室本季（不含畫面上這幾件）：[接球的部門, 出題的部門, 件數, 點數]
// 接球點數合計對網站「本季接球榜」：設計 320、開發 280、PM（專案管理組）180、業務 110
const FLOWS = [
  ["UI/UX 組", "業務組", 5, 120], ["UI/UX 組", "專案管理組", 4, 90], ["UI/UX 組", "文案企劃組", 3, 70], ["UI/UX 組", "前端開發組", 2, 40],
  ["前端開發組", "業務組", 4, 110], ["前端開發組", "專案管理組", 3, 90], ["前端開發組", "UI/UX 組", 2, 50], ["前端開發組", "動態影像組", 1, 30],
  ["專案管理組", "業務組", 3, 80], ["專案管理組", "UI/UX 組", 2, 60], ["專案管理組", "前端開發組", 1, 40],
  ["業務組", "專案管理組", 2, 60], ["業務組", "文案企劃組", 2, 50],
  ["文案企劃組", "業務組", 2, 50], ["文案企劃組", "專案管理組", 1, 40], ["動態影像組", "業務組", 1, 30], ["動態影像組", "前端開發組", 1, 30],
  ["品牌設計組", "前端開發組", 1, 30], ["行政財務組", "專案管理組", 1, 20]];
// 各部門本季出題預算（季初發的）、回踢次數、準時率。業務的預算對網站：出了大客戶 Demo（−40）後剩 80
const DEPT_X = {
  "UI/UX 組": {budget: 300, back: 1, onTime: 88}, "前端開發組": {budget: 300, back: 6, onTime: 71}, "專案管理組": {budget: 400, back: 1, onTime: 90}, "業務組": {budget: 530, back: 0, onTime: 95},
  "文案企劃組": {budget: 200, back: 0, onTime: 92}, "動態影像組": {budget: 150, back: 0, onTime: 85}, "品牌設計組": {budget: 100, back: 0, onTime: 96}, "行政財務組": {budget: 100, back: 0, onTime: 80}};
const CHAT0 = {"1188": [["xiaowen", "文案 Amy 交了，設計稿 12/2 給阿凱可以嗎？", "11/28 14:10"], ["hank", "可以，我先出手機版", "11/28 14:20"], ["akai*", "表單欄位定了先丟給我，我好先建 API", "11/29 09:05"]],
  "1201": [["leo", "Demo 下週五要給客戶看，這單決定本季業績，懸賞 40 點", "11/27 10:00"], ["akai*", "首頁動畫要多一週，我先回踢：建議先用靜態轉場", "11/27 15:20"], ["leo", "可以，轉場先靜態，動畫下週補。點數照舊 40，設計 25、開發 15", "11/27 16:00"], ["hank", "收到，12/4 給阿凱設計稿", "11/27 16:10"]]};
const C = () => { if (!S.cody) S.cody = {chat: {}, given: [], escal: [], v: 0}; return S.cody; };
let me = "hank"; window.CODY_ME = k => { me = k; };
// 12-04 第 4 段：本季點數＝我的成果那個數字（以前驗收通過＋這次畫面上入帳給我的），左上角也用這個
function seasonPts(k = me) { const q = HIST.filter(h => h.d >= "2026-10-01"); return q.reduce((a, h) => a + h.pts, 0) + C().given.reduce((a, g) => a + (g.list || []).filter(x => x[0] === k).reduce((b, x) => b + x[1], 0), 0); }
window.SEASON_PTS = seasonPts;   // 12-04：Cody 的頁面跟著目前登入的人
// 點數規則（照 Cody 12-02）
const ptsOf = t => t.points || (t.diff || t.est || 2) * 10;            // 懸賞點數（舊資料沒有就用難易度 ×10 換算）
const deptOf = k => (P[String(k).replace("*", "")] || {}).dept;
function budgetOf(dept) {                                              // 出題預算：季初預算 − 本季已出的懸賞（含加碼）
  const total = (DEPT_X[dept] || {budget: 200}).budget;
  const past = FLOWS.filter(f => f[1] === dept).reduce((a, f) => a + f[3], 0);
  const live = S.tasks.filter(t => ["sent", "recv", "open"].includes(t.role) && !["待接受"].includes(t.st) && deptOf(t.from) === dept).reduce((a, t) => a + ptsOf(t), 0);
  return {total, used: past + live, left: Math.max(0, total - past - live)};
}
function defSplit(t) {                                                 // 開工會議前的建議分法：照參與的人平分，5 點為單位
  const ppl = t.handoff ? [...new Set(t.handoff.filter(h => h.p && h.st !== "back" && !/出題|發需求|驗收|議價/.test(h.what)).map(h => h.p.replace("*", "")))].filter(k => k !== t.from) : [me];
  const n = ppl.length || 1, unit = Math.floor(ptsOf(t) / n / 5) * 5;
  const L = (ppl.length ? ppl : [me]).map(k => [k, unit]); L[0][1] += ptsOf(t) - unit * n;
  return L;
}
const splitOf = t => t.split || [[(t.role === "sent" ? t.to : me) || me, ptsOf(t)]];   // 點數怎麼分：[[人, 點數], …]
const splitLine = t => splitOf(t).map(([k, n]) => `${E(deptOf(k) || "")} ${n}`).join("・");
window.PTS_OF = ptsOf; window.BUDGET_OF = budgetOf; window.DEPT_OF = deptOf;   // 給 Hank 那側的首頁、清單、出題用
// 網站的主案例：業務 → 設計「大客戶 Demo 首頁」+40；開發回踢「首頁動畫要多一週」→ 改靜態轉場；驗收後設計 +25、開發 +15
function migrate() {
  const X = C();
  if (X.v === 2) return;
  S.tasks.forEach(t => { if (!t.points) t.points = ptsOf(t); });
  const t = T("1201");
  if (t) Object.assign(t, {
    title: "大客戶 Demo 首頁", points: 40, split: [["hank", 25], ["akai", 15]], people: ["leo", "akai"],
    what: "給大客戶簡報用的 Demo 首頁，讓客戶 3 秒看懂產品價值", why: "這單決定本季業績",
    crit: [[1, "首頁一頁：產品價值 3 秒看得懂"], [1, "用客戶的品牌色"], [0, "轉場先用靜態（動畫下週補）"], [0, "開發接上真資料", "開發這一棒"]],
    due: {d: "2026-12-04", t: "18:00", label: "下週五前（設計稿 12/4）"},
    turn: {d: "2026-12-04", k: "交件", note: "交件給開發・阿凱", when: "12/4 18:00", people: ["akai"]},
    handoff: [
      {st: "done", p: "leo", who: "業務組・Leo（業務組長）", what: "出題 +40・大客戶 Demo 首頁", when: "11/27 10:00"},
      {st: "back", p: "akai", who: "前端開發組・阿凱（工程師）", what: "回踢：首頁動畫要多一週・建議先用靜態轉場", when: "11/27 15:20"},
      {st: "done", p: "leo", who: "業務組・Leo（業務組長）", what: "重新議價：轉場改靜態，動畫下週補", when: "11/27 16:00"},
      {st: "now", p: "hank", who: "UI/UX 組・Hank（你）", what: "設計稿・目前這一棒（+25）", when: "預計 12/4（五）"},
      {st: "", p: "akai*", who: "前端開發組・阿凱（工程師）", what: "接上真資料（+15）", when: "預計 12/9（三）"},
      {st: "", p: "leo", who: "業務組・Leo（業務組長）", what: "驗收", when: "預計 12/10（四）"}],
    handoffLine: '業務 ✓ ─ 開發回踢 ✓ ─ <b>設計（你）●</b> ─ 開發 ○ ─ 驗收 ○', partPeople: ["leo", "hank", "akai"], mine: "你是設計這一棒"
  });
  if (t) { delete t.footBtn; t.action = "deliver"; t.diff = 0; }
  X.v = 2; save();
}
const nowStr = () => { const d = new Date(); return `11/30 ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
const E = s => esc(String(s).replace(/<[^>]+>/g, ""));
const pick = (role, st, fb) => (S.tasks.find(t => t.role === role && (!st || st.includes(t.st))) || T(fb) || S.tasks[0]);
const myCrit = t => t.crit.map((c, i) => ({c, i, other: c[2] && /這一棒/.test(c[2]) && !/你/.test(c[2])}));
const STARSVG = '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>';
const S3 = () => window.Scene;

/* ---------- 共用 ---------- */
const hdr = t => `<div class="dk"><div class="muted" style="font-size:var(--d-fs-caption)">${metaOf(t)}</div><div style="font:700 var(--d-fs-title-s) var(--display);margin-top:2px">${E(t.title)}</div>
  <div class="tags" style="margin-top:var(--d-sp-3)">${statusTag(t)}</div>
  <div class="info"><span>${ic("clock", "i-sm")}${E(t.due.label || mdw(t.due.d) + " 交件")}</span><span>${ic("star", "i-sm")}懸賞 +${ptsOf(t)}${t.split ? `（${splitLine(t)}）` : ""}</span></div></div>`;
const page = (title, sub, crumbsHtml, body, foot) => `${head(title, sub, "", crumbsHtml)}<div class="pb">${body}</div>${foot ? `<div class="pf">${foot}</div>` : ""}`;
const fromCrumb = t => crumbs(["任務", "list"], [`#${t.id}`, ""]).replace(`<span>#${t.id}</span>`, `<button data-detail="${t.id}">#${t.id}</button>`);
function payout(list, title, cmt) {   // 入帳畫面＋辦公室裡每個人頭上冒自己的點數；list: [[人, 點數], …]
  const el = document.createElement("div"), sum = list.reduce((a, x) => a + x[1], 0); el.className = "c-pay";
  el.innerHTML = `<div class="c-pay-card"><div style="display:flex;gap:var(--d-sp-2);justify-content:center">${list.map(([k]) => av(k, "av-xl")).join("")}</div><div class="num">+${sum}</div><div class="t">點數入帳</div>
    <div class="s">${list.map(([k, n]) => `${E(short(k))} +${n}`).join("・")}</div><div class="s">「${E(title)}」照驗收標準通過</div>${cmt ? `<div class="s" style="margin-top:var(--d-sp-3)">你的評語：${E(cmt)}</div>` : ""}</div>`;
  document.body.appendChild(el); const off = () => el.remove(); el.addEventListener("click", off); setTimeout(off, 2800);
  list.forEach(([k, n]) => S3() && S3().popPoints && S3().popPoints(roomOf(k), `+${n} 點`));
  const mine = list.filter(x => x[0] === me).reduce((a, x) => a + x[1], 0), inbox = C().inbox || (C().inbox = {});
  list.forEach(([k, n]) => { if (k !== me) inbox[k] = (inbox[k] || 0) + n; }); save();   // 別人的點數：他登入時看到飛進來
  if (mine) setTimeout(() => window.PTS_FLY && PTS_FLY(mine, el.querySelector(".num")), 1000); else window.PTS_SET && PTS_SET();
}

/* ---------- C1 專案會議室 ---------- */
function room(t) {
  const X = C();
  if (!X.chat[t.id]) X.chat[t.id] = (CHAT0[t.id] || [[t.from, `謝謝接下「${t.title}」，有問題在這裡問我`, t.sent]]).map(([p, x, w]) => ({p, x, w}));
  const people = [...new Set([t.from, ...(t.partPeople || []), ...(t.handoff || []).map(h => h.p).filter(Boolean), me].map(k => k.replace("*", "")))].filter(k => P[k] && !P[k].empty);
  const subs = t.handoff ? t.handoff.filter(h => h.p && h.what && !/發需求|驗收/.test(h.what)) : [{who: `UI/UX 組・${short(me)}`, what: t.title}];
  const m = t.meet, started = t.st !== "待開工";
  if (!started && m && !(U.cSplit && U.cSplitId === t.id)) { U.cSplit = defSplit(t); U.cSplitId = t.id; }
  const sum = U.cSplit ? U.cSplit.reduce((a, x) => a + x[1], 0) : 0, okSplit = m && U.cSplit && U.cSplitId === t.id && sum === ptsOf(t);
  const left = `${hdr(t)}
    <div class="dk"><div class="dk-h"><h3>各部門的子任務</h3><span class="r"><button class="btn btn-s btn-sm" data-detail="${t.id}">看需求單</button></span></div>
      ${subs.map(s => `<div class="c-sub-task">${ic("users", "i-sm")}<b>${E(s.who)}</b><span class="muted">${E(s.what)}</span></div>`).join("")}</div>
    <div class="dk"><div class="dk-h"><h3>開工會議</h3>${m ? '<span class="r"><span class="tag">已開過</span></span>' : ""}</div>
      ${m ? `<div class="ai-box"><span class="ai-ic">${ic("zap")}</span><span><b>AI 會議記錄・${E(m.when)}・${m.min} 分鐘</b><br>${m.notes.map(x => "・" + E(x)).join("<br>")}</span></div>`
        : `<p class="muted">用公司原本的視訊工具開。開始前會告知大家要錄音，結束後 AI 整理會議記錄和子任務草稿。</p><button class="btn btn-s" style="margin-top:var(--d-sp-3)" data-c="meet" data-id="${t.id}">${ic("message-square", "i-sm")}開會</button>`}</div>
    <div class="dk" id="c-diff"><div class="dk-h"><h3>懸賞點數</h3><span class="r"><span class="tag acc">+${ptsOf(t)}</span></span></div>
      <p class="muted">${E(P[t.from].n)}出題時從${E(deptOf(t.from))}季預算付了 ${ptsOf(t)} 點。照驗收標準通過，才入帳到接球的人。</p>
      ${started ? splitOf(t).map(([k, n]) => `<div class="c-mem" style="margin-top:var(--d-sp-3)">${av(k)}<span class="m"><b>${E(full(k))}</b></span><b class="c-num">+${n}</b></div>`).join("")
        : m ? `<div class="lbl" style="margin-top:var(--d-sp-3)">開工會議上確認怎麼分（示範時由你代主管 Vivian 按）</div>${U.cSplit.map(([k, n], i) => `<div class="c-mem" style="margin-top:var(--d-sp-2)">${av(k)}<span class="m"><b>${E(full(k))}</b><small>${E(deptOf(k))}</small></span>
             <button class="btn btn-s btn-sm ${n <= 5 ? "dis" : ""}" data-why="至少 5 點" data-c="sp" data-i="${i}" data-v="-5" aria-label="少 5 點">−</button><b class="c-num" style="width:40px;text-align:center">${n}</b><button class="btn btn-s btn-sm" data-c="sp" data-i="${i}" data-v="5" aria-label="多 5 點">＋</button></div>`).join("")}
           <p class="fine" style="margin-top:var(--d-sp-2)">合計 ${sum} / ${ptsOf(t)}${sum === ptsOf(t) ? "・可以開工" : "・要剛好分完"}。加給一個人，就從另一個人扣，總數不變。</p>`
        : `<p class="fine" style="margin-top:var(--d-sp-2)">開完會，AI 會建議怎麼分給各棒，主管確認後開工。</p>`}</div>`;
  const right = `<div class="dk"><div class="dk-h"><h3>成員 ${people.length + 1}</h3></div>
      ${people.map(k => `<div class="c-mem">${av(k)}<span class="m"><b>${E(P[k].n)}${k === me ? "（你）" : ""}</b><small>${E(P[k].dept)}・${E(P[k].role)}${k === t.from ? "・發起人" : ""}</small></span></div>`).join("")}
      <div class="c-mem">${av("vivian")}<span class="m"><b>Vivian</b><small>UI/UX 組・主管・確認點數怎麼分、派工</small></span></div></div>
    <div class="dk"><div class="dk-h"><h3>聊天</h3></div><div class="c-chat" id="c-chat">${X.chat[t.id].map(c => c.p === "sys" ? `<div class="c-msg sys"><span class="bub">${E(c.x)}</span></div>`
        : `<div class="c-msg ${c.p === me ? "me" : ""}">${av(c.p.replace("*", ""))}<span class="bub"><small>${E(P[c.p.replace("*", "")].n)}・${E(c.w)}</small>${E(c.x)}</span></div>`).join("")}</div>
      <div class="c-send"><label class="field"><input id="c-msg" placeholder="說點什麼…" aria-label="訊息"></label><button class="btn btn-p" data-c="say" data-id="${t.id}" aria-label="送出">${ic("send")}</button></div></div>`;
  const f = started ? `<span style="flex:1"></span><button class="btn btn-p" data-c="go" data-k="deliver" data-id="${t.id}">去交件${ic("send")}</button>`
    : `<span class="note" style="flex:1">${m ? (okSplit ? "點數分完了，可以開工" : "點數要剛好分完") : "先開開工會議，再確認點數怎麼分"}</span><button class="btn btn-p ${okSplit ? "" : "dis"}" data-why="${m ? "點數要剛好分完" : "先開開工會議，再確認點數怎麼分"}" data-c="start" data-id="${t.id}">確認分配，開工</button>`;
  return page("專案會議室", "接球之後的第一頁：開會、確認懸賞怎麼分、開工", fromCrumb(t), `<div class="cols c-cols"><div>${left}</div><div>${right}</div></div>`, f);
}

/* ---------- C2 交件 ---------- */
function nextOf(t) {
  if (t.handoff) { const i = t.handoff.findIndex(h => h.st === "now"), n = t.handoff[i + 1];
    if (n && n.p && !/驗收/.test(n.what)) return {p: n.p.replace("*", ""), label: `下一棒：${n.who.split("・")[0]} ${P[n.p.replace("*", "")].n}`, i}; }
  return {p: t.from, label: `${P[t.from].n}驗收`, last: true};
}
function deliver(t) {
  const items = myCrit(t), mine = items.filter(x => !x.other), done = mine.filter(x => x.c[0]).length, todoRev = (t.revs || []).filter(r => r.st === "todo").length, nx = nextOf(t);
  U.cLinks = U.cLinks || {}; const extra = U.cLinks[t.id] || [];
  const left = `${hdr(t)}
    <div class="dk"><div class="dk-h"><h3>做到哪</h3><span class="r muted">點一下打勾</span></div>
      ${items.map(({c, i, other}) => `<button class="c-chk ${other ? "lock dis" : ""}" ${other ? `data-c="locked" data-why="${E(c[2])}，不是你這一棒"` : `data-c="crit" data-id="${t.id}" data-i="${i}"`}>${c[0] ? CHK_ON : CHK_OFF}<span>${E(c[1])}${c[2] ? `<small>${E(c[2])}</small>` : ""}</span></button>`).join("")}
      <div class="c-prog"><i style="width:${mine.length ? done / mine.length * 100 : 0}%"></i></div>
      <div class="c-prog-row"><span>你這一棒 ${done}/${mine.length}</span><span>${done === mine.length ? "可以交件了" : `還差 ${mine.length - done} 條`}</span></div></div>
    ${todoRev ? `<div class="dk c-row"><span class="hot">還有 ${todoRev} 個修改項目沒處理</span><span style="flex:1"></span><button class="btn btn-s btn-sm" data-c="go" data-k="revision" data-id="${t.id}">去看</button></div>` : ""}`;
  const right = `<div class="dk"><div class="dk-h"><h3>交件連結和檔案</h3></div>
      ${[...(t.links || []), ...extra].map(l => `<div class="lnk"><span class="ico">${ic(l.icon)}</span><span class="m"><b>${E(l.t)}</b><small>${E(l.s)}</small></span></div>`).join("") || '<p class="muted">還沒有附東西</p>'}
      <div class="c-send"><label class="field"><input id="c-link" placeholder="貼上 Figma 或文件連結" aria-label="交件連結"></label><button class="btn btn-s" data-c="addlink" data-id="${t.id}" aria-label="加連結">${ic("plus")}</button></div>
      <label class="btn btn-s" style="margin-top:var(--d-sp-3);width:100%">${ic("paperclip", "i-sm")}附檔案<input type="file" data-cfile="${t.id}" hidden multiple></label></div>
    <div class="dk"><div class="dk-h"><h3>交給誰</h3></div><div class="c-mem">${av(nx.p, "av-lg")}<span class="m"><b>${E(nx.label)}</b><small>${nx.last ? "最後一棒：發起人會收到「待你驗收」" : "對方會收到「上一棒交件了」"}</small></span></div>
      <p class="fine" style="margin-top:var(--d-sp-2)">交件時，你會在辦公室裡把球踢到${E(roomOf(nx.p) || "")}。</p></div>`;
  const ok = done === mine.length && mine.length;
  return page("交件", "照做到哪打勾，附上連結，交給下一棒", fromCrumb(t), `<div class="cols c-cols"><div>${left}</div><div>${right}</div></div>`,
    `<span class="note" style="flex:1">${ok ? "都打勾了" : `還有 ${mine.length - done} 條沒打勾`}</span><button class="btn btn-p ${ok ? "" : "dis"}" data-why="還有 ${mine.length - done} 條沒打勾" data-c="deliver" data-id="${t.id}">${nx.last ? "交件，請" + E(P[t.from].n) + "驗收" : "交件給" + E(nx.label.replace("下一棒：", ""))}${ic("send")}</button>`);
}
function doDeliver(t) {
  const nx = nextOf(t), when = nowStr(), extra = (U.cLinks || {})[t.id] || [];
  t.links = [...(t.links || []), ...extra]; if (U.cLinks) delete U.cLinks[t.id];
  if (!t.links.length) t.links = [{icon: "link", t: "交件連結", s: "Hank・" + when}];
  if (t.handoff) { const i = t.handoff.findIndex(h => h.st === "now"); if (i >= 0) Object.assign(t.handoff[i], {st: "done", what: "已交件", when}); if (t.handoff[i + 1]) t.handoff[i + 1].st = "now";
    t.handoffLine = t.handoff.filter(h => h.p).map(h => `${h.st === "now" ? "<b>" : ""}${h.who.split("・")[0]} ${h.st === "done" ? "✓" : h.st === "now" ? "●" : "○"}${h.st === "now" ? "</b>" : ""}`).join(" ─ "); }
  else t.handoff = [{st: "done", p: t.from, who: tlName(t.from), what: "發需求", when: t.sent}, {st: "done", p: me, who: (P[me] || {}).dept + "・" + (P[me] || {}).n + "（你）", what: "已交件", when}, {st: "now", p: t.from, who: tlName(t.from), what: "驗收中", when: ""}];
  Object.assign(t, {st: "已交件", action: "progress"}); delete t.footBtn; delete t.turn;
  C().chat[t.id] = [...(C().chat[t.id] || []), {p: "sys", x: `Hank 交件給 ${nx.last ? P[t.from].n + "驗收" : P[nx.p].n}・${when}`}];
  save(); toast(nx.last ? `已交件，${P[t.from].n}收到「待你驗收」` : `已交件，${P[nx.p].n}收到「上一棒交件了」`);
  show("detail", {id: t.id});
}

/* ---------- C3 驗收 ---------- */
function review(t) {
  const R = U.cRev && U.cRev.id === t.id ? U.cRev : (U.cRev = {id: t.id, a: t.crit.map(() => null), why: t.crit.map(() => ""), cmt: ""});
  const all = R.a.every(x => x === 1), anyNo = R.a.includes(0), undecided = R.a.filter(x => x === null).length, doer = t.to || t.from;
  const left = `${hdr(t)}<div class="dk"><div class="dk-h"><h3>照做到哪一條一條確認</h3></div>
      ${t.crit.map(([, x], i) => `<div class="c-rv"><div class="q"><b>${i + 1}</b><span>${E(x)}</span></div>
        <div class="ab"><button class="${R.a[i] === 1 ? "yes" : ""}" data-c="rv" data-i="${i}" data-v="1">${ic("check", "i-sm")}達到了</button><button class="${R.a[i] === 0 ? "no" : ""}" data-c="rv" data-i="${i}" data-v="0">${ic("x", "i-sm")}沒達到</button></div>
        ${R.a[i] === 0 ? `<label class="field"><textarea rows="2" data-cwhy="${i}" placeholder="要改什麼？會變成修改項目" aria-label="第 ${i + 1} 條要改什麼">${esc(R.why[i])}</textarea></label>` : ""}</div>`).join("")}</div>`;
  const right = `<div class="dk"><div class="dk-h"><h3>交來的東西</h3></div>${(t.links || []).map(l => `<div class="lnk"><span class="ico">${ic(l.icon)}</span><span class="m"><b>${E(l.t)}</b><small>${E(l.s)}</small></span></div>`).join("") || '<p class="muted">對方沒附連結</p>'}</div>
    ${all ? `<div class="dk"><div class="dk-h"><h3>留一句評語</h3></div><p class="fine" style="margin:-6px 0 var(--d-sp-3)">${E(P[doer].n)}在我的成果看得到</p>
      <div class="tags">${["準時又仔細", "溝通很順", "一次到位", "超出預期"].map(x => `<button class="chip ${R.cmt === x ? "sel" : ""}" data-c="cmt" data-v="${x}"><span class="ck">${ic("check", "i-sm")}</span>${x}</button>`).join("")}</div>
      <label class="field" style="margin-top:var(--d-sp-3)"><textarea rows="2" id="c-cmt" placeholder="或自己寫一句" aria-label="評語">${esc(R.cmt)}</textarea></label>
      <p class="fine" style="margin-top:var(--d-sp-2)">驗收通過，懸賞 ${ptsOf(t)} 點入帳：${splitOf(t).map(([k, n]) => E(short(k)) + " +" + n).join("、")}。</p></div>` : `<div class="dk"><p class="muted">每一條都選「達到了」，才能驗收通過、留評語。沒達到的會變成修改項目，請${E(P[doer].n)}修改：不扣點，改好再驗收。</p></div>`}`;
  let f;
  if (all) f = `<span style="flex:1"></span><button class="btn btn-p" data-c="pass" data-id="${t.id}">驗收通過，+${ptsOf(t)} 點入帳</button>`;
  else if (anyNo) f = `<span class="note" style="flex:1">${undecided ? `還有 ${undecided} 條沒確認` : "不扣點，改好再驗收"}</span><button class="btn btn-p ${undecided ? "dis" : ""}" data-why="還有 ${undecided} 條沒確認" data-c="fail" data-id="${t.id}">還沒過，請${E(P[doer].n)}修改（${R.a.filter(x => x === 0).length} 項）</button>`;
  else f = `<span style="flex:1"></span><button class="btn btn-p dis" data-why="還有 ${undecided} 條沒確認">還有 ${undecided} 條沒確認</button>`;
  return page("驗收", "照做到哪一條一條確認", fromCrumb(t), `<div class="cols c-cols"><div>${left}</div><div>${right}</div></div>`, f);
}

/* ---------- C4 處理回踢 ---------- */
function backresp(t) {
  const B = U.cBack && U.cBack.id === t.id ? U.cBack : (U.cBack = {id: t.id, way: null, days: 7, add: 10, keep: t.crit.map(() => 1)});
  const reason = t.backReason || "時間不夠", isTime = reason === "時間不夠", who = t.to || "akai", R = REASONS.find(r => r[1] === reason) || REASONS[0], newDue = addD(t.due.d, B.days);
  const bud = budgetOf(deptOf(me));
  const upTo = isTime || reason === "人力不夠" ? "UI/UX 組主管 Vivian 會收到，先在部門內調人；調不到再送工作室老闆" : E(R[3](t));
  const ways = [
    ...(isTime ? [["delay", "calendar", "改期限", "給對方更多時間，同一個人繼續做"]] : []),
    ["shrink", "edit-2", "改範圍", "拿掉幾條，先做最重要的"],
    ["add", "star", "加點數", `從${E(deptOf(me))}季預算再付一些，讓對方願意排進來（預算剩 ${bud.left}）`],
    ["up", "arrow-right-circle", "往上送", isTime ? "真的排不出來，請主管調人" : R[2]]];
  const left = `${hdr(t)}<div class="dk"><div class="dk-h"><h3>對方回踢的限制</h3><span class="r"><span class="tag red">${E(reason)}</span></span></div>
      <div class="c-mem">${av(who, "av-lg")}<span class="m"><b>${E(full(who))}</b><small>${E(t.backNote || "這週已經排滿，12/8 之後可以開始")}</small></span></div>
      <p class="fine" style="margin-top:var(--d-sp-3)">回踢不扣分，是重新議價：改範圍、改期限或點數，球還能踢。</p></div>`;
  const right = `<div class="dk"><div class="dk-h"><h3>你要怎麼議價</h3></div>
      <div class="optlist">${ways.map(([k, i, a, b]) => `<button class="opt ${B.way === k ? "sel" : ""}" data-c="way" data-v="${k}" aria-pressed="${B.way === k}"><span class="ico">${ic(i)}</span><span class="m"><b>${a}</b><small>${b}</small></span><span class="radio">${ic("check")}</span></button>`).join("")}</div>
      ${B.way === "delay" ? `<div class="lbl" style="margin-top:var(--d-sp-4)">延多久</div><div class="tags">${[[3, "3 天"], [7, "1 週"], [14, "2 週"]].map(([n, l]) => `<button class="chip ${B.days === n ? "sel" : ""}" data-c="days" data-v="${n}"><span class="ck">${ic("check", "i-sm")}</span>${l}</button>`).join("")}</div><p class="fine" style="margin-top:var(--d-sp-2)">新期限 ${mdw(newDue)}，會重新踢給${E(P[who].n)}確認。</p>` : ""}
      ${B.way === "shrink" ? `<div class="lbl" style="margin-top:var(--d-sp-4)">留下哪幾條（至少一條）</div>${t.crit.map(([, x], i) => `<button class="c-chk" data-c="keep" data-i="${i}">${B.keep[i] ? CHK_ON : CHK_OFF}<span>${E(x)}</span></button>`).join("")}<p class="fine">拿掉的 ${B.keep.filter(k => !k).length} 條另外開一顆球，之後再踢。點數照舊 ${ptsOf(t)}。</p>` : ""}
      ${B.way === "add" ? `<div class="lbl" style="margin-top:var(--d-sp-4)">加多少</div><div class="tags">${[10, 20, 30].map(n => `<button class="chip ${B.add === n ? "sel" : ""} ${n > bud.left ? "dis" : ""}" data-why="預算只剩 ${bud.left}" data-c="add" data-v="${n}"><span class="ck">${ic("check", "i-sm")}</span>+${n}</button>`).join("")}</div>
        <p class="fine" style="margin-top:var(--d-sp-2)">懸賞從 ${ptsOf(t)} 變成 ${ptsOf(t) + B.add}，${E(deptOf(me))}預算剩 ${bud.left - B.add}。重新踢給${E(P[who].n)}。</p>` : ""}
      ${B.way === "up" ? `<div class="whohears" style="margin-top:var(--d-sp-3)">${ic("user")}<span>${upTo}</span></div><p class="fine" style="margin-top:var(--d-sp-2)">辦公室裡，球會滾進電梯往上送。</p>` : ""}</div>`;
  const okShrink = B.keep.some(Boolean) && B.keep.some(k => !k);
  const why = !B.way ? "先選一種議價方式" : B.way === "shrink" && !okShrink ? "至少拿掉一條、留下一條" : B.way === "add" && B.add > bud.left ? `預算只剩 ${bud.left}` : "";
  const label = {delay: `改到 ${md(newDue)}，重新踢出`, shrink: "改範圍，重新踢出", add: `加到 +${ptsOf(t) + B.add}，重新踢出`, up: "往上送"}[B.way] || "送出";
  return page("處理回踢", "回踢不扣分，是重新議價", fromCrumb(t), `<div class="cols c-cols"><div>${left}</div><div>${right}</div></div>`,
    `<span class="note" style="flex:1">${why}</span><button class="btn btn-p ${why ? "dis" : ""}" data-why="${why}" data-c="backgo" data-id="${t.id}">${label}</button>`);
}
function doBack(t) {
  const B = U.cBack, who = t.to || "akai", again = () => { Object.assign(t, {st: "等人接", action: null}); delete t.turn; };
  if (B.way === "delay") { const d = addD(t.due.d, B.days); Object.assign(t.due, {d, label: `${md(d)} 交件`}); again(); toast(`期限改到 ${md(d)}，重新踢給${P[who].n}`); }
  else if (B.way === "shrink") { const cut = t.crit.filter((_, i) => !B.keep[i]).length; t.crit = t.crit.filter((_, i) => B.keep[i]); again(); toast(`拿掉 ${cut} 條，重新踢給${P[who].n}`); }
  else if (B.way === "add") { t.points = ptsOf(t) + B.add; again(); toast(`懸賞加到 +${t.points}，重新踢給${P[who].n}`); }
  else { const to = t.backReason === "時間不夠" || t.backReason === "人力不夠" ? "UI/UX 組主管" : "工作室老闆"; Object.assign(t, {st: "已往上送", action: null}); delete t.turn;
    C().escal.push({id: t.id, reason: t.backReason, to, when: nowStr()}); toast(`已往上送，${to}會處理`); }
  U.cBack = null; save(); show("detail", {id: t.id});
}

/* ---------- C5 修改項目 ---------- */
function revision(t) {
  const N = U.cNew && U.cNew.id === t.id ? U.cNew : (U.cNew = {id: t.id, txt: "", ref: null, imgs: []}), revs = t.revs || [];
  const left = `<div class="dk"><div class="dk-h"><h3>目前 ${revs.length} 項</h3><span class="r muted">待修改 ${revs.filter(r => r.st === "todo").length}</span></div>
      ${revs.length ? revs.map((r, i) => `<div class="rev"><div class="rt"><b>${i + 1}. ${E(r.t)}</b><span class="${r.st === "todo" ? "hot" : "muted"}">${r.st === "todo" ? "待修改" : r.ok ? "確認 OK" : "已修改"}</span></div>
        <div class="ref">${E(r.ref)}</div>${r.imgs && r.imgs.length ? `<div class="c-thumbs">${r.imgs.map(u => `<img src="${u}" alt="截圖">`).join("")}</div>` : r.shots ? `<div class="shots">${Array.from({length: r.shots}, (_, k) => `<div class="shot ${k === 0 ? "mark" : ""}"></div>`).join("")}</div>` : ""}
        <div class="by">${av(r.by)}${E(r.when)}</div>${r.fixed ? `<div class="by">${E(r.fixed)}</div>` : ""}
        ${r.ok ? "" : `<div class="c-rev-acts">${r.st === "todo" ? `<button class="btn btn-s btn-sm" data-c="revst" data-i="${i}" data-id="${t.id}">標成已修改</button>` : `<button class="btn btn-p btn-sm" data-c="revok" data-i="${i}" data-id="${t.id}">確認 OK</button><button class="btn btn-s btn-sm" data-c="revre" data-i="${i}" data-id="${t.id}">還要改</button>`}</div>`}</div>`).join("") : '<p class="muted">目前沒有修改項目</p>'}</div>`;
  const right = `<div class="dk"><div class="dk-h"><h3>新增一項</h3></div>
      <label class="field"><textarea rows="2" id="c-rtxt" placeholder="要改什麼？例如：手機版按鈕太小" aria-label="要改什麼">${esc(N.txt)}</textarea></label>
      <div class="lbl" style="margin-top:var(--d-sp-3)">對應第幾條驗收標準</div>
      <div class="tags">${t.crit.map(([, x], i) => `<button class="chip ${N.ref === i ? "sel" : ""}" data-c="ref" data-i="${i}" title="${E(x)}"><span class="ck">${ic("check", "i-sm")}</span>第 ${i + 1} 條</button>`).join("")}</div>
      ${N.ref !== null ? `<p class="fine" style="margin-top:var(--d-sp-2)">${E(t.crit[N.ref][1])}</p>` : ""}
      <div class="lbl" style="margin-top:var(--d-sp-3)">截圖（點圖可以畫圈）</div>
      ${N.imgs.map((u, k) => `<div class="c-shotbox"><canvas data-cdraw="${k}" aria-label="截圖 ${k + 1}，點一下畫圈"></canvas></div>`).join("")}
      <label class="btn btn-s" style="margin-top:var(--d-sp-2);width:100%">${ic("image", "i-sm")}加截圖<input type="file" accept="image/*" data-cimg hidden multiple></label>
      <button class="btn btn-p ${N.txt.trim() && N.ref !== null ? "" : "dis"}" style="margin-top:var(--d-sp-3);width:100%" data-why="${N.txt.trim() ? "選對應第幾條" : "先寫要改什麼"}" data-c="addrev" data-id="${t.id}">新增修改項目</button></div>
    <div class="dk"><div class="dk-h"><h3>匯入 .md</h3><span class="r"><span class="tag">AI 回來的修改清單</span></span></div>
      <p class="muted">選 AI 改好的 .md，先顯示差在哪，確認才套用。</p>
      <div style="display:flex;gap:var(--d-sp-2);margin-top:var(--d-sp-3)"><label class="btn btn-s btn-sm">${ic("upload", "i-sm")}選 .md 檔<input type="file" accept=".md,.markdown,.txt,text/markdown,text/plain" data-cmd="${t.id}" hidden></label><button class="btn btn-s btn-sm" data-c="mddemo" data-id="${t.id}">${ic("file-text", "i-sm")}用示範檔</button></div></div>`;
  return page("修改項目", `#${t.id} ${E(t.title)}`, fromCrumb(t), `<div class="cols c-cols"><div>${left}</div><div>${right}</div></div>`, "");
}
function loadShot(file, cb) { const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => { const w = 360, h = Math.round(img.height * w / img.width), cv = document.createElement("canvas"); cv.width = w; cv.height = h; cv.getContext("2d").drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url); cb(cv.toDataURL("image/jpeg", .72)); }; img.src = url; }
function paintShots() { $$("canvas[data-cdraw]").forEach(cv => { const k = +cv.dataset.cdraw, img = new Image();
  img.onload = () => { cv.width = img.width; cv.height = img.height; cv.getContext("2d").drawImage(img, 0, 0); }; img.src = U.cNew.imgs[k];
  cv.onclick = e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * cv.width / r.width, y = (e.clientY - r.top) * cv.height / r.height, g = cv.getContext("2d");
    g.lineWidth = 4; g.strokeStyle = "#E5484D"; g.beginPath(); g.ellipse(x, y, 46, 30, 0, 0, Math.PI * 2); g.stroke(); U.cNew.imgs[k] = cv.toDataURL("image/jpeg", .72); }; }); }
function parseMd(text, t) {
  const sec = text.split(/^##\s*修改項目\s*$/m)[1] || text, out = [];
  sec.split(/\r?\n/).filter(l => /^\s*\d+[.、]\s*/.test(l)).forEach(l => { const m = l.replace(/^\s*\d+[.、]\s*/, "").match(/^(.*?)(?:（(.*)）)?\s*$/);
    const body = m[1].trim(), meta = m[2] || "", n = (meta.match(/第\s*(\d+)\s*條/) || [])[1], st = /已修改|完成|done/i.test(meta) ? "done" : "todo", old = (t.revs || []).find(r => r.t === body);
    if (!old) out.push({k: "add", t: body, n: n ? +n : null, st}); else if (old.st !== st) out.push({k: "chg", t: body, from: old.st, st}); });
  return out;
}
const DEMO_MD = t => [`# #${t.id} ${t.title}`, "", "## 修改項目", ...(t.revs || []).map((r, i) => `${i + 1}. ${r.t}（${r.ref.split("：")[0]}；已修改）`),
  `${(t.revs || []).length + 1}. 送出按鈕改成全寬（對應第 2 條；待修改）`, `${(t.revs || []).length + 2}. 錯誤訊息改到欄位下方（對應第 1 條；待修改）`].join("\n");

/* ---------- C6 我的成果 ---------- */
function mine() {
  const X = C(), q = HIST.filter(h => h.d >= "2026-10-01");
  const onTime = Math.round(q.filter(h => h.onTime).length / q.length * 100), first = Math.round(q.filter(h => h.first).length / q.length * 100);
  const months = [["9 月", "2026-09"], ["10 月", "2026-10"], ["11 月", "2026-11"], ["12 月", "2026-12"]].map(([l, k]) => ({l, n: HIST.filter(h => h.d.startsWith(k)).length, on: k >= "2026-10"})), mx = Math.max(...months.map(m => m.n), 1);
  const byDept = {}; q.forEach(h => { const d = P[h.by].dept; byDept[d] = byDept[d] || {n: 0, pts: 0}; byDept[d].n++; byDept[d].pts += h.pts; });
  const depts = Object.entries(byDept).sort((a, b) => b[1].pts - a[1].pts), dmx = Math.max(...depts.map(d => d[1].pts)), ppl = [...new Set(q.map(h => h.by))], sel = U.cPeer || (U.cPeer = []), cmts = q.filter(h => h.cmt);
  const body = `<div class="c-dash">
    <div class="c-hero"><div class="c-kpis"><div><b>${q.length}</b><span>完成件數</span></div><div><b>${onTime}%</b><span>準時</span></div><div><b>${first}%</b><span>一次通過</span></div></div></div>
    <div class="dk"><div class="dk-h"><h3>每月完成</h3><span class="r muted">件數</span></div>
      <div class="c-bars">${months.map(m => `<div class="col"><b>${m.n}</b><div class="bar ${m.on ? "on" : ""}" style="height:${m.n / mx * 80}%"></div><span>${m.l}</span></div>`).join("")}</div><p class="fine">深色是本季。12 月還在進行中。</p></div>
    <div class="dk"><div class="dk-h"><h3>幫過的單位</h3><span class="r muted">點數</span></div>
      ${depts.map(([d, v]) => `<div class="c-hbar"><span>${E(d)}</span><span class="tr"><i style="width:${v.pts / dmx * 100}%"></i></span><span class="v">${v.pts}</span></div>`).join("")}<p class="fine">需求最多從${E(depts[0][0])}來（${depts[0][1].n} 件）。</p></div>
    <div class="dk"><div class="dk-h"><h3>評語 ${cmts.length}</h3></div>${cmts.map(h => `<div class="c-cmt"><div class="w">${av(h.by)}${E(short(h.by))}・${md(h.d)}・${E(h.title)}</div><p>「${E(h.cmt)}」</p></div>`).join("")}</div>
    <div class="dk"><div class="dk-h"><h3>半年互評準備</h3><span class="r muted">已選 ${sel.length}</span></div><p class="muted">選 3 位以上合作過的人，複製名單貼到公司的互評系統。</p>
      ${ppl.map(k => `<button class="c-chk" data-c="peer" data-v="${k}">${sel.includes(k) ? CHK_ON : CHK_OFF}${av(k)}<span>${E(full(k))}<small>合作 ${q.filter(h => h.by === k).length} 件</small></span></button>`).join("")}
      <button class="btn btn-p ${sel.length >= 3 ? "" : "dis"}" style="margin-top:var(--d-sp-3);width:100%" data-why="再選 ${3 - sel.length} 位" data-c="copy">${ic("clipboard", "i-sm")}複製名單</button></div>
    ${X.given.length ? `<div class="dk"><div class="dk-h"><h3>你驗收通過、付出去的點數</h3></div>${X.given.map(g => `<div class="c-cmt"><div class="w">${avs((g.list || []).map(x => x[0]))}${(g.list || []).map(([k, n]) => E(short(k)) + " +" + n).join("、")}・${E(g.when)}</div><p>${E(g.title)}${g.cmt ? `・「${E(g.cmt)}」` : ""}</p></div>`).join("")}</div>` : ""}
    <div class="dk c-row" style="align-items:flex-start">${ic("info", "i-sm")}<span class="muted">防灌水三道防線：點數來自部門季預算，總量有限；照驗收標準通過才入帳；看的是「幫了誰」，點數不直接換薪水。</span></div></div>`;
  return page("我的成果", "2026 Q4・幫了誰、做得怎樣；點數餘額看上方「點數紀錄」", "", body, "");
}

/* ---------- C7 協作地圖（老闆看的）：辦公室上空畫出部門之間的弧線 ---------- */
function mapStats() {
  const X = C(), flows = FLOWS.map(f => [...f]);
  const fix = d => d;
  const add = (a, b, p) => { const f = flows.find(x => x[0] === a && x[1] === b); if (f) { f[2]++; f[3] += p; } else flows.push([a, b, 1, p]); };
  X.given.forEach(g => (g.list || []).forEach(([k, p]) => add(fix(deptOf(k)), fix(deptOf(g.from || me)), p)));   // 畫面上剛驗收通過的也算進來
  const D = Object.keys(DEPT_X), st = Object.fromEntries(D.map(d => [d, {took: 0, sent: 0, pts: 0, bud: budgetOf(d)}]));
  flows.forEach(([a, b, n, p]) => { if (st[a]) { st[a].took += n; st[a].pts += p; } if (st[b]) st[b].sent += n; });
  const rank = [...D].sort((a, b) => st[b].pts - st[a].pts), backRate = d => st[d].took ? Math.round(DEPT_X[d].back / (st[d].took + DEPT_X[d].back) * 100) : 0;
  return {flows, st, rank, backRate, busiest: rank[0], hot: [...D].sort((a, b) => backRate(b) - backRate(a))[0]};
}
function mapPage() {
  const {st, rank, backRate, busiest, hot} = mapStats();
  const body = `<div class="dk"><div class="dk-h"><h3>需要注意</h3></div>
      <div class="c-ins">${ic("info", "i-sm")}<span>${E(busiest)}接最多（${st[busiest].took} 件、${st[busiest].pts} 點），是全工作室最常被找的部門。辦公室裡這間亮萊姆綠。</span></div>
      <div class="c-ins">${ic("info", "i-sm")}<span>${E(hot)}回踢率 ${backRate(hot)}%，多半是人力或設備不夠，可能要補人。</span></div></div>
    <div class="dk"><div class="dk-h"><h3>誰幫誰</h3></div><p class="muted">看右邊辦公室：弧線從接球的部門拉到出題的部門，線越粗點數越多。滑過下面的部門，只看它的線。</p></div>
    <div class="dk"><div class="dk-h"><h3>各部門</h3></div>
      <table class="c-tbl"><thead><tr><th>部門</th><th>接球</th><th>出題</th><th>回踢率</th><th>準時</th><th>點數</th></tr></thead>
      <tbody>${rank.map(d => `<tr data-mapdept="${d}"><td><b>${E(d)}</b></td><td>${st[d].took}</td><td>${st[d].sent}</td><td class="${backRate(d) >= 20 ? "hot" : ""}">${backRate(d)}%</td><td>${DEPT_X[d].onTime}%</td><td>${st[d].pts}</td></tr>`).join("")}</tbody></table>
      <p class="fine" style="margin-top:var(--d-sp-2)">回踢多不一定是壞事：代表限制在開工前就被說出來了。回踢不扣分。老闆只看部門總數，看不到個人點數。</p></div>`;
  return page("協作地圖", "老闆看的：點數往哪流，就知道需求卡在哪、誰在扛", "", body, "");
}

/* ---------- 接到辦公室版 ---------- */
const PAGES = {room: o => room(T(o.id) || pick("recv", ["待開工"], "1190")), deliver: o => deliver(T(o.id) || pick("recv", ["進行中"], "1201")),
  review: o => review(T(o.id) || pick("sent", ["等你驗收"], "1196")), backresp: o => backresp(T(o.id) || pick("sent", ["被退回"], "1179")),
  revision: o => revision(T(o.id) || T("1188")), mine: () => mine(), map: () => mapPage()};
const PW = {room: 860, deliver: 820, review: 820, backresp: 820, revision: 860, mine: 640, map: 560};
pCody = function (o) { C(); migrate(); const html = (PAGES[o.kind] || PAGES.room)(o); setTimeout(() => after3D(o), 0); if (o.kind === "revision") setTimeout(paintShots, 0); return html; };
window.CODY_PW = o => PW[o.kind] || 600;
function after3D(o) { const sc = S3(); if (!sc) return;
  if (o.kind === "map") { const {flows, busiest} = mapStats(); sc.flows && sc.flows(flows, busiest); } else sc.flows && sc.flows(null);
  if (o.kind === "room") sc.look && sc.look("會議室"); }
const hankFoot = footOf;
footOf = t => {
  if (t.st === "已完成") return `<button class="btn btn-s btn-wide dis" data-why="驗收通過，點數已入帳">已完成・+${ptsOf(t)} 點已入帳</button>`;
  if (t.st === "已往上送") return `<button class="btn btn-s btn-wide dis" data-why="主管或老闆處理完會通知你">已往上送，等主管處理</button>`;
  if (t.role === "recv" && t.st === "待開工") return `<button class="btn btn-p btn-wide" data-cody="room" data-id="${t.id}">進專案會議室・開工會議${ic("message-square")}</button>`;
  return hankFoot(t);
};
// 對話框：開工會議、匯入 .md 的差在哪
DLG_FN.meet = ({id}) => { const t = T(id); return `${dHead("開工會議", "用公司原本的視訊工具開會")}
  <div class="pb"><div class="whohears">${ic("info")}<span>開始前會告訴大家：這場會議會錄音，AI 會整理會議記錄和子任務草稿。</span></div><div id="c-live"></div></div>
  <div class="pf"><button class="btn btn-s btn-wide" data-act="dlgclose">取消</button><span id="c-meetbtn" style="flex:1;display:flex"><button class="btn btn-p btn-wide" data-c="meetgo" data-id="${t.id}">告知錄音，開始</button></span></div>`; };
DLG_FN.mddiff = () => { const D = U.cDiff2, lab = s => s === "todo" ? "待修改" : "已修改";
  return `${dHead("差在哪", `${E(D.name)}・新增 ${D.diff.filter(d => d.k === "add").length} 項、狀態改了 ${D.diff.filter(d => d.k === "chg").length} 項`)}
  <div class="pb">${D.diff.length ? D.diff.map(d => `<div class="c-diff"><span class="k ${d.k}">${d.k === "add" ? "新增" : "改狀態"}</span><span>${E(d.t)}<small>${d.k === "add" ? (d.n ? `對應第 ${d.n} 條・` : "") + lab(d.st) : `${lab(d.from)} → ${lab(d.st)}`}</small></span></div>`).join("") : '<p class="muted">跟現在一樣，沒有要套用的</p>'}</div>
  <div class="pf"><button class="btn btn-s btn-wide" data-act="dlgclose">取消</button><button class="btn btn-p btn-wide ${D.diff.length ? "" : "dis"}" data-why="沒有要套用的" data-c="mdapply">套用</button></div>`; };
const showDiff = (t, diff, name) => { U.cDiff2 = {id: t.id, diff, name}; openDlg("mddiff"); };
// 左邊圖示列多一顆「協作地圖」（老闆看的）
const mineBtn = document.querySelector('.rail [data-rail="mine"]');
if (mineBtn && !document.querySelector('.rail [data-rail="map"]')) mineBtn.insertAdjacentHTML("afterend", `<button data-rail="map" aria-label="協作地圖"><svg class="i" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="8" r="3"/><circle cx="10" cy="18" r="3"/><path d="M8.5 7.5l6.7.4M16.6 10.6l-4.7 5.2M7 9l2.2 6.2"/></svg><span class="tipr">協作地圖（老闆看的）</span></button>`);
RAIL_GO_X.map = () => show("cody", {kind: "map"});

/* ---------- 動作 ---------- */
const curT = () => { const k = V && V.o.kind; return T(V && V.o.id) || ({room: () => pick("recv", ["待開工"], "1190"), deliver: () => pick("recv", ["進行中"], "1201"), review: () => pick("sent", ["等你驗收"], "1196"), backresp: () => pick("sent", ["被退回"], "1179"), revision: () => T("1188")}[k] || (() => null))(); };
const re = () => renderPanel();
document.addEventListener("click", e => {
  const el = e.target.closest("[data-c]"); if (!el || el.classList.contains("dis")) return;
  const d = el.dataset, t = d.id ? T(d.id) : curT();
  switch (d.c) {
    case "go": return show("cody", {kind: d.k, id: d.id});
    case "say": { const inp = $("#c-msg"), v = inp.value.trim(); if (!v) return toast("還沒打字", {icon: "info"}); C().chat[t.id].push({p: me, x: v, w: nowStr()}); save(); re(); setTimeout(() => { const c = $("#c-chat"); if (c) c.scrollTop = 9999; $("#c-msg").focus(); }, 30); return; }
    case "meet": return openDlg("meet", {id: t.id});
    case "meetgo": { $("#c-live").innerHTML = `<div class="c-live"><span class="rec"></span><span>錄音中・${E(P[t.from].n)}、你、Vivian</span><span class="t" id="c-tm">00:00</span></div>`;
      $("#c-meetbtn").innerHTML = `<button class="btn btn-p btn-wide" data-c="meetend" data-id="${t.id}">結束會議</button>`;
      let s = 0; clearInterval(U.cTm); U.cTm = setInterval(() => { s += 37; const tm = $("#c-tm"); if (!tm) return clearInterval(U.cTm); tm.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }, 250); return; }
    case "meetend": return busy(el, () => { clearInterval(U.cTm);
      t.meet = {when: nowStr(), min: 18, notes: [`範圍照主任務單：${t.crit.map(c => c[1]).slice(0, 2).join("、")}`, `${P[t.from].n}會在 ${md(addD(t.due.d, -2))} 前補齊素材`, `懸賞 ${ptsOf(t)} 點，AI 建議照工作量分：${defSplit(t).map(([k, n]) => short(k) + " " + n).join("、")}`, "子任務草稿：UI/UX 組・Hank 負責全部畫面"]};
      U.cSplit = defSplit(t); U.cSplitId = t.id; C().chat[t.id].push({p: "sys", x: "開工會議結束・AI 會議記錄已放到會議室"}); save(); closeDlg(); re(); toast("AI 整理好會議記錄了");
      setTimeout(() => { const x = $("#c-diff"); if (x) x.scrollIntoView({behavior: "smooth", block: "center"}); }, 200); });
    case "sp": { const L = U.cSplit, i = +d.i, v = +d.v, j = L.findIndex((x, k) => k !== i && x[1] - v >= 5); // 加給一個人，就從另一個人扣，總數不變
      if (L.length === 1 || j < 0 || L[i][1] + v < 5) return toast("點數要剛好分完", {icon: "info"});
      L[i][1] += v; L[j][1] -= v; return re(); }
    // C1 開工：Vivian 確認點數怎麼分，球從會議桌踢回你的房間
    case "start": return playPass([["meeting", (window.MY_ROOM ? MY_ROOM() : "UI/UX 組")]], t).then(() => { Object.assign(t, {split: U.cSplit.map(x => [...x]), st: "進行中", action: "deliver"}); U.cSplit = null;
      C().chat[t.id].push({p: "sys", x: `會議確認：懸賞 ${ptsOf(t)} 點，${t.split.map(([k, n]) => short(k) + " " + n).join("、")}・開工`}); save(); re(); toast(`開工了，驗收通過你入帳 ${(t.split.find(x => x[0] === me) || [0, 0])[1]} 點`); });
    case "crit": t.crit[+d.i][0] ^= 1; save(); return re();
    case "addlink": { const v = $("#c-link").value.trim(); if (!v) return toast("先貼連結", {icon: "info"});
      U.cLinks = U.cLinks || {}; (U.cLinks[t.id] = U.cLinks[t.id] || []).push({icon: "link", t: /figma/i.test(v) ? "設計稿（Figma）" : "交件連結", s: v.slice(0, 40)}); re(); return toast("加了連結"); }
    // C2 交件：你把球踢給下一棒（最後一棒踢回發起人）
    case "deliver": { const nx = nextOf(t); return playPass([[MY_ROOM(), roomOf(nx.p)]], t).then(() => doDeliver(t)); }
    case "rv": U.cRev.a[+d.i] = +d.v; return re();
    case "cmt": U.cRev.cmt = U.cRev.cmt === d.v ? "" : d.v; return re();
    // C3 退回修改：你把球踢回做的人
    case "fail": { const R = U.cRev, miss = R.a.map((a, i) => a === 0 && !R.why[i].trim() ? i + 1 : 0).filter(Boolean);
      if (miss.length) return toast(`第 ${miss.join("、")} 條還沒寫要改什麼`, {icon: "info"}); const doer = t.to || t.from;
      return playPass([[MY_ROOM(), roomOf(doer)]], t).then(() => {
        t.revs = [...(t.revs || []), ...R.a.map((a, i) => a === 0 ? {t: R.why[i].trim(), st: "todo", ref: `對應第 ${i + 1} 條：${t.crit[i][1]}`, shots: 0, by: me, when: `Hank・${nowStr()}`} : null).filter(Boolean)];
        Object.assign(t, {st: "進行中", action: null}); delete t.turn; U.cRev = null; save(); toast(`還沒過，已請${P[doer].n}修改 ${R.a.filter(a => a === 0).length} 項（不扣點，改好再驗收）`); show("detail", {id: t.id}); }); }
    // C3 驗收通過：懸賞照分配入帳，每個人頭上冒自己的點數，球變灰（完成）
    case "pass": return busy(el, () => { const R = U.cRev, list = splitOf(t), cmt = ($("#c-cmt") || {}).value || R.cmt, doer = (list[0] || [t.to || t.from])[0];
      // 12-04 第 4 段：做的人把完成的球踢進中央大廳的成果球網（灑彩帶），再入帳
      return playPass([[roomOf(doer), "goal"]], t).then(() => {
        t.crit.forEach(c => c[0] = 1); Object.assign(t, {st: "已完成", action: null, review: {cmt, when: nowStr()}}); delete t.turn;
        C().given.push({id: t.id, title: t.title, from: me, list, cmt, when: nowStr()}); U.cRev = null; save(); show("detail", {id: t.id}); payout(list, t.title, cmt); }); });
    case "way": U.cBack.way = d.v; return re();
    case "add": U.cBack.add = +d.v; return re();
    case "days": U.cBack.days = +d.v; return re();
    case "keep": U.cBack.keep[+d.i] ^= 1; return re();
    // C4：延期、改小＝重新踢給對方；往上送＝球滾進電梯，老闆出來接
    case "backgo": { const who = t.to || "akai"; return playPass(U.cBack.way === "up" ? [[MY_ROOM(), "elevator"]] : [[MY_ROOM(), roomOf(who)]], t).then(() => doBack(t)); }
    case "ref": U.cNew.txt = $("#c-rtxt").value; U.cNew.ref = +d.i; return re();
    case "addrev": return busy(el, () => { const N = U.cNew;
      t.revs = [...(t.revs || []), {t: N.txt.trim(), st: "todo", ref: `對應第 ${N.ref + 1} 條：${t.crit[N.ref][1]}`, shots: N.imgs.length, imgs: N.imgs, by: me, when: `Hank・${nowStr()}`}];
      U.cNew = null; save(); re(); toast("加了一個修改項目"); });
    case "revst": Object.assign(t.revs[+d.i], {st: "done", fixed: `Hank 已修改・${nowStr()}`}); save(); return re();
    case "revre": Object.assign(t.revs[+d.i], {st: "todo"}); delete t.revs[+d.i].fixed; save(); return re();
    case "revok": Object.assign(t.revs[+d.i], {ok: true, fixed: `確認 OK・${nowStr()}`}); save(); re(); return toast("這項確認 OK");
    case "mddemo": return showDiff(t, parseMd(DEMO_MD(t), t), `${t.id}-${t.title}.md（示範）`);
    case "mdapply": return busy(el, () => { const t2 = T(U.cDiff2.id);
      U.cDiff2.diff.forEach(x => { if (x.k === "add") (t2.revs = t2.revs || []).push({t: x.t, st: x.st, ref: x.n ? `對應第 ${x.n} 條：${(t2.crit[x.n - 1] || [0, ""])[1]}` : "AI 匯入", shots: 0, by: me, when: `AI 匯入・${nowStr()}`});
        else { const r = t2.revs.find(r => r.t === x.t); r.st = x.st; if (x.st === "done") r.fixed = `AI 匯入標成已修改・${nowStr()}`; } });
      const n = U.cDiff2.diff.length; U.cDiff2 = null; save(); closeDlg(); re(); toast(`套用了 ${n} 項`); });
    case "peer": { const s = U.cPeer, i = s.indexOf(d.v); i >= 0 ? s.splice(i, 1) : s.push(d.v); return re(); }
    case "copy": { const txt = U.cPeer.map(k => full(k)).join("\n"), ok = () => toast(`複製了 ${U.cPeer.length} 位，貼到互評系統就好`, {icon: "clipboard"});
      try { navigator.clipboard.writeText(txt).then(ok, () => toast("瀏覽器不讓複製，請手動抄：" + U.cPeer.map(k => P[k].n).join("、"), {icon: "info"})); } catch (x) { toast("瀏覽器不讓複製", {icon: "info"}); } return; }
  }
});
document.addEventListener("input", e => { const el = e.target;
  if (el.dataset.cwhy !== undefined && U.cRev) U.cRev.why[+el.dataset.cwhy] = el.value;
  if (el.id === "c-cmt" && U.cRev) U.cRev.cmt = el.value;
  if (el.id === "c-rtxt" && U.cNew) { U.cNew.txt = el.value; const b = $("[data-c=addrev]"); if (b) { const ok = el.value.trim() && U.cNew.ref !== null; b.classList.toggle("dis", !ok); b.dataset.why = el.value.trim() ? "選對應第幾條" : "先寫要改什麼"; } } });
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "c-msg") { e.preventDefault(); $("[data-c=say]").click(); } if (e.key === "Enter" && e.target.id === "c-link") { e.preventDefault(); $("[data-c=addlink]").click(); } });
document.addEventListener("change", e => { const el = e.target;
  if (el.matches("[data-cfile]") && el.files.length) { const id = el.dataset.cfile; U.cLinks = U.cLinks || {};
    [...el.files].forEach(f => (U.cLinks[id] = U.cLinks[id] || []).push({icon: "paperclip", t: f.name, s: `${Math.max(1, Math.round(f.size / 1024))} KB・${nowStr()}`})); toast(`附了 ${el.files.length} 個檔案`); el.value = ""; return re(); }
  if (el.matches("[data-cimg]") && el.files.length) { const fs = [...el.files]; let left = fs.length; U.cNew.txt = ($("#c-rtxt") || {}).value || U.cNew.txt;
    fs.forEach(f => loadShot(f, u => { U.cNew.imgs.push(u); if (!--left) { re(); setTimeout(paintShots, 0); toast("點圖可以畫圈標出要改的地方", {icon: "image"}); } })); el.value = ""; return; }
  if (el.matches("[data-cmd]") && el.files[0]) { const f = el.files[0], r = new FileReader(), t = T(el.dataset.cmd) || curT(); r.onload = () => showDiff(t, parseMd(String(r.result), t), f.name); r.readAsText(f); el.value = ""; } });
// 協作地圖：滑過表格的部門，辦公室只亮它的線
document.addEventListener("mouseover", e => { const r = e.target.closest("[data-mapdept]"); if (V && V.key === "cody" && V.o.kind === "map" && S3() && S3().flowFocus) S3().flowFocus(r ? r.dataset.mapdept : null); });
// 資料對齊網站（主案例 #1201、每件的懸賞點數）：一打開就做；重設示範資料後，下次重畫也會補回來
const _renderPanel = renderPanel; renderPanel = function () { C(); migrate(); return _renderPanel.apply(this, arguments); };
C(); migrate();
})();

/* ======================================================================
   12-08 Cody：發需求送出的動態（接 hank 的 window.NEED_KICK）
   需求單收成一顆球 → 分成每個部門一顆 → 掉回你的部門 → 3D 一顆顆踢過去 → 接到的人冒表情和一句話 → 結尾卡
   ====================================================================== */
(() => {
  const TC = ["#EDE6DA", "#B56400", "#E2582B", "#1B1207"];
  const tierOf = p => (window.TIER_OF ? window.TIER_OF(p) : p >= 71 ? 3 : p >= 36 ? 2 : p >= 16 ? 1 : 0);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const anim = (el, kf, o) => el.animate(kf, Object.assign({fill: "forwards", easing: "cubic-bezier(.2,.8,.2,1)"}, o)).finished.catch(() => {});
  const calm = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SHORT = {"前端開發組": "工程", "UI/UX 組": "設計", "業務組": "行銷", "文案企劃組": "企劃", "行政財務組": "財務", "品牌設計組": "品牌", "動態影像組": "動態", "專案管理組": "專案"};
  const SAY = [["😄", "需求很清楚耶！"], ["👍", "驗收標準寫得好明確"], ["🙌", "收到，這週排進來"], ["✨", "+{p} 點，我接了！"]];
  let snap = null;

  // 按「確認送出」那一刻，先把需求單拍下來（hank 那邊接著就會關掉需求單）
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest('#nf [data-nf="confirm"]'); if (!b) return;
    const nf = document.getElementById("nf"), card = nf && [...nf.children].sort((a, c) => c.offsetWidth * c.offsetHeight - a.offsetWidth * a.offsetHeight)[0];
    snap = card ? {rect: card.getBoundingClientRect(), node: card.cloneNode(true)} : null; }, true);

  const layer = () => { let L = document.getElementById("nfx"); if (!L) { L = document.createElement("div"); L.id = "nfx"; document.body.appendChild(L); } return L; };
  const pinOf = n => [...document.querySelectorAll("#pins .pin")].find(p => { const b = p.querySelector("b"); return b && b.textContent.trim() === n; });
  const ctr = r => ({x: r.left + r.width / 2, y: r.top + r.height / 2});

  // 1. 需求單收成一顆球
  async function collapse(L, tier, n) {
    const W = innerWidth, H = innerHeight, r = snap ? snap.rect : {left: W / 2 - 260, top: H / 2 - 220, width: 520, height: 440}, c = ctr(r), S = 84;
    const card = document.createElement("div"); card.className = "nfx-card"; Object.assign(card.style, {left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px"});
    if (snap) { const inner = snap.node; inner.removeAttribute("id"); inner.classList.add("nfx-in"); inner.style.width = r.width + "px"; card.appendChild(inner); }
    L.appendChild(card); snap = null;
    const inner = card.firstChild;
    if (inner) anim(inner, [{opacity: 1, filter: "blur(0)"}, {opacity: 0, filter: "blur(6px)"}], {duration: 260});
    await anim(card, [{}, {left: c.x - S / 2 + "px", top: c.y - S / 2 + "px", width: S + "px", height: S + "px", borderRadius: S + "px", background: TC[tier]}], {duration: 520, delay: 120, easing: "cubic-bezier(.65,0,.35,1)"});
    card.classList.add("nfx-ball", "t" + tier); card.innerHTML = `<span>${n > 1 ? n + " 顆" : "1 顆"}</span>`;
    await anim(card, [{transform: "scale(1)"}, {transform: "scale(1.18)", boxShadow: "0 0 0 18px rgba(201,230,82,.25)"}, {transform: "scale(1)"}], {duration: 380});
    return {card, c, S};
  }
  // 2. 分成每個部門一顆，3. 掉回你的部門（3D 從那裡踢）
  async function split(L, b, list, from) {
    const R = Math.min(150, 70 + list.length * 18), balls = list.map((d, i) => { const el = document.createElement("div"); el.className = "nfx-ball sm t" + d.tier;
      el.style.background = TC[d.tier]; el.innerHTML = `<b>${esc(d.lab)}</b><i>+${d.pts}</i>`; el.style.left = b.c.x - 28 + "px"; el.style.top = b.c.y - 28 + "px"; L.appendChild(el); return el; });
    b.card.remove();
    await Promise.all(balls.map((el, i) => { const a = -Math.PI / 2 + (i - (list.length - 1) / 2) * (list.length > 1 ? Math.min(.9, 2.6 / (list.length - 1)) : 0);
      return anim(el, [{transform: "translate(0,0) scale(.4)"}, {transform: `translate(${Math.cos(a) * R}px,${Math.sin(a) * R}px) scale(1)`}], {duration: 460, delay: i * 70, easing: "cubic-bezier(.34,1.56,.64,1)"}); }));
    await wait(420);
    const pin = pinOf(from), t = pin ? ctr(pin.getBoundingClientRect()) : {x: innerWidth / 2, y: innerHeight - 80};
    await Promise.all(balls.map((el, i) => { const a = el.getBoundingClientRect(), dx = t.x - (a.left + a.width / 2), dy = t.y - (a.top + a.height / 2), m = getComputedStyle(el).transform;
      return anim(el, [{transform: m, opacity: 1}, {transform: `${m} translate(${dx * .5}px,${dy * .5 - 60}px) scale(.7)`, opacity: 1, offset: .5}, {transform: `${m} translate(${dx}px,${dy}px) scale(.15)`, opacity: 0}], {duration: 620, delay: i * 60, easing: "ease-in"}); }));
    balls.forEach(el => el.remove());
  }
  // 4. 接到的人冒表情和一句話
  function react(n, i, pts, pool) {
    const pin = pinOf(n), shown = pin && getComputedStyle(pin).display !== "none";
    const [em, s] = pool ? ["📥", "公池收到了，大家都能接"] : SAY[i % SAY.length], el = document.createElement("div"); el.className = "nfx-say" + (shown ? "" : " free");
    el.innerHTML = `<span class="em">${em}</span><span>${esc(s.replace("{p}", pts))}</span>`; (shown ? pin : layer()).appendChild(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 400); }, 3600);
  }
  // 5. 結尾卡（也可以當簡報的收尾）
  function ending(L, list, pool) {
    const el = document.createElement("div"); el.className = "nfx-end";
    el.innerHTML = `<div class="nfx-end-c"><div class="nfx-end-h">${pool ? "放進公池了" : "需求送出了"}</div>
      <div class="nfx-end-s">${pool ? "所有部門都看得到這顆球" : `一張需求單・${list.length} 個部門都接到球`}</div>
      <div class="nfx-end-r">${list.map((d, i) => `<span class="nfx-chip"><span class="dot" style="background:${TC[d.tier]}"></span>${esc(d.lab)} ${pool ? "" : SAY[i % SAY.length][0]}</span>`).join("")}</div></div>`;
    L.appendChild(el); el.style.pointerEvents = "auto";
    const close = () => { if (!el.isConnected) return; el.classList.add("out"); setTimeout(() => el.remove(), 350); };
    el.addEventListener("click", close); setTimeout(close, 4500);
  }

  window.NEED_KICK = async ({from, pool, pts, depts = []}) => {
    const L = layer(), list = pool ? [{n: "desk", lab: "公池", pts, tier: tierOf(pts)}] : depts.map(d => ({n: d.n, lab: SHORT[d.n] || d.n, pts: d.pts || 0, id: d.id, tier: tierOf(d.pts || 0)}));
    if (!list.length) return;
    const big = Math.max(...list.map(d => d.tier));
    try {
      if (calm()) snap = null; else { const b = await collapse(L, big, list.length); await split(L, b, list, from); }
      const S3 = window.Scene;
      for (let i = 0; i < list.length; i++) { const d = list[i];
        if (S3 && S3.play) await S3.play([[from, d.n]], i === list.length - 1, d.tier);
        if (!pool) window.dispatchEvent(new CustomEvent("ball-land", {detail: {id: d.id || null, dept: d.n, pts: d.pts, kind: "new"}}));
        react(pool ? "中央大廳" : d.n, i, d.pts, pool); }
      ending(L, list, pool);
    } catch (e) { console.warn("NEED_KICK", e); [...L.querySelectorAll(".nfx-card,.nfx-ball")].forEach(x => x.remove()); }
  };
})();

/* 12-08 Cody：發需求的單子每點一下都整張重畫，.nf-win 的彈出動畫會重播（整張一直放大）。
   同一步裡重畫時關掉那個動畫，只有換步驟（填單→檢查→結果）才播；按鈕自己有按下的回饋 */
(() => { if (typeof nfRender !== "function") return;
  const _nf = nfRender; let last = null;
  nfRender = function () { const was = last, r = _nf.apply(this, arguments), w = document.querySelector("#nf .nf-win");
    last = (typeof NF !== "undefined" && NF) ? NF.step : null;
    if (w && was && was === last) w.style.animation = "none";
    return r; };
  const _close = typeof nfClose === "function" ? nfClose : null;
  if (_close) nfClose = function () { last = null; return _close.apply(this, arguments); };
})();
