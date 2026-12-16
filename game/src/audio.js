// Tiny WebAudio fairground chimes: no audio files, everything synthesized.

let ctx = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = "sine", gain = 0.16) {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ac.currentTime + start;
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function playFind(streak) {
  const base = 660 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.16, "triangle", 0.2);
  tone(base * 1.335, 0.07, 0.2, "triangle", 0.18);
  tone(base * 2, 0.14, 0.24, "sine", 0.12);
}

export function playWrong() {
  tone(196, 0, 0.18, "square", 0.07);
  tone(147, 0.09, 0.22, "square", 0.07);
}

export function playHint() {
  tone(880, 0, 0.14, "sine", 0.14);
  tone(1174, 0.1, 0.2, "sine", 0.14);
}

export function playWin() {
  [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) =>
    tone(f, i * 0.13, 0.34, "triangle", 0.18));
}

export function playClick() {
  tone(740, 0, 0.07, "triangle", 0.1);
}
