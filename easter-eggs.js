/* ---------------------------------------------------------------
   Easter eggs
   One small icon per page, drawn inline so the site stays static.
   Click it: icons rain down, a note appears, twenty seconds later
   everything goes back to normal.
   --------------------------------------------------------------- */
(function () {
  "use strict";

  var wrap = function (inner) {
    return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + inner + "</svg>";
  };

  var ICONS = {
    egg: wrap(
      '<ellipse cx="32" cy="35" rx="18" ry="24" fill="#f7e8c6" stroke="#b98c4a" stroke-width="1.6"/>' +
        '<path d="M17 28c5 2 7 6 8 6s3-7 7-7 6 7 7 7 4-5 8-6" fill="none" stroke="#e2718f" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M16 42c5 1 7 5 8 5s4-7 8-7 5 7 8 7 4-4 8-5" fill="none" stroke="#4fb3ad" stroke-width="3.2" stroke-linecap="round"/>' +
        '<circle cx="25" cy="17" r="2.4" fill="#e9a23b"/><circle cx="40" cy="20" r="2" fill="#7fbf7a"/><circle cx="24" cy="52" r="2" fill="#7f9fd0"/>'
    ),

    lfcNew: wrap(
      '<path d="M7 5h50v29c0 15-14 23-25 26C21 57 7 49 7 34V5z" fill="#c8102e" stroke="#8d0b20" stroke-width="1.4"/>' +
        '<g fill="#fff">' +
        '<path d="M31 27l-9-7 4 12z"/>' +
        '<path d="M33 24c0-3 1-5 3-6l2 3c-2 1-3 3-3 6v8l-2 2z"/>' +
        '<path d="M36 17a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>' +
        '<path d="M39 19l5 2-5 2z"/>' +
        '<path d="M30 36v7M34 36v7" stroke="#fff" stroke-width="1.7"/>' +
        "</g>" +
        '<text x="32" y="54" font-family="Georgia, serif" font-size="6.4" font-weight="700" fill="#fff" text-anchor="middle">L.F.C.</text>'
    ),

    lfcOld: wrap(
      '<path d="M8 6h48v26c0 15-13 22-24 25C21 54 8 47 8 32V6z" fill="#f7f3e8" stroke="#1f6b3b" stroke-width="2"/>' +
        '<path d="M8 6h48v9H8z" fill="#c8102e"/>' +
        '<g fill="#c8102e">' +
        '<path d="M29 30l-8-6 4 10z"/>' +
        '<path d="M31 27c0-3 1-4 3-5l2 2c-2 1-3 2-3 5v7l-2 2z"/>' +
        '<circle cx="36" cy="23" r="2.6"/>' +
        '<path d="M38 24l5 2-5 2z"/>' +
        '<path d="M29 37v6M33 37v6" stroke="#c8102e" stroke-width="1.6"/>' +
        "</g>" +
        '<text x="32" y="52" font-family="Georgia, serif" font-size="5.6" font-weight="700" fill="#1f6b3b" text-anchor="middle">EST 1892</text>'
    ),

    cd: wrap(
      '<circle cx="32" cy="32" r="27" fill="#cfd6dd" stroke="#8d96a1" stroke-width="1.4"/>' +
        '<path d="M32 5a27 27 0 0 1 23 14L32 32z" fill="#e8b7d4" opacity=".75"/>' +
        '<path d="M55 19a27 27 0 0 1-3 22L32 32z" fill="#a9d8e6" opacity=".75"/>' +
        '<path d="M52 41a27 27 0 0 1-20 18L32 32z" fill="#f2e2a9" opacity=".7"/>' +
        '<path d="M32 59A27 27 0 0 1 9 46l23-14z" fill="#b9e3c4" opacity=".6"/>' +
        '<circle cx="32" cy="32" r="9" fill="#f2efe7" stroke="#a9b0b8" stroke-width="1"/>' +
        '<circle cx="32" cy="32" r="3.4" fill="#6f7781"/>' +
        '<path d="M32 5a27 27 0 0 1 19 8" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>'
    ),

    ball: wrap(
      '<circle cx="32" cy="32" r="26" fill="#fffdf6" stroke="#2c2c2c" stroke-width="1.8"/>' +
        '<path d="M32 19l11 8-4 13H25l-4-13z" fill="#242424"/>' +
        '<path d="M27 6l5 8 5-8z" fill="#242424"/>' +
        '<path d="M8 27l10 5-2 9-9 1z" fill="#242424"/>' +
        '<path d="M56 27l-10 5 2 9 9 1z" fill="#242424"/>' +
        '<path d="M22 57l3-9 7 2 7-2 3 9z" fill="#242424"/>' +
        '<path d="M32 19V7M43 27l9-5M39 40l9 8M25 40l-9 8M21 27l-9-4" fill="none" stroke="#3a3a3a" stroke-width="1.3"/>'
    ),

    f18: wrap(
      '<path d="M32 3l3 9v10l20 12v6l-20-5v9l7 6v5l-10-4-10 4v-5l7-6v-9l-20 5v-6l20-12V12z" fill="#93a0ad" stroke="#586470" stroke-width="1.3"/>' +
        '<path d="M32 10l2 7-2 5-2-5z" fill="#cfe6f2"/>' +
        '<path d="M25 43l-4 12 6-2zM39 43l4 12-6-2z" fill="#7b8895"/>'
    ),

    f35: wrap(
      '<path d="M32 4l4 14 22 11-1 6-20-4 2 9 6 7-2 4-11-4-11 4-2-4 6-7 2-9-20 4-1-6 22-11z" fill="#9daab6" stroke="#5b6773" stroke-width="1.3"/>' +
        '<path d="M32 12l2 8-2 4-2-4z" fill="#d4e8f3"/>'
    ),

    su57: wrap(
      '<path d="M32 3l4 17 25 9-1 5-24-3 3 11 8 7-2 4-13-4-13 4-2-4 8-7 3-11-24 3-1-5 25-9z" fill="#7d8b99" stroke="#4f5a66" stroke-width="1.2"/>' +
        '<circle cx="32" cy="31" r="3.4" fill="#c0392b"/>' +
        '<path d="M29 14h6l-3 8z" fill="#cfe0ec"/>'
    ),

    trigger: wrap(
      '<g stroke="#cf3b2e" stroke-width="6.5" stroke-linecap="round" fill="none">' +
        '<path d="M13 12c7 9 9 20 9 35"/><path d="M27 9c7 10 9 21 9 37"/><path d="M41 12c6 10 8 20 8 34"/>' +
        "</g>" +
        '<g stroke="#f0715f" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85">' +
        '<path d="M13 13c6 9 8 20 8 33"/><path d="M27 10c6 10 8 21 8 35"/><path d="M41 13c5 10 7 20 7 32"/>' +
        "</g>"
    ),

    rex: wrap(
      '<g fill="#eaf3fb" stroke="#7fa9cf" stroke-width="1.2">' +
        '<path d="M32 42C27 30 27 18 32 8c5 10 5 22 0 34z"/>' +
        '<path d="M32 42C27 30 27 18 32 8c5 10 5 22 0 34z" transform="rotate(-30 32 43)"/>' +
        '<path d="M32 42C27 30 27 18 32 8c5 10 5 22 0 34z" transform="rotate(30 32 43)"/>' +
        '<path d="M32 42C27 30 27 18 32 8c5 10 5 22 0 34z" transform="rotate(-54 32 43)"/>' +
        '<path d="M32 42C27 30 27 18 32 8c5 10 5 22 0 34z" transform="rotate(54 32 43)"/>' +
        "</g>" +
        '<circle cx="32" cy="43" r="3.4" fill="#2f6fa8"/>'
    ),

    coffee: wrap(
      '<path d="M20 22h24l-3 30a6 6 0 0 1-6 5h-6a6 6 0 0 1-6-5z" fill="#fffdf6" stroke="#8c7d69" stroke-width="1.5"/>' +
        '<rect x="16" y="15" width="32" height="9" rx="3" fill="#6d4d34"/>' +
        '<rect x="23" y="33" width="18" height="10" fill="#c98a4b"/>' +
        '<path d="M26 11c3-3 0-5 2-8M36 11c3-3 0-5 2-8" stroke="#b9afa0" stroke-width="2" stroke-linecap="round" fill="none"/>'
    ),

    money: wrap(
      '<rect x="12" y="11" width="44" height="12" rx="2" fill="#a9c79c" stroke="#5d8253" stroke-width="1.2" transform="rotate(-6 34 17)"/>' +
        '<rect x="7" y="24" width="50" height="28" rx="3" fill="#cfe3c4" stroke="#5d8253" stroke-width="1.6"/>' +
        '<rect x="7" y="30" width="50" height="3" fill="#8fb182"/>' +
        '<circle cx="32" cy="40" r="7.5" fill="none" stroke="#4f7a4a" stroke-width="1.8"/>' +
        '<text x="32" y="44" font-family="Georgia, serif" font-size="9" fill="#3f6a3b" text-anchor="middle">&#8364;</text>'
    ),

    pc: wrap(
      '<rect x="17" y="4" width="30" height="56" rx="5" fill="#2a3038" stroke="#141a20" stroke-width="1.5"/>' +
        '<rect x="22" y="9" width="20" height="5" rx="2" fill="#3d454e"/>' +
        '<rect x="22" y="18" width="20" height="16" rx="2" fill="#1a1f26" stroke="#48515b"/>' +
        '<path d="M25 20v12M29 20v12" stroke="#5fd8ff" stroke-width="2.6"/>' +
        '<path d="M33 20v12M37 20v12" stroke="#c66bf2" stroke-width="2.6"/>' +
        '<rect x="22" y="38" width="20" height="10" rx="2" fill="#151a20" stroke="#48515b"/>' +
        '<circle cx="32" cy="53" r="2.6" fill="#5be08a"/>'
    )
  };

  var EGGS = {
    hint: {
      seed: "egg",
      rain: ["egg"],
      text: "Find these on the rest of the pages to learn something about me."
    },
    lfc: {
      seed: "lfcNew",
      rain: ["lfcOld", "lfcNew"],
      text: "Once a red, always a red. YNWA :)"
    },
    ace: {
      seed: "f18",
      rain: ["f35", "su57", "trigger", "rex"],
      text: "Ace Combat is my favourite game series of all time."
    },
    pc: {
      seed: "pc",
      rain: ["pc"],
      text: "I built my first custom PC on 06.01.21. It was my gateway drug into technology."
    },
    coffee: {
      seed: "coffee",
      rain: ["coffee"],
      text: "I have a severe caffeine dependency and often need to drink at least three cups of coffee a day."
    },
    ball: {
      seed: "ball",
      rain: ["ball"],
      text: "A shoutout to Abhirup, who we call Balls, who was with me for most of these projects and on call with me while I built this site at 3AM."
    },
    money: {
      seed: "money",
      rain: ["money"],
      text: "I manage the finances for my mom and me. In fact, I almost majored in it instead."
    },
    cd: {
      seed: "cd",
      rain: ["cd"],
      text: "I promise this is the only one.",
      player: true
    }
  };

  var key = document.body.getAttribute("data-egg");
  var cfg = key && EGGS[key];
  if (!cfg) return;

  var SEED_SIZE = 50;
  var reduced =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("a11y-calm");
  var isHint = key === "hint";
  var timer = null;
  var overlay = null;
  var seedBtn = null;
  var hintBox = null;

  function icon(name) {
    return ICONS[name] || "";
  }

  function buildRain(kinds, count) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var size = 24 + Math.random() * 30;
      var el = document.createElement("span");
      el.className = "egg-fall" + (reduced ? " egg-fall--still" : "");
      el.innerHTML = icon(kinds[i % kinds.length]);
      el.style.left = Math.random() * 94 + "%";
      el.style.width = size.toFixed(0) + "px";
      el.style.height = size.toFixed(0) + "px";
      if (reduced) {
        el.style.top = 6 + Math.random() * 84 + "%";
        el.style.transform = "rotate(" + (Math.random() * 60 - 30).toFixed(0) + "deg)";
      } else {
        el.style.setProperty("--spin", ((Math.random() < 0.5 ? -1 : 1) * (200 + Math.random() * 320)).toFixed(0) + "deg");
        el.style.setProperty("--drift", (Math.random() * 80 - 40).toFixed(0) + "px");
        el.style.animationDuration = (4 + Math.random() * 4).toFixed(2) + "s";
        el.style.animationDelay = (-Math.random() * 8).toFixed(2) + "s";
      }
      frag.appendChild(el);
    }
    return frag;
  }

  /* Layout offsets, not getBoundingClientRect: the sheet is mid-turn when
     this runs, and a rotated rect is narrower than the paper actually is. */
  function pageGap(side) {
    var page = document.querySelector(".page");
    if (!page) return 0;
    var left = page.offsetLeft;
    var right = left + page.offsetWidth;
    var gap = side === "right" ? document.documentElement.clientWidth - right : left;
    return Math.max(0, gap);
  }

  /* The spot is rolled once and then kept, so scrolling never moves the
     icon and a resize re-measures the desk instead of re-rolling it. */
  function rollSeed() {
    if (!seedBtn) return;
    var side = Math.random() < 0.5 ? "left" : "right";
    seedBtn.dataset.side = side;
    seedBtn.dataset.share = String(Math.random());
    seedBtn.dataset.top = String(
      side === "left" ? 0.34 + Math.random() * 0.38 : 0.14 + Math.random() * 0.26
    );
  }

  function placeSeed() {
    if (!seedBtn || isHint) return;
    if (!seedBtn.dataset.side) rollSeed();

    var side = seedBtn.dataset.side === "right" ? "right" : "left";
    var share = parseFloat(seedBtn.dataset.share || "0.5");
    var topShare = parseFloat(seedBtn.dataset.top || "0.4");
    var gap = pageGap(side);
    var edge = 10;
    var offset =
      gap >= SEED_SIZE + edge * 2
        ? edge + share * (gap - SEED_SIZE - edge * 2)
        : Math.max(0, (gap - SEED_SIZE) / 2);

    var top = window.innerHeight * topShare;
    top = Math.min(Math.max(top, 76), Math.max(76, window.innerHeight - SEED_SIZE - 90));

    seedBtn.style.top = Math.round(top) + "px";
    seedBtn.style.left = side === "left" ? Math.round(offset) + "px" : "auto";
    seedBtn.style.right = side === "right" ? Math.round(offset) + "px" : "auto";
  }

  function placeHint() {
    if (!hintBox) return;
    hintBox.style.bottom = "12vh";
    hintBox.style.right = Math.max(10, pageGap("right") / 2 - 40) + "px";
  }

  function buildSeed() {
    seedBtn = document.createElement("button");
    seedBtn.type = "button";
    seedBtn.className = "egg-seed";
    seedBtn.setAttribute("aria-label", isHint ? "Click me for a hidden note" : "A hidden note — click to open");
    seedBtn.innerHTML = '<span class="egg-bob">' + icon(cfg.seed) + "</span>";
    seedBtn.addEventListener("click", open);

    if (!isHint) {
      document.body.appendChild(seedBtn);
      placeSeed();
      return;
    }

    hintBox = document.createElement("div");
    hintBox.className = "egg-hint";
    hintBox.innerHTML =
      '<span class="egg-click" aria-hidden="true">click me</span>' +
      '<svg class="egg-arrow" viewBox="0 0 54 30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
      '<path d="M3 13c13-1 24 2 34 8"/>' +
      '<path d="M31 15l7 6-9 2"/>' +
      "</svg>";
    hintBox.appendChild(seedBtn);
    document.body.appendChild(hintBox);
    placeHint();
  }

  function close() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    if (overlay) {
      overlay.remove();
      overlay = null;
    }
    document.body.classList.remove("egg-open");
    if (seedBtn) {
      seedBtn.focus({ preventScroll: true });
      if (!isHint) {
        seedBtn.style.opacity = "0";
        window.setTimeout(function () {
          if (!seedBtn) return;
          rollSeed();
          placeSeed();
          seedBtn.style.opacity = "";
        }, 240);
      }
    }
  }

  function open() {
    if (overlay) return;

    overlay = document.createElement("div");
    overlay.className = "egg-overlay";
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) close();
    });

    var rain = document.createElement("div");
    rain.className = "egg-rain";
    rain.setAttribute("aria-hidden", "true");
    rain.appendChild(buildRain(cfg.rain, cfg.player ? 12 : 28));
    overlay.appendChild(rain);

    var note = document.createElement("div");
    note.className = "egg-note" + (cfg.player ? " egg-note--player" : "");
    note.setAttribute("role", "dialog");
    note.setAttribute("aria-modal", "true");
    note.setAttribute("aria-label", "A hidden note about me");

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "egg-close";
    closeBtn.setAttribute("aria-label", "Close");
    closeBtn.innerHTML = "&times;";
    closeBtn.addEventListener("click", close);
    note.appendChild(closeBtn);

    if (cfg.player) {
      var frame = document.createElement("div");
      frame.className = "egg-player";
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0";
      iframe.title = "Never Gonna Give You Up — Rick Astley";
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.setAttribute("allowfullscreen", "");
      frame.appendChild(iframe);
      note.appendChild(frame);

      var sub = document.createElement("p");
      sub.className = "egg-sub";
      sub.textContent = cfg.text;
      note.appendChild(sub);
    } else {
      var text = document.createElement("p");
      text.className = "egg-text";
      text.textContent = cfg.text;
      note.appendChild(text);
    }

    var clock = document.createElement("p");
    clock.className = "egg-timer";
    clock.innerHTML = 'Back to normal in <span class="egg-count">20</span>s';
    note.appendChild(clock);

    overlay.appendChild(note);
    document.body.appendChild(overlay);
    document.body.classList.add("egg-open");
    closeBtn.focus({ preventScroll: true });

    var left = 20;
    var counter = clock.querySelector(".egg-count");
    timer = window.setInterval(function () {
      left -= 1;
      if (counter) counter.textContent = String(Math.max(left, 0));
      if (left <= 0) close();
    }, 1000);
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && overlay) close();
  });

  var resizeTimer = null;
  function reposition() {
    if (isHint) placeHint();
    else placeSeed();
  }

  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(reposition, 140);
  });

  buildSeed();
  window.requestAnimationFrame(reposition);
  window.addEventListener("load", reposition);

  /* measure again whenever the sheet itself changes size */
  if (typeof window.ResizeObserver === "function") {
    var sheet = document.querySelector(".page");
    if (sheet) new window.ResizeObserver(reposition).observe(sheet);
  }
})();
