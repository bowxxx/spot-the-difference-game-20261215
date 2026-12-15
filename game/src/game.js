// The Mirror Archive — game logic.
// Click (or keyboard-mark) anything that differs between the ORIGINAL and
// the MIRROR COPY. Found differences are ringed on both pictures; the HUD
// always shows how many remain. Five rooms, three hearts, three hints a
// room, a twin magnifying lens, streak scoring and star ratings.
'use strict';

const $ = (id) => document.getElementById(id);
const cvL = $('cv-left'), cvR = $('cv-right');
const ctxL = cvL.getContext('2d'), ctxR = cvR.getContext('2d');

const state = {
  room: 0,
  found: new Set(),
  hearts: 3,
  hints: 3,
  score: 0,
  roomScore: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  seconds: 0,
  playing: true,
  finished: false,
  hintIdx: -1,
  hintUntil: 0,
  wrongMarks: [],       // {x, y, side, until}
  freshIdx: -1,
  freshUntil: 0,
  cross: { x: W / 2, y: H / 2, side: 0, visible: false },
  lensOn: false,
  lensPos: null,        // {x, y} in picture coordinates
  stars: loadStars(),
  shotMode: null,
};

function loadStars() {
  try { return JSON.parse(localStorage.getItem('mirror-archive-stars') || '{}'); }
  catch { return {}; }
}
function saveStars() {
  try { localStorage.setItem('mirror-archive-stars', JSON.stringify(state.stars)); } catch {}
}

const room = () => ROOMS[state.room];
const remaining = () => room().diffs.length - state.found.size;

