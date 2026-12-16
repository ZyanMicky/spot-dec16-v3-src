// Procedural fairground painting: every stall, bunting string, crate and
// hand-placed difference object is drawn with canvas shapes, seeded so
// both panels share the exact same busy sunny scene.

import { PANEL_W, PANEL_H } from "./scenes.js";

export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const INK = "#5b2c0d";
function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
  c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
}
function ellipse(c, x, y, rx, ry, fill) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
  c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
}
function box(c, x, y, w, h, fill, r = 4) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  c.fillStyle = fill; c.fill();
  c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
}
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  c.fillStyle = fill; c.fill();
  c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
}
function line(c, x1, y1, x2, y2, color = INK, w = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.lineWidth = w; c.strokeStyle = color; c.lineCap = "round"; c.stroke();
}
function star(c, x, y, r, fill) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
  c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
}
function heart(c, x, y, s, fill) {
  c.beginPath();
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.7, y - s * 1.2, x, y - s * 0.35);
  c.bezierCurveTo(x + s * 0.7, y - s * 1.2, x + s * 1.5, y - s * 0.1, x, y + s * 0.9);
  c.fillStyle = fill; c.fill();
  c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
}

const BALLOON_COLORS = {
  red: "#ef4444", blue: "#3b82f6", yellow: "#facc15", green: "#22c55e",
  purple: "#a855f7", pink: "#ec4899", teal: "#14b8a6", orange: "#f97316",
};

