// Sunny Solstice Fair — game state, input, HUD, gallery and win flow.
// 12 scenes × 8 differences = 96 finds, cozy and expert modes.

import { SCENES, PANEL_W, PANEL_H, DIFFS_PER_SCENE, TOTAL_DIFFS } from "./scenes.js";
import { paintScene, paintMarkers } from "./paint.js";
import { playFind, playWrong, playHint, playWin, playClick } from "./audio.js";

const $ = (id) => document.getElementById(id);
const panelA = $("panel-a"), panelB = $("panel-b");
const ctxA = panelA.getContext("2d"), ctxB = panelB.getContext("2d");
const lens = $("zoom-lens"), lensCtx = lens.getContext("2d");

const state = {
  sceneIndex: 0,
  found: new Set(),
  wrongMarks: { a: [], b: [] },
  hintIndex: -1,
  hintUntil: 0,
  hintsUsed: 0,
  mistakes: 0,
  streak: 0,
  bestStreak: 0,
  score: 0,
  mode: "cozy",
  paused: false,
  finished: false,
  zoom: false,
  startedAt: performance.now(),
  pausedTotal: 0,
  pauseBegan: 0,
  starsByScene: new Array(SCENES.length).fill(0),
  completed: new Set(),
};

function scene() { return SCENES[state.sceneIndex]; }
function left() { return DIFFS_PER_SCENE - state.found.size; }

function elapsedSeconds() {
  const now = state.paused ? state.pauseBegan : performance.now();
  return Math.max(0, (now - state.startedAt - state.pausedTotal) / 1000);
}

