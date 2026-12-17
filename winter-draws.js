// 50 winter seat-draw animations. One is picked for every "Losuj miejsca" of a
// class that has watched the pigeon (see animateShuffle in script.js). The pick
// works like a shuffled deck: all 50 come up before any of them repeats.
//
// Four families:
//   toss    – something flies / falls / rolls onto every table and reveals it
//   carry   – a vehicle or animal crosses the screen; tables open as it passes
//   wave    – a front (aurora, blizzard, sun…) sweeps the room
//   local   – the tables themselves do the trick (ice blocks, presents, reels…)
// Everything is timed with setTimeout (never with "finished" events), so a draw
// always ends, even in a background tab.

const BAG_KEY = "random-seat-navigo-winter-bag";

// ---------- Sprites (64×64 unless noted) ----------

const svg = (body, box = "0 0 64 64") => `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;

const ARMS = (stroke) =>
  `<g stroke="${stroke}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M32 6v52M9.5 19l45 26M9.5 45l45-26"/><path d="M25 10l7 7 7-7M25 54l7-7 7 7M9 28l10-3-2-10M55 28l-10-3 2-10M9 36l10 3-2 10M55 36l-10 3 2 10"/></g>`;

const SPRITES = {
  snowball: svg(`<circle cx="32" cy="32" r="22" fill="#fff" stroke="#a9cdf0" stroke-width="3"/><circle cx="25" cy="25" r="6" fill="#e3f1fd"/>`),
  flake: svg(ARMS("#4f9be6")),
  gift: svg(`<rect x="10" y="26" width="44" height="32" rx="4" fill="#e0524a"/><rect x="7" y="18" width="50" height="12" rx="3" fill="#f26b62"/><rect x="28" y="18" width="8" height="40" fill="#ffd45c"/><path d="M32 18c-4-12-20-10-12 0M32 18c4-12 20-10 12 0" fill="none" stroke="#ffd45c" stroke-width="5" stroke-linecap="round"/>`),
  bauble: svg(`<rect x="27" y="6" width="10" height="9" rx="2" fill="#c9a23a"/><circle cx="32" cy="38" r="23" fill="#d6456b"/><path d="M10 34q22 12 44 0M12 46q20 10 40 0" stroke="#ffe08a" stroke-width="3.5" fill="none"/><circle cx="23" cy="29" r="5" fill="#fff" opacity=".65"/>`),
  candycane: svg(`<path d="M24 58V22a12 12 0 0 1 24 0v6" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M24 58V22a12 12 0 0 1 24 0v6" fill="none" stroke="#e0524a" stroke-width="11" stroke-linecap="round" stroke-dasharray="8 9"/>`),
  bell: svg(`<circle cx="32" cy="54" r="6" fill="#b98a1c"/><path d="M10 48c8-6 6-14 8-24 2-20 26-20 28 0 2 10 0 18 8 24z" fill="#f4c43d" stroke="#b98a1c" stroke-width="3" stroke-linejoin="round"/><path d="M24 18q-4 8-3 18" stroke="#fff3b8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M22 6l10 6 10-6v12l-10-6-10 6z" fill="#d6456b"/>`),
  gingerbread: svg(`<g fill="#b9773d" stroke="#8a5424" stroke-width="2.5"><circle cx="32" cy="15" r="11"/><path d="M22 25h20l14 6-4 9-11-3 1 8 9 14-9 5-10-14-10 14-9-5 9-14 1-8-11 3-4-9z"/></g><circle cx="28" cy="13" r="2" fill="#fff"/><circle cx="36" cy="13" r="2" fill="#fff"/><path d="M27 19q5 4 10 0" stroke="#fff" stroke-width="2" fill="none"/><circle cx="32" cy="31" r="2.5" fill="#e0524a"/><circle cx="32" cy="39" r="2.5" fill="#4caf7a"/>`),
  stocking: svg(`<path d="M22 8h22v28c0 4 0 6-3 9l-12 11c-8 7-22-4-13-14l6-7z" fill="#e0524a"/><rect x="19" y="6" width="28" height="11" rx="5" fill="#fff"/><path d="M14 44q8 0 10 12" stroke="#ffd45c" stroke-width="5" fill="none"/>`),
  santahat: svg(`<path d="M8 48C14 22 34 6 52 20c5 4 6 12 4 18-4-8-8-10-12-8l4 18z" fill="#e0524a"/><rect x="6" y="44" width="46" height="13" rx="6.5" fill="#fff"/><circle cx="55" cy="40" r="7" fill="#fff" stroke="#cfe3f7" stroke-width="2"/>`),
  mug: svg(`<path d="M46 28h4a9 9 0 0 1 0 18h-4" fill="none" stroke="#d6456b" stroke-width="6"/><path d="M10 22h38v24a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12z" fill="#d6456b"/><ellipse cx="29" cy="23" rx="19" ry="5" fill="#7a4a2b"/><circle cx="24" cy="22" r="4" fill="#fff"/><circle cx="33" cy="23" r="3.5" fill="#fff"/><path d="M22 14q-5-5 0-10M34 14q5-5 0-10" stroke="#b9cfe6" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  star: svg(`<path d="M32 4l8 18 20 2-15 13 5 20-18-11-18 11 5-20L4 24l20-2z" fill="#ffd23f" stroke="#e0a41a" stroke-width="3" stroke-linejoin="round"/>`),
  snowman: svg(`<circle cx="32" cy="46" r="16" fill="#fff" stroke="#a9cdf0" stroke-width="2.5"/><circle cx="32" cy="24" r="11" fill="#fff" stroke="#a9cdf0" stroke-width="2.5"/><rect x="23" y="4" width="18" height="12" rx="2" fill="#2b3648"/><rect x="18" y="14" width="28" height="4" rx="2" fill="#2b3648"/><circle cx="28" cy="23" r="2" fill="#222"/><circle cx="36" cy="23" r="2" fill="#222"/><path d="M32 27l12 3-12 2z" fill="#f08a2a"/><path d="M22 34h20" stroke="#e0524a" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="44" r="2.2" fill="#222"/><circle cx="32" cy="53" r="2.2" fill="#222"/>`),
  penguin: svg(`<ellipse cx="24" cy="59" rx="8" ry="3.5" fill="#f5a623"/><ellipse cx="40" cy="59" rx="8" ry="3.5" fill="#f5a623"/><ellipse cx="32" cy="34" rx="21" ry="27" fill="#27384d"/><ellipse cx="32" cy="41" rx="13" ry="19" fill="#fff"/><circle cx="26" cy="22" r="3.4" fill="#fff"/><circle cx="38" cy="22" r="3.4" fill="#fff"/><circle cx="26" cy="22" r="1.7" fill="#111"/><circle cx="38" cy="22" r="1.7" fill="#111"/><path d="M27 28h10l-5 7z" fill="#f5a623"/><path d="M13 30l-8 16 11-5zM51 30l8 16-11-5z" fill="#27384d"/>`),
  mitten: svg(`<path d="M20 58V34c-12-2-14-18-4-18 5 0 6 6 8 8V16c0-14 28-14 28 0v42z" fill="#e0524a"/><rect x="17" y="48" width="38" height="12" rx="4" fill="#fff"/><path d="M36 20v16M28 28h16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
  lantern: svg(`<path d="M24 12a8 8 0 0 1 16 0" fill="none" stroke="#8a5424" stroke-width="4"/><path d="M18 16h28l6 10v22l-6 10H18l-6-10V26z" fill="#ffcf5c" stroke="#c4562f" stroke-width="4"/><path d="M32 26c8 10 6 18 0 20-6-2-8-10 0-20z" fill="#f08a2a"/>`),
  owl: svg(`<ellipse cx="32" cy="36" rx="20" ry="24" fill="#fff" stroke="#b7c6d8" stroke-width="3"/><path d="M13 16l8 4M51 16l-8 4" stroke="#b7c6d8" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="28" r="8" fill="#ffd23f"/><circle cx="40" cy="28" r="8" fill="#ffd23f"/><circle cx="24" cy="28" r="3.5" fill="#222"/><circle cx="40" cy="28" r="3.5" fill="#222"/><path d="M28 35h8l-4 7z" fill="#f08a2a"/><path d="M22 46l4 3 4-3 4 3 4-3 4 3" stroke="#b7c6d8" stroke-width="2.5" fill="none"/>`),
  icicle: svg(`<path d="M14 4h36l-8 24-5-6-5 40-6-36-5 8z" fill="#cdeaff" stroke="#6fb0e8" stroke-width="3" stroke-linejoin="round"/><path d="M23 10l4 16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
  globe: svg(`<circle cx="32" cy="29" r="24" fill="#dff1ff" stroke="#6fb0e8" stroke-width="3"/><path d="M32 16l-10 16h5l-8 12h26l-8-12h5z" fill="#3f9d6a"/><path d="M11 36q21-8 42 0-6 18-21 17T11 36z" fill="#fff"/><path d="M16 52h32l4 10H12z" fill="#a9683a"/><circle cx="22" cy="18" r="2" fill="#fff"/><circle cx="43" cy="22" r="2.5" fill="#fff"/>`),
  parachute: svg(`<path d="M6 26C10 -2 54 -2 58 26c-8-6-18-6-26 0-8-6-18-6-26 0z" fill="#4f9be6"/><path d="M6 26l22 20M58 26L36 46M32 26v20" stroke="#5a6b80" stroke-width="1.8"/><rect x="22" y="44" width="20" height="17" rx="2" fill="#e0524a"/><path d="M32 44v17M22 52h20" stroke="#ffd45c" stroke-width="3"/>`),
  rocket: svg(`<path d="M32 4c12 10 12 28 8 40H24C20 32 20 14 32 4z" fill="#eef6ff" stroke="#4f9be6" stroke-width="3"/><circle cx="32" cy="23" r="6" fill="#4f9be6"/><path d="M24 34L14 50l11-4zM40 34l10 16-11-4z" fill="#e0524a"/><path d="M26 46q6 18 6 16t6-16z" fill="#ffb01f"/>`),
  orange: svg(`<circle cx="32" cy="36" r="23" fill="#f79a2a"/><path d="M32 13q2-9 12-9 0 10-12 9z" fill="#3f9d6a"/><circle cx="24" cy="30" r="5" fill="#ffc474"/><circle cx="40" cy="44" r="1.5" fill="#d9771a"/><circle cx="32" cy="50" r="1.5" fill="#d9771a"/><circle cx="45" cy="33" r="1.5" fill="#d9771a"/>`),
  candle: svg(`<path d="M32 4c9 10 8 18 0 20-8-2-9-10 0-20z" fill="#ffb01f"/><path d="M32 12c4 5 3 9 0 10-3-1-4-5 0-10z" fill="#fff1a8"/><rect x="22" y="24" width="20" height="34" rx="3" fill="#e0524a"/><path d="M22 30q6 8 10 0t10 2v-8H22z" fill="#fff"/><ellipse cx="32" cy="58" rx="20" ry="5" fill="#c9a23a"/>`),
  robin: svg(`<path d="M8 30l14 4-16 8z" fill="#2b3648"/><ellipse cx="32" cy="36" rx="20" ry="17" fill="#3d4d63"/><ellipse cx="39" cy="42" rx="15" ry="12" fill="#e8605a"/><circle cx="44" cy="22" r="12" fill="#222c3a"/><circle cx="47" cy="20" r="2.4" fill="#fff"/><path d="M55 22l8 3-9 4z" fill="#f5a623"/><path d="M18 30q14-4 20 10-16 4-20-10z" fill="#8fa3bd"/><path d="M28 52v8M38 52v8" stroke="#8a5424" stroke-width="3"/>`),
  calendar: svg(`<rect x="8" y="12" width="48" height="46" rx="6" fill="#fff" stroke="#d6456b" stroke-width="4"/><path d="M8 26h48" stroke="#d6456b" stroke-width="6"/><path d="M20 6v12M44 6v12" stroke="#2b3648" stroke-width="5" stroke-linecap="round"/><path d="M32 31l4 9 10 1-8 6 3 10-9-5-9 5 3-10-8-6 10-1z" fill="#ffd23f"/>`),
  wand: svg(`<path d="M10 56L40 24" stroke="#5a3b8c" stroke-width="7" stroke-linecap="round"/><path d="M44 4l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#ffd23f" stroke="#e0a41a" stroke-width="2"/>`),
  bow: svg(`<path d="M32 30C18 8 4 20 12 32c-8 12 6 22 20 2 14 20 28 10 20-2 8-12-6-24-20-2z" fill="#ffd45c" stroke="#e0a41a" stroke-width="2.5"/><circle cx="32" cy="32" r="7" fill="#f4b92a"/><path d="M28 38L18 60M36 38l10 22" stroke="#ffd45c" stroke-width="7"/>`),
  sun: svg(`<g stroke="#ffb01f" stroke-width="5" stroke-linecap="round"><path d="M32 2v10M32 52v10M2 32h10M52 32h10M11 11l7 7M46 46l7 7M53 11l-7 7M18 46l-7 7"/></g><circle cx="32" cy="32" r="15" fill="#ffd23f"/><circle cx="27" cy="29" r="2" fill="#8a5424"/><circle cx="37" cy="29" r="2" fill="#8a5424"/><path d="M26 37q6 5 12 0" stroke="#8a5424" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),

  // ---- carriers, all drawn facing right ----
  sleigh: svg(
    `<g stroke="#8a5424" stroke-width="3" fill="none"><path d="M70 34L132 40"/></g><g><ellipse cx="146" cy="46" rx="18" ry="11" fill="#a86a38"/><circle cx="166" cy="32" r="9" fill="#a86a38"/><circle cx="175" cy="34" r="4" fill="#e0524a"/><path d="M164 24l-6-14M164 24l8-12M160 16l-7-1M169 17l6 0" stroke="#7a4a2b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M136 54l-8 14M144 56l-2 14M154 55l6 14M160 52l12 10" stroke="#7a4a2b" stroke-width="4" stroke-linecap="round"/></g><path d="M14 30c-4 26 12 32 34 32h24c10 0 14-10 12-20l-20 2c-4-14-14-20-20-10z" fill="#d94840"/><path d="M8 70h70q14 0 12-12" stroke="#c9a23a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="46" cy="20" r="10" fill="#ffd9bd"/><path d="M36 18q6-20 24-6l6 14-12-8z" fill="#e0524a"/><circle cx="66" cy="27" r="4" fill="#fff"/><path d="M38 22q8 18 18 2z" fill="#fff"/><circle cx="26" cy="34" r="12" fill="#3f9d6a"/>`,
    "0 0 184 76"
  ),
  plow: svg(
    `<rect x="14" y="20" width="62" height="34" rx="6" fill="#f2b92c"/><path d="M44 8h26l10 26H44z" fill="#f2b92c"/><path d="M50 13h16l7 17H50z" fill="#cdeaff"/><circle cx="34" cy="62" r="13" fill="#2b3648"/><circle cx="70" cy="62" r="13" fill="#2b3648"/><circle cx="34" cy="62" r="5" fill="#9fb0c4"/><circle cx="70" cy="62" r="5" fill="#9fb0c4"/><path d="M82 30l22-8q10 26 4 52l-26-6z" fill="#e0524a"/><rect x="52" y="0" width="12" height="8" rx="3" fill="#ff8a1f"/><path d="M104 74q18-4 18-14-8 4-12-2z" fill="#fff"/>`,
    "0 0 126 78"
  ),
  train: svg(
    `<g fill="#3f9d6a"><rect x="4" y="30" width="46" height="30" rx="5"/></g><rect x="58" y="30" width="46" height="30" rx="5" fill="#4f9be6"/><path d="M114 16h30v44h-30zM144 32h34a14 14 0 0 1 14 14v14h-48z" fill="#d94840"/><rect x="120" y="22" width="18" height="16" rx="3" fill="#ffe59a"/><rect x="164" y="16" width="12" height="18" fill="#2b3648"/><path d="M170 12q-12-4-6-12 8 4 14-2 12 8-8 14z" fill="#e6f1fb"/><g fill="#2b3648"><circle cx="16" cy="64" r="8"/><circle cx="40" cy="64" r="8"/><circle cx="70" cy="64" r="8"/><circle cx="94" cy="64" r="8"/><circle cx="128" cy="62" r="11"/><circle cx="160" cy="64" r="8"/><circle cx="182" cy="64" r="8"/></g><path d="M12 30l6-12h8l4 12M70 30l8-14 8 14" fill="#ffd45c"/><path d="M50 50h8M104 50h10" stroke="#2b3648" stroke-width="4"/>`,
    "0 0 196 74"
  ),
  reindeer: svg(
    `<ellipse cx="46" cy="50" rx="30" ry="18" fill="#a86a38"/><path d="M66 46L80 24" stroke="#a86a38" stroke-width="14" stroke-linecap="round"/><ellipse cx="86" cy="22" rx="14" ry="11" fill="#a86a38"/><circle cx="99" cy="25" r="6" fill="#ff4d40"/><circle cx="86" cy="19" r="2.5" fill="#222"/><path d="M80 12L70 0M76 7l-10 0M88 11l8-11M93 5l9 1" stroke="#7a4a2b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M28 62L14 80M40 66l-2 16M58 66l8 15M70 60l16 14" stroke="#7a4a2b" stroke-width="6" stroke-linecap="round"/><path d="M16 46q-12-4-10-14 10 2 14 8z" fill="#fff"/><path d="M62 40q4 16 16 12" stroke="#3f9d6a" stroke-width="6" fill="none"/>`,
    "0 0 108 86"
  ),
  skater: svg(
    `<ellipse cx="36" cy="36" rx="21" ry="28" fill="#27384d" transform="rotate(14 36 36)"/><ellipse cx="42" cy="42" rx="12" ry="19" fill="#fff" transform="rotate(14 42 42)"/><circle cx="48" cy="22" r="3.5" fill="#fff"/><circle cx="49" cy="22" r="1.8" fill="#111"/><path d="M56 25l12 4-12 5z" fill="#f5a623"/><path d="M20 30Q6 30 2 20q14 0 22 4z" fill="#27384d"/><path d="M28 66l-12 8M42 66l12 8" stroke="#f5a623" stroke-width="6" stroke-linecap="round"/><path d="M6 78h24M46 78h24" stroke="#7d8da3" stroke-width="4" stroke-linecap="round"/><path d="M24 34q16 12 36 2" stroke="#e0524a" stroke-width="7" fill="none"/><path d="M26 36L8 46" stroke="#e0524a" stroke-width="6" stroke-linecap="round"/>`,
    "0 0 74 82"
  ),
  balloon: svg(
    `<path d="M40 4C8 4 2 40 22 62l10 14h16l10-14C78 40 72 4 40 4z" fill="#d94840"/><path d="M40 4C26 20 26 52 34 76h12c8-24 8-56-6-72z" fill="#fff"/><path d="M32 76l2 16M48 76l-2 16" stroke="#5a6b80" stroke-width="2"/><rect x="28" y="90" width="24" height="18" rx="3" fill="#a9683a"/><circle cx="40" cy="87" r="7" fill="#ffd9bd"/><path d="M33 84q7-12 16-2z" fill="#e0524a"/>`,
    "0 0 80 110"
  ),
  plane: svg(
    `<rect x="4" y="24" width="54" height="24" rx="3" fill="#fff" stroke="#d94840" stroke-width="3"/><text x="31" y="41" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="13" fill="#d94840">LOSUJĘ</text><path d="M58 36h24" stroke="#5a6b80" stroke-width="2"/><path d="M84 30h46q18 0 20 8-4 10-22 10H92z" fill="#4f9be6"/><path d="M84 30L76 12h12l18 18zM104 40l-14 26h14l22-26z" fill="#2f7fd6"/><circle cx="132" cy="36" r="5" fill="#cdeaff"/><path d="M152 20v36" stroke="#2b3648" stroke-width="4" stroke-linecap="round"/>`,
    "0 0 158 72"
  ),
  sled: svg(
    `<circle cx="42" cy="18" r="12" fill="#ffd9bd"/><path d="M30 14q10-22 26 0z" fill="#4f9be6"/><circle cx="44" cy="0" r="5" fill="#fff"/><path d="M30 28h24l10 22H26z" fill="#e0524a"/><path d="M52 34l18 8" stroke="#e0524a" stroke-width="8" stroke-linecap="round"/><rect x="10" y="48" width="70" height="8" rx="4" fill="#a9683a"/><path d="M6 66h72q16 0 14-18M22 56v10M62 56v10" stroke="#7d8da3" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    "0 -8 100 80"
  ),
  bear: svg(
    `<ellipse cx="48" cy="44" rx="38" ry="24" fill="#fff" stroke="#b7c6d8" stroke-width="3"/><circle cx="90" cy="32" r="18" fill="#fff" stroke="#b7c6d8" stroke-width="3"/><circle cx="80" cy="16" r="6" fill="#fff" stroke="#b7c6d8" stroke-width="3"/><circle cx="100" cy="17" r="6" fill="#fff" stroke="#b7c6d8" stroke-width="3"/><circle cx="92" cy="28" r="2.8" fill="#222"/><ellipse cx="105" cy="37" rx="6" ry="4.5" fill="#222"/><path d="M22 62v14h13V66M48 66v10h13V66M70 62v14h13V60" stroke="#b7c6d8" stroke-width="3" fill="#fff"/><path d="M74 44q12 10 28 2" stroke="#e0524a" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    "0 0 114 80"
  ),
  fox: svg(
    `<path d="M30 44C10 50-2 36 4 20c8 12 16 10 30 12z" fill="#fff" stroke="#b7c6d8" stroke-width="3"/><ellipse cx="50" cy="44" rx="28" ry="15" fill="#f4f8ff" stroke="#b7c6d8" stroke-width="3"/><path d="M68 40L72 12l12 14 14-14 2 26-14 14z" fill="#f4f8ff" stroke="#b7c6d8" stroke-width="3" stroke-linejoin="round"/><circle cx="83" cy="32" r="2.6" fill="#222"/><circle cx="95" cy="31" r="2.6" fill="#222"/><circle cx="94" cy="44" r="3.5" fill="#222"/><path d="M34 54l-8 14M46 58l-2 12M60 58l8 12M70 52l14 12" stroke="#b7c6d8" stroke-width="6" stroke-linecap="round"/>`,
    "0 0 108 74"
  ),
  snowmobile: svg(
    `<path d="M10 46h62l16-20 24 16q6 10-6 14H20z" fill="#e0524a"/><path d="M88 26l14-10" stroke="#2b3648" stroke-width="5" stroke-linecap="round"/><rect x="8" y="54" width="62" height="16" rx="8" fill="#2b3648"/><path d="M84 70h28q14 0 12-10M96 56v14" stroke="#7d8da3" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="54" cy="14" r="12" fill="#2f7fd6"/><rect x="56" y="10" width="11" height="7" rx="3" fill="#cdeaff"/><path d="M42 24h24l24 8-4 8-24-6v12H34z" fill="#27384d"/>`,
    "0 0 128 76"
  ),
  comet: svg(
    `<path d="M4 8L96 30 96 46z" fill="#ffe59a" opacity=".55"/><path d="M20 30L96 34v8z" fill="#fff" opacity=".8"/><path d="M104 14l7 16 18 2-13 12 4 18-16-9-16 9 4-18-13-12 18-2z" fill="#ffd23f" stroke="#e0a41a" stroke-width="3" stroke-linejoin="round"/>`,
    "0 0 134 68"
  ),
};