export function drawItem(c, kind, x, y, s = 1) {
  if (!kind) return;
  const u = 26 * s;
  const [family, ...rest] = kind.split("-");
  const variant = rest.join("-");

  if (family === "balloon") {
    if (variant === "heart") { heart(c, x, y - u * 0.25, u * 0.72, "#f43f5e"); }
    else ellipse(c, x, y - u * 0.35, u * 0.62, u * 0.78, BALLOON_COLORS[variant] || "#f43f5e");
    ellipse(c, x - u * 0.22, y - u * 0.62, u * 0.16, u * 0.26, "rgba(255,255,255,.75)");
    tri(c, x - 5 * s, y + u * 0.42, x + 5 * s, y + u * 0.42, x, y + u * 0.58, INK);
    c.beginPath(); c.moveTo(x, y + u * 0.58);
    c.bezierCurveTo(x - u * 0.4, y + u * 0.9, x + u * 0.4, y + u * 1.15, x, y + u * 1.5);
    c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
    return;
  }
  if (family === "flag") {
    line(c, x - u * 0.55, y + u * 0.9, x - u * 0.55, y - u * 0.95, "#92400e", 4 * s);
    const fill = variant === "dotted" ? "#38bdf8" : variant === "moon" ? "#6366f1" : "#f43f5e";
    c.beginPath();
    c.moveTo(x - u * 0.55, y - u * 0.95);
    c.quadraticCurveTo(x + u * 0.2, y - u * 1.1, x + u * 0.85, y - u * 0.8);
    c.quadraticCurveTo(x + u * 0.2, y - u * 0.5, x - u * 0.55, y - u * 0.35);
    c.closePath(); c.fillStyle = fill; c.fill(); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
    if (variant === "star") star(c, x + u * 0.08, y - u * 0.68, u * 0.3, "#fde047");
    else if (variant === "heart") heart(c, x + u * 0.08, y - u * 0.62, u * 0.3, "#fff");
    else if (variant === "moon") circle(c, x + u * 0.08, y - u * 0.68, u * 0.28, "#fde047");
    else if (variant === "striped") { line(c, x - u * 0.2, y - u * 0.98, x - u * 0.2, y - u * 0.42, "#fff", 6 * s); line(c, x + u * 0.35, y - u * 0.92, x + u * 0.35, y - u * 0.5, "#fff", 6 * s); }
    else if (variant === "dotted") { circle(c, x - u * 0.1, y - u * 0.75, 4.5 * s, "#fff"); circle(c, x + u * 0.35, y - u * 0.6, 4.5 * s, "#fff"); }
    return;
  }
  if (family === "crate") {
    box(c, x - u * 0.85, y - u * 0.1, u * 1.7, u * 0.95, "#b45309", 3);
    line(c, x - u * 0.85, y + u * 0.32, x + u * 0.85, y + u * 0.32, "#78350f", 3 * s);
    const fruit = { apples: "#ef4444", oranges: "#f97316", bread: "#eab308" }[variant];
    if (fruit) for (let i = 0; i < 5; i++) circle(c, x - u * 0.58 + i * u * 0.3, y - u * 0.28 - (i % 2) * u * 0.16, u * 0.24, fruit);
    return;
  }
  if (family === "kite") {
    if (variant === "delta") {
      tri(c, x, y - u, x - u * 0.95, y + u * 0.55, x + u * 0.95, y + u * 0.55, "#f97316");
      tri(c, x, y - u, x, y + u * 0.55, x + u * 0.95, y + u * 0.55, "#facc15");
    } else {
      tri(c, x, y - u, x - u * 0.7, y, x, y + u, "#06b6d4");
      tri(c, x, y - u, x + u * 0.7, y, x, y + u, "#f43f5e");
    }
    line(c, x, y + u * 0.6, x - u * 0.35, y + u * 1.7, INK, 2);
    for (let i = 0; i < 3; i++) tri(c, x - u * 0.12 - i * u * 0.1, y + u * (0.95 + i * 0.3), x + u * 0.16 - i * u * 0.1, y + u * (0.95 + i * 0.3), x - i * u * 0.1, y + u * (1.2 + i * 0.3), i % 2 ? "#facc15" : "#22c55e");
    return;
  }
  if (family === "jar" || kind.endsWith("-jar")) {
    const fill = { honey: "#f59e0b", berry: "#7c3aed", empty: "#e0f2fe", candy: "#f472b6", cookie: "#b45309", mint: "#34d399", fudge: "#78350f", jam: "#e11d48" }[variant || family] || "#f59e0b";
    box(c, x - u * 0.52, y - u * 0.55, u * 1.04, u * 1.35, "rgba(224,242,254,.85)", 8);
    if (!kind.includes("empty")) box(c, x - u * 0.42, y - u * 0.18, u * 0.84, u * 0.9, fill, 6);
    box(c, x - u * 0.58, y - u * 0.85, u * 1.16, u * 0.34, "#dc2626", 5);
    circle(c, x - u * 0.18, y + u * 0.15, u * 0.14, "rgba(255,255,255,.8)");
    circle(c, x + u * 0.2, y + u * 0.45, u * 0.14, "rgba(255,255,255,.8)");
    return;
  }
  if (family === "cat") {
    const fur = variant === "black" ? "#334155" : "#f97316";
    ellipse(c, x, y + u * 0.35, u * 0.72, u * 0.5, fur);
    circle(c, x - u * 0.35, y - u * 0.25, u * 0.46, fur);
    tri(c, x - u * 0.72, y - u * 0.5, x - u * 0.62, y - u * 1.0, x - u * 0.3, y - u * 0.62, fur);
    tri(c, x - u * 0.18, y - u * 0.62, x - u * 0.02, y - u * 1.0, x + u * 0.08, y - u * 0.48, fur);
    circle(c, x - u * 0.5, y - u * 0.28, 3.4 * s, "#fff"); circle(c, x - u * 0.2, y - u * 0.28, 3.4 * s, "#fff");
    c.beginPath(); c.moveTo(x + u * 0.65, y + u * 0.3);
    c.quadraticCurveTo(x + u * 1.25, y - u * 0.2, x + u * 1.05, y - u * 0.85);
    c.lineWidth = 7 * s; c.strokeStyle = fur; c.stroke();
    return;
  }
  if (family === "umbrella") {
    const col = variant === "teal" ? "#14b8a6" : "#ec4899";
    c.beginPath(); c.arc(x, y, u * 1.05, Math.PI, 0); c.closePath();
    c.fillStyle = col; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    for (let i = -2; i <= 2; i++) line(c, x, y - u * 1.02, x + i * u * 0.48, y, "#fff", 3 * s);
    line(c, x, y, x, y + u * 1.1, "#92400e", 4 * s);
    return;
  }
  if (family === "melon") {
    const r = variant === "small" ? u * 0.55 : u * 0.95;
    ellipse(c, x, y, r, r * 0.78, "#16a34a");
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.ellipse(x + i * r * 0.34, y, r * 0.16, r * 0.72, 0, 0, Math.PI * 2);
      c.strokeStyle = "#14532d"; c.lineWidth = 3 * s; c.stroke();
    }
    return;
  }
  if (family === "cake" || family === "cupcake") {
    const icing = variant === "mint" ? "#6ee7b7" : "#f9a8d4";
    box(c, x - u * 0.8, y - u * 0.1, u * 1.6, u * 0.85, "#fde68a", 5);
    box(c, x - u * 0.62, y - u * 0.62, u * 1.24, u * 0.55, icing, 6);
    for (let i = 0; i < 4; i++) circle(c, x - u * 0.45 + i * u * 0.3, y - u * 0.68, u * 0.15, "#e11d48");
    ellipse(c, x, y + u * 0.85, u * 0.95, u * 0.16, "#e2e8f0");
    return;
  }
  if (family === "candle") {
    const n = variant === "5" ? 5 : 3;
    box(c, x - u * 0.8, y + u * 0.25, u * 1.6, u * 0.55, "#f9a8d4", 5);
    for (let i = 0; i < n; i++) {
      const cx = x - u * 0.55 + i * (u * 1.1 / Math.max(1, n - 1));
      box(c, cx - 4 * s, y - u * 0.55, 8 * s, u * 0.8, i % 2 ? "#38bdf8" : "#facc15", 2);
      ellipse(c, cx, y - u * 0.72, 5 * s, 9 * s, "#f97316");
    }
    return;
  }
  if (family === "donut") {
    circle(c, x, y, u * 0.8, variant === "berry" ? "#ec4899" : "#78350f");
    circle(c, x, y, u * 0.32, "#fff7ed");
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9;
      line(c, x + Math.cos(a) * u * 0.52, y + Math.sin(a) * u * 0.52, x + Math.cos(a) * u * 0.66, y + Math.sin(a) * u * 0.66, ["#facc15", "#38bdf8", "#fff"][i % 3], 4 * s);
    }
    return;
  }
  if (family === "pie") {
    ellipse(c, x, y + u * 0.2, u * 0.95, u * 0.55, "#d97706");
    ellipse(c, x, y, u * 0.9, u * 0.48, "#f59e0b");
    if (variant === "slice") tri(c, x, y, x + u * 0.95, y - u * 0.45, x + u * 0.95, y + u * 0.4, "#fff7ed");
    else for (let i = 0; i < 3; i++) line(c, x - u * 0.6, y - u * 0.28 + i * u * 0.26, x + u * 0.6, y - u * 0.28 + i * u * 0.26, "#b45309", 4 * s);
    return;
  }
  if (family === "teapot" || family === "jug") {
    ellipse(c, x, y + u * 0.15, u * 0.68, u * 0.58, family === "jug" ? "#0ea5e9" : "#a855f7");
    tri(c, x + u * 0.55, y, x + u * 1.1, y - u * 0.45, x + u * 0.62, y + u * 0.3, family === "jug" ? "#0284c7" : "#9333ea");
    c.beginPath(); c.arc(x - u * 0.68, y + u * 0.1, u * 0.34, Math.PI * 0.6, Math.PI * 1.6);
    c.lineWidth = 6 * s; c.strokeStyle = INK; c.stroke();
    circle(c, x, y - u * 0.48, u * 0.16, "#facc15");
    return;
  }
  if (kind === "sunflower" || family === "tulip" || family === "rose" || family === "daisy" || family === "lavender") {
    line(c, x, y + u, x, y - u * 0.2, "#15803d", 5 * s);
    ellipse(c, x - u * 0.3, y + u * 0.45, u * 0.34, u * 0.16, "#22c55e");
    if (kind === "sunflower") {
      for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; ellipse(c, x + Math.cos(a) * u * 0.5, y - u * 0.45 + Math.sin(a) * u * 0.5, u * 0.24, u * 0.14, "#facc15"); }
      circle(c, x, y - u * 0.45, u * 0.38, "#92400e");
    } else if (family === "tulip") {
      c.beginPath(); c.moveTo(x - u * 0.42, y - u * 0.95);
      c.quadraticCurveTo(x, y - u * 0.2, x + u * 0.42, y - u * 0.95);
      c.quadraticCurveTo(x + u * 0.2, y - u * 0.55, x, y - u * 0.95);
      c.quadraticCurveTo(x - u * 0.2, y - u * 0.55, x - u * 0.42, y - u * 0.95);
      c.fillStyle = "#ef4444"; c.fill(); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
    } else {
      const petal = family === "rose" ? "#e11d48" : family === "lavender" ? "#a78bfa" : "#ffffff";
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; circle(c, x + Math.cos(a) * u * 0.34, y - u * 0.5 + Math.sin(a) * u * 0.34, u * 0.26, petal); }
      circle(c, x, y - u * 0.5, u * 0.24, "#facc15");
    }
    return;
  }
  if (kind.endsWith("-bunch")) {
    const col = kind.startsWith("rose") ? "#e11d48" : "#ffffff";
    tri(c, x - u * 0.55, y - u * 0.1, x + u * 0.55, y - u * 0.1, x, y + u * 1.05, "#fde68a");
    for (let i = 0; i < 6; i++) circle(c, x - u * 0.5 + (i % 3) * u * 0.5, y - u * 0.55 + Math.floor(i / 3) * u * 0.45, u * 0.3, col);
    circle(c, x, y - u * 0.35, u * 0.2, "#facc15");
    return;
  }
  if (family === "butterfly" || family === "bee") {
    const big = variant === "big" ? 1.45 : 1;
    if (family === "bee") {
      ellipse(c, x, y, u * 0.62 * big, u * 0.48 * big, "#facc15");
      line(c, x - u * 0.15 * big, y - u * 0.45 * big, x - u * 0.15 * big, y + u * 0.45 * big, INK, 7 * s * big);
      line(c, x + u * 0.25 * big, y - u * 0.42 * big, x + u * 0.25 * big, y + u * 0.42 * big, INK, 7 * s * big);
      ellipse(c, x - u * 0.1, y - u * 0.62 * big, u * 0.42 * big, u * 0.2 * big, "rgba(186,230,253,.9)");
    } else {
      ellipse(c, x - u * 0.5, y - u * 0.3, u * 0.52, u * 0.36, "#c084fc");
      ellipse(c, x + u * 0.5, y - u * 0.3, u * 0.52, u * 0.36, "#f472b6");
      ellipse(c, x - u * 0.42, y + u * 0.32, u * 0.42, u * 0.3, "#38bdf8");
      ellipse(c, x + u * 0.42, y + u * 0.32, u * 0.42, u * 0.3, "#facc15");
      ellipse(c, x, y, u * 0.16, u * 0.62, INK);
    }
    return;
  }
  if (family === "pot" || kind === "herb-pot") {
    const col = variant === "blue" ? "#2563eb" : "#c2410c";
    tri(c, x - u * 0.62, y - u * 0.1, x + u * 0.62, y - u * 0.1, x + u * 0.42, y + u * 0.85, col);
    tri(c, x - u * 0.62, y - u * 0.1, x - u * 0.42, y + u * 0.85, x + u * 0.42, y + u * 0.85, col);
    box(c, x - u * 0.7, y - u * 0.38, u * 1.4, u * 0.32, col, 4);
    for (let i = -1; i <= 1; i++) {
      line(c, x, y - u * 0.35, x + i * u * 0.42, y - u * 0.95, "#15803d", 4 * s);
      circle(c, x + i * u * 0.45, y - u * 0.98, u * 0.22, i ? "#22c55e" : "#f472b6");
    }
    return;
  }
  if (kind.startsWith("watering-can")) {
    const col = kind.includes("red") ? "#dc2626" : "#0d9488";
    box(c, x - u * 0.55, y - u * 0.35, u * 1.1, u * 0.95, col, 7);
    tri(c, x + u * 0.5, y - u * 0.1, x + u * 1.15, y - u * 0.65, x + u * 0.55, y + u * 0.35, col);
    circle(c, x + u * 1.12, y - u * 0.62, u * 0.2, "#facc15");
    c.beginPath(); c.arc(x - u * 0.1, y - u * 0.5, u * 0.42, Math.PI, 0);
    c.lineWidth = 6 * s; c.strokeStyle = INK; c.stroke();
    return;
  }
  if (kind === "wheelbarrow") {
    tri(c, x - u * 0.95, y - u * 0.35, x + u * 0.95, y - u * 0.35, x + u * 0.45, y + u * 0.4, "#16a34a");
    tri(c, x - u * 0.95, y - u * 0.35, x - u * 0.45, y + u * 0.4, x + u * 0.45, y + u * 0.4, "#15803d");
    for (let i = 0; i < 4; i++) circle(c, x - u * 0.55 + i * u * 0.36, y - u * 0.5, u * 0.26, ["#f472b6", "#facc15", "#fb923c", "#e11d48"][i]);
    circle(c, x + u * 0.55, y + u * 0.72, u * 0.3, "#334155");
    line(c, x - u * 0.5, y + u * 0.35, x - u * 1.05, y + u * 0.7, "#92400e", 5 * s);
    return;
  }
  if (kind.startsWith("sign-arrow")) {
    line(c, x, y + u, x, y - u * 0.7, "#92400e", 6 * s);
    const dir = kind.includes("left") ? -1 : 1;
    box(c, x - u * 0.85, y - u * 0.95, u * 1.7, u * 0.62, "#facc15", 5);
    tri(c, x + dir * u * 0.55, y - u * 0.85, x + dir * u * 0.55, y - u * 0.42, x + dir * u * 0.95, y - u * 0.64, "#dc2626");
    c.fillStyle = "#7c2d12"; c.font = `900 ${Math.round(15 * s)}px Trebuchet MS, sans-serif`;
    c.textAlign = "center"; c.fillText("FAIR", x - dir * u * 0.18, y - u * 0.48);
    return;
  }
  if (family === "cloud") {
    ellipse(c, x, y, u * 0.85, u * 0.42, "#ffffff");
    circle(c, x - u * 0.42, y - u * 0.18, u * 0.42, "#ffffff");
    circle(c, x + u * 0.3, y - u * 0.3, u * 0.52, "#ffffff");
    return;
  }
  if (family === "pinwheel") {
    const big = variant === "big" ? 1.4 : 1;
    line(c, x, y + u * 1.1, x, y, "#92400e", 4 * s);
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + 0.4;
      tri(c, x, y, x + Math.cos(a) * u * 0.85 * big, y + Math.sin(a) * u * 0.85 * big,
        x + Math.cos(a + 0.7) * u * 0.55 * big, y + Math.sin(a + 0.7) * u * 0.55 * big,
        ["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#ec4899", "#a855f7"][i]);
    }
    circle(c, x, y, u * 0.16, "#fff");
    return;
  }
  if (family === "spool") {
    box(c, x - u * 0.45, y - u * 0.7, u * 0.9, u * 1.4, "#d6a05a", 4);
    box(c, x - u * 0.45, y - u * 0.42, u * 0.9, u * 0.84, variant === "green" ? "#22c55e" : "#ef4444", 3);
    for (let i = 0; i < 3; i++) line(c, x - u * 0.45, y - u * 0.2 + i * u * 0.2, x + u * 0.45, y - u * 0.2 + i * u * 0.2, "rgba(0,0,0,.3)", 2.5 * s);
    return;
  }
  if (kind === "bird") {
    ellipse(c, x, y, u * 0.62, u * 0.46, "#38bdf8");
    circle(c, x + u * 0.5, y - u * 0.38, u * 0.34, "#0ea5e9");
    tri(c, x + u * 0.8, y - u * 0.42, x + u * 1.2, y - u * 0.28, x + u * 0.8, y - u * 0.16, "#f97316");
    ellipse(c, x - u * 0.05, y - u * 0.05, u * 0.42, u * 0.24, "#0369a1");
    circle(c, x + u * 0.58, y - u * 0.45, 3.5 * s, "#fff");
    line(c, x - u * 0.55, y - u * 0.05, x - u * 1.05, y - u * 0.4, "#0369a1", 7 * s);
    return;
  }
  if (kind.startsWith("ribbon")) {
    const big = kind.includes("big") ? 1.4 : 1;
    tri(c, x, y, x - u * 0.9 * big, y - u * 0.55 * big, x - u * 0.9 * big, y + u * 0.55 * big, "#e11d48");
    tri(c, x, y, x + u * 0.9 * big, y - u * 0.55 * big, x + u * 0.9 * big, y + u * 0.55 * big, "#fb7185");
    circle(c, x, y, u * 0.28 * big, "#facc15");
    line(c, x - u * 0.15, y + u * 0.2, x - u * 0.5, y + u * 1.05, "#e11d48", 8 * s);
    line(c, x + u * 0.15, y + u * 0.2, x + u * 0.5, y + u * 1.05, "#fb7185", 8 * s);
    return;
  }
  if (family === "sack") {
    const col = variant === "gold" ? "#eab308" : "#dc2626";
    c.beginPath();
    c.moveTo(x - u * 0.35, y - u * 0.75);
    c.quadraticCurveTo(x - u * 0.95, y, x - u * 0.7, y + u * 0.8);
    c.lineTo(x + u * 0.7, y + u * 0.8);
    c.quadraticCurveTo(x + u * 0.95, y, x + u * 0.35, y - u * 0.75);
    c.closePath(); c.fillStyle = "#d6a05a"; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    ellipse(c, x, y - u * 0.72, u * 0.55, u * 0.24, col);
    circle(c, x, y + u * 0.15, u * 0.3, col);
    return;
  }
  if (family === "lantern") {
    line(c, x, y - u * 1.25, x, y - u * 0.75, INK, 3 * s);
    ellipse(c, x, y, u * 0.62, u * 0.8, "#f97316");
    for (let i = -1; i <= 1; i++) {
      c.beginPath(); c.ellipse(x + i * u * 0.3, y, u * 0.2, u * 0.78, 0, 0, Math.PI * 2);
      c.strokeStyle = "#c2410c"; c.lineWidth = 2.5 * s; c.stroke();
    }
    box(c, x - u * 0.3, y - u * 0.92, u * 0.6, u * 0.2, "#facc15", 3);
    line(c, x, y + u * 0.8, x, y + u * 1.25, "#dc2626", 5 * s);
    return;
  }
  if (family === "bowl") {
    const fill = { chili: "#dc2626", herb: "#22c55e", empty: "#e0f2fe" }[variant] || "#f97316";
    c.beginPath(); c.arc(x, y - u * 0.15, u * 0.85, 0.1, Math.PI - 0.1); c.closePath();
    c.fillStyle = "#0ea5e9"; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    ellipse(c, x, y - u * 0.15, u * 0.85, u * 0.24, fill);
    return;
  }
  if (kind === "mortar") {
    c.beginPath(); c.arc(x, y - u * 0.1, u * 0.8, 0.1, Math.PI - 0.1); c.closePath();
    c.fillStyle = "#78716c"; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    ellipse(c, x, y - u * 0.1, u * 0.8, u * 0.22, "#22c55e");
    line(c, x + u * 0.15, y - u * 0.2, x + u * 0.85, y - u * 0.95, "#a8a29e", 11 * s);
    return;
  }
  if (family === "scale") {
    const tip = variant === "tipped" ? 0.32 : 0;
    line(c, x, y + u * 0.85, x, y - u * 0.75, "#92400e", 6 * s);
    const lx = x - Math.cos(tip) * u * 0.9, ly = y - u * 0.75 + Math.sin(tip) * u * 0.9;
    const rx = x + Math.cos(tip) * u * 0.9, ry = y - u * 0.75 - Math.sin(tip) * u * 0.9;
    line(c, lx, ly, rx, ry, "#92400e", 5 * s);
    for (const [px, py] of [[lx, ly], [rx, ry]]) {
      line(c, px, py, px - u * 0.32, py + u * 0.5, INK, 2.5 * s);
      line(c, px, py, px + u * 0.32, py + u * 0.5, INK, 2.5 * s);
      c.beginPath(); c.arc(px, py + u * 0.48, u * 0.36, 0.15, Math.PI - 0.15); c.closePath();
      c.fillStyle = "#facc15"; c.fill(); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
    }
    box(c, x - u * 0.45, y + u * 0.8, u * 0.9, u * 0.22, "#78350f", 3);
    return;
  }
  if (kind.startsWith("pepper")) {
    const n = kind.includes("short") ? 3 : 6;
    line(c, x, y - u, x, y + u * (0.2 + n * 0.16), "#15803d", 3.5 * s);
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1;
      ellipse(c, x + side * u * 0.3, y - u * 0.72 + i * u * 0.3, u * 0.2, u * 0.34, i % 3 ? "#dc2626" : "#f97316");
    }
    return;
  }
  if (family === "herb") { drawItem(c, "pot-terracotta", x, y, s); return; }
  if (family === "drum") {
    const big = variant === "big" ? 1.35 : 1;
    box(c, x - u * 0.75 * big, y - u * 0.5 * big, u * 1.5 * big, u * 1.05 * big, "#dc2626", 6);
    ellipse(c, x, y - u * 0.5 * big, u * 0.75 * big, u * 0.24 * big, "#fff7ed");
    for (let i = -1; i <= 1; i++) line(c, x + i * u * 0.45 * big, y - u * 0.35 * big, x + i * u * 0.45 * big, y + u * 0.45 * big, "#facc15", 4 * s);
    line(c, x - u * 0.75, y - u * 1.05, x - u * 0.15, y - u * 0.55, "#92400e", 5 * s);
    line(c, x + u * 0.75, y - u * 1.05, x + u * 0.15, y - u * 0.55, "#92400e", 5 * s);
    circle(c, x - u * 0.78, y - u * 1.08, u * 0.16, "#facc15");
    circle(c, x + u * 0.78, y - u * 1.08, u * 0.16, "#facc15");
    return;
  }
  if (kind === "rocket") {
    ellipse(c, x, y - u * 0.2, u * 0.45, u * 0.9, "#e2e8f0");
    tri(c, x - u * 0.42, y - u * 0.75, x + u * 0.42, y - u * 0.75, x, y - u * 1.3, "#dc2626");
    circle(c, x, y - u * 0.45, u * 0.24, "#38bdf8");
    tri(c, x - u * 0.4, y + u * 0.35, x - u * 0.95, y + u * 0.95, x - u * 0.3, y + u * 0.8, "#f97316");
    tri(c, x + u * 0.4, y + u * 0.35, x + u * 0.95, y + u * 0.95, x + u * 0.3, y + u * 0.8, "#f97316");
    tri(c, x - u * 0.25, y + u * 0.72, x + u * 0.25, y + u * 0.72, x, y + u * 1.35, "#facc15");
    return;
  }
  if (family === "bear" || kind === "prize-bear") {
    const fur = kind === "prize-bear" ? "#f472b6" : "#b45309";
    circle(c, x - u * 0.48, y - u * 0.72, u * 0.3, fur);
    circle(c, x + u * 0.48, y - u * 0.72, u * 0.3, fur);
    ellipse(c, x, y + u * 0.42, u * 0.62, u * 0.55, fur);
    circle(c, x, y - u * 0.35, u * 0.58, fur);
    ellipse(c, x, y - u * 0.18, u * 0.3, u * 0.22, "#fde68a");
    circle(c, x - u * 0.22, y - u * 0.48, 3.5 * s, INK);
    circle(c, x + u * 0.22, y - u * 0.48, 3.5 * s, INK);
    if (variant === "hat") {
      box(c, x - u * 0.55, y - u * 0.98, u * 1.1, u * 0.18, "#1d4ed8", 4);
      box(c, x - u * 0.38, y - u * 1.45, u * 0.76, u * 0.5, "#2563eb", 4);
    }
    return;
  }
  if (family === "blocks") {
    const cols = ["#ef4444", "#facc15", "#22c55e", "#38bdf8"];
    if (variant === "fallen") {
      box(c, x - u * 0.9, y + u * 0.35, u * 0.62, u * 0.62, cols[0], 4);
      box(c, x - u * 0.2, y + u * 0.35, u * 0.62, u * 0.62, cols[1], 4);
      box(c, x + u * 0.45, y + u * 0.42, u * 0.62, u * 0.62, cols[2], 4);
      box(c, x - u * 0.45, y - u * 0.28, u * 0.62, u * 0.62, cols[3], 4);
    } else {
      box(c, x - u * 0.62, y + u * 0.3, u * 0.62, u * 0.62, cols[0], 4);
      box(c, x, y + u * 0.3, u * 0.62, u * 0.62, cols[1], 4);
      box(c, x - u * 0.31, y - u * 0.32, u * 0.62, u * 0.62, cols[2], 4);
      box(c, x - u * 0.31, y - u * 0.94, u * 0.62, u * 0.62, cols[3], 4);
    }
    c.fillStyle = "#fff"; c.font = `900 ${Math.round(20 * s)}px Trebuchet MS, sans-serif`; c.textAlign = "center";
    c.fillText("A", x - u * 0.31, y + u * 0.78);
    return;
  }
  if (kind === "yo-yo") {
    line(c, x, y - u * 1.15, x, y - u * 0.25, INK, 2.5 * s);
    circle(c, x, y + u * 0.25, u * 0.58, "#a855f7");
    circle(c, x, y + u * 0.25, u * 0.34, "#e9d5ff");
    star(c, x, y + u * 0.25, u * 0.24, "#facc15");
    return;
  }
  if (family === "train") {
    const col = variant === "blue" ? "#2563eb" : "#dc2626";
    box(c, x - u * 0.95, y - u * 0.25, u * 1.35, u * 0.75, col, 6);
    box(c, x + u * 0.28, y - u * 0.75, u * 0.62, u * 1.25, col, 6);
    box(c, x + u * 0.4, y - u * 0.62, u * 0.38, u * 0.42, "#bae6fd", 3);
    box(c, x - u * 0.82, y - u * 0.72, u * 0.3, u * 0.5, "#334155", 3);
    circle(c, x - u * 0.55, y + u * 0.68, u * 0.3, "#1e293b");
    circle(c, x + u * 0.5, y + u * 0.68, u * 0.36, "#1e293b");
    circle(c, x - u * 0.68, y - u * 1.0, u * 0.24, "rgba(255,255,255,.9)");
    circle(c, x - u * 0.42, y - u * 1.22, u * 0.3, "rgba(255,255,255,.9)");
    return;
  }
  if (family === "top") {
    tri(c, x - u * 0.75, y - u * 0.35, x + u * 0.75, y - u * 0.35, x, y + u * 0.95, "#8b5cf6");
    ellipse(c, x, y - u * 0.35, u * 0.75, u * 0.24, "#f472b6");
    line(c, x, y - u * 0.55, x, y - u * 1.05, "#92400e", 6 * s);
    circle(c, x, y - u * 1.12, u * 0.18, "#facc15");
    return;
  }
  if (family === "basket") {
    tri(c, x - u * 0.8, y - u * 0.15, x + u * 0.8, y - u * 0.15, x + u * 0.55, y + u * 0.85, "#b45309");
    tri(c, x - u * 0.8, y - u * 0.15, x - u * 0.55, y + u * 0.85, x + u * 0.55, y + u * 0.85, "#92400e");
    c.beginPath(); c.arc(x, y - u * 0.15, u * 0.62, Math.PI, 0);
    c.lineWidth = 6 * s; c.strokeStyle = "#78350f"; c.stroke();
    if (variant === "full") for (let i = 0; i < 4; i++) circle(c, x - u * 0.45 + i * u * 0.3, y - u * 0.35, u * 0.24, ["#ef4444", "#f97316", "#facc15", "#22c55e"][i]);
    return;
  }
  if (family === "cheese") {
    if (variant === "wedge") {
      tri(c, x - u * 0.9, y + u * 0.55, x + u * 0.9, y + u * 0.55, x + u * 0.9, y - u * 0.55, "#facc15");
      circle(c, x + u * 0.35, y + u * 0.15, u * 0.18, "#eab308");
      circle(c, x - u * 0.25, y + u * 0.38, u * 0.13, "#eab308");
    } else {
      ellipse(c, x, y + u * 0.35, u * 0.9, u * 0.42, "#eab308");
      ellipse(c, x, y - u * 0.1, u * 0.9, u * 0.42, "#fde047");
      circle(c, x - u * 0.35, y - u * 0.18, u * 0.16, "#eab308");
      circle(c, x + u * 0.3, y + u * 0.02, u * 0.2, "#eab308");
    }
    return;
  }
  if (kind === "mouse") {
    ellipse(c, x, y + u * 0.25, u * 0.68, u * 0.44, "#94a3b8");
    circle(c, x + u * 0.55, y - u * 0.05, u * 0.36, "#94a3b8");
    circle(c, x + u * 0.38, y - u * 0.42, u * 0.24, "#cbd5e1");
    circle(c, x + u * 0.66, y - u * 0.1, 3.5 * s, INK);
    c.beginPath(); c.moveTo(x - u * 0.62, y + u * 0.35);
    c.quadraticCurveTo(x - u * 1.3, y + u * 0.1, x - u * 1.15, y - u * 0.55);
    c.lineWidth = 4 * s; c.strokeStyle = "#f9a8d4"; c.stroke();
    return;
  }
  if (family === "bread") {
    ellipse(c, x, y + u * 0.15, u * 0.9, u * 0.55, "#d97706");
    ellipse(c, x, y - u * 0.08, u * 0.85, u * 0.48, "#f59e0b");
    if (variant === "sliced") for (let i = -1; i <= 1; i++) line(c, x + i * u * 0.4, y - u * 0.5, x + i * u * 0.4, y + u * 0.45, "#92400e", 4 * s);
    else for (let i = -1; i <= 1; i++) line(c, x + i * u * 0.38 - u * 0.15, y - u * 0.32, x + i * u * 0.38 + u * 0.15, y - u * 0.05, "#fff7ed", 5 * s);
    return;
  }
  if (kind === "pretzel" || kind === "croissant") {
    if (kind === "pretzel") {
      c.beginPath(); c.arc(x, y, u * 0.62, 0, Math.PI * 2);
      c.lineWidth = 13 * s; c.strokeStyle = "#b45309"; c.stroke();
      line(c, x - u * 0.45, y - u * 0.45, x + u * 0.45, y + u * 0.45, "#92400e", 10 * s);
      line(c, x + u * 0.45, y - u * 0.45, x - u * 0.45, y + u * 0.45, "#b45309", 10 * s);
    } else {
      c.beginPath(); c.arc(x, y + u * 0.25, u * 0.72, Math.PI * 1.05, Math.PI * 1.95);
      c.lineWidth = 22 * s; c.strokeStyle = "#eab308"; c.lineCap = "round"; c.stroke();
      for (let i = -1; i <= 1; i++) line(c, x + i * u * 0.42, y - u * 0.55, x + i * u * 0.42, y - u * 0.05, "#b45309", 4 * s);
    }
    return;
  }
  if (family === "butter") {
    if (variant === "melted") {
      ellipse(c, x, y + u * 0.45, u * 0.95, u * 0.3, "#fde047");
      box(c, x - u * 0.42, y - u * 0.05, u * 0.84, u * 0.42, "#fef08a", 8);
    } else {
      box(c, x - u * 0.68, y - u * 0.35, u * 1.36, u * 0.8, "#fde047", 6);
      box(c, x - u * 0.68, y - u * 0.35, u * 1.36, u * 0.26, "#fef9c3", 6);
    }
    ellipse(c, x, y + u * 0.72, u * 0.95, u * 0.16, "#e2e8f0");
    return;
  }
  if (family === "cactus") {
    box(c, x - u * 0.32, y - u * 0.95, u * 0.64, u * 1.35, "#16a34a", 16);
    box(c, x - u * 0.85, y - u * 0.55, u * 0.34, u * 0.75, "#22c55e", 12);
    box(c, x + u * 0.52, y - u * 0.75, u * 0.34, u * 0.85, "#15803d", 12);
    tri(c, x - u * 0.55, y + u * 0.4, x + u * 0.55, y + u * 0.4, x + u * 0.38, y + u * 0.95, "#c2410c");
    tri(c, x - u * 0.55, y + u * 0.4, x - u * 0.38, y + u * 0.95, x + u * 0.38, y + u * 0.95, "#9a3412");
    if (variant === "flower") { circle(c, x, y - u * 1.08, u * 0.3, "#ec4899"); circle(c, x, y - u * 1.08, u * 0.14, "#fde047"); }
    return;
  }
  if (family === "sprout" || family === "seedling") {
    const tall = variant === "tall" ? 1.6 : 1;
    if (family === "seedling") {
      box(c, x - u * 0.9, y + u * 0.15, u * 1.8, u * 0.62, "#78350f", 4);
      const n = variant.includes("full") ? 5 : 2;
      for (let i = 0; i < n; i++) {
        const sx = x - u * 0.64 + i * u * 0.32;
        line(c, sx, y + u * 0.18, sx, y - u * 0.35, "#15803d", 3.5 * s);
        ellipse(c, sx - u * 0.14, y - u * 0.42, u * 0.18, u * 0.1, "#22c55e");
        ellipse(c, sx + u * 0.14, y - u * 0.5, u * 0.18, u * 0.1, "#4ade80");
      }
    } else {
      tri(c, x - u * 0.55, y + u * 0.35, x + u * 0.55, y + u * 0.35, x + u * 0.38, y + u * 0.95, "#c2410c");
      tri(c, x - u * 0.55, y + u * 0.35, x - u * 0.38, y + u * 0.95, x + u * 0.38, y + u * 0.95, "#9a3412");
      line(c, x, y + u * 0.35, x, y - u * 0.55 * tall, "#15803d", 5 * s);
      ellipse(c, x - u * 0.34, y - u * 0.62 * tall, u * 0.36, u * 0.18, "#22c55e");
      ellipse(c, x + u * 0.34, y - u * 0.8 * tall, u * 0.36, u * 0.18, "#4ade80");
    }
    return;
  }
  if (kind === "snail") {
    ellipse(c, x + u * 0.15, y + u * 0.45, u * 0.85, u * 0.3, "#fbbf24");
    circle(c, x - u * 0.25, y - u * 0.05, u * 0.62, "#f97316");
    c.beginPath(); c.arc(x - u * 0.25, y - u * 0.05, u * 0.36, 0, Math.PI * 2);
    c.strokeStyle = "#9a3412"; c.lineWidth = 5 * s; c.stroke();
    c.beginPath(); c.arc(x - u * 0.25, y - u * 0.05, u * 0.16, 0, Math.PI * 2);
    c.strokeStyle = "#7c2d12"; c.stroke();
    line(c, x + u * 0.75, y + u * 0.25, x + u * 0.95, y - u * 0.45, "#f59e0b", 5 * s);
    circle(c, x + u * 0.97, y - u * 0.52, u * 0.14, INK);
    return;
  }
  if (kind === "fern") {
    tri(c, x - u * 0.55, y + u * 0.35, x + u * 0.55, y + u * 0.35, x + u * 0.38, y + u * 0.95, "#0f766e");
    tri(c, x - u * 0.55, y + u * 0.35, x - u * 0.38, y + u * 0.95, x + u * 0.38, y + u * 0.95, "#115e59");
    for (let i = -3; i <= 3; i++) {
      c.beginPath(); c.moveTo(x, y + u * 0.35);
      c.quadraticCurveTo(x + i * u * 0.22, y - u * 0.55, x + i * u * 0.34, y - u * (0.95 - Math.abs(i) * 0.13));
      c.lineWidth = 5 * s; c.strokeStyle = i % 2 ? "#16a34a" : "#22c55e"; c.stroke();
    }
    return;
  }
  if (family === "lollipop") {
    line(c, x, y + u * 0.25, x, y + u * 1.25, "#fff", 7 * s);
    circle(c, x, y - u * 0.3, u * 0.72, "#f43f5e");
    if (variant === "striped") for (let i = -1; i <= 1; i++) line(c, x + i * u * 0.36, y - u * 0.95, x + i * u * 0.36, y + u * 0.35, "#fff", 7 * s);
    else {
      c.beginPath(); c.arc(x, y - u * 0.3, u * 0.45, 0.4, Math.PI * 1.7);
      c.lineWidth = 9 * s; c.strokeStyle = "#fff"; c.stroke();
      c.beginPath(); c.arc(x, y - u * 0.3, u * 0.2, Math.PI, Math.PI * 2.5);
      c.strokeStyle = "#fde047"; c.stroke();
    }
    return;
  }
  if (family === "gumball") {
    circle(c, x, y - u * 0.42, u * 0.68, "rgba(186,230,253,.75)");
    if (variant !== "empty") for (let i = 0; i < 9; i++) {
      const a = i * 2.4;
      circle(c, x + Math.cos(a) * u * 0.36, y - u * 0.42 + Math.sin(a) * u * 0.36, u * 0.2,
        ["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#ec4899"][i % 5]);
    }
    box(c, x - u * 0.42, y + u * 0.22, u * 0.84, u * 0.72, "#dc2626", 5);
    circle(c, x, y + u * 0.5, u * 0.16, "#facc15");
    return;
  }
  if (kind === "candy-cane") {
    c.beginPath(); c.moveTo(x - u * 0.2, y + u * 1.05);
    c.lineTo(x - u * 0.2, y - u * 0.55);
    c.arc(x + u * 0.28, y - u * 0.55, u * 0.48, Math.PI, 0);
    c.lineWidth = 17 * s; c.strokeStyle = "#fff"; c.lineCap = "round"; c.stroke();
    c.beginPath(); c.moveTo(x - u * 0.2, y + u * 1.05);
    c.lineTo(x - u * 0.2, y - u * 0.55);
    c.arc(x + u * 0.28, y - u * 0.55, u * 0.48, Math.PI, 0);
    c.lineWidth = 17 * s; c.strokeStyle = "rgba(220,38,38,.0)"; c.stroke();
    for (let i = 0; i < 4; i++) line(c, x - u * 0.38, y + u * (0.75 - i * 0.42), x - u * 0.02, y + u * (0.5 - i * 0.42), "#dc2626", 8 * s);
    line(c, x + u * 0.35, y - u * 1.0, x + u * 0.62, y - u * 0.72, "#dc2626", 8 * s);
    return;
  }
  if (family === "horse") {
    const col = variant === "mint" ? "#6ee7b7" : "#f9a8d4";
    line(c, x, y - u * 1.2, x, y + u * 1.1, "#b45309", 6 * s);
    ellipse(c, x, y + u * 0.1, u * 0.85, u * 0.48, col);
    tri(c, x + u * 0.55, y - u * 0.25, x + u * 1.05, y - u * 0.8, x + u * 0.95, y + u * 0.05, col);
    circle(c, x + u * 0.88, y - u * 0.55, 3.5 * s, INK);
    for (const dx of [-0.55, -0.25, 0.35, 0.62]) line(c, x + dx * u, y + u * 0.45, x + dx * u * 1.15, y + u * 0.95, col, 9 * s);
    box(c, x - u * 0.35, y - u * 0.42, u * 0.7, u * 0.34, "#7c3aed", 5);
    return;
  }
  if (kind === "taffy" || kind === "candy" || kind === "mint" || kind === "fudge") {
    tri(c, x - u * 0.45, y, x - u * 1.0, y - u * 0.45, x - u * 1.0, y + u * 0.45, "#38bdf8");
    tri(c, x + u * 0.45, y, x + u * 1.0, y - u * 0.45, x + u * 1.0, y + u * 0.45, "#38bdf8");
    ellipse(c, x, y, u * 0.58, u * 0.46, kind === "fudge" ? "#78350f" : "#f472b6");
    circle(c, x - u * 0.15, y - u * 0.12, u * 0.13, "#fff");
    return;
  }
  if (family === "vase") {
    const col = "#0d9488";
    if (variant === "round") {
      ellipse(c, x, y + u * 0.2, u * 0.68, u * 0.66, col);
      box(c, x - u * 0.3, y - u * 0.72, u * 0.6, u * 0.4, col, 5);
    } else {
      c.beginPath();
      c.moveTo(x - u * 0.3, y - u * 0.95); c.lineTo(x + u * 0.3, y - u * 0.95);
      c.quadraticCurveTo(x + u * 0.62, y, x + u * 0.45, y + u * 0.9);
      c.lineTo(x - u * 0.45, y + u * 0.9);
      c.quadraticCurveTo(x - u * 0.62, y, x - u * 0.3, y - u * 0.95);
      c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    }
    line(c, x - u * 0.4, y + u * 0.1, x + u * 0.4, y + u * 0.1, "#fde047", 6 * s);
    circle(c, x, y - u * 1.05, u * 0.2, "#f472b6");
    return;
  }
  if (family === "mug") {
    box(c, x - u * 0.55, y - u * 0.55, u * 1.1, u * 1.25, "#f97316", 7);
    c.beginPath(); c.arc(x + u * 0.68, y + u * 0.05, u * 0.36, -Math.PI / 2, Math.PI / 2);
    c.lineWidth = 8 * s; c.strokeStyle = "#ea580c"; c.stroke();
    heart(c, x, y + u * 0.05, u * 0.34, "#fff");
    return;
  }
  if (family === "plate") {
    const n = variant.includes("tall") ? 6 : 3;
    for (let i = 0; i < n; i++) ellipse(c, x, y + u * 0.65 - i * u * 0.3, u * 0.85, u * 0.22, i % 2 ? "#bae6fd" : "#ffffff");
    return;
  }
  if (kind.startsWith("wheel-pottery")) {
    box(c, x - u * 0.75, y + u * 0.45, u * 1.5, u * 0.3, "#78716c", 4);
    ellipse(c, x, y + u * 0.42, u * 0.78, u * 0.2, "#a8a29e");
    if (kind.includes("clay")) {
      c.beginPath();
      c.moveTo(x - u * 0.42, y + u * 0.4);
      c.quadraticCurveTo(x - u * 0.55, y - u * 0.5, x - u * 0.28, y - u * 0.8);
      c.lineTo(x + u * 0.28, y - u * 0.8);
      c.quadraticCurveTo(x + u * 0.55, y - u * 0.5, x + u * 0.42, y + u * 0.4);
      c.closePath(); c.fillStyle = "#b45309"; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    }
    line(c, x - u * 0.5, y + u * 0.75, x - u * 0.65, y + u * 1.1, "#57534e", 6 * s);
    line(c, x + u * 0.5, y + u * 0.75, x + u * 0.65, y + u * 1.1, "#57534e", 6 * s);
    return;
  }
  if (family === "gondola") {
    const col = variant === "blue" ? "#2563eb" : "#dc2626";
    line(c, x, y - u * 1.1, x, y - u * 0.45, INK, 4 * s);
    c.beginPath(); c.arc(x, y - u * 0.45, u * 0.78, 0, Math.PI); c.closePath();
    c.fillStyle = col; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    box(c, x - u * 0.78, y - u * 0.55, u * 1.56, u * 0.2, "#facc15", 4);
    circle(c, x - u * 0.3, y - u * 0.72, u * 0.22, "#fbbf24");
    circle(c, x + u * 0.3, y - u * 0.72, u * 0.22, "#f472b6");
    return;
  }
  if (kind === "star-top") { star(c, x, y, u * 0.95, "#fde047"); circle(c, x, y, u * 0.2, "#f97316"); return; }
  if (family === "popcorn") {
    const big = variant === "big" ? 1.35 : 1;
    tri(c, x - u * 0.62 * big, y - u * 0.25, x + u * 0.62 * big, y - u * 0.25, x + u * 0.42 * big, y + u * 0.95, "#fff");
    tri(c, x - u * 0.62 * big, y - u * 0.25, x - u * 0.42 * big, y + u * 0.95, x + u * 0.42 * big, y + u * 0.95, "#fee2e2");
    line(c, x - u * 0.2 * big, y - u * 0.22, x - u * 0.13 * big, y + u * 0.92, "#dc2626", 9 * s);
    line(c, x + u * 0.22 * big, y - u * 0.22, x + u * 0.15 * big, y + u * 0.92, "#dc2626", 9 * s);
    for (let i = 0; i < 6; i++) circle(c, x - u * 0.5 * big + (i % 3) * u * 0.5 * big, y - u * (0.45 + Math.floor(i / 3) * 0.34) * big, u * 0.28 * big, "#fef9c3");
    return;
  }
  if (kind.startsWith("ticket")) {
    const w = kind.includes("short") ? u * 0.8 : u * 1.5;
    circle(c, x - w / 2, y, u * 0.42, "#facc15");
    box(c, x - w / 2, y - u * 0.42, w, u * 0.84, "#fde047", 4);
    for (let i = 0; i < Math.floor(w / (u * 0.36)); i++) line(c, x - w / 2 + i * u * 0.36, y - u * 0.42, x - w / 2 + i * u * 0.36, y + u * 0.42, "#ca8a04", 3 * s);
    c.fillStyle = "#a16207"; c.font = `900 ${Math.round(13 * s)}px Trebuchet MS, sans-serif`; c.textAlign = "center";
    c.fillText("TICKET", x, y + u * 0.12);
    return;
  }
  // Generic market goods.
  const generic = {
    apple: "#ef4444", orange: "#f97316", pear: "#a3e635", grapes: "#7c3aed", lemon: "#fde047",
    cookie: "#b45309", pretzel: "#b45309", jam: "#e11d48", butter: "#fde047",
    ticket: "#facc15", prize: "#f472b6", scale: "#facc15", herb: "#22c55e",
  };
  if (generic[family]) {
    if (family === "grapes") {
      for (let i = 0; i < 7; i++) circle(c, x - u * 0.35 + (i % 3) * u * 0.35, y - u * 0.3 + Math.floor(i / 3) * u * 0.38, u * 0.24, "#7c3aed");
      ellipse(c, x + u * 0.25, y - u * 0.75, u * 0.34, u * 0.16, "#22c55e");
    } else if (family === "pear") {
      ellipse(c, x, y + u * 0.25, u * 0.55, u * 0.62, "#a3e635");
      circle(c, x, y - u * 0.45, u * 0.36, "#bef264");
      line(c, x, y - u * 0.75, x + u * 0.15, y - u * 1.05, "#78350f", 4 * s);
    } else {
      circle(c, x, y, u * 0.62, generic[family]);
      ellipse(c, x - u * 0.2, y - u * 0.25, u * 0.18, u * 0.28, "rgba(255,255,255,.7)");
      line(c, x, y - u * 0.6, x + u * 0.12, y - u * 0.92, "#78350f", 4 * s);
      ellipse(c, x + u * 0.38, y - u * 0.85, u * 0.3, u * 0.14, "#22c55e");
    }
    return;
  }
  // Fallback: a bright market parcel so no slot ever renders empty.
  box(c, x - u * 0.6, y - u * 0.6, u * 1.2, u * 1.2, "#fb923c", 7);
  line(c, x - u * 0.6, y, x + u * 0.6, y, "#fff", 6 * s);
  line(c, x, y - u * 0.6, x, y + u * 0.6, "#fff", 6 * s);
}

