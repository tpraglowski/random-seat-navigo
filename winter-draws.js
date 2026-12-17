// 50 winter seat-draw animations. One is picked for every "Losuj miejsca" of a
// class that has watched the pigeon (see animateShuffle in script.js). The pick
// works like a shuffled deck: all 50 come up before any of them repeats.
//
// The page background is never touched: everything happens on the tables and in
// a transparent layer above them. Sprites are moved every animation frame and
// particles are drawn on one canvas, but the order of events is driven by
// setTimeout, so a draw always ends, even in a background tab.

import { SPRITES, SKINS, FLAKE_ARMS, ensureDefs } from "./winter-art.js";

const BAG_KEY = "random-seat-navigo-winter-bag";

// ---------- The 50 ----------
// run = choreography, skin = how the tables look while they wait (list = take turns)

const d = (name, run, skin, icon, opts = {}) => ({ name, run, skin, icon, ...opts });
const GIFTS = ["giftRed", "giftGreen"];

export const WINTER_DRAWS = [
  d("Bitwa na śnieżki", "battle", "frost", "snowball"),
  d("Deszcz prezentów", "giftRain", GIFTS, "giftRed"),
  d("Bombki na sznurkach", "pendulum", "pine", "baubleRed", { sprites: ["baubleRed", "baubleBlue", "baubleGold", "baubleGreen"] }),
  d("Cukrowe bumerangi", "boomerang", "candy", "candycane"),
  d("Dzwonią dzwonki", "bells", "gold", "bell"),
  d("Piernikowy marsz", "march", "cookie", "gingerbread"),
  d("Skarpety z komina", "stockings", "candy", "stocking"),
  d("Czapki Mikołaja", "hats", "snow", "santahat"),
  d("Kakao na ślizgu", "cocoa", "cocoa", "mug"),
  d("Spadające gwiazdy", "meteor", "violet", "star"),
  d("Bałwanki wyskakują", "snowmen", "snow", "snowman"),
  d("Pingwiny na brzuchach", "penguins", "ice", "penguin"),
  d("Klaszczące rękawiczki", "clap", "blue", "mitten"),
  d("Lampiony życzeń", "lanterns", "violet", "lantern"),
  d("Śnieżne sowy", "owls", "blue", "owl"),
  d("Lodowe sople", "icicles", "ice", "icicle"),
  d("Tornado śnieżynek", "twister", "frost", "flake"),
  d("Magiczne kule śnieżne", "globes", "blue", "globe"),
  d("Paczki na spadochronach", "chutes", "snow", "parachute"),
  d("Zimowe fajerwerki", "fireworks", "violet", "rocket"),
  d("Skaczące mandarynki", "tangerines", "gold", "orange"),
  d("Gile dziobią lód", "robins", "ice", "robin"),
  d("Choinki wyrastają", "trees", "snow", "tree"),
  d("Płatki prosto w ekran", "zoomFlakes", "frost", "flake2"),
  d("Skacząca śnieżka", "chain", "frost", "snowball"),

  d("Sanie Mikołaja", "carry", GIFTS, "giftBlue", { s: "sleigh", w: 5.6, at: "top", drop: ["giftRed", "giftGreen", "giftBlue", "giftPurple"], trail: "stars", bob: 0.3 }),
  d("Pług śnieżny", "carry", "snow", "plow", { s: "plow", w: 2.8, at: "mid", trail: "snow", spray: "snow", bob: 0.05 }),
  d("Świąteczny pociąg", "carry", GIFTS, "train", { s: "train", w: 5.4, at: "bottom", drop: ["giftRed", "giftBlue", "giftPurple"], up: true, trail: "smoke", bob: 0.04 }),
  d("Galop Rudolfa", "carry", "violet", "rudolf", { s: "rudolf", w: 2.2, at: "mid", trail: "stars", spray: "stars", bob: 0.55, gait: 8 }),
  d("Pingwin na łyżwach", "carry", "ice", "skater", { s: "skater", w: 1.7, at: "mid", trail: "ice", spray: "ice", weave: true }),
  d("Balon z bombkami", "carry", "pine", "balloon", { s: "balloon", w: 2, at: "top", drop: ["baubleRed", "baubleBlue", "baubleGold"], bob: 0.5, rtl: true }),
  d("Zimowy samolot", "carry", "blue", "plane", { s: "plane", w: 4.2, at: "top", drop: ["parachute"], trail: "smoke", bob: 0.3 }),
  d("Zjazd na sankach", "carry", "snow", "sled", { s: "sled", w: 2, at: "slope", trail: "snow", spray: "snow", bob: 0.12 }),
  d("Spacer niedźwiedzia", "carry", "frost", "bear", { s: "bear", w: 2.8, at: "mid", spray: "snow", bob: 0.12, gait: 7, dur: 5200, steps: true }),
  d("Skoki polarnego lisa", "carry", "snow", "fox", { s: "fox", w: 2.2, at: "mid", trail: "flakes", spray: "stars", hop: 4, rtl: true }),
  d("Skuter śnieżny", "carry", "frost", "snowmobile", { s: "snowmobile", w: 2.8, at: "mid", trail: "snow", spray: "snow", hop: 2, rtl: true, dur: 3000 }),
  d("Gwiazda z ogonem", "carry", "violet", "comet", { s: "comet", w: 3, at: "slope", trail: "stars", spray: "stars" }),
  d("Śniegowa chmurka", "carry", "frost", "cloud", { s: "cloud", w: 2.8, at: "top", spray: "rain", bob: 0.35, dur: 4600 }),

  d("Zorza polarna", "aurora", "violet", "flake3"),
  d("Zamieć", "blizzard", "frost", "flake"),
  d("Mróz od środka", "frostRing", "ice", "flake2"),
  d("Zimowe słońce", "sunshine", "ice", "sun"),
  d("Girlanda lampek", "garland", "pine", "lantern"),
  d("Lawina śnieżek", "avalanche", "snow", "snowball"),

  d("Lodowe bloki", "iceBlocks", "ice", "icicle"),
  d("Rozpakowywanie prezentów", "unwrap", GIFTS, "bow"),
  d("Kalendarz adwentowy", "advent", "door", "bell"),
  d("Mroźny automat", "reels", "frost", "star"),
  d("Magiczna różdżka", "wand", "violet", "wand"),
  d("Wielkie odliczanie", "countdown", "blue", "rocket"),
];

// ---------- Small helpers ----------

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const bez = (p0, p1, p2, t) => (1 - t) * (1 - t) * p0 + 2 * (1 - t) * t * p1 + t * t * p2;
const E = {
  in: (t) => t * t,
  in3: (t) => t * t * t,
  out: (t) => 1 - (1 - t) * (1 - t),
  out3: (t) => 1 - (1 - t) ** 3,
  io: (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
  back: (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
};

const CONFETTI = ["#e0524a", "#ffd23f", "#4f9be6", "#3fae6c", "#d6456b", "#9a6bff"];

function pickIndex() {
  let bag = [];
  try {
    bag = JSON.parse(localStorage.getItem(BAG_KEY) || "[]").filter((i) => Number.isInteger(i) && WINTER_DRAWS[i]);
  } catch {
    bag = [];
  }
  if (!bag.length) {
    bag = WINTER_DRAWS.map((_, i) => i);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
  }
  const index = bag.pop();
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(bag));
  } catch {
    // ignore
  }
  return index;
}

// pre-drawn snowflakes for the canvas
let flakeImages = null;
function getFlakes() {
  if (flakeImages) return flakeImages;
  flakeImages = FLAKE_ARMS.map((arm) => {
    const c = document.createElement("canvas");
    c.width = c.height = 72;
    const g = c.getContext("2d");
    g.translate(36, 36);
    g.lineCap = "round";
    g.lineJoin = "round";
    const path = new Path2D(arm);
    for (const [color, width] of [["#4f9be6", 6.5], ["#ffffff", 2.6]]) {
      g.strokeStyle = color;
      g.lineWidth = width;
      for (let k = 0; k < 6; k++) {
        g.stroke(path);
        g.rotate(Math.PI / 3);
      }
    }
    return c;
  });
  return flakeImages;
}

// ---------- One draw ----------

