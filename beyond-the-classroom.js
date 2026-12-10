/* ---------------------------------------------------------------
   Beyond the classroom: pencil frames and little rough sketches.
   rough.js draws the sections' borders and three doodles:
   a book being flipped through, a mentor explaining, and a wall
   being painted. Motion rests when "reduce motion" is on.
   --------------------------------------------------------------- */
(function () {
  "use strict";

  if (!window.rough || typeof window.rough.svg !== "function") return;

  var NS = "http://www.w3.org/2000/svg";
  var INK = "#4a463d";
  var RED = "#ae463b";
  var INSET = 16;

  var sections = document.querySelectorAll("[data-pencil]");
  if (!sections.length) return;

  function node(name, attrs) {
    var el = document.createElementNS(NS, name);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        el.setAttribute(key, attrs[key]);
      });
    }
    return el;
  }

  function opt(extra) {
    var base = {
      stroke: INK,
      strokeWidth: 2.3,
      roughness: 1.2,
      bowing: 0.9,
      fill: "none"
    };
    Object.keys(extra || {}).forEach(function (key) {
      base[key] = extra[key];
    });
    return base;
  }

  function group(parent, className) {
    var el = node("g", className ? { class: className } : null);
    parent.appendChild(el);
    return el;
  }

  /* Give every stroke its own length so it can draw itself in. */
  function measure(root) {
    var marks = root.querySelectorAll("path, line, circle, ellipse, polygon, polyline");
    Array.prototype.forEach.call(marks, function (el, i) {
      var len = 0;
      try {
        len = el.getTotalLength ? el.getTotalLength() : 0;
      } catch (error) {
        len = 0;
      }
      if (!len) return;
      el.style.setProperty("--len", len.toFixed(1));
      el.style.animationDelay = (0.05 + i * 0.035).toFixed(2) + "s";
    });
  }

  /* ---------------- the three sketches ---------------- */

  var SKETCH = {
    book: function (rc, ink) {
      /* an open book, with a page mid-flip at the spine */
      ink.appendChild(rc.path("M100 66C84 60 62 57 46 60L40 86C58 83 82 85 100 93Z", opt({ seed: 4, strokeWidth: 2.4 })));
      ink.appendChild(rc.path("M100 66C116 60 138 57 154 60L160 86C142 83 118 85 100 93Z", opt({ seed: 9, strokeWidth: 2.4 })));
      ink.appendChild(rc.path("M40 86C58 83 82 85 100 93C118 85 142 83 160 86", opt({ seed: 13, strokeWidth: 2 })));
      ink.appendChild(rc.path("M100 64C99 75 101 84 100 96", opt({ seed: 17, roughness: 0.9, strokeWidth: 1.7 })));

      [73, 79, 85].forEach(function (y, i) {
        ink.appendChild(rc.path(
          "M94 " + y + "C80 " + (y - 3.5) + " 64 " + (y - 5.5) + " 52 " + (y - 4),
          opt({ seed: 30 + i, roughness: 1, strokeWidth: 1.3 })
        ));
        ink.appendChild(rc.path(
          "M106 " + y + "C120 " + (y - 3.5) + " 136 " + (y - 5.5) + " 148 " + (y - 4),
          opt({ seed: 60 + i, roughness: 1, strokeWidth: 1.3 })
        ));
      });

      var flip = group(ink, "flip-page");
      flip.appendChild(rc.path("M100 67C119 61 138 59 153 62L150 83C133 79 116 81 100 89Z", opt({
        seed: 77, fill: "#fffdf6", fillStyle: "solid"
      })));
    },

    mentoring: function (rc, ink) {
      /* a mentor and a student at a desk, the mentor explaining */
      ink.appendChild(rc.line(18, 106, 184, 106, opt({ seed: 5, roughness: 1.1, strokeWidth: 2 })));

      ink.appendChild(rc.ellipse(66, 48, 24, 26, opt({ seed: 31, roughness: 1.1 })));
      ink.appendChild(rc.path("M50 106C51 88 56 68 66 64C76 68 82 88 84 106", opt({ seed: 33, roughness: 1.1 })));
      ink.appendChild(rc.path("M78 84C88 89 96 95 104 99", opt({ seed: 35, roughness: 1, strokeWidth: 2 })));

      ink.appendChild(rc.ellipse(140, 62, 20, 22, opt({ seed: 41, roughness: 1.1 })));
      ink.appendChild(rc.path("M126 106C127 92 131 79 140 76C149 79 154 92 155 106", opt({ seed: 43, roughness: 1.1 })));

      ink.appendChild(rc.path("M84 101C92 96 98 97 100 101C102 97 108 96 116 101", opt({ seed: 47, roughness: 1, strokeWidth: 1.8 })));

      ink.appendChild(rc.rectangle(22, 2, 58, 26, opt({ seed: 51, roughness: 1.15, strokeWidth: 2 })));
      ink.appendChild(rc.path("M58 28L56 37L72 28", opt({ seed: 53, roughness: 1, strokeWidth: 1.8 })));

      ["dot dot-1", "dot dot-2", "dot dot-3"].forEach(function (cls, i) {
        var dots = group(ink, cls);
        dots.appendChild(node("circle", { cx: 38 + i * 13, cy: 15, r: 2.4, fill: INK }));
      });
    },

    painting: function (rc, ink) {
      /* a school wall, with a roller laying down a red stripe */
      ink.appendChild(rc.line(22, 110, 180, 110, opt({ seed: 3, roughness: 1.2, strokeWidth: 2 })));
      ink.appendChild(rc.path("M32 54L100 22L168 54", opt({ seed: 11, strokeWidth: 2.4 })));
      ink.appendChild(rc.rectangle(44, 54, 112, 56, opt({ seed: 15 })));

      ink.appendChild(rc.rectangle(96, 84, 16, 26, opt({ seed: 19, roughness: 1, strokeWidth: 1.8 })));
      ink.appendChild(rc.rectangle(58, 66, 20, 16, opt({ seed: 23, roughness: 1, strokeWidth: 1.8 })));
      ink.appendChild(rc.rectangle(122, 66, 20, 16, opt({ seed: 27, roughness: 1, strokeWidth: 1.8 })));
      ink.appendChild(rc.line(68, 66, 68, 82, opt({ seed: 29, roughness: 0.8, strokeWidth: 1.4 })));
      ink.appendChild(rc.line(132, 66, 132, 82, opt({ seed: 31, roughness: 0.8, strokeWidth: 1.4 })));

      ink.appendChild(rc.line(100, 22, 100, 8, opt({ seed: 33, roughness: 0.8, strokeWidth: 1.6 })));
      ink.appendChild(rc.path("M100 9L115 12L100 15Z", opt({ seed: 35, roughness: 0.7, strokeWidth: 1.4 })));

      var paint = rc.path(
        "M48 100C64 98 80 102 92 99",
        opt({ seed: 39, roughness: 0.9, strokeWidth: 5, stroke: RED, disableMultiStroke: true })
      );
      ink.appendChild(paint);
      /* the stripe itself grows, so the line needs the class, not its group */
      var stripe = paint.firstElementChild;
      if (stripe) stripe.setAttribute("class", "paint-line");

      var roller = group(ink, "roller");
      roller.appendChild(rc.rectangle(42, 90, 14, 9, opt({
        seed: 43, roughness: 0.8, strokeWidth: 1.6,
        fill: RED, fillStyle: "hachure", hachureGap: 2.4, hachureAngle: -41
      })));
      roller.appendChild(rc.path("M49 90L49 82L56 74", opt({ seed: 45, roughness: 0.8, strokeWidth: 1.6 })));

      ink.appendChild(rc.rectangle(158, 98, 16, 12, opt({
        seed: 49, roughness: 1, strokeWidth: 1.8,
        fill: RED, fillStyle: "hachure", hachureGap: 3
      })));
      ink.appendChild(rc.path("M160 98C160 92 172 92 172 98", opt({ seed: 51, roughness: 0.8, strokeWidth: 1.4 })));
    }
  };

  /* ---------------- pencil borders ---------------- */

  function frameOf(section) {
    var svg = section.querySelector(".pencil-frame");
    if (!svg) {
      svg = node("svg", {
        class: "pencil-frame",
        "aria-hidden": "true",
        focusable: "false"
      });
      section.appendChild(svg);
    }
    return svg;
  }

  function drawFrame(section, animate) {
    var svg = frameOf(section);
    var width = section.offsetWidth;
    var height = section.offsetHeight;
    if (!width || !height) return;

    svg.setAttribute(
      "viewBox",
      (-INSET) + " " + (-INSET) + " " + (width + INSET * 2) + " " + (height + INSET * 2)
    );

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var rc = window.rough.svg(svg);
    var seed = Number(section.getAttribute("data-pencil")) || 1;

    svg.appendChild(rc.rectangle(0, 0, width, height, opt({
      seed: seed,
      roughness: 2.4,
      bowing: 1.4,
      strokeWidth: 1.5,
      stroke: "#3b3830"
    })));
    svg.appendChild(rc.rectangle(3, 3, width, height, opt({
      seed: seed + 31,
      roughness: 3.2,
      bowing: 1.8,
      strokeWidth: 0.8,
      stroke: "rgba(59, 56, 48, 0.42)"
    })));
    svg.appendChild(rc.rectangle(-2, -1, width, height, opt({
      seed: seed + 67,
      roughness: 3.6,
      bowing: 1.6,
      strokeWidth: 0.7,
      stroke: "rgba(59, 56, 48, 0.3)"
    })));

    var marks = svg.querySelectorAll("path");

    if (animate) {
      Array.prototype.forEach.call(marks, function (el, i) {
        var len = 0;
        try {
          len = el.getTotalLength();
        } catch (error) {
          len = 0;
        }
        if (!len) return;
        el.style.setProperty("--len", len.toFixed(1));
        el.style.animationDelay = (0.12 + i * 0.07).toFixed(2) + "s";
      });
      svg.classList.remove("is-drawn");
      return;
    }

    /* a resize redraws the frame: show it straight away */
    Array.prototype.forEach.call(marks, function (el) {
      el.style.animation = "none";
      el.style.strokeDasharray = "none";
      el.style.strokeDashoffset = "0";
    });
    svg.classList.add("is-drawn");
  }

  /* ---------------- doodles ---------------- */

  function drawDoodle(svg) {
    var kind = svg.getAttribute("data-doodle");
    if (!SKETCH[kind]) return;

    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var ink = group(svg, "doodle-ink");
    SKETCH[kind](window.rough.svg(ink), ink);
    measure(svg);
  }

  /* ---------------- start ---------------- */

  function whenVisible(el, amount, callback) {
    if (typeof window.IntersectionObserver !== "function") {
      callback();
      return;
    }
    var io = new window.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.disconnect();
        callback();
      });
    }, { threshold: amount, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
  }

  Array.prototype.forEach.call(sections, function (section) {
    drawFrame(section, true);

    whenVisible(section, 0.08, function () {
      frameOf(section).classList.add("is-drawn");
    });

    var svg = section.querySelector("[data-doodle]");
    if (!svg) return;
    drawDoodle(svg);

    var sketch = svg.parentElement;
    whenVisible(sketch, 0.2, function () {
      sketch.classList.add("is-drawn");
    });
  });

  var resizeTimer = null;

  function redraw() {
    Array.prototype.forEach.call(sections, function (section) {
      drawFrame(section, false);
    });
  }

  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(redraw, 220);
  });

  window.addEventListener("load", redraw);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(redraw);
  }
})();
