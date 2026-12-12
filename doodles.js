/* ---------------------------------------------------------------
   Pencil frames and rough sketches for the portfolio pages.

   Any element with data-pencil gets a hand-drawn pencil border.
   Any element with data-doodle also gets a small looping sketch in
   its heading. The sketches stay still when "reduce motion" is on.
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

  /* small drawing helpers: every shape lands in the group you pass */
  function p(rc, host, d, o) {
    host.appendChild(rc.path(d, opt(o)));
  }
  function ln(rc, host, x1, y1, x2, y2, o) {
    host.appendChild(rc.line(x1, y1, x2, y2, opt(o)));
  }
  function bx(rc, host, x, y, w, h, o) {
    host.appendChild(rc.rectangle(x, y, w, h, opt(o)));
  }
  function el(rc, host, cx, cy, w, h, o) {
    host.appendChild(rc.ellipse(cx, cy, w, h, opt(o)));
  }
  function dot(host, cx, cy, r, fill) {
    host.appendChild(node("circle", { cx: cx, cy: cy, r: r, fill: fill || INK }));
  }

  /* Give every stroke its own length so it can draw itself in. */
  function measure(root) {
    var marks = root.querySelectorAll("path, line, circle, ellipse, polygon, polyline");
    Array.prototype.forEach.call(marks, function (mark, i) {
      var len = 0;
      try {
        len = mark.getTotalLength ? mark.getTotalLength() : 0;
      } catch (error) {
        len = 0;
      }
      if (!len) return;
      mark.style.setProperty("--len", len.toFixed(1));
      mark.style.animationDelay = (0.05 + i * 0.03).toFixed(2) + "s";
    });
  }

  function red(extra) {
    return opt(Object.assign({
      stroke: RED,
      fill: RED,
      fillStyle: "hachure",
      hachureGap: 3,
      hachureAngle: -41
    }, extra || {}));
  }

  /* ---------------- the sketches ---------------- */

  var SKETCH = {
    /* an open book, with a page turning over the spine */
    bookFlip: function (rc, ink) {
      p(rc, ink, "M100 66C84 60 62 57 46 60L40 86C58 83 82 85 100 93Z", { seed: 4, strokeWidth: 2.4 });
      p(rc, ink, "M100 66C116 60 138 57 154 60L160 86C142 83 118 85 100 93Z", { seed: 9, strokeWidth: 2.4 });
      p(rc, ink, "M40 86C58 83 82 85 100 93C118 85 142 83 160 86", { seed: 13, strokeWidth: 2 });
      p(rc, ink, "M100 64C99 75 101 84 100 96", { seed: 17, roughness: 0.9, strokeWidth: 1.7 });
      [73, 79, 85].forEach(function (y, i) {
        p(rc, ink, "M94 " + y + "C80 " + (y - 3.5) + " 64 " + (y - 5.5) + " 52 " + (y - 4),
          { seed: 30 + i, roughness: 1, strokeWidth: 1.3 });
        p(rc, ink, "M106 " + y + "C120 " + (y - 3.5) + " 136 " + (y - 5.5) + " 148 " + (y - 4),
          { seed: 60 + i, roughness: 1, strokeWidth: 1.3 });
      });
      var flip = group(ink, "flip-page");
      flip.appendChild(rc.path("M100 67C119 61 138 59 153 62L150 83C133 79 116 81 100 89Z", opt({
        seed: 77, fill: "#fffdf6", fillStyle: "solid"
      })));
    },

    /* a mentor and a student at a desk, the mentor explaining */
    mentor: function (rc, ink) {
      ln(rc, ink, 18, 106, 184, 106, { seed: 5, roughness: 1.1, strokeWidth: 2 });
      el(rc, ink, 66, 48, 24, 26, { seed: 31, roughness: 1.1 });
      p(rc, ink, "M50 106C51 88 56 68 66 64C76 68 82 88 84 106", { seed: 33, roughness: 1.1 });
      p(rc, ink, "M78 84C88 89 96 95 104 99", { seed: 35, roughness: 1, strokeWidth: 2 });
      el(rc, ink, 140, 62, 20, 22, { seed: 41, roughness: 1.1 });
      p(rc, ink, "M126 106C127 92 131 79 140 76C149 79 154 92 155 106", { seed: 43, roughness: 1.1 });
      p(rc, ink, "M84 101C92 96 98 97 100 101C102 97 108 96 116 101", { seed: 47, roughness: 1, strokeWidth: 1.8 });
      bx(rc, ink, 22, 2, 58, 26, { seed: 51, roughness: 1.15, strokeWidth: 2 });
      p(rc, ink, "M58 28L56 37L72 28", { seed: 53, roughness: 1, strokeWidth: 1.8 });
      ["dot dot-1", "dot dot-2", "dot dot-3"].forEach(function (cls, i) {
        var dots = group(ink, cls);
        dot(dots, 38 + i * 13, 15, 2.4);
      });
    },

    /* a school wall, with a roller laying down a red stripe */
    paintWall: function (rc, ink) {
      ln(rc, ink, 22, 110, 180, 110, { seed: 3, roughness: 1.2, strokeWidth: 2 });
      p(rc, ink, "M32 54L100 22L168 54", { seed: 11, strokeWidth: 2.4 });
      bx(rc, ink, 44, 54, 112, 56, { seed: 15 });
      bx(rc, ink, 96, 84, 16, 26, { seed: 19, roughness: 1, strokeWidth: 1.8 });
      bx(rc, ink, 58, 66, 20, 16, { seed: 23, roughness: 1, strokeWidth: 1.8 });
      bx(rc, ink, 122, 66, 20, 16, { seed: 27, roughness: 1, strokeWidth: 1.8 });
      ln(rc, ink, 68, 66, 68, 82, { seed: 29, roughness: 0.8, strokeWidth: 1.4 });
      ln(rc, ink, 132, 66, 132, 82, { seed: 31, roughness: 0.8, strokeWidth: 1.4 });
      ln(rc, ink, 100, 22, 100, 8, { seed: 33, roughness: 0.8, strokeWidth: 1.6 });
      p(rc, ink, "M100 9L115 12L100 15Z", { seed: 35, roughness: 0.7, strokeWidth: 1.4 });
      var paint = rc.path("M48 100C64 98 80 102 92 99", opt({
        seed: 39, roughness: 0.9, strokeWidth: 5, stroke: RED, disableMultiStroke: true
      }));
      ink.appendChild(paint);
      var stripe = paint.firstElementChild;
      if (stripe) stripe.setAttribute("class", "paint-line");
      var roller = group(ink, "roller");
      roller.appendChild(rc.rectangle(42, 90, 14, 9, red({ seed: 43, roughness: 0.8, strokeWidth: 1.6, hachureGap: 2.4 })));
      p(rc, roller, "M49 90L49 82L56 74", { seed: 45, roughness: 0.8, strokeWidth: 1.6, fill: "none", stroke: INK });
      bx(rc, ink, 158, 98, 16, 12, red({ seed: 49, roughness: 1, strokeWidth: 1.8 }));
      p(rc, ink, "M160 98C160 92 172 92 172 98", { seed: 51, roughness: 0.8, strokeWidth: 1.4, fill: "none", stroke: INK });
    },

    /* a page with a signature being written */
    pagePen: function (rc, ink) {
      bx(rc, ink, 46, 14, 88, 94, { seed: 3, strokeWidth: 2 });
      [30, 39, 48, 57].forEach(function (y, i) {
        ln(rc, ink, 58, y, 122, y, { seed: 10 + i, strokeWidth: 1.3, roughness: 0.8 });
      });
      var sign = group(ink, "ink-draw");
      sign.appendChild(rc.path("M58 76C66 70 72 82 80 74C86 68 90 76 100 72C106 70 110 74 116 71", opt({ seed: 21, strokeWidth: 1.8 })));
      var pen = group(ink, "bob");
      pen.appendChild(rc.path("M138 112L146 100L166 62L172 65L153 103L145 114Z", opt({ seed: 31, strokeWidth: 1.8 })));
      p(rc, pen, "M166 62L172 65", { seed: 33, strokeWidth: 1.8 });
      ln(rc, pen, 146, 100, 153, 103, { seed: 35, strokeWidth: 1.4 });
    },

    /* a microcontroller with pins and a blinking LED */
    chip: function (rc, ink) {
      bx(rc, ink, 62, 42, 76, 50, { seed: 5, strokeWidth: 2.2 });
      el(rc, ink, 100, 67, 16, 16, { seed: 7, strokeWidth: 1.6 });
      [76, 92, 108, 124].forEach(function (x, i) {
        ln(rc, ink, x, 42, x, 30, { seed: 11 + i, strokeWidth: 1.6, roughness: 0.7 });
        ln(rc, ink, x, 92, x, 104, { seed: 21 + i, strokeWidth: 1.6, roughness: 0.7 });
      });
      [58, 74].forEach(function (y, i) {
        ln(rc, ink, 62, y, 50, y, { seed: 31 + i, strokeWidth: 1.6, roughness: 0.7 });
        ln(rc, ink, 138, y, 150, y, { seed: 41 + i, strokeWidth: 1.6, roughness: 0.7 });
      });
      p(rc, ink, "M138 58C146 56 150 48 152 42", { seed: 51, strokeWidth: 1.3 });
      var led = group(ink, "blink");
      led.appendChild(rc.circle(153, 36, 9, red({ seed: 55, strokeWidth: 1.4, fillStyle: "solid" })));
      p(rc, ink, "M100 59L100 74", { seed: 57, strokeWidth: 1.2, roughness: 0.6 });
    },

    /* a ring spanner and a screwdriver */
    tools: function (rc, ink) {
      var g = group(ink, "wiggle");
      p(rc, g, "M78 74L46 108", { seed: 3, strokeWidth: 3 });
      p(rc, g, "M86 82L54 114", { seed: 5, strokeWidth: 3 });
      g.appendChild(rc.circle(84, 62, 30, opt({ seed: 7, strokeWidth: 2.2 })));
      p(rc, g, "M84 50L93 56L93 68L84 74L75 68L75 56Z", { seed: 9, strokeWidth: 1.8 });
      p(rc, g, "M152 108L118 70", { seed: 11, strokeWidth: 2.4 });
      p(rc, g, "M116 68L124 60", { seed: 13, strokeWidth: 4 });
      p(rc, g, "M148 100L170 110L162 124L140 114Z", { seed: 15, strokeWidth: 1.8 });
      ln(rc, g, 147, 106, 160, 113, { seed: 17, strokeWidth: 1.2 });
      ln(rc, g, 152, 110, 166, 117, { seed: 19, strokeWidth: 1.2 });
      dot(g, 84, 62, 3);
    },

    /* an envelope with a letter flying out */
    envelope: function (rc, ink) {
      bx(rc, ink, 52, 48, 92, 58, { seed: 3 });
      p(rc, ink, "M52 48L98 82L144 48", { seed: 5, strokeWidth: 1.8 });
      p(rc, ink, "M52 106L88 78", { seed: 7, strokeWidth: 1.2, roughness: 0.8 });
      p(rc, ink, "M144 106L108 78", { seed: 9, strokeWidth: 1.2, roughness: 0.8 });
      var letter = group(ink, "bob");
      letter.appendChild(rc.path("M116 30L172 20L152 48Z", opt({ seed: 11, strokeWidth: 1.8 })));
      p(rc, letter, "M172 20L150 38", { seed: 13, strokeWidth: 1.2 });
      p(rc, ink, "M104 44C112 42 118 38 124 32", { seed: 15, strokeWidth: 1.2 });
    },

    /* a paper plane on a rising line */
    plane: function (rc, ink) {
      var trail = group(ink, "ink-draw");
      trail.appendChild(rc.path("M26 104C50 102 66 92 82 80", opt({ seed: 3, strokeWidth: 1.6 })));
      var g = group(ink, "bob");
      g.appendChild(rc.path("M58 76L166 34L126 100L104 78Z", opt({ seed: 5, strokeWidth: 2.2 })));
      p(rc, g, "M166 34L104 78", { seed: 7, strokeWidth: 1.5 });
      p(rc, g, "M104 78L100 102L120 90", { seed: 9, strokeWidth: 1.5 });
      p(rc, ink, "M30 46C34 42 38 42 42 46", { seed: 11, strokeWidth: 1.2 });
      p(rc, ink, "M48 32C54 28 58 30 61 34", { seed: 13, strokeWidth: 1.2 });
    },

    /* two people, with a heart passed between them */
    hands: function (rc, ink) {
      el(rc, ink, 60, 46, 22, 24, { seed: 3 });
      p(rc, ink, "M46 108C47 90 52 68 60 64C68 68 73 90 74 108", { seed: 5 });
      p(rc, ink, "M72 86C82 82 90 76 94 68", { seed: 7, strokeWidth: 2 });
      el(rc, ink, 140, 52, 22, 24, { seed: 9 });
      p(rc, ink, "M126 108C127 92 132 74 140 70C148 74 153 92 154 108", { seed: 11 });
      p(rc, ink, "M128 90C118 86 110 80 106 72", { seed: 13, strokeWidth: 2 });
      var heart = group(ink, "pulse");
      heart.appendChild(rc.path("M100 52C94 44 82 46 84 56C86 64 96 70 100 74C104 70 114 64 116 56C118 46 106 44 100 52Z",
        red({ seed: 15, strokeWidth: 2 })));
      dot(ink, 100, 94, 2, RED);
      dot(ink, 100, 100, 2, RED);
    },

    /* a lightbulb with rays */
    bulb: function (rc, ink) {
      [0, 1, 2, 3, 4].forEach(function (i) {
        var a = (-150 + i * 30) * Math.PI / 180;
        var ray = group(ink, "blink" + (i % 2 ? " blink-2" : ""));
        ln(rc, ray,
          100 + Math.cos(a) * 34, 52 + Math.sin(a) * 34,
          100 + Math.cos(a) * 45, 52 + Math.sin(a) * 45,
          { seed: 3 + i, strokeWidth: 1.6, roughness: 0.7 });
      });
      var g = group(ink, "glow");
      g.appendChild(rc.circle(100, 54, 44, opt({ seed: 21, strokeWidth: 2.2 })));
      p(rc, g, "M89 74L89 88L111 88L111 74", { seed: 23, strokeWidth: 1.8 });
      ln(rc, g, 93, 94, 107, 94, { seed: 25, strokeWidth: 1.5 });
      p(rc, g, "M100 40C94 46 94 54 100 58", { seed: 27, strokeWidth: 1.3 });
      p(rc, g, "M100 58C106 60 106 64 100 66", { seed: 29, strokeWidth: 1.3 });
    },

    /* a spaghetti-and-marshmallow tower: the top two floors fall
       and are stacked again, the way the exercise went */
    tower: function (rc, ink) {
      var frame = group(ink, "wiggle");
      var base = group(frame, "tower-base");
      var mid = group(frame, "tower-mid");
      var top = group(frame, "tower-top");

      ln(rc, base, 56, 108, 96, 26, { seed: 3, strokeWidth: 2.4 });
      ln(rc, base, 144, 108, 104, 26, { seed: 5, strokeWidth: 2.4 });
      ln(rc, base, 56, 108, 144, 108, { seed: 7, strokeWidth: 2.2 });
      ln(rc, base, 96, 26, 104, 26, { seed: 13, strokeWidth: 1.6 });
      dot(base, 96, 26, 5);
      dot(base, 104, 26, 5);
      dot(base, 56, 108, 4.5);
      dot(base, 144, 108, 4.5);

      ln(rc, mid, 70, 78, 130, 78, { seed: 9, strokeWidth: 1.8 });
      dot(mid, 70, 78, 4);
      dot(mid, 130, 78, 4);

      ln(rc, top, 80, 56, 120, 56, { seed: 11, strokeWidth: 1.8 });
    },

    /* a small robot with blinking eyes */
    robot: function (rc, ink) {
      ln(rc, ink, 100, 30, 100, 16, { seed: 3, strokeWidth: 1.8 });
      ink.appendChild(rc.circle(100, 13, 6, opt({ seed: 5, strokeWidth: 1.6 })));
      bx(rc, ink, 68, 30, 64, 46, { seed: 7, strokeWidth: 2.2 });
      bx(rc, ink, 52, 42, 10, 20, { seed: 9, strokeWidth: 1.8 });
      bx(rc, ink, 138, 42, 10, 20, { seed: 11, strokeWidth: 1.8 });
      var eyes = group(ink, "blink");
      dot(eyes, 88, 50, 5);
      dot(eyes, 112, 50, 5);
      p(rc, ink, "M89 66C95 70 105 70 111 66", { seed: 13, strokeWidth: 1.6 });
      ln(rc, ink, 84, 96, 116, 96, { seed: 15, strokeWidth: 1.8 });
      ln(rc, ink, 90, 94, 90, 100, { seed: 17, strokeWidth: 1.6 });
      ln(rc, ink, 110, 94, 110, 100, { seed: 19, strokeWidth: 1.6 });
    },

    /* a rocket lifting off */
    rocket: function (rc, ink) {
      var g = group(ink, "liftoff");
      g.appendChild(rc.path("M100 16C112 30 116 46 112 68L88 68C84 46 88 30 100 16Z", opt({ seed: 3, strokeWidth: 2.2 })));
      g.appendChild(rc.circle(100, 42, 14, opt({ seed: 5, strokeWidth: 1.6 })));
      p(rc, g, "M88 68L74 88L88 82Z", { seed: 7, strokeWidth: 1.8 });
      p(rc, g, "M112 68L126 88L112 82Z", { seed: 9, strokeWidth: 1.8 });
      var flame = group(ink, "blink");
      p(rc, flame, "M94 86L100 106L106 86", red({ seed: 11, strokeWidth: 1.8, fill: "none", stroke: RED }));
      dot(ink, 46, 34, 2, RED);
      dot(ink, 158, 62, 2, RED);
      p(rc, ink, "M34 62L40 62M37 59L37 65", { seed: 15, strokeWidth: 1.2 });
      p(rc, ink, "M160 26L166 26M163 23L163 29", { seed: 17, strokeWidth: 1.2 });
    },

    /* a laptop with code brackets */
    code: function (rc, ink) {
      bx(rc, ink, 52, 24, 96, 58, { seed: 3, strokeWidth: 2.2 });
      p(rc, ink, "M38 96L162 96L150 82L50 82Z", { seed: 5, strokeWidth: 2 });
      ln(rc, ink, 74, 92, 126, 92, { seed: 7, strokeWidth: 1.2 });
      p(rc, ink, "M86 44L74 54L86 64", { seed: 9, strokeWidth: 2 });
      p(rc, ink, "M114 44L126 54L114 64", { seed: 11, strokeWidth: 2 });
      p(rc, ink, "M104 40L96 68", { seed: 13, strokeWidth: 1.6 });
      var cursor = group(ink, "blink");
      ln(rc, cursor, 108, 70, 120, 70, { seed: 15, strokeWidth: 2.4 });
    },

    /* a loop arrow, for adapting and coming back around */
    loopArrow: function (rc, ink) {
      var g = group(ink, "ink-draw");
      g.appendChild(rc.path("M70 100C54 88 50 64 64 46C80 26 112 24 132 40C146 52 150 70 142 86", opt({ seed: 3, strokeWidth: 2.4 })));
      g.appendChild(rc.path("M142 88L128 84L139 103Z", red({ seed: 5, strokeWidth: 1.2, fillStyle: "solid" })));
      dot(ink, 70, 100, 3);
      dot(ink, 100, 68, 2, RED);
    },

    /* an event badge on a lanyard */
    badge: function (rc, ink) {
      var g = group(ink, "swing");
      p(rc, g, "M86 12L96 46", { seed: 3, strokeWidth: 1.8 });
      p(rc, g, "M114 12L104 46", { seed: 5, strokeWidth: 1.8 });
      bx(rc, g, 70, 46, 60, 56, { seed: 7, strokeWidth: 2.2 });
      bx(rc, g, 78, 54, 20, 22, { seed: 9, strokeWidth: 1.6 });
      ln(rc, g, 104, 60, 122, 60, { seed: 11, strokeWidth: 1.4 });
      ln(rc, g, 104, 68, 122, 68, { seed: 13, strokeWidth: 1.4 });
      ln(rc, g, 78, 86, 122, 86, { seed: 15, strokeWidth: 1.4 });
    },

    /* a stack of books with a bookmark */
    bookStack: function (rc, ink) {
      bx(rc, ink, 46, 82, 108, 20, { seed: 3, strokeWidth: 2 });
      bx(rc, ink, 58, 62, 96, 20, { seed: 5, strokeWidth: 2 });
      bx(rc, ink, 70, 42, 76, 20, { seed: 7, strokeWidth: 2 });
      ln(rc, ink, 56, 92, 144, 92, { seed: 9, strokeWidth: 1.2, roughness: 0.7 });
      ln(rc, ink, 68, 72, 146, 72, { seed: 11, strokeWidth: 1.2, roughness: 0.7 });
      ln(rc, ink, 80, 52, 138, 52, { seed: 13, strokeWidth: 1.2, roughness: 0.7 });
      var mark = group(ink, "bob");
      p(rc, mark, "M124 42L124 22L136 22L136 42", red({ seed: 15, strokeWidth: 1.6, fill: "none", stroke: RED }));
    },

    /* a suitcase with a tag */
    suitcase: function (rc, ink) {
      var g = group(ink, "bob");
      p(rc, g, "M84 55L84 44C84 38 88 34 94 34L106 34C112 34 116 38 116 44L116 55", { seed: 3, strokeWidth: 1.8 });
      bx(rc, g, 56, 54, 88, 50, { seed: 5, strokeWidth: 2.2 });
      ln(rc, g, 56, 66, 144, 66, { seed: 7, strokeWidth: 1.5 });
      ln(rc, g, 56, 92, 144, 92, { seed: 9, strokeWidth: 1.5 });
      bx(rc, g, 92, 62, 16, 10, { seed: 11, strokeWidth: 1.6 });
      p(rc, g, "M146 58L146 50L162 54L162 82L146 78Z", { seed: 13, strokeWidth: 1.4 });
      dot(g, 152, 64, 2, RED);
    },

    /* a cloud with a turning gear */
    cloudGear: function (rc, ink) {
      var gear = group(ink, "spin");
      gear.appendChild(rc.circle(106, 96, 32, opt({ seed: 7, strokeWidth: 2 })));
      [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (i) {
        var a = (i * 45) * Math.PI / 180;
        ln(rc, gear, 106 + Math.cos(a) * 15, 96 + Math.sin(a) * 15,
          106 + Math.cos(a) * 24, 96 + Math.sin(a) * 24,
          { seed: 11 + i, strokeWidth: 5 });
      });
      gear.appendChild(rc.circle(106, 96, 10, opt({ seed: 19, strokeWidth: 1.8 })));
      dot(gear, 106, 96, 2.5);
      p(rc, ink, "M30 76C14 76 12 62 22 56C26 46 40 46 46 52C50 34 62 26 76 30C88 12 116 16 124 34C140 32 152 42 150 56C162 62 160 78 146 80",
        { seed: 3, strokeWidth: 2.2 });
      ln(rc, ink, 30, 76, 146, 80, { seed: 5, strokeWidth: 2 });
    },

    /* a multimeter with a probe */
    meter: function (rc, ink) {
      bx(rc, ink, 48, 38, 76, 68, { seed: 3, strokeWidth: 2.2 });
      var dial = group(ink, "needle");
      dial.appendChild(rc.circle(86, 64, 26, opt({ seed: 5, strokeWidth: 1.6 })));
      p(rc, dial, "M86 64L98 52", red({ seed: 7, strokeWidth: 1.8, fill: "none", stroke: RED }));
      bx(rc, ink, 60, 86, 52, 12, { seed: 9, strokeWidth: 1.4 });
      p(rc, ink, "M124 52C142 60 150 78 146 96", { seed: 11, strokeWidth: 1.8 });
      p(rc, ink, "M146 96L154 106", { seed: 13, strokeWidth: 3 });
      p(rc, ink, "M60 46C78 42 96 42 112 46", { seed: 15, strokeWidth: 1.2, roughness: 0.7 });
    },

    /* a keypad with a screen and a turning knob */
    keypad: function (rc, ink) {
      bx(rc, ink, 58, 14, 74, 18, { seed: 3, strokeWidth: 2 });
      ln(rc, ink, 66, 21, 112, 21, { seed: 5, strokeWidth: 1.2 });
      ln(rc, ink, 66, 26, 100, 26, { seed: 7, strokeWidth: 1.2 });
      [0, 1, 2].forEach(function (r) {
        [0, 1, 2].forEach(function (c) {
          var pressed = r === 2 && c === 1;
          var host = pressed ? group(ink, "press") : ink;
          bx(rc, host, 58 + c * 24, 42 + r * 22, 18, 16, {
            seed: 11 + r * 3 + c, strokeWidth: 1.6,
            fill: pressed ? RED : "none", fillStyle: "hachure", hachureGap: 2.6
          });
        });
      });
      ink.appendChild(rc.circle(150, 66, 30, opt({ seed: 31, strokeWidth: 2 })));
      ln(rc, ink, 150, 66, 150, 52, { seed: 33, strokeWidth: 2 });
      dot(ink, 150, 66, 2.5);
    },

    /* a network of nodes */
    nodes: function (rc, ink) {
      var links = group(ink, "links");
      ln(rc, links, 56, 84, 100, 40, { seed: 3, strokeWidth: 1.4 });
      ln(rc, links, 100, 40, 146, 78, { seed: 5, strokeWidth: 1.4 });
      ln(rc, links, 56, 84, 146, 78, { seed: 7, strokeWidth: 1.4 });
      ln(rc, links, 100, 40, 100, 108, { seed: 9, strokeWidth: 1.4 });
      ln(rc, links, 56, 84, 100, 108, { seed: 11, strokeWidth: 1.4 });
      ln(rc, links, 146, 78, 100, 108, { seed: 13, strokeWidth: 1.4 });
      var a = group(ink, "pulse");
      a.appendChild(rc.circle(100, 40, 15, opt({ seed: 21, strokeWidth: 1.8 })));
      var b = group(ink, "pulse pulse-2");
      b.appendChild(rc.circle(56, 84, 15, opt({ seed: 23, strokeWidth: 1.8 })));
      var c = group(ink, "pulse pulse-3");
      c.appendChild(rc.circle(146, 78, 15, opt({ seed: 25, strokeWidth: 1.8 })));
      var d = group(ink, "pulse");
      d.appendChild(rc.circle(100, 108, 11, red({ seed: 27, strokeWidth: 1.8, fillStyle: "solid" })));
    },

    /* a balance scale */
    scales: function (rc, ink) {
      ln(rc, ink, 100, 112, 100, 62, { seed: 3, strokeWidth: 2.2 });
      ln(rc, ink, 62, 112, 138, 112, { seed: 5, strokeWidth: 2 });
      ln(rc, ink, 92, 112, 108, 112, { seed: 7, strokeWidth: 1.4 });
      var beam = group(ink, "rock");
      beam.appendChild(rc.line(44, 40, 156, 40, opt({ seed: 9, strokeWidth: 2.2 })));
      ln(rc, beam, 56, 40, 56, 58, { seed: 11, strokeWidth: 1.4 });
      ln(rc, beam, 144, 40, 144, 58, { seed: 13, strokeWidth: 1.4 });
      p(rc, beam, "M36 58C36 72 76 72 76 58Z", { seed: 15, strokeWidth: 1.8 });
      p(rc, beam, "M124 58C124 72 164 72 164 58Z", { seed: 17, strokeWidth: 1.8 });
      dot(ink, 100, 40, 3.5);
      dot(ink, 100, 62, 3);
    },

    /* a rising chart */
    chart: function (rc, ink) {
      ln(rc, ink, 48, 16, 48, 102, { seed: 3, strokeWidth: 2 });
      ln(rc, ink, 48, 102, 168, 102, { seed: 5, strokeWidth: 2 });
      var line = group(ink, "ink-draw");
      line.appendChild(rc.path("M62 88L84 72L104 80L126 52L148 40", opt({
        seed: 7, strokeWidth: 2.6, stroke: RED
      })));
      [[62, 88], [84, 72], [104, 80], [126, 52], [148, 40]].forEach(function (pt, i) {
        dot(ink, pt[0], pt[1], 2.6, i === 4 ? RED : INK);
      });
      var top = group(ink, "blink");
      top.appendChild(rc.circle(148, 40, 12, opt({ seed: 21, strokeWidth: 1.2 })));
      ln(rc, ink, 56, 78, 160, 78, { seed: 23, strokeWidth: 1, roughness: 0.6 });
    }
  };

  /* ---------------- pencil borders ---------------- */

  function frameOf(section) {
    var svg = section.querySelector(".pencil-frame");
    if (!svg) {
      svg = node("svg", {
        class: "pencil-frame",
        "aria-hidden": "true",
        focusable: "false",
        /* stretch to the box: a stale viewBox must never shift the border */
        preserveAspectRatio: "none"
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
    section.__frameBox = width + "x" + height;

    svg.setAttribute(
      "viewBox",
      (-INSET) + " " + (-INSET) + " " + (width + INSET * 2) + " " + (height + INSET * 2)
    );

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var rc = window.rough.svg(svg);
    var seed = Number(section.getAttribute("data-pencil")) || 1;

    /* A rectangle with very long sides makes rough.js bow the line far
       from the edge, and the border then crosses the text. Walk each
       side in short steps so every wobble stays local. */
    function frame(x0, y0, x1, y1) {
      var points = [];
      var step = 110;
      var x, y;
      for (x = x0; x < x1; x += step) points.push([x, y0]);
      points.push([x1, y0]);
      for (y = y0; y < y1; y += step) points.push([x1, y]);
      points.push([x1, y1]);
      for (x = x1; x > x0; x -= step) points.push([x, y1]);
      points.push([x0, y1]);
      for (y = y1; y > y0; y -= step) points.push([x0, y]);
      return points;
    }

    svg.appendChild(rc.polygon(frame(-4, -4, width + 4, height + 4), opt({
      seed: seed, roughness: 1.4, bowing: 1, strokeWidth: 1.5, stroke: "#3b3830"
    })));
    svg.appendChild(rc.polygon(frame(-1, -1, width + 1, height + 1), opt({
      seed: seed + 31, roughness: 1.8, bowing: 1.2, strokeWidth: 0.8, stroke: "rgba(59, 56, 48, 0.42)"
    })));
    svg.appendChild(rc.polygon(frame(-6, -6, width + 2, height + 2), opt({
      seed: seed + 67, roughness: 2, bowing: 1.2, strokeWidth: 0.7, stroke: "rgba(59, 56, 48, 0.3)"
    })));

    var marks = svg.querySelectorAll("path");

    if (animate) {
      Array.prototype.forEach.call(marks, function (mark, i) {
        var len = 0;
        try {
          len = mark.getTotalLength();
        } catch (error) {
          len = 0;
        }
        if (!len) return;
        mark.style.setProperty("--len", len.toFixed(1));
        mark.style.animationDelay = (0.12 + i * 0.06).toFixed(2) + "s";
      });
      svg.classList.remove("is-drawn");
      return;
    }

    /* a resize redraws the frame: show it straight away */
    Array.prototype.forEach.call(marks, function (mark) {
      mark.style.animation = "none";
      mark.style.strokeDasharray = "none";
      mark.style.strokeDashoffset = "0";
    });
    svg.classList.add("is-drawn");
  }

  /* ---------------- doodles ---------------- */

  function placeDoodle(section) {
    var kind = section.getAttribute("data-doodle");
    if (!kind) return null;

    var host = section.querySelector(".entry-head, .profile-block-head, .section-head") || section;
    var svg = host.querySelector(".doodle svg[data-doodle]");
    var sketch;

    if (!svg) {
      sketch = document.createElement("span");
      sketch.className = "doodle";
      sketch.setAttribute("aria-hidden", "true");
      svg = node("svg", {
        viewBox: "0 0 200 130",
        "data-doodle": kind,
        focusable: "false",
        role: "presentation"
      });
      sketch.appendChild(svg);
      host.appendChild(sketch);
    } else {
      sketch = svg.parentElement;
    }

    return { sketch: sketch, svg: svg };
  }

  function drawDoodle(svg) {
    var kind = svg.getAttribute("data-doodle");
    if (!SKETCH[kind]) return;

    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var ink = group(svg, "doodle-ink");
    SKETCH[kind](window.rough.svg(ink), ink);

    Array.prototype.forEach.call(ink.querySelectorAll(".ink-draw path"), function (path) {
      path.classList.add("ink-line");
    });

    measure(svg);
  }

  /* ---------------- start ---------------- */

  function whenVisible(element, amount, callback) {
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
    io.observe(element);
  }

  Array.prototype.forEach.call(sections, function (section) {
    section.classList.add("has-pencil");
    drawFrame(section, true);
    whenVisible(section, 0.05, function () {
      frameOf(section).classList.add("is-drawn");
    });

    var doodle = placeDoodle(section);
    if (!doodle) return;

    drawDoodle(doodle.svg);
    whenVisible(doodle.sketch, 0.15, function () {
      doodle.sketch.classList.add("is-drawn");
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

  /* a section can change width without a window resize (scrollbar,
     a font swap), so watch the boxes themselves too */
  if (typeof window.ResizeObserver === "function") {
    var observer = new window.ResizeObserver(function (entries) {
      var stale = entries.some(function (entry) {
        var box = entry.target.offsetWidth + "x" + entry.target.offsetHeight;
        return entry.target.__frameBox !== box;
      });
      if (!stale) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(redraw, 140);
    });
    Array.prototype.forEach.call(sections, function (section) {
      observer.observe(section);
    });
  }

  window.addEventListener("load", redraw);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(redraw);
  }
})();