function drawBunting(c, rng, yBase, sag) {
  const colors = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#06b6d4", "#8b5cf6", "#ec4899"];
  for (let strand = 0; strand < 2; strand++) {
    const y0 = yBase + strand * 34;
    c.beginPath(); c.moveTo(-10, y0);
    c.quadraticCurveTo(PANEL_W / 2, y0 + sag, PANEL_W + 10, y0 - 6);
    c.lineWidth = 2.5; c.strokeStyle = "rgba(91,44,13,.75)"; c.stroke();
    for (let i = 0; i < 15; i++) {
      const t = (i + 0.5) / 15;
      const px = -10 + t * (PANEL_W + 20);
      const py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag) + t * t * (y0 - 6);
      tri(c, px - 13, py, px + 13, py, px, py + 30, colors[(i + strand * 3) % colors.length]);
    }
  }
  void rng;
}

function drawStall(c, rng, scene, x, y, w) {
  const [a, b] = scene.awning;
  box(c, x, y, w, 150, "#fff7ed", 6);
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.moveTo(x - 8 + i * (w + 16) / 6, y - 42);
    c.lineTo(x - 8 + (i + 1) * (w + 16) / 6, y - 42);
    c.lineTo(x - 2 + (i + 1) * (w + 16) / 6, y + 4);
    c.lineTo(x - 2 + i * (w + 16) / 6, y + 4);
    c.closePath(); c.fillStyle = i % 2 ? b : a; c.fill();
    c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  }
  line(c, x + 8, y, x + 8, y + 150, "#92400e", 7);
  line(c, x + w - 8, y, x + w - 8, y + 150, "#92400e", 7);
  // Striped back wall + hanging garland so no stall interior reads empty.
  for (let i = 0; i < 7; i++) {
    c.fillStyle = i % 2 ? "rgba(253,224,171,.85)" : "rgba(255,247,237,.85)";
    c.fillRect(x + 10 + i * (w - 20) / 7, y + 6, (w - 20) / 7, 140);
  }
  for (let i = 0; i < 6; i++) {
    const gx = x + 24 + i * (w - 48) / 5;
    const gy = y + 22 + Math.sin(i * 1.2) * 5;
    circle(c, gx, gy, 8, ["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#ec4899", "#f97316"][i]);
  }
  box(c, x + 4, y + 92, w - 8, 16, "#b45309", 3);
  box(c, x + 4, y + 38, w - 8, 10, "#d97706", 3);
  for (let shelf = 0; shelf < 2; shelf++) {
    for (let i = 0; i < 4; i++) {
      const kind = scene.goods[Math.floor(rng() * scene.goods.length)];
      drawItem(c, kind, x + 30 + i * (w - 52) / 3, y + 62 + shelf * 56, 0.8);
    }
  }
}