function formatTime(total) {
  const s = Math.floor(total);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function starsForCurrent() {
  if (!state.finished) return 0;
  const secs = elapsedSeconds();
  let stars = 1;
  if (state.mistakes <= 3 && state.hintsUsed <= 2) stars = 2;
  if (state.mistakes === 0 && state.hintsUsed === 0 && secs < 150) stars = 3;
  return stars;
}

function renderPanels(now = performance.now()) {
  paintScene(ctxA, scene(), "a");
  paintScene(ctxB, scene(), "b");
  const hintActive = now < state.hintUntil ? state.hintIndex : -1;
  paintMarkers(ctxA, scene(), state.found, hintActive, 1, state.wrongMarks.a, now);
  paintMarkers(ctxB, scene(), state.found, hintActive, 1, state.wrongMarks.b, now);
}

function renderHud() {
  $("scene-name").textContent = `Scene ${state.sceneIndex + 1} of 12 · ${scene().name}`;
  const counter = $("counter");
  counter.textContent = state.finished ? "ALL FOUND!" : `${left()} LEFT`;
  $("progress-fill").style.width = `${(state.found.size / DIFFS_PER_SCENE) * 100}%`;
  $("found-label").textContent =
    `${state.found.size} of ${DIFFS_PER_SCENE} found · ${TOTAL_DIFFS} differences in the fair`;
  $("streak").textContent = `×${state.streak}`;
  $("score").textContent = String(state.score);
  const stars = state.finished ? starsForCurrent() : state.starsByScene[state.sceneIndex];
  $("stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
  $("btn-mode").textContent = state.mode === "cozy" ? "🌼 COZY MODE" : "🔥 EXPERT 3:00";
  $("btn-zoom").classList.toggle("active", state.zoom);
}

function setMessage(text) { $("message").textContent = text; }

function popCounter() {
  const counter = $("counter");
  counter.classList.remove("pop");
  void counter.offsetWidth;
  counter.classList.add("pop");
}

function loadScene(index, announce = true) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set();
  state.wrongMarks = { a: [], b: [] };
  state.hintIndex = -1;
  state.hintUntil = 0;
  state.hintsUsed = 0;
  state.mistakes = 0;
  state.streak = 0;
  state.finished = false;
  state.paused = false;
  state.startedAt = performance.now();
  state.pausedTotal = 0;
  hideOverlay();
  renderPanels();
  renderHud();
  if (announce) setMessage(`${scene().name}: 8 sneaky changes hide in the sunshine. Find them all!`);
}

function findDifference(index, viaHint = false) {
  if (state.found.has(index)) return;
  state.found.add(index);
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.score += 100 + state.streak * 25 + (viaHint ? 0 : 50);
  if (state.hintIndex === index) state.hintUntil = 0;
  playFind(state.streak);
  popCounter();
  renderPanels();
  renderHud();
  const diff = scene().diffs[index];
  if (left() === 0) finishScene();
  else setMessage(`Found it — ${diff.label}! ${left()} to go. Streak ×${state.streak}!`);
}

function finishScene() {
  state.finished = true;
  state.completed.add(state.sceneIndex);
  const stars = starsForCurrent();
  state.starsByScene[state.sceneIndex] = Math.max(state.starsByScene[state.sceneIndex], stars);
  state.score += stars * 250;
  playWin();
  renderPanels();
  renderHud();
  const totalStars = state.starsByScene.reduce((a, b) => a + b, 0);
  showOverlay(
    `${scene().name} Complete!`,
    `${"★".repeat(stars)}${"☆".repeat(3 - stars)} · ${formatTime(elapsedSeconds())} · ` +
    `${state.mistakes} mistakes · ${state.hintsUsed} hints · best streak ×${state.bestStreak}. ` +
    `Fair total: ${totalStars} of 36 stars, ${state.completed.size} of 12 scenes.`,
    state.sceneIndex === SCENES.length - 1 ? "Back to Scene 1" : "Next Scene ▶",
    () => loadScene(state.sceneIndex + 1),
  );
  setMessage(`Scene complete in ${formatTime(elapsedSeconds())} — ${stars} stars!`);
}

function missClick(side, x, y) {
  state.mistakes += 1;
  state.streak = 0;
  state.wrongMarks[side].push({ x, y, at: performance.now() });
  if (state.mode === "expert") state.score = Math.max(0, state.score - 40);
  playWrong();
  renderPanels();
  renderHud();
  setMessage(state.mode === "expert"
    ? `Not there — expert penalty −40. ${left()} still hiding.`
    : `Not there — keep hunting, ${left()} still hiding in the sunshine.`);
}

function panelClick(side, event) {
  if (state.paused || state.finished) return;
  const canvas = side === "a" ? panelA : panelB;
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (PANEL_W / rect.width);
  const y = (event.clientY - rect.top) * (PANEL_H / rect.height);
  let best = -1, bestDist = Infinity;
  scene().diffs.forEach((diff, i) => {
    if (state.found.has(i)) return;
    const d = Math.hypot(x - diff.x, y - diff.y);
    if (d < diff.r + 14 && d < bestDist) { best = i; bestDist = d; }
  });
  if (best >= 0) findDifference(best);
  else missClick(side, x, y);
}

function useHint() {
  if (state.paused || state.finished || left() === 0) return;
  const remaining = scene().diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  state.hintIndex = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintUntil = performance.now() + 2600;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 30);
  playHint();
  renderPanels();
  renderHud();
  setMessage("Hint ring glowing — look inside the dashed circle on either picture!");
}

function toggleZoom(force) {
  state.zoom = force !== undefined ? force : !state.zoom;
  lens.hidden = !state.zoom;
  renderHud();
  if (state.zoom) setMessage("2.1× zoom lens on — glide over either picture to inspect the stalls.");
}

