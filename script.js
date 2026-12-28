const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Pixel icons: one character is one pixel ---------- */
const ICONS = {
  sun: ["     ##     ", " #   ##   # ", "  #      #  ", "    ####    ", "   ######   ", "## ###### ##", "## ###### ##", "   ######   ", "    ####    ", "  #      #  ", " #   ##   # ", "     ##     "],
  moon: ["    ####    ", "  ####      ", " ####       ", " ###        ", "####        ", "####        ", "####       #", "#####     ##", " ########## ", " ########## ", "  ########  ", "    ####    "],
  music: ["    ########", "    ########", "    ##    ##", "    ##    ##", "    ##    ##", "    ##    ##", "    ##    ##", "  ####  ####", " ##### #####", " ##### #####", "  ###   ### ", "            "],
  pause: ["            ", "  ###  ###  ", "  ###  ###  ", "  ###  ###  ", "  ###  ###  ", "  ###  ###  ", "  ###  ###  ", "  ###  ###  ", "  ###  ###  ", "  ###  ###  ", "  ###  ###  ", "            "],
  menu: ["            ", "            ", " ########## ", " ########## ", "            ", " ########## ", " ########## ", "            ", " ########## ", " ########## ", "            ", "            "],
  close: ["            ", " ##      ## ", " ###    ### ", "  ###  ###  ", "   ######   ", "    ####    ", "    ####    ", "   ######   ", "  ###  ###  ", " ###    ### ", " ##      ## ", "            "],
  mail: ["            ", "############", "#          #", "##        ##", "# ##    ## #", "#   ####   #", "#    ##    #", "#          #", "#          #", "#          #", "############", "            "],
  github: [" #        # ", " ##      ## ", " ########## ", " ########## ", "############", "##  ####  ##", "##  ####  ##", "############", " ########## ", "  ########  ", "#  ######   ", " ########   "],
  linkedin: ["############", "############", "##  ########", "############", "##  #    ###", "##  #  #  ##", "##  #  #  ##", "##  #  #  ##", "##  #  #  ##", "##  #  #  ##", "############", "############"],
  pin: ["   ######   ", "  ########  ", " ###    ### ", " ##      ## ", " ##      ## ", " ###    ### ", "  ########  ", "   ######   ", "    ####    ", "    ####    ", "     ##     ", "     ##     "],
  leaf: ["        ####", "     #######", "   ##### ###", "  ##### ####", " ##### #####", " #### ##### ", " ### ###### ", " ## ######  ", " # ######   ", "  #####     ", " #          ", "#           "],
  cart: ["###         ", "  #         ", "  ##########", "  # # # # # ", "  ######### ", "  # # # # # ", "  ########  ", "  #         ", "  ######### ", "            ", "   ##   ##  ", "   ##   ##  "],
  route: ["###      ###", "# ######## #", "###      ###", " #      ##  ", " #     ##   ", "###   ##    ", "# #  ##     ", "### ##      ", "  ###    ###", "    ###### #", "         ###", "            "],
  cup: ["   #  #     ", "    #  #    ", "   #  #     ", "            ", "##########  ", "############", "########## #", "########## #", "############", " ########   ", "            ", "########### "],
  wallet: ["            ", " #########  ", "#        #  ", "############", "############", "#######    #", "####### ## #", "#######    #", "############", "############", "############", "            "],
  wave: ["     #      ", "     #      ", "     #  #   ", "  #  #  #   ", "  #  #  #   ", "# # ## ## # ", "# # ## ## # ", "  #  #  #   ", "  #  #  #   ", "     #  #   ", "     #      ", "     #      "],
  chip: ["  # #  # #  ", "  # #  # #  ", "############", "  ########  ", "###      ###", "  # #### #  ", "  # #### #  ", "###      ###", "  ########  ", "############", "  # #  # #  ", "  # #  # #  "],
  bot: ["     ##     ", "     ##     ", " ########## ", " #        # ", "## ##  ## ##", "## ##  ## ##", " #        # ", " #  ####  # ", " ########## ", "            ", "   ######   ", "   ######   "],
  bird: ["            ", "    #####   ", "   ##### #  ", "  ###### ## ", "#  ######## ", "##  #### ###", "### ########", "#### #####  ", " ########## ", "  #######   ", "   #####    ", "            "],
};

