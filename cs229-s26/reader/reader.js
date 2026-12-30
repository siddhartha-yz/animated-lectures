(() => {
'use strict';
const $ = key => document.getElementById(key);
const {lectures, book, credit} = JSON.parse($('catalog').textContent);
const byId = Object.fromEntries(lectures.map(o => [o.id, o]));
const film = $('film'), camera = $('camera'), dry = $('dry'), list = $('list');
const q = $('q'), dialog = $('modal'), content = $('content'), seek = $('seek');
const press = (el, yes) => el.setAttribute('aria-pressed', String(yes));
const el = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
function icon(id) {
  const ns = 'http://www.w3.org/2000/svg';
  const node = document.createElementNS(ns, 'svg');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', '#i-' + id);
  node.setAttribute('aria-hidden', 'true');
  node.append(use);
  return node;
}
const clip = (v, a, b) => Math.max(a, Math.min(b, Number(v) || 0));
const pad = n => String(n).padStart(2,'0');
function stamp(frame) {
  const s = Math.max(0, Math.floor(frame / 60));
  return (s >= 3600 ? Math.floor(s/3600) + ':' : '') + pad(Math.floor(s/60) % 60) + ':' + pad(s % 60);
}
function before(items, frame) {
  let a = 0, b = items.length;
  while (a < b) {
    const m = (a + b) >> 1;
    if (items[m][0] <= frame) a = m + 1; else b = m;
  }
  return a-1;
}
function progress(control) {
  control.style.setProperty('--percent', 100 * Number(control.value) / Number(control.max) + '%');
}
let msgTimer;
function notice(message, keep=false) {
  clearTimeout(msgTimer);
  $('notice').hidden = !message;
  $('notice').textContent = message;
  if (message && !keep) msgTimer = setTimeout(() => { $('notice').hidden = true; }, 2050);
}
let ep, nextFrame = null, cover = true, board = false, music = true, silent = false;
let openingDry = false;
let tab = 'chapters', scope = 'all', currentMark, currentRow, follow = true, canSave = true;
let saving = 0, showing = -1, activeChapter = -1;
const state = {last:lectures[0].id, positions:{}, marks:[], rate:1, level:85, music:true};
const key = 'cs229-s26.reader.v1.' + lectures.map(o => o.id).join('.');
const validFrame = (id, f) => Object.hasOwn(byId, id) && Number.isInteger(f) && f >= 0 && f < byId[id].frames;
try {
  const old = JSON.parse(localStorage.getItem(key));
  if (old) {
    if (Object.hasOwn(byId, old.last)) state.last = old.last;
    if (Number.isFinite(old.level)) state.level = old.level;
    if (Number.isFinite(old.rate)) state.rate = old.rate;
    state.music = old.music !== false;
    for (const o of lectures) {
      const frame = old.positions?.[o.id];
      if (validFrame(o.id, frame)) state.positions[o.id] = frame;
    }
    if (Array.isArray(old.marks)) state.marks = old.marks.filter(p => p && validFrame(p.id, p.frame));
  }
} catch (e) { if (!(e instanceof SyntaxError)) canSave = false; }
function store() {
  if (!canSave) return;
  try { localStorage.setItem(key, JSON.stringify(state)); } catch { canSave = false; }
}
const at = () => nextFrame ?? Math.floor(film.currentTime * 60 + .001);
function remember(force = false) {
  if (!ep || nextFrame !== null || !film.readyState || film.error) return;
  const now = performance.now();
  if (!force && now - saving < 5000) return;
  state.positions[ep.id] = film.ended || at() >= ep.frames-60 ? 0 : at();
  state.last = ep.id;
  saving = now;
  store();
}
window.addEventListener('pagehide', () => remember(true));
document.addEventListener('visibilitychange', () => { if (document.hidden) remember(true); });
function hideCover() {
  if (!cover) return;
  cover = false;
  $('still').hidden = $('start').hidden = true;
}
function setVolume() {
  const level = Number($('level').value);
  const mute = silent || !level;
  film.volume = level/100;
  dry.volume = level/100 * Math.pow(10, ep.gain/20);
  camera.muted = true;
  const useFilm = music || openingDry;
  dry.muted = mute || useFilm;
  film.muted = mute || !useFilm;
  $('mute').replaceChildren(icon(mute ? 'quiet':'sound'));
  $('mute').setAttribute('aria-label', mute ? '恢复声音' : '静音');
  state.level = level;
  progress($('level'));
}
function setRate() {
  state.rate = parseFloat($('speed').value);
  for (const a of [film, camera, dry]) a.defaultPlaybackRate = a.playbackRate = state.rate;
}
function setCamera() {
  press($('source'), board);
  if (!board) { camera.classList.remove('current'); cameraStart = null; }
  if (board && !camera.hasAttribute('src')) { camera.preload = 'auto'; camera.src = ep.source; }
  if (!board) camera.pause();
}
function setAux() {
  setCamera();
  press($('music'), music);
  $('music').lastElementChild.textContent = music ? '配乐' : '无配乐';
  if (!music && !dry.hasAttribute('src')) { dry.preload = 'auto'; dry.src = ep.dry; }
  if (music) { openingDry = false; dry.pause(); }
  if (ep.dry) state.music = music;
  setVolume();
  setRate();
  scoreAt(at());
}
function fallback(media, failure) {
  if (failure?.name === 'AbortError') return;
  if (media === camera && board) {
    board = false;
    notice('原课画面暂时无法打开，已返回动画');
  } else if (media === dry && !music) {
    music = true;
    notice('无配乐音频暂时无法打开，已恢复成片声音');
  } else return;
  setAux();
}

/* Follow the audible track. Only the muted pictures can be sped up or slowed
   for drift. Hard alignment is reserved for a seek, pause or decoder stall. */
let silentSeek = false, syncFrame = 0, nextSync = 0, cameraStart = null;
function clock() {
  return music || openingDry || dry.readyState < 2 || dry.paused || dry.seeking ? film : dry;
}
function followAudio(video, master) {
  if (video === master) {
    if (video.playbackRate !== state.rate) video.playbackRate = state.rate;
    return;
  }
  if (video.readyState < 2 || video.seeking || master.seeking || master.paused) return;
  const delta = master.currentTime - video.currentTime;
  // A seek may itself take more than half a second on a slow decoder. Let the
  // hidden camera catch up in motion instead of repeatedly restarting that seek.
  const joining = video === camera && !camera.classList.contains('current');
  if (Math.abs(delta) > (joining ? 6 : .48) * state.rate && master.readyState >= 3) {
    if (video === film) silentSeek = true;
    else camera.classList.remove('current');
    video.currentTime = Math.min(master.currentTime, video.duration);
    return;
  }
  // Keep the animation visible while the newly opened camera catches up.
  const offset = Math.abs(delta) < .012 ? 0 : joining ?
    clip(delta * 8, Math.max(-.65,.3-state.rate), 1.15) :
    clip(Math.round(delta*180)/100, -.18, .18);
  const newRate = state.rate + offset;
  if (Math.abs(video.playbackRate - newRate) > .015 || !offset && video.playbackRate!==state.rate) video.playbackRate = newRate;
}
function track(now) {
  syncFrame = 0;
  if (film.paused || (!board && music)) return;
  if (now >= nextSync) {
    nextSync = now + 90;
    const reference = clock();
    followAudio(film, reference);
    if (board) { showCamera(); followAudio(camera, reference); }
  }
  syncFrame = requestAnimationFrame(track);
}
function sync(force = false, only = null) {
  if (nextFrame !== null || !film.readyState) return;
  // A camera toggle or its metadata event should never seek the audible track.
  // On a real transport seek, both tracks still take their position from the film.
  const target = only === camera && !film.paused ? clock().currentTime : film.currentTime;
  for (const media of [camera, dry]) {
    if (only && only !== media) continue;
    if (media === camera ? !board : music) continue;
    if (!media.readyState || media.error) continue;
    if ((force || (film.paused && !media.seeking)) && Math.abs(media.currentTime-target)>.004) {
      media.currentTime = Math.min(target, media.duration);
    }
    if (film.paused || (film.seeking && !silentSeek)) {
      media.pause();
    } else if (media.paused && !media.ended) {
      media.play().catch(e => fallback(media, e));
    }
  }
  if (board && film.paused) showCamera();
  if (music && film.playbackRate!==state.rate) film.playbackRate = state.rate;
  if (!syncFrame && !film.paused && (board || !music)) syncFrame = requestAnimationFrame(track);
}
for (const a of [camera, dry]) {
  a.addEventListener('loadedmetadata', () => sync(true, a));
  a.addEventListener('error', () => fallback(a, a.error));
  a.addEventListener('canplay', () => sync());
}
function showCamera() {
  if (!board || camera.readyState < 2 || camera.seeking || film.seeking ||
      nextFrame !== null || camera.classList.contains('current')) return;
  // A seeked event can precede the first *moving* frame by several audio buffers.
  if (!film.paused && !camera.ended && (cameraStart === null ||
      camera.paused || camera.currentTime <= cameraStart + .01)) return;
  const target = film.paused ? film.currentTime : clock().currentTime;
  if (Math.abs(camera.currentTime - Math.min(target, camera.duration)) > .045) return;
  camera.playbackRate = state.rate;
  camera.classList.add('current');
}
camera.addEventListener('playing', () => { cameraStart = camera.currentTime; });
camera.addEventListener('loadeddata', showCamera);
camera.addEventListener('seeked', showCamera);
$('source').onclick = () => {
  board = !board;
  hideCover();
  setCamera();
  sync(true, camera);
};
$('music').onclick = () => {
  music = !music;
  // Keep the mix audible while the clean recording opens and finds its place.
  openingDry = !music && !film.paused && !film.seeking && film.readyState >= 3;
  setAux();
  sync(true, dry);
  store();
};
dry.addEventListener('playing', () => {
  if (!openingDry || dry.paused || dry.seeking || dry.readyState < 3) return;
  openingDry = false;
  setVolume();
});
$('mute').onclick = () => {
  silent = !silent;
  if (!$('level').valueAsNumber) { $('level').value = 60; silent = false; }
  setVolume();
};
$('level').oninput = () => { silent = false; setVolume(); };
$('level').onchange = store;
$('speed').onchange = () => { setRate(); sync(); store(); $('speed').blur(); };
async function full() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if ($('player').requestFullscreen) await $('player').requestFullscreen();
    else if (film.webkitEnterFullscreen) film.webkitEnterFullscreen();
  } catch { notice('请使用浏览器的全屏功能'); }
}
document.addEventListener('fullscreenchange', () => {
  $('full').replaceChildren(icon(document.fullscreenElement ? 'exit':'full'));
  $('full').setAttribute('aria-label', document.fullscreenElement ? '退出全屏':'全屏');
});
$('full').onclick = full;
function play() {
  hideCover();
  film.play().catch(e => {
    if (e.name !== 'AbortError') notice('请用本地播放器打开下方的内嵌版', true);
  });
}
function toggle() { if (film.paused) play(); else film.pause(); }
$('screen').onclick = $('play').onclick = toggle;
$('still').onerror = hideCover;
film.addEventListener('error', () => {
  hideCover();
  camera.pause(); dry.pause();
  notice('未能打开成片，请核对本地文件，或用 mpv 查看', true);
});
function drawPlay() {
  $('play').replaceChildren(icon(film.paused ? 'play':'pause'));
  $('play').setAttribute('aria-label', film.paused ? '播放':'暂停');
}
film.onplay = () => { hideCover(); drawPlay(); sync(); };
film.onpause = () => {
  camera.pause();
  dry.pause();
  if (openingDry) { openingDry = false; setVolume(); }
  sync(true);
  drawPlay();
  remember(true);
};
film.onwaiting = () => { if (!silentSeek) { camera.pause(); dry.pause(); } };
film.onseeking = () => {
  if (silentSeek) return;
  camera.classList.remove('current');
  camera.pause();
  dry.pause();
};
film.onseeked = () => {
  if (silentSeek) { silentSeek = false; sync(); return; }
  updatePlayhead(true);
  sync(true);
  remember(true);
};
film.onplaying = () => { sync(); drawPlay(); };
film.ontimeupdate = () => { updatePlayhead(); sync(); remember(); };
film.onended = () => { remember(true); notice(ep === lectures.at(-1) ? '本讲结束' : '已到本讲末尾，按 ] 进入下一讲'); };
film.onloadedmetadata = () => {
  const target = nextFrame ?? 0;
  nextFrame = null;
  if (target) film.currentTime = target / 60;
  setRate();
  sync(true);
  updatePlayhead(true);
};
function jump(frame, start = false) {
  silentSeek = false;
  hideCover();
  frame = Math.round(clip(frame, 0, ep.frames - 1));
  if (nextFrame !== null || !film.readyState) nextFrame = frame;
  else film.currentTime = frame / 60;
  follow = true;
  updatePlayhead(true);
  if (start) play();
}
function localLink(id, path) {
  const a = $(id);
  a.hidden = !path;
  if (path) a.href = path;
  else a.removeAttribute('href');
}
function loadCourse(o, frame = 0, start = false, preview = false) {
  remember(true);
  film.pause();
  openingDry = false;
  for (const a of [camera, dry]) {
    a.pause();
    a.removeAttribute('src');
    a.load();
  }
  camera.classList.remove('current');
  cameraStart = null;
  silentSeek = false;
  ep = o;
  board = board && !!ep.source;
  music = !ep.dry || state.music;
  $('source').hidden = $('source').disabled = !ep.source;
  $('music').hidden = $('music').disabled = !ep.dry;
  $('score').hidden = !ep.score.length;
  const cues = document.querySelector('[data-tab=cues]');
  cues.hidden = cues.disabled = !ep.cues.length;
  if (!ep.cues.length && tab === 'cues') tab = 'chapters';
  $('range').hidden = lectures.length < 2;
  q.placeholder = lectures.some(o => o.cues.length) ? '搜章节或中英文原句' : '搜章节';
  nextFrame = Math.round(clip(frame, 0, ep.frames - 1));
  cover = !nextFrame && !start && preview && !board;
  if (ep.cover) $('still').src = ep.cover;
  else $('still').removeAttribute('src');
  $('still').hidden = !cover || !ep.cover;
  $('start').hidden = !cover;
  seek.max = ep.frames - 1;
  $('ep').textContent = ep.id;
  $('title').textContent = ep.title;
  $('byline').textContent = ep.teacher + '　·　Lecture ' + Number(ep.number) + '　·　' + ep.clock;
  $('end').textContent = ep.clock;
  localLink('hardLink', ep.film);
  localLink('softLink', ep.soft);
  localLink('original', ep.source);
  document.title = ep.id + ' ' + ep.title + ' · CS229';
  const intro = el('span');
  intro.append(icon('book'), '讲义');
  $('notes').replaceChildren(intro);
  $('notes').hidden = !book || !ep.notes.length;
  for (const [ref,page] of book ? ep.notes : []) {
    const link = el('a', ref);
    link.href = book + '#page=' + page;
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = '讲义印刷页 ' + ref + '，PDF 第 ' + page + ' 页';
    $('notes').append(link);
  }
  notice('');
  film.src = ep.film;
  setAux();
  activeChapter = -1;
  showing = -1;
  follow = true;
  $('watch').scrollTop = 0;
  list.classList.toggle('long', ep.frames >= 216000);
  drawPlay();
  renderList();
  updatePlayhead(true);
  if (start) play();
}
function go(o, frame, start = !film.paused) {
  if (dialog.open) dialog.close();
  if (o === ep) jump(frame, start);
  else loadCourse(o, frame, start);
}
function step(n) {
  const i = before(ep.chapters, at()) + n;
  if (i < 0) return jump(0);
  if (i >= ep.chapters.length) {
    const o = lectures[lectures.indexOf(ep)+1];
    if (o) go(o, 0);
    return;
  }
  jump(ep.chapters[i][0]);
}
$('back').onclick = () => step(-1);
$('next').onclick = () => step(1);
seek.oninput = () => jump(seek.valueAsNumber);
seek.onpointermove = e => {
  if (e.pointerType === 'touch') return;
  const area = seek.getBoundingClientRect();
  const x = clip(e.clientX - area.left, 0, area.width);
  const target = Math.floor(x * seek.max / area.width);
  const output = $('jump');
  output.textContent = stamp(target) + '　' + ep.chapters[before(ep.chapters,target)][1];
  output.hidden = false;
  const half = output.offsetWidth/2;
  output.style.left = clip(x, half, area.width-half) + 'px';
};
seek.onpointerleave = () => { $('jump').hidden = true; };
function scoreAt(frame) {
  const match = ep.score.find(([a,b]) => a*60 <= frame && frame < b*60);
  const text = !music ? '无配乐' : match ? match[2] : '课堂原声';
  if ($('score').textContent !== text) $('score').textContent = text;
}
function updatePlayhead(force = false) {
  const f = at(), sec = Math.floor(f/60), chapter = before(ep.chapters,f);
  if (sec !== showing || force) {
    showing = sec;
    $('now').textContent = stamp(f);
    scoreAt(f);
  }
  if (activeChapter !== chapter || force) {
    activeChapter = chapter;
    $('topic').textContent = ep.chapters[chapter][1];
    $('back').disabled = !chapter && f === 0;
    $('next').disabled = chapter === ep.chapters.length - 1 && ep === lectures.at(-1);
    $('next').title = chapter === ep.chapters.length - 1 ? '下一讲  ]':'下一章  ]';
  }
  if (f && $('back').disabled) $('back').disabled = false;
  seek.value = f;
  progress(seek);
  currentMark = state.marks.find(m => m.id === ep.id && Math.abs(m.frame - f) < 45);
  press($('pin'), !!currentMark);
  $('pin').title = currentMark ? '删除这一秒的书签  S':'在这一秒留书签  S';
  focusRow(force);
}
/* Navigation and full-text search. Keep out-of-view results out of the DOM. */
const normalized = s => s.normalize('NFKC').toLocaleLowerCase().replace(/[’‘]/gu, "'").replace(/\s+/gu, ' ').trim();
const selection = () => normalized(q.value);
const index = new Map();
function corpus(o) {
  if (index.has(o)) return index.get(o);
  const entries = [
    ...o.chapters.map(([f,zh]) => ({f,zh,en:'',caption:false})),
    ...o.cues.map(([f,,zh,en]) => ({f,zh,en,caption:true}))
  ].sort((a,b) => a.f-b.f);
  for (const row of entries) row.text = normalized(row.zh + ' ' + row.en);
  index.set(o,entries);
  return entries;
}
function spanMatch(parent, text, terms) {
  if (!terms?.length) { parent.append(text); return; }
  const v = normalized(text);
  if (v.length !== text.length) { parent.append(text); return; }
  let i=0;
  while (i<v.length) {
    let first = v.length, length = 0;
    for (const word of terms) {
      const j = v.indexOf(word,i);
      if (j >= 0 && (j < first || (j===first && word.length > length))) {
        first = j;
        length = word.length;
      }
    }
    if (first>i) parent.append(text.slice(i,first));
    if (length) parent.append(el('mark',text.slice(first,first+length)));
    i=first+length;
  }
}
function entry(o, f, zh, en, terms = null, caption = false) {
  const item = el('button', null, caption || en ? 'entry cue':'entry');
  const words = el('span');
  spanMatch(words,zh,terms);
  if (en) {
    const english = el('small');
    english.lang = 'en';
    spanMatch(english,en,terms);
    words.append(english);
  }
  item.dataset.frame = f;
  item.dataset.course = o.id;
  item.append(el('time',stamp(f)), words);
  item.onclick = () => {
    if (getSelection().toString()) return;
    go(o, f);
    item.blur();
    if (selection()) labelMatch();
  };
  return item;
}
let highlighted, queryTimer, queryKey = '', lastHit;
function labelMatch() {
  if (highlighted) highlighted.removeAttribute('aria-current');
  const mark = lastHit;
  const active = mark && mark.o === ep && Math.abs(at() - mark.f) < 2;
  highlighted = active ? mark.button : list.querySelector('[data-course="' + ep.id + '"][data-frame="'+at()+'"]');
  if (highlighted) highlighted.setAttribute('aria-current','true');
}
function search() {
  clearTimeout(queryTimer);
  const text = selection();
  if (!text) { renderList(); return; }
  const token = text.split(' ');
  const result = [];
  let total = 0;
  const hits = scope === 'all' ? lectures : [ep];
  const k = scope + '/' + (scope === 'one' ? ep.id : '') + '/' + text;
  if (k === queryKey) return;
  queryKey = k;
  for (const o of hits) {
    const group = corpus(o).filter(row => token.every(t => row.text.includes(t)));
    if (!group.length) continue;
    total += group.length;
    result.push({o,group});
  }
  currentRow = null;
  $('tabs').hidden = true;
  $('results').hidden = false;
  $('count').textContent = total.toLocaleString() + ' 处';
  list.replaceChildren();
  list.scrollTop = 0;
  let g=0, i=0;
  function more() {
    const fragment = document.createDocumentFragment();
    for (let p=0; p<100 && g<result.length; p++) {
      const {o, group} = result[g];
      if (!i) fragment.append(el('p', o.id + '　' + o.title + ' · ' + group.length, 'match-title'));
      const row = group[i++];
      const b = entry(o, row.f, row.zh, row.en, token, row.caption);
      b.addEventListener('click', () => { lastHit = {o,f:row.f,button:b}; labelMatch(); });
      fragment.append(b);
      if (i>=group.length) { g++; i=0; }
    }
    if (g<result.length) {
      const button = el('button','查看更多','more');
      button.onclick = () => { button.remove(); more(); };
      fragment.append(button);
    }
    list.append(fragment);
  }
  more();
  if (!total) list.append(el('p', '未找到匹配的章节或原句。试试缩短关键词，或改用英文。', 'explain'));
}
function find() {
  clearTimeout(queryTimer);
  queryTimer = setTimeout(search, 110);
}
q.oninput = e => { if (!e.isComposing) find(); };
q.oncompositionend = find;
q.onkeydown = e => {
  if (e.isComposing) return;
  if (e.key === 'Escape') { e.preventDefault(); clearSearch(); }
  if (e.key === 'Enter' && selection()) {
    e.preventDefault();
    search();
    const result = list.querySelector('.entry');
    if (result) { q.blur(); result.click(); }
  }
};
function clearSearch() {
  clearTimeout(queryTimer);
  q.value = '';
  q.blur();
  tab = tab === 'saved' ? 'chapters' : tab;
  follow = true;
  renderList();
}
$('closeSearch').onclick = clearSearch;
const scopeButtons = document.querySelectorAll('[data-scope]');
for (const button of scopeButtons) button.onclick = () => {
  scope = button.dataset.scope;
  for (const b of scopeButtons) press(b,b===button);
  search();
};
const tabButtons = document.querySelectorAll('[data-tab]');
for (const button of tabButtons) button.onclick = () => {
  tab = button.dataset.tab;
  follow = true;
  renderList();
  button.blur();
};
function center(item, force) {
  if (!item) return;
  const box = list.getBoundingClientRect(), line = item.getBoundingClientRect();
  if (force || line.top < box.top + 6 || line.bottom > box.bottom-10) {
    list.scrollTop += line.top - box.top - (box.height - line.height)*.4;
  }
}
function focusRow(force = false) {
  if (selection() || tab === 'saved' || !list.firstChild) return;
  const f = at();
  const rows = ep[tab];
  const idx = before(rows, f);
  const i = tab === 'cues' && idx >= 0 && f >= rows[idx][1] ? -1 : idx;
  const target = list.children[i];
  if (currentRow !== target || force) {
    if (currentRow) currentRow.removeAttribute('aria-current');
    currentRow = target;
    if (target) target.setAttribute('aria-current','true');
    if (follow) center(target || list.children[Math.max(0,idx)],force);
  }
}
function untrack() { follow = false; }
for (const action of ['wheel','touchstart','pointerdown']) list.addEventListener(action,untrack,{passive:true});
list.onkeydown = e => { if (['PageUp','PageDown','Home','End','ArrowUp','ArrowDown'].includes(e.key)) untrack(); };
$('locate').onclick = () => {
  follow = true;
  if (tab === 'saved') { tab = 'chapters'; renderList(); }
  else focusRow(true);
};
function renderList() {
  if (selection()) { search(); return; }
  queryKey = '';
  $('tabs').hidden = false;
  $('results').hidden = true;
  for (const b of tabButtons) press(b, b.dataset.tab === tab);
  currentRow = null;
  const frag = document.createDocumentFragment();
  if (tab === 'saved') renderMarks(frag);
  else for (const [frame,z,zh,en] of ep[tab]) {
    frag.append(entry(ep,frame,tab==='chapters'?z:zh,en));
  }
  list.replaceChildren(frag);
  list.scrollTop = 0;
  focusRow(true);
}
function renderMarks(frag) {
  for (const o of lectures) {
    const marks = state.marks.filter(m => m.id===o.id).sort((a,b)=>a.frame-b.frame);
    if (!marks.length) continue;
    frag.append(el('p',o.id + '　' + o.title, 'match-title'));
    for (const m of marks) {
      const row = el('div',null,'pinrow');
      const cue = o.cues[before(o.cues,m.frame)];
      const text = cue && cue[1] > m.frame ? cue[2] : o.chapters[before(o.chapters, m.frame)][1];
      const remove = el('button',null,'square');
      remove.title = '删除书签';
      remove.setAttribute('aria-label','删除 ' + o.id + ' ' + stamp(m.frame) + ' 的书签');
      remove.append(icon('x'));
      remove.onclick = () => toggleMark(m);
      row.append(entry(o,m.frame,text,''),remove);
      frag.append(row);
    }
  }
  if (!state.marks.length) frag.append(el('p','按 S 或点画面下方的「书签」，就能在这里找到这堂课的这一秒。','explain'));
  if (!canSave) frag.append(el('p','浏览器未开放本地存储，书签只保留到关闭页面。','explain'));
}
function toggleMark(mark) {
  if (mark) state.marks = state.marks.filter(m => m!==mark);
  else state.marks.push({id:ep.id,frame:at()});
  store();
  if (tab==='saved') renderList();
  updatePlayhead();
  notice(mark ? '已删除书签' : '已留书签　' + ep.id + ' · ' + stamp(at()) + (canSave?'':'（仅本次）'));
}
$('pin').onclick = () => toggleMark(currentMark);
function open(title, body) {
  dialog.querySelector('h2').textContent = title;
  content.replaceChildren(body);
  dialog.showModal();
  content.scrollTop = 0;
  const here = content.querySelector('.active,[aria-current=true]');
  if (here) here.scrollIntoView({block:'center'});
}
$('dismiss').onclick = () => dialog.close();
dialog.addEventListener('click', e => {
  const b = dialog.getBoundingClientRect();
  if (e.target===dialog && (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom)) dialog.close();
});
$('lectures').onclick = () => {
  const frag = document.createDocumentFragment();
  for (const o of lectures) {
    const item = el('button',null,'course'+(o===ep?' active':''));
    if (o.cover) {
      const pic = el('img');
      pic.src = o.cover;
      pic.alt = '';
      item.append(pic);
    }
    const desc = el('span');
    const f = o===ep ? at() : state.positions[o.id] || 0;
    desc.append(el('b', o.id), o.title,
      el('small', o.teacher + '　·　' + o.clock + (f > 0?'　·　' + (o===ep?'正在看 ':'续看 ') + stamp(f):'')));
    item.append(desc);
    item.onclick = () => {
      dialog.close();
      if (o === ep) return;
      q.value = '';
      tab = 'chapters';
      loadCourse(o,f,!film.paused,true);
    };
    frag.append(item);
  }
  open('CS229　·　' + lectures.length + ' 讲',frag);
};
$('counter').onclick = () => {
  const body = document.createDocumentFragment();
  const form = el('form');
  const input = el('input');
  input.value = stamp(at());
  input.autocomplete = 'off';
  input.setAttribute('aria-label','跳转到指定时间');
  const info = el('p','可用 1:02:03、62:03 或秒数。');
  form.append(input,el('button','跳转'));
  form.onsubmit = e => {
    e.preventDefault();
    const s = input.value.trim().normalize('NFKC');
    const seconds = s.split(':').reduce((a,b)=>a*60+Number(b),0);
    if (!/^(?:\d+:){0,2}\d+(?:\.\d+)?$/.test(s) || seconds*60>=ep.frames ||
      s.split(':').slice(1).some(v=>Number(v)>=60)) {
      info.textContent = '请输入本讲内的时间，时长 ' + ep.clock;
      input.focus();
      return;
    }
    go(ep,Math.round(seconds*60));
  };
  body.append(form,info);
  open(ep.id + '　跳转时间',body);
  input.focus(); input.select();
};
$('score').onclick = () => {
  const body = document.createDocumentFragment();
  body.append(el('pre',credit));
  for (const [a,b,name] of ep.score) {
    const item = entry(ep, a*60, name, '');
    if (a*60<=at() && b*60>at()) item.setAttribute('aria-current','true');
    body.append(item);
  }
  open('本讲配乐　·　Vincent Rubinetti',body);
};
$('help').onclick = () => {
  const body = document.createDocumentFragment();
  const table = el('ul');
  for (const [key,label] of [
    ['Space','播放 / 暂停'],['←　→','后退 / 前进 5 秒'],['[　]','上一章 / 下一章'],[',　.','逐帧后退 / 前进'],
    ['B','切换动画与原课'],['D','开关配乐'],['S','添加或移除书签'],['/','检索原句和章节'],
    ['M','静音 / 恢复声音'],['F','全屏 / 退出全屏'],['Esc','关闭检索或弹窗'],['?','打开帮助']
  ]) {
    if ((key==='B' && !ep.source) || (key==='D' && !ep.dry)) continue;
    const li = el('li');
    li.append(el('kbd',key),label);
    table.append(li);
  }
  body.append(table,
    el('p','点击左上角讲次切换课程，点时间可跳到指定秒数。点章节、字幕或搜索结果时会保留播放或暂停状态。手动翻阅后，点列表右上角的定位按钮继续跟读。'),
    el('p','中英文可混合检索，用空格分隔关键词。' +
      (ep.source ? '点「原课」可查看同一秒的课堂录像，声音沿用降噪版。' : '') +
      (book ? '讲义链接按印刷页标注。' : '') +
      (ep.score.length ? '点击播放器下方曲名可查本讲用曲和署名。' : '')),
    el('p','本地学习版。书签、进度和播放偏好保存在当前浏览器。清除网站数据、移动文件、更换讲次组合或浏览器可能导致记录丢失。' +
      (ep.soft ? '想在本地播放器切换字幕，请打开「可切换字幕版」。' : '')));
  if (ep.score.length) body.append(el('pre',credit));
  if (!canSave) body.prepend(el('p','当前环境未开放本地存储。记录只保留到关闭页面。'));
  open('快捷键与说明',body);
};
document.addEventListener('keydown', e => {
  if (dialog.open || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target.matches('input:not([type=range]),textarea,select,[contenteditable=true]')) return;
  if (e.target.matches('input[type=range]') && /^Arrow|^Home|^End/.test(e.key)) return;
  if (e.key===' ' && e.target.matches('button:focus-visible') && e.target!==$('play')) return;
  const key = e.key.toLowerCase();
  if (e.repeat && !['arrowleft','arrowright',',','.'].includes(key)) return;
  switch(key) {
    case '/': q.focus(); q.select(); break;
    case '?': $('help').click(); break;
    case 'escape': if (selection()) clearSearch(); break;
    case ' ': toggle(); break;
    case 'f': full(); break;
    case 'm': $('mute').click(); break;
    case 'b': $('source').click(); break;
    case 's': $('pin').click(); break;
    case 'd': $('music').click(); break;
    case 'arrowleft': jump(at()-300); break;
    case 'arrowright': jump(at()+300); break;
    case '[': step(-1); break;
    case ']': step(1); break;
    case ',': film.pause(); jump(at()-1); break;
    case '.': film.pause(); jump(at()+1); break;
    default: return;
  }
  e.preventDefault();
});
function address() {
  const target = /^#(L\d{2})(?:@(\d+(?:\.\d+)?))?$/i.exec(location.hash);
  const requested = byId[target?.[1]?.toUpperCase()];
  const o = requested || byId[state.last];
  const time = requested && target[2] != null ? Number(target[2]) : null;
  const invalid = time !== null && time * 60 >= o.frames;
  const f = time == null || invalid ? (state.positions[o.id] || 0) : Math.round(60*time);
  if (dialog.open) dialog.close();
  loadCourse(o,f,false,time==null);
  if (location.hash && (!requested || invalid)) notice('本目录没有对应讲次或时间，已回到上次位置。');
}
window.addEventListener('hashchange',address);
$('level').value = clip(state.level,0,100);
for (const option of $('speed').options) if (parseFloat(option.value) === state.rate) option.selected = true;
address();
})();