function moveLens(side, event) {
  if (!state.zoom) return;
  const canvas = side === "a" ? panelA : panelB;
  const wrap = $("panels");
  const rect = canvas.getBoundingClientRect();
  const wrapRect = wrap.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (PANEL_W / rect.width);
  const y = (event.clientY - rect.top) * (PANEL_H / rect.height);
  const size = 220, zoom = 2.1;
  const srcW = (size / zoom) * (PANEL_W / rect.width);
  const srcH = (size / zoom) * (PANEL_H / rect.height);
  lensCtx.clearRect(0, 0, size, size);
  lensCtx.drawImage(canvas, x - srcW / 2, y - srcH / 2, srcW, srcH, 0, 0, size, size);
  lensCtx.beginPath();
  lensCtx.arc(size / 2, size / 2, 26, 0, Math.PI * 2);
  lensCtx.lineWidth = 3; lensCtx.strokeStyle = "#f43f5e"; lensCtx.stroke();
  lens.style.left = `${event.clientX - wrapRect.left - size / 2}px`;
  lens.style.top = `${event.clientY - wrapRect.top - size / 2}px`;
}

function showOverlay(title, text, mainLabel, onMain, showGallery = false) {
  $("overlay-title").textContent = title;
  $("overlay-text").textContent = text;
  const main = $("btn-overlay-main");
  main.textContent = mainLabel;
  main.onclick = () => { playClick(); onMain(); };
  $("gallery-grid").style.display = showGallery ? "grid" : "none";
  $("overlay").hidden = false;
}

function hideOverlay() { $("overlay").hidden = true; }

function openGallery() {
  const grid = $("gallery-grid");
  grid.innerHTML = "";
  SCENES.forEach((sc, i) => {
    const cell = document.createElement("button");
    cell.className = "gallery-cell";
    cell.type = "button";
    const thumb = document.createElement("canvas");
    thumb.width = PANEL_W; thumb.height = PANEL_H;
    paintScene(thumb.getContext("2d"), sc, "a");
    const name = document.createElement("div");
    name.className = "g-name";
    name.textContent = `${i + 1}. ${sc.name}`;
    const stars = document.createElement("div");
    stars.className = "g-stars";
    const earned = state.starsByScene[i];
    stars.textContent = "★".repeat(earned) + "☆".repeat(3 - earned) + " · 8 to find";
    cell.append(thumb, name, stars);
    cell.addEventListener("click", () => { playClick(); loadScene(i); });
    grid.appendChild(cell);
  });
  const totalStars = state.starsByScene.reduce((a, b) => a + b, 0);
  showOverlay(
    "🎪 12-Scene Gallery",
    `12 sunny scenes · 96 differences · ${totalStars} of 36 stars earned · ` +
    `${state.completed.size} scenes complete. Pick any stall to play it.`,
    "Keep Hunting",
    hideOverlay,
    true,
  );
}

function togglePause() {
  if (state.finished) return;
  state.paused = !state.paused;
  if (state.paused) {
    state.pauseBegan = performance.now();
    showOverlay("⏸ Paused", "The fair waits for you. Timer stopped, bunting still fluttering.",
      "Resume", togglePause);
  } else {
    state.pausedTotal += performance.now() - state.pauseBegan;
    hideOverlay();
  }
  renderHud();
}

function toggleMode() {
  state.mode = state.mode === "cozy" ? "expert" : "cozy";
  playClick();
  renderHud();
  setMessage(state.mode === "expert"
    ? "Expert mode: 3:00 on the clock, misclicks cost 40 points!"
    : "Cozy mode: no clock pressure, just sunshine and hunting.");
}

function tick() {
  const secs = elapsedSeconds();
  if (state.mode === "expert" && !state.finished && !state.paused) {
    const remaining = Math.max(0, 180 - secs);
    $("timer").textContent = formatTime(remaining);
    $("timer").style.color = remaining < 30 ? "#dc2626" : "";
    if (remaining <= 0) {
      state.finished = true;
      playWrong();
      showOverlay("⏰ Time's Up!",
        `Expert clock ran out with ${left()} still hiding in ${scene().name}. Retry the scene?`,
        "Retry Scene", () => loadScene(state.sceneIndex));
    }
  } else {
    $("timer").textContent = formatTime(secs);
    $("timer").style.color = "";
  }
  if (performance.now() < state.hintUntil || state.wrongMarks.a.length || state.wrongMarks.b.length) {
    const now = performance.now();
    state.wrongMarks.a = state.wrongMarks.a.filter((m) => now - m.at < 700);
    state.wrongMarks.b = state.wrongMarks.b.filter((m) => now - m.at < 700);
    renderPanels(now);
  }
  requestAnimationFrame(tick);
}

