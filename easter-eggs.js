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

    globe: wrap(
      '<circle cx="32" cy="32" r="23" fill="#eef4f7" stroke="#4a7fa8" stroke-width="1.6"/>' +
        '<ellipse cx="32" cy="32" rx="10" ry="23" fill="none" stroke="#4a7fa8" stroke-width="1.3"/>' +
        '<path d="M9 32h46M13 21c11 5 27 5 38 0M13 43c11 5 27 5 38 0" fill="none" stroke="#4a7fa8" stroke-width="1.3"/>'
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

  /* the Ace Combat egg uses art from the user's own files,
     cropped to single views in assets/eggs */
  var PICS = {
    top: "f18-top",
    front: "f18-front",
    side: "f18-side",
    trigger: "trigger",
    wings: "wings",
    bird: "lfc-bird",
    old: "lfc-old",
    crest: "lfc-crest"
  };

  var EGGS = {
    hint: {
      seed: "egg",
      rain: ["egg"],
      text: "Find these on the rest of the pages to learn something about me."
    },
    lfc: {
      seed: "bird",
      rain: ["bird", "old", "crest"],
      text: "Once a red, always a red. YNWA :)"
    },
    ace: {
      seed: "top",
      rain: ["front", "side", "wings", "trigger"],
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
      text: "I really like coffee. South Indian filter coffee is my favourite, and it has not helped my caffeine dependency."
    },
    travel: {
      seed: "globe",
      rain: ["globe"],
      heading: "Countries I have visited",
      items: [
        ["Asia", "Indonesia, Jordan, Kazakhstan, Kuwait, Malaysia, Nepal, Singapore, Thailand, Turkey, UAE, Hong Kong and Macau"],
        ["Africa", "Mauritius"],
        ["North America", "Bahamas, Canada, USA"],
        ["Europe", "Denmark, Estonia, Finland, France, Germany, Italy, Russia, Spain, Switzerland, United Kingdom, Vatican City"]
      ]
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
    if (PICS[name]) {
      return '<img class="egg-pic" src="assets/eggs/' + PICS[name] + '.png" alt="">';
    }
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
    /* a share of the whole sheet, so the icon sits somewhere down the page */
    seedBtn.dataset.top = String(0.14 + Math.random() * 0.7);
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

    /* the icon scrolls with the sheet, so measure the sheet, not the window */
    var sheetHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body ? document.body.scrollHeight : 0
    );
    var top = sheetHeight * topShare;
    top = Math.min(Math.max(top, 120), Math.max(120, sheetHeight - SEED_SIZE - 80));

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
      text.textContent = cfg.items ? cfg.heading : cfg.text;
      note.appendChild(text);

      if (cfg.items) {
        note.classList.add("egg-note--list");
        var list = document.createElement("dl");
        list.className = "egg-countries";
        cfg.items.forEach(function (row) {
          var label = document.createElement("dt");
          label.textContent = row[0];
          var places = document.createElement("dd");
          places.textContent = row[1];
          list.appendChild(label);
          list.appendChild(places);
        });
        note.appendChild(list);
      }
    }

    var clock = document.createElement("p");
    clock.className = "egg-timer";
    clock.innerHTML = 'Back to normal in <span class="egg-count">20</span>s';
    note.appendChild(clock);

    overlay.appendChild(note);
    document.body.appendChild(overlay);
    document.body.classList.add("egg-open");
    closeBtn.focus({ preventScroll: true });

    /* the note is marked modal, so Tab must stay inside it */
    note.addEventListener("keydown", function (event) {
      if (event.key !== "Tab" || !overlay) return;
      var items = note.querySelectorAll('a[href], button, iframe, [tabindex]:not([tabindex="-1"])');
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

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