function drawIcons(scope) {
  scope.querySelectorAll("[data-icon]").forEach((el) => {
    const path = ICONS[el.dataset.icon]
      .flatMap((row, y) => [...row].map((c, x) => (c === "#" ? `M${x} ${y}h1v1h-1z` : "")))
      .join("");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path d="${path}"/></svg>`;
  });
}

/* ---------- Projects ---------- */
// Build an element. Text always goes in as text, never as HTML.
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}
function icon(name) {
  const i = el("i");
  i.dataset.icon = name;
  return i;
}
const repoUrl = (name) => `https://github.com/${GITHUB_USER}/${encodeURIComponent(name)}`;
const link = (href, className, ...children) =>
  el("a", { href, className, target: "_blank", rel: "noopener" }, ...children);
const tagList = (tags) => el("p", { className: "tags" }, ...tags.map((t) => el("span", { textContent: t })));

$("liveProjects").append(
  ...LIVE_PROJECTS.map((p) =>
    el("article", { className: "card" },
      link(p.demo, "shot", el("img", { src: p.image, alt: `${p.name} home page`, width: 960, height: 540, loading: "lazy" })),
      el("div", { className: "info" },
        el("h3", { textContent: p.name }),
        el("p", { textContent: p.text }),
        tagList(p.tags),
        el("div", { className: "actions" },
          link(p.demo, "btn btn-main", "Open site"),
          link(repoUrl(p.repo), "btn", icon("github"), " Code"))))),
);

$("moreProjects").append(
  ...MORE_PROJECTS.map((p) =>
    link(repoUrl(p.repo), "card",
      icon(p.icon),
      el("h3", { textContent: p.name }),
      p.team && el("p", { className: "badge", textContent: "Team project" }),
      el("p", { textContent: p.text }),
      tagList(p.tags))),
);

/* All repositories, with a language filter */
const FIRST_ROWS = 12;
let repos = ALL_REPOS;
let language = "All";
let expanded = false;

function renderRepos() {
  const counts = {};
  repos.forEach((r) => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
  const names = Object.keys(counts).filter((n) => counts[n] > 1 || n === language).sort((a, b) => counts[b] - counts[a]);

  $("repoFilters").replaceChildren(
    ...["All", ...names].map((name) => {
      const b = el("button", { type: "button", textContent: `${name} ${name === "All" ? repos.length : counts[name]}` });
      b.setAttribute("aria-pressed", String(name === language));
      b.addEventListener("click", () => {
        language = name;
        expanded = false;
        renderRepos();
        $("repoFilters").querySelector('[aria-pressed="true"]').focus();
      });
      return b;
    }),
  );

  const matching = repos.filter((r) => language === "All" || r.language === language);
  const month = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });
  $("repoList").replaceChildren(
    ...(expanded ? matching : matching.slice(0, FIRST_ROWS)).map((r) =>
      el("li", {},
        link(repoUrl(r.name), "",
          el("strong", { textContent: r.name }),
          r.fork && el("span", { className: "badge", textContent: "Fork" }),
          language === "All" && r.language && el("span", { textContent: r.language.replace(" Notebook", "") }),
          el("span", { textContent: month.format(new Date(r.pushed)) })))),
  );
  $("repoMore").hidden = expanded || matching.length <= FIRST_ROWS;
  $("repoMore").textContent = `Show all ${matching.length}`;
}
$("repoMore").addEventListener("click", () => {
  expanded = true;
  renderRepos();
  $("repoList").children[FIRST_ROWS].firstChild.focus();
});

// Ask GitHub for the current list. Kept for the visit, because GitHub limits
// how often it can be asked. If it fails, the list in projects.js stays.
async function refreshRepos() {
  try {
    let fresh = JSON.parse(sessionStorage.getItem("repos"));
    if (!fresh) {
      fresh = [];
      for (let page = 1, size = 100; size === 100; page++) {
        const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&page=${page}`);
        if (!res.ok) return;
        const batch = await res.json();
        size = batch.length;
        fresh.push(...batch.map((r) => ({ name: r.name, language: r.language, pushed: r.pushed_at, fork: r.fork })));
      }
      sessionStorage.setItem("repos", JSON.stringify(fresh));
    }
    // GitHub reports no language for some forks, so keep the one we know
    const known = Object.fromEntries(ALL_REPOS.map((r) => [r.name, r.language]));
    fresh = fresh
      .filter((r) => r.name !== GITHUB_USER)
      .map((r) => ({ ...r, language: r.language || known[r.name] || null }));
    if (fresh.length) {
      repos = fresh;
      renderRepos();
    }
  } catch (e) { /* offline or storage blocked */ }
}

renderRepos();
refreshRepos();
drawIcons(document);

/* ---------- Top bar ---------- */
$("themeToggle").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "day" ? "night" : "day";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { }
  buildCity();
});

const music = $("bgMusic");
$("musicToggle").addEventListener("click", () => (music.paused ? music.play().catch(() => { }) : music.pause()));
["play", "pause"].forEach((type) =>
  music.addEventListener(type, () => {
    $("musicToggle").setAttribute("aria-pressed", String(type === "play"));
    $("musicToggle").setAttribute("aria-label", type === "play" ? "Pause music" : "Play music");
  }),
);

function setMenu(open) {
  $("menu").classList.toggle("open", open);
  $("menuToggle").setAttribute("aria-expanded", String(open));
}
$("menuToggle").addEventListener("click", () => setMenu(!$("menu").classList.contains("open")));
$("menu").addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    const item = document.querySelector(`.menu a[href="#${e.target.id}"]`);
    if (item) e.isIntersecting ? item.setAttribute("aria-current", "true") : item.removeAttribute("aria-current");
  });
}, { rootMargin: "-40% 0px -59% 0px" });
document.querySelectorAll("main section").forEach((s) => spy.observe(s));

/* ---------- Contact ---------- */
const contact = $("contact");
document.querySelectorAll("[data-open-contact]").forEach((b) => b.addEventListener("click", () => contact.showModal()));
$("contactClose").addEventListener("click", () => contact.close());
contact.addEventListener("click", (e) => {
  const box = contact.getBoundingClientRect();
  if (e.target === contact && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) contact.close();
});

/* ---------- Typed line ---------- */
const PHRASES = ["IT student at UEH", "tech enthusiast", "future software engineer"];
if (!calm.matches) {
  let phrase = 0, length = PHRASES[0].length, step = -1;
  const type = () => {
    length += step;
    $("typed").textContent = PHRASES[phrase].slice(0, length);
    let wait = step > 0 ? 80 : 35;
    if (length === 0) { phrase = (phrase + 1) % PHRASES.length; step = 1; wait = 300; }
    else if (length === PHRASES[phrase].length) { step = -1; wait = 2400; }
    setTimeout(type, wait);
  };
  setTimeout(type, 2400);
}

/* ---------- The city: Saigon by the river, drawn on a small canvas ---------- */
const SKY = {
  night: { bands: ["#140c38", "#1d1250", "#2c1a6b", "#472684", "#6d3598", "#a04d9c", "#d8718f"], orb: "#fff3cf", orbShade: "#e3cf9f", far: "#3a2275", near: "#1c1147", side: "#2a1a60", lit: "#ffd45e", unlit: "#30206b", cloud: "#53308c", road: "#120b30", mark: "#7d68c4", water: ["#24175c", "#1b114a"], shine: "#d8718f" },
  day: { bands: ["#4fa8f0", "#68b8f5", "#84c8f8", "#a1d7fa", "#bfe5fb", "#dcf1f7", "#fff0cf"], orb: "#ffdf5a", orbShade: "#ffc531", far: "#a9c7ea", near: "#6f7fc4", side: "#8a9ad8", lit: "#e8f4ff", unlit: "#5a69ad", cloud: "#ffffff", road: "#4a4468", mark: "#ffe9a8", water: ["#3f9ad6", "#3189c6"], shine: "#c9ecff" },
};
const canvas = $("city");
const ctx = canvas.getContext("2d");
const still = document.createElement("canvas");
let W, H, ground, sky, stars = [], lamps = [];

function buildCity() {
  const cssW = canvas.clientWidth, cssH = canvas.clientHeight;
  const px = cssW < 760 ? 3 : 4;
  W = canvas.width = still.width = Math.ceil(cssW / px);
  H = canvas.height = still.height = Math.ceil(cssH / px);
  ground = Math.round($("heroDialog").offsetTop / px) - 7; // the road runs just above the dialog
  sky = SKY[root.dataset.theme] || SKY.night;

  const g = still.getContext("2d");
  const box = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  let seed = 7; // same city on every visit
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // Sky bands, with a checkerboard row where two bands meet
  const band = Math.ceil(ground / sky.bands.length);
  sky.bands.forEach((c, i) => {
    box(c, 0, i * band, W, band);
    if (i) for (let row = 0; row < 4; row++) for (let x = (row % 2) + (row > 1 ? row : 0); x < W; x += row > 1 ? 4 : 2) box(c, x, i * band - 1 - row, 1, 1);
  });

  // Moon or sun
  const r = W < 160 ? 9 : 14, ox = Math.round(W * (W < 160 ? 0.84 : 0.8)), oy = Math.round(ground * 0.2) + 4;
  for (let y = -r; y <= r; y++) {
    const half = Math.round(Math.sqrt(r * r - y * y));
    box(sky.orb, ox - half, oy + y, half * 2, 1);
  }
  if (sky === SKY.night) {
    box(sky.orbShade, ox - r / 2, oy - r / 3, r / 3, r / 3);
    box(sky.orbShade, ox + r / 4, oy + r / 4, r / 2.5, r / 4);
  }

  stars = [];
  if (sky === SKY.night) for (let i = 0; i < W / 4; i++) stars.push({ x: Math.floor(rnd() * W), y: Math.floor(rnd() * ground * 0.6), p: rnd() * 6 });

  // Far row of buildings
  const tall = Math.min(ground * 0.72, 115);
  for (let x = -4; x < W;) {
    const w = 8 + rnd() * 14, h = tall * (0.2 + rnd() * 0.28);
    box(sky.far, x, ground - h, w, h);
    x += w;
  }

  lamps = [];
  const windows = (x, y, w, h) => {
    for (let wy = y + 3; wy < y + h - 2; wy += 4) for (let wx = x + 2; wx < x + w - 2; wx += 3) {
      const on = rnd() > 0.55;
      box(on ? sky.lit : sky.unlit, wx, wy, 1, 2);
      if (on && rnd() > 0.93) lamps.push({ x: Math.round(wx), y: Math.round(wy), p: rnd() * 9 });
    }
  };
  const tower = (x, w, h) => {
    x = Math.round(x); w = Math.round(w); h = Math.round(h);
    box(sky.near, x, ground - h, w, h);
    box(sky.side, x, ground - h, 1, h);
    windows(x, ground - h, w, h);
  };

  // Near row, leaving gaps for the two landmarks
  const l81 = Math.round(W * (W < 160 ? 0.58 : 0.66)), bit = Math.round(W * (W < 160 ? 0.16 : 0.42));
  for (let x = -3; x < W;) {
    const w = 9 + rnd() * 12;
    tower(x, w, tall * (0.12 + rnd() * 0.24));
    x += w + 1;
  }
  // Landmark 81: a bundle of tubes that steps up to a spire
  [[-13, 6, .5], [8, 6, .56], [-8, 6, .7], [4, 5, .78], [-3, 7, .92]].forEach(([dx, w, h]) => tower(l81 + dx, w, tall * h));
  box(sky.side, l81, ground - tall * 1.02, 1, tall * 0.1);
  // Bitexco: a tapering tower with a helipad
  const bh = Math.round(tall * 0.74);
  for (let y = 0; y < bh; y++) {
    const half = Math.round(3 + 5 * Math.sin((0.35 + 0.65 * (y / bh)) * 2.2));
    box(sky.near, bit - half, ground - bh + y, half * 2, 1);
    box(sky.side, bit - half, ground - bh + y, 1, 1);
    if (y % 4 === 2) for (let x = bit - half + 2; x < bit + half - 1; x += 3) box(rnd() > .5 ? sky.lit : sky.unlit, x, ground - bh + y, 1, 2);
  }
  const pad = Math.round(ground - bh * 0.72);
  box(sky.side, bit + 5, pad, 9, 2);
  box(sky.near, bit + 5, pad + 2, 5, 1);

  // Road and river
  box(sky.road, 0, ground, W, 6);
  for (let x = 0; x < W; x += 10) box(sky.mark, x, ground + 3, 5, 1);
  box(sky.side, 0, ground + 6, W, 1);
  for (let y = ground + 7, i = 0; y < H; y += 6, i++) box(sky.water[i % 2], 0, y, W, 6);
  drawCity(performance.now());
}

const CLOUD = ["    #####       ", "  #########  ## ", " ###############", "################"];
const BIKE = ["     HH     ", "     HF     ", "    BBB  #  ", "    BBBBB#  ", "    BB   RR ", " RRRRR  RRR ", " RRRRRRRRR  ", " WWW    WWW ", " WkW    WkW ", " WWW    WWW "];
const BIKE_COLORS = { H: "#ffd45e", F: "#f2b48a", B: "#f4f1ff", R: "#ff6f6f", W: "#cfc6f2", k: "#0e0926", "#": "#cfc6f2" };

function sprite(rows, x, y, color) {
  rows.forEach((row, dy) => [...row].forEach((c, dx) => {
    if (c === " ") return;
    ctx.fillStyle = typeof color === "string" ? color : color[c];
    ctx.fillRect(x + dx, y + dy, 1, 1);
  }));
}

function drawCity(now) {
  const t = now / 1000;
  ctx.drawImage(still, 0, 0);
  stars.forEach((s) => {
    ctx.fillStyle = Math.sin(t * 1.5 + s.p) > -0.4 ? "#ffffff" : "#7d68c4";
    ctx.fillRect(s.x, s.y, 1, 1);
  });
  lamps.forEach((l) => {
    if (Math.sin(t * 0.7 + l.p) > 0.6) { ctx.fillStyle = sky.unlit; ctx.fillRect(l.x, l.y, 1, 2); }
  });
  const loop = (speed, offset, w) => Math.floor((t * speed + offset) % (W + w * 2)) - w;
  sprite(CLOUD, loop(1.5, W * 0.35, 16), Math.round(ground * 0.34), sky.cloud);
  sprite(CLOUD, loop(2.2, W * 0.9, 16), Math.round(ground * 0.16), sky.cloud);
  ctx.fillStyle = sky.shine;
  for (let i = 0; i < W / 5; i++) {
    const y = ground + 9 + ((i * 7) % Math.max(1, H - ground - 10));
    ctx.fillRect((i * 37 + Math.floor(t * 2 + i) % 5) % W, y, 2 + (i % 4), 1);
  }
  const bikeX = calm.matches ? Math.round(W * 0.3) : loop(16, W * 0.3, 10);
  sprite(BIKE, bikeX, ground - 7 + (calm.matches ? 0 : Math.floor(t * 4) % 2 && bikeX % 9 === 0 ? -1 : 0), BIKE_COLORS);
}

// 12 frames a second, and only while the hero is on screen
let heroVisible = true, last = 0;
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe(canvas);
function frame(now) {
  if (heroVisible && now - last > 80) { last = now; drawCity(now); }
  if (!calm.matches) requestAnimationFrame(frame);
}
new ResizeObserver(buildCity).observe(canvas);
buildCity();
requestAnimationFrame(frame);
document.fonts?.ready.then(buildCity);