// ---------- What a table looks like before it is revealed ----------

const COVERS = {
  frost: { fill: "#dcecfb", ink: "#2f7fd6", icon: "flake" },
  snow: { fill: "#f7fbff", ink: "#6fa8e0", icon: "snowball" },
  ice: { fill: "#b9def8", ink: "#1f5fa8", icon: "icicle" },
  gift: { fill: "#e0524a", ink: "#fff", icon: "bow" },
  night: { fill: "#1d2f57", ink: "#ffd23f", icon: "star" },
  cookie: { fill: "#d9a36a", ink: "#7a4a2b", icon: "gingerbread" },
  red: { fill: "#f2aaa5", ink: "#8c2a22", icon: "santahat" },
  pine: { fill: "#4f9a74", ink: "#fff", icon: "bauble" },
  gold: { fill: "#ffe08a", ink: "#8a5424", icon: "bell" },
  cocoa: { fill: "#a9745a", ink: "#fff", icon: "mug" },
  violet: { fill: "#b9a7ee", ink: "#43307a", icon: "wand" },
  door: { fill: "#d6456b", ink: "#fff", icon: "calendar" },
};

// ---------- The 50 ----------
// s = sprite, m = motion, b = burst, r = reveal, c = cover, o = order

const toss = (name, c, s, m, b, r, o, extra) => ({ name, family: "toss", c, s, m, b, r, o, ...extra });
const carry = (name, c, s, opts) => ({ name, family: "carry", c, s, ...opts });
const wave = (name, c, kind, opts) => ({ name, family: "wave", c, kind, ...opts });
const local = (name, c, kind, opts) => ({ name, family: "local", c, kind, ...opts });

