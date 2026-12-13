// =============================================================
//  Говори! — app para aprender ucraniano
// =============================================================
(() => {
"use strict";
const app = document.getElementById("app");
const KEY = "govory-v1";

// ---------- utilitários ----------
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const uniq = a => [...new Set(a)];
const dstr = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => dstr(new Date());
const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return dstr(d); };
const daysBetween = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5);

// ---------- estado ----------
const def = () => ({ srs:{}, units:{}, themes:{}, alpha:{}, xp:0, streak:{last:null, count:0}, start:today(), translit:true, gender:"m", history:{}, exams:{}, reads:{}, theme:"auto" });
let S;
try { S = Object.assign(def(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { S = def(); }
const save = (noSync) => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (!noSync && window.__schedulePush) window.__schedulePush(); };

function gainXP(n) {
  S.xp += n;
  const t = today();
  S.history[t] = (S.history[t] || 0) + n;
  if (S.streak.last !== t) {
    S.streak.count = (S.streak.last && daysBetween(S.streak.last, t) === 1) ? S.streak.count + 1 : 1;
    S.streak.last = t;
  }
  save();
}
const streakNow = () => (S.streak.last && daysBetween(S.streak.last, today()) <= 1) ? S.streak.count : 0;

// ---------- tema claro / escuro ----------
const darkMQ = matchMedia("(prefers-color-scheme: dark)");
const THEME_ICON = { auto:"🌓", light:"☀️", dark:"🌙" };
const THEME_NAME = { auto:"Automático", light:"Claro", dark:"Escuro" };
function applyTheme() {
  const t = S.theme || "auto";
  const dark = t === "dark" || (t === "auto" && darkMQ.matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const b = document.getElementById("themeBtn");
  if (b) { b.textContent = THEME_ICON[t]; b.title = "Tema: " + THEME_NAME[t]; }
}
function setTheme(t) { S.theme = t; save(); applyTheme(); }
darkMQ.addEventListener?.("change", applyTheme);
document.getElementById("themeBtn")?.addEventListener("click", () => {
  const order = ["auto", "light", "dark"];
  const t = order[(order.indexOf(S.theme || "auto") + 1) % 3];
  setTheme(t); toast("Tema: " + THEME_NAME[t]);
});
applyTheme();

// ---------- vocabulário global ----------
const ALL = [];
const PT = {};
UNITS.forEach(u => u.vocab.forEach(v => { if (!PT[v[0]]) { PT[v[0]] = v[1]; ALL.push(v); } }));
THEMES.forEach(t => t.words.forEach(v => { if (!PT[v[0]]) { PT[v[0]] = v[1]; ALL.push(v); } }));
const ALL_SENT = [];
UNITS.forEach(u => u.sentences.forEach(s => ALL_SENT.push({ uk:s[0], pt:s[1], level:u.level, unit:u.id })));

// ---------- SRS (repetição espaçada) ----------
const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120];
function addCards(list) {
  list.forEach(([uk]) => { if (!S.srs[uk]) S.srs[uk] = { b:0, due:today() }; });
  save();
}
function grade(uk, q) { // q: 0 errei, 1 difícil, 2 sabia
  const c = S.srs[uk] || (S.srs[uk] = { b:0, due:today() });
  if (q === 0) c.b = 0; else if (q === 2) c.b = Math.min(c.b + 1, INTERVALS.length - 1);
  c.due = addDays(today(), q === 0 ? 0 : Math.max(1, INTERVALS[c.b]));
  c.t = Date.now();
  save();
}
const dueCards = () => Object.keys(S.srs).filter(k => PT[k] && S.srs[k].due <= today());
const learnedCount = () => Object.keys(S.srs).length;
const masteredCount = () => Object.values(S.srs).filter(c => c.b >= 4).length;

// ---------- transliteração (sistema oficial ucraniano) ----------
const TR = {"а":"a","б":"b","в":"v","г":"h","ґ":"g","д":"d","е":"e","є":["ye","ie"],"ж":"zh","з":"z","и":"y","і":"i","ї":["yi","i"],"й":["y","i"],"к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"kh","ц":"ts","ч":"ch","ш":"sh","щ":"shch","ь":"","ю":["yu","iu"],"я":["ya","ia"],"'":"","’":"","ʼ":""};
function translit(s) {
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i], low = ch.toLowerCase(), prev = s[i - 1];
    let t = TR[low];
    if (t === undefined) { out += ch; continue; }
    const initial = !prev || /[\s\-.,!?—"«(/]/.test(prev);
    if (Array.isArray(t)) t = initial ? t[0] : t[1];
    if (low === "г" && prev && prev.toLowerCase() === "з") t = "gh";
    if (ch !== low && t) t = t[0].toUpperCase() + t.slice(1);
    out += t;
  }
  return out;
}
const tl = s => S.translit ? `<span class="tl">${esc(translit(s))}</span>` : "";

// ---------- voz (TTS) ----------
let ukVoice = null;
function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  const vs = speechSynthesis.getVoices();
  const had = !!ukVoice;
  ukVoice = vs.find(v => /^uk([-_]|$)/i.test(v.lang)) || vs.find(v => /ukrain|україн/i.test(v.name)) || null;
  // se a página de progresso estiver aberta, atualiza o aviso da voz
  if (!had && ukVoice && location.hash.startsWith("#/progresso")) router();
}
if ("speechSynthesis" in window) {
  loadVoices();
  speechSynthesis.addEventListener ? speechSynthesis.addEventListener("voiceschanged", loadVoices) : (speechSynthesis.onvoiceschanged = loadVoices);
  // no Android as vozes chegam com atraso: tenta de novo durante uns segundos
  let tries = 0; const iv = setInterval(() => { loadVoices(); if (ukVoice || ++tries > 10) clearInterval(iv); }, 500);
}
function say(text, rate) {
  if (!("speechSynthesis" in window)) return toast("O teu navegador não suporta voz.");
  if (!ukVoice) loadVoices();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "uk-UA"; if (ukVoice) u.voice = ukVoice;
  u.rate = rate || 0.85;
  speechSynthesis.speak(u);
}
const sayBtn = (t, cls = "") => `<button class="say ${cls}" data-say="${esc(t)}" aria-label="Ouvir" title="Ouvir">🔊</button>`;
const slowBtn = t => `<button class="say" data-say="${esc(t)}" data-rate="0.55" aria-label="Ouvir devagar" title="Devagar">🐢</button>`;

// ---------- reconhecimento de voz ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen(onResult, onEnd) {
  const r = new SR();
  r.lang = "uk-UA"; r.interimResults = false; r.maxAlternatives = 5;
  r.onresult = e => onResult(Array.from(e.results[0]).map(a => a.transcript));
  r.onerror = e => { toast(e.error === "not-allowed" ? "Permite o acesso ao microfone." : "Não percebi. Tenta outra vez."); onEnd && onEnd(); };
  r.onend = () => onEnd && onEnd();
  r.start();
  return r;
}

