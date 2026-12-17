// Artwork for the winter seat draws: shared gradients, sprites and table "skins".

const stop = (o, c, a = 1) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`;
const linear = (id, c1, c2, vertical = true) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stop(0, c1)}${stop(1, c2)}</linearGradient>`;
const radial = (id, c1, c2, cx = 0.35, cy = 0.3) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="0.75">${stop(0, c1)}${stop(1, c2)}</radialGradient>`;

// One hidden <svg> holds every gradient, so all sprites and skins can share them.
export function ensureDefs() {
  if (document.getElementById("wd-defs")) return;
  const host = document.createElement("div");
  host.innerHTML = `<svg id="wd-defs" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><defs>
    ${radial("wgSnow", "#ffffff", "#bfdcf5")}
    ${radial("wgBall", "#ffffff", "#9cc7ee", 0.36, 0.3)}
    ${linear("wgRed", "#ff6b5e", "#b8232f")}
    ${linear("wgGreen", "#4cc98a", "#17704a")}
    ${linear("wgBlue", "#6cbcff", "#2461b8")}
    ${linear("wgPurple", "#b794ff", "#6337b8")}
    ${linear("wgPink", "#ff8fbc", "#c93a76")}
    ${linear("wgGold", "#ffe680", "#e09a12")}
    ${linear("wgWood", "#c98a4f", "#7c4a22")}
    ${linear("wgFur", "#c4844a", "#8a5128")}
    ${linear("wgDark", "#44597a", "#1b2739")}
    ${linear("wgIce", "#eaf8ff", "#8ccbf2")}
    ${linear("wgOrange", "#ffb347", "#ee6c0c")}
    ${radial("wgBallRed", "#ff9a9a", "#a81f3c")}
    ${radial("wgBallBlue", "#a8dcff", "#1d5cab")}
    ${radial("wgBallGold", "#fff3b0", "#d08a0a")}
    ${radial("wgBallGreen", "#b6f5cf", "#14714a")}
    ${radial("wgFire", "#fff7c2", "#ff7a00", 0.5, 0.65)}
    <clipPath id="wd-clip"><polygon points="18,0 56,0 74,68 0,68"/></clipPath>
  </defs></svg>`;
  document.body.appendChild(host.firstElementChild);
}

const svg = (body, box = "0 0 64 64") => `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;
const u = (id) => `url(#${id})`;
const shine = (x, y, rx, ry, rot = -35) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".55" transform="rotate(${rot} ${x} ${y})"/>`;

// six-armed snowflake; drawn blue underneath and white on top so it reads on any background
export const FLAKE_ARMS = [
  "M0 0V-28M0 -10l-7 -7M0 -10l7 -7M0 -19l-6 -6M0 -19l6 -6",
  "M0 0V-28M0 -14l-10 -5M0 -14l10 -5M0 -23l-5 -4M0 -23l5 -4M-4 -8L0 -5l4 -3",
  "M0 0V-27M-6 -27L0 -21l6 -6M0 -12l-8 -8M0 -12l8 -8",
  "M0 0V-28M0 -8l-8 -2l-3 -7M0 -8l8 -2l3 -7M0 -20l-5 -6M0 -20l5 -6",
];
export function flakeShape(variant = 0) {
  const arm = FLAKE_ARMS[variant % FLAKE_ARMS.length];
  return [0, 60, 120, 180, 240, 300].map((a) => `<path transform="rotate(${a})" d="${arm}"/>`).join("");
}
export const flakeSvg = (variant = 0, outer = "#5aa7e8", inner = "#ffffff") =>
  svg(
    `<g transform="translate(32 32)" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="${outer}" stroke-width="5.2">${flakeShape(variant)}</g><g stroke="${inner}" stroke-width="2">${flakeShape(variant)}</g></g>`
  );

const gift = (body, lid, ribbon = "wgGold") =>
  svg(
    `<rect x="9" y="27" width="46" height="32" rx="4" fill="${u(body)}"/><rect x="9" y="27" width="46" height="7" fill="#000" opacity=".16"/><rect x="5" y="18" width="54" height="13" rx="4" fill="${u(lid)}"/><rect x="27" y="18" width="10" height="41" fill="${u(ribbon)}"/><path d="M32 19C26 3 6 8 16 17c4 3 12 2 16 2zM32 19C38 3 58 8 48 17c-4 3-12 2-16 2z" fill="${u(ribbon)}" stroke="#a86a0a" stroke-width="1.2"/><circle cx="32" cy="18" r="4.5" fill="#ffd23f"/><rect x="12" y="33" width="5" height="22" rx="2.5" fill="#fff" opacity=".25"/>`
  );

const bauble = (ball, stripe = "#ffe9a0") =>
  svg(
    `<path d="M32 2v8" stroke="#a9b8c9" stroke-width="1.6"/><rect x="26" y="9" width="12" height="10" rx="2.5" fill="${u("wgGold")}"/><circle cx="32" cy="39" r="23" fill="${u(ball)}"/><path d="M10 33q22 13 44 0M11 47q21 11 42 0" stroke="${stripe}" stroke-width="3" fill="none"/><g fill="${stripe}"><circle cx="18" cy="41" r="1.8"/><circle cx="27" cy="44" r="1.8"/><circle cx="37" cy="44" r="1.8"/><circle cx="46" cy="41" r="1.8"/></g>${shine(23, 28, 7, 4)}`
  );

const reindeer = (x, y, nose = false) =>
  `<g transform="translate(${x} ${y})"><g class="wd-legs-a" stroke="#6b3d1d" stroke-width="5" stroke-linecap="round" fill="none"><path d="M12 30L2 46l-4 8"/><path d="M40 30l14 12 8 2"/></g><g class="wd-legs-b" stroke="#8a5128" stroke-width="5" stroke-linecap="round" fill="none"><path d="M18 31l4 17-6 8"/><path d="M34 31l-2 16 8 7"/></g><ellipse cx="26" cy="24" rx="24" ry="13" fill="${u("wgFur")}"/><path d="M4 18q-10-3-8-11 8 2 12 8z" fill="#f4e3d0"/><path d="M42 22L54 3" stroke="${u("wgFur")}" stroke-width="12" stroke-linecap="round"/><path d="M42 20q4 14 14 8" stroke="#c22b34" stroke-width="4" fill="none"/><circle cx="46" cy="30" r="3" fill="#ffd23f"/><ellipse cx="60" cy="0" rx="12" ry="9" fill="${u("wgFur")}"/><ellipse cx="68" cy="3" rx="6" ry="5" fill="#d8a878"/><circle cx="73" cy="2" r="${nose ? 5 : 3}" fill="${nose ? "#ff2f20" : "#3a2414"}"/>${nose ? `<circle cx="73" cy="2" r="10" fill="#ff4b3a" opacity=".35"/>` : ""}<circle cx="61" cy="-3" r="2" fill="#1b1008"/><path d="M52 -7l-8 -6M55 -8l-3 -15M53 -15l-8 -4M54 -20l6 -6M62 -9l5 -14M65 -17l8 -2" stroke="#8a6238" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>`;