panelA.addEventListener("click", (e) => panelClick("a", e));
panelB.addEventListener("click", (e) => panelClick("b", e));
panelA.addEventListener("mousemove", (e) => moveLens("a", e));
panelB.addEventListener("mousemove", (e) => moveLens("b", e));
$("btn-hint").addEventListener("click", useHint);
$("btn-zoom").addEventListener("click", () => toggleZoom());
$("btn-gallery").addEventListener("click", openGallery);
$("btn-mode").addEventListener("click", toggleMode);
$("btn-pause").addEventListener("click", togglePause);
$("btn-restart").addEventListener("click", () => loadScene(state.sceneIndex));
$("btn-next").addEventListener("click", () => loadScene(state.sceneIndex + 1));
$("btn-overlay-close").addEventListener("click", () => {
  if (state.paused) togglePause(); else hideOverlay();
});

window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (key === "h") useHint();
  else if (key === "z") toggleZoom();
  else if (key === "g") openGallery();
  else if (key === "p" || key === "escape") {
    if (!$("overlay").hidden && !state.paused) hideOverlay();
    else togglePause();
  } else if (key === "n" || key === "arrowright") loadScene(state.sceneIndex + 1);
  else if (key === "arrowleft") loadScene(state.sceneIndex - 1);
  else if (key === "r") loadScene(state.sceneIndex);
});

// Screenshot staging: ?shot=cover|scene|zoom|gallery poses a real mid-game
// state through the same code paths a player uses.
function stageShot() {
  const params = new URLSearchParams(location.search);
  const shot = params.get("shot");
  if (!shot) return;
  if (shot === "cover") {
    loadScene(0, false);
    [0, 2, 5].forEach((i) => { state.found.add(i); });
    state.streak = 3; state.bestStreak = 3; state.score = 525;
    state.startedAt = performance.now() - 47000;
    renderPanels(); renderHud();
    setMessage("Found it — the cat slipped away! 5 to go. Streak ×3!");
  } else if (shot === "scene") {
    loadScene(9, false);
    [0, 3].forEach((i) => state.found.add(i));
    state.streak = 2; state.score = 350;
    state.startedAt = performance.now() - 82000;
    renderPanels(); renderHud();
    setMessage("Candy Carousel: 6 sweet changes still hiding. Streak ×2!");
  } else if (shot === "zoom") {
    loadScene(11, false);
    [0, 4].forEach((i) => state.found.add(i));
    state.streak = 2; state.score = 350;
    state.hintIndex = 1;
    state.hintUntil = performance.now() + 60000;
    state.hintsUsed = 1;
    state.startedAt = performance.now() - 64000;
    renderPanels(); renderHud();
    toggleZoom(true);
    const rect = panelB.getBoundingClientRect();
    moveLens("b", {
      clientX: rect.left + rect.width * 0.5,
      clientY: rect.top + rect.height * 0.27,
    });
    setMessage("Hint ring + 2.1× zoom lens — the top star vanished!");
  } else if (shot === "gallery") {
    state.starsByScene = [3, 2, 3, 1, 2, 0, 3, 2, 0, 1, 0, 0];
    state.completed = new Set([0, 1, 2, 3, 4, 6, 7, 9]);
    loadScene(0, false);
    openGallery();
  }
}

loadScene(0, false);
stageShot();
requestAnimationFrame(tick);

// Exposed for headless playtesting.
window.__fair = { state, loadScene, findDifference, useHint, toggleZoom, openGallery, SCENES };