function drawHero(c, rng, scene) {
  const cx = PANEL_W / 2;
  if (scene.hero === "ferris") {
    c.beginPath(); c.arc(cx, 215, 168, 0, Math.PI * 2);
    c.lineWidth = 10; c.strokeStyle = "#be123c"; c.stroke();
    c.beginPath(); c.arc(cx, 215, 128, 0, Math.PI * 2);
    c.lineWidth = 4; c.strokeStyle = "#fda4af"; c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6 + 0.26;
      const px = cx + Math.cos(a) * 168, py = 215 + Math.sin(a) * 168;
      line(c, cx, 215, px, py, "rgba(190,18,60,.55)", 4);
      drawItem(c, `gondola-${["red", "blue"][i % 2]}`, px, py + 16, 0.72);
      circle(c, cx + Math.cos(a + 0.26) * 168, 215 + Math.sin(a + 0.26) * 168, 7, "#fde047");
    }
    line(c, cx, 215, cx - 105, 470, "#881337", 13);
    line(c, cx, 215, cx + 105, 470, "#881337", 13);
    circle(c, cx, 215, 26, "#facc15");
    star(c, cx, 215, 18, "#fff");
  } else if (scene.hero === "carousel") {
    tri(c, cx - 215, 150, cx + 215, 150, cx, 38, scene.awning[0]);
    for (let i = 0; i < 8; i++) {
      const t = i / 7;
      tri(c, cx - 215 + t * 430, 150, cx - 215 + (t + 1 / 7) * 430, 150, cx, 38, i % 2 ? "#ffffff" : scene.awning[0]);
    }
    box(c, cx - 225, 142, 450, 30, "#facc15", 8);
    for (let i = 0; i < 9; i++) circle(c, cx - 200 + i * 50, 157, 9, i % 2 ? "#fff" : "#f43f5e");
    line(c, cx, 172, cx, 430, "#b45309", 16);
    for (let i = 0; i < 4; i++) {
      const px = 105 + i * 145;
      line(c, px, 172, px, 420, "#d97706", 6);
      drawItem(c, `horse-${i % 2 ? "mint" : "pink"}`, px, 300 + (i % 2) * 42, 1.05);
    }
    ellipse(c, cx, 448, 245, 34, "#db2777");
    ellipse(c, cx, 438, 245, 30, "#f9a8d4");
  } else if (scene.hero === "arch") {
    c.beginPath(); c.arc(cx, 330, 238, Math.PI, 0);
    c.lineWidth = 34; c.strokeStyle = "#15803d"; c.stroke();
    c.beginPath(); c.arc(cx, 330, 238, Math.PI, 0);
    c.lineWidth = 34; c.strokeStyle = "rgba(34,197,94,.0)"; c.stroke();
    for (let i = 0; i < 26; i++) {
      const a = Math.PI + (i / 25) * Math.PI;
      const px = cx + Math.cos(a) * 238, py = 330 + Math.sin(a) * 238;
      circle(c, px, py, 15 + rng() * 9, ["#22c55e", "#4ade80", "#16a34a"][i % 3]);
      if (i % 2 === 0) circle(c, px + 8, py - 8, 8, ["#f472b6", "#facc15", "#fb923c", "#e11d48"][i % 4]);
    }
    line(c, 82, 330, 82, 480, "#166534", 20);
    line(c, PANEL_W - 82, 330, PANEL_W - 82, 480, "#166534", 20);
  } else if (scene.hero === "kites" || scene.hero === "balloons") {
    const kinds = scene.hero === "kites"
      ? ["kite-diamond", "kite-delta", "kite-diamond", "kite-delta", "kite-diamond"]
      : ["balloon-red", "balloon-blue", "balloon-yellow", "balloon-purple", "balloon-green"];
    kinds.forEach((kind, i) => {
      drawItem(c, kind, 85 + i * 118, 120 + (i % 2) * 58, 1.05);
    });
  } else if (scene.hero === "parade") {
    for (let i = 0; i < 5; i++) {
      const px = 80 + i * 122;
      circle(c, px, 300, 24, ["#fbbf24", "#f9a8d4", "#93c5fd", "#86efac", "#fca5a5"][i]);
      box(c, px - 24, 322, 48, 62, ["#ef4444", "#8b5cf6", "#0ea5e9", "#22c55e", "#f97316"][i], 10);
      drawItem(c, scene.goods[i % scene.goods.length], px + 34, 330, 0.8);
      line(c, px - 16, 384, px - 20, 438, "#334155", 10);
      line(c, px + 16, 384, px + 22, 438, "#334155", 10);
    }
  }
}

