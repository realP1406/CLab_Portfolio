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
  var OPTIONS = ["large-text", "contrast", "calm", "underline"];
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
})();
