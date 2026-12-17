const $ = (x) => document.getElementById(x),
  songs = window.SONGS,
  a = $("audio");

const all = songs.map((_, i) => i);
const normalize = value => value.normalize("NFC").toLowerCase().trim();
const searchKeys = songs.map(s => normalize(s.title + " " + s.artist));
const worlds = {
  peaceful: {
    ids: [],
    notes: [
      "Chup chaap gaana suniye, logon ki nahi. 😌",
      "Kuch gaane sunte sunte pata hi nahi chalta ki hum kahan kho gaye.",
      "Chaand, purane gaane aur thodi si khamoshi. Kya combination hai yaar. 🌙",
      "Aapko bhi gaane sunte sunte imaginary duniya mein chale jaane ki aadat hai kya? 😄",
      "Aaj duniya ko thoda wait karne dijiye.",
      "Kabhi kabhi headphones lagana bhi meditation hota hai. 🎧",
      "Aapka music taste kaafi achha hai ji. Credit toh dena padega. ✨",
      "Ek shooting star dikhe toh wish maang lijiyega. Mujhe batana zaroori nahi. 🌠",
      "Kuch gaane repeat par aur kuch pal zindagi bhar yaad rehne chahiye.",
      "Main chai peeta toh nahi hoon, par aise gaanon ke saath mann karta hai. 😂",
      "Purane gaane, thandi hawa aur bina kisi deadline wali shaam.",
      "Aap bas aaram se suniye, agli playlist ki responsibility meri. 😊",
      "Kabhi kabhi bina kuch kiye bhi din khoobsurat ho sakta hai.",
      "Aapki smile aur purane gaane, dono mein ek alag hi simplicity hai. ✨",
      "Kya zaroorat hai har khamoshi ko baaton se bharne ki?",
      "Aaj ka plan: achhe gaane, achhe khayal aur zero overthinking. 😌",
      "Agar gaana achha lage toh repeat kariyega. Zindagi mein itni kanjoosi bhi achhi nahi. 😄",
      "Kuch melodies ka koi replacement nahi hota.",
      "Thodi der ke liye bhool jaiye ki kal bhi office jaana hai. 😂"
    ]
  },

  happy: {
    ids: [],
    notes: [
      "Oho! Aaj toh madam ka mood achha hai. Nazar na lage. 😄",
      "Jahan bhi hain, thoda dance toh banta hai. 💃",
      "Aap gaana gaiye, main sur check nahi karunga. Promise.",
      "Waise muskurate hue aap kuch zyada hi khoobsurat lagti hain. 😊",
      "Aaj besura gaane ki poori permission hai. Padosiyon se main baat kar lunga.",
      "Aapko meetha pasand nahi, lekin playlist itni sweet kaise hai?",
      "Aaj khush rehne ka reason nahi hai? Koi baat nahi, bina reason ke rahiye.",
      "Agar sar apne aap hilne lage hain toh gaana successful hai.",
      "Aaj Bollywood wali energy aa rahi hai ji.",
      "Aapki smile ke saamne chaand ka brightness adjustment karna padega. 🌙",
      "Chaliye ek imaginary concert karte hain. Audience mein sirf aap ho, ticket free.",
      "Aaj overthinking department ki weekly off hai.",
      "Gaana achha hai, mood achha hai. Bas ab koi office ka message na kar de.",
      "Aaj ki khushi ko kal ke liye save karne ka option hona chahiye.",
      "Smile kariye ji, Bollywood ka background music already chal raha hai. 😄",
      "Aapki playlist dekh kar lagta hai music taste mein distinction mila tha.",
      "Bas aise hi khush rahiye. Aap par ye mood kaafi suit karta hai. 😊"
    ]
  },

  sad: {
    ids: [],
    notes: [
      "Kya hua ji? Aaj chaand bhi thoda udaas lag raha hai. 🌙",
      "Aaj sab kuch theek karna zaroori nahi hai.",
      "Mann nahi hai baat karne ka? Koi baat nahi, gaane hain na.",
      "Agar aapne notice kiya toh chaand ka glow bhi kam ho gaya hai.",
      "Aaj Arijit bhai ko overtime karna padega lagta hai. 😅",
      "Ek kharab din poori zindagi ka review nahi hota.",
      "Kabhi kabhi achha gaana sunna hi din ka sabse achha decision hota hai. 🎧",
      "Aaj thoda aaram kariye. Duniya apna kaam khud bhi kar sakti hai.",
      "Sad playlist mein itne achhe gaane kyun hote hain yaar?",
      "Ek shooting star dikhe toh apne liye kuch achha maang lijiyega. 🌠",
      "Har sawaal ka jawab aaj hi milna zaroori nahi.",
      "Arijit bhai, thoda sambhal kar. Pehle se hi mood sad hai.",
      "Aadha chaand bhi khoobsurat lagta hai. Har cheez ka perfect hona zaroori nahi.",
      "Aaj productivity ka target cancel. Aaram kariye aap. 😊",
      "Agar rona aa raha hai toh ro lijiyega. Waterproof headphones ka intezaam karna padega bas.",
      "Kuch baatein waqt samjhata hai, kuch gaane.",
      "Aapki smile kahin gayi nahi hai, bas aaj thodi chhutti par hai.",
      "Kal ka din aaj se achha ho sakta hai. Usko ek chance toh dijiye.",
      "Filhaal kuch mat sochiye. Ye gaana poora sunte hain. 🌙"
    ]
  },

  angry: {
    ids: [],
    notes: [
      "Kisne mood kharab kiya madam ka? Naam bataiye, playlist se ban kar denge.",
      "Pehle gaana sunte hain, phir duniya ki burai karenge.",
      "Aap gussa kariye, main background music sambhalta hoon.",
      "Chaand ka glow bhi chala gaya. Lagta hai usko bhi pata chal gaya. 🌙",
      "Kuch logon ko ignore karna bhi ek important life skill hai.",
      "Gussa kisi aur par hai, skip button par mat nikaliyega.",
      "Aaj advice nahi dunga. Apni jaan sabko pyaari hoti hai.",
      "Jo bhi hua, uske liye apni poori shaam kharab karna unfair hai.",
      "Headphones lagaiye. Duniya ki commentary temporarily band. 🎧",
      "Aap gusse mein bhi khoobsurat lagti hongi, lekin main risk nahi lena chahta.",
      "Aaj patience ka server down lag raha hai.",
      "Chaliye ek energetic gaana lagate hain. Gusse ko dance mein convert karte hain.",
      "Kuch logon ko mute karne ka option real life mein bhi hona chahiye.",
      "Aapko meetha pasand nahi, warna chocolate offer karta. Ab gaane se hi kaam chalana padega.",
      "Aaj duniya galat hai. Is topic par discussion kal karenge.",
      "Apna sukoon kisi aur ki bewakoofi par kharch mat kariyega.",
      "Chaliye ab thoda muskuraiye. Chaand ko bhi apni brightness wapas chahiye. 😊"
    ]
  }
};