function drawCrowdAndGround(c, rng, scene) {
  // Cobble path with confetti dots.
  for (let i = 0; i < 70; i++) {
    const px = rng() * PANEL_W, py = 438 + rng() * 74;
    ellipse(c, px, py, 16 + rng() * 20, 6 + rng() * 5, "rgba(255,255,255,.35)");
  }
  const confetti = ["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#ec4899"];
  for (let i = 0; i < 55; i++) {
    c.save();
    c.translate(rng() * PANEL_W, 425 + rng() * 88);
    c.rotate(rng() * Math.PI);
    c.fillStyle = confetti[i % confetti.length];
    c.fillRect(-6, -2.5, 12, 5);
    c.restore();
  }
  // Fairgoers along the bottom edge.
  const skins = ["#fbbf24", "#f59e0b", "#fde68a", "#d97706", "#fca5a5", "#fcd34d"];
  const shirts = ["#ef4444", "#0ea5e9", "#22c55e", "#ec4899", "#8b5cf6", "#f97316"];
  for (let i = 0; i < 6; i++) {
    const px = 48 + i * 108 + rng() * 22;
    const py = 478 + rng() * 14;
    box(c, px - 21, py + 8, 42, 46, shirts[i % shirts.length], 12);
    circle(c, px, py - 12, 19, skins[i % skins.length]);
    c.beginPath(); c.arc(px, py - 18, 19, Math.PI, 0); c.closePath();
    c.fillStyle = ["#78350f", "#1e293b", "#b45309", "#7c2d12"][i % 4]; c.fill();
    circle(c, px - 6, py - 10, 2.6, INK); circle(c, px + 6, py - 10, 2.6, INK);
    c.beginPath(); c.arc(px, py - 4, 7, 0.15, Math.PI - 0.15);
    c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
  }
  void scene;
}