export const WINTER_DRAWS = [
  toss("Bitwa na śnieżki", "frost", "snowball", "corners", "snow", "pop", "random"),
  toss("Deszcz prezentów", "gift", "gift", "drop", "confetti", "jelly", "tables"),
  toss("Bombki choinkowe", "pine", "bauble", "swing", "spark", "spin", "random", { night: true }),
  toss("Cukrowe laski", "red", "candycane", "spiral", "confetti", "spin", "lr"),
  toss("Dzwoneczki", "gold", "bell", "drop", "star", "jelly", "center", { ring: true }),
  toss("Toczące się pierniki", "cookie", "gingerbread", "roll", "crumb", "jelly", "lr"),
  toss("Skarpety Mikołaja", "red", "stocking", "para", "confetti", "drop", "random"),
  toss("Czapki Mikołaja", "snow", "santahat", "drop", "snow", "pop", "tables", { linger: true }),
  toss("Gorące kakao", "cocoa", "mug", "slide", "bubble", "thaw", "rl"),
  toss("Deszcz gwiazd", "night", "star", "meteor", "star", "zoom", "random", { night: true, trail: "star" }),
  toss("Bałwankowa brygada", "snow", "snowman", "rise", "snow", "jelly", "tables", { linger: true }),
  toss("Pingwinia armia", "frost", "penguin", "hop", "snow", "jelly", "lr", { linger: true }),
  toss("Latające rękawiczki", "red", "mitten", "arcB", "snow", "flip", "out"),
  toss("Lampiony", "night", "lantern", "float", "spark", "thaw", "random", { night: true }),
  toss("Śnieżne sowy", "night", "owl", "sides", "flake", "flip", "random", { night: true }),
  toss("Spadające sople", "ice", "icicle", "stab", "ice", "thaw", "random"),
  toss("Wirujące śnieżynki", "frost", "flake", "spiral", "flake", "spin", "center"),
  toss("Kule śnieżne", "frost", "globe", "zoomIn", "snow", "zoom", "random"),
  toss("Paczki na spadochronach", "snow", "parachute", "para", "confetti", "pop", "random"),
  toss("Zimowe fajerwerki", "night", "rocket", "launch", "firework", "pop", "random", { night: true, trail: "spark" }),
  toss("Mandarynki", "gold", "orange", "roll", "spark", "jelly", "rl"),
  toss("Świąteczne świeczki", "night", "candle", "grow", "spark", "wipe", "tables", { night: true, linger: true }),
  toss("Gile z parapetu", "snow", "robin", "sides", "flake", "type", "random"),
  toss("Płatki prosto w ekran", "frost", "flake", "zoomIn", "flake", "zoom", "out", { big: true }),
  toss("Elfie czary", "violet", "wand", "orbit", "star", "spin", "random", { trail: "star" }),

  carry("Sanie Mikołaja", "snow", "sleigh", { at: "top", w: 230, drop: "gift", b: "confetti", r: "pop", night: true, bob: 14 }),
  carry("Pług śnieżny", "snow", "plow", { at: "mid", w: 170, b: "snow", r: "wipe", trail: "snow", bob: 3 }),
  carry("Świąteczny pociąg", "gift", "train", { at: "bottom", w: 280, drop: "gift", toss: true, b: "confetti", r: "jelly", trail: "bubble", bob: 2 }),
  carry("Galop Rudolfa", "night", "reindeer", { at: "mid", w: 150, b: "star", r: "zoom", trail: "star", bob: 34, night: true }),
  carry("Pingwin na łyżwach", "ice", "skater", { at: "mid", w: 110, b: "ice", r: "spin", trail: "ice", bob: 8, weave: true }),
  carry("Balon z bombkami", "pine", "balloon", { at: "top", w: 110, drop: "bauble", b: "spark", r: "spin", bob: 18, rtl: true }),
  carry("Zimowy samolot", "frost", "plane", { at: "top", w: 230, drop: "parachute", b: "snow", r: "drop", bob: 10 }),
  carry("Zjazd na sankach", "snow", "sled", { at: "slope", w: 130, b: "snow", r: "jelly", trail: "snow", bob: 5 }),
  carry("Spacer niedźwiedzia", "frost", "bear", { at: "mid", w: 180, b: "snow", r: "pop", bob: 10, slow: true }),
  carry("Lis polarny", "snow", "fox", { at: "mid", w: 140, b: "flake", r: "flip", trail: "flake", bob: 40, rtl: true }),
  carry("Skuter śnieżny", "frost", "snowmobile", { at: "mid", w: 170, b: "snow", r: "wipe", trail: "snow", bob: 6, rtl: true, fast: true }),
  carry("Gwiazda z ogonem", "night", "comet", { at: "slope", w: 190, b: "star", r: "thaw", trail: "star", night: true }),

  wave("Zorza polarna", "night", "aurora", { dir: "lr", b: "spark", r: "thaw", night: true }),
  wave("Zamieć", "frost", "blizzard", { dir: "lr", b: "flake", r: "pop" }),
  wave("Mróz od środka", "ice", "frostring", { dir: "out", b: "ice", r: "zoom" }),
  wave("Zimowe słońce", "ice", "sunbeam", { dir: "tb", b: "bubble", r: "drop", sun: true }),
  wave("Choinkowe lampki", "pine", "lights", { dir: "rl", b: "spark", r: "jelly", night: true }),
  wave("Mgła o poranku", "snow", "fog", { dir: "rl", b: "flake", r: "wipe" }),
  wave("Lawina", "snow", "avalanche", { dir: "tb", b: "snow", r: "jelly", shake: true }),

  local("Lodowe bloki", "ice", "icecrack", {}),
  local("Rozpakowywanie prezentów", "gift", "unwrap", {}),
  local("Kalendarz adwentowy", "door", "advent", {}),
  local("Mroźny automat", "frost", "reels", {}),
  local("Magia mrozu", "ice", "typefrost", {}),
  local("Wielkie odliczanie", "night", "countdown", { night: true }),
];