function fmtTime(s) {
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

function message(text, kind) {
  const el = $('message');
  el.textContent = text;
  el.className = kind || '';
}

function updateHud() {
  $('hud-room').textContent = (state.room + 1) + ' / ' + ROOMS.length;
  $('hud-left').textContent = remaining();
  $('hud-found').textContent = state.found.size + ' / ' + room().diffs.length;
  $('hud-time').textContent = fmtTime(state.seconds);
  $('hud-score').textContent = state.score;
  $('hud-hearts').textContent = '♥'.repeat(state.hearts) + '♡'.repeat(Math.max(0, 3 - state.hearts));
  $('hint-count').textContent = '(' + state.hints + ')';
  $('btn-hint').disabled = state.hints <= 0 || !state.playing || remaining() === 0;
  const pct = room().diffs.length ? (state.found.size / room().diffs.length) * 100 : 0;
  $('progress-fill').style.width = pct + '%';
  const pips = $('progress-pips');
  pips.innerHTML = '';
  room().diffs.forEach((_, i) => {
    const pip = document.createElement('span');
    pip.className = 'pip' + (state.found.has(i) ? ' on' : '');
    pips.appendChild(pip);
  });
}

// ------------------------------------------------------------------ drawing
function drawMarkers(c, now) {
  room().diffs.forEach((d, i) => {
    if (!state.found.has(i)) return;
    const fresh = i === state.freshIdx && now < state.freshUntil;
    const pulse = fresh ? 1 + 0.16 * Math.sin(now / 55) : 1;
    const r = Math.max(24, d.r * 0.82) * pulse;
    c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(20,12,0,0.55)'; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
    c.strokeStyle = '#ffd23e'; c.lineWidth = 4; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, r - 5, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 1.8; c.stroke();
    // numbered badge
    circ(c, d.x + r * 0.72, d.y - r * 0.72, 13, '#ffd23e');
    c.beginPath(); c.arc(d.x + r * 0.72, d.y - r * 0.72, 13, 0, Math.PI * 2);
    c.strokeStyle = '#7a5410'; c.lineWidth = 2; c.stroke();
    text(c, String(i + 1), d.x + r * 0.72, d.y - r * 0.72 + 1, 15, '#3a2800');
  });
  if (state.hintIdx >= 0 && now < state.hintUntil) {
    const d = room().diffs[state.hintIdx];
    const phase = (now % 900) / 900;
    for (const [r, a] of [[46 + phase * 30, 1 - phase], [46, 0.9]]) {
      c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(79,209,197,' + a.toFixed(2) + ')'; c.lineWidth = 4; c.stroke();
    }
  }
}

function drawWrong(c, side, now) {
  state.wrongMarks = state.wrongMarks.filter((m) => now < m.until);
  for (const m of state.wrongMarks) {
    if (m.side !== side) continue;
    const a = Math.min(1, (m.until - now) / 500);
    c.strokeStyle = 'rgba(255,90,90,' + a.toFixed(2) + ')';
    c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(m.x - 13, m.y - 13); c.lineTo(m.x + 13, m.y + 13);
    c.moveTo(m.x + 13, m.y - 13); c.lineTo(m.x - 13, m.y + 13);
    c.stroke();
    c.beginPath(); c.arc(m.x, m.y, 21, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,90,90,' + (a * 0.6).toFixed(2) + ')'; c.lineWidth = 3; c.stroke();
  }
}

function drawCrosshair(c, side) {
  if (!state.cross.visible || state.cross.side !== side || !state.playing) return;
  const { x, y } = state.cross;
  c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = 5;
  c.beginPath(); c.arc(x, y, 26, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#4fd1c5'; c.lineWidth = 3;
  c.beginPath(); c.arc(x, y, 26, 0, Math.PI * 2); c.stroke();
  line(c, x - 36, y, x - 14, y, '#4fd1c5', 3);
  line(c, x + 14, y, x + 36, y, '#4fd1c5', 3);
  line(c, x, y - 36, x, y - 14, '#4fd1c5', 3);
  line(c, x, y + 14, x, y + 36, '#4fd1c5', 3);
  circ(c, x, y, 3, '#4fd1c5');
}

let lensDirty = true;
function render(now) {
  room().draw(ctxL, false);
  room().draw(ctxR, true);
  drawMarkers(ctxL, now); drawMarkers(ctxR, now);
  drawWrong(ctxL, 0, now); drawWrong(ctxR, 1, now);
  drawCrosshair(ctxL, 0); drawCrosshair(ctxR, 1);
  lensDirty = true;
  updateLens();
}

function frame(now) {
  render(now);
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- twin lens
function updateLens() {
  const lensL = $('lens-left'), lensR = $('lens-right');
  if (!state.lensOn || !state.lensPos) {
    lensL.style.display = 'none'; lensR.style.display = 'none';
    return;
  }
  const zoom = 2.1, size = 150;
  const place = (lens, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scale = rect.width / W;
    const px = state.lensPos.x * scale, py = state.lensPos.y * scale;
    lens.style.display = 'block';
    lens.style.left = (px - size / 2) + 'px';
    lens.style.top = (py - size / 2) + 'px';
    if (lensDirty) lens.style.backgroundImage = 'url(' + canvas.toDataURL() + ')';
    lens.style.backgroundSize = (rect.width * zoom) + 'px ' + (rect.height * zoom) + 'px';
    lens.style.backgroundPosition =
      (-(px * zoom - size / 2)) + 'px ' + (-(py * zoom - size / 2)) + 'px';
  };
  place(lensL, cvL);
  place(lensR, cvR);
  lensDirty = false;
}

// ------------------------------------------------------------------- play
function startRoom(index, keepScore) {
  state.room = index;
  state.found = new Set();
  state.hearts = 3;
  state.hints = 3;
  state.streak = 0;
  state.mistakes = 0;
  state.seconds = 0;
  state.roomScore = 0;
  state.playing = true;
  state.finished = false;
  state.hintIdx = -1;
  state.wrongMarks = [];
  state.freshIdx = -1;
  if (!keepScore) state.score = 0;
  $('room-name').textContent = room().name;
  $('room-story').textContent = room().story;
  hideOverlay();
  message('Click anything that differs between the two pictures — on either side. ' +
    room().diffs.length + ' differences hide in this room.');
  updateHud();
}

function guess(x, y, side) {
  if (!state.playing || state.finished) return;
  Sound.unlock();
  const now = performance.now();
  let best = -1, bestDist = Infinity;
  room().diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  // Clicking an already-found difference is free information, not a mistake.
  const already = room().diffs.findIndex((d, i) =>
    state.found.has(i) && Math.hypot(x - d.x, y - d.y) <= d.r);
  if (best < 0 && already >= 0) {
    message('Already restored: ' + room().diffs[already].note, 'good');
    Sound.click();
    return;
  }
  if (best >= 0) {
    state.found.add(best);
    state.freshIdx = best;
    state.freshUntil = now + 1400;
    if (state.hintIdx === best) state.hintIdx = -1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const precision = Math.round(60 * (1 - bestDist / room().diffs[best].r));
    const gained = 100 + precision + (state.streak - 1) * 25;
    state.score += gained;
    state.roomScore += gained;
    Sound.found(state.streak);
    if (remaining() === 0) {
      roomClear();
    } else {
      message('Found it! ' + room().diffs[best].note + '  +' + gained +
        ' · ' + remaining() + ' still hiding.', 'good');
    }
  } else {
    state.streak = 0;
    state.mistakes += 1;
    state.hearts -= 1;
    state.score = Math.max(0, state.score - 40);
    state.wrongMarks.push({ x, y, side, until: now + 1100 });
    Sound.wrong();
    if (state.hearts <= 0) {
      outOfHearts();
    } else {
      message('Those two details match — the archive forgives ' +
        state.hearts + ' more mistake' + (state.hearts === 1 ? '' : 's') + '. −40', 'bad');
    }
  }
  updateHud();
}

function starsFor() {
  if (state.mistakes === 0 && state.seconds <= 150) return 3;
  if (state.mistakes <= 1 && state.seconds <= 300) return 2;
  return 1;
}

function roomClear() {
  state.playing = false;
  state.finished = true;
  const timeBonus = Math.max(0, 300 - state.seconds) * 2;
  const heartBonus = state.hearts * 100;
  state.score += timeBonus + heartBonus;
  const stars = starsFor();
  state.stars[room().id] = Math.max(state.stars[room().id] || 0, stars);
  saveStars();
  const last = state.room === ROOMS.length - 1;
  if (last) Sound.archiveRestored(); else Sound.roomClear();
  message(last ? 'The archive is whole again.' : 'Room restored — every difference found.', 'good');
  updateHud();
  const starHtml = '<div class="stars">' +
    '★'.repeat(stars) + '<span class="dim">' + '★'.repeat(3 - stars) + '</span></div>';
  const rows =
    '<table>' +
    '<tr><td>Differences found</td><td>' + room().diffs.length + ' / ' + room().diffs.length + '</td></tr>' +
    '<tr><td>Time</td><td>' + fmtTime(state.seconds) + '</td></tr>' +
    '<tr><td>Mistakes</td><td>' + state.mistakes + '</td></tr>' +
    '<tr><td>Best streak</td><td>' + state.bestStreak + '</td></tr>' +
    '<tr><td>Time bonus</td><td>+' + timeBonus + '</td></tr>' +
    '<tr><td>Hearts kept</td><td>+' + heartBonus + '</td></tr>' +
    '<tr><td>Total score</td><td>' + state.score + '</td></tr></table>';
  if (last) {
    showOverlay('✦ The Archive Is Restored ✦',
      starHtml +
      '<p>Five rooms, forty differences, one quiet editor defeated. ' +
      'The originals and their mirrors agree again — thanks to your eyes.</p>' + rows,
      [
        { label: 'Play again from Room I', primary: true, fn: () => startRoom(0, false) },
        { label: 'Choose a room', fn: showRooms },
      ]);
  } else {
    showOverlay(room().name.split('—')[1].trim() + ' restored',
      starHtml + '<p>Every planted edit is ringed in gold on both pictures.</p>' + rows,
      [
        { label: 'Next room →', primary: true, fn: () => startRoom(state.room + 1, true) },
        { label: 'Replay this room', fn: () => startRoom(state.room, true) },
        { label: 'Choose a room', fn: showRooms },
      ]);
  }
}

function outOfHearts() {
  state.playing = false;
  Sound.outOfHearts();
  message('Three wrong marks — the mirror copy wins this round.', 'bad');
  updateHud();
  showOverlay('The mirror keeps its secrets…',
    '<p>You found <b>' + state.found.size + ' of ' + room().diffs.length +
    '</b> differences in ' + room().name + ' before the third mistake. ' +
    'The gold rings stay where you put them — try the room again with fresh eyes.</p>',
    [
      { label: 'Try this room again', primary: true, fn: () => startRoom(state.room, true) },
      { label: 'Choose a room', fn: showRooms },
    ]);
}

function useHint() {
  if (!state.playing || state.hints <= 0 || remaining() === 0) return;
  const unfound = room().diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  state.hintIdx = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = performance.now() + 2600;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 75);
  Sound.hint();
  message('The twin lens pulses over one hiding place… −75', '');
  updateHud();
}

// ----------------------------------------------------------------- overlay
function showOverlay(title, bodyHtml, actions) {
  $('overlay-title').textContent = title;
  $('overlay-body').innerHTML = bodyHtml;
  const box = $('overlay-actions');
  box.innerHTML = '';
  actions.forEach((a) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = a.label;
    if (a.primary) btn.className = 'primary';
    btn.addEventListener('click', () => { Sound.click(); a.fn(); });
    box.appendChild(btn);
  });
  $('overlay').hidden = false;
  const first = box.querySelector('button');
  if (first) first.focus();
}
function hideOverlay() { $('overlay').hidden = true; }

function showRooms() {
  const cards = ROOMS.map((r, i) => {
    const st = state.stars[r.id] || 0;
    return '<button type="button" class="room-card" data-room="' + i + '">' +
      r.name + '<small>' + r.diffs.length + ' differences</small>' +
      '<span class="card-stars">' + '★'.repeat(st) + '☆'.repeat(3 - st) + '</span></button>';
  }).join('');
  showOverlay('Choose a room',
    '<p>Restore the rooms in any order. Stars remember your best visit.</p>' +
    '<div class="room-grid">' + cards + '</div>',
    [{ label: 'Back to the pictures', fn: hideOverlay }]);
  document.querySelectorAll('.room-card').forEach((el) => {
    el.addEventListener('click', () => {
      Sound.click();
      startRoom(Number(el.dataset.room), true);
    });
  });
}

function showHelp() {
  showOverlay('How to play',
    '<p>Each room shows the <b>ORIGINAL</b> picture and its <b>MIRROR COPY</b>. ' +
    'Someone edited the copy in a handful of places. Click a difference on ' +
    '<b>either</b> picture to ring it in gold on both.</p>' +
    '<p>The big counter shows how many differences <b>remain</b>. Three wrong ' +
    'clicks end the room; three hints per room pulse over a hiding place. ' +
    'The <b>twin lens</b> magnifies the same spot on both pictures at once. ' +
    'Fast, precise, streaky finding scores most.</p>' +
    '<p>Keyboard: arrows / WASD move the crosshair, Enter marks, Tab switches ' +
    'picture, H hint, L lens, M mute.</p>',
    [{ label: 'Back to the pictures', primary: true, fn: hideOverlay }]);
}

// ------------------------------------------------------------------- input
function picturePos(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * W,
    y: (event.clientY - rect.top) / rect.height * H,
  };
}
[[cvL, 0], [cvR, 1]].forEach(([canvas, side]) => {
  canvas.addEventListener('pointerdown', (event) => {
    const p = picturePos(canvas, event);
    state.cross = { x: p.x, y: p.y, side, visible: false };
    guess(p.x, p.y, side);
  });
  canvas.addEventListener('pointermove', (event) => {
    state.lensPos = picturePos(canvas, event);
  });
  canvas.addEventListener('pointerleave', () => { state.lensPos = null; });
  canvas.addEventListener('focus', () => {
    state.cross.side = side;
    state.cross.visible = true;
  });
});