const santa = (x, y) =>
  `<g transform="translate(${x} ${y})"><path d="M-16 22q-4-22 16-24t20 24z" fill="${u("wgRed")}"/><circle cx="4" cy="-8" r="11" fill="#ffd3b4"/><path d="M-7 -6q3 22 17 16t7-17q-6 8-12 6t-12-5z" fill="#fff"/><path d="M-8 -13q4-20 24-12l8 14q-8-6-14-5z" fill="${u("wgRed")}"/><rect x="-10" y="-17" width="28" height="7" rx="3.5" fill="#fff"/><circle cx="25" cy="-10" r="5" fill="#fff"/><circle cx="1" cy="-7" r="1.6" fill="#222"/><circle cx="9" cy="-7" r="1.6" fill="#222"/><circle cx="5" cy="-3" r="2.6" fill="#f0968a"/></g>`;

export const SPRITES = {
  snowball: svg(`<path d="M32 7c6-2 9 2 13 3s9 4 9 9 5 8 4 14-3 7-4 12-5 9-10 9-7 4-13 3-8-4-13-5-8-6-8-11-4-8-2-14 4-7 5-12 6-6 10-6 5-1 9-2z" fill="${u("wgBall")}" stroke="#6ea9e0" stroke-width="2.2" stroke-linejoin="round"/><g fill="none" stroke="#7fb0e0" stroke-width="2.4" stroke-linecap="round" opacity=".8"><path d="M38 44q7-1 9-8M22 46q4 4 9 3M42 20q5 3 5 8"/></g><g fill="#fff"><path d="M17 22q5-9 15-9-9 4-10 12z"/><path d="M27 31l5-3 3 4-5 2z"/></g>`),
  flake: flakeSvg(0),
  flake2: flakeSvg(1),
  flake3: flakeSvg(3),
  giftRed: gift("wgRed", "wgRed"),
  giftGreen: gift("wgGreen", "wgGreen", "wgGold"),
  giftBlue: gift("wgBlue", "wgBlue", "wgPink"),
  giftPurple: gift("wgPurple", "wgPurple"),
  baubleRed: bauble("wgBallRed"),
  baubleBlue: bauble("wgBallBlue", "#eaf6ff"),
  baubleGold: bauble("wgBallGold", "#b8232f"),
  baubleGreen: bauble("wgBallGreen"),
  candycane: svg(`<path d="M22 58V22a13 13 0 0 1 26 0v7" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M22 58V22a13 13 0 0 1 26 0v7" fill="none" stroke="${u("wgRed")}" stroke-width="13" stroke-dasharray="7 9"/><path d="M19 55V22a16 16 0 0 1 14-15" fill="none" stroke="#fff" stroke-width="2.4" opacity=".7" stroke-linecap="round"/><path d="M14 46c6-8 12-2 8 2 6 0 8 10-2 8-2 6-12 2-8-2-8 0-6-10 2-8z" fill="${u("wgGreen")}"/><circle cx="21" cy="49" r="3.4" fill="#e0303c"/>`),
  bell: svg(`<circle cx="32" cy="54" r="6.5" fill="#a86a0a"/><path d="M9 49c9-7 6-15 8-25 3-20 27-20 30 0 2 10-1 18 8 25z" fill="${u("wgGold")}" stroke="#a86a0a" stroke-width="2.4" stroke-linejoin="round"/><rect x="9" y="45" width="46" height="6" rx="3" fill="#f6b51d"/>${shine(24, 27, 4, 12, 12)}<path d="M32 12C24 0 8 6 16 14c4 3 12 0 16-2 4 2 12 5 16 2 8-8-8-14-16-2z" fill="${u("wgRed")}"/><circle cx="32" cy="12" r="4" fill="#d83640"/>`),
  gingerbread: svg(`<g fill="${u("wgWood")}" stroke="#6f3f18" stroke-width="2"><circle cx="32" cy="15" r="12"/><path d="M22 25h20l14 5c4 3 1 10-4 9l-10-3 1 9 10 13c2 6-6 9-9 6l-12-14-12 14c-3 3-11 0-9-6l10-13 1-9-10 3c-5 1-8-6-4-9z"/></g><g stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M26 19q6 5 12 0"/><path d="M11 33l4 4M53 33l-4 4M18 56l6-2M46 56l-6-2"/></g><g fill="#fff"><circle cx="27" cy="12" r="2.6"/><circle cx="37" cy="12" r="2.6"/></g><circle cx="32" cy="32" r="3" fill="#e0303c"/><circle cx="32" cy="41" r="3" fill="#2fae6c"/>`),
  stocking: svg(`<path d="M22 14h24v24c0 5-1 7-4 10L30 58c-10 8-25-5-15-15l7-7z" fill="${u("wgRed")}"/><path d="M14 44q9 0 12 13M38 49q-2-9 8-11" stroke="${u("wgGreen")}" stroke-width="7" fill="none"/><rect x="18" y="6" width="32" height="13" rx="6" fill="#fff"/><g stroke="#cfe0f2" stroke-width="1.5"><path d="M24 8v9M31 8v9M38 8v9M45 8v9"/></g><path d="M34 24l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#ffd23f"/>`),
  santahat: svg(`<path d="M8 47C13 20 34 4 53 19c5 5 7 14 4 21-4-9-9-11-13-9l5 17z" fill="${u("wgRed")}"/><path d="M14 40C20 22 34 14 46 18" stroke="#fff" stroke-width="2.5" fill="none" opacity=".35"/><rect x="4" y="43" width="50" height="15" rx="7.5" fill="${u("wgSnow")}"/><circle cx="56" cy="42" r="8" fill="${u("wgSnow")}" stroke="#bcd9f3" stroke-width="1.5"/>`),
  mug: svg(`<path d="M45 29h4a10 10 0 0 1 0 20h-5" fill="none" stroke="#b8232f" stroke-width="6"/><path d="M9 24h38v24a11 11 0 0 1-11 11H20a11 11 0 0 1-11-11z" fill="${u("wgRed")}"/><ellipse cx="28" cy="25" rx="19" ry="6" fill="#5c3218"/><g fill="#fff"><rect x="18" y="19" width="9" height="8" rx="3" transform="rotate(-12 22 23)"/><rect x="30" y="20" width="9" height="8" rx="3" transform="rotate(14 34 24)"/></g><path d="M28 34v18M20 38l16 10M36 38l-16 10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><g class="wd-steam" stroke="#9cbfe0" stroke-width="3" fill="none" stroke-linecap="round"><path d="M20 15q-6-5 0-11"/><path d="M31 14q6-5 0-11"/><path d="M40 16q-4-4 1-9"/></g>`),
  star: svg(`<path d="M32 3l8.5 18.5L61 24 46 38l4 20-18-10-18 10 4-20L3 24l20.5-2.5z" fill="${u("wgGold")}" stroke="#c98a0a" stroke-width="2.4" stroke-linejoin="round"/><path d="M32 12l5 13 12 2-9 8" stroke="#fff6c4" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#5a3a06"><circle cx="27" cy="33" r="2.2"/><circle cx="37" cy="33" r="2.2"/></g><path d="M28 39q4 3 8 0" stroke="#5a3a06" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  snowman: svg(`<path d="M15 38l-12-9M5 30l-1-6M7 31l-6 1M49 38l12-9M59 30l1-6M57 31l6 1" stroke="#7c4a22" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="32" cy="46" r="17" fill="${u("wgSnow")}" stroke="#a9cff0" stroke-width="1.4"/><circle cx="32" cy="23" r="12.5" fill="${u("wgSnow")}" stroke="#a9cff0" stroke-width="1.4"/><rect x="22" y="1" width="20" height="13" rx="2" fill="${u("wgDark")}"/><rect x="22" y="9" width="20" height="4" fill="#c22b34"/><rect x="16" y="13" width="32" height="4" rx="2" fill="#1b2739"/><g fill="#1b2739"><circle cx="27" cy="22" r="2.2"/><circle cx="37" cy="22" r="2.2"/><circle cx="32" cy="42" r="2.3"/><circle cx="32" cy="50" r="2.3"/></g><path d="M32 26l15 3.5-15 3z" fill="${u("wgOrange")}"/><path d="M26 30q6 4 11 1" stroke="#1b2739" stroke-width="1.6" fill="none"/><path d="M20 34q12 6 24 0l-1 6q-11 5-22 0zM40 38l5 14-7 2-3-14z" fill="${u("wgGreen")}"/>`),
  penguin: svg(`<ellipse cx="23" cy="60" rx="9" ry="3.8" fill="${u("wgOrange")}"/><ellipse cx="41" cy="60" rx="9" ry="3.8" fill="${u("wgOrange")}"/><ellipse cx="32" cy="35" rx="22" ry="26" fill="${u("wgDark")}"/><ellipse cx="32" cy="42" rx="14.5" ry="18.5" fill="#fff"/><g class="wd-flap"><path d="M12 30Q1 40 4 48q8-3 12-10zM52 30q11 10 8 18-8-3-12-10z" fill="#1b2739"/></g><path d="M20 20q4-9 12-3 8-6 12 3 3 11-12 14-15-3-12-14z" fill="#fff"/><g fill="#141c29"><circle cx="26" cy="21" r="3"/><circle cx="38" cy="21" r="3"/></g><g fill="#fff"><circle cx="27" cy="20" r="1"/><circle cx="39" cy="20" r="1"/></g><path d="M27 26h10l-5 7z" fill="${u("wgOrange")}"/><g fill="#ff9d9d" opacity=".7"><circle cx="21" cy="27" r="3"/><circle cx="43" cy="27" r="3"/></g><path d="M13 34q19 11 38 0l-1 7q-18 9-36 0z" fill="${u("wgRed")}"/>`),
  mitten: svg(`<path d="M20 52V34C6 33 4 15 17 15c5 0 7 5 8 8V16c0-15 30-15 30 0v36z" fill="${u("wgRed")}"/><g stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M39 17v20M29 27h20M32 20l14 14M46 20L32 34"/></g><rect x="16" y="47" width="42" height="14" rx="5" fill="${u("wgSnow")}" stroke="#bcd9f3"/><g stroke="#cfe0f2" stroke-width="1.5"><path d="M24 49v10M32 49v10M40 49v10M48 49v10"/></g>`),
  lantern: svg(`<circle cx="32" cy="38" r="30" fill="#ffd86b" opacity=".3"/><path d="M23 13a9 9 0 0 1 18 0" fill="none" stroke="#5c3218" stroke-width="3.4"/><path d="M16 18h32l-4-6H20z" fill="${u("wgDark")}"/><rect x="17" y="18" width="30" height="36" rx="5" fill="${u("wgFire")}" stroke="#7c4a22" stroke-width="3"/><path d="M27 19v34M37 19v34" stroke="#7c4a22" stroke-width="2"/><path class="wd-flame" d="M32 27c9 10 7 19 0 21-7-2-9-11 0-21z" fill="#ff7a00"/><path d="M32 36c4 5 3 9 0 10-3-1-4-5 0-10z" fill="#fff2a8"/><path d="M14 54h36l-3 7H17z" fill="${u("wgDark")}"/>`),
  owl: svg(`<g class="wd-flap"><path d="M14 30Q-2 34 3 52q10-4 15-12zM50 30q16 4 11 22-10-4-15-12z" fill="#e8eef6" stroke="#a9bbd0" stroke-width="2"/></g><ellipse cx="32" cy="35" rx="20" ry="25" fill="${u("wgSnow")}" stroke="#9fb4cc" stroke-width="2"/><path d="M14 17l-2-12 13 7M50 17l2-12-13 7" fill="#fff" stroke="#9fb4cc" stroke-width="2"/><g fill="#fff" stroke="#c9d8ea" stroke-width="1.5"><circle cx="23.5" cy="27" r="10"/><circle cx="40.5" cy="27" r="10"/></g><g fill="${u("wgGold")}"><circle cx="23.5" cy="27" r="7"/><circle cx="40.5" cy="27" r="7"/></g><g fill="#141c29"><circle cx="23.5" cy="27" r="3.8"/><circle cx="40.5" cy="27" r="3.8"/></g><g fill="#fff"><circle cx="25" cy="25.5" r="1.3"/><circle cx="42" cy="25.5" r="1.3"/></g><path d="M28 34h8l-4 8z" fill="${u("wgOrange")}"/><g stroke="#a9bbd0" stroke-width="2" fill="none"><path d="M24 45l4 3 4-3 4 3 4-3M27 52l5 3 5-3"/></g><path d="M25 60v-3M29 60v-3M35 60v-3M39 60v-3" stroke="#ee6c0c" stroke-width="3" stroke-linecap="round"/>`),
  icicle: svg(`<path d="M12 4h40l-9 26-5-6-6 39-7-35-5 9z" fill="${u("wgIce")}" stroke="#4f9be6" stroke-width="2" stroke-linejoin="round"/><path d="M22 9l6 24M38 9l-3 14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
  globe: svg(`<circle cx="32" cy="28" r="25" fill="${u("wgIce")}" opacity=".75"/><path d="M32 12l-9 14h5l-8 11h24l-8-11h5z" fill="${u("wgGreen")}"/><circle cx="32" cy="12" r="3" fill="#ffd23f"/><circle cx="28" cy="27" r="2" fill="#e0303c"/><circle cx="37" cy="33" r="2" fill="#ffd23f"/><path d="M9 36q23-9 46 0-6 17-23 17T9 36z" fill="#fff"/><g fill="#fff"><circle cx="17" cy="23" r="1.8"/><circle cx="46" cy="20" r="2.2"/><circle cx="41" cy="11" r="1.5"/><circle cx="20" cy="33" r="1.4"/></g><circle cx="32" cy="28" r="25" fill="none" stroke="#4f9be6" stroke-width="2"/>${shine(20, 17, 8, 4, -45)}<path d="M15 51h34l5 11H10z" fill="${u("wgWood")}"/><rect x="24" y="55" width="16" height="4" rx="2" fill="#ffd23f"/>`),
  parachute: svg(`<path d="M5 27C8 -5 56 -5 59 27c-8-7-19-7-27 0-8-7-19-7-27 0z" fill="${u("wgBlue")}"/><path d="M21 22C23 6 28 3 32 3s9 3 11 19c-6-3-16-3-22 0z" fill="#fff"/><path d="M5 27l19 19M59 27L40 46M32 27v19M21 22l6 24M43 22l-6 24" stroke="#46607f" stroke-width="1.2"/><rect x="21" y="44" width="22" height="18" rx="3" fill="${u("wgRed")}"/><path d="M32 44v18M21 53h22" stroke="#ffd23f" stroke-width="3.4"/>`),
  rocket: svg(`<path class="wd-flame" d="M24 46q8 24 8 17t8-17z" fill="${u("wgFire")}"/><path d="M32 2c13 11 13 30 8 43H24C19 32 19 13 32 2z" fill="${u("wgSnow")}" stroke="#4f9be6" stroke-width="2"/><path d="M24 11q8-7 16 0L32 2z" fill="${u("wgRed")}"/><circle cx="32" cy="23" r="7" fill="${u("wgBallBlue")}" stroke="#ffd23f" stroke-width="2.4"/><path d="M23 32L11 49l13-5zM41 32l12 17-13-5z" fill="${u("wgRed")}"/>`),
  orange: svg(`<circle cx="32" cy="35" r="24" fill="${u("wgOrange")}"/><path d="M32 11q3-10 15-9-1 12-15 9z" fill="${u("wgGreen")}"/><path d="M32 12q-2-6-7-7" stroke="#7c4a22" stroke-width="2.4" fill="none"/>${shine(22, 25, 8, 5)}<g fill="#c95a08"><circle cx="40" cy="45" r="1.2"/><circle cx="33" cy="51" r="1.2"/><circle cx="46" cy="36" r="1.2"/><circle cx="24" cy="47" r="1.2"/></g><g fill="#6f3f18"><circle cx="25" cy="34" r="2.4"/><circle cx="32" cy="29" r="2.4"/><circle cx="39" cy="34" r="2.4"/></g>`),
  candle: svg(`<circle cx="32" cy="14" r="15" fill="#ffd86b" opacity=".35"/><path class="wd-flame" d="M32 2c9 10 8 19 0 21-8-2-9-11 0-21z" fill="${u("wgFire")}"/><path d="M32 12c3 5 3 8 0 9-3-1-3-4 0-9z" fill="#fff"/><path d="M32 22v5" stroke="#3a2414" stroke-width="2"/><rect x="21" y="26" width="22" height="30" rx="4" fill="${u("wgRed")}"/><path d="M21 31q4 2 4 9t4 0q2-4 5 0t5-2 4-7v-1q-11-7-22 0z" fill="#fff"/><ellipse cx="32" cy="57" rx="22" ry="6" fill="${u("wgGold")}"/><path d="M12 55q8-10 18 0-10 6-18 0zM52 55q-8-10-18 0 10 6 18 0z" fill="${u("wgGreen")}"/>`),
  robin: svg(`<path d="M10 30L1 24l4 18 12-4z" fill="#3b4a60"/><ellipse cx="31" cy="37" rx="21" ry="18" fill="${u("wgDark")}"/><ellipse cx="39" cy="42" rx="16" ry="13" fill="${u("wgRed")}"/><circle cx="43" cy="23" r="14" fill="#1f2a3b"/><circle cx="48" cy="20" r="4" fill="#fff"/><circle cx="49" cy="20" r="2.2" fill="#111"/><path d="M55 23l9 3-10 5z" fill="${u("wgOrange")}"/><path class="wd-flap" d="M17 29q17-9 26 9-18 8-26-9z" fill="#8fa3bd"/><path d="M27 53v8m-4 0h8M39 53v8m-4 0h8" stroke="#a8621f" stroke-width="2.4" stroke-linecap="round"/>`),

  // ---------- carriers (drawn facing right) ----------
  sleigh: svg(
    `<path d="M92 62Q170 44 232 52M168 58Q210 56 312 46" stroke="#c9a23a" stroke-width="2.4" fill="none"/>${reindeer(150, 40)}${reindeer(236, 30)}${reindeer(322, 22, true)}<path d="M12 40c-6 36 14 46 42 46h34c16 0 22-16 18-30l-30 4c-6-20-22-28-28-12z" fill="${u("wgRed")}"/><path d="M16 46c-2 24 14 32 38 32h34q10 0 14-10" stroke="#ffd23f" stroke-width="3" fill="none"/><path d="M2 96h92q20 0 16-18M28 86l-4 10M80 86l4 10" stroke="${u("wgGold")}" stroke-width="6" fill="none" stroke-linecap="round"/><g transform="translate(14 24)"><rect x="-6" y="0" width="22" height="22" rx="4" fill="${u("wgGreen")}" transform="rotate(-14)"/><rect x="6" y="-10" width="18" height="18" rx="4" fill="${u("wgBlue")}" transform="rotate(12 15 0)"/></g>${santa(58, 40)}`,
    "0 0 404 104"
  ),
  train: svg(
    `<g>${[0, 74, 148]
      .map(
        (x, i) =>
          `<g transform="translate(${x} 0)"><rect x="4" y="52" width="66" height="34" rx="6" fill="${u(["wgBlue", "wgGreen", "wgPurple"][i])}"/><rect x="4" y="52" width="66" height="8" rx="4" fill="#fff" opacity=".85"/><rect x="12" y="66" width="50" height="4" fill="#ffd23f"/><g transform="translate(10 24) scale(.46)"><rect x="9" y="27" width="46" height="32" rx="4" fill="${u("wgRed")}"/><rect x="27" y="27" width="10" height="32" fill="#ffd23f"/></g><g transform="translate(38 20) scale(.52)"><rect x="9" y="27" width="46" height="32" rx="4" fill="${u("wgGold")}"/><rect x="27" y="27" width="10" height="32" fill="#c22b34"/></g><circle cx="20" cy="90" r="10" fill="${u("wgDark")}"/><circle cx="54" cy="90" r="10" fill="${u("wgDark")}"/><circle cx="20" cy="90" r="4" fill="#ffd23f"/><circle cx="54" cy="90" r="4" fill="#ffd23f"/><path d="M70 74h8" stroke="#1b2739" stroke-width="4"/></g>`
      )
      .join("")}</g><g transform="translate(226 0)"><rect x="0" y="22" width="46" height="64" rx="6" fill="${u("wgRed")}"/><rect x="-4" y="16" width="54" height="10" rx="5" fill="#fff"/><rect x="9" y="34" width="28" height="24" rx="5" fill="#ffe9a0"/>${santa(21, 52)}<path d="M46 46h44a22 22 0 0 1 22 22v18H46z" fill="${u("wgRed")}"/><rect x="58" y="46" width="6" height="40" fill="#ffd23f"/><rect x="80" y="46" width="6" height="40" fill="#ffd23f"/><path d="M84 46l-4-26h24l-4 26z" fill="${u("wgDark")}"/><rect x="76" y="14" width="32" height="9" rx="4" fill="#ffd23f"/><circle cx="108" cy="62" r="7" fill="#fff3b0"/><path d="M112 70l18 20H104z" fill="${u("wgGold")}"/><circle cx="14" cy="88" r="13" fill="${u("wgDark")}"/><circle cx="56" cy="90" r="10" fill="${u("wgDark")}"/><circle cx="88" cy="90" r="10" fill="${u("wgDark")}"/><g fill="#ffd23f"><circle cx="14" cy="88" r="5"/><circle cx="56" cy="90" r="4"/><circle cx="88" cy="90" r="4"/></g></g>`,
    "0 0 358 104"
  ),
  rudolf: svg(reindeer(24, 40, true), "0 0 116 110"),
  skater: svg(
    `<g transform="rotate(14 40 50)"><ellipse cx="40" cy="46" rx="24" ry="32" fill="${u("wgDark")}"/><ellipse cx="46" cy="54" rx="15" ry="22" fill="#fff"/><circle cx="50" cy="28" r="6" fill="#fff"/><circle cx="52" cy="28" r="3" fill="#141c29"/><path d="M60 32l16 5-16 7z" fill="${u("wgOrange")}"/><path d="M26 42Q4 46 2 32q18-4 28 4z" fill="#1b2739"/><path d="M18 44q22 20 48 2l-2 10q-20 16-44 0z" fill="${u("wgRed")}"/><path d="M20 48L-2 62l6 8 20-12z" fill="${u("wgRed")}"/><path d="M26 16q10-18 30-6l-2 8q-14-8-28-2z" fill="${u("wgGreen")}"/><circle cx="24" cy="10" r="7" fill="#fff"/></g><path d="M28 78l-12 12M50 80l14 8" stroke="${u("wgOrange")}" stroke-width="8" stroke-linecap="round"/><path d="M4 96h28q6 0 6-5M50 96h30q6 0 6-5" stroke="#7d93b3" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    "-4 -4 96 104"
  ),
  balloon: svg(
    `<path d="M50 4C10 4 0 46 26 76l12 16h24l12-16C100 46 90 4 50 4z" fill="${u("wgRed")}"/><path d="M50 4C30 22 30 62 42 92h16c12-30 12-70-8-88z" fill="#fff"/><path d="M50 4c-7 24-7 62-3 88h6c4-26 4-64-3-88z" fill="${u("wgGreen")}"/><path d="M12 42q38 16 76 0" stroke="#ffd23f" stroke-width="5" fill="none"/>${shine(28, 26, 8, 16, 30)}<path d="M40 92l3 22M60 92l-3 22" stroke="#46607f" stroke-width="2"/><rect x="34" y="112" width="32" height="24" rx="5" fill="${u("wgWood")}"/><path d="M34 120h32M34 128h32" stroke="#6f3f18" stroke-width="1.6"/>${santa(48, 108)}`,
    "0 0 100 138"
  ),
  plane: svg(
    `<g><rect x="2" y="26" width="96" height="32" rx="5" fill="#fff" stroke="#c22b34" stroke-width="3"/><text x="50" y="48" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="17" fill="#c22b34">LOSUJĘ!</text><path d="M98 42h38" stroke="#46607f" stroke-width="2"/></g><path d="M136 34h62q30 2 32 14-6 14-34 14h-48z" fill="${u("wgBlue")}"/><path d="M140 34l-12-24h18l22 24z" fill="${u("wgRed")}"/><path d="M168 52l-24 34h22l34-34z" fill="#1f56a8"/><g fill="#eaf8ff"><circle cx="172" cy="43" r="4"/><circle cx="186" cy="43" r="4"/></g><path d="M202 36q16 1 20 10h-24z" fill="#eaf8ff"/>${santa(204, 34)}<g class="wd-prop"><ellipse cx="232" cy="48" rx="4" ry="26" fill="#1b2739" opacity=".55"/></g>`,
    "0 0 240 90"
  ),
  sled: svg(
    `<path d="M14 66h88q22 0 18-22" stroke="${u("wgGold")}" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="16" y="52" width="88" height="11" rx="5" fill="${u("wgWood")}"/><path d="M32 63v3M86 63v3" stroke="#6f3f18" stroke-width="6"/><path d="M38 28h32l10 26H34z" fill="${u("wgBlue")}"/><path d="M66 34l24 12" stroke="#2461b8" stroke-width="10" stroke-linecap="round"/><path d="M76 52l24-2" stroke="#1b2739" stroke-width="10" stroke-linecap="round"/><circle cx="56" cy="18" r="15" fill="#ffd3b4"/><path d="M40 14q10-28 34 0z" fill="${u("wgRed")}"/><rect x="39" y="10" width="36" height="8" rx="4" fill="#fff"/><circle cx="57" cy="-7" r="7" fill="#fff"/><g fill="#222"><circle cx="55" cy="20" r="2"/><circle cx="65" cy="20" r="2"/></g><path d="M54 26q5 5 11 0" stroke="#8a2a20" stroke-width="2" fill="none"/><path d="M42 30q14 10 28 0l-2 8q-12 8-24 0zM42 34L14 28l2 10 26 4z" fill="${u("wgGreen")}"/>`,
    "0 -16 128 90"
  ),
  bear: svg(
    `<g class="wd-legs-a" fill="${u("wgSnow")}" stroke="#9fc3e6" stroke-width="2"><rect x="30" y="66" width="18" height="32" rx="8"/><rect x="90" y="66" width="18" height="32" rx="8"/></g><ellipse cx="72" cy="56" rx="52" ry="33" fill="${u("wgSnow")}" stroke="#9fc3e6" stroke-width="2.4"/><g class="wd-legs-b" fill="${u("wgSnow")}" stroke="#9fc3e6" stroke-width="2"><rect x="52" y="68" width="18" height="32" rx="8"/><rect x="110" y="64" width="18" height="34" rx="8"/></g><circle cx="128" cy="42" r="25" fill="${u("wgSnow")}" stroke="#9fc3e6" stroke-width="2.4"/><g fill="#fff" stroke="#9fc3e6" stroke-width="2.4"><circle cx="114" cy="20" r="8"/><circle cx="140" cy="21" r="8"/></g><ellipse cx="144" cy="51" rx="13" ry="10" fill="#e8f3fd"/><ellipse cx="152" cy="47" rx="6" ry="5" fill="#222"/><circle cx="131" cy="37" r="3.4" fill="#222"/><path d="M140 57q5 3 9 0" stroke="#222" stroke-width="2" fill="none"/><path d="M104 58q18 18 42 6l-2 12q-20 12-40-4z" fill="${u("wgRed")}"/><path d="M108 62l-12 30 13 3 9-28z" fill="${u("wgRed")}"/>`,
    "0 0 164 102"
  ),
  fox: svg(
    `<path class="wd-tail" d="M40 56C8 68-6 42 8 20c6 18 22 14 40 22z" fill="${u("wgOrange")}"/><path d="M8 20q-2 10 6 17l8-9z" fill="#fff"/><g class="wd-legs-a" stroke="#8a3a08" stroke-width="7" stroke-linecap="round" fill="none"><path d="M46 68L32 86"/><path d="M82 70l16 16"/></g><ellipse cx="66" cy="58" rx="34" ry="18" fill="${u("wgOrange")}"/><g class="wd-legs-b" stroke="#a8480c" stroke-width="7" stroke-linecap="round" fill="none"><path d="M54 70l-2 18"/><path d="M76 70l6 18"/></g><path d="M88 50L92 14l16 18 18-18 4 34-20 20z" fill="${u("wgOrange")}"/><path d="M96 48q14 4 30-2l-12 20z" fill="#fff"/><circle cx="102" cy="40" r="3.2" fill="#222"/><circle cx="118" cy="39" r="3.2" fill="#222"/><circle cx="113" cy="62" r="4.4" fill="#222"/><path d="M86 56q8 14 24 14" stroke="${u("wgGreen")}" stroke-width="7" fill="none"/>`,
    "0 0 134 94"
  ),
  snowmobile: svg(
    `<rect x="10" y="66" width="80" height="20" rx="10" fill="${u("wgDark")}"/><g fill="#7d93b3"><circle cx="22" cy="76" r="6"/><circle cx="44" cy="76" r="6"/><circle cx="66" cy="76" r="6"/><circle cx="80" cy="76" r="6"/></g><path d="M12 56h78l22-24 34 20q8 14-8 18H24z" fill="${u("wgRed")}"/><path d="M20 62h110" stroke="#fff" stroke-width="3"/><path d="M110 86h40q20 0 16-16M122 70v16" stroke="#8fa6c4" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M114 32l18-14" stroke="#1b2739" stroke-width="6" stroke-linecap="round"/><path d="M50 36h32l36 6-6 12-34-6 2 20H56z" fill="${u("wgBlue")}"/><circle cx="72" cy="20" r="17" fill="${u("wgBallRed")}"/><path d="M76 13h14v11H76z" fill="${u("wgIce")}"/><path d="M58 32q-18-4-30 6l4 8q14-10 28-4z" fill="${u("wgGreen")}"/><circle cx="142" cy="52" r="5" fill="#fff3b0"/>`,
    "0 0 172 92"
  ),
  comet: svg(
    `<path d="M2 6L140 34v26z" fill="${u("wgGold")}" opacity=".35"/><path d="M30 34l112 8v12z" fill="#fff" opacity=".75"/><path d="M20 62l122-12-4 12z" fill="#8fd0ff" opacity=".55"/><circle cx="148" cy="46" r="34" fill="#ffe680" opacity=".35"/><path d="M148 16l9 20 22 3-16 15 4 22-19-11-19 11 4-22-16-15 22-3z" fill="${u("wgGold")}" stroke="#c98a0a" stroke-width="2.4" stroke-linejoin="round"/><g fill="#5a3a06"><circle cx="142" cy="46" r="3"/><circle cx="154" cy="46" r="3"/></g><path d="M141 54q7 6 14 0" stroke="#5a3a06" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    "0 0 184 82"
  ),
  plow: svg(
    `<circle cx="36" cy="82" r="17" fill="${u("wgDark")}"/><circle cx="92" cy="82" r="17" fill="${u("wgDark")}"/><rect x="12" y="32" width="96" height="42" rx="8" fill="${u("wgGold")}"/><path d="M50 8h36l18 28H50z" fill="${u("wgGold")}"/><path d="M57 14h25l12 20H57z" fill="${u("wgIce")}"/>${santa(72, 30)}<g stroke="#1b2739" stroke-width="5"><path d="M16 60l10-10M32 62l12-12M50 62l12-12"/></g><g fill="#8fa6c4"><circle cx="36" cy="82" r="7"/><circle cx="92" cy="82" r="7"/></g><rect class="wd-flame" x="60" y="-2" width="16" height="11" rx="5" fill="#ff8a1f"/><path d="M106 54h14" stroke="#1b2739" stroke-width="6"/><path d="M118 36l30-10q16 36 6 74l-36-8z" fill="${u("wgRed")}"/><path d="M148 100q26-4 26-20-12 6-18-4 14-10 2-18 4 12-8 16z" fill="${u("wgSnow")}"/>`,
    "0 -4 178 106"
  ),
  cloud: svg(
    `<path d="M30 66a26 26 0 0 1 2-52 36 36 0 0 1 66-4 28 28 0 0 1 22 54 16 16 0 0 1-6 2z" fill="${u("wgSnow")}" stroke="#9fc3e6" stroke-width="2.4"/><g fill="#27384d"><circle cx="60" cy="40" r="4.4"/><circle cx="90" cy="40" r="4.4"/></g><path d="M64 51q11 10 22 0" stroke="#27384d" stroke-width="3.4" fill="none" stroke-linecap="round"/><g fill="#ffb3c1" opacity=".75"><circle cx="48" cy="50" r="7"/><circle cx="102" cy="50" r="7"/></g>`,
    "0 -6 150 80"
  ),
  sun: svg(
    `<g class="wd-spin" stroke="${u("wgGold")}" stroke-width="6" stroke-linecap="round"><path d="M50 4v14M50 82v14M4 50h14M82 50h14M17 17l10 10M73 73l10 10M83 17L73 27M27 73L17 83"/></g><circle cx="50" cy="50" r="27" fill="${u("wgGold")}" stroke="#d08a0a" stroke-width="2"/><g fill="#6f3f18"><circle cx="41" cy="45" r="3.6"/><circle cx="59" cy="45" r="3.6"/></g><path d="M39 57q11 11 22 0" stroke="#6f3f18" stroke-width="3.4" fill="none" stroke-linecap="round"/><g fill="#ff8a65" opacity=".7"><circle cx="34" cy="56" r="5"/><circle cx="66" cy="56" r="5"/></g>`,
    "0 0 100 100"
  ),
  tree: svg(
    `<rect x="44" y="112" width="12" height="18" fill="${u("wgWood")}"/><path d="M50 16L76 52H64l24 34H70l24 32H6l24-32H12l24-34H24z" fill="${u("wgGreen")}" stroke="#0f5a3a" stroke-width="2" stroke-linejoin="round"/><g stroke="#ffd23f" stroke-width="2.6" fill="none"><path d="M36 48q14 12 30 0M26 80q24 20 50-2M18 108q30 20 64-4"/></g><g><circle cx="42" cy="40" r="5" fill="${u("wgBallRed")}"/><circle cx="60" cy="66" r="6" fill="${u("wgBallBlue")}"/><circle cx="34" cy="72" r="5" fill="${u("wgBallGold")}"/><circle cx="48" cy="98" r="6" fill="${u("wgBallRed")}"/><circle cx="72" cy="104" r="5" fill="${u("wgBallGold")}"/><circle cx="28" cy="100" r="5" fill="${u("wgBallBlue")}"/></g><path d="M50 0l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="${u("wgGold")}" stroke="#c98a0a" stroke-width="1.6"/><ellipse cx="50" cy="130" rx="44" ry="7" fill="${u("wgSnow")}"/>`,
    "0 -4 100 144"
  ),
  bow: svg(`<path d="M28 34L16 60l12-4 6 8 4-30zM36 34l12 26-12-4-6 8-4-30z" fill="${u("wgGold")}"/><path d="M32 28C18 4 0 18 10 30c-10 10 4 20 22 2 18 18 32 8 22-2 10-12-8-26-22-2z" fill="${u("wgGold")}" stroke="#a86a0a" stroke-width="2"/><circle cx="32" cy="30" r="7.5" fill="#f4b92a" stroke="#a86a0a" stroke-width="1.6"/>`),
  wand: svg(`<path d="M8 58L40 24" stroke="${u("wgPurple")}" stroke-width="8" stroke-linecap="round"/><path d="M14 52l6 6M24 41l6 6" stroke="#ffd23f" stroke-width="3"/><path d="M45 2l5 12 13 4-13 5-5 12-5-12-13-5 13-4z" fill="${u("wgGold")}" stroke="#c98a0a" stroke-width="1.6"/>`),
};

// ---------- Table skins: what a table looks like before it is revealed ----------
// Drawn inside the desk's own 74×68 SVG, clipped to the trapezoid.

const flakeAt = (x, y, s, color = "#fff", w = 4) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round">${flakeShape(0)}</g>`;

const skin = (base, deco, edge) =>
  `<g clip-path="url(#wd-clip)"><rect x="-4" y="-4" width="82" height="76" fill="${base}"/>${deco}<rect x="-4" y="-4" width="82" height="20" fill="#fff" opacity=".18"/></g><polygon points="18,0 56,0 74,68 0,68" fill="none" stroke="${edge}" stroke-width="4" stroke-linejoin="round"/>`;

export const SKINS = {
  frost: {
    html: skin(u("wgIce"), flakeAt(37, 36, 0.62, "#3f8fdc", 5) + flakeAt(12, 56, 0.3, "#fff", 6) + flakeAt(62, 14, 0.3, "#fff", 6) + flakeAt(60, 58, 0.22, "#fff", 6), "#5aa7e8"),
    bits: ["#ffffff", "#cdeaff", "#7cc0f2"],
  },
  snow: {
    html: skin(u("wgSnow"), `<path d="M-4 40q14-12 26-2t26-4 30 2v40H-4z" fill="#fff"/><path d="M-4 52q18-10 34 0t48-4v24H-4z" fill="#dceefd"/>` + flakeAt(37, 24, 0.45, "#6fb0e8", 5), "#9fc9ee"),
    bits: ["#ffffff", "#e3f1fd", "#bfdcf5"],
  },
  ice: {
    html: skin(u("wgIce"), `<path d="M-4 30L30 -4h14L-4 44zM20 72L74 18v18L38 72z" fill="#fff" opacity=".55"/><path d="M10 68l14-22 8 12M52 0l-6 18 12 8" stroke="#4f9be6" stroke-width="2" fill="none"/>`, "#4f9be6"),
    bits: ["#eaf8ff", "#9fd2f7", "#4f9be6"],
  },
  giftRed: {
    html: skin(u("wgRed"), `<rect x="31" y="-4" width="12" height="76" fill="${u("wgGold")}"/><rect x="-4" y="30" width="82" height="11" fill="${u("wgGold")}"/><g transform="translate(19 14) scale(.56)"><path d="M32 30C18 6 0 20 10 32c-10 10 4 20 22 2 18 18 32 8 22-2 10-12-8-26-22-2z" fill="#ffe680" stroke="#a86a0a" stroke-width="3"/><circle cx="32" cy="32" r="8" fill="#f4b92a"/></g>`, "#8f1b26"),
    bits: ["#ff6b5e", "#ffd23f", "#ffffff"],
  },
  giftGreen: {
    html: skin(u("wgGreen"), `<g fill="#fff" opacity=".35"><circle cx="12" cy="14" r="4"/><circle cx="58" cy="20" r="4"/><circle cx="18" cy="52" r="4"/><circle cx="60" cy="54" r="4"/></g><rect x="31" y="-4" width="12" height="76" fill="${u("wgRed")}"/><rect x="-4" y="30" width="82" height="11" fill="${u("wgRed")}"/><g transform="translate(19 14) scale(.56)"><path d="M32 30C18 6 0 20 10 32c-10 10 4 20 22 2 18 18 32 8 22-2 10-12-8-26-22-2z" fill="#ff6b5e" stroke="#8f1b26" stroke-width="3"/></g>`, "#0f5a3a"),
    bits: ["#4cc98a", "#ff6b5e", "#ffd23f"],
  },
  pine: {
    html: skin(u("wgGreen"), `<path d="M37 8L50 28h-7l12 17H45l12 17H17l12-17H19l12-17h-7z" fill="#0f5a3a"/><circle cx="34" cy="27" r="3" fill="#ff6b5e"/><circle cx="43" cy="42" r="3" fill="#ffd23f"/><circle cx="30" cy="53" r="3" fill="#6cbcff"/><path d="M37 2l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#ffe680"/>`, "#ffd23f"),
    bits: ["#4cc98a", "#ffd23f", "#ff6b5e"],
  },
  cookie: {
    html: skin(u("wgWood"), `<path d="M-4 14q8 8 15 0t15 0 15 0 15 0 22 2V-4H-4z" fill="#fff"/><path d="M-4 58q8-8 15 0t15 0 15 0 15 0 22-2v16H-4z" fill="#fff"/><circle cx="26" cy="36" r="5" fill="#e0303c"/><circle cx="48" cy="36" r="5" fill="#2fae6c"/><circle cx="37" cy="44" r="4" fill="#ffd23f"/>`, "#6f3f18"),
    bits: ["#c98a4f", "#ffffff", "#e3b98a"],
  },
  candy: {
    html: skin("#fff", [-40, -20, 0, 20, 40, 60].map((x) => `<path d="M${x} 72L${x + 44} -4h11L${x + 11} 72z" fill="${u("wgRed")}"/>`).join(""), "#b8232f"),
    bits: ["#ff6b5e", "#ffffff", "#ffb3b3"],
  },
  gold: {
    html: skin(u("wgGold"), `<path d="M-4 24L28 -4h12L-4 36zM34 72L74 32v14L48 72z" fill="#fff" opacity=".6"/>` + flakeAt(37, 36, 0.5, "#c98a0a", 5), "#c98a0a"),
    bits: ["#ffe680", "#ffb01f", "#ffffff"],
  },
  cocoa: {
    html: skin(u("wgWood"), `<path d="M-4 18q20 14 40 0t42 0V-4H-4z" fill="#f4e3d0"/><g fill="#fff"><rect x="18" y="32" width="15" height="13" rx="5" transform="rotate(-14 25 38)"/><rect x="40" y="36" width="15" height="13" rx="5" transform="rotate(12 47 42)"/><rect x="28" y="50" width="14" height="12" rx="5"/></g>`, "#6f3f18"),
    bits: ["#c98a4f", "#ffffff", "#7c4a22"],
  },
  violet: {
    html: skin(u("wgPurple"), flakeAt(20, 22, 0.28, "#ffe680", 7) + flakeAt(52, 46, 0.36, "#fff", 6) + `<g fill="#ffe680"><circle cx="50" cy="16" r="2.6"/><circle cx="18" cy="52" r="2.2"/><circle cx="36" cy="36" r="3.4"/></g>`, "#4a2790"),
    bits: ["#b794ff", "#ffe680", "#ffffff"],
  },
  blue: {
    html: skin(u("wgBlue"), `<path d="M-4 50q18-14 34 0t48-2v24H-4z" fill="#fff"/><g fill="#fff"><circle cx="16" cy="16" r="2.4"/><circle cx="54" cy="24" r="3"/><circle cx="32" cy="32" r="2"/><circle cx="62" cy="8" r="2"/></g>`, "#1f56a8"),
    bits: ["#6cbcff", "#ffffff", "#cdeaff"],
  },
  door: {
    html: skin(u("wgRed"), `<rect x="12" y="8" width="50" height="54" rx="7" fill="#8f1b26" opacity=".35"/><rect x="15" y="11" width="44" height="48" rx="6" fill="none" stroke="#ffd23f" stroke-width="3"/><circle cx="53" cy="36" r="3.6" fill="#ffd23f"/>`, "#ffd23f"),
    bits: ["#ff6b5e", "#ffd23f", "#ffffff"],
  },
};