// items: [{ desk, label, text, filled, colorFn }]; pool: every name (for reels)
export function runWinterDraw(items, { speed = 1, pool = [], onDone, index } = {}) {
  const i = Number.isInteger(index) ? index : pickIndex();
  const def = WINTER_DRAWS[i];
  ensureDefs();
  const flakes = getFlakes();

  const W = window.innerWidth;
  const H = window.innerHeight;
  const layer = document.createElement("div");
  layer.className = "wd-layer";
  const canvas = document.createElement("canvas");
  canvas.className = "wd-canvas";
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  layer.appendChild(canvas);
  document.body.appendChild(layer);
  const ctx = canvas.getContext("2d");

  const timers = new Set();
  const actors = new Set();
  let particles = [];
  const emitters = new Set();
  let finished = false;
  let dead = false;
  let left = items.length;

  const later = (fn, ms) => {
    const id = setTimeout(() => {
      timers.delete(id);
      if (finished) return;
      try {
        fn();
      } catch (err) {
        console.error(err);
      }
    }, ms * speed);
    timers.add(id);
  };

  // ----- geometry -----
  const board = items[0]?.desk.closest(".board");
  const boardScale = board && board.offsetWidth ? board.getBoundingClientRect().width / board.offsetWidth : 1;
  const D = clamp(74 * boardScale, 34, 150); // one table, on screen
  const K = clamp(D / 70, 0.65, 1.8); // particle size factor
  for (const it of items) {
    const r = it.desk.getBoundingClientRect();
    it.x = r.left + r.width / 2;
    it.y = r.top + r.height / 2;
    it.inner = it.desk.querySelector(".desk-inner");
    it.open = false;
  }
  const xs = items.map((it) => it.x);
  const ys = items.map((it) => it.y);
  const room = { left: Math.min(...xs) - D / 2, right: Math.max(...xs) + D / 2, top: Math.min(...ys) - D / 2, bottom: Math.max(...ys) + D / 2 };
  room.cx = (room.left + room.right) / 2;
  room.cy = (room.top + room.bottom) / 2;
  room.w = room.right - room.left;
  room.h = room.bottom - room.top;

  // ---------- particles ----------

  function part(o) {
    if (particles.length > 900) return;
    particles.push({ x: 0, y: 0, vx: 0, vy: 0, g: 0, drag: 0.985, age: 0, life: 1, size: 8, rot: rand(0, 6.3), spin: rand(-4, 4), type: "flake", color: "#fff", v: Math.floor(rand(0, 4)), ...o });
  }

  function spray(x, y, n, make) {
    for (let k = 0; k < n; k++) {
      const a = rand(0, Math.PI * 2);
      make(Math.cos(a), Math.sin(a), k, x, y);
    }
  }

  const fx = {
    flakes(x, y, n = 10, power = 1) {
      spray(x, y, n, (c, s) => part({ x, y, vx: c * rand(40, 190) * power * K, vy: (s * rand(40, 170) - 70) * power * K, g: 160, drag: 0.95, life: rand(0.8, 1.4), size: rand(10, 22) * K }));
    },
    confetti(x, y, n = 16, power = 1, colors = CONFETTI) {
      spray(x, y, n, (c, s) => part({ type: "confetti", x, y, vx: c * rand(50, 260) * power * K, vy: (s * rand(60, 230) - 190) * power * K, g: 520, drag: 0.965, life: rand(0.9, 1.5), size: rand(7, 13) * K, spin: rand(-12, 12), color: pick(colors) }));
    },
    chunks(x, y, colors, n = 11) {
      spray(x, y, n, (c, s, k) => part({ type: "chunk", x: x + c * D * 0.2, y: y + s * D * 0.2, vx: c * rand(80, 280) * K, vy: (s * rand(60, 220) - 160) * K, g: 720, drag: 0.98, life: rand(0.6, 1), size: rand(0.14, 0.3) * D, color: colors[k % colors.length], shape: [rand(0.6, 1.2), rand(0.4, 1), rand(0.6, 1.2), rand(0.3, 0.9)] }));
    },
    sparks(x, y, n = 14, colors = ["#ffd23f", "#ffb01f", "#fff1a8"], power = 1) {
      spray(x, y, n, (c, s) => part({ type: "spark", x, y, vx: c * rand(70, 230) * power * K, vy: s * rand(70, 230) * power * K, g: 90, drag: 0.93, life: rand(0.6, 1.1), size: rand(8, 16) * K, color: pick(colors) }));
    },
    stars(x, y, n = 8) {
      spray(x, y, n, (c, s) => part({ type: "star", x, y, vx: c * rand(60, 200) * K, vy: (s * rand(60, 190) - 60) * K, g: 220, drag: 0.95, life: rand(0.8, 1.3), size: rand(7, 13) * K, color: pick(["#ffd23f", "#ffb01f"]) }));
    },
    ring(x, y, color = "#6fb0e8", size = D * 1.3, life = 0.5) {
      part({ type: "ring", x, y, size, life, color, spin: 0, drag: 1 });
    },
    splat(x, y, size = D * 0.75) {
      part({ type: "splat", x, y, size, life: 0.85, drag: 1, spin: 0, shape: Array.from({ length: 19 }, () => rand(0.62, 1.18)) });
      // lumps of packed snow flying apart
      spray(x, y, 9, (c, s) => part({ type: "chunk", x: x + c * size * 0.3, y: y + s * size * 0.3, vx: c * rand(80, 260) * K, vy: (s * rand(60, 220) - 120) * K, g: 750, life: rand(0.45, 0.8), size: rand(0.1, 0.24) * size, color: pick(["#ffffff", "#eaf5ff", "#cfe6fb"]), shape: [rand(0.7, 1.3), rand(0.5, 1), rand(0.7, 1.3), rand(0.4, 1)] }));
      fx.flakes(x, y, 8, 0.9);
    },
    smoke(x, y, size = D * 0.3) {
      part({ type: "smoke", x, y, vx: rand(-20, 20), vy: rand(-60, -30), life: rand(0.8, 1.3), size: size * rand(0.7, 1.3), color: "160,188,220" });
    },
    glow(x, y, color = "255,210,80", size = D * 1.6, life = 0.6) {
      part({ type: "glow", x, y, size, life, color, drag: 1, spin: 0 });
    },
    dot(x, y, type, extra) {
      part({ x, y, type, ...extra });
    },
  };

  // what moving things leave behind
  const TRAILS = {
    snow: (x, y) => part({ x: x + rand(-8, 8), y: y + rand(-6, 6), vx: rand(-60, 60), vy: rand(-90, 10), g: 190, life: rand(0.5, 0.9), size: rand(9, 17) * K }),
    flakes: (x, y) => part({ x: x + rand(-10, 10), y: y + rand(-10, 10), vx: rand(-20, 20), vy: rand(10, 40), life: rand(0.6, 1.1), size: rand(10, 16) * K }),
    stars: (x, y) => part({ type: Math.random() < 0.5 ? "star" : "spark", x: x + rand(-9, 9), y: y + rand(-9, 9), vx: rand(-25, 25), vy: rand(-10, 45), life: rand(0.45, 0.9), size: rand(6, 12) * K, color: pick(["#ffd23f", "#ffb01f", "#ffe680"]) }),
    ice: (x, y) => part({ type: "shard", x: x + rand(-6, 6), y: y + rand(-4, 8), vx: rand(-25, 25), vy: rand(-30, 30), g: 80, life: rand(0.5, 1), size: rand(6, 11) * K, color: pick(["#cdeaff", "#9fd2f7", "#eaf8ff"]) }),
    smoke: (x, y) => fx.smoke(x, y),
    candy: (x, y) => part({ type: "confetti", x, y, vx: rand(-30, 30), vy: rand(-30, 30), g: 100, life: 0.6, size: rand(6, 10) * K, color: pick(["#e0524a", "#ffffff", "#ffb3b3"]), spin: rand(-10, 10) }),
  };

  function drawParticle(p) {
    const t = p.age / p.life;
    const fade = t > 0.7 ? (1 - t) / 0.3 : 1;
    ctx.save();
    ctx.globalAlpha = clamp(fade);
    ctx.translate(p.x, p.y);
    if (p.type === "flake") {
      ctx.rotate(p.rot);
      ctx.drawImage(flakes[p.v], -p.size / 2, -p.size / 2, p.size, p.size);
    } else if (p.type === "confetti") {
      ctx.rotate(p.rot);
      ctx.scale(1, Math.cos(p.age * p.spin));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
    } else if (p.type === "chunk") {
      ctx.rotate(p.rot);
      const [a, b, c, e] = p.shape;
      const s = p.size / 2;
      ctx.beginPath();
      ctx.moveTo(-s * a, -s * b);
      ctx.lineTo(s * c, -s * e);
      ctx.lineTo(s * b, s * a);
      ctx.lineTo(-s * e, s * c);
      ctx.closePath();
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.strokeStyle = /^#(fff|eaf|cfe|cde)/i.test(p.color) ? "rgba(95,155,215,.8)" : "rgba(255,255,255,.85)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else if (p.type === "shard") {
      ctx.rotate(p.rot);
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.lineTo(p.size * 0.55, p.size * 0.5);
      ctx.lineTo(-p.size * 0.45, p.size * 0.35);
      ctx.closePath();
      ctx.fillStyle = p.color;
      ctx.strokeStyle = "#4f9be6";
      ctx.lineWidth = 1;
      ctx.fill();
      ctx.stroke();
    } else if (p.type === "spark") {
      ctx.rotate(p.rot * 0.3);
      const s = p.size * (1 - t * 0.5);
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const r = k % 2 ? s * 0.22 : s;
        ctx.lineTo(Math.cos((k * Math.PI) / 4) * r, Math.sin((k * Math.PI) / 4) * r);
      }
      ctx.closePath();
      ctx.fillStyle = p.color;
      ctx.strokeStyle = "rgba(190,110,0,.55)";
      ctx.lineWidth = 0.8;
      ctx.fill();
      ctx.stroke();
    } else if (p.type === "star") {
      ctx.rotate(p.rot);
      ctx.beginPath();
      for (let k = 0; k < 10; k++) {
        const r = k % 2 ? p.size * 0.45 : p.size;
        ctx.lineTo(Math.cos((k * Math.PI) / 5) * r, Math.sin((k * Math.PI) / 5) * r);
      }
      ctx.closePath();
      ctx.fillStyle = p.color;
      ctx.strokeStyle = "#c98a0a";
      ctx.lineWidth = 1.2;
      ctx.fill();
      ctx.stroke();
    } else if (p.type === "ring") {
      ctx.globalAlpha = 1 - t;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * E.out(t), 0, Math.PI * 2);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 6 * (1 - t) + 1;
      ctx.stroke();
    } else if (p.type === "splat") {
      const s = p.size * 0.6 * E.back(clamp(t * 6));
      ctx.beginPath();
      p.shape.forEach((r, k) => {
        const a = (k / p.shape.length) * Math.PI * 2;
        const next = ((k + 0.5) / p.shape.length) * Math.PI * 2;
        const q = p.shape[(k + 1) % p.shape.length];
        if (!k) ctx.moveTo(Math.cos(a) * r * s, Math.sin(a) * r * s);
        ctx.quadraticCurveTo(Math.cos(next) * ((r + q) / 2) * s * 1.15, Math.sin(next) * ((r + q) / 2) * s * 1.15, Math.cos(((k + 1) / p.shape.length) * Math.PI * 2) * q * s, Math.sin(((k + 1) / p.shape.length) * Math.PI * 2) * q * s);
      });
      ctx.fillStyle = "rgba(255,255,255,.95)";
      ctx.strokeStyle = "#8cc3f0";
      ctx.lineWidth = 2;
      ctx.globalAlpha = clamp((1 - t) * 1.8);
      ctx.fill();
      ctx.stroke();
    } else if (p.type === "smoke" || p.type === "glow") {
      const s = p.type === "smoke" ? p.size * (0.6 + t) : p.size * (0.5 + E.out(t) * 0.5);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, s);
      g.addColorStop(0, `rgba(${p.color},${p.type === "smoke" ? 0.55 : 0.9})`);
      g.addColorStop(1, `rgba(${p.color},0)`);
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = g;
      ctx.fillRect(-s, -s, s * 2, s * 2);
    } else if (p.type === "drop") {
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.quadraticCurveTo(p.size * 0.8, p.size * 0.3, 0, p.size * 0.6);
      ctx.quadraticCurveTo(-p.size * 0.8, p.size * 0.3, 0, -p.size);
      ctx.fillStyle = "#7cc0f2";
      ctx.fill();
    }
    ctx.restore();
  }

  let last = performance.now();
  function frame(now) {
    if (dead) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    for (const a of actors) {
      const t = (now - a.start) / a.dur;
      if (t < 0) continue;
      apply(a.el, a.pose(Math.min(1, t)));
      if (a.trail && t < 1 && now - a.lastTrail > a.every) {
        a.lastTrail = now;
        const p = a.pose(Math.min(1, t));
        a.trail(p.x, p.y, p);
      }
      if (t >= 1) actors.delete(a);
    }
    for (const e of emitters) if (e(now, dt) === false) emitters.delete(e);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    particles = particles.filter((p) => {
      p.age += dt;
      if (p.age >= p.life) return false;
      const k = Math.pow(p.drag, dt * 60);
      p.vx *= k;
      p.vy = p.vy * k + p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.spin * dt;
      drawParticle(p);
      return true;
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ---------- sprites ----------

  function node(className, html = "") {
    const el = document.createElement("div");
    el.className = className;
    el.innerHTML = html;
    layer.appendChild(el);
    return el;
  }

  // a sprite whose centre sits on its (x, y)
  function sprite(name, width) {
    const el = node("wd-sprite", SPRITES[name]);
    const box = el.firstElementChild.viewBox.baseVal;
    const height = (width * box.height) / box.width;
    el.style.width = `${width}px`;
    el.style.height = `${height}px`;
    el.style.margin = `${-height / 2}px 0 0 ${-width / 2}px`;
    el.wdW = width;
    el.wdH = height;
    return el;
  }

  function apply(el, p) {
    el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.r || 0}deg) scale(${p.sx ?? p.s ?? 1}, ${p.sy ?? p.s ?? 1})`;
    el.style.opacity = p.o ?? 1;
  }

  function stopActing(el) {
    for (const a of actors) if (a.el === el) actors.delete(a);
  }

  // move `el` along pose(t), t = 0..1
  function act(el, ms, pose, { trail, every = 28 } = {}) {
    stopActing(el);
    apply(el, pose(0));
    actors.add({ el, pose, start: performance.now(), dur: Math.max(1, ms * speed), trail, every, lastTrail: 0 });
    return el;
  }

  function kill(el) {
    stopActing(el);
    el.remove();
  }

  const fadeOut = (el, x, y, ms = 320, extra = {}) => {
    act(el, ms, (t) => ({ x, y: y - D * 0.5 * E.out(t), s: 1 + t * 0.2, o: 1 - t, ...extra }));
    later(() => kill(el), ms + 40);
  };

  // a thin bar from one point to another (strings, wires, light beams)
  function bar(className, x0, y0, x1, y1) {
    const el = node(className);
    setBar(el, x0, y0, x1, y1);
    return el;
  }
  function setBar(el, x0, y0, x1, y1) {
    el.style.width = `${Math.hypot(x1 - x0, y1 - y0)}px`;
    el.style.transform = `translate(${x0}px, ${y0}px) rotate(${Math.atan2(y1 - y0, x1 - x0)}rad)`;
  }

  // ---------- tables ----------

  const skins = [].concat(def.skin);

  function cover(it, k) {
    const skin = SKINS[skins[k % skins.length]];
    const svgEl = it.desk.querySelector(".desk-shape");
    it.skin = skin;
    it.desk.classList.remove("empty");
    it.desk.classList.add("filled", "wd-covered");
    it.groupFill = it.desk.style.getPropertyValue("--seat-fill");
    const edge = skin.html.match(/stroke="(#[0-9a-fA-F]+)" stroke-width="4"/);
    it.desk.style.setProperty("--seat-fill", edge ? edge[1] : skin.bits[0]);
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "wd-skin");
    g.innerHTML = skin.html;
    svgEl.appendChild(g);
    it.skinEl = g;
    it.label.classList.remove("drop-in", "drop-in-final");
    it.label.textContent = "";
    it.inner.animate(
      [{ transform: "scale(0) rotate(-40deg)" }, { transform: "scale(1.22) rotate(6deg)", offset: 0.7 }, { transform: "scale(1) rotate(0)" }],
      { duration: 420 * speed, delay: k * 28 * speed, easing: "ease-out", fill: "backwards" }
    );
  }

  const LABELS = {
    pop: [[{ transform: "scale(0)" }, { transform: "scale(1.9)", offset: 0.55 }, { transform: "scale(1)" }], 520],
    jelly: [[{ transform: "scale(.2,.2)" }, { transform: "scale(1.6,.6)" }, { transform: "scale(.7,1.4)" }, { transform: "scale(1.15,.88)" }, { transform: "scale(1)" }], 700],
    spin: [[{ transform: "rotate(-720deg) scale(0)" }, { transform: "rotate(20deg) scale(1.4)", offset: 0.75 }, { transform: "rotate(0) scale(1)" }], 700],
    flip: [[{ transform: "perspective(200px) rotateX(90deg) scale(1.6)" }, { transform: "perspective(200px) rotateX(-35deg) scale(1.2)", offset: 0.6 }, { transform: "perspective(200px) rotateX(0) scale(1)" }], 600],
    drop: [[{ transform: "translateY(-300%) scale(1.5)", opacity: 0 }, { transform: "translateY(18%) scale(1)", opacity: 1, offset: 0.6 }, { transform: "translateY(-10%)" }, { transform: "translateY(0)" }], 600],
    zoom: [[{ transform: "scale(5)", opacity: 0 }, { transform: "scale(.8)", opacity: 1, offset: 0.7 }, { transform: "scale(1)" }], 560],
    none: [[{ opacity: 1 }, { opacity: 1 }], 1],
  };

  // style: how the name appears; burst: false = no shattering of the cover
  function reveal(it, { style = "pop", burst = true, extra } = {}) {
    if (it.open) return;
    it.open = true;
    it.desk.classList.remove("wd-covered", "wd-shake");
    it.skinEl?.remove();
    if (it.groupFill) it.desk.style.setProperty("--seat-fill", it.groupFill);
    else it.desk.style.removeProperty("--seat-fill");
    if (it.colorFn) it.colorFn(it.text);
    if (!it.filled) {
      it.desk.classList.remove("filled");
      it.desk.classList.add("empty");
    }
    if (style === "type") {
      it.label.textContent = "";
      [...it.text].forEach((_, k) =>
        later(() => {
          it.label.textContent = it.text.slice(0, k + 1);
          fx.dot(it.x - D * 0.3 + (D * 0.6 * k) / it.text.length, it.y, "spark", { size: 9 * K, life: 0.4, color: "#ffd23f" });
        }, k * 65)
      );
      later(() => (it.label.textContent = it.text), it.text.length * 65 + 20);
    } else {
      it.label.textContent = it.text;
      const [frames, ms] = LABELS[style] || LABELS.pop;
      it.label.animate(frames, { duration: ms * speed, easing: "cubic-bezier(.34,1.3,.64,1)" });
    }
    if (finished) return;
    if (burst) {
      fx.chunks(it.x, it.y, it.skin.bits);
      fx.flakes(it.x, it.y, 6, 0.8);
      fx.ring(it.x, it.y, it.skin.bits[it.skin.bits.length - 1]);
    }
    extra?.(it);
    it.inner.animate(
      [{ transform: "scale(1.45)", filter: "brightness(1.7) drop-shadow(0 0 16px #bfe0ff)" }, { transform: "scale(.88)", offset: 0.45 }, { transform: "scale(1.08)", offset: 0.72 }, { transform: "scale(1)", filter: "brightness(1) drop-shadow(0 0 0 transparent)" }],
      { duration: 560 * speed, easing: "ease-out" }
    );
    if (--left === 0) later(finale, 750);
  }

  // every table is open: a little celebration, then clean up
  function finale() {
    const sorted = [...items].sort((a, b) => a.x - b.x || a.y - b.y);
    sorted.forEach((it, k) =>
      later(() => {
        it.inner.animate([{ transform: "scale(1)" }, { transform: "scale(1.2) rotate(4deg)" }, { transform: "scale(1)" }], { duration: 330 * speed, easing: "ease-in-out" });
        fx.sparks(it.x, it.y - D * 0.4, 5, undefined, 0.6);
      }, (k * 420) / Math.max(1, sorted.length))
    );
    for (const side of [-1, 1]) {
      const x = side < 0 ? room.left - D * 0.4 : room.right + D * 0.4;
      for (let k = 0; k < 26; k++) {
        part({ type: k % 3 ? "confetti" : "flake", x, y: room.bottom + D * 0.3, vx: -side * rand(40, 340) * K, vy: -rand(260, 640) * K, g: 560, drag: 0.975, life: rand(1, 1.7), size: rand(8, 15) * K, color: pick(CONFETTI), spin: rand(-11, 11) });
      }
    }
    later(finish, 1100);
  }

  function finish() {
    if (finished) return;
    finished = true;
    items.forEach((it) => reveal(it, { style: "none", burst: false }));
    timers.forEach(clearTimeout);
    timers.clear();
    items.forEach((it) => it.desk.classList.remove("wd-shake"));
    layer.classList.add("out");
    setTimeout(() => {
      dead = true;
      layer.remove();
    }, 500);
    if (onDone) onDone();
  }

  // ---------- ordering ----------

  function ordered(kind = "random") {
    const list = [...items];
    const dist = (it) => Math.hypot(it.x - room.cx, it.y - room.cy);
    if (kind === "lr") return list.sort((a, b) => a.x - b.x || a.y - b.y);
    if (kind === "rl") return list.sort((a, b) => b.x - a.x || a.y - b.y);
    if (kind === "out") return list.sort((a, b) => dist(a) - dist(b));
    if (kind === "tables") return list;
    return list.sort(() => Math.random() - 0.5);
  }

  // run one(it, k) table after table, all of them started within `span` ms
  function each(kind, span, one, start = 650) {
    const list = ordered(kind);
    const gap = Math.min(300, span / Math.max(1, list.length));
    list.forEach((it, k) => later(() => one(it, k), start + k * gap));
  }

  const S = Math.max(48, D * 1.35); // size of a thrown thing
  const side = (x) => (x < room.cx ? -1 : 1);
  const offX = (dir) => (dir < 0 ? -S : W + S);

  // ---------- choreographies ----------

  const RUN = {
    battle() {
      const throwers = [
        { el: sprite("snowman", S * 1.7), x: Math.max(S, room.left - S * 0.9), y: room.bottom - S * 0.3 },
        { el: sprite("penguin", S * 1.5), x: Math.min(W - S, room.right + S * 0.9), y: room.bottom - S * 0.3 },
      ];
      throwers.forEach((th, n) => act(th.el, 500, (t) => ({ x: th.x, y: th.y + (1 - E.back(t)) * 200, s: 1 })));
      each("random", 3200, (it, k) => {
        const th = throwers[it.x < room.cx ? 1 : 0];
        act(th.el, 260, (t) => ({ x: th.x, y: th.y - Math.sin(t * Math.PI) * D * 0.3, r: Math.sin(t * Math.PI * 2) * 16 }));
        const ball = sprite("snowball", S * 0.7);
        const x0 = th.x;
        const y0 = th.y - S * 0.6;
        act(ball, 620, (t) => ({ x: bez(x0, (x0 + it.x) / 2, it.x, t), y: bez(y0, Math.min(y0, it.y) - D * 2.6, it.y, t), r: t * 900, s: 1 + Math.sin(t * Math.PI) * 0.5 }), { trail: TRAILS.snow, every: 40 });
        later(() => {
          kill(ball);
          fx.splat(it.x, it.y, D * 1.15);
          reveal(it, { style: "jelly" });
        }, 620);
      });
    },

    giftRain() {
      const kinds = ["giftRed", "giftGreen", "giftBlue", "giftPurple"];
      each("random", 3000, (it, k) => {
        const g = sprite(kinds[k % 4], S);
        const spin = rand(-200, 200);
        act(g, 950, (t) => {
          const fall = E.in(seg(t, 0, 0.55));
          const squash = Math.sin(seg(t, 0.55, 0.72) * Math.PI);
          const hop = Math.sin(seg(t, 0.72, 0.95) * Math.PI);
          return { x: it.x, y: lerp(-S, it.y, fall) - hop * D * 0.7, r: (1 - fall) * spin, sx: 1 + squash * 0.55, sy: 1 - squash * 0.4 + (fall < 1 ? 0.15 : 0) };
        });
        later(() => fx.ring(it.x, it.y + D * 0.3, "#ffd23f", D), 520);
        later(() => {
          kill(g);
          const bow = sprite("bow", S * 0.8);
          const dx = rand(-1, 1) * D * 2;
          act(bow, 800, (t) => ({ x: it.x + dx * t, y: bez(it.y, it.y - D * 2.6, it.y + D, t), r: t * 700, o: 1 - seg(t, 0.7, 1) }));
          later(() => kill(bow), 820);
          fx.confetti(it.x, it.y, 18);
          reveal(it, { style: "pop" });
        }, 1000);
      });
    },

    pendulum() {
      each("lr", 2800, (it, k) => {
        const name = def.sprites[k % def.sprites.length];
        const b = sprite(name, S);
        const ax = it.x + rand(-D, D);
        const ay = -20;
        const len = Math.hypot(it.x - ax, it.y - ay);
        const rest = Math.atan2(it.x - ax, it.y - ay);
        const string = bar("wd-string", ax, ay, ax, ay);
        const pose = (t) => {
          const l = len * E.back(seg(t, 0, 0.6));
          const a = rest + Math.sin(t * Math.PI * 4.5) * 0.55 * (1 - t);
          const x = ax + Math.sin(a) * l;
          const y = ay + Math.cos(a) * l;
          setBar(string, ax, ay, x, y - S * 0.4);
          return { x, y, r: -((a - rest) * 57) };
        };
        act(b, 1300, pose, { trail: TRAILS.stars, every: 90 });
        later(() => {
          kill(b);
          string.remove();
          const color = { baubleRed: "#e0455f", baubleBlue: "#3f86d8", baubleGold: "#f2b31f", baubleGreen: "#2fa86c" }[name];
          fx.chunks(it.x, it.y, [color, "#ffffff", color], 14);
          fx.sparks(it.x, it.y, 14);
          reveal(it, { style: "spin" });
        }, 1350);
      });
    },

    boomerang() {
      each("random", 2900, (it, k) => {
        const dir = k % 2 ? 1 : -1;
        const c = sprite("candycane", S * 1.1);
        const x0 = offX(dir);
        act(c, 900, (t) => ({ x: lerp(x0, it.x, E.out(t)), y: it.y - Math.sin(t * Math.PI) * D * 2.4 + Math.sin(t * Math.PI * 2) * D * 0.4, r: -dir * t * 1800, s: 1.3 - t * 0.3 }), { trail: TRAILS.candy, every: 30 });
        later(() => {
          fx.confetti(it.x, it.y, 14, 0.8, ["#e0524a", "#ffffff", "#ff8a80"]);
          reveal(it, { style: "spin" });
          act(c, 600, (t) => ({ x: lerp(it.x, offX(-dir), E.in(t)), y: it.y - E.out(t) * D * 2, r: -dir * t * 1400 }));
          later(() => kill(c), 620);
        }, 900);
      });
    },

    bells() {
      each("tables", 2600, (it) => {
        const b = sprite("bell", S * 1.15);
        const hang = it.y - D * 0.25;
        act(b, 1350, (t) => {
          const down = E.back(seg(t, 0, 0.35));
          const ring = seg(t, 0.35, 1);
          return { x: it.x, y: lerp(-S, hang, down), r: Math.sin(ring * Math.PI * 7) * 34 * (ring > 0 ? 1 - ring * 0.4 : 0) };
        });
        for (const ms of [520, 800, 1080]) {
          later(() => {
            fx.ring(it.x, hang, "#f2b31f", D * 1.2, 0.55);
            fx.dot(it.x + rand(-D, D), hang - rand(0, D), "star", { size: 7 * K, life: 0.6, color: "#ffd23f", vy: -40 });
          }, ms);
        }
        later(() => {
          fx.stars(it.x, it.y, 10);
          reveal(it, { style: "jelly" });
          act(b, 450, (t) => ({ x: it.x, y: lerp(hang, -S * 2, E.in(t)), r: t * 50 }));
          later(() => kill(b), 470);
        }, 1380);
      });
    },

    march() {
      each("rl", 2400, (it, k) => {
        const g = sprite("gingerbread", S);
        const hops = 4 + (k % 2);
        act(g, 1400, (t) => {
          const phase = Math.abs(Math.sin(t * Math.PI * hops));
          const land = 1 - clamp(phase * 4);
          return { x: lerp(-S, it.x, t), y: it.y - phase * D * 0.85, r: Math.sin(t * Math.PI * hops) * 18, sx: 1 + land * 0.2, sy: 1 - land * 0.2 };
        }, { trail: TRAILS.snow, every: 150 });
        later(() => act(g, 420, (t) => ({ x: it.x, y: it.y - Math.sin(t * Math.PI) * D * 1.5, r: t * 360, s: 1 + Math.sin(t * Math.PI) * 0.4 })), 1420);
        later(() => {
          fx.chunks(it.x, it.y, ["#c98a4f", "#ffffff"], 9);
          fx.confetti(it.x, it.y, 8);
          reveal(it, { style: "drop" });
          act(g, 600, (t) => ({ x: it.x + D * 0.2, y: it.y - D * 0.85 - Math.abs(Math.sin(t * 9)) * D * 0.25, r: Math.sin(t * 18) * 14, s: 0.72, o: 1 - seg(t, 0.7, 1) }));
          later(() => kill(g), 620);
        }, 1860);
      });
    },

    stockings() {
      each("random", 2800, (it) => {
        const s = sprite("stocking", S * 1.1);
        const amp = D * rand(0.8, 1.6);
        act(s, 1300, (t) => ({ x: it.x + Math.sin(t * Math.PI * 3) * amp * (1 - t), y: lerp(-S, it.y - D * 0.2, E.io(t)), r: Math.cos(t * Math.PI * 3) * 40 * (1 - t) }), { trail: TRAILS.stars, every: 90 });
        later(() => act(s, 420, (t) => ({ x: it.x, y: it.y - D * 0.2 - Math.sin(t * Math.PI) * D * 0.5, r: E.back(t) * 180 })), 1320);
        later(() => {
          fx.confetti(it.x, it.y, 14, 0.7);
          fx.stars(it.x, it.y, 6);
          reveal(it, { style: "drop" });
          fadeOut(s, it.x, it.y - D * 0.3, 380, { r: 180 });
        }, 1760);
      });
    },

    hats() {
      each("tables", 2600, (it) => {
        const h = sprite("santahat", S * 1.3);
        const sit = it.y - D * 0.12;
        act(h, 750, (t) => {
          const fall = E.in(seg(t, 0, 0.6));
          const squash = Math.sin(seg(t, 0.6, 1) * Math.PI * 2) * (1 - seg(t, 0.6, 1));
          return { x: it.x, y: lerp(-S, sit, fall), r: (1 - fall) * -50, sx: 1 + squash * 0.4, sy: 1 - squash * 0.35 };
        });
        later(() => {
          fx.flakes(it.x, it.y, 5, 0.6);
          act(h, 650, (t) => ({ x: it.x + Math.sin(t * 40) * D * 0.08 * t, y: sit, r: Math.sin(t * 34) * 12 * t, s: 1 + t * 0.12 }));
        }, 780);
        later(() => {
          fx.stars(it.x, it.y, 8);
          reveal(it, { style: "zoom" });
          act(h, 650, (t) => ({ x: it.x + E.out(t) * D * 1.2 * side(it.x), y: sit - E.out(t) * D * 2.6, r: t * 420 * side(it.x), o: 1 - seg(t, 0.6, 1) }));
          later(() => kill(h), 670);
        }, 1470);
      });
    },

    cocoa() {
      each("lr", 2800, (it, k) => {
        const dir = k % 2 ? 1 : -1;
        const m = sprite("mug", S);
        const x0 = offX(dir);
        act(m, 1050, (t) => {
          const go = E.out3(seg(t, 0, 0.75));
          const wob = Math.sin(seg(t, 0.75, 1) * Math.PI * 3) * (1 - seg(t, 0.75, 1));
          return { x: lerp(x0, it.x, go), y: it.y, r: dir * (1 - go) * 16 - dir * wob * 22 };
        }, { trail: (x, y) => fx.smoke(x, y - S * 0.4, D * 0.22), every: 70 });
        later(() => {
          fx.confetti(it.x, it.y, 8, 0.6, ["#8a5128", "#c98a4f", "#ffffff"]);
          for (let n = 0; n < 6; n++) fx.smoke(it.x + rand(-D / 3, D / 3), it.y - D * 0.3);
          reveal(it, { style: "jelly" });
          fadeOut(m, it.x, it.y, 420);
        }, 1150);
      });
    },

    meteor() {
      each("random", 3000, (it) => {
        const s = sprite("star", S * 0.8);
        const x0 = it.x + rand(D * 3, D * 6);
        const y0 = -S;
        act(s, 700, (t) => ({ x: lerp(x0, it.x, E.in(t)), y: lerp(y0, it.y, E.in(t)), r: t * 720, s: 1.6 - t * 0.6 }), { trail: TRAILS.stars, every: 14 });
        later(() => {
          kill(s);
          fx.glow(it.x, it.y, "255,200,40", D * 1.8, 0.6);
          fx.sparks(it.x, it.y, 18);
          fx.stars(it.x, it.y, 6);
          fx.ring(it.x, it.y, "#ffb01f", D * 1.5);
          reveal(it, { style: "zoom" });
        }, 700);
      });
    },

    snowmen() {
      each("tables", 2500, (it) => {
        const s = sprite("snowman", S * 1.25);
        s.style.transformOrigin = "50% 100%";
        const base = it.y - D * 0.15;
        fx.flakes(it.x, it.y + D * 0.3, 8, 0.6);
        act(s, 500, (t) => ({ x: it.x, y: base + (1 - E.back(t)) * D * 0.6, sx: E.out(t), sy: E.back(t) }));
        later(() => act(s, 600, (t) => ({ x: it.x, y: base - Math.abs(Math.sin(t * Math.PI * 3)) * D * 0.35, r: Math.sin(t * Math.PI * 4) * 14 })), 520);
        later(() => act(s, 500, (t) => ({ x: it.x, y: base, sx: 1 + E.in(t) * 0.9, sy: 1 - E.in(t) * 0.85, o: 1 - seg(t, 0.7, 1) })), 1150);
        later(() => {
          kill(s);
          fx.splat(it.x, it.y + D * 0.15, D);
          reveal(it, { style: "jelly" });
        }, 1620);
      });
    },

    penguins() {
      each("tables", 2600, (it, k) => {
        const dir = k % 2 ? 1 : -1;
        const p = sprite("penguin", S * 1.1);
        const x0 = offX(dir);
        act(p, 950, (t) => ({ x: lerp(x0, it.x, E.out(t)), y: it.y + Math.sin(t * 20) * 3, r: -dir * 82 }), { trail: TRAILS.snow, every: 40 });
        later(() => act(p, 480, (t) => ({ x: it.x, y: it.y - Math.sin(t * Math.PI) * D * 1.3, r: -dir * 82 * (1 - E.back(clamp(t * 1.6))) })), 960);
        later(() => {
          fx.splat(it.x, it.y, D * 0.8);
          reveal(it, { style: "flip" });
          act(p, 250, (t) => ({ x: it.x, y: it.y - D * 0.45, r: Math.sin(t * Math.PI * 3) * 14, s: 0.8 }));
        }, 1450);
        later(() => {
          act(p, 700, (t) => ({ x: lerp(it.x, offX(-dir), E.in(t)), y: it.y - D * 0.45 * (1 - clamp(t * 3)), r: -dir * 82 * clamp(t * 3), s: 0.8 }), { trail: TRAILS.snow, every: 50 });
          later(() => kill(p), 720);
        }, 1800);
      });
    },

    clap() {
      each("random", 2800, (it) => {
        const a = sprite("mitten", S);
        const b = sprite("mitten", S);
        const reach = D * 2.2;
        const pose = (dir) => (t) => {
          const wind = Math.sin(seg(t, 0, 0.55) * Math.PI) * D * 0.7;
          const hit = E.in3(seg(t, 0.55, 0.8));
          const back = E.out(seg(t, 0.82, 1));
          const gap = lerp(reach * E.out(seg(t, 0, 0.3)) + wind * 0.4, S * 0.18, hit) + back * D;
          return { x: it.x + dir * gap, y: it.y, r: dir * -20 * (1 - hit), sx: -dir * (1 - 0.3 * Math.sin(seg(t, 0.8, 0.9) * Math.PI)), sy: 1 + 0.25 * Math.sin(seg(t, 0.8, 0.9) * Math.PI), o: seg(t, 0, 0.1) * (1 - seg(t, 0.9, 1)) };
        };
        act(a, 1100, pose(-1));
        act(b, 1100, pose(1));
        later(() => {
          fx.splat(it.x, it.y, D * 0.7);
          fx.flakes(it.x, it.y, 16, 1.2);
          fx.ring(it.x, it.y, "#6fb0e8", D * 1.7);
          reveal(it, { style: "jelly" });
        }, 900);
        later(() => {
          kill(a);
          kill(b);
        }, 1120);
      });
    },

    lanterns() {
      each("random", 2700, (it) => {
        const l = sprite("lantern", S);
        const sway = rand(D * 0.5, D * 1.1);
        act(l, 1500, (t) => ({ x: it.x + Math.sin(t * Math.PI * 3) * sway * (1 - t), y: lerp(H + S, it.y, E.out(t)), r: Math.sin(t * Math.PI * 4) * 10 * (1 - t) }), {
          trail: (x, y) => fx.dot(x + rand(-8, 8), y + S * 0.3, "spark", { size: rand(5, 9) * K, life: 0.6, color: "#ffb01f", vy: 30 }),
          every: 70,
        });
        later(() => fx.glow(it.x, it.y, "255,190,60", D * 2.2, 0.8), 1500);
        later(() => {
          fx.sparks(it.x, it.y, 14, ["#ffb01f", "#ffd86b", "#ff7a00"]);
          reveal(it, { style: "zoom" });
          act(l, 900, (t) => ({ x: it.x + Math.sin(t * 6) * D * 0.3, y: it.y - E.in(t) * (it.y + S * 2), s: 1 - t * 0.4, o: 1 - seg(t, 0.6, 1) }));
          later(() => kill(l), 920);
        }, 1650);
      });
    },

    owls() {
      each("random", 2700, (it, k) => {
        const dir = k % 2 ? 1 : -1;
        const o = sprite("owl", S * 1.15);
        o.classList.add("wd-flying");
        const x0 = offX(dir);
        const y0 = rand(0, it.y - D * 2);
        const perch = it.y - D * 0.35;
        act(o, 1100, (t) => ({ x: lerp(x0, it.x, E.out(t)), y: bez(y0, it.y + D * 1.4, perch, t) + Math.sin(t * 26) * 4 * (1 - t), r: dir * (1 - t) * 18 }), { trail: TRAILS.flakes, every: 110 });
        later(() => {
          o.classList.remove("wd-flying");
          act(o, 600, (t) => ({ x: it.x, y: perch - Math.abs(Math.sin(t * Math.PI * 2)) * D * 0.18, r: Math.sin(seg(t, 0.3, 1) * Math.PI * 4) * 25, sx: 1, sy: 1 }));
        }, 1120);
        later(() => {
          o.classList.add("wd-flying");
          fx.flakes(it.x, it.y, 8, 0.7);
          reveal(it, { style: "flip" });
          act(o, 800, (t) => ({ x: lerp(it.x, offX(-dir), E.in(t)), y: perch - E.out(t) * D * 3, r: -dir * t * 16 }), { trail: TRAILS.flakes, every: 90 });
          later(() => kill(o), 820);
        }, 1750);
      });
    },

    icicles() {
      const list = ordered("random");
      // first they all grow out of the ceiling, trembling...
      const spikes = list.map((it, k) => {
        const s = sprite("icicle", S);
        s.style.transformOrigin = "50% 0%";
        const top = Math.max(S / 2, room.top - D * 1.3 + rand(-D * 0.2, D * 0.2));
        act(s, 700, (t) => ({ x: it.x, y: top, sx: E.out(t), sy: E.back(t) }));
        return { s, it, top };
      });
      // ...then drop one by one
      spikes.forEach(({ s, it, top }, k) => {
        const gap = Math.min(230, 2800 / list.length);
        later(() => act(s, 320, (t) => ({ x: it.x + Math.sin(t * 40) * 4, y: top, r: Math.sin(t * 34) * 7 })), 800 + k * gap);
        later(() => act(s, 300, (t) => ({ x: it.x, y: lerp(top, it.y - D * 0.2, E.in(t)), sx: 0.85, sy: 1.35 })), 1130 + k * gap);
        later(() => {
          kill(s);
          for (let n = 0; n < 12; n++) part({ type: "shard", x: it.x + rand(-D / 3, D / 3), y: it.y, vx: rand(-220, 220) * K, vy: rand(-320, -60) * K, g: 800, life: rand(0.6, 1), size: rand(7, 15) * K, color: pick(["#eaf8ff", "#9fd2f7", "#cdeaff"]), spin: rand(-10, 10) });
          reveal(it, { style: "drop" });
        }, 1440 + k * gap);
      });
    },

    twister() {
      each("out", 2700, (it) => {
        const t0 = performance.now();
        const dur = 1000 * speed;
        emitters.add((now) => {
          const t = (now - t0) / dur;
          if (t >= 1) return false;
          for (let n = 0; n < 2; n++) {
            const a = now * 0.014 + n * Math.PI + rand(0, 0.6);
            const r = D * (1.3 - t * 0.9);
            const h = rand(-0.6, 0.6);
            part({ x: it.x + Math.cos(a) * r * (1 + h), y: it.y + Math.sin(a) * r * 0.45 + h * D, vx: -Math.sin(a) * 90 * K, vy: -50 * K, life: 0.45, size: rand(8, 16) * K });
          }
          return true;
        });
        const f = sprite("flake", S);
        act(f, 1000, (t) => ({ x: it.x, y: it.y - D * 1.2 * (1 - E.in(t)), r: E.in(t) * 1400, s: 0.4 + Math.sin(t * Math.PI) }));
        later(() => {
          kill(f);
          fx.flakes(it.x, it.y, 18, 1.3);
          fx.ring(it.x, it.y, "#6fb0e8", D * 1.6);
          reveal(it, { style: "spin" });
        }, 1000);
      });
    },

    globes() {
      each("random", 2900, (it) => {
        const g = sprite("globe", S * 1.25);
        act(g, 1000, (t) => ({ x: bez(W / 2, lerp(W / 2, it.x, 0.3), it.x, E.in(t)), y: bez(H / 2, it.y - D * 3, it.y - D * 0.15, E.in(t)), s: lerp(4, 1, E.out(t)), r: (1 - t) * -200, o: seg(t, 0, 0.25) }));
        later(() => {
          act(g, 600, (t) => ({ x: it.x + Math.sin(t * 46) * D * 0.14, y: it.y - D * 0.15, r: Math.sin(t * 46) * 12, s: 1 + t * 0.2 }), {
            trail: (x, y) => part({ x: x + rand(-S / 3, S / 3), y: y + rand(-S / 3, S / 5), vy: 40, life: 0.5, size: rand(6, 11) * K }),
            every: 25,
          });
        }, 1020);
        later(() => {
          kill(g);
          fx.chunks(it.x, it.y, ["#cdeaff", "#ffffff", "#9fd2f7"], 16);
          fx.flakes(it.x, it.y, 14);
          reveal(it, { style: "zoom" });
        }, 1650);
      });
    },

    chutes() {
      each("random", 2700, (it) => {
        const p = sprite("parachute", S * 1.3);
        const amp = D * rand(0.8, 1.4);
        const land = it.y - p.wdH * 0.3;
        act(p, 1600, (t) => ({ x: it.x + Math.sin(t * Math.PI * 3.2) * amp * (1 - t), y: lerp(-S * 1.5, land, t), r: Math.cos(t * Math.PI * 3.2) * 22 * (1 - t) }));
        later(() => {
          act(p, 260, (t) => ({ x: it.x, y: land + Math.sin(t * Math.PI) * D * 0.2, sx: 1 + Math.sin(t * Math.PI) * 0.35, sy: 1 - Math.sin(t * Math.PI) * 0.3 }));
          fx.ring(it.x, it.y + D * 0.3, "#4f9be6", D);
        }, 1620);
        later(() => {
          fx.confetti(it.x, it.y, 20);
          reveal(it, { style: "pop" });
          fadeOut(p, it.x, land, 500, { sx: 1.2, sy: 1.2 });
        }, 1900);
      });
    },

    fireworks() {
      const palettes = [["#ff5c5c", "#ffd23f"], ["#3fbf7f", "#b6f5cf"], ["#3f8fdc", "#8fd0ff"], ["#9a6bff", "#ff8fbc"], ["#ff8a1f", "#ffd23f"]];
      each("random", 3000, (it, k) => {
        const r = sprite("rocket", S * 0.85);
        const x0 = it.x + rand(-D * 1.5, D * 1.5);
        const top = it.y - D * 1.4;
        act(r, 800, (t) => ({ x: lerp(x0, it.x, t), y: lerp(H + S, top, E.out(t)), r: (it.x - x0) * 0.06 * (1 - t) }), {
          trail: (x, y) => part({ type: "spark", x: x + rand(-4, 4), y: y + S * 0.45, vy: rand(60, 140), life: 0.45, size: rand(6, 11) * K, color: pick(["#ffb01f", "#ff7a00", "#ffd23f"]) }),
          every: 18,
        });
        later(() => {
          kill(r);
          const colors = palettes[k % palettes.length];
          for (let n = 0; n < 34; n++) {
            const a = (n / 34) * Math.PI * 2;
            const v = (n % 2 ? 250 : 165) * K;
            part({ type: "spark", x: it.x, y: top, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 150, drag: 0.93, life: rand(0.8, 1.2), size: rand(8, 13) * K, color: colors[n % 2] });
          }
          fx.ring(it.x, top, colors[0], D * 1.8, 0.6);
        }, 800);
        later(() => {
          fx.stars(it.x, it.y, 6);
          reveal(it, { style: "zoom" });
        }, 1150);
      });
    },

    tangerines() {
      each("lr", 2700, (it, k) => {
        const o = sprite("orange", S * 0.85);
        const x0 = offX(-1);
        act(o, 1350, (t) => {
          const bounce = Math.abs(Math.cos(t * Math.PI * 3.5));
          const height = D * 3.2 * (1 - t) ** 1.3;
          const hit = 1 - clamp(bounce * 5);
          return { x: lerp(x0, it.x, t), y: it.y - bounce * height, r: t * 1080, sx: 1 + hit * 0.3 * (1 - t), sy: 1 - hit * 0.3 * (1 - t) };
        }, { trail: TRAILS.snow, every: 120 });
        later(() => act(o, 350, (t) => ({ x: it.x, y: it.y, r: 1080, sx: 1 + E.in(t) * 0.8, sy: 1 - E.in(t) * 0.45 })), 1360);
        later(() => {
          kill(o);
          for (let n = 0; n < 16; n++) part({ type: "drop", x: it.x, y: it.y, vx: rand(-260, 260) * K, vy: rand(-340, -40) * K, g: 800, life: rand(0.5, 0.9), size: rand(5, 9) * K, spin: 0, rot: 0 });
          fx.confetti(it.x, it.y, 12, 0.8, ["#f79a2a", "#ffc474", "#3fae6c"]);
          reveal(it, { style: "jelly" });
        }, 1720);
      });
    },

    robins() {
      each("random", 2500, (it, k) => {
        const dir = k % 2 ? 1 : -1;
        const r = sprite("robin", S);
        r.classList.add("wd-flying");
        const x0 = offX(dir);
        const y0 = rand(S, it.y);
        const perch = it.y - D * 0.55;
        const face = -dir; // robins are drawn looking right
        act(r, 850, (t) => ({ x: lerp(x0, it.x, E.out(t)), y: bez(y0, perch - D * 1.6, perch, t), sx: face, sy: 1 }), { trail: TRAILS.flakes, every: 130 });
        later(() => {
          r.classList.remove("wd-flying");
          act(r, 750, (t) => ({ x: it.x, y: perch + Math.abs(Math.sin(t * Math.PI * 3)) * D * 0.22, r: face * Math.abs(Math.sin(t * Math.PI * 3)) * 40, sx: face, sy: 1 }));
        }, 870);
        for (const ms of [990, 1240, 1490]) {
          later(() => {
            for (let n = 0; n < 5; n++) part({ type: "shard", x: it.x + face * D * 0.2, y: it.y - D * 0.1, vx: rand(-140, 140), vy: rand(-220, -40), g: 700, life: 0.6, size: rand(5, 9) * K, color: "#cdeaff", spin: rand(-9, 9) });
            it.inner.animate([{ transform: "scale(1)" }, { transform: "scale(.86) rotate(5deg)" }, { transform: "scale(1)" }], { duration: 160 });
          }, ms);
        }
        later(() => {
          r.classList.add("wd-flying");
          reveal(it, { style: "pop" });
          act(r, 700, (t) => ({ x: lerp(it.x, offX(-dir), E.in(t)), y: perch - E.out(t) * D * 2.6, sx: face, sy: 1 }));
          later(() => kill(r), 720);
        }, 1700);
      });
    },

    trees() {
      each("tables", 2500, (it) => {
        const t1 = sprite("tree", S * 1.2);
        t1.style.transformOrigin = "50% 100%";
        const base = it.y - D * 0.35;
        act(t1, 700, (t) => ({ x: it.x, y: base, sx: E.back(clamp(t * 1.4)), sy: E.back(t) }));
        later(() => {
          act(t1, 700, (t) => ({ x: it.x, y: base, r: Math.sin(t * Math.PI * 4) * 9 * (1 - t), s: 1 }), {
            trail: () => fx.dot(it.x + rand(-S / 3, S / 3), base + rand(-S / 2, S / 3), "spark", { size: rand(6, 11) * K, life: 0.45, color: pick(["#ffd23f", "#ff5c5c", "#5cb3ff"]) }),
            every: 60,
          });
        }, 720);
        later(() => act(t1, 380, (t) => ({ x: it.x, y: base - E.in(t) * D * 0.3, r: E.in(t) * 360, s: 1 - E.in(t) })), 1440);
        later(() => {
          kill(t1);
          fx.stars(it.x, it.y, 12);
          fx.glow(it.x, it.y, "255,210,60", D * 1.6, 0.6);
          reveal(it, { style: "spin" });
        }, 1830);
      });
    },

    zoomFlakes() {
      each("random", 2800, (it, k) => {
        const f = sprite(["flake", "flake2", "flake3"][k % 3], S * 1.1);
        act(f, 900, (t) => ({ x: lerp(W / 2 + rand(-1, 1), it.x, E.out(t)), y: lerp(H / 2, it.y, E.out(t)), s: lerp(9, 1, E.out3(t)), r: t * 420, o: 0.15 + 0.85 * t }));
        later(() => {
          kill(f);
          fx.flakes(it.x, it.y, 16, 1.2);
          fx.ring(it.x, it.y, "#6fb0e8", D * 1.6);
          reveal(it, { style: "zoom" });
        }, 920);
      });
    },

    chain() {
      const list = ordered("lr");
      const ball = sprite("snowball", S);
      const hop = Math.min(360, 4200 / list.length);
      let from = { x: offX(-1), y: room.cy - D * 2 };
      let at = 500;
      list.forEach((it, k) => {
        const start = from;
        const size = 0.75 + (k / list.length) * 0.9;
        later(() => {
          act(ball, hop, (t) => {
            const hit = seg(t, 0.82, 1);
            return { x: lerp(start.x, it.x, t), y: lerp(start.y, it.y, t) - Math.sin(t * Math.PI) * D * 1.7, r: t * 360, sx: size * (1 + hit * 0.35), sy: size * (1 - hit * 0.3) };
          }, { trail: TRAILS.snow, every: 30 });
        }, at);
        later(() => {
          fx.splat(it.x, it.y, D * 0.9);
          reveal(it, { style: "jelly" });
        }, at + hop);
        at += hop;
        from = { x: it.x, y: it.y };
      });
      later(() => act(ball, 600, (t) => ({ x: lerp(from.x, W + S * 2, t), y: from.y - Math.sin(t * Math.PI) * D * 2, r: t * 720, s: 1.7 + t }), { trail: TRAILS.snow, every: 25 }), at + 20);
    },

    carry() {
      const dir = def.rtl ? -1 : 1;
      const width = Math.min(D * def.w * 1.1, W * 0.55);
      const el = sprite(def.s, width);
      const h = el.wdH;
      if (def.gait) el.classList.add("wd-running");
      const total = def.dur || 4000;
      const x0 = dir > 0 ? -width / 2 - 10 : W + width / 2 + 10;
      const x1 = dir > 0 ? W + width / 2 + 10 : -width / 2 - 10;
      // cross the room itself in most of the time, whatever the window width
      const enter = room.cx - dir * (room.w / 2 + width * 0.7);
      const leave = room.cx + dir * (room.w / 2 + width * 0.7);
      const xAt = (t) => (t < 0.12 ? lerp(x0, enter, E.out(t / 0.12)) : t > 0.86 ? lerp(leave, x1, E.in((t - 0.86) / 0.14)) : lerp(enter, leave, (t - 0.12) / 0.74));
      const baseY =
        def.at === "top" ? Math.max(h / 2 + 4, room.top - h * 0.5) : def.at === "bottom" ? Math.min(H - h / 2 - 4, room.bottom + h * 0.45) : room.cy;
      const yAt = (t) => {
        const u = clamp((xAt(t) - enter) / (leave - enter));
        if (def.at === "slope") return lerp(room.top - D * 0.8, room.bottom, u) + Math.sin(u * 20) * D * (def.bob || 0.05);
        if (def.weave) return room.cy + Math.sin(u * Math.PI * 3) * Math.max(D, room.h * 0.34);
        if (def.hop) return baseY - Math.abs(Math.sin(u * Math.PI * def.hop)) * D * 1.6 + D * 0.5;
        return baseY + Math.sin(u * Math.PI * (def.gait || 6)) * D * (def.bob || 0.08);
      };
      const tilt = (t) => {
        if (def.at === "slope") return dir * 16;
        if (def.hop) return dir * Math.cos(clamp((xAt(t) - enter) / (leave - enter)) * Math.PI * def.hop) * -14;
        return Math.sin(t * Math.PI * 12) * (def.gait ? 4 : 2);
      };
      const rear = (p) => ({ x: p.x - dir * width * 0.42, y: p.y + (def.trail === "smoke" ? -h * 0.4 : h * 0.3) });
      act(el, total, (t) => ({ x: xAt(t), y: yAt(t), r: tilt(t), sx: dir, sy: 1 }), {
        trail: (x, y) => {
          const r = rear({ x, y });
          if (def.trail) {
            TRAILS[def.trail](r.x, r.y);
            TRAILS[def.trail](r.x, r.y);
          }
          if (def.steps) fx.dot(x + rand(-width / 4, width / 4), y + h / 2, "splat", { size: D * 0.3, life: 1.4, drag: 1, spin: 0, shape: Array(10).fill(0).map(() => rand(0.7, 1.1)) });
        },
        every: def.trail === "smoke" ? 70 : def.steps ? 190 : 26,
      });

      // when is the carrier above each table?
      items.forEach((it) => {
        let t = 0.12 + 0.74 * clamp((it.x - enter) / (leave - enter), 0.02, 0.98);
        const fire = total * t;
        later(() => {
          const sx = xAt(t);
          const sy = yAt(t);
          if (def.drop) {
            const thing = sprite(pick(def.drop), S * 0.85);
            const ms = 640;
            const arc = def.up ? Math.min(sy, it.y) - D * 2.2 : Math.min(sy, it.y) - D * 0.4;
            act(thing, ms, (u) => ({ x: lerp(sx, it.x, u), y: bez(sy, arc, it.y, u), r: (1 - u) * 260 * dir, s: 0.5 + u * 0.6 }), { trail: TRAILS.stars, every: 60 });
            later(() => {
              kill(thing);
              fx.confetti(it.x, it.y, 12, 0.8);
              reveal(it, { style: "jelly" });
            }, ms);
            return;
          }
          if (def.spray === "rain") {
            for (let n = 0; n < 16; n++) {
              later(() => part({ x: it.x + rand(-D / 2, D / 2), y: yAt(t) + h * 0.3, vy: Math.max(120, (it.y - sy) * 1.9), g: 40, drag: 1, life: 0.55, size: rand(10, 18) * K }), n * 28);
            }
            later(() => {
              fx.splat(it.x, it.y, D * 0.8);
              reveal(it, { style: "drop" });
            }, 560);
            return;
          }
          // a shot of snow / stars / ice from the carrier to the table
          const ms = 420;
          const t0 = performance.now();
          const bend = rand(-D * 1.6, D * 1.6);
          emitters.add((now) => {
            const u = (now - t0) / (ms * speed);
            if (u >= 1) return false;
            const x = bez(sx, (sx + it.x) / 2 + bend, it.x, u);
            const y = bez(sy, (sy + it.y) / 2 - D, it.y, u);
            TRAILS[def.spray](x, y);
            TRAILS[def.spray](x, y);
            return true;
          });
          later(() => {
            if (def.spray === "snow") fx.splat(it.x, it.y, D * 0.85);
            else if (def.spray === "stars") fx.stars(it.x, it.y, 7);
            reveal(it, { style: def.spray === "stars" ? "zoom" : def.spray === "ice" ? "spin" : "jelly" });
          }, ms);
        }, fire);
      });
    },

    aurora() {
      const colors = [["#5cf2b0", "#46c8ff"], ["#46c8ff", "#a97bff"], ["#a97bff", "#ff8fd0"]];
      const top = Math.max(10, room.top - D * 1.6);
      const ribbons = colors.map(([a, b], k) => {
        let path = `M0 ${60 + k * 14}`;
        for (let x = 0; x <= 600; x += 100) path += ` S${x + 50} ${k % 2 === (x / 100) % 2 ? 20 : 110} ${x + 100} ${60 + k * 14}`;
        const el = node("wd-ribbon", `<svg viewBox="0 0 700 160" preserveAspectRatio="none"><linearGradient id="wdAur${k}" x1="0" x2="1"><stop offset="0" stop-color="${a}" stop-opacity="0"/><stop offset=".5" stop-color="${a}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></linearGradient><path d="${path}" fill="none" stroke="url(#wdAur${k})" stroke-width="30" stroke-linecap="round" opacity=".75"/></svg>`);
        el.style.width = `${room.w + D * 4}px`;
        el.style.height = `${D * 2.4}px`;
        act(el, 4200 - k * 250, (t) => ({ x: lerp(-room.w - D * 5, W, t), y: top + k * D * 0.22 + Math.sin(t * 12 + k) * D * 0.25, o: Math.sin(t * Math.PI) ** 0.4 }));
        return el;
      });
      items.forEach((it, k) => {
        const t = 0.2 + 0.6 * clamp((it.x - room.left) / Math.max(1, room.w));
        later(() => {
          const beam = bar("wd-beam aurora", it.x, top + D, it.x, it.y + D * 0.3);
          beam.style.setProperty("--beam", colors[k % 3][0]);
          later(() => beam.remove(), 700);
        }, 4000 * t - 250);
        later(() => {
          fx.sparks(it.x, it.y, 10, colors[k % 3]);
          reveal(it, { style: "zoom" });
        }, 4000 * t);
      });
      later(() => ribbons.forEach(kill), 4300);
    },

    blizzard() {
      const t0 = performance.now();
      const dur = 3600 * speed;
      const band = { top: room.top - D * 1.5, bottom: room.bottom + D * 1.5 };
      emitters.add((now) => {
        const t = (now - t0) / dur;
        if (t >= 1) return false;
        const strength = Math.sin(t * Math.PI);
        for (let n = 0; n < 1 + Math.round(strength * 8); n++) {
          part({ x: -20 + rand(-40, 0), y: rand(band.top, band.bottom), vx: rand(W * 0.6, W * 1.1), vy: rand(-60, 60), g: 0, drag: 1, life: 1.6, size: rand(10, 30) * K, spin: rand(4, 12) });
        }
        return true;
      });
      const balls = Array.from({ length: 9 }, () => sprite(pick(["flake", "flake2", "flake3"]), rand(D * 0.7, D * 1.5)));
      balls.forEach((b, k) => {
        const y = rand(band.top, band.bottom);
        act(b, 10, () => ({ x: -200, y }));
        later(() => act(b, rand(1100, 1600), (t) => ({ x: lerp(-S * 2, W + S * 2, t), y: y + Math.sin(t * 9) * D, r: t * 900 })), 200 + k * 270);
      });
      ordered("lr").forEach((it) => {
        const t = 800 + 2200 * clamp((it.x - room.left) / Math.max(1, room.w)) + rand(-80, 80);
        later(() => it.desk.classList.add("wd-shake"), t - 450);
        later(() => {
          fx.flakes(it.x, it.y, 8);
          reveal(it, { style: "flip" });
        }, t);
      });
    },

    frostRing() {
      const max = Math.hypot(room.w, room.h) / 2 + D;
      const heart = sprite("flake", D * 2);
      act(heart, 800, (t) => ({ x: room.cx, y: room.cy, s: E.back(t) * (1 + Math.sin(t * 20) * 0.08), r: t * 260 }));
      later(() => {
        fadeOut(heart, room.cx, room.cy, 400, { s: 2.4 });
        const t0 = performance.now();
        const dur = 2200 * speed;
        emitters.add((now) => {
          const t = (now - t0) / dur;
          if (t >= 1) return false;
          const r = t * max * 1.15;
          for (let n = 0; n < 14; n++) {
            const a = rand(0, Math.PI * 2);
            part({ x: room.cx + Math.cos(a) * r, y: room.cy + Math.sin(a) * r * 0.85, vx: Math.cos(a) * 30, vy: Math.sin(a) * 30, life: 0.5, size: rand(9, 20) * K });
          }
          return true;
        });
        fx.ring(room.cx, room.cy, "#6fb0e8", max * 1.15, 2.2 * speed);
      }, 800);
      items.forEach((it) => {
        const dist = Math.hypot(it.x - room.cx, (it.y - room.cy) / 0.85);
        later(() => {
          fx.sparks(it.x, it.y, 8, ["#8fd0ff", "#ffffff", "#4f9be6"]);
          reveal(it, { style: "zoom" });
        }, 850 + 2200 * clamp(dist / (max * 1.15)));
      });
    },

    sunshine() {
      const sun = sprite("sun", D * 2.4);
      const top = Math.max(D * 1.3, room.top - D * 1.2);
      const sunPos = (t) => ({ x: lerp(room.left - D, room.right + D, t), y: top - Math.sin(t * Math.PI) * D * 0.8 });
      const travel = 4000;
      act(sun, 500, (t) => ({ ...sunPos(0), s: E.back(t), r: t * 90 }));
      later(() => act(sun, travel, (t) => ({ ...sunPos(t), r: 90 + t * 260 }), { trail: TRAILS.stars, every: 110 }), 520);
      items.forEach((it) => {
        const u = clamp((it.x - room.left) / Math.max(1, room.w));
        const when = 700 + travel * u * 0.9;
        later(() => {
          const s = sunPos(u * 0.9 + 0.03);
          const beam = bar("wd-beam sun", s.x, s.y, it.x, it.y);
          later(() => beam.remove(), 600);
          fx.glow(it.x, it.y, "255,200,60", D * 1.3, 0.7);
          it.desk.classList.add("wd-shake");
        }, when);
        later(() => {
          for (let n = 0; n < 9; n++) part({ type: "drop", x: it.x + rand(-D / 3, D / 3), y: it.y, vx: rand(-90, 90), vy: rand(-160, 40), g: 700, life: rand(0.5, 0.9), size: rand(5, 9) * K, spin: 0, rot: 0 });
          reveal(it, { style: "drop" });
        }, when + 450);
      });
      later(() => fadeOut(sun, sunPos(1).x, sunPos(1).y, 400), 520 + travel);
    },

    garland() {
      const count = 15;
      const colors = ["#ff5c5c", "#ffd23f", "#3fbf7f", "#4f9be6", "#b07bff"];
      const y0 = Math.max(D, room.top - D * 0.9);
      const x0 = room.left - D;
      const span = room.w + D * 2;
      const at = (u) => ({ x: x0 + span * u, y: y0 + Math.sin(u * Math.PI * 3) ** 2 * D * 0.55 });
      const bulbs = [];
      for (let k = 0; k < count; k++) {
        later(() => {
          const u = k / (count - 1);
          const p = at(u);
          if (k) {
            const q = at((k - 1) / (count - 1));
            bar("wd-wire", q.x, q.y, p.x, p.y);
          }
          const b = node("wd-bulb");
          b.style.setProperty("--c", colors[k % 5]);
          b.style.width = `${D * 0.32}px`;
          b.style.height = `${D * 0.46}px`;
          b.style.transform = `translate(${p.x - D * 0.16}px, ${p.y}px)`;
          b.style.animationDelay = `${(k % 5) * 0.09}s`;
          bulbs.push({ ...p, color: colors[k % 5] });
          fx.sparks(p.x, p.y + D * 0.2, 4, [colors[k % 5]], 0.4);
        }, 200 + k * 65);
      }
      each("random", 2500, (it) => {
        const from = bulbs.reduce((best, b) => (Math.abs(b.x - it.x) < Math.abs(best.x - it.x) ? b : best), bulbs[0]);
        const t0 = performance.now();
        const ms = 520;
        emitters.add((now) => {
          const u = (now - t0) / (ms * speed);
          if (u >= 1) return false;
          part({ type: "spark", x: lerp(from.x, it.x, u) + Math.sin(u * 18) * D * 0.3 * (1 - u), y: lerp(from.y, it.y, E.in(u)), life: 0.35, size: rand(9, 15) * K, color: from.color });
          return true;
        });
        later(() => {
          fx.glow(it.x, it.y, "255,230,120", D * 1.5, 0.5);
          fx.sparks(it.x, it.y, 12, [from.color, "#ffd23f"]);
          reveal(it, { style: "jelly" });
        }, ms);
      }, 1350);
    },

    avalanche() {
      const rows = Math.max(1, room.h);
      items.forEach((it) => later(() => it.desk.classList.add("wd-shake"), 250 + rand(0, 200)));
      for (let k = 0; k < 60; k++) {
        const size = rand(D * 0.35, D * 1.15);
        const b = sprite(k % 5 ? "snowball" : "flake", size);
        const x = lerp(room.left - D, room.right + D, ((k * 0.618) % 1));
        const wait = 250 + k * 40;
        act(b, 10, () => ({ x: -300, y: -300 }));
        later(() => {
          const drift = rand(-D * 2, D * 2);
          act(b, rand(1200, 1700), (t) => ({ x: x + drift * t, y: lerp(-size, H + size, E.in(t) * 0.4 + t * 0.6), r: t * rand(500, 540) }), { trail: k % 4 ? null : TRAILS.snow, every: 60 });
          later(() => kill(b), 1750);
        }, wait);
      }
      items.forEach((it) => {
        const t = 1100 + 2000 * clamp((it.y - room.top) / rows) + rand(-150, 150);
        later(() => {
          fx.splat(it.x, it.y, D * 0.9);
          reveal(it, { style: "jelly" });
        }, t);
      });
    },

    iceBlocks() {
      each("random", 2500, (it) => {
        const crack = (path) => {
          const c = document.createElementNS("http://www.w3.org/2000/svg", "path");
          c.setAttribute("d", path);
          c.setAttribute("class", "wd-crack");
          it.skinEl.appendChild(c);
          fx.sparks(it.x, it.y, 6, ["#ffffff", "#8fd0ff"], 0.5);
          it.inner.animate([{ transform: "scale(1)" }, { transform: "scale(1.18) rotate(-6deg)" }, { transform: "scale(1)" }], { duration: 200 });
        };
        it.desk.classList.add("wd-shake");
        later(() => crack("M37 0L33 18 42 28 36 40M33 18L20 24"), 350);
        later(() => crack("M36 40L46 50 40 68M42 28L60 22M36 40L12 52"), 700);
        later(() => {
          fx.chunks(it.x, it.y, ["#cdeaff", "#eaf8ff", "#9fd2f7"], 22);
          fx.ring(it.x, it.y, "#8fd0ff", D * 1.9);
          fx.flakes(it.x, it.y, 8);
          reveal(it, { style: "zoom" });
        }, 1100);
      }, 800);
    },

    unwrap() {
      const list = ordered("tables");
      const bows = list.map((it, k) => {
        const b = sprite("bow", D * 0.95);
        act(b, 450, (t) => ({ x: it.x, y: it.y - D * 0.2 - (1 - E.back(t)) * D * 2, o: clamp(t * 3) }));
        return b;
      });
      list.forEach((it, k) => {
        const when = 700 + k * Math.min(240, 2900 / list.length);
        later(() => {
          it.desk.classList.add("wd-shake");
          act(bows[k], 500, (t) => ({ x: it.x, y: it.y - D * 0.2, r: Math.sin(t * 40) * 18 * t, s: 1 + t * 0.35 }));
        }, when);
        later(() => {
          const dx = rand(-2.4, 2.4) * D;
          act(bows[k], 900, (t) => ({ x: it.x + dx * t, y: bez(it.y - D * 0.2, it.y - D * 3.4, it.y + D * 2, t), r: t * 900, s: 1.35 - t * 0.5, o: 1 - seg(t, 0.75, 1) }));
          later(() => kill(bows[k]), 920);
          fx.confetti(it.x, it.y, 20);
          reveal(it, { style: "jelly" });
        }, when + 520);
      });
    },

    advent() {
      ordered("lr").forEach((it, k) => {
        later(() => {
          it.label.innerHTML = `<b class="wd-num">${k + 1}</b>`;
          it.label.animate([{ transform: "scale(0)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" }], { duration: 300 * speed });
        }, 300 + k * 60);
        const when = 1500 + k * Math.min(230, 2900 / items.length);
        later(() => it.inner.animate([{ transform: "scale(1)" }, { transform: "scale(1.25) rotate(-7deg)" }, { transform: "scale(1.25) rotate(7deg)" }, { transform: "scale(1.2)" }], { duration: 300 * speed }), when - 300);
        later(() => {
          it.inner.animate([{ transform: "perspective(300px) rotateY(0) scale(1.2)" }, { transform: "perspective(300px) rotateY(90deg) scale(1.2)" }], { duration: 200 * speed, easing: "ease-in" });
        }, when);
        later(() => {
          fx.glow(it.x, it.y, "255,210,60", D * 1.8, 0.8);
          fx.stars(it.x, it.y, 8);
          reveal(it, { style: "zoom", burst: false });
          it.inner.animate([{ transform: "perspective(300px) rotateY(-90deg)" }, { transform: "perspective(300px) rotateY(18deg) scale(1.2)" }, { transform: "perspective(300px) rotateY(0) scale(1)" }], { duration: 400 * speed, easing: "ease-out" });
        }, when + 200);
      });
    },

    reels() {
      const names = pool.length ? pool : items.map((it) => it.text);
      ordered("lr").forEach((it, k) => {
        const stop = 1600 + k * Math.min(260, 3000 / items.length);
        for (let t = 250; t < stop; t += 85) {
          later(() => {
            it.label.textContent = pick(names);
            it.label.style.color = "#14508f";
            it.label.style.textShadow = "0 0 4px #fff, 0 0 8px #fff";
            it.label.animate([{ transform: "translateY(-130%)", filter: "blur(3px)" }, { transform: "translateY(70%)", filter: "blur(1px)" }], { duration: 85 * speed });
          }, t);
        }
        later(() => it.desk.classList.add("wd-shake"), stop - 350);
        later(() => {
          it.label.style.color = "";
          it.label.style.textShadow = "";
          fx.stars(it.x, it.y, 8);
          fx.ring(it.x, it.y, "#ffd23f", D * 1.6);
          reveal(it, { style: "drop" });
        }, stop);
      });
    },

    wand() {
      const list = ordered("tables");
      const w = sprite("wand", S * 1.3);
      const hop = Math.min(380, 4200 / list.length);
      let from = { x: offX(1), y: room.top };
      list.forEach((it, k) => {
        const start = from;
        later(() => {
          act(w, hop, (t) => ({ x: lerp(start.x, it.x, E.io(t)) + S * 0.35 * t, y: lerp(start.y, it.y, E.io(t)) - Math.sin(t * Math.PI) * D * 1.1 + S * 0.35 * t, r: Math.sin(t * Math.PI) * -40 + seg(t, 0.75, 1) * 30 }), {
            trail: (x, y) => TRAILS.stars(x - S * 0.3, y - S * 0.4),
            every: 16,
          });
        }, 300 + k * hop);
        later(() => {
          fx.ring(it.x, it.y, "#b07bff", D * 1.4);
          fx.sparks(it.x, it.y, 12, ["#b07bff", "#ffd23f", "#ffffff"]);
          reveal(it, { style: "type" });
        }, 300 + (k + 1) * hop);
        from = { x: it.x + S * 0.35, y: it.y + S * 0.35 };
      });
      later(() => fadeOut(w, from.x, from.y, 400), 350 + (list.length + 1) * hop);
    },

    countdown() {
      ["3", "2", "1"].forEach((n, k) => {
        later(() => {
          const big = node("wd-count", n);
          big.style.left = `${room.cx}px`;
          big.style.top = `${room.cy}px`;
          big.animate([{ transform: "translate(-50%,-50%) scale(3.4) rotate(-30deg)", opacity: 0 }, { transform: "translate(-50%,-50%) scale(1) rotate(0)", opacity: 1, offset: 0.35 }, { transform: "translate(-50%,-50%) scale(.5)", opacity: 0 }], { duration: 800 * speed, fill: "forwards" });
          fx.ring(room.cx, room.cy, "#4f9be6", Math.max(room.w, room.h) / 2, 0.7);
          items.forEach((it) => {
            it.label.innerHTML = `<b class="wd-num">${n}</b>`;
            it.inner.animate([{ transform: "scale(1)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }], { duration: 340 * speed });
          });
          later(() => big.remove(), 820);
        }, 500 + k * 850);
      });
      for (let k = 0; k < 9; k++) {
        later(() => {
          const x = rand(room.left, room.right);
          const y = rand(room.top - D, room.cy);
          const color = pick(CONFETTI);
          for (let n = 0; n < 26; n++) {
            const a = (n / 26) * Math.PI * 2;
            part({ type: "spark", x, y, vx: Math.cos(a) * 200 * K, vy: Math.sin(a) * 200 * K, g: 140, drag: 0.93, life: 1, size: rand(8, 13) * K, color });
          }
        }, 3050 + k * 160);
      }
      items.forEach((it) => later(() => reveal(it, { style: "spin" }), 3080 + rand(0, 250)));
    },
  };

  // ---------- go ----------

  // the banner sits under the tables, so it hides neither them nor the carriers
  const stage = items[0]?.desk.closest(".stage, main");
  const area = stage ? stage.getBoundingClientRect() : { left: 0, right: W, bottom: H };
  const title = node("wd-title", `<span class="wd-title-icon">${SPRITES[def.icon]}</span><span class="wd-title-text"><b>${def.name}</b><small>animacja ${i + 1} z ${WINTER_DRAWS.length}</small></span>`);
  title.style.left = `${(area.left + area.right) / 2}px`;
  title.style.bottom = `${Math.max(8, H - area.bottom + 10)}px`;
  later(() => title.classList.add("gone"), 2400);

  if (!items.length) {
    finish();
  } else {
    items.forEach(cover);
    RUN[def.run]();
    // whatever happens, the draw ends
    const safety = setTimeout(finish, 12000 * speed + 2000);
    timers.add(safety);
  }

  return def.name;
}