// ---------- Engine ----------

const rand = (a, b) => a + Math.random() * (b - a);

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

// items: [{ desk, label, text, filled, colorFn }]; pool: every name (for reels)
export function runWinterDraw(items, { speed = 1, pool = [], onDone, index } = {}) {
  const i = Number.isInteger(index) ? index : pickIndex();
  const def = WINTER_DRAWS[i];

  const layer = document.createElement("div");
  layer.className = "wd-layer";
  document.body.appendChild(layer);
  const timers = new Set();
  let finished = false;
  let left = items.length;

  const later = (fn, ms) => {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!finished) {
        try {
          fn();
        } catch (err) {
          console.error(err);
        }
      }
    }, ms * speed);
    timers.add(id);
  };

  // positions
  const W = window.innerWidth;
  const H = window.innerHeight;
  for (const it of items) {
    const r = it.desk.getBoundingClientRect();
    it.x = r.left + r.width / 2;
    it.y = r.top + r.height / 2;
    it.open = false;
  }
  const xs = items.map((it) => it.x);
  const ys = items.map((it) => it.y);
  const room = { left: Math.min(...xs) - 50, right: Math.max(...xs) + 50, top: Math.min(...ys) - 50, bottom: Math.max(...ys) + 50 };
  room.cx = (room.left + room.right) / 2;
  room.cy = (room.top + room.bottom) / 2;

  // ----- little builders -----
  function node(className, html = "") {
    const el = document.createElement("div");
    el.className = className;
    el.innerHTML = html;
    layer.appendChild(el);
    return el;
  }

  // a sprite centred on its (x, y) translate
  function sprite(name, width) {
    const el = node("wd-sprite", SPRITES[name]);
    const box = el.firstElementChild.viewBox.baseVal;
    const height = (width * box.height) / box.width;
    el.style.width = `${width}px`;
    el.style.height = `${height}px`;
    el.style.margin = `${-height / 2}px 0 0 ${-width / 2}px`;
    return el;
  }

  const at = (x, y, rot = 0, sx = 1, sy = sx) => `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${sx}, ${sy})`;

  function move(el, frames, ms, easing = "linear", extra = {}) {
    return el.animate(frames, { duration: Math.max(1, ms * speed), easing, fill: "forwards", ...extra });
  }

  function fadeAway(el, delay, ms = 300) {
    later(() => {
      move(el, [{ opacity: 1 }, { opacity: 0 }], ms, "ease-in", { fill: "forwards", composite: "replace" });
      later(() => el.remove(), ms + 30);
    }, delay);
  }

  const PARTICLES = {
    snow: { n: 11, colors: ["#ffffff", "#e3f1fd"], size: [4, 9], cls: "dot", fall: 26, spread: 56 },
    confetti: { n: 16, colors: ["#e0524a", "#ffd23f", "#4f9be6", "#3f9d6a", "#d6456b"], size: [5, 9], cls: "bit", fall: 44, spread: 62 },
    spark: { n: 12, colors: ["#ffd23f", "#fff1a8", "#ffb01f"], size: [3, 7], cls: "glow", fall: 8, spread: 60 },
    ice: { n: 10, colors: ["#cdeaff", "#9fd2f7", "#ffffff"], size: [6, 12], cls: "shard", fall: 40, spread: 58 },
    crumb: { n: 12, colors: ["#b9773d", "#8a5424", "#e3b98a"], size: [3, 7], cls: "bit", fall: 40, spread: 46 },
    bubble: { n: 9, colors: ["#e6f4ff"], size: [6, 14], cls: "bubble", fall: -42, spread: 36 },
    star: { n: 8, colors: ["#ffd23f"], size: [10, 18], cls: "starbit", fall: 18, spread: 58 },
    flake: { n: 8, colors: ["#4f9be6"], size: [10, 18], cls: "flakebit", fall: 30, spread: 54 },
    firework: { n: 26, colors: ["#ff6b6b", "#ffd23f", "#6fe3a1", "#6fb1ff", "#c99bff"], size: [4, 7], cls: "glow", fall: 20, spread: 96 },
  };

  function burst(x, y, kind, { scale = 1, count } = {}) {
    const p = PARTICLES[kind];
    if (!p) return;
    const n = count || p.n;
    const color = kind === "firework" ? p.colors[Math.floor(Math.random() * p.colors.length)] : null;
    for (let k = 0; k < n; k++) {
      const el = node(`wd-p ${p.cls}`);
      const size = rand(p.size[0], p.size[1]) * scale;
      const angle = kind === "firework" ? (k / n) * Math.PI * 2 : rand(0, Math.PI * 2);
      const dist = rand(p.spread * 0.45, p.spread) * scale;
      const c = color || p.colors[Math.floor(Math.random() * p.colors.length)];
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
      el.style.setProperty("--c", c);
      if (p.cls === "starbit") el.innerHTML = SPRITES.star;
      if (p.cls === "flakebit") el.innerHTML = SPRITES.flake;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      move(
        el,
        [
          { transform: at(x, y, 0, 1), opacity: 1 },
          { transform: at(x + dx * 0.75, y + dy * 0.75, rand(-200, 200), 1), opacity: 1, offset: 0.55 },
          { transform: at(x + dx, y + dy + p.fall, rand(-360, 360), 0.3), opacity: 0 },
        ],
        rand(650, 950),
        "cubic-bezier(.2,.7,.4,1)"
      );
      later(() => el.remove(), 1000);
    }
  }

  function ripple(x, y, color) {
    const el = node("wd-ripple");
    el.style.borderColor = color;
    move(el, [{ transform: at(x, y, 0, 0.2), opacity: 1 }, { transform: at(x, y, 0, 2.4), opacity: 0 }], 600, "ease-out");
    later(() => el.remove(), 640);
  }

  // ----- tables -----
  function cover(it, key) {
    const c = COVERS[key];
    it.cover = c;
    it.desk.classList.remove("empty");
    it.desk.classList.add("filled", "wd-covered");
    it.groupFill = it.desk.style.getPropertyValue("--seat-fill");
    it.desk.style.setProperty("--seat-fill", c.fill);
    it.label.classList.remove("drop-in", "drop-in-final");
    it.label.innerHTML = `<span class="wd-icon" style="color:${c.ink}">${SPRITES[c.icon]}</span>`;
  }

  const REVEALS = {
    pop: [[{ transform: "scale(0)" }, { transform: "scale(1.45)", offset: 0.6 }, { transform: "scale(1)" }], 480],
    jelly: [
      [{ transform: "scale(.3,.3)" }, { transform: "scale(1.35,.7)" }, { transform: "scale(.75,1.3)" }, { transform: "scale(1.12,.9)" }, { transform: "scale(1)" }],
      620,
    ],
    spin: [[{ transform: "rotate(-540deg) scale(0)" }, { transform: "rotate(20deg) scale(1.2)", offset: 0.75 }, { transform: "rotate(0) scale(1)" }], 650],
    flip: [[{ transform: "perspective(200px) rotateX(90deg)" }, { transform: "perspective(200px) rotateX(-35deg)", offset: 0.6 }, { transform: "perspective(200px) rotateX(0)" }], 560],
    drop: [[{ transform: "translateY(-260%)", opacity: 0 }, { transform: "translateY(18%)", opacity: 1, offset: 0.6 }, { transform: "translateY(-8%)" }, { transform: "translateY(0)" }], 540],
    thaw: [[{ transform: "scale(.6)", filter: "blur(7px)", opacity: 0 }, { transform: "scale(1.15)", filter: "blur(1px)", opacity: 1, offset: 0.65 }, { transform: "scale(1)", filter: "blur(0)" }], 700],
    zoom: [[{ transform: "scale(4)", opacity: 0 }, { transform: "scale(.85)", opacity: 1, offset: 0.7 }, { transform: "scale(1)" }], 520],
    wipe: [[{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], 520],
    none: [[{ opacity: 1 }, { opacity: 1 }], 1],
  };

  function reveal(it, style = "pop", burstKind) {
    if (it.open) return;
    it.open = true;
    it.desk.classList.remove("wd-covered");
    if (it.groupFill) it.desk.style.setProperty("--seat-fill", it.groupFill);
    else it.desk.style.removeProperty("--seat-fill");
    if (it.colorFn) it.colorFn(it.text);
    if (!it.filled) {
      it.desk.classList.remove("filled");
      it.desk.classList.add("empty");
    }
    it.label.textContent = it.text;
    if (style === "type") {
      it.label.textContent = "";
      [...it.text].forEach((_, k) => later(() => (it.label.textContent = it.text.slice(0, k + 1)), k * 55));
      later(() => (it.label.textContent = it.text), it.text.length * 55 + 20);
    } else {
      const [frames, ms] = REVEALS[style] || REVEALS.pop;
      it.label.animate(frames, { duration: ms * speed, easing: "cubic-bezier(.34,1.3,.64,1)" });
    }
    it.desk.classList.add("landed");
    later(() => it.desk.classList.remove("landed"), 650);
    if (burstKind) burst(it.x, it.y, burstKind);
    if (--left === 0) later(finish, def.family === "carry" ? 900 : 1100);
  }

  function finish() {
    if (finished) return;
    items.forEach((it) => reveal(it, "none"));
    finished = true;
    timers.forEach(clearTimeout);
    timers.clear();
    items.forEach((it) => it.desk.classList.remove("landed", "wd-shake", "wd-ring"));
    layer.classList.add("out");
    if (sky) sky.classList.remove("wd-nightsky");
    setTimeout(() => layer.remove(), 450);
    if (onDone) onDone();
  }

  // ----- order of the tables -----
  function ordered(kind) {
    const list = [...items];
    const dist = (it) => Math.hypot(it.x - room.cx, it.y - room.cy);
    if (kind === "lr") return list.sort((a, b) => a.x - b.x || a.y - b.y);
    if (kind === "rl") return list.sort((a, b) => b.x - a.x || a.y - b.y);
    if (kind === "center") return list.sort((a, b) => dist(a) - dist(b));
    if (kind === "out") return list.sort((a, b) => dist(b) - dist(a));
    if (kind === "tables") return list;
    return list.sort(() => Math.random() - 0.5);
  }

  // ----- motions: each brings a sprite onto one table, returns its duration -----
  const bezier = (p0, p1, p2, t) => (1 - t) * (1 - t) * p0 + 2 * (1 - t) * t * p1 + t * t * p2;
  const path = (n, fn) => Array.from({ length: n + 1 }, (_, k) => fn(k / n));

  const MOTIONS = {
    drop: (el, x, y) => (move(el, [{ transform: at(x, -60, -30) }, { transform: at(x, y, 0), offset: 0.7 }, { transform: at(x, y - 26, 8), offset: 0.85 }, { transform: at(x, y, 0) }], 800, "cubic-bezier(.45,0,.9,1)"), 620),
    swing: (el, x, y) => (move(el, [{ transform: at(x - 40, -60, -50) }, { transform: at(x + 26, y * 0.45, 40) }, { transform: at(x - 14, y * 0.8, -25) }, { transform: at(x, y, 0) }], 1100, "ease-in-out"), 1100),
    stab: (el, x, y) => (move(el, [{ transform: at(x, -80, 0, 1, 1.4) }, { transform: at(x, y + 8, 0, 1, 1.4), offset: 0.8 }, { transform: at(x, y, 0, 1.2, 0.8) }], 520, "cubic-bezier(.6,0,1,1)"), 500),
    rise: (el, x, y) => (move(el, [{ transform: at(x, H + 80) }, { transform: at(x, y - 40), offset: 0.75 }, { transform: at(x, y) }], 850, "ease-out"), 850),
    float: (el, x, y) => (move(el, path(8, (t) => ({ transform: at(x + Math.sin(t * 9) * 30 * (1 - t), H + 70 + (y - H - 70) * t, Math.sin(t * 9) * 10) })), 1500, "ease-out"), 1500),
    para: (el, x, y) => (move(el, path(10, (t) => ({ transform: at(x + Math.sin(t * 8) * 46 * (1 - t), -70 + (y + 70) * t, Math.sin(t * 8) * 22 * (1 - t)) })), 1600, "linear"), 1600),
    corners: (el, x, y) => {
      const sx = x < room.cx ? -40 : W + 40;
      const sy = H - rand(0, 120);
      move(el, path(10, (t) => ({ transform: at(bezier(sx, (sx + x) / 2, x, t), bezier(sy, Math.min(sy, y) - 190, y, t), t * 540, 1.5 - t * 0.5) })), 650);
      return 650;
    },
    arcB: (el, x, y) => (move(el, path(10, (t) => ({ transform: at(bezier(W / 2, (W / 2 + x) / 2, x, t), bezier(H + 60, y - 240, y, t), (1 - t) * -200) })), 800), 800),
    sides: (el, x, y) => {
      const sx = Math.random() < 0.5 ? -60 : W + 60;
      const flip = sx > x ? -1 : 1;
      move(el, path(12, (t) => ({ transform: at(sx + (x - sx) * t, y - 110 * (1 - t) + Math.sin(t * 16) * 16 * (1 - t), 0, flip, 1) })), 1000, "ease-out");
      return 1000;
    },
    spiral: (el, x, y) => (move(el, path(24, (t) => ({ transform: at(x + Math.cos(t * 13) * 190 * (1 - t), y + Math.sin(t * 13) * 190 * (1 - t), t * 900, 1.8 - t * 0.8) })), 1100, "ease-in"), 1100),
    orbit: (el, x, y) => (move(el, path(24, (t) => ({ transform: at(x + Math.cos(t * 12.6) * 52, y + Math.sin(t * 12.6) * 34, Math.sin(t * 20) * 30, t > 0.85 ? (1 - t) * 6 : 1) })), 1000), 1000),
    roll: (el, x, y) => (move(el, [{ transform: at(-60, y, 0) }, { transform: at(x + 22, y, (x + 80) * 2.2), offset: 0.85 }, { transform: at(x, y, (x + 60) * 2.2) }], 900, "ease-out"), 900),
    slide: (el, x, y) => (move(el, [{ transform: at(W + 60, y, 18) }, { transform: at(x - 24, y, -16), offset: 0.75 }, { transform: at(x + 8, y, 9), offset: 0.9 }, { transform: at(x, y, 0) }], 900, "ease-out"), 900),
    meteor: (el, x, y) => (move(el, [{ transform: at(x + 320, y - 420, 0, 1.6) }, { transform: at(x, y, 360, 1) }], 600, "cubic-bezier(.5,0,1,1)"), 600),
    zoomIn: (el, x, y) => (move(el, [{ transform: at(W / 2, H / 2, -120, 9), opacity: 0 }, { transform: at((W / 2 + x) / 2, (H / 2 + y) / 2, -40, 3.5), opacity: 1, offset: 0.45 }, { transform: at(x, y, 0, 1), opacity: 1 }], 750, "ease-in"), 750),
    launch: (el, x, y) => (move(el, [{ transform: at(x + rand(-60, 60), H + 60, 0) }, { transform: at(x, y, 0) }], 750, "cubic-bezier(.2,.6,.4,1)"), 750),
    grow: (el, x, y) => (move(el, [{ transform: at(x, y + 20, 0, 0) }, { transform: at(x, y - 24, 0, 1.3), offset: 0.7 }, { transform: at(x, y - 14, 0, 1) }], 650, "ease-out"), 800),
    hop: (el, x, y) => {
      const sx = -50;
      move(el, path(30, (t) => ({ transform: at(sx + (x - sx) * t, y - Math.abs(Math.sin(t * Math.PI * 4)) * 60 * (1 - t * 0.4), Math.sin(t * Math.PI * 8) * 9) })), 1200);
      return 1200;
    },
  };

  // dots left behind a moving thing
  function follow(el, kind, ms, every = 55) {
    for (let t = every; t < ms; t += every) {
      later(() => {
        const r = el.getBoundingClientRect();
        burst(r.left + r.width * 0.4, r.top + r.height * 0.6, kind, { scale: 0.45, count: 2 });
      }, t);
    }
  }

  // ----- the four families -----
  function runToss() {
    const list = ordered(def.o);
    const gap = Math.min(190, 2400 / list.length);
    list.forEach((it, k) => {
      later(() => {
        const el = sprite(def.s, def.big ? 74 : 48);
        const ms = MOTIONS[def.m](el, it.x, it.y);
        if (def.trail) follow(el, def.trail, ms);
        later(() => {
          reveal(it, def.r, def.b);
          if (def.ring) ripple(it.x, it.y, "#e0a41a");
          if (def.linger) {
            move(el, [{ transform: at(it.x, it.y - 22, 0, 1) }, { transform: at(it.x, it.y - 46, 0, 1) }, { transform: at(it.x, it.y - 38, 0, 1) }], 350, "ease-out");
            fadeAway(el, 800);
          } else el.remove();
        }, ms);
      }, 350 + k * gap);
    });
  }

  function runCarry() {
    const dirRight = !def.rtl;
    const width = Math.min(def.w, W * 0.45);
    const el = sprite(def.s, width);
    const height = parseFloat(el.style.height);
    const total = def.fast ? 2600 : def.slow ? 4600 : 3600;
    const x0 = dirRight ? -width : W + width;
    const x1 = dirRight ? W + width : -width;
    const baseY = def.at === "top" ? Math.max(height / 2 + 6, room.top - height * 0.55) : def.at === "bottom" ? Math.min(H - height / 2 - 4, room.bottom + height * 0.35) : room.cy;
    const yAt = (t) => {
      if (def.at === "slope") return room.top - 40 + (room.bottom - room.top + 80) * t + Math.sin(t * 24) * (def.bob || 4);
      if (def.weave) return baseY + Math.sin(t * Math.PI * 4) * Math.max(40, (room.bottom - room.top) * 0.32);
      return baseY + Math.sin(t * Math.PI * 10) * (def.bob || 6);
    };
    const flip = dirRight ? 1 : -1;
    move(el, path(60, (t) => ({ transform: at(x0 + (x1 - x0) * t, yAt(t), def.at === "slope" ? 14 * flip : Math.sin(t * Math.PI * 10) * 3, flip, 1) })), total);
    if (def.trail) follow(el, def.trail, total, 70);

    items.forEach((it) => {
      const t = Math.min(0.96, Math.max(0.04, (it.x - x0) / (x1 - x0)));
      later(() => {
        if (!def.drop) return reveal(it, def.r, def.b);
        const d = sprite(def.drop, 40);
        const sx = x0 + (x1 - x0) * t;
        const sy = yAt(t);
        const jitter = rand(0, 140);
        move(
          d,
          path(10, (u) => ({ transform: at(sx + (it.x - sx) * u, bezier(sy, def.toss ? Math.min(sy, it.y) - 150 : sy - 30, it.y, u), u * 360) })),
          620 + jitter,
          "ease-in"
        );
        later(() => {
          d.remove();
          reveal(it, def.r, def.b);
        }, 620 + jitter);
      }, 250 + total * t);
    });
  }

  function runWave() {
    const total = 2800;
    const front = node(`wd-wave ${def.kind} ${def.dir}`);
    const spanX = W + 500;
    if (def.kind === "lights") {
      for (let k = 0; k < 16; k++) {
        const bulb = document.createElement("i");
        bulb.style.setProperty("--c", ["#ff6b6b", "#ffd23f", "#6fe3a1", "#6fb1ff", "#c99bff"][k % 5]);
        bulb.style.top = `${(k / 16) * 100}%`;
        bulb.style.left = `${50 + Math.sin(k * 1.4) * 28}%`;
        bulb.style.animationDelay = `${(k % 4) * 0.12}s`;
        front.appendChild(bulb);
      }
    }
    if (def.kind === "frostring") {
      front.style.left = `${room.cx}px`;
      front.style.top = `${room.cy}px`;
      move(front, [{ transform: "translate(-50%,-50%) scale(0)", opacity: 1 }, { transform: "translate(-50%,-50%) scale(1)", opacity: 0.9, offset: 0.8 }, { transform: "translate(-50%,-50%) scale(1.3)", opacity: 0 }], total);
    } else if (def.dir === "tb") {
      move(front, [{ transform: "translateY(-105%)" }, { transform: `translateY(${H * 1.15}px)` }], total);
    } else {
      const from = def.dir === "lr" ? -460 : spanX - 40;
      const to = def.dir === "lr" ? spanX - 40 : -460;
      move(front, [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], total);
    }
    if (def.sun) {
      const sun = sprite("sun", 120);
      move(sun, [{ transform: at(W * 0.15, -80, 0) }, { transform: at(W * 0.5, 90, 180) }, { transform: at(W * 0.85, -80, 360) }], total + 400, "ease-in-out");
    }
    if (def.shake) {
      later(() => document.querySelector(".stage")?.animate([{ transform: "translateX(0)" }, { transform: "translateX(-7px)" }, { transform: "translateX(7px)" }, { transform: "translateX(0)" }], { duration: 130, iterations: 12 }), 500);
    }
    // loose flakes / stones riding the front
    if (def.kind === "blizzard" || def.kind === "avalanche") {
      for (let k = 0; k < 46; k++) {
        const el = sprite(k % 3 ? "snowball" : "flake", rand(10, 34));
        const delay = rand(0, total * 0.7);
        later(() => {
          if (def.kind === "blizzard") {
            const y = rand(0, H);
            move(el, [{ transform: at(-40, y, 0) }, { transform: at(W + 60, y + rand(-90, 90), rand(300, 900)) }], rand(700, 1200));
          } else {
            const x = rand(0, W);
            move(el, [{ transform: at(x, -40, 0) }, { transform: at(x + rand(-90, 90), H + 60, rand(300, 900)) }], rand(900, 1500), "ease-in");
          }
          later(() => el.remove(), 1600);
        }, delay);
        move(el, [{ transform: at(-100, -100) }, { transform: at(-100, -100) }], 1);
      }
    }
    items.forEach((it) => {
      let t;
      if (def.dir === "lr") t = it.x / W;
      else if (def.dir === "rl") t = 1 - it.x / W;
      else if (def.dir === "tb") t = it.y / H;
      else t = Math.hypot(it.x - room.cx, it.y - room.cy) / (Math.hypot(room.right - room.left, room.bottom - room.top) / 2 || 1) * 0.7;
      later(() => reveal(it, def.r, def.b), 450 + total * Math.min(0.95, Math.max(0.05, t)) * 0.9);
    });
  }

  const LOCALS = {
    icecrack() {
      ordered("random").forEach((it, k) => {
        later(() => it.desk.classList.add("wd-shake"), 500 + k * 130);
        later(() => {
          it.desk.classList.remove("wd-shake");
          const crack = node("wd-sprite", svg(`<path d="M30 2L38 18 24 30 42 40 30 62M38 18l18 4M24 30L6 34M42 40l16 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`));
          crack.style.cssText += `width:56px;height:56px;margin:-28px 0 0 -28px;transform:${at(it.x, it.y)}`;
          later(() => {
            crack.remove();
            reveal(it, "zoom", "ice");
            ripple(it.x, it.y, "#9fd2f7");
          }, 260);
        }, 1200 + k * 130);
      });
    },
    unwrap() {
      ordered("tables").forEach((it, k) => {
        later(() => it.desk.classList.add("wd-shake"), 350 + k * 120);
        later(() => {
          it.desk.classList.remove("wd-shake");
          const lid = sprite("bow", 52);
          const dx = rand(-130, 130);
          move(lid, [{ transform: at(it.x, it.y, 0), opacity: 1 }, { transform: at(it.x + dx / 2, it.y - 110, 260, 1.3), opacity: 1, offset: 0.45 }, { transform: at(it.x + dx, it.y + 120, 620, 0.7), opacity: 0 }], 900, "ease-out");
          later(() => lid.remove(), 940);
          reveal(it, "jelly", "confetti");
        }, 1100 + k * 120);
      });
    },
    advent() {
      ordered("lr").forEach((it, k) => {
        later(() => (it.label.innerHTML = `<b class="wd-num">${k + 1}</b>`), 200 + k * 60);
        later(() => {
          const door = it.desk.querySelector(".desk-inner");
          door.animate([{ transform: "perspective(300px) rotateY(0)" }, { transform: "perspective(300px) rotateY(90deg)" }], { duration: 220 * speed, easing: "ease-in" });
          later(() => {
            reveal(it, "none", "star");
            door.animate([{ transform: "perspective(300px) rotateY(-90deg)" }, { transform: "perspective(300px) rotateY(12deg)" }, { transform: "perspective(300px) rotateY(0)" }], { duration: 340 * speed, easing: "ease-out" });
          }, 220);
        }, 1300 + k * 170);
      });
    },
    reels() {
      const names = pool.length ? pool : items.map((it) => it.text);
      ordered("lr").forEach((it, k) => {
        const stop = 1500 + k * 170;
        for (let t = 200; t < stop; t += 90) {
          later(() => {
            it.label.textContent = names[Math.floor(Math.random() * names.length)];
            it.label.style.color = "#1f5fa8";
            it.label.animate([{ transform: "translateY(-110%)", filter: "blur(2px)" }, { transform: "translateY(60%)", filter: "blur(1px)" }], { duration: 90 * speed });
          }, t);
        }
        later(() => {
          it.label.style.color = "";
          reveal(it, "drop", "flake");
          ripple(it.x, it.y, "#4f9be6");
        }, stop);
      });
    },
    typefrost() {
      ordered("random").forEach((it, k) => {
        later(() => {
          const finger = sprite("wand", 40);
          move(finger, [{ transform: at(it.x - 30, it.y - 10, 0) }, { transform: at(it.x + 34, it.y - 4, 25) }], 150 + it.text.length * 55);
          later(() => finger.remove(), 200 + it.text.length * 55);
          reveal(it, "type", "ice");
        }, 500 + k * 190);
      });
    },
    countdown() {
      ["3", "2", "1"].forEach((n, k) => {
        later(() => {
          const big = node("wd-count", n);
          big.animate([{ transform: "translate(-50%,-50%) scale(3)", opacity: 0 }, { transform: "translate(-50%,-50%) scale(1)", opacity: 1, offset: 0.35 }, { transform: "translate(-50%,-50%) scale(.6)", opacity: 0 }], { duration: 750 * speed, fill: "forwards" });
          items.forEach((it) => {
            it.label.innerHTML = `<b class="wd-num">${n}</b>`;
            it.desk.querySelector(".desk-inner").animate([{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }], { duration: 320 * speed });
          });
          later(() => big.remove(), 780);
        }, 200 + k * 800);
      });
      later(() => {
        for (let k = 0; k < 7; k++) later(() => burst(rand(room.left, room.right), rand(room.top - 60, room.cy), "firework"), k * 170);
        items.forEach((it) => reveal(it, "zoom", "spark"));
      }, 2650);
    },
  };

  // ----- go -----
  // the night sky is painted on the room itself, so the tables stay bright on top of it
  const sky = def.night && items.length ? items[0].desk.closest(".board-wrap, .stage") : null;
  if (sky) sky.classList.add("wd-nightsky");
  const title = node("wd-title", `<span>${def.name}</span><small>animacja ${i + 1} z ${WINTER_DRAWS.length}</small>`);
  later(() => title.classList.add("gone"), 1600);

  items.forEach((it) => cover(it, def.c));
  if (!items.length) finish();
  else if (def.family === "toss") runToss();
  else if (def.family === "carry") runCarry();
  else if (def.family === "wave") runWave();
  else LOCALS[def.kind]();

  // whatever happens, the draw ends
  const safety = setTimeout(finish, 11000 * speed + 1500);
  timers.add(safety);

  return def.name;
}
