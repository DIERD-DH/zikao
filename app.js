// ===== 自考考研 · 学习教练 PWA =====
const LS_KEY = 'zikao_study_pwa_v1';

function defaultState() {
  return { srs: {}, read: {}, daily: {}, last: null, settings: { daily: 10 } };
}
let S = loadState();
function loadState() {
  try { const raw = localStorage.getItem(LS_KEY); if (raw) { const o = JSON.parse(raw); o.settings = o.settings || { daily: 10 }; return o; } } catch (e) {}
  return defaultState();
}
function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { alert('保存失败：存储空间不足？'); } }

// ---------- date helpers ----------
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function dstr(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function today() { return dstr(new Date()); }
function addDays(ds, n) { const d = new Date(ds + 'T00:00:00'); d.setDate(d.getDate() + n); return dstr(d); }
function fmtCN(ds) { const d = new Date(ds + 'T00:00:00'); return (d.getMonth() + 1) + '月' + d.getDate() + '日'; }
function daysLeft() { const t = new Date(today() + 'T00:00:00'); const exam = new Date('2027-04-10T00:00:00'); return Math.max(0, Math.round((exam - t) / 86400000)); }
const WD = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

// ---------- data helpers ----------
const Q_BY_ID = {}; QUESTIONS.forEach(q => Q_BY_ID[q.id] = q);
const NOTE_BY_ID = {}; NOTES.forEach(n => NOTE_BY_ID[n.id] = n);
const SUBS = { math: '00023 高等数学', pro: '13015 计算机系统原理' };

function srs(qid) { return S.srs[qid] || null; }
function dueList() { const t = today(); return Object.keys(S.srs).filter(id => S.srs[id].due <= t); }
function wrongList() { return Object.keys(S.srs).filter(id => { const s = S.srs[id]; return s && s.wrong > 0 && s.streak < 2; }); }
function unseenList() { return QUESTIONS.filter(q => !S.srs[q.id]).map(q => q.id); }
function masteredCount() { return Object.values(S.srs).filter(s => s.streak >= 2).length; }
function streak() {
  let s = 0, d = today();
  if (!(S.daily[d] && S.daily[d].n > 0)) d = addDays(d, -1);
  while (S.daily[d] && S.daily[d].n > 0) { s++; d = addDays(d, -1); }
  return s;
}
function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

// ---------- SRS update ----------
const SEQ = [1, 1, 3, 7, 15, 30, 60];
function recordAnswer(qid, correct) {
  const t = today();
  const s = S.srs[qid] || { seen: 0, right: 0, wrong: 0, streak: 0, interval: 0, due: t };
  s.seen++;
  if (correct) { s.right++; s.streak++; s.interval = SEQ[Math.min(s.streak, SEQ.length - 1)]; }
  else { s.wrong++; s.streak = 0; s.interval = 1; }
  s.due = addDays(t, s.interval); s.last = t;
  S.srs[qid] = s;
  if (!S.daily[t]) S.daily[t] = { n: 0, right: 0, ids: [] };
  S.daily[t].n++; if (correct) S.daily[t].right++;
  if (!S.daily[t].ids.includes(qid)) S.daily[t].ids.push(qid);
  save();
}

// ---------- answer checking ----------
function norm(s) {
  return (s || '').toString().trim().toLowerCase()
    .replace(/\s+/g, '').replace(/−/g, '-').replace(/×/g, 'x').replace(/\*/g, '')
    .replace(/＋/g, '+').replace(/＝/g, '=').replace(/／/g, '/');
}
function checkFill(q, val) {
  const v = norm(val);
  return q.answer.some(a => norm(a) === v);
}

// ---------- math render ----------
function renderMath(el) {
  if (window.renderMathInElement) {
    try { renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) {}
  }
}

// ---------- app state (in-memory) ----------
let view = 'home';
let practice = null; // {queue, idx, mode, answered, chosen, fillVal, correct}
let openNote = null;
let settingsOpen = false;
let deferredPrompt = null;

// ---------- views ----------
function el(id) { return document.getElementById(id); }
function setHTML(html) { const m = el('main'); m.innerHTML = html; renderMath(m); }

function navHTML() {
  const items = [['home', '今日', '🏠'], ['notes', '笔记', '📘'], ['practice', '练题', '✏️'], ['review', '复习', '🔁'], ['stats', '统计', '📊']];
  return items.map(([k, label, ic]) => `<button class="navbtn ${view === k ? 'on' : ''}" data-nav="${k}"><span>${ic}</span>${label}</button>`).join('');
}

function render() {
  if (practice) { renderPractice(); return; }
  if (openNote) { renderNote(); return; }
  if (view === 'home') renderHome();
  else if (view === 'notes') renderNotes();
  else if (view === 'practice') renderPracticeStart();
  else if (view === 'review') renderReview();
  else if (view === 'stats') renderStats();
  el('bottomnav').innerHTML = navHTML();
  el('bottomnav').style.display = 'flex';
}

function renderHome() {
  const t = today();
  const due = dueList().length;
  const dd = S.daily[t] || { n: 0, right: 0, ids: [] };
  const total = QUESTIONS.length, seen = Object.keys(S.srs).length;
  const pl = S.last && S.last.queue && S.last.idx < S.last.queue.length;
  const d = new Date();
  setHTML(`
  <div class="hero">
    <div><div class="hdate">${fmtCN(t)} ${WD[d.getDay()]}</div><div class="hsub">距 2027.4 自考还有 <b>${daysLeft()}</b> 天</div></div>
    <div class="streak"><span>${streak()}</span><small>连续天数</small></div>
  </div>
  <div class="cards">
    <div class="card"><div class="num">${due}</div><div class="lab">今日待复习</div></div>
    <div class="card"><div class="num">${dd.n}</div><div class="lab">今日已练题</div></div>
    <div class="card"><div class="num">${seen}/${total}</div><div class="lab">已做题</div></div>
  </div>
  <button class="bigbtn" id="btnDaily">▶ 开始今日练习（先复习到期 ${Math.min(due, S.settings.daily)} 题，再新题）</button>
  ${pl ? `<button class="ghostbtn" id="btnContinue">继续上次：第 ${S.last.idx + 1} 题（${S.last.mode === 'daily' ? '今日练习' : S.last.mode === 'review' ? '复习' : '错题'}）</button>` : ''}
  <div class="sec-title">快速入口</div>
  <div class="quick">
    <button class="qbtn" data-nav="notes">📘<span>章节课笔记</span><i>${Object.keys(S.read).length}/${NOTES.length} 已读</i></button>
    <button class="qbtn" data-nav="review">🔁<span>待复习 / 错题本</span><i>${due} 到期 · ${wrongList().length} 错题</i></button>
    <button class="qbtn" data-nav="stats">📊<span>数据统计</span><i>记忆率 / 进度</i></button>
    <button class="qbtn" id="btnSettings">⚙️<span>设置与备份</span><i>导出 / 导入</i></button>
  </div>
  <div class="tip">💡 今天的任务：数学 → 专业课 → 英语（每天 30 分钟单词不能断）。做完题记得在电脑的 Excel「每日打卡」里勾。</div>
  `);
  el('btnDaily').onclick = () => { practice = { ...buildDaily(), idx: 0, answered: false, chosen: null, correct: null }; saveLast(); render(); };
  if (el('btnContinue')) el('btnContinue').onclick = () => { practice = { queue: S.last.queue, idx: S.last.idx, mode: S.last.mode, answered: false, chosen: null, correct: null }; render(); };
  el('btnSettings').onclick = openSettings;
  el('bottomnav').innerHTML = navHTML();
}

function buildDaily() {
  const daily = S.settings.daily || 10;
  const t = today();
  const doneToday = (S.daily[t] && S.daily[t].ids) || [];
  let due = shuffle(dueList().filter(id => !doneToday.includes(id)));
  let q = due.slice(0, daily);
  const news = unseenList().filter(id => !doneToday.includes(id));
  q = q.concat(news.slice(0, Math.max(0, daily - q.length)));
  return { queue: q, mode: 'daily' };
}
function saveLast() { if (practice) { S.last = { queue: practice.queue, idx: practice.idx, mode: practice.mode, date: today() }; save(); } }

// ---------- Notes ----------
function renderNotes() {
  const groups = ['math', 'pro'];
  let html = `<div class="sec-title">📘 章节课笔记（点开 → 自动标已读）</div>`;
  groups.forEach(g => {
    const ns = NOTES.filter(n => n.sub === g);
    if (!ns.length) return;
    html += `<div class="subj">${SUBS[g]}</div>`;
    ns.forEach(n => {
      const r = S.read[n.id];
      html += `<button class="noteitem ${r ? 'read' : ''}" data-note="${n.id}"><span class="dot"></span><span class="nt">${n.title}</span><span class="tag">${r ? '已读' : '未读'}</span></button>`;
    });
  });
  setHTML(html);
  el('main').querySelectorAll('[data-note]').forEach(b => b.onclick = () => { openNote = b.dataset.note; S.read[openNote] = true; save(); render(); });
}

function renderNote() {
  const n = NOTE_BY_ID[openNote];
  if (!n) { openNote = null; return render(); }
  const idx = NOTES.indexOf(n);
  S.read[openNote] = true;
  setHTML(`
    <button class="back" id="btnBack">← 返回笔记列表</button>
    <div class="notetitle">${n.title}</div>
    <div class="tagline">${n.tag}</div>
    <div class="note-body">${n.body}</div>
    <div class="navrow">
      ${idx > 0 ? `<button class="ghostbtn" id="btnPrev">← 上一章</button>` : '<span></span>'}
      ${idx < NOTES.length - 1 ? `<button class="ghostbtn" id="btnNext">下一章 →</button>` : ''}
    </div>
    <div class="tip">✅ 已标记为已读。下次复习到期时，相关题目会出现在「复习」里。</div>
  `);
  el('btnBack').onclick = () => { openNote = null; render(); };
  if (el('btnPrev')) el('btnPrev').onclick = () => { openNote = NOTES[idx - 1].id; render(); };
  if (el('btnNext')) el('btnNext').onclick = () => { openNote = NOTES[idx + 1].id; render(); };
  el('bottomnav').style.display = 'none';
}

// ---------- Practice ----------
function renderPracticeStart() {
  const byCh = {};
  QUESTIONS.forEach(q => { (byCh[q.ch] = byCh[q.ch] || []).push(q); });
  let html = `<div class="sec-title">✏️ 练题</div>
  <div class="tip">可以按章节练，也可以点「今日练习」。做题结果会自动进入遗忘曲线复习。</div>
  <button class="bigbtn" id="btnStartDaily">▶ 今日练习（${S.settings.daily} 题：先到期复习，再新题）</button>`;
  Object.keys(byCh).forEach(ch => {
    const n = NOTE_BY_ID[ch]; const qs = byCh[ch];
    const done = qs.filter(q => S.srs[q.id]).length;
    html += `<button class="chbtn" data-ch="${ch}"><span>${n ? n.title.replace(/^第.+?章 /, '').replace(/^第\d+章 /, '') : ch}</span><i>${done}/${qs.length}</i></button>`;
  });
  setHTML(html);
  el('btnStartDaily').onclick = () => { practice = { ...buildDaily(), idx: 0, answered: false }; saveLast(); render(); };
  el('main').querySelectorAll('[data-ch]').forEach(b => b.onclick = () => {
    const qs = QUESTIONS.filter(q => q.ch === b.dataset.ch).map(q => q.id);
    practice = { queue: shuffle(qs), idx: 0, mode: 'chapter', answered: false }; saveLast(); render();
  });
}

function renderPractice() {
  const p = practice;
  el('bottomnav').style.display = 'none';
  if (p.idx >= p.queue.length) { return renderPracticeDone(); }
  const q = Q_BY_ID[p.queue[p.idx]];
  const n = NOTE_BY_ID[q.ch];
  let body = `<div class="ptop"><button class="back" id="btnQuit">← 退出</button><span class="pcount">${p.idx + 1} / ${p.queue.length}</span></div>
  <div class="pchap">${SUBS[q.sub]} · ${n ? n.title : q.ch}</div>
  <div class="qstem">${q.stem}</div>`;
  if (q.type === 'choice') {
    body += '<div class="opts">' + q.options.map((o, i) => {
      let cls = 'opt';
      if (p.answered) { if (i === q.answer) cls += ' right'; else if (i === p.chosen) cls += ' wrong'; }
      return `<button class="${cls}" data-opt="${i}" ${p.answered ? 'disabled' : ''}>${String.fromCharCode(65 + i)}. ${o}</button>`;
    }).join('') + '</div>';
  } else if (q.type === 'judge') {
    body += `<div class="opts"><button class="opt ${p.answered && q.answer === true ? 'right' : ''} ${p.answered && p.chosen === true && q.answer !== true ? 'wrong' : ''}" data-opt="true" ${p.answered ? 'disabled' : ''}>✔ 对</button>
    <button class="opt ${p.answered && q.answer === false ? 'right' : ''} ${p.answered && p.chosen === false && q.answer !== false ? 'wrong' : ''}" data-opt="false" ${p.answered ? 'disabled' : ''}>✘ 错</button></div>`;
  } else {
    body += `<div class="fillrow"><input id="fillInput" placeholder="输入答案" value="${p.fillVal || ''}" ${p.answered ? 'disabled' : ''}><button class="bigbtn" id="btnSubmitFill" ${p.answered ? 'disabled' : ''}>提交</button></div>`;
  }
  if (p.answered) {
    body += `<div class="fb ${p.correct ? 'ok' : 'bad'}">${p.correct ? '✅ 回答正确' : '❌ 回答错误'}</div>
    <div class="answerline">正确答案：<b>${answerText(q)}</b></div>
    <div class="expl"><b>解析：</b>${q.expl || ''}</div>
    <button class="bigbtn" id="btnNext">${p.idx + 1 >= p.queue.length ? '查看结果 →' : '下一题 →'}</button>`;
  }
  setHTML(body);
  el('btnQuit').onclick = () => { practice = null; render(); };
  if (!p.answered) {
    if (q.type === 'choice' || q.type === 'judge') {
      el('main').querySelectorAll('[data-opt]').forEach(b => b.onclick = () => {
        let chosen = b.dataset.opt; if (q.type === 'judge') chosen = (chosen === 'true'); else chosen = parseInt(chosen, 10);
        const correct = chosen === q.answer;
        p.chosen = chosen; p.answered = true; p.correct = correct;
        recordAnswer(q.id, correct); saveLast(); render();
      });
    } else {
      const inp = el('fillInput'); if (inp) inp.oninput = () => { p.fillVal = inp.value; };
      const sub = () => { const v = (el('fillInput').value || '').trim(); if (!v) return; const correct = checkFill(q, v); p.chosen = v; p.answered = true; p.correct = correct; recordAnswer(q.id, correct); saveLast(); render(); };
      if (el('btnSubmitFill')) el('btnSubmitFill').onclick = sub;
      if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') sub(); });
    }
  } else if (el('btnNext')) {
    el('btnNext').onclick = () => { p.idx++; p.answered = false; p.chosen = null; p.correct = null; p.fillVal = ''; saveLast(); render(); };
  }
}

function answerText(q) {
  if (q.type === 'choice') return q.options[q.answer];
  if (q.type === 'judge') return q.answer ? '对' : '错';
  return q.answer[0];
}

function renderPracticeDone() {
  const p = practice;
  const t = today(); const dd = S.daily[t] || { n: 0, right: 0 };
  setHTML(`<div class="donebox"><div class="bigemoji">🎉</div><div class="sec-title">这一组做完了</div>
  <div class="card" style="margin:12px 0"><div class="num">${dd.n}</div><div class="lab">今日累计题数</div></div>
  <div class="tip">今日正确 ${dd.right}/${dd.n}。做错的题已进入「待复习」——1 天后会再让你做。</div>
  <button class="bigbtn" id="btnBackHome">回到今日</button></div>`);
  el('btnBackHome').onclick = () => { practice = null; view = 'home'; render(); el('bottomnav').style.display = 'flex'; };
}

// ---------- Review ----------
function renderReview() {
  const due = dueList(); const wrong = wrongList();
  let html = `<div class="sec-title">🔁 复习（遗忘曲线）</div>
  <div class="card"><div class="num">${due.length}</div><div class="lab">今日到期复习</div></div>
  <button class="bigbtn" id="btnReview" ${due.length ? '' : 'disabled'}>${due.length ? '▶ 开始复习到期题' : '暂无到期（答对 1/3/7/15 天后回到这里）'}</button>
  <div class="sec-title">📕 错题本（待复习）</div>
  <div class="tip">错题 1 天后到期；连续答对 2 次才离开错题本。</div>`;
  if (!wrong.length) html += '<div class="empty">还没有错题 🎉</div>';
  wrong.forEach(id => {
    const q = Q_BY_ID[id]; const s = S.srs[id];
    html += `<div class="witem"><div class="wq">${q.stem}</div><div class="wmeta">${SUBS[q.sub]} · 错了 ${s.wrong} 次 · ${s.due <= today() ? '<span class="red">今天到期</span>' : '下次 ' + s.due}</div><details><summary>看答案与解析</summary><div class="ans">正确答案：${answerText(q)}</div><div class="expl">${q.expl || ''}</div></details></div>`;
  });
  html += `<button class="ghostbtn" id="btnWrongReview" ${wrong.length ? '' : 'disabled'}>只练错题（${wrong.length} 题）</button>`;
  setHTML(html);
  if (due.length) el('btnReview').onclick = () => { practice = { queue: shuffle(due), idx: 0, mode: 'review', answered: false }; saveLast(); render(); };
  if (wrong.length) el('btnWrongReview').onclick = () => { practice = { queue: shuffle(wrong), idx: 0, mode: 'wrong', answered: false }; saveLast(); render(); };
}

// ---------- Stats ----------
function renderStats() {
  const seen = Object.keys(S.srs).length;
  const right = Object.values(S.srs).reduce((a, s) => a + s.right, 0);
  const wrongN = Object.values(S.srs).reduce((a, s) => a + s.wrong, 0);
  const acc = seen ? Math.round(100 * right / (right + wrongN)) : 0;
  const mastered = masteredCount();
  const readN = Object.keys(S.read).length;
  // last 14 days
  let days = []; let max = 1;
  for (let i = 13; i >= 0; i--) { const d = addDays(today(), -i); const n = (S.daily[d] && S.daily[d].n) || 0; days.push({ d, n }); if (n > max) max = n; }
  const bars = days.map(x => `<div class="barwrap"><div class="bar" style="height:${Math.round(120 * x.n / max)}px" title="${x.n}"></div><span>${x.d.slice(5)}</span></div>`).join('');
  // per subject
  const bySub = ['math', 'pro'].map(g => {
    const qs = QUESTIONS.filter(q => q.sub === g);
    const dn = qs.filter(q => S.srs[q.id]).length;
    return `<div class="statrow"><span>${SUBS[g]}</span><b>${dn}/${qs.length}</b></div>`;
  }).join('');
  setHTML(`
  <div class="sec-title">📊 数据统计</div>
  <div class="cards">
    <div class="card"><div class="num">${acc}%</div><div class="lab">记忆率（答对率）</div></div>
    <div class="card"><div class="num">${seen}/${QUESTIONS.length}</div><div class="lab">做题进度</div></div>
    <div class="card"><div class="num">${readN}/${NOTES.length}</div><div class="lab">笔记已读</div></div>
  </div>
  <div class="cards">
    <div class="card"><div class="num">${mastered}</div><div class="lab">已掌握（连对≥2）</div></div>
    <div class="card"><div class="num">${dueList().length}</div><div class="lab">今日待复习</div></div>
    <div class="card"><div class="num">${streak()}</div><div class="lab">连续天数</div></div>
  </div>
  <div class="sec-title">最近 14 天做题数</div>
  <div class="chart">${bars}</div>
  <div class="sec-title">各科做题进度</div>
  ${bySub}
  <div class="tip">记忆率 = 累计答对 ÷ 累计作答。答错会清零连对并 1 天后重现。</div>
  `);
}

// ---------- Settings ----------
function openSettings() {
  const html = `<div class="modal-mask" id="mask"><div class="modal"><h3>⚙️ 设置与备份</h3>
  <label>每日练题数 <input id="setDaily" type="number" min="3" max="50" value="${S.settings.daily}"></label>
  <button class="bigbtn" id="btnSaveSet">保存</button>
  <hr>
  <button class="ghostbtn" id="btnExport">⬇ 导出备份（JSON 文件）</button>
  <button class="ghostbtn" id="btnImport">⬆ 导入备份</button>
  <input type="file" id="fileImport" accept=".json" style="display:none">
  <button class="ghostbtn danger" id="btnReset">🗑 清空全部数据（不可恢复）</button>
  <p class="tip">数据只存在本机浏览器。换机 / 重装前先导出 JSON；在另一台设备「导入」即可恢复。</p>
  ${deferredPrompt ? '<button class="bigbtn" id="btnInstall">📲 安装到主屏幕</button>' : '<p class="tip">想装到桌面：Chrome 右上角 ⋮ → 「安装应用 / 添加到主屏幕」。</p>'}
  <button class="bigbtn" id="btnClose">关闭</button></div></div>`;
  const d = document.createElement('div'); d.innerHTML = html; document.body.appendChild(d);
  el('btnClose').onclick = () => d.remove();
  if (el('btnInstall')) el('btnInstall').onclick = async () => { try { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; d.remove(); } catch (e) {} };
  el('mask').onclick = e => { if (e.target.id === 'mask') d.remove(); };
  el('btnSaveSet').onclick = () => { S.settings.daily = Math.max(3, Math.min(50, parseInt(el('setDaily').value || '10', 10))); save(); d.remove(); render(); };
  el('btnExport').onclick = () => {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'zikao-backup-' + today() + '.json'; a.click();
  };
  el('btnImport').onclick = () => el('fileImport').click();
  el('fileImport').onchange = e => {
    const f = e.target.files[0]; if (!f) return; const r = new FileReader();
    r.onload = () => { try { const o = JSON.parse(r.result); if (!o.srs) throw new Error('不是有效的备份'); S = o; S.settings = S.settings || { daily: 10 }; save(); d.remove(); render(); alert('导入成功'); } catch (err) { alert('导入失败：' + err.message); } };
    r.readAsText(f);
  };
  el('btnReset').onclick = () => { if (confirm('确定清空全部学习数据？此操作不可恢复。')) { S = defaultState(); save(); d.remove(); render(); } };
}

// ---------- global events ----------
document.addEventListener('click', e => {
  const nav = e.target.closest('[data-nav]'); if (nav) { view = nav.dataset.nav; practice = null; openNote = null; render(); return; }
});
if ('serviceWorker' in navigator) { window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {})); }
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });

render();