document.addEventListener('keydown', (event) => {
  const k = event.key.toLowerCase();
  const step = event.shiftKey ? 28 : 13;
  let handled = true;
  if (k === 'arrowleft' || k === 'a') state.cross.x -= step;
  else if (k === 'arrowright' || k === 'd') state.cross.x += step;
  else if (k === 'arrowup' || k === 'w') state.cross.y -= step;
  else if (k === 'arrowdown' || k === 's') state.cross.y += step;
  else if (k === 'enter' || k === ' ') {
    if (document.activeElement === cvL || document.activeElement === cvR) {
      guess(state.cross.x, state.cross.y, state.cross.side);
    } else handled = false;
  }
  else if (k === 'h') useHint();
  else if (k === 'l') toggleLens();
  else if (k === 'm') toggleSound();
  else if (k === 'escape') hideOverlay();
  else handled = false;
  if (handled) {
    event.preventDefault();
    state.cross.x = Math.max(8, Math.min(W - 8, state.cross.x));
    state.cross.y = Math.max(8, Math.min(H - 8, state.cross.y));
    if (k.startsWith('arrow') || 'wasd'.includes(k)) state.cross.visible = true;
  }
});

function toggleLens() {
  state.lensOn = !state.lensOn;
  $('btn-lens').textContent = '◎ Twin lens: ' + (state.lensOn ? 'on' : 'off');
  $('btn-lens').setAttribute('aria-pressed', String(state.lensOn));
  Sound.click();
  if (state.lensOn) message('Twin lens on — hover either picture and both magnify together.');
}
function toggleSound() {
  const on = Sound.toggle();
  $('btn-sound').textContent = '♪ Sound: ' + (on ? 'on' : 'off');
  $('btn-sound').setAttribute('aria-pressed', String(on));
}