for (const [name, world] of Object.entries(worlds)) {
  world.ids = all.filter(i => songs[i].moods?.some(tag => normalize(tag) === name));
}

// Open with the catalogue note. Interleave both collections without
// borrowing another recording's personal notes or dropping longer lists.
const moodCursor = {};
function buildDeck(i) {
  const song = songs[i];
  const personal = window.songNotes?.[song.title] || [];
  const bank = worlds[mood].notes;
  const start = moodCursor[mood] || 0;
  const cards = [song.note];
  for (let j = 0; j < Math.max(bank.length, personal.length); j++) {
    if (j < bank.length) cards.push(bank[(start + j) % bank.length]);
    if (j < personal.length) cards.push(personal[j]);
  }
  moodCursor[mood] = (start + 1) % (bank.length || 1);
  const unique = [...new Set(cards.filter(Boolean))];
  return unique.length ? unique : [song.title];
}
const url = s => s.url || "https://pub-32de4399a69b45999fc71912e3b9cf1d.r2.dev/" + encodeURIComponent(s.fileName);
const fmt = n => Number.isFinite(n) ? Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0") : "–:––";
let mood = "peaceful", queue = worlds.peaceful.ids, current = -1, past = [], cat = "all";
let shuffle = false, qi = 0, bubbleTimer, waitTimer, request = 0;
const storageKey = "naghmaat-favourites";
let fav = new Set();
try { fav = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]")); } catch { }
function say(t) {
  clearTimeout(bubbleTimer);
  $("bubble").textContent = t;
  bubbleTimer = setTimeout(() => $("bubble").textContent = "", 2800);
}
// Clip only the player's animated overflow. Keep normal page scrolling
// available on short screens and leave the library dialog independent.
const stage = document.createElement("div");
stage.className = "playerStage";
const main = document.querySelector("main");
main.before(stage);
stage.append(main);
const card = $("nextQuote");
// Both layers participate in the grid, so longer notes fit under the front.
const back = document.createElement("div");
back.className = "previewNote";
back.setAttribute("aria-hidden", "true");
back.append(card.querySelector("svg").cloneNode(true), document.createElement("span"));
card.before(back);
let deckNotes = [];
function peek() { return deckNotes[qi % deckNotes.length] }
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let noteTimer, drag, ignoreClick = false;
function scheduleNote() {
  clearTimeout(noteTimer);
  if (!document.hidden && !drag && !document.querySelector("dialog[open]") && !card.matches(":focus-visible"))
    noteTimer = setTimeout(() => dismiss(), 12000);
}
function note(text) {
  $("quote").textContent = text;
  back.lastElementChild.textContent = peek();
  card.setAttribute("aria-label", text + " Next note");
  drag = null;
  card.style.transform = "";
  scheduleNote();
}
function dismiss(x = 0, y = 0) {
  if (!reduceMotion.matches) {
    const old = card.cloneNode(true);
    old.removeAttribute("id");
    old.querySelector("#quote").removeAttribute("id");
    old.className = "leaving";
    old.inert = true;
    old.setAttribute("aria-hidden", "true");
    old.style.height = card.offsetHeight + "px";
    card.parentElement.append(old);
    const side = Math.abs(x) > Math.abs(y);
    const endX = side ? Math.sign(x) * card.offsetWidth * 1.15 : 18;
    const endY = side ? 90 : y < 0 ? -200 : 200;
    const exit = old.animate([
      { transform: card.style.transform || "none", opacity: 1 },
      { transform: "translate(" + endX + "px," + endY + "px) rotate(" + (endX < 0 ? -13 : 10) + "deg)", opacity: 0 }
    ], { duration: 510, easing: "cubic-bezier(.38,0,.8,.4)", fill: "forwards" });
    exit.finished.then(() => old.remove(), () => old.remove());

  }
  const shown = back.lastElementChild.textContent;
  qi++;
  note(shown);
}
card.onpointerdown = e => {
  if (!e.isPrimary || e.button !== 0) return;
  ignoreClick = false;
  clearTimeout(noteTimer);
  drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
  card.setPointerCapture(e.pointerId);
};
card.onpointermove = e => {
  if (drag?.id !== e.pointerId) return;
  const x = e.clientX - drag.x, y = e.clientY - drag.y;
  if (Math.hypot(x, y) > 8) ignoreClick = true;
  if (ignoreClick)
    card.style.transform = "translate(" + x + "px," + y + "px) rotate(" + x / 18 + "deg)";
};
card.onpointerup = e => {
  if (drag?.id !== e.pointerId) return;
  const x = e.clientX - drag.x, y = e.clientY - drag.y;
  drag = null;
  if (Math.hypot(x, y) > 40) { ignoreClick = true; dismiss(x, y) }
  else { card.style.transform = ""; scheduleNote() }
};
card.onpointercancel = () => { drag = null; card.style.transform = ""; scheduleNote() };
card.onclick = e => { if (!ignoreClick || !e.detail) dismiss(); ignoreClick = false };
card.onblur = card.onfocus = scheduleNote;
document.addEventListener("visibilitychange", scheduleNote);
for (const dialog of document.querySelectorAll("dialog")) {
  new MutationObserver(scheduleNote).observe(dialog, { attributes: true, attributeFilter: ["open"] });
}
function toggle(el, on) {
  el.classList.toggle("active", on);
  el.setAttribute("aria-pressed", String(on));
}
function sync() {
  document.body.classList.toggle("playing", !a.paused);
  $("play").setAttribute("aria-label", a.paused ? "Play" : "Pause");
  toggle($("heart"), fav.has(songs[current].id));
  toggle($("shuffle"), shuffle);
  toggle($("repeat"), a.loop);
}
function setLoading(active) {
  clearTimeout(waitTimer);
  const button = $("play");
  if (!active) {
    button.removeAttribute("aria-busy");
    return;
  }
  waitTimer = setTimeout(() => {
    if (!a.paused && !a.ended && !a.error && a.readyState < 3)
      button.setAttribute("aria-busy", "true");
  }, 160);
}
function status(t) {
  setLoading(false);
  $("status").textContent = t;
}
function progress() {
  const seek = $("seek");
  $("elapsed").textContent = fmt(a.currentTime);
  $("duration").textContent = fmt(Number.isFinite(a.duration) ? a.duration : songs[current].duration);
  seek.value = a.duration ? 1000 * a.currentTime / a.duration : 0;
  seek.style.setProperty("--done", seek.value / 10 + "%");
  seek.setAttribute("aria-valuetext", fmt(a.currentTime) + " of " + fmt(a.duration));
}
// Keep a single audio session. Skip a broken URL, but stop on a network outage.
const failed = new Set();
let wantsAudio = false;
function unavailable() {
  if (!wantsAudio || !a.error) return;
  const next = queuedIndex;
  failed.add(current);
  if (navigator.onLine && failed.size < 3 && !failed.has(next)) {
    track(next, true, false);
    say("Skipped an unavailable recording.");
  } else {
    wantsAudio = false;
    status("Couldn’t load audio. Tap play to retry.");
    sync();
  }
}
function play() {
  const id = ++request;
  wantsAudio = true;
  if (a.error) a.load();
  status("");
  a.play().catch(err => {
    if (id !== request || err.name === "AbortError") return;
    if (a.error) { unavailable(); return; }
    wantsAudio = false;
    status(err.name === "NotAllowedError" ? "Tap play to listen." : "Couldn’t load this song. Tap play to retry.");
    sync();
  });
}
function track(i, start = true, remember = true) {
  if (remember) failed.clear();
  if (remember && current >= 0 && i !== current) { past.push(current); if (past.length > 200) past.shift(); }
  current = i;
  const s = songs[i];
  $("title").textContent = s.title;
  $("artist").textContent = s.artist;
  deckNotes = buildDeck(i);
  qi = 1;
  note(deckNotes[0]);
  $("pick").hidden = !s.rohanFavourite;
  planNext();
  refreshLines();
  status("");
  // Use one audio element. No background requests for library rows.
  a.preload = "none";
  a.src = url(s);
  $("elapsed").textContent = "0:00";
  $("duration").textContent = fmt(s.duration);
  $("seek").value = 0;
  $("seek").style.setProperty("--done", "0%");
  $("seek").setAttribute("aria-valuetext", "0:00 of " + fmt(s.duration));
  sync();
  if ("mediaSession" in navigator && window.MediaMetadata)
    navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: s.artist, album: "naghmaat." });
  if (start) play();
  if ($("sheet").open) {
    $("list").querySelector(".current")?.classList.remove("current");
    const row = $("list").querySelector('[data-track="' + i + '"]');
    row?.classList.add("current");
  }
}
let queuedIndex;
function planNext() {
  const start = queue.indexOf(current);
  const nextInOrder = queue.slice(start + 1).concat(queue.slice(0, start + 1)).filter(i => !failed.has(i));
  const choices = shuffle && nextInOrder.filter(i => songs[i].title.split(" (")[0] !== songs[current].title.split(" (")[0]);
  const next = shuffle && choices.length ? choices[Math.floor(Math.random() * choices.length)] : nextInOrder[0] ?? current;
  queuedIndex = next;
  $("queued").textContent = songs[next].title;
  $("upNext").setAttribute("aria-label", "Play next song, " + songs[next].title);
  fitLine($("queued").parentElement);
}
new ResizeObserver(() => fitLine($("queued").parentElement)).observe($("queued").parentElement);
$("upNext").onclick = advance;
function advance() {
  track(queuedIndex);
}
function previous() {
  if (a.currentTime > 4) { a.currentTime = 0; return; }
  track(past.pop() ?? queue[(queue.indexOf(current) + queue.length - 1) % queue.length], true, false);
}
$("play").onclick = () => {
  if (a.paused || a.error) { failed.clear(); play() }
  else { wantsAudio = false; a.pause() }
};
$("prev").onclick = previous;
$("next").onclick = advance;
$("shuffle").onclick = () => { shuffle = !shuffle; planNext(); sync(); say(shuffle ? "I’ll surprise you!" : "Back in order.") };
$("repeat").onclick = () => { a.loop = !a.loop; sync(); say(a.loop ? "This one on repeat. ♡" : "Repeat off") };
$("heart").onclick = () => {
  const id = songs[current].id;
  if (fav.has(id)) fav.delete(id); else fav.add(id);
  sync();
  say(fav.has(id) ? "Saved to your favourites ♡" : "Removed from favourites");
  try { localStorage.setItem(storageKey, JSON.stringify([...fav])) } catch { say("Saved for this visit only.") }
};
a.onplay = () => { sync(); setLoading(a.readyState < 3) };
function spinning(on) { document.body.classList.toggle("spinning", on) }
a.addEventListener("playing", () => spinning(true));
for (const event of ["pause", "waiting", "ended", "error", "emptied"])
  a.addEventListener(event, () => spinning(false));
