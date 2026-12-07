'use strict';
/* SpeakFlow - luyện nói tiếng Anh. HTML/CSS/JS thuần, dữ liệu localStorage 'english-v1'. */
const LS = 'english-v1';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Icon ---------- */
const ICONS = {
  home: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  stop: 'M7 7h10v10H7z',
  speaker: 'M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
  slow: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  chat: 'M4 5h16v11H9l-5 4z',
  code: 'M9 8l-5 4 5 4M15 8l5 4-5 4',
  book: 'M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10',
  chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
  gear: 'M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4',
  check: 'M5 12l5 5 9-10',
  chev: 'M9 6l6 6-6 6',
  back: 'M15 6l-6 6 6 6',
  flame: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z',
  play: 'M7 5l12 7-12 7z',
  wave: 'M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4',
  redo: 'M20 12a8 8 0 1 1-3-6.2M20 4v5h-5',
  ear: 'M6 10a6 6 0 0 1 12 0c0 3-3 4-3 7a3 3 0 0 1-6 0'
};
const ic = (n, s = 22) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n] || ''}"/></svg>`;

/* ---------- Trạng thái ---------- */
const defState = () => ({
  progress: {}, srs: {}, log: {}, weak: {}, lastBackup: 0,
  settings: { dark: 0, hue: 215, voice: '', rate: 0.9, accent: 'en-US', mode: 'auto', goal: 10 }
});
let S = loadState();
function loadState() {
  const d = defState();
  try {
    const o = JSON.parse(localStorage.getItem(LS) || 'null');
    if (o && typeof o === 'object') {
      Object.assign(d, o);
      d.settings = Object.assign(defState().settings, o.settings || {});
    }
  } catch (e) { /* bỏ qua */ }
  return d;
}
function save() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) { /* đầy bộ nhớ */ } }

const pad = n => String(n).padStart(2, '0');
const dstr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dstr(new Date());
const addDays = (s, n) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return dstr(d); };
const dayLog = (k = today()) => (S.log[k] = S.log[k] || { sec: 0, sent: 0, words: 0 });

function applyTheme() {
  const r = document.documentElement;
  r.style.setProperty('--h', S.settings.hue);
  r.dataset.dark = S.settings.dark ? '1' : '0';
}

/* ---------- Dữ liệu tra cứu ---------- */
const ALL = {};
PACKS.forEach(p => p.items.forEach(it => { ALL[it.id] = it; }));
const packById = id => PACKS.find(p => p.id === id);
const DAYS = PACKS.filter(p => p.group === 'day');

/* ---------- Chấm điểm: so khớp từ ---------- */
const CONTR = { "i'm": ['i', 'am'], "you're": ['you', 'are'], "it's": ['it', 'is'], "that's": ['that', 'is'], "i'll": ['i', 'will'],
  "i've": ['i', 'have'], "don't": ['do', 'not'], "can't": ['can', 'not'], "what's": ['what', 'is'], "there's": ['there', 'is'],
  "we're": ['we', 'are'], "he's": ['he', 'is'], "she's": ['she', 'is'], "i'd": ['i', 'would'], "let's": ['let', 'us'],
  "didn't": ['did', 'not'], "doesn't": ['does', 'not'], "isn't": ['is', 'not'], "won't": ['will', 'not'], "you'll": ['you', 'will'],
  "we've": ['we', 'have'], "they're": ['they', 'are'], "you've": ['you', 'have'], "wasn't": ['was', 'not'] };
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen',
  'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
function words(tok) {
  const w = tok.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' -]/g, '').replace(/^['-]+|['-]+$/g, '');
  if (!w) return [];
  if (CONTR[w]) return CONTR[w];
  if (/^\d+$/.test(w) && +w <= 20) return [NUMW[+w]];
  return w.split('-').filter(Boolean);
}
function score(target, said) {
  const tt = target.split(/\s+/).filter(Boolean);
  const flat = [];
  tt.forEach((tk, ti) => words(tk).forEach(w => flat.push({ w, ti })));
  const hh = [];
  said.split(/\s+/).forEach(tk => words(tk).forEach(w => hh.push(w)));
  const n = flat.length, m = hh.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i][j] = flat[i].w === hh[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Array(n).fill(false);
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (flat[i].w === hh[j]) { hit[i] = true; i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  const tokOk = tt.map(() => true), missed = [];
  flat.forEach((f, k) => { if (!hit[k]) { tokOk[f.ti] = false; missed.push(f.w); } });
  return { pct: n ? Math.round(hit.filter(Boolean).length / n * 100) : 0, tokens: tt.map((t, k) => ({ t, ok: tokOk[k] })), missed };
}
const bestScore = (targets, said) => targets.map(t => score(t, said)).sort((a, b) => b.pct - a.pct)[0];
const wordsHtml = sc => sc.tokens.map(t => t.ok
  ? `<span class="w ok">${esc(t.t)}</span>`
  : `<span class="w bad" data-act="sayw" data-w="${esc(t.t)}" role="button" title="Bấm để nghe từ này">${esc(t.t)}</span>`).join(' ');
const verdict = pct => pct >= 90 ? 'Rất tốt!' : pct >= 70 ? 'Khá tốt' : pct >= 40 ? 'Gần được rồi' : 'Thử lại nhé';
function noteWeak(sc) { sc.missed.forEach(w => { S.weak[w] = (S.weak[w] || 0) + 1; }); }

/* ---------- Giọng đọc (TTS) ---------- */
let voices = [];
function loadVoices() { if ('speechSynthesis' in window) voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(text, rate) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) return res();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = S.settings.accent;
    const acc = S.settings.accent;
    const v = voices.find(x => x.name === S.settings.voice) || voices.find(x => x.lang.replace('_', '-') === acc) || voices[0];
    if (v) u.voice = v;
    u.rate = rate || S.settings.rate;
    u.onend = u.onerror = () => res();
    speechSynthesis.speak(u);
  });
}

