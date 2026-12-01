/* ======================================================================
   需球 App：Cody 的畫面（C1–C7）
   - 接在 hank/index.html 後面載入，換掉「Cody 待補」頁（rCody）
   - 讀寫同一份示範資料 S（S.tasks），自己的資料放在 S.cody
   - 用 Hank 的工具：go、back、refresh、toast、busy、ic、av、avs、dbar、nav、stars
   - 樣式只用 guideline 的 token（cody/cody.css）
   C1 room 專案會議室｜C2 deliver 交件｜C3 review 驗收｜C4 backresp 處理退回
   C5 revision 修改項目｜C6 mine 我的成果｜C7 map 協作地圖
   ====================================================================== */
{
/* ---------- 資料 ---------- */
// 設計處主管（示範用，demo 時由 Hank 代按）
P.vivian = {n: "Vivian", dept: "設計處", role: "主管", letter: "V"};
P.boss = {n: "陳總", dept: "事業群", role: "老闆", letter: "陳"};

// 頭像統一用 Jimmy 的 3D 角色（跟網站同一套）：5 位主角＋8 位 A/B 變體
const CHAR = {
  boss: "ceo", leo: "sales", akai: "eng", xiaowen: "pm", vivian: "des",
  hank: "desA", azhe: "pmA", amy: "salesA", an: "salesB", jie: "engA", yu: "engB", xiaoyun: "pmB", mia: "desB"
};
const BASE = new URL(".", document.currentScript ? document.currentScript.src : location.href).href; // cody/ 資料夾的位置，放哪裡都找得到頭像
Object.entries(CHAR).forEach(([k, f]) => { if (P[k]) { P[k].img = BASE + `avatars/${f}.jpg`; delete P[k].letter; } });

// 我（Hank）本季以前驗收通過的紀錄：點數＝難易度，本季合計 27
const HIST = [
  {id: "1168", title: "11 月電子報版頭", by: "xiaoyun", pts: 2, d: "2026-11-27", onTime: 1, first: 1, cmt: "版頭很吸睛，一次到位"},
  {id: "1161", title: "會員中心改版線稿", by: "akai", pts: 4, d: "2026-11-20", onTime: 1, first: 0, cmt: "修改回得很快，研發好接"},
  {id: "1155", title: "雙 11 活動 Banner", by: "amy", pts: 3, d: "2026-11-08", onTime: 1, first: 1, cmt: "三種尺寸都很完整"},
  {id: "1149", title: "招生頁主視覺", by: "xiaowen", pts: 3, d: "2026-11-03", onTime: 0, first: 1, cmt: "晚了一天，但品質很好"},
  {id: "1142", title: "客服流程圖", by: "yu", pts: 2, d: "2026-10-28", onTime: 1, first: 1, cmt: "客服終於看得懂流程了"},
  {id: "1137", title: "數據週報版型", by: "an", pts: 3, d: "2026-10-22", onTime: 1, first: 0, cmt: "圖表配色調過一次就很清楚"},
  {id: "1130", title: "年中客戶簡報", by: "leo", pts: 4, d: "2026-10-15", onTime: 1, first: 1, cmt: "客戶當場說好看"},
  {id: "1124", title: "個資同意頁版面", by: "lin", pts: 2, d: "2026-10-09", onTime: 1, first: 1, cmt: "條文排得很好讀"},
  {id: "1118", title: "設計元件整理", by: "azhe", pts: 4, d: "2026-10-03", onTime: 0, first: 1, cmt: "整理完大家都在用"},
  {id: "1102", title: "9 月電子報版頭", by: "xiaoyun", pts: 2, d: "2026-09-25", onTime: 1, first: 1, cmt: ""},
  {id: "1096", title: "官網圖示", by: "akai", pts: 3, d: "2026-09-12", onTime: 1, first: 1, cmt: ""}
];
// 全公司本季部門之間的協作（給老闆看的協作地圖）：[接的部門, 發的部門, 件數, 點數]
const FLOWS = [
  ["設計處", "行銷處", 9, 24], ["設計處", "人資市集", 5, 14], ["設計處", "業務部", 4, 13], ["設計處", "研發處", 3, 9],
  ["研發處", "設計處", 6, 21], ["研發處", "業務部", 7, 26], ["研發處", "人資市集", 4, 15], ["研發處", "資料處", 3, 10],
  ["行銷處", "業務部", 6, 15], ["行銷處", "人資市集", 4, 9], ["資料處", "業務部", 4, 12], ["資料處", "行銷處", 3, 8],
  ["客服處", "研發處", 3, 6], ["法務處", "人資市集", 2, 5], ["法務處", "行銷處", 2, 4]
];
// 各部門本季：被退回幾次（接需求的部門退回）、準時率
const DEPT_X = {
  "設計處": {back: 2, onTime: 88}, "研發處": {back: 9, onTime: 71}, "行銷處": {back: 1, onTime: 92}, "業務部": {back: 0, onTime: 95},
  "人資市集": {back: 0, onTime: 90}, "資料處": {back: 2, onTime: 85}, "客服處": {back: 1, onTime: 96}, "法務處": {back: 3, onTime: 80}
};
// 示範聊天
const CHAT0 = {
  "1188": [["xiaowen", "文案 Amy 交了，設計稿 12/2 給阿凱可以嗎？", "11/28 14:10"], ["hank", "可以，我先出手機版", "11/28 14:20"], ["akai*", "表單欄位定了先丟給我，我好先建 API", "11/29 09:05"]],
  "1201": [["leo", "客戶明天 10 點看，今天 18:00 前要", "11/28 16:00"], ["hank", "收到，方案比較頁先做", "11/28 16:05"]]
};

function C() { // S 被重設時自動補回來
  if (!S.cody) S.cody = {chat: {}, given: [], escal: []};
  return S.cody;
}
const me = "hank";
const nowStr = () => { const d = new Date(); return `11/30 ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
const plain = s => String(s).replace(/<[^>]+>/g, "");
const E = s => esc(plain(s));
const pick = (role, st, fb) => (S.tasks.find(t => t.role === role && (!st || st.includes(t.st))) || T(fb) || S.tasks[0]);
const myCrit = t => t.crit.map((c, i) => ({c, i, other: c[2] && /這一棒/.test(c[2]) && !/你/.test(c[2])}));

/* ---------- 共用：彈窗、底部按鈕、入帳畫面 ---------- */
function cSheet(html, foot, tall) {
  sheetCtx = {kind: "cody"};
  const sh = $("#sheet");
  sh.className = "sheet" + (tall ? " tall" : "");
  sh.innerHTML = `<div class="sheet-grab"></div><div class="sheet-body">${html}</div>${foot ? `<div class="sheet-foot ${foot.includes("data-one") ? "one" : ""}">${foot}</div>` : ""}`;
  hydrate(sh);
  $("#ov").classList.add("is-open"); sbUpdate();
}
function foot(html, two) {
  let f = $("#cody .c-foot");
  if (!f) { f = document.createElement("div"); f.className = "c-foot"; $("#cody").appendChild(f); }
  f.className = "c-foot" + (two ? " two" : "");
  f.innerHTML = html || "";
  hydrate(f);
}
function navOn(on) {
  let w = $("#cody .navwrap");
  if (!w) { w = document.createElement("div"); w.className = "navwrap"; $("#cody").appendChild(w); }
  w.innerHTML = on ? nav("mine").replace('data-cody="mine"', 'data-cody="mine" aria-current="page"').replace('class="nav-item" data-cody', 'class="nav-item is-on" data-cody') : "";
}
function payout(person, pts, title, cmt) {
  const el = document.createElement("div");
  el.className = "c-pay";
  el.innerHTML = `<div>${av(person, "av-lg").replace('class="av', 'style="width:72px;height:72px;font-size:28px" class="av')}
    <div class="num">+${pts}</div><div class="t">點數入帳 ${E(short(person))}</div>
    <div class="s">「${E(title)}」驗收通過</div>${stars(pts)}${cmt ? `<div class="s" style="margin-top:14px">你的評語：${E(cmt)}</div>` : ""}</div>`;
  $("#phone").appendChild(el);
  const off = () => el.remove();
  el.addEventListener("click", off);
  setTimeout(off, 2600);
}
const hdr = (t, title) => `<div class="card"><div class="tc-meta">${metaOf(t)}</div><div class="t-title-3" style="margin-top:2px">${E(t.title)}</div>
  <div class="tags" style="margin-top:12px">${statusTag(t)}</div>
  <div class="info"><span>${ic("clock")}${E(t.due.label || mdw(t.due.d) + " 交件")}</span><span>${ic("star")}${t.diff ? `難易度 ${t.diff}・+${t.diff} 點` : "難易度待定"}</span></div></div>`;

/* ---------- C1 專案會議室 ---------- */
function room(t) {
  const X = C();
  if (!X.chat[t.id]) X.chat[t.id] = (CHAT0[t.id] || [[t.from, `謝謝接下「${t.title}」，有問題在這裡問我`, t.sent]]).map(([p, x, w]) => ({p, x, w}));
  const people = [...new Set([t.from, ...(t.partPeople || []), ...(t.handoff || []).map(h => h.p).filter(Boolean), me].map(k => k.replace("*", "")))];
  const subs = t.handoff ? t.handoff.filter(h => h.p && h.what && !/發需求|驗收/.test(h.what)) : [{who: `設計處・${short(me)}`, what: t.title}];
  const m = t.meet;
  const started = t.st !== "待開工";
  const html = `${dbar("專案會議室")}<div class="dcards">
    ${hdr(t)}
    <div class="card"><div class="dc-h"><h3>成員 ${people.length + 1}</h3></div>
      ${people.map(k => `<div class="c-mem">${av(k, "av-md")}<span class="m"><b>${E(P[k].n)}${k === me ? "（你）" : ""}</b><small>${E(P[k].dept)}・${E(P[k].role)}${k === t.from ? "・發起人" : ""}</small></span></div>`).join("")}
      <div class="c-mem">${av("vivian", "av-md")}<span class="m"><b>Vivian</b><small>設計處・主管・定難易度和派工</small></span></div></div>
    <div class="card"><div class="dc-h"><h3>主任務單</h3><span class="tag tag-neutral">${E(P[t.from].n)}已定稿</span></div>
      <div class="lbl">要什麼</div><p class="ptext">${E(t.what)}</p>
      <div class="lbl">做到哪</div>${t.crit.map(([d, x]) => `<div class="chk">${d ? CHK_ON : CHK_OFF}<span>${E(x)}</span></div>`).join("")}
      <div class="lbl">各部門的子任務</div>${subs.map(s => `<div class="c-sub-task">${ic("users", "i-sm")}<b>${E(s.who)}</b><span class="t-caption text-2">${E(s.what)}</span></div>`).join("")}</div>
    <div class="card"><div class="dc-h"><h3>開工會議</h3>${m ? '<span class="tag tag-neutral">已開過</span>' : ""}</div>
      ${m ? `<div class="ai-box"><span class="ai-ic">${ic("zap")}</span><span><b>AI 會議記錄・${E(m.when)}・${m.min} 分鐘</b><br>${m.notes.map(x => "・" + E(x)).join("<br>")}</span></div>`
        : `<p class="c-sub">用公司原本的視訊工具開。開始前會告知大家要錄音，結束後 AI 整理會議記錄和子任務草稿。</p>
           <button class="btn btn-soft btn-block" style="margin-top:12px" data-c="meet" data-id="${t.id}">${ic("message-square")}開會</button>`}</div>
    <div class="card" id="c-diff"><div class="dc-h"><h3>難易度和派工</h3>${t.diff ? `<span class="tag tag-accent">+${t.diff} 點</span>` : ""}</div>
      ${started && t.diff ? `<p class="c-sub">Vivian（設計處主管）定了難易度 ${stars(t.diff)}，派給你。驗收通過入帳 ${t.diff} 點。</p>`
        : `<p class="c-sub">開完會由設計處主管定：點數＝難易度，驗收通過才入帳。${t.est ? `發起人預估 ${t.est}。` : ""}</p>
           <div class="c-stars" role="radiogroup" aria-label="難易度">${[1, 2, 3, 4, 5].map(n => `<button class="pressable ${n <= (U.cDiff || t.est || 0) ? "on" : ""}" data-c="star" data-n="${n}" aria-label="難易度 ${n}"><svg viewBox="0 0 24 24">${STAR}</svg></button>`).join("")}</div>
           <div class="c-stars-note">${["", "半天內", "1–2 天", "3–5 天", "1–2 週", "跨部門大案"][U.cDiff || t.est || 0] || "還沒選"}・示範時由你代主管按</div>`}</div>
    <div class="card"><div class="dc-h"><h3>聊天</h3></div><div class="c-chat">${X.chat[t.id].map(c => c.p === "sys"
        ? `<div class="c-msg sys"><span class="bub">${E(c.x)}</span></div>`
        : `<div class="c-msg ${c.p === me ? "me" : ""}">${av(c.p, "av-xs")}<span class="bub"><small>${E(P[c.p.replace("*", "")].n)}・${E(c.w)}</small>${E(c.x)}</span></div>`).join("")}</div>
      <div class="c-send"><label class="field"><input id="c-msg" placeholder="說點什麼…" aria-label="訊息" enterkeyhint="send"></label><button class="btn btn-primary" data-c="say" data-id="${t.id}" aria-label="送出">${ic("send")}</button></div></div>
  </div><div class="pad-foot"></div>`;
  const f = started
    ? `<button class="btn btn-primary btn-block" data-c="go" data-k="deliver" data-id="${t.id}">去交件${ic("send")}</button>`
    : `<button class="btn btn-primary btn-block ${m && U.cDiff ? "" : "is-disabled"}" data-why="${m ? "先選難易度" : "先開開工會議，再定難易度"}" data-c="start" data-id="${t.id}">定案，開工</button>`;
  return [html, f];
}

/* ---------- C2 交件 ---------- */
function nextOf(t) {
  if (t.handoff) {
    const i = t.handoff.findIndex(h => h.st === "now");
    const n = t.handoff[i + 1];
    if (n && n.p && !/驗收/.test(n.what)) return {p: n.p.replace("*", ""), label: `下一棒：${n.who.split("・")[0]} ${P[n.p.replace("*", "")].n}`, i};
  }
  return {p: t.from, label: `${P[t.from].n}驗收`, last: true};
}
function deliver(t) {
  const items = myCrit(t), mine = items.filter(x => !x.other), done = mine.filter(x => x.c[0]).length;
  const todoRev = (t.revs || []).filter(r => r.st === "todo").length;
  const nx = nextOf(t);
  U.cLinks = U.cLinks || {};
  const extra = U.cLinks[t.id] || [];
  const html = `${dbar("交件")}<div class="dcards">
    ${hdr(t)}
    <div class="card"><div class="dc-h"><h3>做到哪</h3><span class="t-caption text-2">點一下打勾</span></div>
      ${items.map(({c, i, other}) => `<button class="c-chk ${other ? "is-locked" : ""}" ${other ? `data-why="${E(c[2])}，不是你這一棒"` : `data-c="crit" data-id="${t.id}" data-i="${i}"`}>${c[0] ? CHK_ON : CHK_OFF}<span>${E(c[1])}${c[2] ? `<small>${E(c[2])}</small>` : ""}</span></button>`).join("")}
      <div class="c-prog"><i style="width:${mine.length ? done / mine.length * 100 : 0}%"></i></div>
      <div class="c-prog-row"><span>你這一棒 ${done}/${mine.length}</span><span>${done === mine.length ? "可以交件了" : `還差 ${mine.length - done} 條`}</span></div></div>
    ${todoRev ? `<div class="card cd-row"><span class="dot-attn" style="color:var(--color-status-attention)">${ic("info")}</span><span class="grow t-callout">還有 ${todoRev} 個修改項目沒處理</span><button class="btn btn-sm btn-soft" data-c="go" data-k="revision" data-id="${t.id}">去看</button></div>` : ""}
    <div class="card"><div class="dc-h"><h3>交件連結和檔案</h3></div>
      ${[...(t.links || []), ...extra].map(l => `<div class="lnk">${ic(l.icon)}<span class="m"><b>${E(l.t)}</b><small>${E(l.s)}</small></span></div>`).join("") || '<p class="muted-line">還沒有附東西</p>'}
      <div class="c-send"><label class="field"><input id="c-link" placeholder="貼上 Figma 或文件連結" aria-label="交件連結" inputmode="url"></label><button class="btn btn-soft" data-c="addlink" data-id="${t.id}" aria-label="加連結">${ic("plus")}</button></div>
      <label class="btn btn-soft btn-block" style="margin-top:10px">${ic("paperclip")}附檔案<input type="file" data-cfile="${t.id}" hidden multiple></label></div>
    <div class="card"><div class="dc-h"><h3>交給誰</h3></div>
      <div class="c-mem">${av(nx.p, "av-md")}<span class="m"><b>${E(nx.label)}</b><small>${nx.last ? "最後一棒：發起人會收到「待你驗收」" : "對方會收到「上一棒交件了」"}</small></span></div></div>
  </div><div class="pad-foot"></div>`;
  const ok = done === mine.length && mine.length;
  const f = `<button class="btn btn-primary btn-block ${ok ? "" : "is-disabled"}" data-why="還有 ${mine.length - done} 條沒打勾" data-c="deliver" data-id="${t.id}"><span>${nx.last ? "交件，請" + E(P[t.from].n) + "驗收" : "交件給" + E(nx.label.replace("下一棒：", ""))}</span>${ic("send")}</button>`;
  return [html, f];
}
function doDeliver(t) {
  const nx = nextOf(t), when = nowStr();
  const extra = (U.cLinks || {})[t.id] || [];
  t.links = [...(t.links || []), ...extra]; if (U.cLinks) delete U.cLinks[t.id];
  if (!t.links.length) t.links = [{icon: "link", t: "交件連結", s: "Hank・" + when}];
  if (t.handoff) {
    const i = t.handoff.findIndex(h => h.st === "now");
    if (i >= 0) Object.assign(t.handoff[i], {st: "done", what: "已交件", when});
    if (t.handoff[i + 1]) t.handoff[i + 1].st = "now";
    t.handoffLine = t.handoff.filter(h => h.p).map(h => `${h.st === "now" ? "<b>" : ""}${h.who.split("・")[0]} ${h.st === "done" ? "✓" : h.st === "now" ? "●" : "○"}${h.st === "now" ? "</b>" : ""}`).join(" ─ ");
  } else {
    t.handoff = [{st: "done", p: t.from, who: tlName(t.from), what: "發需求", when: t.sent},
      {st: "done", p: me, who: "設計處・Hank（你）", what: "已交件", when}, {st: "now", p: t.from, who: tlName(t.from), what: "驗收中", when: ""}];
  }
  Object.assign(t, {st: "已交件", action: "progress"}); delete t.footBtn; delete t.turn;
  C().chat[t.id] = [...(C().chat[t.id] || []), {p: "sys", x: `Hank 交件給 ${nx.last ? P[t.from].n + "驗收" : P[nx.p].n}・${when}`}];
  save();
  toast(nx.last ? `已交件，${P[t.from].n}收到「待你驗收」` : `已交件，${P[nx.p].n}收到「上一棒交件了」`);
  go("detail", {id: t.id, at: "handoff", flow: "detail"});
}

/* ---------- C3 驗收 ---------- */
function review(t) {
  const R = U.cRev && U.cRev.id === t.id ? U.cRev : (U.cRev = {id: t.id, a: t.crit.map(() => null), why: t.crit.map(() => ""), cmt: ""});
  const all = R.a.every(x => x === 1), anyNo = R.a.includes(0), undecided = R.a.filter(x => x === null).length;
  const doer = t.to || t.from;
  const html = `${dbar("驗收")}<div class="dcards">
    ${hdr(t)}
    <div class="card"><div class="dc-h"><h3>交來的東西</h3></div>
      ${(t.links || []).map(l => `<div class="lnk">${ic(l.icon)}<span class="m"><b>${E(l.t)}</b><small>${E(l.s)}</small></span></div>`).join("") || '<p class="muted-line">對方沒附連結</p>'}</div>
    <div class="card"><div class="dc-h"><h3>照做到哪一條一條確認</h3></div>
      ${t.crit.map(([, x], i) => `<div class="c-rv"><div class="q"><b>${i + 1}</b><span>${E(x)}</span></div>
        <div class="ab"><button class="pressable ${R.a[i] === 1 ? "is-yes" : ""}" data-c="rv" data-i="${i}" data-v="1">${ic("check")}達到了</button><button class="pressable ${R.a[i] === 0 ? "is-no" : ""}" data-c="rv" data-i="${i}" data-v="0">${ic("x")}沒達到</button></div>
        ${R.a[i] === 0 ? `<label class="field"><textarea rows="2" data-cwhy="${i}" placeholder="要改什麼？會變成修改項目" aria-label="第 ${i + 1} 條要改什麼">${esc(R.why[i])}</textarea></label>` : ""}</div>`).join("")}</div>
    ${all ? `<div class="card"><div class="dc-h"><h3>留一句評語</h3><span class="t-caption text-3">${E(P[doer].n)}在我的成果看得到</span></div>
      <div class="c-chips">${["準時又仔細", "溝通很順", "一次到位", "超出預期"].map(x => `<button class="chip pressable ${R.cmt === x ? "is-selected" : ""}" data-c="cmt" data-v="${x}">${ic("check")}${x}</button>`).join("")}</div>
      <label class="field" style="margin-top:12px"><textarea rows="2" id="c-cmt" placeholder="或自己寫一句" aria-label="評語">${esc(R.cmt)}</textarea></label>
      <p class="fine">驗收通過，${E(P[doer].n)}拿到 ${t.diff || 1} 點（點數＝難易度）。</p></div>` : ""}
  </div><div class="pad-foot"></div>`;
  let f;
  if (all) f = `<button class="btn btn-primary btn-block" data-c="pass" data-id="${t.id}"><span>驗收通過，+${t.diff || 1} 點給${E(P[doer].n)}</span></button>`;
  else if (anyNo) f = `<button class="btn btn-primary btn-block ${undecided ? "is-disabled" : ""}" data-why="還有 ${undecided} 條沒確認" data-c="fail" data-id="${t.id}"><span>退回修改（${R.a.filter(x => x === 0).length} 項）</span></button>`;
  else f = `<button class="btn btn-primary btn-block is-disabled" data-why="還有 ${undecided} 條沒確認">還有 ${undecided} 條沒確認</button>`;
  return [html, f];
}

/* ---------- C4 處理退回 ---------- */
function backresp(t) {
  const B = U.cBack && U.cBack.id === t.id ? U.cBack : (U.cBack = {id: t.id, way: null, days: 7, keep: t.crit.map(() => 1), up: 0});
  const reason = t.backReason || "時間不夠", isTime = reason === "時間不夠";
  const who = t.to || "akai";
  const R = REASONS.find(r => r[1] === reason) || REASONS[0];
  const newDue = addD(t.due.d, B.days);
  const ways = isTime
    ? [["delay", "calendar", "延期", "給對方更多時間，同一個人繼續做"], ["shrink", "edit-2", "把需求改小", "拿掉幾條，先做最重要的"], ["up", "arrow-right-circle", "往上送", "時間真的排不出來，請主管調人"]]
    : [["up", "arrow-right-circle", "往上送", R[2]], ["shrink", "edit-2", "把需求改小", "改成現有資源做得到的範圍"]];
  const html = `${dbar("處理退回")}<div class="dcards">
    ${hdr(t)}
    <div class="card"><div class="dc-h"><h3>退回原因</h3><span class="tag tag-danger">${E(reason)}</span></div>
      <div class="c-mem">${av(who, "av-md")}<span class="m"><b>${E(full(who))}</b><small>${E(t.backNote || "這週已經排滿，12/8 之後可以開始")}</small></span></div></div>
    <div class="card"><div class="dc-h"><h3>你要怎麼處理</h3></div>
      <div class="optlist">${ways.map(([k, i, a, b]) => `<button class="option ${B.way === k ? "is-selected" : ""}" data-c="way" data-v="${k}" aria-pressed="${B.way === k}"><span class="option-icon">${ic(i)}</span><span class="option-text"><b>${a}</b><small>${E(b)}</small></span><span class="radio">${ic("check")}</span></button>`).join("")}</div>
      ${B.way === "delay" ? `<div class="c-h4">延多久</div><div class="c-chips">${[[3, "3 天"], [7, "1 週"], [14, "2 週"]].map(([n, l]) => `<button class="chip pressable ${B.days === n ? "is-selected" : ""}" data-c="days" data-v="${n}">${ic("check")}${l}</button>`).join("")}</div>
        <p class="fine">新期限 ${mdw(newDue)}，會重新送給${E(P[who].n)}確認。</p>` : ""}
      ${B.way === "shrink" ? `<div class="c-h4">留下哪幾條（至少一條）</div>${t.crit.map(([, x], i) => `<button class="c-chk" data-c="keep" data-i="${i}">${B.keep[i] ? CHK_ON : CHK_OFF}<span>${E(x)}</span></button>`).join("")}
        <p class="fine">拿掉的 ${B.keep.filter(k => !k).length} 條會另外開一張新需求，之後再發。</p>` : ""}
      ${B.way === "up" ? `<div class="whohears">${ic("user")}<span>${isTime ? "設計處主管 Vivian 會收到，先在部門內調人；調不到再送事業群老闆" : E(R[3](t))}</span></div>` : ""}</div>
  </div><div class="pad-foot"></div>`;
  const okShrink = B.keep.some(Boolean) && B.keep.some(k => !k);
  const why = !B.way ? "先選一種處理方式" : B.way === "shrink" && !okShrink ? "至少拿掉一條、留下一條" : "";
  const label = {delay: `延到 ${md(newDue)}，重新送出`, shrink: "改小，重新送出", up: "往上送"}[B.way] || "送出";
  return [html, `<button class="btn btn-primary btn-block ${why ? "is-disabled" : ""}" data-why="${why}" data-c="backgo" data-id="${t.id}"><span>${label}</span></button>`];
}
function doBack(t) {
  const B = U.cBack, who = t.to || "akai";
  if (B.way === "delay") {
    const d = addD(t.due.d, B.days);
    Object.assign(t.due, {d, label: `${md(d)} 交件`});
    Object.assign(t, {st: "等人接", action: null}); delete t.turn;
    toast(`已延到 ${md(d)}，重新送給${P[who].n}`);
  } else if (B.way === "shrink") {
    const cut = t.crit.filter((_, i) => !B.keep[i]).length;
    t.crit = t.crit.filter((_, i) => B.keep[i]);
    Object.assign(t, {st: "等人接", action: null}); delete t.turn;
    toast(`拿掉 ${cut} 條，重新送給${P[who].n}`);
  } else {
    Object.assign(t, {st: "已往上送", action: null}); delete t.turn;
    C().escal.push({id: t.id, reason: t.backReason, to: t.backReason === "時間不夠" || t.backReason === "人力不夠" ? "設計處主管" : "事業群老闆", when: nowStr()});
    toast(`已往上送，${t.backReason === "時間不夠" || t.backReason === "人力不夠" ? "設計處主管" : "事業群老闆"}會處理`);
  }
  U.cBack = null; save();
  go("detail", {id: t.id, flow: "detail"});
}

/* ---------- C5 修改項目 ---------- */
function revision(t) {
  const N = U.cNew && U.cNew.id === t.id ? U.cNew : (U.cNew = {id: t.id, txt: "", ref: null, imgs: []});
  const revs = t.revs || [];
  const html = `${dbar("修改項目")}<div class="dcards">
    <div class="card"><div class="tc-meta">${metaOf(t)}</div><div class="t-title-3" style="margin-top:2px">${E(t.title)}</div></div>
    <div class="card"><div class="dc-h"><h3>目前 ${revs.length} 項</h3><span class="t-caption text-2">待修改 ${revs.filter(r => r.st === "todo").length}</span></div>
      ${revs.length ? revs.map((r, i) => `<div class="rev"><div class="rt"><b>${i + 1}. ${E(r.t)}</b><span class="st" style="${r.st === "todo" ? "color:var(--color-status-attention)" : ""}">${r.st === "todo" ? "待修改" : r.ok ? ic("check-circle") + "確認 OK" : ic("check") + "已修改"}</span></div>
        <div class="ref">${E(r.ref)}</div>${r.imgs && r.imgs.length ? `<div class="c-thumbs">${r.imgs.map(u => `<img src="${u}" alt="截圖">`).join("")}</div>` : ""}
        <div class="by">${av(r.by, "av-xs")}${E(r.when)}</div>${r.fixed ? `<div class="by" style="margin-top:4px;color:var(--color-text-primary)">${E(r.fixed)}</div>` : ""}
        ${r.ok ? "" : `<div class="c-rev-acts">${r.st === "todo" ? `<button class="btn btn-sm btn-soft" data-c="revst" data-i="${i}" data-id="${t.id}">標成已修改</button>` : `<button class="btn btn-sm btn-primary" data-c="revok" data-i="${i}" data-id="${t.id}">確認 OK</button><button class="btn btn-sm btn-soft" data-c="revre" data-i="${i}" data-id="${t.id}">還要改</button>`}</div>`}</div>`).join("") : '<p class="muted-line">目前沒有修改項目</p>'}</div>
    <div class="card" id="c-new"><div class="dc-h"><h3>新增一項</h3></div>
      <label class="field"><textarea rows="2" id="c-rtxt" placeholder="要改什麼？例如：手機版按鈕太小" aria-label="要改什麼">${esc(N.txt)}</textarea></label>
      <div class="c-h4">對應第幾條驗收標準</div>
      <div class="c-chips">${t.crit.map(([, x], i) => `<button class="chip pressable ${N.ref === i ? "is-selected" : ""}" data-c="ref" data-i="${i}" title="${E(x)}">${ic("check")}第 ${i + 1} 條</button>`).join("")}</div>
      ${N.ref !== null ? `<p class="fine">${E(t.crit[N.ref][1])}</p>` : ""}
      <div class="c-h4">截圖（點圖可以畫圈）</div>
      ${N.imgs.map((u, k) => `<div class="c-shotbox"><canvas data-cdraw="${k}" aria-label="截圖 ${k + 1}，點一下畫圈"></canvas></div>`).join("")}
      <label class="btn btn-soft btn-block" style="margin-top:10px">${ic("image")}加截圖<input type="file" accept="image/*" data-cimg hidden multiple></label></div>
    <div class="card"><div class="dc-h"><h3>匯入 .md</h3><span class="tag tag-neutral">AI 回來的修改清單</span></div>
      <p class="c-sub">選 AI 改好的 .md，先顯示差在哪，確認才套用。</p>
      <div class="md-acts"><label class="btn btn-soft">${ic("upload")}選 .md 檔<input type="file" accept=".md,.markdown,.txt,text/markdown,text/plain" data-cmd hidden></label><button class="btn btn-soft" data-c="mddemo" data-id="${t.id}">${ic("file-text")}用示範檔</button></div></div>
  </div><div class="pad-foot"></div>`;
  const ok = N.txt.trim() && N.ref !== null;
  return [html, `<button class="btn btn-primary btn-block ${ok ? "" : "is-disabled"}" data-why="${N.txt.trim() ? "選對應第幾條" : "先寫要改什麼"}" data-c="addrev" data-id="${t.id}"><span>新增修改項目</span></button>`];
}
// 截圖：縮到 360 寬存成 JPEG，點一下畫紅圈
function loadShot(file, cb) {
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => { const w = 360, h = Math.round(img.height * w / img.width), cv = document.createElement("canvas"); cv.width = w; cv.height = h; cv.getContext("2d").drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url); cb(cv.toDataURL("image/jpeg", .72)); };
  img.src = url;
}
function paintShots() {
  $$("#cody canvas[data-cdraw]").forEach(cv => {
    const k = +cv.dataset.cdraw, src = U.cNew.imgs[k], img = new Image();
    img.onload = () => { cv.width = img.width; cv.height = img.height; cv.getContext("2d").drawImage(img, 0, 0); };
    img.src = src;
    cv.onclick = e => {
      const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * cv.width / r.width, y = (e.clientY - r.top) * cv.height / r.height, g = cv.getContext("2d");
      g.lineWidth = 4; g.strokeStyle = getComputedStyle(document.body).getPropertyValue("--color-status-danger").trim() || "#E5484D";
      g.beginPath(); g.ellipse(x, y, 46, 30, 0, 0, Math.PI * 2); g.stroke();
      U.cNew.imgs[k] = cv.toDataURL("image/jpeg", .72);
    };
  });
}
// 解析 .md：抓「## 修改項目」底下的「1. 文字（對應第 N 條；狀態；…）」，跟 Hank 的匯出格式一樣
function parseMd(text, t) {
  const sec = text.split(/^##\s*修改項目\s*$/m)[1] || text;
  const lines = sec.split(/\r?\n/).filter(l => /^\s*\d+[.、]\s*/.test(l));
  const out = [];
  lines.forEach(l => {
    const m = l.replace(/^\s*\d+[.、]\s*/, "").match(/^(.*?)(?:（(.*)）)?\s*$/);
    const body = m[1].trim(), meta = m[2] || "";
    const n = (meta.match(/第\s*(\d+)\s*條/) || [])[1];
    const st = /已修改|完成|done/i.test(meta) ? "done" : "todo";
    const old = (t.revs || []).find(r => r.t === body);
    if (!old) out.push({k: "add", t: body, n: n ? +n : null, st});
    else if (old.st !== st) out.push({k: "chg", t: body, from: old.st, st});
  });
  return out;
}
function showDiff(t, diff, name) {
  U.cDiff2 = {id: t.id, diff};
  const lab = s => s === "todo" ? "待修改" : "已修改";
  cSheet(`<div class="sh-row"><h2 class="sheet-title">差在哪</h2><span class="acts"><button class="pressable" data-act="close" aria-label="關閉">${ic("x")}</button></span></div>
    <p class="sh-desc">${E(name)}・新增 ${diff.filter(d => d.k === "add").length} 項、狀態改了 ${diff.filter(d => d.k === "chg").length} 項</p>
    <div class="card" style="padding:4px 0 0">${diff.length ? diff.map(d => `<div class="c-diff"><span class="k ${d.k}">${d.k === "add" ? "新增" : "改狀態"}</span><span>${E(d.t)}<small>${d.k === "add" ? (d.n ? `對應第 ${d.n} 條・` : "") + lab(d.st) : `${lab(d.from)} → ${lab(d.st)}`}</small></span></div>`).join("") : '<p class="muted-line">跟現在一樣，沒有要套用的</p>'}</div>`,
    `<button class="btn btn-soft" data-act="close">取消</button><button class="btn btn-primary ${diff.length ? "" : "is-disabled"}" data-why="沒有要套用的" data-c="mdapply"><span>套用</span></button>`);
}
const DEMO_MD = t => [`# #${t.id} ${t.title}`, "", "## 修改項目",
  ...(t.revs || []).map((r, i) => `${i + 1}. ${r.t}（${r.ref.split("：")[0]}；已修改）`),
  `${(t.revs || []).length + 1}. 送出按鈕改成全寬（對應第 2 條；待修改）`,
  `${(t.revs || []).length + 2}. 錯誤訊息改到欄位下方（對應第 1 條；待修改）`].join("\n");

/* ---------- C6 我的成果 ---------- */
function mine() {
  const X = C();
  const q = HIST.filter(h => h.d >= "2026-10-01"), pts = q.reduce((a, h) => a + h.pts, 0);
  const onTime = Math.round(q.filter(h => h.onTime).length / q.length * 100), first = Math.round(q.filter(h => h.first).length / q.length * 100);
  const months = [["9 月", "2026-09"], ["10 月", "2026-10"], ["11 月", "2026-11"], ["12 月", "2026-12"]].map(([l, k]) => ({l, n: HIST.filter(h => h.d.startsWith(k)).length, on: k >= "2026-10"}));
  const mx = Math.max(...months.map(m => m.n), 1);
  const byDept = {}; q.forEach(h => { const d = P[h.by].dept; byDept[d] = byDept[d] || {n: 0, pts: 0}; byDept[d].n++; byDept[d].pts += h.pts; });
  const depts = Object.entries(byDept).sort((a, b) => b[1].pts - a[1].pts), dmx = Math.max(...depts.map(d => d[1].pts));
  const ppl = [...new Set(q.map(h => h.by))];
  const sel = U.cPeer || (U.cPeer = []);
  const cmts = q.filter(h => h.cmt);
  const html = `<div class="header-dark dhead" style="padding-bottom:16px"><div class="dhead-row"><h1>我的成果</h1></div><p class="sub">2026 Q4・驗收通過才入帳，點數＝難易度</p></div>
    <div class="dcards">
    <div class="c-hero"><div class="lb">本季點數</div><div class="big">${pts}<small>點</small></div>
      <div class="c-kpis"><div><b>${q.length}</b><span>完成件數</span></div><div><b>${onTime}%</b><span>準時</span></div><div><b>${first}%</b><span>一次通過</span></div></div></div>
    <div class="card"><div class="dc-h"><h3>每月完成</h3><span class="t-caption text-2">件數</span></div>
      <div class="c-bars">${months.map(m => `<div class="col"><b>${m.n}</b><div class="bar ${m.on ? "on" : ""}" style="height:${m.n / mx * 80}%"></div><span>${m.l}</span></div>`).join("")}</div>
      <p class="fine">深色是本季。12 月還在進行中。</p></div>
    <div class="card"><div class="dc-h"><h3>幫過的單位</h3><span class="t-caption text-2">點數</span></div>
      ${depts.map(([d, v]) => `<div class="c-hbar"><span>${E(d)}</span><span class="tr"><i style="width:${v.pts / dmx * 100}%"></i></span><span class="v">${v.pts}</span></div>`).join("")}
      <p class="fine">需求最多從${E(depts[0][0])}來（${depts[0][1].n} 件）。</p></div>
    <div class="card"><div class="dc-h"><h3>評語 ${cmts.length}</h3></div>
      ${cmts.map(h => `<div class="c-cmt"><div class="w">${av(h.by, "av-xs")}${E(short(h.by))}・${md(h.d)}・${E(h.title)}</div><p>「${E(h.cmt)}」</p></div>`).join("")}</div>
    <div class="card"><div class="dc-h"><h3>半年互評準備</h3><span class="t-caption text-2">已選 ${sel.length}</span></div>
      <p class="c-sub">選 3 位以上合作過的人，複製名單貼到公司的互評系統。</p>
      ${ppl.map(k => `<button class="c-chk" data-c="peer" data-v="${k}">${sel.includes(k) ? CHK_ON : CHK_OFF}${av(k, "av-xs")}<span>${E(full(k))}<small>合作 ${q.filter(h => h.by === k).length} 件</small></span></button>`).join("")}
      <button class="btn btn-primary btn-block ${sel.length >= 3 ? "" : "is-disabled"}" style="margin-top:12px" data-why="再選 ${3 - sel.length} 位" data-c="copy">${ic("clipboard")}複製名單</button></div>
    ${X.given.length ? `<div class="card"><div class="dc-h"><h3>你給出的點數</h3></div>${X.given.map(g => `<div class="c-cmt"><div class="w">${av(g.to, "av-xs")}${E(short(g.to))}・${E(g.when)}</div><p>+${g.pts} 點・${E(g.title)}${g.cmt ? `・「${E(g.cmt)}」` : ""}</p></div>`).join("")}</div>` : ""}
    </div><div class="pad-nav"></div>`;
  return [html, ""];
}

/* ---------- C7 協作地圖 ---------- */
function map() {
  const X = C();
  const flows = FLOWS.map(f => [...f]);
  X.given.forEach(g => { const a = P[g.to].dept, b = P[me].dept; const f = flows.find(x => x[0] === a && x[1] === b); if (f) { f[2]++; f[3] += g.pts; } else flows.push([a, b, 1, g.pts]); });
  const D = Object.keys(DEPT_X);
  const st = Object.fromEntries(D.map(d => [d, {took: 0, sent: 0, pts: 0}]));
  flows.forEach(([a, b, n, p]) => { st[a].took += n; st[a].pts += p; st[b].sent += n; });
  const W = 340, cx = 170, cy = 165, R = 120;
  const pos = Object.fromEntries(D.map((d, i) => { const a = -Math.PI / 2 + i / D.length * Math.PI * 2; return [d, [cx + R * Math.cos(a), cy + R * Math.sin(a)]]; }));
  const mx = Math.max(...flows.map(f => f[3]));
  const rank = [...D].sort((a, b) => st[b].pts - st[a].pts);
  const backRate = d => st[d].took ? Math.round(DEPT_X[d].back / (st[d].took + DEPT_X[d].back) * 100) : 0;
  const busiest = rank[0], hot = [...D].sort((a, b) => backRate(b) - backRate(a))[0];
  const stuck = S.tasks.filter(t => ["被退回", "已往上送"].includes(t.st));
  const edges = flows.filter(([a, b]) => a !== b).map(([a, b, , p]) => { // 同部門互助不畫線，只算進表格
    const [x1, y1] = pos[a], [x2, y2] = pos[b], mxp = (x1 + x2) / 2 + (y2 - y1) * .15, myp = (y1 + y2) / 2 - (x2 - x1) * .15;
    const ux = x2 - mxp, uy = y2 - myp, L = Math.hypot(ux, uy), ex = x2 - ux / L * 26, ey = y2 - uy / L * 26;
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mxp.toFixed(1)} ${myp.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="var(--color-base-green)" stroke-opacity=".5" stroke-width="${(1.2 + p / mx * 6).toFixed(1)}" marker-end="url(#c-ah)"/>`;
  }).join("");
  const nodes = D.map(d => { const [x, y] = pos[d], r = 16 + st[d].pts / st[busiest].pts * 8;
    return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${d === busiest ? "var(--color-base-lime)" : "var(--color-surface-card)"}" stroke="var(--color-base-ink)" stroke-width="1.5"/>
      <text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--color-base-ink)">${st[d].pts}</text>
      <text x="${x.toFixed(1)}" y="${(y + r + 14).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--color-text-primary)">${E(d)}</text></g>`; }).join("");
  const html = `<div class="header-dark dhead" style="padding-bottom:16px"><div class="dhead-row"><h1>協作地圖</h1></div><p class="sub">老闆、董事長看的：本季部門之間誰幫誰</p></div>
    <div class="dcards">
    <div class="card"><div class="dc-h"><h3>需要注意</h3></div>
      <div class="c-ins">${ic("info")}<span>${E(busiest)}接最多（${st[busiest].took} 件、${st[busiest].pts} 點），是全公司最常被找的部門。</span></div>
      <div class="c-ins">${ic("info")}<span>${E(hot)}退回率 ${backRate(hot)}%，多半是人力或設備不夠，可能要補人。</span></div>
      <div class="c-ins">${ic("info")}<span>現在卡住 ${stuck.length} 件${stuck.length ? "：" + stuck.map(t => `#${t.id} ${E(t.title)}（${E(t.st === "已往上送" ? "往上送" : t.backReason)}）`).join("、") : ""}。</span></div></div>
    <div class="card"><div class="dc-h"><h3>誰幫誰</h3><span class="t-caption text-2">圈裡是點數</span></div>
      <svg class="c-map" viewBox="0 0 ${W} 330" role="img" aria-label="部門協作圖"><defs><marker id="c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--color-base-green)"/></marker></defs>${edges}${nodes}</svg>
      <p class="fine">箭頭從接需求的部門指向發需求的部門，線越粗點數越多。</p></div>
    <div class="card"><div class="dc-h"><h3>各部門</h3></div>
      <table class="c-tbl"><thead><tr><th>部門</th><th>接下</th><th>發出</th><th>退回率</th><th>準時</th><th>點數</th></tr></thead>
      <tbody>${rank.map(d => `<tr><td>${E(d)}</td><td>${st[d].took}</td><td>${st[d].sent}</td><td class="${backRate(d) >= 20 ? "hot" : ""}">${backRate(d)}%</td><td>${DEPT_X[d].onTime}%</td><td>${st[d].pts}</td></tr>`).join("")}</tbody></table>
      <p class="fine">退回多不一定是壞事：代表限制在開工前就被說出來了。</p></div>
    </div><div class="pad-foot"></div>`;
  return [html, ""];
}

/* ---------- 換掉 Hank 的「Cody 待補」頁 ---------- */
const PAGES = {
  room: o => room(T(o.id) || pick("recv", ["待開工"], "1190")),
  deliver: o => deliver(T(o.id) || pick("recv", ["進行中"], "1201")),
  review: o => review(T(o.id) || pick("sent", ["等你驗收"], "1196")),
  backresp: o => backresp(T(o.id) || pick("sent", ["被退回"], "1179")),
  revision: o => revision(T(o.id) || T("1188")),
  mine: () => mine(),
  map: () => map()
};
CODY.map = {title: "協作地圖", code: "Cody B5", items: [], spec: "細節規格 › 協作地圖"};
rCody = function (o) {
  C();
  const fn = PAGES[o.kind] || PAGES.room;
  const [html, f] = fn(o);
  $("#cody .scroll").innerHTML = html;
  foot(f);
  navOn(o.kind === "mine" || o.kind === "map");
  if (o.kind === "revision") setTimeout(paintShots, 0);
  if (o.kind === "room" && o.at === "diff") setTimeout(() => { const el = $("#c-diff"), sc = $("#cody .scroll"); if (el) sc.scrollTo({top: el.offsetTop - 70, behavior: "smooth"}); }, 250);
};
// 工作細節底部按鈕：Cody 新增的兩個狀態（已完成、已往上送）補上說明，其他照 Hank 的
const hankFoot = footOf;
footOf = t => {
  if (t.st === "已完成") return `<button class="btn btn-soft btn-block is-disabled" data-why="驗收通過，點數已入帳">已完成・+${t.diff || 1} 點已入帳</button>`;
  if (t.st === "已往上送") return `<button class="btn btn-soft btn-block is-disabled" data-why="主管或老闆處理完會通知你">已往上送，等主管處理</button>`;
  if (t.role === "recv" && t.st === "待開工") return `<button class="btn btn-primary btn-block" data-cody="room" data-id="${t.id}">進專案會議室・開工會議${ic("message-square")}</button>`;
  return hankFoot(t);
};
// 左邊流程目錄加 C7
const g = FLOW.find(x => x[0] === "Cody 待補");
if (g) { g[0] = "Cody"; g[1].push(["c-map", "協作地圖（老闆）", () => go("cody", {kind: "map", flow: "c-map"}), "細節規格 › 協作地圖", true]); buildFlow(); if (cur) markFlow(cur.opts.flow || cur.key); }
if (cur) refresh(); // 頭像換好後重畫目前這頁

/* ---------- 動作 ---------- */
const oid = () => (cur && cur.opts.id) || null;
const curT = () => {
  const k = cur && cur.opts.kind;
  return T(oid()) || ({room: () => pick("recv", ["待開工"], "1190"), deliver: () => pick("recv", ["進行中"], "1201"), review: () => pick("sent", ["等你驗收"], "1196"), backresp: () => pick("sent", ["被退回"], "1179"), revision: () => T("1188")}[k] || (() => null))();
};
document.addEventListener("click", e => {
  const el = e.target.closest("[data-c]");
  if (!el || el.classList.contains("is-disabled")) return; // 不能按的由 Hank 的程式抖兩下＋說原因
  const d = el.dataset, t = d.id ? T(d.id) : curT();
  const re = () => refresh();
  switch (d.c) {
    case "go": return go("cody", {kind: d.k, id: d.id, flow: "c-" + d.k});
    // C1
    case "say": { const inp = $("#c-msg"), v = inp.value.trim(); if (!v) return toast("還沒打字", {icon: "info"});
      C().chat[t.id].push({p: me, x: v, w: nowStr()}); save(); re(); setTimeout(() => { const sc = $("#cody .scroll"); $("#c-msg").focus(); }, 30); return; }
    case "meet": return cSheet(`<div class="sh-row"><h2 class="sheet-title">開工會議</h2><span class="acts"><button class="pressable" data-act="close" aria-label="關閉">${ic("x")}</button></span></div>
        <p class="sh-desc">用公司原本的視訊工具開會</p>
        <div class="box cd-row" style="margin-top:8px">${ic("info")}<span class="t-callout">開始前會告訴大家：這場會議會錄音，AI 會整理會議記錄和子任務草稿。</span></div>
        <div id="c-live" style="margin-top:14px"></div>`,
        `<button class="btn btn-soft" data-act="close">取消</button><button class="btn btn-primary" data-c="meetgo" data-id="${t.id}"><span>告知錄音，開始</span></button>`);
    case "meetgo": {
      $("#c-live").innerHTML = `<div class="c-live"><span class="rec"></span><span>錄音中・${E(P[t.from].n)}、你、Vivian</span><span class="t" id="c-tm">00:00</span></div>`;
      el.outerHTML = `<button class="btn btn-primary" data-c="meetend" data-id="${t.id}"><span>結束會議</span></button>`;
      let s = 0; clearInterval(U.cTm); U.cTm = setInterval(() => { s += 37; const tm = $("#c-tm"); if (!tm) return clearInterval(U.cTm); tm.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }, 250);
      return; }
    case "meetend": return busy(el, () => { clearInterval(U.cTm);
      t.meet = {when: nowStr(), min: 18, notes: [`範圍照主任務單：${t.crit.map(c => c[1]).slice(0, 2).join("、")}`, `${P[t.from].n}會在 ${md(addD(t.due.d, -2))} 前補齊素材`, `建議難易度 ${t.est || 2}（AI 依範圍和期限估）`, "子任務草稿：設計處・Hank 負責全部畫面"]};
      U.cDiff = t.est || 2;
      C().chat[t.id].push({p: "sys", x: `開工會議結束・AI 會議記錄已放到會議室`}); save();
      closeSheet(); go("cody", {kind: "room", id: t.id, flow: "c-room", replace: true, at: "diff"}, "none"); toast("AI 整理好會議記錄了"); });
    case "star": U.cDiff = +d.n; return re();
    case "start": return busy(el, () => { Object.assign(t, {diff: U.cDiff, st: "進行中", action: "deliver"}); U.cDiff = null;
      C().chat[t.id].push({p: "sys", x: `Vivian 定難易度 ${t.diff}，派給 Hank・開工`}); save(); re(); toast(`開工了，驗收通過入帳 ${t.diff} 點`); });
    // C2
    case "crit": t.crit[+d.i][0] ^= 1; save(); return re();
    case "addlink": { const v = $("#c-link").value.trim(); if (!v) return toast("先貼連結", {icon: "info"});
      U.cLinks = U.cLinks || {}; (U.cLinks[t.id] = U.cLinks[t.id] || []).push({icon: "link", t: /figma/i.test(v) ? "設計稿（Figma）" : "交件連結", s: v.slice(0, 40)}); re(); return toast("加了連結"); }
    case "deliver": return busy(el, () => doDeliver(t));
    // C3
    case "rv": U.cRev.a[+d.i] = +d.v; return re();
    case "cmt": U.cRev.cmt = U.cRev.cmt === d.v ? "" : d.v; return re();
    case "fail": { const R = U.cRev, miss = R.a.map((a, i) => a === 0 && !R.why[i].trim() ? i + 1 : 0).filter(Boolean);
      if (miss.length) return toast(`第 ${miss.join("、")} 條還沒寫要改什麼`, {icon: "info"});
      return busy(el, () => { const doer = t.to || t.from;
        t.revs = [...(t.revs || []), ...R.a.map((a, i) => a === 0 ? {t: R.why[i].trim(), st: "todo", ref: `對應第 ${i + 1} 條：${t.crit[i][1]}`, shots: 0, by: me, when: `Hank・${nowStr()}`} : null).filter(Boolean)];
        Object.assign(t, {st: "進行中", action: null}); delete t.turn; U.cRev = null; save();
        toast(`已退回${P[doer].n}修改，${R.a.filter(a => a === 0).length} 個修改項目`); go("detail", {id: t.id, flow: "detail"}); }); }
    case "pass": return busy(el, () => { const R = U.cRev, doer = t.to || t.from, pts = t.diff || 1, cmt = ($("#c-cmt") || {}).value || R.cmt;
      t.crit.forEach(c => c[0] = 1);
      Object.assign(t, {st: "已完成", action: null, review: {cmt, when: nowStr()}}); delete t.turn;
      C().given.push({id: t.id, title: t.title, to: doer, pts, cmt, when: nowStr()}); U.cRev = null; save();
      payout(doer, pts, t.title, cmt); go("detail", {id: t.id, flow: "detail"}, "none"); });
    // C4
    case "way": U.cBack.way = d.v; return re();
    case "days": U.cBack.days = +d.v; return re();
    case "keep": U.cBack.keep[+d.i] ^= 1; return re();
    case "backgo": return busy(el, () => doBack(t));
    // C5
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
      const n = U.cDiff2.diff.length; U.cDiff2 = null; save(); closeSheet(); refresh(); toast(`套用了 ${n} 項`); });
    // C6
    case "peer": { const s = U.cPeer, i = s.indexOf(d.v); i >= 0 ? s.splice(i, 1) : s.push(d.v); return re(); }
    case "copy": { const txt = U.cPeer.map(k => full(k)).join("\n");
      const ok = () => toast(`複製了 ${U.cPeer.length} 位，貼到互評系統就好`, {icon: "clipboard"});
      try { navigator.clipboard.writeText(txt).then(ok, () => toast("瀏覽器不讓複製，請手動抄：" + U.cPeer.map(k => P[k].n).join("、"), {icon: "info"})); } catch (x) { toast("瀏覽器不讓複製", {icon: "info"}); }
      return; }
  }
});
// 打字的欄位：存到暫時狀態，不重畫（不然游標會跳掉）
document.addEventListener("input", e => {
  const el = e.target;
  if (el.dataset.cwhy !== undefined && U.cRev) U.cRev.why[+el.dataset.cwhy] = el.value;
  if (el.id === "c-cmt" && U.cRev) U.cRev.cmt = el.value;
  if (el.id === "c-rtxt" && U.cNew) { const had = !!U.cNew.txt.trim(); U.cNew.txt = el.value; if (had !== !!el.value.trim()) { const b = $("#cody [data-c=addrev]"); if (b) b.classList.toggle("is-disabled", !(el.value.trim() && U.cNew.ref !== null)); } }
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "c-msg") { e.preventDefault(); $("#cody [data-c=say]").click(); } if (e.key === "Enter" && e.target.id === "c-link") { e.preventDefault(); $("#cody [data-c=addlink]").click(); } });
document.addEventListener("change", e => {
  const el = e.target;
  if (el.matches("[data-cfile]") && el.files.length) { const id = el.dataset.cfile; U.cLinks = U.cLinks || {};
    [...el.files].forEach(f => (U.cLinks[id] = U.cLinks[id] || []).push({icon: "paperclip", t: f.name, s: `${Math.max(1, Math.round(f.size / 1024))} KB・${nowStr()}`}));
    toast(`附了 ${el.files.length} 個檔案`); el.value = ""; return refresh(); }
  if (el.matches("[data-cimg]") && el.files.length) { const fs = [...el.files]; let left = fs.length;
    U.cNew.txt = ($("#c-rtxt") || {}).value || U.cNew.txt;
    fs.forEach(f => loadShot(f, u => { U.cNew.imgs.push(u); if (!--left) { refresh(); setTimeout(paintShots, 0); toast("點圖可以畫圈標出要改的地方", {icon: "image"}); } })); el.value = ""; return; }
  if (el.matches("[data-cmd]") && el.files[0]) { const f = el.files[0], r = new FileReader(), t = curT();
    r.onload = () => showDiff(t, parseMd(String(r.result), t), f.name); r.readAsText(f); el.value = ""; }
});
}