a.onpause = () => { if (a.paused && !a.error) status(""); sync() };
a.onplaying = () => { failed.clear(); status(""); sync() };
a.onwaiting = () => setLoading(!a.paused);
a.onseeking = () => setLoading(!a.paused && a.readyState < 3);
a.oncanplay = () => setLoading(false);
a.onerror = () => { setLoading(false); unavailable() };
a.addEventListener("ended", () => setLoading(false));
a.onended = () => { if (wantsAudio && a.ended) advance() };
a.ontimeupdate = a.ondurationchange = progress;
$("seek").oninput = () => {
  const seconds = Number.isFinite(a.duration) ? a.duration : songs[current].duration;
  if (seconds) {
    if (!a.readyState) a.preload = "metadata";
    a.currentTime = seconds * $("seek").value / 1000;
  }
  progress();
};
if ("mediaSession" in navigator) {
  for (const [action, fn] of Object.entries({ nexttrack: advance, previoustrack: previous }))
    try { navigator.mediaSession.setActionHandler(action, fn) } catch { }
}
document.querySelectorAll("dialog").forEach(d => {
  d.querySelector(".close").onclick = () => d.close();
  d.onclick = e => { if (e.target === d && (e.clientX < d.getBoundingClientRect().left || e.clientX > d.getBoundingClientRect().right || e.clientY < d.getBoundingClientRect().top || e.clientY > d.getBoundingClientRect().bottom)) d.close() };
});
$("change").onclick = () => $("welcome").showModal();
document.querySelectorAll("button[data-mood]").forEach(b => {
  b.onclick = () => {
    mood = b.dataset.mood;
    document.body.dataset.mood = mood;
    $("art").src = b.querySelector("img").src;
    $("art").alt = "A woman in a navy sari with dark grey headphones and a black iPhone mini on a crescent moon, feeling " + mood;
    say("");
    $("world").textContent = b.querySelector("b").textContent;
    $("welcome").close();
    failed.clear();
    queue = worlds[mood].ids;
    past = [];
    track(queue[0], true, false);

    document.querySelectorAll("button[data-mood]").forEach(el => toggle(el, el === b));
  };
});
toggle(document.querySelector('button[data-mood="peaceful"]'), true);

