// Winter decorations: falling snowflakes and snow that settles on the logo,
// the buttons and the tabs that switch between parts of the page.

import { flakeSvg } from "./winter-art.js";

// ---------- Falling snowflakes ----------

export function createSnowflake() {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  // mostly small, now and then a big one close to the eye
  const size = Math.random() < 0.1 ? 26 + Math.random() * 12 : 9 + Math.random() * 13;
  flake.style.width = flake.style.height = `${size}px`;
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.opacity = String(0.75 + Math.random() * 0.25);
  flake.style.setProperty("--drift", `${Math.random() * 140 - 70}px`);
  flake.style.setProperty("--turn", `${(Math.random() < 0.5 ? -1 : 1) * (90 + Math.random() * 360)}deg`);
  flake.innerHTML = flakeSvg(Math.floor(Math.random() * 4));
  return flake;
}

// ---------- Snow settling on things ----------

const TARGETS = [
  ".brand-mark",
  ".brand-name",
  "#sidebarToggle",
  "#addClassBtn",
  "#editClassBtn",
  "#resetBtn",
  "#clearGroupColorsBtn",
  "#showGroupsOnBoardBtn",
  "#presentationBtn",
  "#resetWinterBtn",
  "#shuffleBtn",
  "#timerBtn",
  "#settingsBtn",
  "#modeTabs",
  "#groupModeTabs",
];

// one soft, continuous layer of snow with a couple of drips, drawn in a
// 100 x 20 box that is stretched over the top edge of the element
function capSvg(width) {
  const n = Math.max(2, Math.round(width / 42));
  const step = 100 / n;
  const height = () => 3 + Math.random() * 5;
  // top edge: rises from the left corner, rolls gently, falls to the right corner
  let previous = height();
  let path = `M0 14 C0 8 ${step * 0.2} ${previous} ${step * 0.5} ${previous}`;
  for (let k = 1; k < n; k++) {
    const next = height();
    const x = step * (k + 0.5);
    path += ` C${x - step * 0.6} ${previous} ${x - step * 0.4} ${next} ${x} ${next}`;
    previous = next;
  }
  path += ` C${100 - step * 0.2} ${previous} 100 8 100 14`;
  // bottom edge, right to left: mostly along the button, now and then a drip
  for (let k = n; k > 0; k--) {
    const x = k * step;
    if (Math.random() < 0.55) {
      const depth = 17.5 + Math.random() * 2.5;
      path += ` L${x - step * 0.3} 14 C${x - step * 0.4} 14 ${x - step * 0.38} ${depth} ${x - step * 0.5} ${depth} C${x - step * 0.62} ${depth} ${x - step * 0.6} 14 ${x - step * 0.7} 14 L${x - step} 14`;
    } else {
      path += ` C${x - step * 0.3} 15.5 ${x - step * 0.7} 15.5 ${x - step} 14`;
    }
  }
  return `<svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="${path}Z"/></svg>`;
}

function addCap(el) {
  if (el.querySelector(":scope > .snow-cap")) return;
  if (getComputedStyle(el).position === "static") el.classList.add("snowy");
  const cap = document.createElement("span");
  cap.className = "snow-cap";
  cap.setAttribute("aria-hidden", "true");
  const style = getComputedStyle(el);
  // pill-shaped buttons: keep the snow off the rounded ends
  const radius = Math.min(parseFloat(style.borderTopLeftRadius) || 0, (el.offsetHeight || 40) / 2);
  const inset = Math.round(radius * 0.45);
  cap.style.left = `${inset}px`;
  cap.style.right = `${inset}px`;
  cap.style.setProperty("--settle", `${14 + Math.random() * 12}s`);
  cap.innerHTML = capSvg((el.offsetWidth || 80) - inset * 2);
  el.appendChild(cap);
}

// a click knocks the snow off; it starts settling again
function shakeOff(el) {
  const cap = el.querySelector(":scope > .snow-cap");
  if (!cap) return;
  const r = cap.getBoundingClientRect();
  if (!r.width) return;
  for (let k = 0; k < Math.min(14, 4 + r.width / 16); k++) {
    const flake = createSnowflake();
    flake.classList.add("knocked");
    const size = 7 + Math.random() * 9;
    flake.style.width = flake.style.height = `${size}px`;
    flake.style.left = `${r.left + Math.random() * r.width}px`;
    flake.style.top = `${r.top}px`;
    document.body.appendChild(flake);
    setTimeout(() => flake.remove(), 1000);
  }
  cap.remove();
  addCap(el);
}

let active = false;
const onPointerDown = (e) => {
  const el = e.target.closest?.(TARGETS.join(","));
  if (el) shakeOff(el);
};

export function startSnowCaps() {
  for (const el of document.querySelectorAll(TARGETS.join(","))) addCap(el);
  if (active) return;
  active = true;
  document.addEventListener("pointerdown", onPointerDown, true);
}

export function stopSnowCaps() {
  active = false;
  document.removeEventListener("pointerdown", onPointerDown, true);
  document.querySelectorAll(".snow-cap").forEach((cap) => cap.remove());
}
