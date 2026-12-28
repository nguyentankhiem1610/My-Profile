// Little pixel bots that wander over the page. Two walk along the bottom edge,
// one flies around. Click a bot and it says something.
(() => {
  const SIZE = 14; // sprite is 14 x 14 pixels
  const BODY = [
    "      a       ",
    "      o       ",
    "  oooooooooo  ",
    " obbbbbbbbbbo ",
    " obssssssssbo ",
    "aobssssssssboa",
    "aobssssssssboa",
    " obbbbbbbbbbo ",
    "  oooooooooo  ",
    "   obbaabbo   ",
    "   obbbbbbo   ",
    "   oooooooo   ",
  ];
  const FEET = {
    stand: ["   bb    bb   ", "   bb    bb   "],
    step1: ["   bb    bb   ", "   bb         "],
    step2: ["   bb    bb   ", "         bb   "],
    fly1: ["     ffff     ", "      ff      "],
    fly2: ["    ffffff    ", "     ffff     "],
  };
  const BOTS = [
    { color: "#a583ff", accent: "#ffd45e", lines: ["Hi! Welcome to Khiem's page.", "Beep boop. Scroll down for projects.", "Try the day and night button."] },
    { color: "#ffd45e", accent: "#ff7a6b", flies: true, lines: ["FunGrid has six games. Bring friends!", "Nuti teaches English. I'm learning too.", "Nice view of the city from here."] },
    { color: "#58dba8", accent: "#a583ff", lines: ["Got a question? Press the mail button.", "I walk, therefore I am.", "There is music in the top bar."], wideOnly: true },
  ];

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = document.getElementById("botToggle");
  const layer = document.createElement("div");
  layer.className = "bots";
  layer.setAttribute("aria-hidden", "true"); // decoration only
  document.body.append(layer);

  const rand = (min, max) => min + Math.random() * (max - min);
  const view = () => ({ w: root.clientWidth, h: window.innerHeight });
  const px = () => (view().w < 760 ? 3 : 4);

  const bots = BOTS.map((b, i) => {
    const node = document.createElement("div");
    node.className = "bot" + (b.wideOnly ? " wide-only" : "");
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIZE;
    const bubble = document.createElement("p");
    bubble.hidden = true;
    node.append(bubble, canvas);
    layer.append(node);
    const bot = { ...b, node, canvas, bubble, line: 0, dir: 1, x: 0, y: 0, tx: 0, ty: 0, rest: rand(0, 2), quiet: 0, blink: rand(1, 4), talk: 5 + i * 9 };
    canvas.addEventListener("click", (e) => {
      // A bot standing on a link or button hands the click over to it
      const under = document.elementsFromPoint(e.clientX, e.clientY).map((n) => n.closest("a, button")).find(Boolean);
      if (under) return under.click();
      speak(bot);
      bot.rest = 4;
    });
    return bot;
  });

  function speak(bot) {
    bot.bubble.textContent = bot.lines[bot.line++ % bot.lines.length];
    bot.bubble.hidden = false;
    bot.quiet = 4;
  }

  // Walkers pick a spot on the bottom edge, clear of the mail button.
  // The flyer rests at the left or right edge, so it does not sit on the text.
  function pickTarget(bot) {
    const { w, h } = view(), size = SIZE * px();
    if (bot.flies) {
      bot.tx = bot.x < w / 2 ? w - size - 12 : 12;
      bot.ty = rand(90, Math.max(100, h - size * 3));
    } else {
      bot.tx = rand(8, Math.max(9, w - size - 100));
      bot.ty = h - size;
    }
  }

  function draw(bot, moving, t) {
    const g = bot.canvas.getContext("2d");
    const step = Math.floor(t * 6) % 2;
    const feet = bot.flies ? (step ? "fly1" : "fly2") : moving ? (step ? "step1" : "step2") : "stand";
    const colors = { o: "#0e0926", b: bot.color, a: bot.accent, s: "#1d1440", f: step ? "#ff7a6b" : "#ffb13d" };
    g.clearRect(0, 0, SIZE, SIZE);
    [...BODY, ...FEET[feet]].forEach((row, y) => [...row].forEach((c, x) => {
      if (c === " ") return;
      g.fillStyle = colors[c];
      g.fillRect(x, y, 1, 1);
    }));
    // Eyes look where the bot is going. The mouth moves while it talks.
    const look = moving ? bot.dir : 0;
    g.fillStyle = "#7ff3ff";
    const shut = bot.blink < 0.15;
    g.fillRect(4 + look, shut ? 5 : 4, 2, shut ? 1 : 2);
    g.fillRect(8 + look, shut ? 5 : 4, 2, shut ? 1 : 2);
    if (!bot.bubble.hidden && step) g.fillRect(6 + look, 6, 2, 1);
  }

  function update(bot, dt, t) {
    const { w, h } = view(), size = SIZE * px();
    bot.blink -= dt;
    if (bot.blink < 0) bot.blink = rand(2, 5);
    if (!bot.bubble.hidden && (bot.quiet -= dt) < 0) bot.bubble.hidden = true;
    if (!calm.matches && (bot.talk -= dt) < 0) { bot.talk = rand(25, 40); speak(bot); }

    // Stay on screen when the window changes size
    bot.x = Math.min(bot.x, w - size - 4);
    bot.y = bot.flies ? Math.min(bot.y, h - size) : h - size;
    if (!bot.flies) bot.ty = bot.y;

    let moving = false;
    if (!calm.matches) {
      if (bot.rest > 0) {
        bot.rest -= dt;
        if (bot.rest <= 0) pickTarget(bot);
      } else {
        const dx = bot.tx - bot.x, dy = bot.ty - bot.y, far = Math.hypot(dx, dy);
        const go = (bot.flies ? 110 : 55) * dt;
        if (far <= go) { bot.x = bot.tx; bot.y = bot.ty; bot.rest = rand(2, bot.flies ? 9 : 5); }
        else { bot.x += (dx / far) * go; bot.y += (dy / far) * go; bot.dir = Math.sign(dx) || 1; moving = true; }
      }
    }
    const bob = bot.flies && !calm.matches ? Math.round(Math.sin(t * 3)) * px() : 0;
    bot.node.style.transform = `translate(${Math.round(bot.x)}px, ${Math.round(bot.y + bob)}px)`;
    // Never catch a click meant for the page while flying across it
    bot.node.classList.toggle("passing", moving && !!bot.flies);
    // Keep the bubble inside the window
    if (!bot.bubble.hidden) {
      const half = bot.bubble.offsetWidth / 2, mid = bot.x + size / 2;
      const shift = Math.max(half + 8 - mid, 0) + Math.min(w - 8 - half - mid, 0);
      bot.bubble.style.transform = `translateX(calc(-50% + ${Math.round(shift)}px))`;
    }
    draw(bot, moving, t);
  }

  let on = true, last = 0;
  try { on = localStorage.getItem("bots") !== "off"; } catch (e) { }

  function loop(now) {
    if (!on) return;
    if (now - last > 33) {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      bots.forEach((b) => update(b, dt, now / 1000));
    }
    requestAnimationFrame(loop);
  }

  function show(value) {
    on = value;
    layer.hidden = !on;
    toggle.setAttribute("aria-pressed", String(on));
    if (on) requestAnimationFrame(loop);
  }
  toggle.addEventListener("click", () => {
    show(!on);
    try { localStorage.setItem("bots", on ? "on" : "off"); } catch (e) { }
  });

  const { w, h } = view();
  bots.forEach((b, i) => {
    b.x = b.flies ? w - SIZE * px() - 12 : w * (i ? 0.7 : 0.06);
    b.y = b.flies ? h * 0.3 : h - SIZE * px();
  });
  show(on);
})();