export function paintScene(c, scene, side) {
  const rng = seededRandom(scene.seed * 7919 + 13);
  const grad = c.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, scene.sky[0]);
  grad.addColorStop(0.62, scene.sky[1]);
  grad.addColorStop(0.63, scene.ground);
  grad.addColorStop(1, scene.ground);
  c.fillStyle = grad;
  c.fillRect(0, 0, PANEL_W, PANEL_H);

  // Sun with rays, clouds, distant hills.
  c.save();
  c.translate(566, 64);
  for (let i = 0; i < 12; i++) {
    c.rotate(Math.PI / 6);
    tri(c, -7, -46, 7, -46, 0, -66, "#fbbf24");
  }
  c.restore();
  circle(c, 566, 64, 38, "#fde047");
  circle(c, 554, 56, 4, INK); circle(c, 578, 56, 4, INK);
  c.beginPath(); c.arc(566, 66, 14, 0.15, Math.PI - 0.15);
  c.lineWidth = 3.5; c.strokeStyle = INK; c.stroke();
  drawItem(c, "cloud-small", 105, 58, 0.95);
  drawItem(c, "cloud-small", 300, 42, 0.7);
  drawItem(c, "cloud-small", 448, 76, 0.6);
  c.beginPath(); c.ellipse(90, 345, 230, 62, 0, Math.PI, 0); c.closePath();
  c.fillStyle = "rgba(74,222,128,.55)"; c.fill();
  c.beginPath(); c.ellipse(560, 348, 240, 70, 0, Math.PI, 0); c.closePath();
  c.fillStyle = "rgba(34,197,94,.45)"; c.fill();

  if (scene.hero === "carousel" || scene.hero === "ferris") {
    drawStall(c, rng, scene, 6, 252, 128);
    drawStall(c, rng, scene, 506, 252, 128);
  }
  drawHero(c, rng, scene);

  // Back row of stalls (skipped where a big hero fills the frame).
  if (scene.hero === "stalls" || scene.hero === "kites" || scene.hero === "balloons") {
    drawStall(c, rng, scene, 18, 196, 188);
    drawStall(c, rng, scene, 226, 182, 188);
    drawStall(c, rng, scene, 434, 196, 188);
  }
  if (scene.hero === "arch" || scene.hero === "parade") {
    drawStall(c, rng, scene, 150, 238, 150);
    drawStall(c, rng, scene, 345, 238, 150);
  }
  if (scene.hero === "carousel" || scene.hero === "ferris") {
    // Balloon bunches + confetti fill the hero scenes edge to edge.
    drawItem(c, "balloon-red", 52, 196, 0.95);
    drawItem(c, "balloon-blue", 92, 178, 0.85);
    drawItem(c, "balloon-yellow", 588, 196, 0.95);
    drawItem(c, "balloon-purple", 548, 178, 0.85);
    for (let i = 0; i < 26; i++) {
      circle(c, 24 + rng() * (PANEL_W - 48), 86 + rng() * 210, 4.5,
        ["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#ec4899"][i % 5]);
    }
  }

  // Market tables crowded with goods.
  for (let table = 0; table < 3; table++) {
    const tx = 26 + table * 208, ty = 372;
    box(c, tx, ty, 192, 20, "#92400e", 4);
    line(c, tx + 16, ty + 20, tx + 10, ty + 74, "#78350f", 9);
    line(c, tx + 176, ty + 20, tx + 182, ty + 74, "#78350f", 9);
    box(c, tx + 6, ty + 46, 180, 34, scene.awning[0], 4);
    for (let i = 0; i < 5; i++) {
      const kind = scene.goods[Math.floor(rng() * scene.goods.length)];
      drawItem(c, kind, tx + 28 + i * 36, ty - 30 - (i % 2) * 10, 0.92);
    }
    for (let i = 0; i < 6; i++) {
      circle(c, tx + 18 + i * 32, ty + 63, 9, ["#fff", "#fde047", "#f472b6"][i % 3]);
    }
  }
  // Shelf crates in the gaps.
  for (let i = 0; i < 4; i++) {
    drawItem(c, ["crate-apples", "crate-oranges", "basket-full", "crate-bread"][i], 70 + i * 168, 352, 0.78);
  }

  drawBunting(c, rng, 8, 54);

  // Painted sign board, sized to its lettering so long names never clip.
  c.font = "900 27px Trebuchet MS, sans-serif";
  const signW = Math.min(430, c.measureText(scene.sign).width + 92);
  box(c, PANEL_W / 2 - signW / 2, 16, signW, 46, "#fff7ed", 12);
  c.fillStyle = scene.accent;
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(scene.sign, PANEL_W / 2, 40);
  star(c, PANEL_W / 2 - signW / 2 + 26, 39, 13, "#facc15");
  star(c, PANEL_W / 2 + signW / 2 - 26, 39, 13, "#facc15");

  drawCrowdAndGround(c, rng, scene);

  // The eight differences: original object vs changed object.
  for (const diff of scene.diffs) {
    const kind = side === "a" ? diff.a : diff.b;
    if (kind) {
      // Soft halo so the object sits in the scene, not on it.
      ellipse(c, diff.x, diff.y + diff.r * 0.82, diff.r * 0.85, diff.r * 0.22, "rgba(91,44,13,.22)");
      drawItem(c, kind, diff.x, diff.y, 1.12);
    }
  }
}