/* ---------- Nhận dạng giọng nói và ghi âm dự phòng ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let forceRec = false;
let curRec = null, sharedRec = null;
function listen(o = {}) {
  /* Luôn continuous: không bị cắt giữa chừng khi ngập ngừng. Kết thúc bằng nút "Nói xong",
     hoặc tự dừng sau silenceMs im lặng (nếu có). Văn bản ghép lại từ toàn bộ results, tránh lặp chữ trên Android.
     Phiên cũ được hủy hẳn và chờ micro nhả trước khi mở phiên mới; lỗi thoáng qua thì tự thử lại 1 lần. */
  let rec = null, done = false, text = '', stopped = false, tries = 0, timer, sil, readied = false, resolve;
  const promise = new Promise(res => { resolve = res; });
  if (!SR) { resolve({ error: 'unsupported', text: '' }); return { promise, stop: () => {} }; }
  const ready = () => { if (!readied) { readied = true; if (o.onReady) o.onReady(); } };
  const stopNow = () => { stopped = true; if (rec) { try { rec.stop(); } catch (e) { /* */ } } };
  const finish = r => { if (done) return; done = true; clearTimeout(timer); clearTimeout(sil); if (curRec === rec) curRec = null; resolve(r); };
  const begin = () => {
    if (done || stopped) return finish({ text });
    /* Lần đầu: instance dùng chung; thử lại: instance mới, bỏ continuous (Android hay abort khi mở lại ngay) */
    if (tries === 0) { if (!sharedRec) sharedRec = new SR(); rec = sharedRec; } else rec = new SR();
    const me = rec; curRec = me;
    rec.lang = S.settings.accent; rec.interimResults = true; rec.continuous = tries !== 1; rec.maxAlternatives = 1;
    rec.onaudiostart = ready;
    rec.onstart = () => setTimeout(ready, 700);
    rec.onresult = e => {
      let t = '';
      for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + ' ';
      text = t.trim();
      if (o.onText) o.onText(text);
      if (o.silenceMs) { clearTimeout(sil); sil = setTimeout(stopNow, o.silenceMs); }
    };
    let err = null;
    rec.onerror = e => { err = e.error; };
    rec.onend = () => {
      if (me !== rec) return;
      const transient = !text && !stopped && tries < 3 && (!err || err === 'aborted' || err === 'audio-capture' || err === 'no-speech');
      if (transient) { tries++; sharedRec = null; setTimeout(begin, 600 + tries * 500); return; }
      finish(err ? { error: err, text, tries } : { text });
    };
    try { rec.start(); } catch (e) { if (tries < 3) { tries++; setTimeout(begin, 700); } else finish({ error: 'start', text: '' }); }
  };
  if (curRec) { try { curRec.onend = curRec.onerror = null; curRec.abort(); } catch (e) { /* */ } curRec = null; }
  timer = setTimeout(stopNow, o.maxMs || 12000);
  /* Android: bật nhận dạng khi TTS còn đang phát hoặc phiên cũ chưa tắt sẽ báo 'aborted' -> chờ yên lặng */
  let waited = 0;
  const go = () => {
    const busy = ('speechSynthesis' in window) && speechSynthesis.speaking;
    if (busy && waited < 1500) { waited += 100; return setTimeout(go, 100); }
    setTimeout(begin, 300);
  };
  try { speechSynthesis.cancel(); } catch (e) { /* */ }
  setTimeout(go, 200);
  return { promise, stop: stopNow };
}
async function recStart() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const mr = new MediaRecorder(stream), chunks = [];
  mr.ondataavailable = e => chunks.push(e.data);
  const blob = new Promise(r => { mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); r(new Blob(chunks, { type: mr.mimeType })); }; });
  mr.start();
  return { stop: () => { try { if (mr.state !== 'inactive') mr.stop(); } catch (e) { /* */ } }, blob };
}
/* Một lượt thu âm: trả {stop, promise} với promise -> {kind:'asr'|'rec', text, blob, error} */
let activeStop = null;
function micTurn(o = {}) {
  const useRec = S.settings.mode === 'record' || !SR || forceRec;
  const w = Object.assign({}, o, {
    onText: x => { const l = $('#live'); if (l) l.textContent = x; if (o.onText) o.onText(x); },
    onReady: () => stat(useRec ? 'Đang ghi âm. Nói xong thì bấm "Nói xong".' : 'Hãy nói ngay bây giờ. Xong thì bấm "Nói xong".')
  });
  stat('Đang bật micro, chờ một chút...');
  let turn;
  if (useRec) {
    let stopped = false, stopper = () => { stopped = true; };
    const promise = (async () => {
      try {
        const r = await recStart();
        stopper = r.stop;
        if (stopped) r.stop(); else w.onReady();
        const t = setTimeout(r.stop, o.maxMs || 60000);
        const blob = await r.blob;
        clearTimeout(t);
        return { kind: 'rec', blob };
      } catch (e) { return { kind: 'rec', error: 'not-allowed' }; }
    })();
    turn = { stop: () => stopper(), promise };
  } else {
    const l = listen(w);
    turn = { stop: l.stop, promise: l.promise.then(r => Object.assign({ kind: 'asr' }, r)) };
  }
  activeStop = turn.stop;
  return turn;
}
function micError(r) {
  if (r.error === 'unsupported') { forceRec = true; return 'Máy này không hỗ trợ nhận dạng giọng nói. Đã chuyển sang chế độ ghi âm: bấm micro, nói, rồi tự nghe lại và tự chấm.'; }
  if (r.error === 'not-allowed' || r.error === 'service-not-allowed') return 'Chưa được cấp quyền micro. Hãy cho phép micro cho trang này trong cài đặt trình duyệt.';
  if (r.error === 'network') { return 'Nhận dạng giọng nói cần kết nối mạng. Kiểm tra mạng, hoặc vào Cài đặt chọn chế độ ghi âm.'; }
  if (r.error === 'audio-capture') return 'Không tìm thấy micro.';
  if (r.error === 'no-speech' || (!r.error && !r.text)) return 'Không nghe thấy giọng nói. Thử lại, nói gần micro hơn.';
  if (r.error === 'aborted') return 'Micro bị ngắt (aborted) dù đã thử lại. Đóng hẳn app rồi mở lại, hoặc vào Cài đặt chọn chế độ ghi âm.';
  if (r.error) return 'Lỗi nhận dạng: ' + r.error;
  return '';
}
function setMic(on) {
  const b = $('#mic'); if (!b) return;
  b.classList.toggle('on', on);
  b.innerHTML = ic(on ? 'stop' : 'mic', 32);
  const w = b.parentElement;
  let d = $('#donebtn');
  if (on) {
    if (!d) {
      d = document.createElement('button');
      d.id = 'donebtn'; d.className = 'btn pri'; d.dataset.act = 'micstop';
      d.innerHTML = ic('check') + ' Nói xong';
      w.appendChild(d);
    }
    d.hidden = false;
    let lv = $('#live');
    if (!lv) { lv = document.createElement('div'); lv.id = 'live'; lv.className = 'live'; w.appendChild(lv); }
    lv.textContent = '';
  } else if (d) {
    d.hidden = true;
    const lv = $('#live'); if (lv && lv.parentElement === w) lv.textContent = '';
  }
}
const stat = t => { const e = $('#mstat'); if (e) e.textContent = t; };

/* ---------- Bộ đếm thời gian luyện ---------- */
let tick = null;
function startTimer() {
  stopTimer();
  tick = setInterval(() => { if (!document.hidden) { dayLog().sec++; if (dayLog().sec % 10 === 0) save(); } }, 1000);
}
function stopTimer() { if (tick) { clearInterval(tick); tick = null; save(); } }

/* ---------- Điều hướng ---------- */
let cleanup = null, backFn = null, curTab = 'home';
function leave() {
  try { speechSynthesis.cancel(); } catch (e) { /* */ }
  if (cleanup) { const c = cleanup; cleanup = null; c(); }
  stopTimer();
}
function show(title, html, back) {
  $('#title').textContent = title;
  const b = $('#back');
  b.hidden = !back; backFn = back || null;
  $('#main').innerHTML = html;
  $('#main').scrollTop = 0;
}
function setTab(t) {
  leave(); curTab = t;
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  ({ home: viewHome, practice: viewPractice, progress: viewProgress, settings: viewSettings })[t]();
}
const stopAll = () => leave();

/* ---------- SRS (Leitner) ---------- */
const INTERVALS = [0, 1, 2, 4, 8, 16];
function srsUpdate(id, pct, review) {
  const s = S.srs[id];
  if (!s) { if (pct >= 70) S.srs[id] = { box: 1, due: addDays(today(), 1), seen: 1 }; return; }
  if (!review) return;
  s.box = pct >= 70 ? Math.min(s.box + 1, 5) : 1;
  s.due = addDays(today(), INTERVALS[s.box]);
  s.seen++;
}
const dueIds = () => Object.keys(S.srs).filter(id => ALL[id] && S.srs[id].due <= today());