// ---------- comparação de respostas ----------
const norm = s => s.toLowerCase().replace(/[’ʼ`´]/g, "'").replace(/ё/g, "е").replace(/[.,!?;:«»"()…]/g, " ").replace(/\s[—–-]\s/g, " ").replace(/\s+/g, " ").trim();
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let p = Array.from({length:n + 1}, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
}
function check(given, target) {
  const g = norm(given), t = norm(target);
  if (g === t) return "ok";
  const d = lev(g, t);
  if (t.length > 4 && d <= Math.max(1, Math.floor(t.length / 12))) return "almost";
  return "no";
}
const similarity = (a, b) => { const x = norm(a), y = norm(b); return Math.max(0, 1 - lev(x, y) / Math.max(x.length, y.length, 1)); };

// ---------- toast ----------
function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.classList.add("show"), 10);
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 2600);
}

// ---------- eventos globais ----------
document.addEventListener("click", e => {
  const b = e.target.closest("[data-say]");
  if (b) { e.preventDefault(); say(b.dataset.say, b.dataset.rate ? +b.dataset.rate : undefined); }
});

// ---------- teclado cirílico ----------
const KB = ["й ц у к е н г ш щ з х ї", "ф і в а п р о л д ж є ґ", "я ч с м и т ь б ю '"];
function keyboardHTML() {
  return `<div class="kb hidden">${KB.map(r => `<div class="kb-row">${r.split(" ").map(k => `<button type="button" class="key" data-k="${k}">${k}</button>`).join("")}</div>`).join("")}
  <div class="kb-row"><button type="button" class="key wide" data-k="⇧">⇧</button><button type="button" class="key space" data-k=" ">espaço</button><button type="button" class="key wide" data-k="⌫">⌫</button></div></div>`;
}
function bindKeyboard(root, input) {
  const kb = root.querySelector(".kb"); if (!kb) return;
  let shift = false;
  root.querySelector(".kb-toggle")?.addEventListener("click", () => kb.classList.toggle("hidden"));
  kb.addEventListener("mousedown", e => e.preventDefault());
  kb.addEventListener("click", e => {
    const k = e.target.closest(".key"); if (!k) return;
    const v = k.dataset.k, s = input.selectionStart ?? input.value.length, en = input.selectionEnd ?? s;
    if (v === "⇧") { shift = !shift; k.classList.toggle("on", shift); kb.querySelectorAll(".key[data-k]").forEach(x => { if (x.dataset.k.length === 1 && x.dataset.k !== " ") x.textContent = shift ? x.dataset.k.toUpperCase() : x.dataset.k; }); return; }
    if (v === "⌫") { if (s === en && s > 0) { input.value = input.value.slice(0, s - 1) + input.value.slice(en); input.setSelectionRange(s - 1, s - 1); } else { input.value = input.value.slice(0, s) + input.value.slice(en); input.setSelectionRange(s, s); } input.focus(); return; }
    const ch = shift ? v.toUpperCase() : v;
    input.value = input.value.slice(0, s) + ch + input.value.slice(en);
    input.setSelectionRange(s + 1, s + 1); input.focus();
    if (shift) kb.querySelector('[data-k="⇧"]').click();
  });
}

// =============================================================
//  MOTOR DE EXERCÍCIOS
// =============================================================
// tipos: mc, listen, type, order, dictation, speak
function mcVocab(item, pool, dir) {
  const others = pick(pool.filter(x => x[0] !== item[0] && x[1] !== item[1]), 3);
  if (dir === "uk") return { type:"mc", q:"O que significa?", uk:item[0], answer:item[1], options:shuffle([item[1], ...others.map(o => o[1])]), card:item[0] };
  return { type:"mc", q:`Como se diz «${item[1]}»?`, answer:item[0], options:shuffle([item[0], ...others.map(o => o[0])]), ukOptions:true, card:item[0] };
}
function listenVocab(item, pool) {
  const others = pick(pool.filter(x => x[0] !== item[0] && x[1] !== item[1]), 3);
  return { type:"listen", q:"Ouve e escolhe o significado", audio:item[0], answer:item[1], options:shuffle([item[1], ...others.map(o => o[1])]), card:item[0] };
}
const typeVocab = item => ({ type:"type", q:`Escreve em ucraniano: «${item[1]}»`, answer:item[0], card:item[0] });
const orderSent = s => { const toks = s.uk.split(" "); return { type:"order", q:`Ordena: «${s.pt}»`, answer:s.uk, tokens:shuffle(toks.map((t, i) => ({t, i}))) }; };
const typeSent = s => ({ type:"type", q:`Traduz: «${s.pt}»`, answer:s.uk });
const dictSent = s => ({ type:"dictation", q:"Ouve e escreve o que ouves", answer:s.uk, pt:s.pt });
const speakSent = s => ({ type:"speak", q:"Lê em voz alta", answer:s.uk, pt:s.pt });
function clozeQ(g) {
  return { type:"mc", q:"Completa a frase", uk:g[0], answer:g[1], options:shuffle(g[2].slice()), ukOptions:true, full:g[0].replace("___", g[1]) };
}
function sentMC(s, pool) {
  const others = pick(pool.filter(x => x.pt !== s.pt), 3);
  return { type:"mc", q:"O que significa esta frase?", uk:s.uk, answer:s.pt, options:shuffle([s.pt, ...others.map(o => o.pt)]) };
}
function conjQ(v) {
  const i = Math.floor(Math.random() * 6);
  const opts = shuffle(uniq([v.forms[i], ...shuffle(v.forms.filter(f => f !== v.forms[i]))]).slice(0, 4));
  return { type:"mc", q:`Conjuga: ${v.inf} (${v.pt})`, uk:`${PRON[i]} ___`, answer:v.forms[i], options:opts, ukOptions:true };
}

function runQuiz(questions, opts) {
  let i = 0, correct = 0, mistakes = [];
  const total = questions.length;
  function next() {
    if (i >= total) return finish();
    const q = questions[i];
    const pct = Math.round(i / total * 100);
    app.innerHTML = `<div class="quiz">
      <div class="quiz-top"><button class="btn ghost small" id="qx">✕</button><div class="bar"><div style="width:${pct}%"></div></div><span class="muted">${i + 1}/${total}</span></div>
      <h3 class="qtitle">${esc(q.q)}</h3><div id="qbody"></div><div id="fb"></div></div>`;
    document.getElementById("qx").onclick = () => { if (confirm("Sair do exercício?")) opts.onExit ? opts.onExit() : history.back(); };
    render(q);
  }
  function feedback(ok, q, note) {
    if (ok) correct++; else mistakes.push(q);
    if (q.card) grade(q.card, ok ? 2 : 0);
    const fb = document.getElementById("fb");
    if (q.full) { const f = q.full; fb.innerHTML = ""; setTimeout(() => { const d = document.createElement("div"); d.className = "full-sent"; d.innerHTML = `<span class="uk">${esc(f)}</span> ${sayBtn(f)}`; document.querySelector(".feedback")?.prepend(d); say(f); }, 0); }
    fb.innerHTML = `<div class="feedback ${ok ? "good" : "bad"}">
      <div><b>${ok ? (note || "Muito bem! ✨") : "Resposta certa:"}</b>
      ${!ok || note ? `<div class="uk big">${esc(q.answer)} ${/[а-яіїєґ]/i.test(q.answer) ? sayBtn(q.answer) : ""}</div>${/[а-яіїєґ]/i.test(q.answer) ? tl(q.answer) : ""}` : ""}
      ${q.pt ? `<div class="muted">${esc(q.pt)}</div>` : ""}</div>
      <button class="btn primary" id="nx">Continuar →</button></div>`;
    document.getElementById("qbody").querySelectorAll("button, input").forEach(b => { if (!b.dataset.say) b.disabled = true; });
    const nx = document.getElementById("nx"); nx.focus();
    nx.onclick = () => { i++; next(); };
    if (/[а-яіїєґ]/i.test(q.answer) && !q.full) say(q.answer);
  }
  function render(q) {
    const body = document.getElementById("qbody");
    if (q.type === "mc" || q.type === "listen") {
      body.innerHTML = `${q.uk ? `<div class="prompt uk">${esc(q.uk)} ${q.uk.includes("___") ? "" : sayBtn(q.uk)}</div>${q.uk.includes("___") ? "" : tl(q.uk)}` : ""}
        ${q.type === "listen" ? `<div class="prompt"><button class="btn big-say" data-say="${esc(q.audio)}">🔊 Ouvir</button> ${slowBtn(q.audio)}</div>` : ""}
        <div class="options">${q.options.map(o => `<button class="opt ${q.ukOptions ? "uk" : ""}" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      if (q.type === "listen") setTimeout(() => say(q.audio), 300);
      body.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        const ok = b.dataset.v === q.answer;
        b.classList.add(ok ? "right" : "wrong");
        body.querySelectorAll(".opt").forEach(x => { if (x.dataset.v === q.answer) x.classList.add("right"); });
        if (q.ukOptions) say(b.dataset.v);
        feedback(ok, q);
      });
    } else if (q.type === "type" || q.type === "dictation") {
      body.innerHTML = `${q.type === "dictation" ? `<div class="prompt"><button class="btn big-say" data-say="${esc(q.answer)}">🔊 Ouvir</button> ${slowBtn(q.answer)}</div>` : ""}
        <form class="typeform"><input class="uk-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escreve em cirílico…" lang="uk">
        <div class="row"><button type="button" class="btn ghost kb-toggle">⌨️ Teclado</button><button class="btn primary">Verificar</button></div></form>${keyboardHTML()}`;
      if (q.type === "dictation") setTimeout(() => say(q.answer), 300);
      const inp = body.querySelector("input"); inp.focus();
      bindKeyboard(body, inp);
      body.querySelector("form").onsubmit = e => {
        e.preventDefault(); if (!inp.value.trim()) return;
        const r = check(inp.value, q.answer);
        inp.classList.add(r === "no" ? "wrong" : "right");
        feedback(r !== "no", q, r === "almost" ? "Quase! Atenção à ortografia:" : null);
      };
    } else if (q.type === "order") {
      body.innerHTML = `<div class="answer-line" id="al"></div><div class="tokens" id="tk">${q.tokens.map((o, k) => `<button class="tok uk" data-k="${k}">${esc(o.t)}</button>`).join("")}</div>
        <div class="row"><button class="btn primary" id="ck" disabled>Verificar</button></div>`;
      const al = body.querySelector("#al"), tk = body.querySelector("#tk"), ck = body.querySelector("#ck");
      const upd = () => ck.disabled = tk.querySelectorAll(".tok:not(.used)").length > 0;
      tk.onclick = e => { const b = e.target.closest(".tok"); if (!b || b.classList.contains("used")) return; b.classList.add("used"); const c = document.createElement("button"); c.className = "tok uk"; c.textContent = b.textContent; c.dataset.k = b.dataset.k; al.appendChild(c); say(b.textContent, 1); upd(); };
      al.onclick = e => { const b = e.target.closest(".tok"); if (!b || ck.dataset.done) return; tk.querySelector(`[data-k="${b.dataset.k}"]`).classList.remove("used"); b.remove(); upd(); };
      ck.onclick = () => { ck.dataset.done = 1; const given = [...al.children].map(c => c.textContent).join(" "); const ok = norm(given) === norm(q.answer); al.classList.add(ok ? "right" : "wrong"); feedback(ok, q); };
    } else if (q.type === "speak") {
      body.innerHTML = `<div class="prompt uk big">${esc(q.answer)}</div>${tl(q.answer)}<div class="muted">${esc(q.pt)}</div>
        <div class="row center"><button class="btn" data-say="${esc(q.answer)}">🔊 Ouvir modelo</button>${slowBtn(q.answer)}</div>
        ${speakWidget(q.answer)}`;
      bindSpeak(body, q.answer, (score) => feedback(score >= 0.75, q, score >= 0.75 ? `Boa pronúncia! (${Math.round(score * 100)}%)` : null), () => { i++; next(); });
    }
  }
  function finish() {
    const pct = total ? Math.round(correct / total * 100) : 0;
    gainXP(correct * 2 + (pct >= 80 ? 10 : 0));
    opts.onDone && opts.onDone(pct);
    app.innerHTML = `<div class="card center finish">
      <div class="big-emoji">${pct >= 90 ? "🏆" : pct >= 70 ? "🌻" : "💪"}</div>
      <h2>${pct >= 90 ? "Чудово! Excelente!" : pct >= 70 ? "Добре! Bom trabalho!" : "Continua a praticar!"}</h2>
      <p class="score">${correct}/${total} · ${pct}%</p>
      ${opts.passMsg && pct >= 80 ? `<p>${opts.passMsg}</p>` : ""}
      ${mistakes.length ? `<div class="mistakes"><h4>Para rever</h4>${mistakes.map(m => `<div class="mrow"><span class="uk">${esc(m.answer)}</span> ${/[а-яіїєґ]/i.test(m.answer) ? sayBtn(m.answer) : ""}</div>`).join("")}</div>` : ""}
      <div class="row center"><button class="btn" id="again">↻ Repetir</button><button class="btn primary" id="back">Continuar</button></div></div>`;
    document.getElementById("again").onclick = () => runQuiz(opts.regen ? opts.regen() : shuffle(questions), opts);
    document.getElementById("back").onclick = () => location.hash = opts.back || "#/";
  }
  next();
}

// ---------- widget de fala ----------
function speakWidget() {
  return `<div class="speak-box">
    ${SR ? `<button class="btn mic" id="mic">🎤 Falar</button>` : ""}
    <button class="btn ghost" id="rec">⏺️ Gravar-me</button>
    <div id="sres"></div>
    ${!SR ? `<p class="muted small">O reconhecimento automático de voz funciona no Chrome/Edge. Aqui podes gravar-te e comparar com o modelo.</p>` : ""}
  </div>`;
}
function bindSpeak(root, target, onScore, onSkip) {
  const res = root.querySelector("#sres");
  const mic = root.querySelector("#mic");
  if (mic) mic.onclick = () => {
    mic.disabled = true; mic.textContent = "🎙️ A ouvir…"; mic.classList.add("live");
    listen(alts => {
      const best = alts.reduce((b, a) => similarity(a, target) > similarity(b, target) ? a : b, alts[0]);
      const sc = similarity(best, target);
      res.innerHTML = `<div class="heard">Percebi: <b class="uk">${esc(best)}</b> <span class="pill ${sc >= .75 ? "good" : "bad"}">${Math.round(sc * 100)}%</span></div>`;
      if (sc >= 0.75) onScore(sc);
      else res.innerHTML += `<div class="row center"><button class="btn small" id="retry">↻ Tentar outra vez</button>${onSkip ? `<button class="btn ghost small" id="skip">Saltar</button>` : ""}</div>`, bindRetry();
    }, () => { mic.disabled = false; mic.textContent = "🎤 Falar"; mic.classList.remove("live"); });
  };
  function bindRetry() {
    root.querySelector("#retry")?.addEventListener("click", () => { res.innerHTML = ""; mic.click(); });
    root.querySelector("#skip")?.addEventListener("click", () => onScore(0));
  }
  const rec = root.querySelector("#rec");
  let mr = null, chunks = [];
  rec.onclick = async () => {
    if (mr && mr.state === "recording") { mr.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio:true });
      mr = new MediaRecorder(stream); chunks = [];
      mr.ondataavailable = e => chunks.push(e.data);
      mr.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        const url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType }));
        rec.textContent = "⏺️ Gravar outra vez"; rec.classList.remove("live");
        res.innerHTML = `<div class="compare"><button class="btn small" data-say="${esc(target)}">🔊 Modelo</button><audio controls src="${url}"></audio></div>
          <p class="muted small">Compara as duas. Como correu?</p>
          <div class="row center"><button class="btn small" id="sb">😕 Ainda não</button><button class="btn primary small" id="sg">😀 Parecido!</button></div>`;
        root.querySelector("#sg").onclick = () => onScore(0.8);
        root.querySelector("#sb").onclick = () => onScore(0);
      };
      mr.start(); rec.textContent = "⏹️ Parar"; rec.classList.add("live");
    } catch (e) { toast("Não foi possível aceder ao microfone."); }
  };
}

// =============================================================
//  PÁGINAS
// =============================================================
const nextUnit = () => UNITS.find(u => !(S.units[u.id] >= 80)) || UNITS[UNITS.length - 1];
const planMonth = () => Math.min(PLAN.length, Math.max(1, Math.floor(daysBetween(S.start, today()) / 30.4) + 1));

function pageHome() {
  const nu = nextUnit(), due = dueCards().length, pm = planMonth(), plan = PLAN[pm - 1];
  const doneUnits = UNITS.filter(u => S.units[u.id] >= 80).length;
  const alphaDone = Object.keys(S.alpha).length;
  app.innerHTML = `
  <section class="hero">
    <img src="img/logo.svg" alt="" class="hero-logo">
    <div><h1>Привіт! <span class="wave">👋</span></h1><p class="muted">Aprende a ler, escrever e falar ucraniano — um pouco todos os dias.</p></div>
  </section>
  <div class="stats">
    <div class="stat"><b>🔥 ${streakNow()}</b><span>dias seguidos</span></div>
    <div class="stat"><b>⭐ ${S.xp}</b><span>XP</span></div>
    <div class="stat"><b>📚 ${learnedCount()}</b><span>palavras</span></div>
    <div class="stat"><b>🎓 ${doneUnits}/${UNITS.length}</b><span>lições</span></div>
  </div>
  <h2 class="sec">Hoje</h2>
  <div class="today">
    ${alphaDone < 33 ? `<a class="tcard" href="#/letras"><span class="ti">🔤</span><div><b>Alfabeto</b><small>${alphaDone}/33 letras praticadas</small></div></a>` : ""}
    <a class="tcard ${due ? "hot" : ""}" href="#/revisao"><span class="ti">🔁</span><div><b>Revisão</b><small>${due ? `${due} palavras à tua espera` : "Tudo em dia ✓"}</small></div></a>
    <a class="tcard" href="#/licao/${nu.id}"><span class="ti">${nu.icon}</span><div><b>Próxima lição</b><small>${esc(nu.title)}</small></div></a>
    <a class="tcard" href="#/frases"><span class="ti">💬</span><div><b>Treinar frases</b><small>Ordenar, escrever, ditado, falar</small></div></a>
    <a class="tcard" href="#/ler"><span class="ti">📖</span><div><b>Leitura</b><small>Textos com perguntas</small></div></a>
    <a class="tcard" href="#/desafio"><span class="ti">⚡</span><div><b>Desafio difícil</b><small>15 perguntas de escrita e ditado de tudo o que já aprendeste</small></div></a>
  </div>
  <a class="plan-now card" href="#/plano">
    <div class="pm">Mês ${pm}${pm <= 12 ? " de 12" : " · ano 2"}</div>
    <b>${esc(plan.goal)}</b>
    <p class="muted small">${esc(plan.out)}</p>
  </a>
  <div class="card tip"><b>Rotina sugerida (25–30 min/dia):</b> 5 min de revisão → 15 min de lição ou vocabulário → 5–10 min de frases em voz alta. A consistência vale mais do que a quantidade!</div>`;
}

// ---------- ALFABETO ----------
function pageLetters() {
  const groups = ["igual", "falsa", "nova"];
  app.innerHTML = `<h1>🔤 Alfabeto cirílico</h1>
  <div class="card intro">${ALPHA_TIPS}</div>
  <div class="row wrap">
    <a class="btn primary" href="#/letras/quiz">🎯 Treinar leitura</a>
    <a class="btn" href="#/letras/ouvir">👂 Que letra ouves?</a>
    <a class="btn" href="#/letras/escrever">✍️ Escrever à mão</a>
  </div>
  ${groups.map(g => `<h2 class="sec">${ALPHA_GROUPS[g][0]}</h2><p class="muted">${ALPHA_GROUPS[g][1]}</p>
    <div class="letters">${ALPHABET.filter(a => a.g === g).map(a => `
      <button class="letter ${S.alpha[a.u] ? "done" : ""}" data-l="${a.u}">
        <span class="lu">${a.u}${a.l}</span><span class="lc">${a.u}${a.l}</span><span class="lr">${esc(a.r)}</span>
      </button>`).join("")}</div>`).join("")}
  <div id="ldet"></div>`;
  app.querySelectorAll(".letter").forEach(b => b.onclick = () => showLetter(b.dataset.l));
}
function showLetter(u) {
  const a = ALPHABET.find(x => x.u === u);
  const m = document.createElement("div"); m.className = "modal";
  m.innerHTML = `<div class="modal-card">
    <button class="btn ghost small close">✕</button>
    <div class="big-letter">${a.u}${a.l}</div>
    <div class="cursive big">${a.u}${a.l}</div>
    <p class="muted small">↑ manuscrita (como se escreve à mão)</p>
    <p><b>Som:</b> ${esc(a.pt)}</p>
    <div class="ex"><span class="uk big">${esc(a.w)}</span> ${sayBtn(a.w)} ${slowBtn(a.w)}<br>${tl(a.w)}<span class="muted"> — ${esc(a.wp)}</span></div>
    <a class="btn" href="#/letras/escrever/${a.u}">✍️ Praticar a escrita</a></div>`;
  document.body.appendChild(m);
  say(a.w);
  S.alpha[a.u] = 1; save();
  m.onclick = e => { if (e.target === m || e.target.closest(".close") || e.target.closest("a")) { m.remove(); if (!e.target.closest("a")) pageLetters(); } };
}
function alphaQuiz(mode) {
  const words = ALL.filter(v => !v[0].includes(" ") && v[0].length <= 8);
  const gen = () => {
    const qs = [];
    if (mode === "ouvir") {
      pick(ALPHABET.filter(a => a.u !== "Ь"), 10).forEach(a => {
        const others = pick(ALPHABET.filter(x => x.u !== a.u && x.u !== "Ь"), 3);
        qs.push({ type:"listen", q:"Com que letra começa esta palavra?", audio:a.w, answer:a.u + a.l, options:shuffle([a, ...others].map(x => x.u + x.l)) });
      });
      return qs;
    }
    pick(ALPHABET, 6).forEach(a => {
      const others = pick(ALPHABET.filter(x => x.u !== a.u), 3);
      qs.push({ type:"mc", q:"Como soa esta letra?", uk:a.u + " " + a.l, answer:a.r, options:shuffle([a, ...others].map(x => x.r)) });
    });
    pick(words, 6).forEach(w => {
      const others = pick(words.filter(x => x[0] !== w[0]), 3);
      qs.push({ type:"mc", q:"Lê esta palavra. Qual é a transliteração?", uk:w[0], answer:translit(w[0]), options:shuffle(uniq([w, ...others].map(x => translit(x[0])))) , noTl:true});
    });
    pick(words.filter(w => w[0].length <= 6), 3).forEach(w => qs.push({ type:"dictation", q:"Ouve e escreve a palavra", answer:w[0], pt:w[1] }));
    return shuffle(qs);
  };
  const tlBak = S.translit; S.translit = false;
  runQuiz(gen(), { back:"#/letras", regen:gen, onDone:() => { S.translit = tlBak; save(); }, onExit:() => { S.translit = tlBak; location.hash = "#/letras"; } });
}

// ---------- ESCRITA À MÃO ----------
function pageWrite(start) {
  let idx = Math.max(0, ALPHABET.findIndex(a => a.u === start));
  let style = "cursive";
  app.innerHTML = `<h1>✍️ Escrever à mão</h1>
  <p class="muted">Desenha por cima da letra-guia com o dedo ou o rato. Em ucraniano escreve-se à mão em <b>letra manuscrita</b> — algumas letras ficam bem diferentes da forma impressa (т parece um «m», д parece um «g», и parece um «u»).</p>
  <div class="row center wrap">
    <button class="btn small" id="prev">←</button>
    <div class="cur-letter"><span id="cl"></span> <span id="cr" class="muted"></span></div>
    <button class="btn small" id="nxt">→</button>
  </div>
  <div class="row center"><button class="btn small" id="sty"></button><button class="btn small" id="clr">🧽 Limpar</button><button class="btn small" id="snd">🔊</button></div>
  <div class="canvas-wrap"><canvas id="cv" width="600" height="360"></canvas></div>
  <div class="card small" id="cex"></div>
  <h2 class="sec">Palavras para copiar</h2>
  <p class="muted">Escreve-as num caderno, à mão. Escrever fixa a ortografia muito melhor do que só ler.</p>
  <div class="copy-words" id="cw"></div>`;
  const cv = document.getElementById("cv"), ctx = cv.getContext("2d");
  let drawing = false, last = null;
  function guide() {
    const a = ALPHABET[idx];
    ctx.clearRect(0, 0, cv.width, cv.height);
    const dk = document.documentElement.dataset.theme === "dark";
    ctx.strokeStyle = dk ? "#2A3654" : "#dbe5f3"; ctx.lineWidth = 2;
    [90, 180, 270].forEach(y => { ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(580, y); ctx.stroke(); });
    ctx.fillStyle = dk ? "rgba(142,192,255,0.16)" : "rgba(0,87,183,0.13)";
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.font = style === "cursive" ? "200px 'Marck Script', cursive" : "200px 'Nunito', sans-serif";
    ctx.fillText(a.u + a.l, 300, 270);
    document.getElementById("cl").textContent = a.u + a.l;
    document.getElementById("cr").textContent = a.r;
    document.getElementById("sty").textContent = style === "cursive" ? "Manuscrita ✓ / impressa" : "Impressa ✓ / manuscrita";
    document.getElementById("cex").innerHTML = `<span class="uk">${esc(a.w)}</span> ${sayBtn(a.w)} — ${esc(a.wp)} &nbsp; <span class="cursive">${esc(a.w)}</span>`;
    const ws = ALL.filter(v => v[0].toLowerCase().includes(a.l) && !v[0].includes(" ")).slice(0, 6);
    document.getElementById("cw").innerHTML = ws.map(w => `<div class="cwrow"><span class="uk">${esc(w[0])}</span><span class="cursive">${esc(w[0])}</span><span class="muted">${esc(w[1])}</span>${sayBtn(w[0])}</div>`).join("");
    S.alpha[a.u] = 1; save();
  }
  const pos = e => { const r = cv.getBoundingClientRect(); const p = e.touches ? e.touches[0] : e; return [(p.clientX - r.left) * cv.width / r.width, (p.clientY - r.top) * cv.height / r.height]; };
  const down = e => { drawing = true; last = pos(e); e.preventDefault(); };
  const move = e => { if (!drawing) return; const p = pos(e); ctx.strokeStyle = document.documentElement.dataset.theme === "dark" ? "#FFD500" : "#0057B7"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke(); last = p; e.preventDefault(); };
  const up = () => drawing = false;
  cv.addEventListener("mousedown", down); cv.addEventListener("mousemove", move); window.addEventListener("mouseup", up);
  cv.addEventListener("touchstart", down, {passive:false}); cv.addEventListener("touchmove", move, {passive:false}); cv.addEventListener("touchend", up);
  document.getElementById("prev").onclick = () => { idx = (idx + 32) % 33; guide(); };
  document.getElementById("nxt").onclick = () => { idx = (idx + 1) % 33; guide(); };
  document.getElementById("clr").onclick = guide;
  document.getElementById("snd").onclick = () => say(ALPHABET[idx].w);
  document.getElementById("sty").onclick = () => { style = style === "cursive" ? "print" : "cursive"; guide(); };
  (document.fonts ? document.fonts.load("200px 'Marck Script'") : Promise.resolve()).then(guide, guide);
}

// ---------- LIÇÕES ----------
function pageUnits() {
  app.innerHTML = `<h1>🎓 Lições</h1><p class="muted">Gramática passo a passo, do zero até ao B1. Passa no teste com 80% para concluir cada lição — mas podes abrir qualquer uma.</p>
  ${LEVELS.map(L => `<h2 class="sec">${L.name} <span class="pill">${L.cefr}</span> <small class="muted">${L.months}</small></h2>
    <div class="units">${UNITS.filter(u => u.level === L.n).map(u => {
      const sc = S.units[u.id];
      return `<a class="unit ${sc >= 80 ? "done" : ""} ${u === nextUnit() ? "next" : ""}" href="#/licao/${u.id}">
        <span class="ui">${u.icon}</span><div><b>${esc(u.title)}</b><small>${sc != null ? `Melhor: ${sc}%` : `${u.vocab.length} palavras · ${u.sentences.length} frases${u.gaps ? ` · ${u.gaps.length} completar` : ""}`}</small></div>
        <span class="uc">${sc >= 80 ? "✓" : "›"}</span></a>`;
    }).join("")}
    <a class="unit exam ${S.exams[L.n] >= 80 ? "done" : ""}" href="#/exame/${L.n}"><span class="ui">${S.exams[L.n] >= 80 ? "🏅" : "📝"}</span><div><b>Exame do nível ${L.n}</b><small>25 perguntas de todas as lições deste nível${S.exams[L.n] != null ? ` · Melhor: ${S.exams[L.n]}%` : ""}</small></div><span class="uc">›</span></a>
    </div>`).join("")}`;
}
function tableHTML(t) {
  return `<div class="tbl"><table>${t.caption ? `<caption>${esc(t.caption)}</caption>` : ""}
    <thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${/[а-яіїєґ]/i.test(c) ? `<span class="uk" data-say="${esc(c.replace(/^\d+\s/, ""))}">${esc(c)}</span>` : esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function conjHTML(v) {
  return `<div class="tbl conj"><table><caption><span class="uk">${esc(v.inf)}</span> — ${esc(v.pt)}</caption>
    <tbody>${v.forms.map((f, i) => `<tr><td class="muted">${PRON[i]}</td><td><span class="uk" data-say="${esc(PRON[i].split("/")[0] + " " + f)}">${esc(f)}</span></td></tr>`).join("")}</tbody></table></div>`;
}
function pageUnit(id) {
  const u = UNITS.find(x => x.id === id); if (!u) return route404();
  const ix = UNITS.indexOf(u);
  app.innerHTML = `<a class="back" href="#/licoes">← Lições</a>
  <h1>${u.icon} ${esc(u.title)}</h1>
  <p class="muted">${LEVELS[u.level - 1].name}</p>
  <div class="card intro">${u.intro}</div>
  ${(u.tables || []).map(tableHTML).join("")}
  ${u.conj ? `<h2 class="sec">Conjugação</h2><p class="muted small">Toca numa forma para a ouvir.</p><div class="conj-grid">${u.conj.map(conjHTML).join("")}</div>` : ""}
  <h2 class="sec">Vocabulário</h2>
  <div class="vlist">${u.vocab.map(v => `<div class="vrow" data-say="${esc(v[0])}"><div><span class="uk">${esc(v[0])}</span>${tl(v[0])}</div><span class="pt">${esc(v[1])}</span><span class="sp">🔊</span></div>`).join("")}</div>
  <h2 class="sec">Frases</h2>
  <div class="vlist">${u.sentences.map(s => `<div class="vrow" data-say="${esc(s[0])}"><div><span class="uk">${esc(s[0])}</span>${tl(s[0])}</div><span class="pt">${esc(s[1])}</span><span class="sp">🔊</span></div>`).join("")}</div>
  <div class="sticky-actions">
    <a class="btn" href="#/licao/${u.id}/falar">🎤 Falar</a>
    <a class="btn primary" href="#/licao/${u.id}/teste">🎯 Fazer o teste</a>
  </div>
  <div class="row between">${ix > 0 ? `<a class="btn ghost small" href="#/licao/${UNITS[ix - 1].id}">← Anterior</a>` : "<span></span>"}${ix < UNITS.length - 1 ? `<a class="btn ghost small" href="#/licao/${UNITS[ix + 1].id}">Seguinte →</a>` : ""}</div>`;
}
function unitQuestions(u, n) {
  // A dificuldade sobe com o nível: menos escolha múltipla, mais escrita, ditado e frases.
  const L = u.level, pool = u.vocab.length >= 8 ? u.vocab : u.vocab.concat(ALL);
  const sents = u.sentences.map(s => ({ uk:s[0], pt:s[1] }));
  const vs = shuffle(u.vocab), ss = shuffle(sents);
  let vi = 0, si = 0;
  const V = () => vs[vi++ % vs.length], Sx = () => ss[si++ % ss.length];
  const qs = [];
  const mcN = L <= 2 ? 4 : L <= 4 ? 3 : 2, typeN = L <= 2 ? 2 : 3;
  for (let k = 0; k < mcN; k++) qs.push(mcVocab(V(), pool, k % 2 ? "pt" : "uk"));
  qs.push(listenVocab(V(), pool));
  for (let k = 0; k < typeN; k++) qs.push(typeVocab(V()));
  qs.push(sentMC(Sx(), ALL_SENT));
  qs.push(orderSent(Sx()));
  if (L <= 3) qs.push(orderSent(Sx())); else qs.push(typeSent(Sx()));
  qs.push(typeSent(Sx()), dictSent(Sx()));
  if (L >= 3) qs.push(dictSent(Sx()));
  if (L >= 5) qs.push(typeSent(Sx()));
  if (u.gaps) pick(u.gaps, Math.min(L <= 3 ? 2 : 3, u.gaps.length)).forEach(g => qs.push(clozeQ(g)));
  if (u.conj) pick(u.conj, Math.min(L <= 2 ? 3 : 2, u.conj.length)).forEach(v => qs.push(conjQ(v)));
  return shuffle(n ? qs.slice(0, n) : qs);
}
function unitQuiz(id) {
  const u = UNITS.find(x => x.id === id); if (!u) return route404();
  const gen = () => unitQuestions(u);
  runQuiz(gen(), { back:`#/licao/${id}`, regen:gen, passMsg:"Lição concluída! As palavras entraram na tua revisão diária. 🌻",
    onDone: pct => { S.units[id] = Math.max(S.units[id] || 0, pct); addCards(u.vocab); save(); } });
}
function levelExam(n) {
  n = +n; const L = LEVELS.find(l => l.n === n); if (!L) return route404();
  const us = UNITS.filter(u => u.level === n);
  const gen = () => {
    let qs = [];
    us.forEach(u => qs = qs.concat(unitQuestions(u, Math.ceil(25 / us.length) + 1)));
    // mais difícil: as perguntas de frase pesam mais
    return shuffle(qs).sort((a, b) => (a.type === "mc") - (b.type === "mc")).slice(0, 25).sort(() => Math.random() - .5);
  };
  runQuiz(gen(), { back:"#/licoes", regen:gen, passMsg:`🏅 Passaste no exame do ${L.name}!`,
    onDone: pct => { S.exams[n] = Math.max(S.exams[n] || 0, pct); save(); } });
}
function cumulativeChallenge() {
  // Desafio: perguntas difíceis de todas as lições que já fizeste
  const done = UNITS.filter(u => S.units[u.id] != null);
  const src = done.length ? done : UNITS.slice(0, 3);
  const gen = () => {
    const qs = [];
    pick(src, 15).forEach(u => {
      const r = Math.random();
      const s = u.sentences[Math.floor(Math.random() * u.sentences.length)], o = { uk:s[0], pt:s[1] };
      if (u.gaps && r < .3) qs.push(clozeQ(u.gaps[Math.floor(Math.random() * u.gaps.length)]));
      else if (r < .55) qs.push(typeSent(o));
      else if (r < .8) qs.push(dictSent(o));
      else qs.push(typeVocab(u.vocab[Math.floor(Math.random() * u.vocab.length)]));
    });
    while (qs.length < 15) { const u = src[Math.floor(Math.random() * src.length)]; qs.push(typeVocab(u.vocab[0])); }
    return shuffle(qs).slice(0, 15);
  };
  runQuiz(gen(), { back:"#/", regen:gen });
}
function unitSpeak(id) {
  const u = UNITS.find(x => x.id === id); if (!u) return route404();
  runQuiz(u.sentences.map(s => speakSent({ uk:s[0], pt:s[1] })), { back:`#/licao/${id}` });
}

// ---------- VOCABULÁRIO ----------
function pageVocab() {
  app.innerHTML = `<h1>📚 Vocabulário</h1>
  <p class="muted">Temas organizados por nível. Ao treinares um tema, as palavras entram na tua revisão espaçada.</p>
  <div class="stats"><div class="stat"><b>${learnedCount()}</b><span>a aprender</span></div><div class="stat"><b>${masteredCount()}</b><span>dominadas</span></div><div class="stat"><b>${ALL.length}</b><span>na app</span></div></div>
  <div class="units">${THEMES.slice().sort((a, b) => a.level - b.level).map(t => {
    const known = t.words.filter(w => S.srs[w[0]]).length;
    return `<a class="unit" href="#/vocab/${t.id}"><span class="ui">${t.icon}</span><div><b>${esc(t.title)}</b><small>Nível ${t.level} · ${known}/${t.words.length} palavras</small><div class="mini-bar"><div style="width:${known / t.words.length * 100}%"></div></div></div><span class="uc">›</span></a>`;
  }).join("")}</div>`;
}
function pageTheme(id) {
  const t = THEMES.find(x => x.id === id); if (!t) return route404();
  app.innerHTML = `<a class="back" href="#/vocab">← Vocabulário</a><h1>${t.icon} ${esc(t.title)}</h1>
  <div class="row wrap"><a class="btn primary" href="#/vocab/${t.id}/treino">🎯 Treinar</a><a class="btn" href="#/vocab/${t.id}/cartoes">🃏 Cartões</a></div>
  <div class="vlist">${t.words.map(v => `<div class="vrow" data-say="${esc(v[0])}"><div><span class="uk">${esc(v[0])}</span>${tl(v[0])}</div><span class="pt">${esc(v[1])}</span><span class="sp">${S.srs[v[0]] ? "✓" : "🔊"}</span></div>`).join("")}</div>`;
}
function themeQuiz(id) {
  const t = THEMES.find(x => x.id === id); if (!t) return route404();
  const gen = () => {
    const ws = pick(t.words, 10), pool = t.words;
    return ws.map((w, k) => k < 3 ? mcVocab(w, pool, "uk") : k < 5 ? listenVocab(w, pool) : k < 8 ? mcVocab(w, pool, "pt") : typeVocab(w));
  };
  runQuiz(gen(), { back:`#/vocab/${id}`, regen:gen, onDone:() => { addCards(t.words); S.themes[id] = 1; save(); } });
}

// ---------- CARTÕES / REVISÃO ----------
function flashcards(list, back, title) {
  let queue = list.slice(), done = 0, total = list.length;
  function show() {
    if (!queue.length) {
      gainXP(total);
      app.innerHTML = `<div class="card center finish"><div class="big-emoji">🌻</div><h2>Revisão concluída!</h2><p>${total} cartões revistos. Volta amanhã para manter a sequência 🔥</p><a class="btn primary" href="${back}">Continuar</a></div>`;
      return;
    }
    const uk = queue[0], pt = PT[uk];
    const dir = Math.random() < 0.5 ? "uk" : "pt";
    app.innerHTML = `<div class="quiz"><div class="quiz-top"><a class="btn ghost small" href="${back}">✕</a><div class="bar"><div style="width:${done / total * 100}%"></div></div><span class="muted">${queue.length}</span></div>
      <h3 class="qtitle">${esc(title)}</h3>
      <div class="flash" id="fl">
        <div class="front">${dir === "uk" ? `<span class="uk big">${esc(uk)}</span>${tl(uk)}` : `<span class="big">${esc(pt)}</span><p class="muted small">Diz em voz alta em ucraniano, depois vira o cartão.</p>`}</div>
        <div class="backside hidden">${dir === "pt" ? `<span class="uk big">${esc(uk)}</span> ${sayBtn(uk)}${tl(uk)}` : `${sayBtn(uk)}<div class="pt big">${esc(pt)}</div>`}</div>
      </div>
      <div id="fa" class="row center"><button class="btn primary" id="flip">Mostrar resposta</button></div></div>`;
    if (dir === "uk") say(uk);
    document.getElementById("flip").onclick = () => {
      document.querySelector(".backside").classList.remove("hidden");
      if (dir === "pt") say(uk);
      document.getElementById("fa").innerHTML = `<button class="btn bad" data-q="0">😣 Errei</button><button class="btn" data-q="1">🤔 Difícil</button><button class="btn good" data-q="2">😀 Sabia</button>`;
      document.querySelectorAll("[data-q]").forEach(b => b.onclick = () => {
        const q = +b.dataset.q; grade(uk, q); queue.shift();
        if (q === 0) queue.splice(Math.min(queue.length, 3), 0, uk); else done++;
        show();
      });
    };
  }
  show();
}
function pageReview() {
  const due = dueCards();
  if (!learnedCount()) {
    app.innerHTML = `<h1>🔁 Revisão</h1><div class="card center"><p>Ainda não tens palavras para rever. Faz uma lição ou treina um tema de vocabulário e as palavras aparecem aqui, no momento certo para não as esqueceres.</p><a class="btn primary" href="#/licao/${nextUnit().id}">Começar uma lição</a></div>`;
    return;
  }
  if (!due.length) {
    app.innerHTML = `<h1>🔁 Revisão</h1><div class="card center"><div class="big-emoji">✅</div><p>Está tudo em dia! Já reviste tudo o que precisavas hoje.</p>
      <div class="row center"><button class="btn" id="free">Treino livre (10 palavras)</button></div></div>
      <div class="card small muted">A revisão espaçada mostra cada palavra pouco antes de a esqueceres: amanhã, daqui a 3 dias, 1 semana, 2 semanas, 1 mês… Quanto melhor a sabes, mais tarde volta.</div>`;
    document.getElementById("free").onclick = () => flashcards(pick(Object.keys(S.srs).filter(k => PT[k]), 10), "#/revisao", "Treino livre");
    return;
  }
  flashcards(shuffle(due).slice(0, 40), "#/", `Revisão do dia · ${due.length} palavras`);
}

// ---------- FRASES ----------
function pageSentences() {
  const maxLv = Math.max(1, ...UNITS.filter(u => S.units[u.id] != null).map(u => u.level));
  app.innerHTML = `<h1>💬 Treinar frases</h1>
  <p class="muted">As frases juntam tudo: leitura, escrita, audição e fala. Escolhe o nível e o modo.</p>
  <label class="field">Nível<select id="lv">${LEVELS.map(L => `<option value="${L.n}" ${L.n === maxLv ? "selected" : ""}>Até ao ${L.name}</option>`).join("")}</select></label>
  <div class="modes">
    <button class="mode" data-m="order"><span>🧩</span><b>Ordenar</b><small>Leitura · constrói a frase</small></button>
    <button class="mode" data-m="type"><span>⌨️</span><b>Traduzir</b><small>Escrita · do português para ucraniano</small></button>
    <button class="mode" data-m="dict"><span>🎧</span><b>Ditado</b><small>Audição + escrita</small></button>
    <button class="mode" data-m="speak"><span>🎤</span><b>Falar</b><small>Pronúncia · lê em voz alta</small></button>
    <button class="mode" data-m="mix"><span>🎲</span><b>Misto</b><small>Um pouco de tudo</small></button>
  </div>
  <h2 class="sec">Todas as frases</h2>
  <div class="vlist" id="sl"></div>`;
  const lv = document.getElementById("lv");
  const list = () => ALL_SENT.filter(s => s.level <= +lv.value);
  const renderList = () => document.getElementById("sl").innerHTML = list().map(s => `<div class="vrow" data-say="${esc(s.uk)}"><div><span class="uk">${esc(s.uk)}</span>${tl(s.uk)}</div><span class="pt">${esc(s.pt)}</span><span class="sp">🔊</span></div>`).join("");
  lv.onchange = renderList; renderList();
  app.querySelectorAll(".mode").forEach(b => b.onclick = () => {
    const m = b.dataset.m;
    const gen = () => {
      // dá mais peso às frases do nível atual
      const L = +lv.value, cur = list().filter(s => s.level === L), old = list().filter(s => s.level < L);
      const ss = shuffle(pick(cur, 7).concat(pick(old, 3))).slice(0, 10);
      const f = { order:orderSent, type:typeSent, dict:dictSent, speak:speakSent }[m];
      return ss.map((s, k) => f ? f(s) : [orderSent, typeSent, dictSent, speakSent][k % 4](s));
    };
    runQuiz(gen(), { back:"#/frases", regen:gen });
  });
}

// ---------- LEITURA ----------
function pageReadings() {
  app.innerHTML = `<h1>📖 Leitura</h1>
  <p class="muted">Textos curtos, do mais fácil ao mais difícil. Lê primeiro sozinho, depois ouve, responde às perguntas e só no fim vê a tradução.</p>
  <div class="units">${READINGS.map(r => `<a class="unit ${S.reads[r.id] >= 67 ? "done" : ""}" href="#/ler/${r.id}"><span class="ui">📄</span><div><b class="uk">${esc(r.title)}</b><small>${LEVELS[r.level - 1].name}${S.reads[r.id] != null ? ` · ${S.reads[r.id]}%` : ""}</small></div><span class="uc">${S.reads[r.id] >= 67 ? "✓" : "›"}</span></a>`).join("")}</div>`;
}
function pageReading(id) {
  const r = READINGS.find(x => x.id === id); if (!r) return route404();
  const full = r.text.join(" ");
  let answered = 0, right = 0;
  app.innerHTML = `<a class="back" href="#/ler">← Leitura</a><h1 class="uk">${esc(r.title)}</h1>
  <p class="muted small">${LEVELS[r.level - 1].name} · toca numa frase para a ouvir</p>
  <div class="row wrap"><button class="btn" data-say="${esc(full)}">🔊 Ouvir tudo</button><button class="btn" data-say="${esc(full)}" data-rate="0.6">🐢 Devagar</button><button class="btn ghost" id="tlt">Transliteração</button></div>
  <div class="card reading">${r.text.map(t => `<span class="rs" data-say="${esc(t)}">${esc(t)}</span>`).join(" ")}<div class="rtl hidden">${esc(translit(full))}</div></div>
  <h2 class="sec">Perguntas</h2>
  ${r.qs.map((q, k) => `<div class="card rq" data-k="${k}"><b>${esc(q[0])}</b><div class="options">${shuffle(q[2].slice()).map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>`).join("")}
  <details class="card"><summary><b>Ver tradução</b></summary><p>${esc(r.pt)}</p></details>
  <div class="row center"><a class="btn" href="#/ler/${r.id}/falar">🎤 Ler em voz alta</a><a class="btn" href="#/ler/${r.id}/ditado">🎧 Ditado</a></div>`;
  app.querySelector("#tlt").onclick = () => app.querySelector(".rtl").classList.toggle("hidden");
  app.querySelectorAll(".rq").forEach(box => {
    const q = r.qs[+box.dataset.k];
    box.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if (box.dataset.done) return; box.dataset.done = 1;
      const ok = b.dataset.v === q[1]; answered++; if (ok) right++;
      b.classList.add(ok ? "right" : "wrong");
      box.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.dataset.v === q[1]) x.classList.add("right"); });
      if (answered === r.qs.length) { const pct = Math.round(right / r.qs.length * 100); S.reads[r.id] = Math.max(S.reads[r.id] || 0, pct); gainXP(right * 3); toast(`${right}/${r.qs.length} certas!`); }
    });
  });
}
function readingDrill(id, mode) {
  const r = READINGS.find(x => x.id === id); if (!r) return route404();
  const qs = r.text.map(t => mode === "falar" ? speakSent({ uk:t, pt:"" }) : dictSent({ uk:t, pt:"" }));
  runQuiz(qs, { back:`#/ler/${id}` });
}

// ---------- PLANO ----------
function pagePlan() {
  const pm = planMonth();
  app.innerHTML = `<h1>🗓️ Plano: 12 meses + extra</h1>
  <div class="card intro">
  <p>Objetivo: <b>conversar de forma semi-fluente (nível B1) ao fim de um ano</b>. A app dá-te a base — alfabeto, gramática, cerca de 700 palavras, 240 frases, textos de leitura e centenas de exercícios. Para chegar ao B1 precisas também de <b>ouvir muito</b> e <b>falar com pessoas</b> — por isso cada mês tem tarefas «fora da app».</p>
  <p>Os <b>meses 13–18</b> (Níveis 6–7) são para continuares até ao <b>B2</b> — se fores mais rápido, podes começá-los mais cedo.</p>
  <p><b>Ritmo:</b> 30 min/dia, 6 dias/semana ≈ 150 horas por ano na app, mais o tempo de audição e conversa.</p>
  <p class="muted small">Começaste em ${S.start.split("-").reverse().join("/")}. <button class="btn ghost small" id="rs">Recomeçar o plano hoje</button></p></div>
  <div class="timeline">${PLAN.map(p => `<div class="tl-item ${p.m === pm ? "now" : p.m < pm ? "past" : ""}">
    <div class="tl-m">${p.m}</div><div><b>${esc(p.goal)}</b>
    <p><span class="tag">📱 App</span> ${esc(p.app)}</p><p><span class="tag out">🌍 Fora da app</span> ${esc(p.out)}</p></div></div>`).join("")}</div>
  <div class="card"><h3>Recursos fora da app</h3><ul>
    <li><b>Falar:</b> tutores nativos em plataformas de aulas online, ou intercâmbio de línguas (tu ensinas português, eles ucraniano).</li>
    <li><b>Ouvir:</b> podcasts para aprendentes de ucraniano, canais de YouTube, música ucraniana, desenhos animados.</li>
    <li><b>Ler:</b> livros infantis, notícias simplificadas, legendas em ucraniano.</li>
    <li><b>Escrever:</b> um diário à mão, 3–5 frases por dia; pede a um nativo para corrigir.</li></ul></div>`;
  document.getElementById("rs").onclick = () => { if (confirm("Recomeçar a contagem do plano a partir de hoje? (o progresso mantém-se)")) { S.start = today(); save(); pagePlan(); } };
}

// ---------- PROGRESSO / DEFINIÇÕES ----------
function pageProgress() {
  const days = [];
  for (let k = 83; k >= 0; k--) { const d = addDays(today(), -k); days.push([d, S.history[d] || 0]); }
  const voice = ukVoice ? `✅ Voz ucraniana encontrada (${esc(ukVoice.name)})` : "⚠️ Ainda não detetei a voz ucraniana. Carrega em «Testar voz»: se ouvires ucraniano, está tudo bem (no Android a deteção às vezes falha). Se não, não encontrei uma voz ucraniana instalada. O som pode sair com sotaque errado. No Android/Chrome e no macOS/iOS costuma existir; no Windows instala o pacote de idioma «Українська» (Definições → Hora e idioma → Voz).";
  app.innerHTML = `<h1>📈 Progresso</h1>
  <div class="stats"><div class="stat"><b>🔥 ${streakNow()}</b><span>dias seguidos</span></div><div class="stat"><b>⭐ ${S.xp}</b><span>XP</span></div><div class="stat"><b>${masteredCount()}</b><span>palavras dominadas</span></div><div class="stat"><b>${UNITS.filter(u => S.units[u.id] >= 80).length}</b><span>lições</span></div></div>
  <h2 class="sec">Últimas 12 semanas</h2>
  <div class="heat">${days.map(([d, x]) => `<i title="${d}: ${x} XP" class="h${x === 0 ? 0 : x < 20 ? 1 : x < 50 ? 2 : 3}"></i>`).join("")}</div>
  <h2 class="sec">Definições</h2>
  <div class="card">
    <div class="row wrap"><b>Tema:</b>${["auto","light","dark"].map(t => `<button class="btn small ${S.theme === t ? "primary" : ""}" data-theme-set="${t}">${THEME_ICON[t]} ${THEME_NAME[t]}</button>`).join("")}</div>
    <label class="switch"><input type="checkbox" id="tlc" ${S.translit ? "checked" : ""}> Mostrar transliteração (letras latinas) por baixo do cirílico</label>
    <p class="muted small">Dica: desliga quando já leres o alfabeto com à-vontade (mês 2–3). Obriga-te a ler cirílico!</p>
    <p class="small">${voice}</p>
    <p class="small">${SR ? "✅ Reconhecimento de voz disponível." : "ℹ️ Reconhecimento de voz não disponível neste navegador (usa Chrome ou Edge). Podes sempre gravar-te e comparar."}</p>
    <button class="btn small" data-say="Привіт! Як справи? Я вивчаю українську мову.">🔊 Testar voz</button>
  </div>
  <h2 class="sec">Conta</h2>
  <a class="card unit" href="#/conta"><span class="ui">☁️</span><div><b>Login e sincronização</b><small>${SYNC.user ? esc(SYNC.user.email || "Sessão iniciada") : "Guarda o progresso na nuvem e usa em vários aparelhos"}</small></div><span class="uc">›</span></a>
  <h2 class="sec">Cópia de segurança</h2>
  <div class="card"><p class="small muted">O progresso fica guardado neste navegador. Para passar para outro dispositivo, exporta e importa.</p>
    <div class="row wrap"><button class="btn small" id="ex">⬇️ Exportar</button><label class="btn small">⬆️ Importar<input type="file" id="im" accept=".json" hidden></label><button class="btn small bad" id="rst">Apagar tudo</button></div></div>`;
  app.querySelectorAll("[data-theme-set]").forEach(b => b.onclick = () => { setTheme(b.dataset.themeSet); pageProgress(); });
  document.getElementById("tlc").onchange = e => { S.translit = e.target.checked; save(); };
  document.getElementById("ex").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], {type:"application/json"})); a.download = `govory-progresso-${today()}.json`; a.click(); };
  document.getElementById("im").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { S = Object.assign(def(), JSON.parse(t)); save(true); pushNow(true); toast("Progresso importado ✓"); pageProgress(); } catch (x) { toast("Ficheiro inválido."); } }); };
  document.getElementById("rst").onclick = () => { if (confirm(SYNC.user ? "Apagar todo o progresso, neste aparelho E na tua conta? Não dá para desfazer." : "Apagar todo o progresso? Não dá para desfazer.")) { S = def(); save(true); pushNow(true); pageProgress(); } };
}

