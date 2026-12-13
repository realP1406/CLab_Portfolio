/* ---------------------------------------------------------------
   Shared page behaviour.

   Three small things, all local and dependency-free: the
   accessibility menu, the traces on the board that light up under a
   label, and the 3D page turn between pages. The site stays static.
   --------------------------------------------------------------- */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- accessibility menu ---------- */

  var KEY = "params-a11y";
  var OPTIONS = ["large-text", "contrast", "calm", "underline", "dyslexic"];
  var state = {};

  try {
    var saved = JSON.parse(window.localStorage.getItem(KEY) || "{}");
    if (saved && typeof saved === "object") {
      OPTIONS.forEach(function (name) {
        state[name] = saved[name] === true;
      });
    }
  } catch (error) {
    /* storage blocked: the defaults are fine */
  }

  var trigger = document.querySelector("[data-a11y-trigger]");
  var panel = document.getElementById("a11y-panel");

  function paint() {
    OPTIONS.forEach(function (name) {
      root.classList.toggle("a11y-" + name, state[name] === true);
    });

    if (panel) {
      var boxes = panel.querySelectorAll("[data-a11y-toggle]");
      for (var i = 0; i < boxes.length; i++) {
        boxes[i].checked = state[boxes[i].getAttribute("data-a11y-toggle")] === true;
      }
    }
  }

  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (error) {
      /* private mode; the choice still applies for this visit */
    }
  }

  function setPanel(open) {
    if (!panel || !trigger) return;
    panel.hidden = !open;
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (trigger && panel) {
    trigger.addEventListener("click", function () {
      setPanel(panel.hidden);
    });

    panel.addEventListener("change", function (event) {
      var name = event.target.getAttribute("data-a11y-toggle");
      if (!name || OPTIONS.indexOf(name) === -1) return;
      state[name] = event.target.checked === true;
      paint();
      save();
    });

    var reset = panel.querySelector("[data-a11y-reset]");
    if (reset) {
      reset.addEventListener("click", function () {
        OPTIONS.forEach(function (name) {
          state[name] = false;
        });
        paint();
        save();
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || panel.hidden) return;
      setPanel(false);
      trigger.focus({ preventScroll: true });
    });

    document.addEventListener("pointerdown", function (event) {
      if (panel.hidden) return;
      if (panel.contains(event.target) || trigger.contains(event.target)) return;
      setPanel(false);
    });
  }

  paint();
  save();

  /* ---------- the board: a label lights its own trace ---------- */

  var labels = document.querySelectorAll(".callout[data-leader]");

  function light(link, on) {
    var key = link.getAttribute("data-leader");
    if (!key) return;
    var marks = document.querySelectorAll('[data-leader="' + key + '"]');
    for (var i = 0; i < marks.length; i++) {
      marks[i].classList.toggle("is-lit", on);
    }
  }

  Array.prototype.forEach.call(labels, function (link) {
    link.addEventListener("mouseenter", function () {
      light(link, true);
    });
    link.addEventListener("mouseleave", function () {
      light(link, false);
    });
    link.addEventListener("focus", function () {
      light(link, true);
    });
    link.addEventListener("blur", function () {
      light(link, false);
    });
  });

  /* ---------- circuit figures: draw in when they come into view ---------- */

  root.classList.add("js-reveal");

  var circuits = document.querySelectorAll("[data-circuit]");

  Array.prototype.forEach.call(circuits, function (circuit) {
    var traces = circuit.querySelectorAll(".trace");
    for (var i = 0; i < traces.length; i++) {
      traces[i].setAttribute("pathLength", "1");
    }
  });

  /* ---------- rough.js: give the figures a pencil line ---------- */

  if (window.rough && circuits.length) {
    Array.prototype.forEach.call(circuits, function (circuit) {
      var svg = circuit.querySelector("svg");
      if (!svg) return;

      var sketcher = window.rough.svg(svg);
      var shapes = svg.querySelectorAll("rect.tag, rect.chip, rect.amber-node, circle.tag");

      Array.prototype.forEach.call(shapes, function (shape, index) {
        var options = {
          roughness: 1.1,
          bowing: 0.85,
          strokeWidth: 2,
          seed: 7 + index * 13
        };
        var node = null;

        if (shape.tagName.toLowerCase() === "circle") {
          var cx = parseFloat(shape.getAttribute("cx"));
          var cy = parseFloat(shape.getAttribute("cy"));
          var radius = parseFloat(shape.getAttribute("r"));
          node = sketcher.circle(cx, cy, radius * 2, options);
        } else {
          node = sketcher.rectangle(
            parseFloat(shape.getAttribute("x")),
            parseFloat(shape.getAttribute("y")),
            parseFloat(shape.getAttribute("width")),
            parseFloat(shape.getAttribute("height")),
            options
          );
        }

        if (!node) return;

        node.setAttribute("class", shape.getAttribute("class") + " rough-shape");
        node.setAttribute("aria-hidden", "true");

        var strokes = node.querySelectorAll("path");
        for (var i = 0; i < strokes.length; i++) {
          strokes[i].removeAttribute("stroke");
          strokes[i].removeAttribute("stroke-width");
          strokes[i].removeAttribute("fill");
        }

        shape.parentNode.replaceChild(node, shape);
      });
    });
  }

  if ("IntersectionObserver" in window) {
    var watch = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        watch.unobserve(entry.target);
      });
    }, { threshold: 0.25 });

    Array.prototype.forEach.call(circuits, function (circuit) {
      watch.observe(circuit);
    });
  } else {
    Array.prototype.forEach.call(circuits, function (circuit) {
      circuit.classList.add("is-visible");
    });
  }

  /* hover or focus a tag to light its own trace */
  Array.prototype.forEach.call(document.querySelectorAll(".circuit .fig-tag[data-part]"), function (tag) {
    if (!tag.hasAttribute("tabindex")) tag.setAttribute("tabindex", "0");

    function lightPart(on) {
      var key = tag.getAttribute("data-part");
      var circuit = tag.closest ? tag.closest("[data-circuit]") : null;
      if (!key || !circuit) return;
      var marks = circuit.querySelectorAll('[data-part="' + key + '"]');
      for (var i = 0; i < marks.length; i++) {
        marks[i].classList.toggle("is-active", on);
      }
    }

    tag.addEventListener("mouseenter", function () { lightPart(true); });
    tag.addEventListener("mouseleave", function () { lightPart(false); });
    tag.addEventListener("focus", function () { lightPart(true); });
    tag.addEventListener("blur", function () { lightPart(false); });
  });

  /* ---------- the board wakes up once per visit ---------- */

  var board = document.querySelector(".sketch-card");

  if (board) {
    var booted = true;
    try {
      booted = window.sessionStorage.getItem("params-boot") === "1";
    } catch (error) {
      /* storage blocked: skip the boot */
    }

    if (!booted && !motionOff()) {
      var boardLabels = board.querySelectorAll(".callout[data-leader]");

      Array.prototype.forEach.call(boardLabels, function (link, index) {
        var key = link.getAttribute("data-leader");
        var delay = 120 + index * 110;
        var marks = board.querySelectorAll('[data-leader="' + key + '"]');
        Array.prototype.forEach.call(marks, function (mark) {
          mark.style.setProperty("--boot-delay", delay + "ms");
        });
      });

      board.classList.add("boot-run");
      window.setTimeout(function () {
        board.classList.remove("boot-run");
      }, 2200);

      try {
        window.sessionStorage.setItem("params-boot", "1");
      } catch (error) {
        /* no session store: it just boots again next time */
      }
    }
  }

  /* ---------- mark the pages already opened in this session ---------- */

  try {
    var pageName = window.location.pathname.split("/").pop() || "index.html";
    /* pretty URLs drop the .html, so compare the names the links use */
    if (pageName.indexOf(".") === -1) pageName += ".html";
    var visited = JSON.parse(window.sessionStorage.getItem("params-visited") || "[]");
    if (!Array.isArray(visited)) visited = [];
    if (pageName !== "index.html" && visited.indexOf(pageName) === -1) visited.push(pageName);
    window.sessionStorage.setItem("params-visited", JSON.stringify(visited));

    var keyLinks = document.querySelectorAll(".sketch-key a");
    for (var k = 0; k < keyLinks.length; k++) {
      if (visited.indexOf(keyLinks[k].getAttribute("href")) === -1) continue;
      keyLinks[k].parentNode.classList.add("is-visited");
    }
  } catch (error) {
    /* no session store: no ticks */
  }

  /* ---------- the 3D page turn ---------- */

  var calm = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  function motionOff() {
    return root.classList.contains("a11y-calm") || (calm && calm.matches);
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    var link = event.target.closest ? event.target.closest("a[href]") : null;
    if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

    var url;
    try {
      url = new URL(link.getAttribute("href"), window.location.href);
    } catch (error) {
      return;
    }

    if (url.origin !== window.location.origin) return;

    /* anchors and same-page links keep their normal behaviour */
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;

    if (motionOff() || event.target.closest(".egg-overlay")) return;

    event.preventDefault();
    root.classList.add("is-turning");
    window.setTimeout(function () {
      window.location.href = url.href;
    }, 300);
  });

  /* coming back from the back/forward cache: no half-turned sheet */
  window.addEventListener("pageshow", function () {
    root.classList.remove("is-turning");
  });

  /* ---------- short clips follow the motion setting ---------- */

  var clips = document.querySelectorAll("video[autoplay]");

  function syncClips() {
    Array.prototype.forEach.call(clips, function (clip) {
      if (motionOff()) {
        clip.pause();
      } else if (clip.paused) {
        var played = clip.play();
        if (played && played.catch) played.catch(function () {});
      }
    });
  }

  /* ---------- read aloud: the browser speaks the page ---------- */

  var readButton = document.querySelector("[data-read-aloud]");
  var readLabel = readButton ? readButton.querySelector("[data-read-label]") : null;
  var synth = window.speechSynthesis;
  var canSpeak = Boolean(synth) && typeof window.SpeechSynthesisUtterance === "function";

  if (readButton) {
    if (!canSpeak) {
      readButton.hidden = true;
    } else {
      var reading = false;
      var run = 0;

      function setReadState(on) {
        reading = on;
        readButton.setAttribute("aria-pressed", on ? "true" : "false");
        if (readLabel) readLabel.textContent = on ? "Stop reading" : "Read aloud";
      }

      function stopReading() {
        run += 1;
        synth.cancel();
        var marks = document.querySelectorAll(".is-reading");
        for (var i = 0; i < marks.length; i++) marks[i].classList.remove("is-reading");
        setReadState(false);
      }

      function readBlocks() {
        var article = document.querySelector("article");
        if (!article) return [];
        var all = article.querySelectorAll("h1, h2, h3, p, li, figcaption");
        var list = [];
        for (var i = 0; i < all.length; i++) {
          var el = all[i];
          if (el.closest && el.closest("nav, .page-nav, footer")) continue;
          if (el.classList.contains("kicker")) continue;
          if (!el.textContent.replace(/\s+/g, "").length) continue;
          list.push(el);
        }
        return list;
      }

      function speakFrom(list, at, token) {
        if (!reading || token !== run) return;
        if (at >= list.length) {
          stopReading();
          return;
        }

        var el = list[at];
        var text = el.textContent.replace(/\s+/g, " ").trim();
        if (!text) {
          speakFrom(list, at + 1, token);
          return;
        }

        var voice = new SpeechSynthesisUtterance(text);
        voice.lang = "en-GB";
        voice.rate = 0.95;

        el.classList.add("is-reading");
        try {
          el.scrollIntoView({ block: "center", behavior: motionOff() ? "auto" : "smooth" });
        } catch (error) {
          el.scrollIntoView();
        }

        voice.onend = function () {
          window.clearTimeout(watchdog);
          el.classList.remove("is-reading");
          if (token === run) speakFrom(list, at + 1, token);
        };
        voice.onerror = function () {
          window.clearTimeout(watchdog);
          el.classList.remove("is-reading");
          if (token === run) stopReading();
        };

        synth.speak(voice);

        /* a browser with no installed voice never starts or ends the
           utterance, so stop instead of hanging on the first block */
        var watchdog = window.setTimeout(function () {
          if (token !== run || !reading) return;
          if (synth.speaking || synth.pending) return;
          el.classList.remove("is-reading");
          stopReading();
        }, 1500);
      }

      readButton.addEventListener("click", function () {
        if (reading) {
          stopReading();
          return;
        }
        var list = readBlocks();
        if (!list.length) return;
        run += 1;
        setReadState(true);
        speakFrom(list, 0, run);
      });

      window.addEventListener("pagehide", stopReading);
    }
  }

  if (clips.length) {
    syncClips();
    /* first attempt can land before the file is ready */
    window.addEventListener("load", syncClips);
    Array.prototype.forEach.call(clips, function (clip) {
      clip.addEventListener("loadeddata", syncClips);
    });
    if (typeof window.MutationObserver === "function") {
      new window.MutationObserver(syncClips).observe(root, {
        attributes: true,
        attributeFilter: ["class"]
      });
    }
    if (calm && calm.addEventListener) calm.addEventListener("change", syncClips);
  }

  /* ---------- goal destination highlight ---------- */

  var goalTimer = 0;

  function markGoal() {
    var id = window.location.hash.replace("#", "");
    if (!id) return;
    var hit = document.getElementById(id);
    if (!hit || !hit.closest) return;
    var card = hit.closest("[data-goal]");
    if (!card) return;
    window.clearTimeout(goalTimer);
    card.classList.remove("goal-hit");
    void card.offsetWidth;
    card.classList.add("goal-hit");
    goalTimer = window.setTimeout(function () {
      card.classList.remove("goal-hit");
    }, 900);
  }

  window.addEventListener("hashchange", markGoal);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", markGoal);
  } else {
    markGoal();
  }

  /* ---------- pages menu ---------- */

  var menuBtn = document.querySelector(".menu-trigger");
  var menuPanel = document.getElementById("page-menu");

  if (menuBtn && menuPanel) {
    var closeMenu = function (focusBack) {
      menuPanel.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      if (focusBack) menuBtn.focus({ preventScroll: true });
    };

    menuBtn.addEventListener("click", function () {
      var open = menuPanel.hidden;
      menuPanel.hidden = !open;
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var first = menuPanel.querySelector("a");
        if (first) first.focus({ preventScroll: true });
      }
    });

    document.addEventListener("keydown", function (event) {
      if (menuPanel.hidden || event.key !== "Escape") return;
      event.preventDefault();
      closeMenu(true);
    });

    document.addEventListener("click", function (event) {
      if (menuPanel.hidden) return;
      if (event.target.closest(".page-menu") || event.target.closest(".menu-trigger")) return;
      closeMenu(false);
    });

    menuPanel.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false);
    });
  }
})();