export function paintMarkers(c, scene, found, hintIndex, hintPulse, wrongMarks, now) {
  scene.diffs.forEach((diff, i) => {
    if (found.has(i)) {
      c.beginPath(); c.arc(diff.x, diff.y, diff.r + 7, 0, Math.PI * 2);
      c.lineWidth = 7; c.strokeStyle = "#16a34a"; c.stroke();
      c.beginPath(); c.arc(diff.x, diff.y, diff.r + 7, 0, Math.PI * 2);
      c.lineWidth = 2.5; c.strokeStyle = "#ffffff"; c.stroke();
      circle(c, diff.x + diff.r * 0.72, diff.y - diff.r * 0.72, 15, "#22c55e");
      c.fillStyle = "#fff"; c.font = "900 19px Trebuchet MS, sans-serif";
      c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("✓", diff.x + diff.r * 0.72, diff.y - diff.r * 0.7);
    }
  });
  if (hintIndex >= 0 && hintPulse > 0) {
    const diff = scene.diffs[hintIndex];
    const r = diff.r + 16 + Math.sin(now / 130) * 9;
    c.beginPath(); c.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    c.lineWidth = 7; c.strokeStyle = "#eab308"; c.setLineDash([14, 9]); c.stroke();
    c.setLineDash([]);
  }
  for (const mark of wrongMarks) {
    const age = now - mark.at;
    if (age > 650) continue;
    const r = 17 + age / 26;
    c.globalAlpha = Math.max(0, 1 - age / 650);
    line(c, mark.x - r * 0.6, mark.y - r * 0.6, mark.x + r * 0.6, mark.y + r * 0.6, "#dc2626", 8);
    line(c, mark.x + r * 0.6, mark.y - r * 0.6, mark.x - r * 0.6, mark.y + r * 0.6, "#dc2626", 8);
    c.globalAlpha = 1;
  }
}