function fitLine(line) {
  const text = line.firstElementChild;
  const distance = Math.ceil(text.getBoundingClientRect().width - line.clientWidth);
  if (line.dataset.travel === String(distance)) return;
  line.dataset.travel = distance;
  text.classList.remove("moving");
  if (distance > 1) {
    text.style.setProperty("--offset", -distance + "px");
    text.style.setProperty("--travel", Math.max(4, distance / 25 + 2) + "s");
    text.classList.add("moving");
  }
}
function refreshLines() {
  document.querySelectorAll("section .metadata .line, #upNext .line").forEach(line => {
    delete line.dataset.travel;
    line.firstElementChild.classList.remove("moving");
    fitLine(line);
  });
}
const visibleLines = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting) fitLine(target);
    else { target.firstElementChild.classList.remove("moving"); delete target.dataset.travel; }
  }
}, { root: $("list") });
new ResizeObserver(() => document.querySelectorAll("section .metadata .line, #upNext .line").forEach(fitLine)).observe(document.querySelector(".metadata"));
document.fonts.ready.then(refreshLines);
let results = [];
function draw() {
  const q = normalize($("search").value);
  const list = $("list");
  visibleLines.disconnect();
  document.querySelectorAll("[data-cat]").forEach(b => toggle(b, b.dataset.cat === cat));
  const items = cat === "mood" ? worlds[mood].ids : all;
  results = items.filter(i => (cat !== "fav" || fav.has(songs[i].id)) && searchKeys[i].includes(q));
  $("count").textContent = results.length + " of " + songs.length;
  const rows = document.createDocumentFragment();
  if (!results.length) rows.append(q ? "No matching songs." : "Tap the heart on a song to save it here.");
  for (const i of results) {
    const b = document.createElement("button"), info = document.createElement("span");
    b.className = i === current ? "song current" : "song";
    b.dataset.track = i;
    info.className = "metadata";
    for (const key of ["title", "artist"]) {
      const line = document.createElement(key === "artist" ? "small" : "span");
      line.className = "line";
      const text = document.createElement("span");
      text.textContent = songs[i][key];
      line.append(text);
      info.append(line);
      visibleLines.observe(line);
    }
    if (songs[i].rohanFavourite) {
      const tag = document.createElement("small");
      tag.className = "rohan";
      tag.textContent = "♥ Rohan’s favourite";
      info.append(tag);
    }
    b.append(info);
    rows.append(b);
  }
  list.replaceChildren(rows);
  list.scrollTop = 0;
}
$("list").onclick = e => {
  const b = e.target.closest("[data-track]");
  if (!b) return;
  $("sheet").close();
  failed.clear();
  queue = cat === "all" ? all : cat === "mood" ? worlds[mood].ids : all.filter(i => fav.has(songs[i].id));
  past = [];
  track(Number(b.dataset.track), true, false);
};
$("sheet").addEventListener("close", () => { if (!$("sheet").open) visibleLines.disconnect() });
document.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => {
  cat = b.dataset.cat;
  $("search").value = "";
  draw();
});
$("library").onclick = () => {
  document.querySelector('[data-cat="all"]').click();
  $("sheet").showModal();
};
$("search").oninput = draw;
let taps = 0, startPoint, swipeTime = -1000;
const responses = ["Your personal radio host, reporting for duty!", "Chaand bhi tumhare saath gunguna raha hai.", "Requests are always welcome.", "The night shift has the best playlist.", "Lata ji fan club. You’re the president, obviously."];
$("portrait").onclick = e => { if (!e.detail || performance.now() - swipeTime > 400) say(responses[taps++ % responses.length]); };
$("portrait").onpointerdown = e => { startPoint = [e.clientX, e.clientY]; e.currentTarget.setPointerCapture(e.pointerId) };
$("portrait").onpointerup = e => {
  if (!startPoint) return;
  const dx = e.clientX - startPoint[0], dy = e.clientY - startPoint[1];
  startPoint = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    swipeTime = performance.now();
    dx < 0 ? advance() : previous();
  }
};
track(queue[0] ?? 0, false);
const welcomeKey = "naghmaat-welcomed";
const intro = $("intro");
let welcomed = false;
try { welcomed = localStorage.getItem(welcomeKey) === "yes" } catch { }
if (!welcomed) {
  intro.addEventListener("close", () => {
    try { localStorage.setItem(welcomeKey, "yes") } catch { }
    scheduleNote();
  }, { once: true });
  intro.querySelector("form").onsubmit = () => play();
  intro.showModal();
}
// Draw the landscape only when its dimensions change.
function landscape() {
  const sky = $("sky"), w = sky.clientWidth, h = sky.clientHeight;
  let seed = 841;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  let art = "";
  for (let i = 0; i < Math.min(1400, w * h / 1450); i++) {
    const x = rand() * w, y = rand() * h * .8, r = .4 + rand() * 1.2;
    if (y < 72 && (w < 600 || x < 250 || x > w - 320)) continue;
    if (Math.abs(x - w / 2) < Math.min(85, w * .18) && y > h * .15 && y < h * .42) continue;
    art += i % 27 === 0 ? '<path transform="translate(' + x + ' ' + y + ')" fill="#ffdfac" d="M0-6Q0 0 4 0Q0 0 0 6Q0 0-4 0Q0 0 0-6"/>' :
      '<circle fill="#fff7eb" opacity="' + (.25 + rand() * .7) + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>';
  }
  for (const [layer, color] of ["#544375", "#392f5c", "#241f44", "#15142f"].entries()) {
    let path = "M0 " + h;
    for (let x = 0; x < w + 7; x += 6) {
      const side = Math.abs(x / w - .5) * 2;
      const y = h * (.72 + layer * .092 - .18 * side ** 1.7 + .035 * Math.sin(x / 87 + layer * 4) + .014 * Math.cos(x / 36 + layer) + rand() * .009);
      path += "L" + x + " " + y;
      if (layer >= 2) {
        const size = rand() ** 2 * (layer === 3 ? 115 : 50) * side + 6;
        art += '<path fill="' + color + '" transform="translate(' + x + ' ' + y + ') scale(' + size / 100 + ')" d="M0-100L-11-57-5-61-17-33-9-37-22 0-3-5-3 14H3V-5L22 0 9-37 17-33 5-61 11-57Z"/>';
      }
    }
    art += '<path fill="' + color + '" d="' + path + 'V' + h + 'Z"/>';
  }
  sky.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' + art + '</svg>';
}
new ResizeObserver(landscape).observe($("sky"));