$('btn-hint').addEventListener('click', useHint);
$('btn-lens').addEventListener('click', toggleLens);
$('btn-sound').addEventListener('click', toggleSound);
$('btn-restart').addEventListener('click', () => { Sound.click(); startRoom(state.room, true); });
$('btn-rooms').addEventListener('click', () => { Sound.click(); showRooms(); });
$('btn-help').addEventListener('click', () => { Sound.click(); showHelp(); });

// -------------------------------------------------------------------- timer
setInterval(() => {
  if (state.playing && !state.shotMode) {
    state.seconds += 1;
    $('hud-time').textContent = fmtTime(state.seconds);
  }
}, 1000);

// ------------------------------------------------------- screenshot staging
// ?shot=harbor|workshop|glasshouse|train|observatory stages a real mid-game
// moment: several differences ringed, several still hiding, counter live.
function stageShot(name) {
  const idx = ROOMS.findIndex((r) => r.id === name);
  if (idx < 0) return false;
  state.shotMode = name;
  startRoom(idx, false);
  const plan = {
    harbor: { found: [0, 3, 6], seconds: 74, score: 486, hearts: 3, hints: 2 },
    workshop: { found: [0, 1, 4, 6], seconds: 128, score: 812, hearts: 2, hints: 2 },
    glasshouse: { found: [0, 2, 5], seconds: 96, score: 1240, hearts: 3, hints: 1 },
    train: { found: [0, 2, 5, 7], seconds: 143, score: 1685, hearts: 3, hints: 2 },
    observatory: { found: [1, 2, 4, 6], seconds: 171, score: 2210, hearts: 2, hints: 1 },
  }[name];
  plan.found.forEach((i) => state.found.add(i));
  state.freshIdx = plan.found[plan.found.length - 1];
  state.freshUntil = performance.now() + 60000;
  state.seconds = plan.seconds;
  state.score = plan.score;
  state.hearts = plan.hearts;
  state.hints = plan.hints;
  state.bestStreak = plan.found.length;
  const last = room().diffs[state.freshIdx];
  message('Found it! ' + last.note + '  · ' + remaining() + ' still hiding.', 'good');
  updateHud();
  return true;
}

const params = new URLSearchParams(location.search);
if (!stageShot(params.get('shot') || '')) {
  const start = Math.max(0, Math.min(ROOMS.length - 1, Number(params.get('room') || 0) || 0));
  startRoom(start, false);
}
requestAnimationFrame(frame);