function route404() { app.innerHTML = `<div class="card center"><p>Página não encontrada.</p><a class="btn" href="#/">Início</a></div>`; }


// =============================================================
//  SINCRONIZAÇÃO (Firebase: login Google + Firestore)
// =============================================================
const SYNC = { user:null, db:null, ready:false, state:"off", last:null, timer:null, busy:false };
function mergeStates(a, b) {
  // a = local, b = remoto. Junta o melhor dos dois sem perder progresso.
  const m = Object.assign(def(), b, a);
  const max = (x, y) => Math.max(x || 0, y || 0);
  m.xp = max(a.xp, b.xp);
  m.start = [a.start, b.start].filter(Boolean).sort()[0] || today();
  m.srs = Object.assign({}, b.srs || {});
  for (const [k, c] of Object.entries(a.srs || {})) {
    const r = m.srs[k];
    if (!r || (c.t || 0) > (r.t || 0) || (!c.t && !r.t && c.b > r.b)) m.srs[k] = c;
  }
  for (const f of ["units", "exams", "reads"]) {
    m[f] = Object.assign({}, b[f] || {});
    for (const [k, v] of Object.entries(a[f] || {})) m[f][k] = max(v, m[f][k]);
  }
  for (const f of ["alpha", "themes"]) m[f] = Object.assign({}, b[f] || {}, a[f] || {});
  m.history = Object.assign({}, b.history || {});
  for (const [k, v] of Object.entries(a.history || {})) m.history[k] = max(v, m.history[k]);
  const sa = a.streak || {}, sb = b.streak || {};
  m.streak = (sa.last || "") > (sb.last || "") ? sa : (sb.last || "") > (sa.last || "") ? sb : { last:sa.last, count:max(sa.count, sb.count) };
  // preferências deste aparelho ficam como estão
  m.theme = a.theme; m.translit = a.translit;
  return m;
}
function setSyncState(st) { SYNC.state = st; const el = document.getElementById("syncDot"); if (el) { el.dataset.st = st; el.title = { off:"Sem sessão", ok:"Sincronizado", busy:"A sincronizar…", err:"Erro de sincronização" }[st] || ""; } if (location.hash.startsWith("#/conta")) pageAccount(); }
async function pullMerge(rerender) {
  if (!SYNC.user || SYNC.busy) return;
  SYNC.busy = true; setSyncState("busy");
  try {
    const ref = SYNC.db.collection("users").doc(SYNC.user.uid);
    const snap = await ref.get();
    if (snap.exists && snap.data().data) S = mergeStates(S, JSON.parse(snap.data().data));
    save(true);
    await ref.set({ data:JSON.stringify(S), updated:firebase.firestore.FieldValue.serverTimestamp(), email:SYNC.user.email || "" });
    SYNC.last = new Date(); setSyncState("ok");
    applyTheme();
    if (rerender && !app.querySelector(".quiz")) router();
  } catch (e) { console.warn(e); setSyncState("err"); }
  SYNC.busy = false;
}
async function pushNow(force) {
  if (!SYNC.user) return;
  clearTimeout(SYNC.timer);
  try {
    setSyncState("busy");
    await SYNC.db.collection("users").doc(SYNC.user.uid).set({ data:JSON.stringify(S), updated:firebase.firestore.FieldValue.serverTimestamp(), email:SYNC.user.email || "" });
    SYNC.last = new Date(); setSyncState("ok");
  } catch (e) { console.warn(e); setSyncState("err"); }
}
window.__schedulePush = () => { if (!SYNC.user) return; clearTimeout(SYNC.timer); SYNC.timer = setTimeout(pushNow, 2500); };
function loadScript(src) { return new Promise((ok, ko) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
async function initSync() {
  if (!window.FIREBASE_CONFIG) return;
  try {
    const v = "10.12.2", base = `https://www.gstatic.com/firebasejs/${v}/`;
    await loadScript(base + "firebase-app-compat.js");
    await Promise.all([loadScript(base + "firebase-auth-compat.js"), loadScript(base + "firebase-firestore-compat.js")]);
    firebase.initializeApp(window.FIREBASE_CONFIG);
    SYNC.db = firebase.firestore(); SYNC.ready = true;
    firebase.auth().getRedirectResult().catch(e => toast(authError(e)));
    firebase.auth().onAuthStateChanged(u => {
      SYNC.user = u; setSyncState(u ? "busy" : "off");
      renderAccountBtn();
      if (u) pullMerge(true);
    });
    document.addEventListener("visibilitychange", () => {
      if (!SYNC.user) return;
      if (document.visibilityState === "hidden") pushNow(); else pullMerge(true);
    });
  } catch (e) { console.warn("Firebase não carregou", e); }
  renderAccountBtn();
}
function authError(e) {
  const c = e && e.code || "";
  if (c.includes("unauthorized-domain")) return "Este domínio não está autorizado no Firebase (Authentication → Settings → Authorized domains).";
  if (c.includes("popup-closed")) return "Janela de login fechada.";
  if (c.includes("network")) return "Sem ligação à internet.";
  return "Não foi possível entrar: " + (e.message || c);
}
async function login() {
  const p = new firebase.auth.GoogleAuthProvider();
  try { await firebase.auth().signInWithPopup(p); toast("Sessão iniciada ✓"); }
  catch (e) {
    if (/popup-blocked|operation-not-supported|web-storage-unsupported/.test(e.code || "")) return firebase.auth().signInWithRedirect(p);
    toast(authError(e));
  }
}
async function logout() { await pushNow(); await firebase.auth().signOut(); toast("Sessão terminada. O progresso fica neste aparelho."); }
function renderAccountBtn() {
  const b = document.getElementById("accBtn"); if (!b) return;
  if (!window.FIREBASE_CONFIG) { b.classList.add("hidden"); return; }
  b.classList.remove("hidden");
  b.innerHTML = SYNC.user && SYNC.user.photoURL ? `<img src="${esc(SYNC.user.photoURL)}" alt="" referrerpolicy="no-referrer"><i id="syncDot" data-st="${SYNC.state}"></i>` : `👤<i id="syncDot" data-st="${SYNC.state}"></i>`;
}
function pageAccount() {
  let body;
  if (!window.FIREBASE_CONFIG) {
    body = `<div class="card"><p>A sincronização ainda não está configurada. Segue as instruções do README («Login e sincronização») para ligar o Firebase — é grátis e demora uns 10 minutos.</p><p class="muted small">Até lá, o progresso fica guardado neste aparelho e podes usar Exportar/Importar em 📈 Progresso.</p></div>`;
  } else if (!SYNC.ready) {
    body = `<div class="card"><p>A carregar… Se esta mensagem não desaparecer, verifica a ligação à internet.</p></div>`;
  } else if (!SYNC.user) {
    body = `<div class="card center"><div class="big-emoji">☁️</div><p>Entra com a tua conta Google para guardar o progresso na nuvem e continuar no PC, no telemóvel ou em qualquer aparelho.</p>
      <button class="btn primary" id="lg">Entrar com Google</button>
      <p class="muted small">Ao entrar pela primeira vez, o progresso deste aparelho é enviado para a tua conta. Nos outros aparelhos é juntado automaticamente — não se perde nada.</p></div>`;
  } else {
    const u = SYNC.user;
    body = `<div class="card"><div class="acc">${u.photoURL ? `<img src="${esc(u.photoURL)}" alt="" referrerpolicy="no-referrer">` : "👤"}<div><b>${esc(u.displayName || "")}</b><div class="muted small">${esc(u.email || "")}</div></div></div>
      <p>${{ ok:"✅ Sincronizado", busy:"🔄 A sincronizar…", err:"⚠️ Erro na última sincronização", off:"" }[SYNC.state]}${SYNC.last ? ` <span class="muted small">· ${SYNC.last.toLocaleTimeString("pt-PT", { hour:"2-digit", minute:"2-digit" })}</span>` : ""}</p>
      <p class="muted small">O progresso é guardado automaticamente sempre que praticas, e atualizado quando abres a app noutro aparelho.</p>
      <div class="row wrap"><button class="btn" id="sn">🔄 Sincronizar agora</button><button class="btn ghost" id="lo">Sair</button></div></div>`;
  }
  app.innerHTML = `<h1>☁️ Conta e sincronização</h1>${body}`;
  document.getElementById("lg")?.addEventListener("click", login);
  document.getElementById("sn")?.addEventListener("click", () => pullMerge(false));
  document.getElementById("lo")?.addEventListener("click", logout);
}

// =============================================================
//  ROUTER
// =============================================================
function router() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  document.querySelectorAll(".modal").forEach(m => m.remove());
  const h = location.hash.replace(/^#\/?/, "").split("/");
  const [a, b, c] = h;
  document.querySelectorAll(".nav a").forEach(l => l.classList.toggle("active", l.dataset.r === (a || "")));
  window.scrollTo(0, 0);
  switch (a || "") {
    case "": return pageHome();
    case "letras": return b === "quiz" ? alphaQuiz("ler") : b === "ouvir" ? alphaQuiz("ouvir") : b === "escrever" ? pageWrite(c ? decodeURIComponent(c) : "А") : pageLetters();
    case "licoes": return pageUnits();
    case "licao": return c === "teste" ? unitQuiz(b) : c === "falar" ? unitSpeak(b) : pageUnit(b);
    case "vocab": return !b ? pageVocab() : c === "treino" ? themeQuiz(b) : c === "cartoes" ? flashcards(THEMES.find(t => t.id === b).words.map(w => w[0]), `#/vocab/${b}`, "Cartões") : pageTheme(b);
    case "revisao": return pageReview();
    case "exame": return levelExam(b);
    case "desafio": return cumulativeChallenge();
    case "ler": return !b ? pageReadings() : c ? readingDrill(b, c) : pageReading(b);
    case "frases": return pageSentences();
    case "plano": return pagePlan();
    case "progresso": return pageProgress();
    case "conta": return pageAccount();
    default: return route404();
  }
}
window.addEventListener("hashchange", router);
router();
initSync();
})();