/* ---------- Màn hình: Hôm nay ---------- */
function streak() {
  let n = 0, d = today();
  const ok = k => { const l = S.log[k]; return l && (l.sent >= 3 || l.sec >= 120); };
  if (!ok(d)) d = addDays(d, -1);
  while (ok(d)) { n++; d = addDays(d, -1); }
  return n;
}
const curDay = () => DAYS.find(p => !(S.progress[p.id] && S.progress[p.id].done)) || null;

function greet() { const h = new Date().getHours(); return h < 12 ? 'Chào buổi sáng' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'; }
function viewHome() {
  const l = dayLog(), goal = S.settings.goal, min = Math.floor(l.sec / 60);
  const d = curDay(), due = dueIds().length;
  let cta, sub;
  if (!S.check) { cta = `<button class="btn white block" data-act="startCheck">${ic('mic')} Kiểm tra phát âm (2 phút)</button>`; sub = 'Bước đầu: nói thử 6 câu để biết âm nào cần luyện.'; }
  else if (d) { cta = `<button class="btn white block" data-act="startDay" data-id="${d.id}">${ic('mic')} Bắt đầu: ${esc(d.title)}</button>`; sub = d.goal; }
  else { cta = `<button class="btn white block" data-act="goPractice" data-lvl="l2">${ic('chat')} Luyện hội thoại Cấp 2</button>`; sub = 'Bạn đã xong 7 ngày. Tiếp tục với Cấp 2.'; }
  let h = `<div class="hero"><div class="hello">${greet()}</div>
    <div class="herosub">${esc(sub)}</div>
    <div class="heroprog"><i style="width:${Math.min(100, min / goal * 100)}%"></i></div>
    <div class="herosmall">Hôm nay: ${min}/${goal} phút &middot; ${l.sent} câu &middot; ${streak()} ngày liên tiếp</div>
    ${cta}</div>`;
  if (S.check) h += `<button class="item cardlike" data-act="startCheck">${ic('wave')}<div class="t"><b>Phát âm: ${S.check.score}%</b><span>${S.check.tips.length ? 'Cần luyện: ' + S.check.tips.map(t => t.name).join(', ') : 'Không có âm nào yếu rõ rệt'}</span></div><span class="tag">Làm lại</span></button>`;
  if (due) h += `<button class="item cardlike" data-act="review">${ic('redo')}<div class="t"><b>Ôn tập</b><span>${due} câu đến hạn ôn</span></div>${ic('chev', 18)}</button>`;
  h += `<div class="sec">Lộ trình 7 ngày</div><div class="list">` + DAYS.map(p => {
    const pr = S.progress[p.id];
    return `<button class="item" data-act="startDay" data-id="${p.id}"><div class="t"><b>${esc(p.title)}</b><span>${esc(p.goal)}</span></div>
      ${pr && pr.done ? `<span class="done">${ic('check')}</span><span class="tag">${pr.score}%</span>` : ic('chev', 18)}</button>`;
  }).join('') + '</div>';
  show('SpeakFlow', h);
}

/* ---------- Màn hình: Luyện ---------- */
let lvl = 'l1';
const SEGS = [['l1', 'Cấp 1'], ['l2', 'Cấp 2'], ['it', 'IT'], ['pron', 'Phát âm']];
function viewPractice() {
  const row = (act, id, icn, t, sub, tag, done) => `<button class="item" data-act="${act}" data-id="${id}">${ic(icn)}<div class="t"><b>${esc(t)}</b><span>${esc(sub || '')}</span></div>${done ? `<span class="done">${ic('check', 20)}</span>` : ''}${tag ? `<span class="tag">${tag}</span>` : ''}${ic('chev', 18)}</button>`;
  const dialogs = g => DIALOGS.filter(d => d.group === g).map(d => row('dialog', d.id, 'chat', d.title, d.vi)).join('');
  const packs = (g, icn) => PACKS.filter(p => p.group === g).map(p => row('pack', p.id, icn, p.title, p.goal, p.items.length + ' câu', S.progress[p.id] && S.progress[p.id].done)).join('');
  const qa = lv => QA.filter(q => q.level === lv).map(q => row('qa', q.id, 'ear', q.title, 'Trả lời có gợi ý', q.qs.length + ' câu')).join('');
  const sec = (t, inner) => `<div class="sec">${t}</div><div class="list">${inner}</div>`;
  const due = dueIds().length;
  let h = `<div class="seg">${SEGS.map(s => `<button class="${s[0] === lvl ? 'on' : ''}" data-act="seg" data-lvl="${s[0]}">${s[1]}</button>`).join('')}</div>`;
  if (lvl === 'l1') h += sec('Hỏi đáp có gợi ý', qa('l1')) + sec('Hội thoại', dialogs('daily')) + sec('Nhại câu theo ngày', packs('day', 'mic'));
  else if (lvl === 'l2') h += `<div class="note">Cấp 2: kể chuyện quá khứ, kế hoạch, thói quen, hỏi lại, nối câu. Nên xong Cấp 1 trước.</div>` +
    sec('Hỏi đáp có gợi ý', qa('l2')) + sec('Hội thoại', dialogs('lv2')) + sec('Nhại câu theo chủ đề', packs('lv2', 'mic'));
  else if (lvl === 'it') h += sec('Hỏi đáp có gợi ý', qa('it')) + sec('Hội thoại', dialogs('it')) + sec('Nhại câu theo chủ đề', packs('it', 'code'));
  else h += `<div class="card"><h2>Kiểm tra phát âm</h2><div class="small">${S.check ? `Lần gần nhất: ${S.check.score}% (${S.check.date}).` : 'Nói thử 6 câu để biết âm nào cần luyện.'}</div>
    <button class="btn pri block" style="margin-top:10px" data-act="startCheck">${ic('mic')} ${S.check ? 'Kiểm tra lại' : 'Bắt đầu kiểm tra'}</button></div>` + sec('Luyện từng âm', packs('pron', 'wave'));
  h += `<div class="sec">Ôn tập</div><div class="list">
    <button class="item" data-act="review">${ic('redo')}<div class="t"><b>Ôn tập ngắt quãng</b><span>${due ? due + ' câu đến hạn' : 'Chưa có câu đến hạn'}</span></div>${ic('chev', 18)}</button>
    <button class="item" data-act="vocab">${ic('book')}<div class="t"><b>Cụm từ đã học</b><span>${Object.keys(S.srs).length} câu</span></div>${ic('chev', 18)}</button></div>`;
  show('Luyện', h);
}

/* ---------- Kiểm tra phát âm ---------- */
const TIPS = [
  { id: 'p1', name: 'âm th', test: w => /th/.test(w) },
  { id: 'p2', name: 'âm r', test: w => /^r/.test(w) },
  { id: 'p3', name: 'âm cuối s, t, d', test: w => w.length > 2 && /(s|ed|t|d)$/.test(w) },
  { id: 'p4', name: 'âm s và sh', test: w => /sh/.test(w) || /^s/.test(w) }
];
function startCheck() {
  const p = packById('chk');
  startPractice({ title: p.title, items: p.items, packId: p.id, kind: 'check' });
}
function checkSummary(p, avg) {
  const miss = p.missedAll || [];
  const tips = TIPS.map(t => ({ id: t.id, name: t.name, n: miss.filter(w => t.test(w)).length })).filter(t => t.n > 0).sort((a, b) => b.n - a.n).slice(0, 3);
  S.check = { score: avg, date: today(), tips: tips.map(t => ({ id: t.id, name: t.name })) };
  save();
  const selfRated = S.settings.mode === 'record' || !SR || forceRec;
  const advice = avg >= 80 ? 'Phát âm khá ổn. Bắt đầu Ngày 1 và luyện thêm các âm yếu khi rảnh.'
    : avg >= 50 ? 'Bạn nói được phần lớn. Nên luyện các âm yếu bên dưới 1-2 buổi rồi bắt đầu Ngày 1.'
      : 'Nên luyện các âm cơ bản vài buổi trước, nói chậm và rõ từng từ, rồi sang Ngày 1.';
  show('Kết quả kiểm tra',
    `<div class="card center pop"><div class="pct ${avg >= 70 ? 'ok' : 'bad'}">${avg}%</div><div class="verdict">${verdict(avg)}</div><div class="small">${advice}</div></div>
    ${selfRated ? '<div class="note">Bạn đang ở chế độ ghi âm tự chấm nên điểm phản ánh cách bạn tự đánh giá.</div>' : ''}
    ${tips.length ? `<div class="sec">Nên luyện trước</div><div class="list">${tips.map(t => `<button class="item" data-act="pack" data-id="${t.id}">${ic('wave')}<div class="t"><b>Luyện ${esc(t.name)}</b><span>Máy nghe sai ${t.n} từ</span></div>${ic('chev', 18)}</button>`).join('')}</div>` : '<div class="note">Không có âm nào sai nhiều. Tốt lắm.</div>'}
    <div class="row"><button class="btn pri block" data-act="exit">Về trang chính</button></div>`);
}

/* ---------- Hỏi đáp có gợi ý ---------- */
let Q = null;
function startQA(id) {
  leave();
  const set = QA.find(x => x.id === id);
  const me = Q = { set, i: 0, rec: false, stop: null, answered: 0, got: null };
  cleanup = () => { if (me.stop) me.stop(); if (Q === me) Q = null; };
  startTimer();
  drawQA();
}
function drawQA() {
  const q = Q.set.qs[Q.i];
  Q.rec = false; Q.got = null;
  show(Q.set.title,
    `<div class="prog"><i style="width:${Q.i / Q.set.qs.length * 100}%"></i></div><div class="small">Câu hỏi ${Q.i + 1}/${Q.set.qs.length}</div>
    <div class="chat"><div class="bub"><b>${esc(q.q)}</b><small>${esc(q.vi)}</small></div></div>
    <div class="row"><button class="btn ghost" data-act="qsay">${ic('speaker')} Nghe lại câu hỏi</button></div>
    <div class="card center"><div class="small">Gợi ý khung câu</div>
    <div class="chips">${q.frames.map(f => `<span class="chip">${esc(f)}</span>`).join('')}</div>
    <button class="btn ghost" data-act="qhint" id="hintb">Xem câu trả lời gợi ý</button><div id="sug"></div></div>
    <div id="res"></div>
    <div class="micwrap"><button class="mic" id="mic" data-act="qmic" aria-label="Trả lời">${ic('mic', 32)}</button>
    <div id="mstat" class="small">Bấm micro và trả lời bằng lời của bạn</div></div>
    <div class="row"><button class="btn ghost" data-act="qnext">Bỏ qua</button><button class="btn pri" id="nextb" data-act="qnext" hidden>Câu tiếp ${ic('chev', 18)}</button></div>`,
    exitPractice);
  speak(q.q);
}
function qaHint() {
  const q = Q.set.qs[Q.i];
  $('#sug').innerHTML = `<div class="list" style="margin-top:10px;text-align:left">${q.a.map((a, k) => `<button class="item" data-act="qhear" data-k="${k}">${ic('speaker')}<div class="t"><b>${esc(a[0])}</b><span>${esc(a[1])}</span></div></button>`).join('')}</div>
    <div class="small" style="margin-top:6px">Bấm để nghe, rồi tự nói theo hoặc đổi theo ý bạn.</div>`;
  $('#hintb').hidden = true;
}
async function qaMic() {
  const qq = Q; if (!qq) return;
  if (qq.rec) { if (qq.stop) qq.stop(); return; }
  try { speechSynthesis.cancel(); } catch (e) { /* */ }
  qq.rec = true; setMic(true);
  const idx = qq.i, q = qq.set.qs[idx];
  const t = micTurn({ maxMs: 25000, silenceMs: 3000 });
  qq.stop = t.stop;
  const r = await t.promise;
  if (Q !== qq || qq.i !== idx) return;
  qq.rec = false; setMic(false);
  if (r.kind === 'rec') {
    if (r.error) return stat(micError(r));
    $('#res').innerHTML = `<div class="res"><audio controls src="${URL.createObjectURL(r.blob)}"></audio>
      <div class="small">Nghe lại và tự đánh giá: bạn đã trả lời thành câu đầy đủ chưa?</div>
      <div class="row"><button class="btn" data-act="qself" data-v="1">Đã trả lời đủ câu</button><button class="btn" data-act="qself" data-v="0">Thử lại</button></div></div>`;
    return;
  }
  const msg = micError(r);
  if (msg) return stat(msg);
  const wc = r.text.split(/\s+/).filter(Boolean).length;
  const scs = q.a.map(a => score(a[0], r.text));
  const bi = scs.reduce((b, s, k) => s.pct > scs[b].pct ? k : b, 0), best = scs[bi];
  let h;
  if (best.pct >= 60) h = `<div class="verdict">Rất tốt! Gần với gợi ý: "${esc(q.a[bi][0])}"</div><div>${wordsHtml(best)}</div>`;
  else if (wc >= 3) h = `<div class="verdict">Câu trả lời đã được ghi nhận</div><div class="small">Bạn nói khác với gợi ý, không sao. Câu gợi ý gần nhất: "${esc(q.a[bi][0])}"</div>`;
  else h = `<div class="verdict">Câu hơi ngắn</div><div class="small">Hãy nói thành một câu đầy đủ, ví dụ: "${esc(q.a[0][0])}"</div>`;
  $('#res').innerHTML = `<div class="res pop">${h}<div class="heard">Máy nghe được: ${esc(r.text)}</div></div>`;
  qaCount(wc >= 3 || best.pct >= 60);
}
function qaCount(ok) {
  if (ok && !Q.got) { Q.got = 1; Q.answered++; dayLog().sent++; save(); }
  $('#nextb').hidden = false;
  stat('Bấm micro để trả lời lại, hoặc sang câu tiếp');
}
function qaNext() {
  Q.i++;
  if (Q.i >= Q.set.qs.length) {
    stopTimer();
    show('Hoàn thành', `<div class="card center pop"><div class="pct ok">${Q.answered}/${Q.set.qs.length}</div><div class="verdict">câu đã trả lời</div></div>
      <div class="row"><button class="btn block" data-act="qa" data-id="${Q.set.id}">${ic('redo')} Làm lại</button><button class="btn pri block" data-act="exit">Xong</button></div>`);
    return;
  }
  drawQA();
}

/* ---------- Engine nhại câu ---------- */
let P = null;
function startPractice(o) {
  leave();
  P = Object.assign({ i: 0, res: {}, state: 'idle', stop: null, counted: {} }, o);
  const me = P;
  cleanup = () => { if (me.stop) me.stop(); if (P === me) P = null; };
  startTimer();
  drawItem();
}
function exitPractice() { const t = curTab; setTab(t); }
function drawItem() {
  const it = P.items[P.i];
  P.state = 'idle'; P.cur = null;
  show(P.title,
    `<div class="prog"><i style="width:${P.i / P.items.length * 100}%"></i></div><div class="small">Câu ${P.i + 1}/${P.items.length}</div>
    <div class="card center"><div class="en">${esc(it.en)}</div><div class="vi">${esc(it.vi)}</div>
    <div class="row"><button class="btn ghost" data-act="say">${ic('speaker')} Nghe</button><button class="btn ghost" data-act="slow">${ic('slow')} Chậm</button></div></div>
    <div id="res"></div>
    <div class="micwrap"><button class="mic" id="mic" data-act="mic" aria-label="Nói">${ic('mic', 32)}</button>
    <div id="mstat" class="small">Nghe mẫu, rồi bấm micro và nói theo</div></div>
    <div class="row"><button class="btn ghost" data-act="skip">Bỏ qua</button><button class="btn pri" id="nextb" data-act="next" hidden>Tiếp ${ic('chev', 18)}</button></div>`,
    exitPractice);
  speak(it.en);
}
async function practiceMic() {
  const p = P; if (!p) return;
  if (p.state === 'rec') { if (p.stop) p.stop(); return; }
  try { speechSynthesis.cancel(); } catch (e) { /* */ }
  p.state = 'rec'; setMic(true);
  const idx = p.i;
  const t = micTurn({ maxMs: 20000, silenceMs: 2500 });
  p.stop = t.stop;
  const r = await t.promise;
  if (P !== p || p.i !== idx) return;
  p.state = 'idle'; setMic(false);
  const it = p.items[idx];
  if (r.kind === 'rec') return recResult(r, it);
  const msg = micError(r);
  if (msg) { stat(msg); return; }
  attemptDone(it, score(it.en, r.text), r.text);
}
function recResult(r, it) {
  if (r.error) { stat(micError(r)); return; }
  const url = URL.createObjectURL(r.blob);
  $('#res').innerHTML = `<div class="res"><audio controls src="${url}"></audio>
    <div class="small">Nghe lại giọng bạn, so với câu mẫu, rồi tự chấm.</div>
    <div class="row"><button class="btn" data-act="self" data-v="100">Giống mẫu</button><button class="btn" data-act="self" data-v="50">Cần luyện thêm</button></div></div>`;
  stat('Bấm Nghe để so với câu mẫu');
}
function attemptDone(it, sc, said) {
  const p = P; if (!p) return;
  const ok = sc.pct >= 70;
  noteWeak(sc);
  (p.missedAll = p.missedAll || []).push(...sc.missed);
  const first = !p.counted[it.id];
  if (ok && first) { p.counted[it.id] = 1; dayLog().sent++; }
  if (!p.res[it.id] || p.res[it.id] < sc.pct) p.res[it.id] = sc.pct;
  if (p.mode === 'review') { if (!p.reviewed) p.reviewed = {}; if (!p.reviewed[it.id]) { p.reviewed[it.id] = 1; srsUpdate(it.id, sc.pct, true); } }
  else srsUpdate(it.id, sc.pct, false);
  save();
  $('#res').innerHTML = `<div class="res pop"><div class="pct ${ok ? 'ok' : 'bad'}">${sc.pct}%</div><div class="verdict">${verdict(sc.pct)}</div><div>${wordsHtml(sc)}</div>
    ${said ? `<div class="heard">Máy nghe được: ${esc(said)}</div>` : ''}
    <div class="small" style="margin-top:6px">${sc.missed.length ? 'Bấm vào từ đỏ để nghe cách đọc. ' : ''}${ok ? 'Sang câu tiếp hoặc nói lại cho trôi hơn.' : 'Nghe lại mẫu rồi thử lần nữa.'}</div></div>`;
  stat('Bấm micro để nói lại');
  $('#nextb').hidden = false;
}
function practiceNext() {
  if (!P) return;
  P.i++;
  if (P.i >= P.items.length) return practiceSummary();
  drawItem();
}
function practiceSummary() {
  const p = P;
  const vals = p.items.map(it => p.res[it.id] || 0);
  const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  const weak = p.items.filter(it => (p.res[it.id] || 0) < 70);
  stopTimer();
  if (p.packId && p.mode !== 'review') {
    const old = S.progress[p.packId];
    S.progress[p.packId] = { done: true, score: Math.max(avg, old ? old.score : 0), lastDate: today() };
  }
  if (p.kind === 'check') return checkSummary(p, avg);
  save();
  const nx = p.next;
  show('Kết quả',
    `<div class="card center"><div class="pct ${avg >= 70 ? 'ok' : 'bad'}">${avg}%</div><div>Điểm trung bình ${p.items.length} câu</div></div>
    ${weak.length ? `<div class="sec">Nên luyện thêm</div><div class="list">${weak.map(it => `<button class="item" data-act="hear" data-id="${it.id}">${ic('speaker')}<div class="t"><b>${esc(it.en)}</b><span>${esc(it.vi)}</span></div></button>`).join('')}</div>` : '<div class="note">Tất cả câu đều đạt. Tốt lắm.</div>'}
    <div class="row">${nx ? `<button class="btn pri block" data-act="after">${esc(nx.label)}</button>` : ''}
    <button class="btn block" data-act="again">${ic('redo')} Làm lại</button>
    <button class="btn ghost block" data-act="exit">Xong</button></div>`);
}

/* ---------- Phiên trong ngày ---------- */
function startDayPack(id) {
  const p = packById(id);
  startPractice({ title: p.title, items: p.items, packId: p.id, next: { label: 'Tiếp: nói tự do 60 giây', fn: () => startTalk(p) } });
}
function startReview() {
  const ids = dueIds().slice(0, 10);
  if (!ids.length) { show('Ôn tập', '<div class="card center"><h2>Chưa có câu đến hạn</h2><div class="small">Học thêm bài mới, câu sẽ xuất hiện ở đây theo lịch ôn.</div></div>', exitPractice); return; }
  startPractice({ title: 'Ôn tập', items: ids.map(id => ALL[id]), mode: 'review' });
}

/* ---------- Nói tự do ---------- */
let T = null;
function startTalk(pack) {
  leave();
  const pr = pack.talk || { q: 'Talk about your day.', vi: 'Nói về một ngày của bạn.', frames: ['Today I ...'] };
  const me = T = { pack, pr, left: 60, text: '', running: false, stop: null, iv: null, startedAt: 0 };
  cleanup = () => { me.running = false; if (me.stop) me.stop(); clearInterval(me.iv); if (T === me) T = null; };
  startTimer();
  show('Nói tự do',
    `<div class="card center"><div class="en">${esc(pr.q)}</div><div class="vi">${esc(pr.vi)}</div>
    <div class="chips">${pr.frames.map(f => `<span class="chip">${esc(f)}</span>`).join('')}</div></div>
    <div class="timer" id="tm">60</div>
    <div class="micwrap"><button class="mic" id="mic" data-act="talkmic" aria-label="Nói">${ic('mic', 32)}</button>
    <div id="mstat" class="small">Bấm micro và nói liên tục 60 giây. Đừng dừng để sửa lỗi.</div></div>
    <div id="live" class="heard center"></div><div id="res"></div>`, exitPractice);
}
async function talkMic() {
  const t = T; if (!t) return;
  if (t.running) { t.running = false; if (t.stop) t.stop(); return; }
  t.running = true; t.left = 60; t.text = ''; t.startedAt = Date.now(); t.blob = null;
  $('#res').innerHTML = ''; setMic(true);
  $('#tm').textContent = t.left;
  clearInterval(t.iv);
  t.iv = setInterval(() => {
    t.left--; const e = $('#tm'); if (e) e.textContent = Math.max(0, t.left);
    if (t.left <= 0) { t.running = false; if (t.stop) t.stop(); }
  }, 1000);
  stat('Đang nói... bấm lần nữa để kết thúc');
  let errMsg = '';
  while (t.running && T === t) {
    const turn = micTurn({ continuous: true, maxMs: 60000, onText: x => { const e = $('#live'); if (e) e.textContent = (t.text + ' ' + x).trim(); } });
    t.stop = turn.stop;
    const r = await turn.promise;
    if (T !== t) return;
    if (r.kind === 'rec') { t.blob = r.blob; if (r.error) errMsg = micError(r); t.running = false; break; }
    if (r.text) t.text = (t.text + ' ' + r.text).trim();
    if (r.error && r.error !== 'no-speech') { errMsg = micError(r); t.running = false; break; }
    if (!r.text && r.error === 'no-speech' && t.left <= 0) break;
  }
  clearInterval(t.iv); setMic(false);
  if (T !== t) return;
  const sec = Math.max(1, Math.round((Date.now() - t.startedAt) / 1000));
  const wc = t.text ? t.text.split(/\s+/).length : 0;
  dayLog().words += wc; save();
  const pk = t.pack;
  let h = `<div class="res">`;
  if (errMsg) h += `<div class="warn">${esc(errMsg)}</div>`;
  if (t.blob) h += `<audio controls src="${URL.createObjectURL(t.blob)}"></audio><div class="small">Nghe lại và tự đánh giá: có nói liền mạch không?</div>`;
  else h += `<div class="stats"><div class="stat"><b>${wc}</b><span>từ</span></div><div class="stat"><b>${sec}s</b><span>thời gian</span></div><div class="stat"><b>${Math.round(wc / sec * 60)}</b><span>từ/phút</span></div></div>
    <div class="heard">${esc(t.text || 'Không nhận được lời nói.')}</div>`;
  h += `<div class="row"><button class="btn" data-act="talkagain">${ic('redo')} Nói lại</button>
    <button class="btn pri" data-act="talkdone">Hoàn thành</button></div></div>`;
  $('#res').innerHTML = h;
  stat('');
  void pk;
}
function talkDone() {
  const t = T; if (!t) return;
  const pk = t.pack;
  if (pk.group === 'day') {
    const old = S.progress[pk.id] || {};
    S.progress[pk.id] = { done: true, score: old.score || 0, lastDate: today() };
    save();
  }
  setTab('home');
}

/* ---------- Hội thoại kịch bản ---------- */
let D = null;
function startDialog(id) {
  leave();
  const dlg = DIALOGS.find(x => x.id === id);
  const me = D = { dlg, i: 0, hist: [], scores: [], stop: null, hide: false, dead: false };
  cleanup = () => { me.dead = true; if (me.stop) me.stop(); if (D === me) D = null; };
  startTimer();
  stepDialog();
}
function chatHtml(d) {
  return `<div class="chat">${d.hist.map(b => `<div class="bub ${b.me ? 'me' : ''}">${esc(b.t)}${b.vi ? `<small>${esc(b.vi)}</small>` : ''}</div>`).join('')}</div>`;
}
function stepDialog() {
  const d = D; if (!d || d.dead) return;
  if (d.i >= d.dlg.turns.length) return dialogEnd();
  const t = d.dlg.turns[d.i], idx = d.i;
  if (t.a) {
    d.hist.push({ t: t.a });
    show(d.dlg.title, chatHtml(d) + `<div class="note center">${ic('ear', 18)} Đối tác đang nói... hãy nghe</div>`, exitPractice);
    window.scrollTo(0, 0);
    speak(t.a).then(() => setTimeout(() => { if (D === d && !d.dead && d.i === idx) { d.i++; stepDialog(); } }, 350));
  } else {
    const alts = [t.me].concat(t.alts || []);
    d.alts = alts; d.tries = 0;
    show(d.dlg.title, chatHtml(d) +
      `<div class="card center"><div class="small">Lượt của bạn. Trả lời:</div>
      <div id="hint">${d.hide ? '<div class="small">Gợi ý đang ẩn</div>' : `<div class="en">${esc(t.me)}</div><div class="vi">${esc(t.vi || '')}</div>`}</div>
      <div class="row"><button class="btn ghost" data-act="dhint">${d.hide ? 'Hiện gợi ý' : 'Ẩn gợi ý'}</button>
      <button class="btn ghost" data-act="dsay">${ic('speaker')} Nghe mẫu</button></div></div>
      <div id="res"></div>
      <div class="micwrap"><button class="mic" id="mic" data-act="dmic" aria-label="Nói">${ic('mic', 32)}</button>
      <div id="mstat" class="small">Bấm micro và trả lời</div></div>
      <div class="row"><button class="btn ghost" data-act="dskip">Bỏ qua lượt này</button><button class="btn pri" id="nextb" data-act="dnext" hidden>Tiếp ${ic('chev', 18)}</button></div>`,
      exitPractice);
  }
}
async function dialogMic() {
  const d = D; if (!d) return;
  if (d.rec) { if (d.stop) d.stop(); return; }
  try { speechSynthesis.cancel(); } catch (e) { /* */ }
  d.rec = true; setMic(true);
  const idx = d.i;
  const t = micTurn({ maxMs: 20000, silenceMs: 2500 });
  d.stop = t.stop;
  const r = await t.promise;
  if (D !== d || d.i !== idx) return;
  d.rec = false; setMic(false);
  const turn = d.dlg.turns[idx];
  if (r.kind === 'rec') {
    if (r.error) return stat(micError(r));
    $('#res').innerHTML = `<div class="res"><audio controls src="${URL.createObjectURL(r.blob)}"></audio>
      <div class="row"><button class="btn" data-act="dself" data-v="100">Đúng ý, tiếp tục</button><button class="btn" data-act="dself" data-v="40">Thử lại</button></div></div>`;
    return;
  }
  const msg = micError(r);
  if (msg) return stat(msg);
  const sc = bestScore(d.alts, r.text);
  noteWeak(sc);
  d.tries++;
  const ok = sc.pct >= 60;
  $('#res').innerHTML = `<div class="res"><div class="pct ${ok ? 'ok' : 'bad'}">${sc.pct}%</div><div>${wordsHtml(sc)}</div>
    <div class="heard">Máy nghe được: ${esc(r.text)}</div></div>`;
  if (ok) { d.last = { pct: sc.pct, said: r.text }; $('#nextb').hidden = false; stat('Tốt. Bấm Tiếp để nghe đối tác trả lời'); }
  else stat('Chưa khớp. Thử nói lại.');
}
function dialogAccept(pct, said) {
  const d = D; if (!d) return;
  const turn = d.dlg.turns[d.i];
  d.scores.push(pct);
  d.hist.push({ t: said || turn.me, me: true });
  if (pct > 0) dayLog().sent++;
  save();
  d.i++; stepDialog();
}
function dialogEnd() {
  const d = D;
  stopTimer();
  const avg = d.scores.length ? Math.round(d.scores.reduce((a, b) => a + b, 0) / d.scores.length) : 0;
  show('Kết thúc hội thoại', chatHtml(d) +
    `<div class="card center"><div class="pct ${avg >= 70 ? 'ok' : 'bad'}">${avg}%</div><div>Điểm hội thoại</div></div>
    <div class="row"><button class="btn block" data-act="dagain" data-id="${d.dlg.id}">${ic('redo')} Nói lại</button>
    <button class="btn pri block" data-act="exit">Xong</button></div>`);
}

/* ---------- Từ vựng ---------- */
function viewVocab() {
  const ids = Object.keys(S.srs).filter(id => ALL[id]);
  const h = ids.length
    ? `<div class="small" style="margin:6px 4px">Bấm vào câu để nghe lại. Số hộp càng cao là càng nhớ lâu.</div><div class="list">` +
      ids.map(id => `<button class="item" data-act="hear" data-id="${id}"><div class="t"><b>${esc(ALL[id].en)}</b><span>${esc(ALL[id].vi)}</span></div><span class="tag">hộp ${S.srs[id].box}</span></button>`).join('') + '</div>'
    : '<div class="card center"><h2>Chưa có câu nào</h2><div class="small">Nói đạt từ 70% trở lên, câu sẽ được thêm vào đây.</div></div>';
  show('Cụm từ đã học', h, () => setTab('practice'));
}

/* ---------- Tiến độ ---------- */
function viewProgress() {
  const goal = S.settings.goal, days = [];
  for (let i = 6; i >= 0; i--) { const k = addDays(today(), -i); days.push({ k, m: Math.round((S.log[k] ? S.log[k].sec : 0) / 60), s: S.log[k] ? S.log[k].sent : 0 }); }
  const mx = Math.max(goal, ...days.map(d => d.m), 1);
  const W = 320, H = 130, bw = 28, gap = (W - bw * 7) / 8, base = 105;
  const names = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const bars = days.map((d, i) => {
    const x = gap + i * (bw + gap), hh = d.m / mx * 90;
    return `<rect x="${x}" y="${base - hh}" width="${bw}" height="${Math.max(hh, 1)}" rx="4" fill="var(--pri)"/>
      <text x="${x + bw / 2}" y="${base - hh - 4}" text-anchor="middle">${d.m || ''}</text>
      <text x="${x + bw / 2}" y="122" text-anchor="middle">${names[new Date(d.k + 'T00:00:00').getDay()]}</text>`;
  }).join('');
  const gy = base - goal / mx * 90;
  const totalSec = Object.values(S.log).reduce((a, l) => a + (l.sec || 0), 0);
  const totalSent = Object.values(S.log).reduce((a, l) => a + (l.sent || 0), 0);
  const doneDays = DAYS.filter(p => S.progress[p.id] && S.progress[p.id].done).length;
  const weak = Object.entries(S.weak).sort((a, b) => b[1] - a[1]).slice(0, 10);
  let h = `<div class="stats">
    <div class="stat"><b>${streak()}</b><span>ngày liên tiếp</span></div>
    <div class="stat"><b>${Math.round(totalSec / 60)}</b><span>tổng phút nói</span></div>
    <div class="stat"><b>${totalSent}</b><span>tổng số câu</span></div></div>
    <div class="card"><b>Phút luyện 7 ngày qua</b>
    <svg class="chart" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Biểu đồ phút luyện 7 ngày">
    <line x1="0" x2="${W}" y1="${gy}" y2="${gy}" stroke="var(--line)" stroke-dasharray="4 4"/>${bars}</svg>
    <div class="small">Đường nét đứt là mục tiêu ${goal} phút mỗi ngày.</div></div>
    <div class="card"><b>Lộ trình 7 ngày: ${doneDays}/7</b><div class="prog"><i style="width:${doneDays / 7 * 100}%"></i></div></div>`;
  h += `<div class="sec">Từ hay nói sai</div>`;
  h += weak.length
    ? `<div class="card"><div class="chips">${weak.map(([w, n]) => `<span class="chip" data-act="sayw" data-w="${esc(w)}">${esc(w)} (${n})</span>`).join('')}</div><div class="small center">Bấm vào từ để nghe phát âm mẫu.</div></div>`
    : '<div class="card small center">Chưa có dữ liệu. Luyện vài câu rồi quay lại.</div>';
  if (!S.lastBackup || Date.now() - S.lastBackup > 7 * 864e5)
    h += `<div class="note">Bạn chưa sao lưu dữ liệu trong 7 ngày. Vào Cài đặt để xuất file sao lưu.</div>`;
  show('Tiến độ', h);
}

/* ---------- Cài đặt ---------- */
function viewSettings() {
  const s = S.settings;
  const vopts = voices.map(v => `<option value="${esc(v.name)}" ${v.name === s.voice ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('');
  const h = `<div class="sec">Giọng đọc</div><div class="list">
    <div class="field"><label>Giọng</label><select data-set="accent"><option value="en-US" ${s.accent === 'en-US' ? 'selected' : ''}>Anh-Mỹ</option><option value="en-GB" ${s.accent === 'en-GB' ? 'selected' : ''}>Anh-Anh</option></select></div>
    <div class="field"><label>Giọng cụ thể</label><select data-set="voice"><option value="">Tự chọn</option>${vopts}</select></div>
    <div class="field"><label>Tốc độ <span class="small" id="rv">${s.rate}</span></label><input type="range" min="0.5" max="1.1" step="0.05" value="${s.rate}" data-set="rate"></div>
    <div class="field"><label>Thử giọng</label><button class="btn" data-act="testvoice">${ic('speaker')} Nghe</button></div></div>
    <div class="sec">Nhận dạng giọng nói</div><div class="list">
    <div class="field"><label>Chế độ</label><select data-set="mode"><option value="auto" ${s.mode === 'auto' ? 'selected' : ''}>Tự động nhận dạng</option><option value="record" ${s.mode === 'record' ? 'selected' : ''}>Chỉ ghi âm, tự chấm</option></select></div>
    <div class="field"><label>Kiểm tra</label><button class="btn" data-act="testmic">Kiểm tra micro</button></div></div>
    <div id="micinfo"></div>
    <div class="sec">Mục tiêu và giao diện</div><div class="list">
    <div class="field"><label>Mục tiêu mỗi ngày (phút)</label><input type="number" min="5" max="120" value="${s.goal}" data-set="goal" style="width:80px"></div>
    <div class="field"><label>Chế độ tối</label><input type="checkbox" ${s.dark ? 'checked' : ''} data-set="dark" style="width:24px;height:24px"></div>
    <div class="field"><label>Tông màu</label><input type="range" min="0" max="360" value="${s.hue}" data-set="hue"></div></div>
    <div class="sec">Dữ liệu</div><div class="list">
    <div class="field"><label>Sao lưu ra file JSON</label><button class="btn" data-act="export">Xuất</button></div>
    <div class="field"><label>Khôi phục từ file</label><button class="btn" data-act="import">Nhập</button></div>
    <div class="field"><label>Xóa toàn bộ tiến độ</label><button class="btn" data-act="reset">Xóa</button></div></div>
    <div class="small center" style="margin-top:14px">Chấm điểm dựa trên việc so khớp chữ máy nhận được với câu mẫu, không phải chấm âm vị.<br>Nhận dạng giọng nói có thể cần mạng.</div>
    <div class="sec">Cài app lên màn hình chính</div>
    <div class="note">iPhone: mở bằng Safari, bấm Chia sẻ, chọn Thêm vào Màn hình chính.<br>Android: mở bằng Chrome, bấm menu, chọn Cài đặt ứng dụng.</div>`;
  show('Cài đặt', h);
}
function exportData() {
  S.lastBackup = Date.now(); save();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }));
  a.download = `english-backup-${today()}.json`;
  a.click();
}

/* ---------- Sự kiện ---------- */
const acts = {
  back: () => { if (backFn) { stopAll(); backFn(); } },
  startDay: d => startDayPack(d.id),
  startCheck: () => startCheck(),
  goPractice: d => { lvl = d.lvl; setTab('practice'); },
  seg: d => { lvl = d.lvl; viewPractice(); },
  qa: d => startQA(d.id),
  qsay: () => Q && speak(Q.set.qs[Q.i].q),
  qhint: () => Q && qaHint(),
  qhear: d => Q && speak(Q.set.qs[Q.i].a[+d.k][0]),
  qmic: () => qaMic(),
  qnext: () => Q && qaNext(),
  qself: d => { if (!Q) return; if (+d.v) { qaCount(true); $('#res').innerHTML = ''; } else { $('#res').innerHTML = ''; stat('Bấm micro để thử lại'); } },
  pack: d => { const p = packById(d.id); startPractice({ title: p.title, items: p.items, packId: p.id, next: p.talk ? { label: 'Tiếp: nói tự do 60 giây', fn: () => startTalk(p) } : null }); },
  review: () => startReview(),
  vocab: () => { leave(); viewVocab(); },
  dialog: d => startDialog(d.id),
  dagain: d => startDialog(d.id),
  say: () => P && speak(P.items[P.i].en),
  slow: () => P && speak(P.items[P.i].en, 0.6),
  mic: () => practiceMic(),
  skip: () => practiceNext(),
  next: () => practiceNext(),
  self: d => { if (!P) return; attemptDone(P.items[P.i], { pct: +d.v, tokens: P.items[P.i].en.split(/\s+/).map(t => ({ t, ok: +d.v >= 70 })), missed: [] }, ''); },
  hear: d => speak(ALL[d.id].en),
  sayw: d => speak(d.w, 0.7),
  after: () => { if (P && P.next) { const f = P.next.fn; f(); } },
  again: () => { if (P) { const o = P; startPractice({ title: o.title, items: o.items, packId: o.packId, mode: o.mode, next: o.next, kind: o.kind }); } },
  exit: () => setTab(curTab),
  talkmic: () => talkMic(),
  talkagain: () => { if (T) startTalk(T.pack); },
  talkdone: () => talkDone(),
  dmic: () => dialogMic(),
  dsay: () => D && speak(D.dlg.turns[D.i].me),
  dhint: () => { if (D) { D.hide = !D.hide; const keep = D.i; D.i = keep; redrawDialogTurn(); } },
  dskip: () => D && dialogAccept(0, D.dlg.turns[D.i].me),
  dnext: () => D && D.last && dialogAccept(D.last.pct, D.last.said),
  dself: d => { if (!D) return; if (+d.v >= 70) dialogAccept(100, D.dlg.turns[D.i].me); else { $('#res').innerHTML = ''; stat('Bấm micro để thử lại'); } },
  testvoice: () => speak('Hello, I am your English speaking partner.'),
  testmic: async () => {
    const e = $('#micinfo');
    e.innerHTML = `<div class="note">Nhận dạng giọng nói: ${SR ? 'có hỗ trợ' : 'không hỗ trợ trên máy này'}. Ghi âm: ${window.MediaRecorder ? 'có hỗ trợ' : 'không hỗ trợ'}. Giọng đọc: ${voices.length} giọng tiếng Anh.</div><div class="note" id="mt">Hãy nói một câu...</div>`;
    const r = await micTurn({ maxMs: 6000 }).promise;
    const m = $('#mt'); if (!m) return;
    m.textContent = r.kind === 'rec' ? (r.error ? micError(r) : 'Đã ghi âm được.') : (micError(r) || 'Nghe được: ' + r.text);
  },
  micstop: () => { if (T && T.running) T.running = false; if (activeStop) activeStop(); },
  export: () => exportData(),
  import: () => $('#file').click(),
  reset: () => { if (confirm('Xóa toàn bộ tiến độ và cài đặt? Không thể hoàn tác.')) { S = defState(); save(); applyTheme(); viewSettings(); } }
};
function redrawDialogTurn() {
  const d = D, t = d.dlg.turns[d.i];
  const e = $('#hint'); if (!e) return;
  e.innerHTML = d.hide ? '<div class="small">Gợi ý đang ẩn</div>' : `<div class="en">${esc(t.me)}</div><div class="vi">${esc(t.vi || '')}</div>`;
  const b = document.querySelector('[data-act="dhint"]'); if (b) b.textContent = d.hide ? 'Hiện gợi ý' : 'Ẩn gợi ý';
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (t && acts[t.dataset.act]) acts[t.dataset.act](t.dataset, t);
});
document.addEventListener('input', e => {
  const k = e.target.dataset && e.target.dataset.set; if (!k) return;
  let v = e.target.type === 'checkbox' ? (e.target.checked ? 1 : 0) : e.target.value;
  if (['rate', 'hue', 'goal'].includes(k)) v = +v || (k === 'hue' ? 0 : S.settings[k]);
  S.settings[k] = v;
  if (k === 'rate') { const r = $('#rv'); if (r) r.textContent = v; }
  if (k === 'mode') forceRec = false;
  save(); applyTheme();
});
$('#file').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const o = JSON.parse(rd.result);
      if (!o || typeof o !== 'object' || !o.settings) throw new Error('sai định dạng');
      if (!confirm('Nhập dữ liệu sẽ ghi đè dữ liệu hiện tại. Tiếp tục?')) return;
      localStorage.setItem(LS, JSON.stringify(o)); S = loadState(); applyTheme(); viewSettings();
    } catch (err) { alert('File không hợp lệ: ' + err.message); }
  };
  rd.readAsText(f); e.target.value = '';
});
document.querySelectorAll('#nav button').forEach(b => {
  const t = b.dataset.tab;
  const meta = { home: ['home', 'Hôm nay'], practice: ['mic', 'Luyện'], progress: ['chart', 'Tiến độ'], settings: ['gear', 'Cài đặt'] }[t];
  b.innerHTML = ic(meta[0], 24) + `<span>${meta[1]}</span>`;
  b.addEventListener('click', () => setTab(t));
});
$('#back').innerHTML = ic('back', 24);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

/* ---------- Khởi động ---------- */
applyTheme();
setTab('home');
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
