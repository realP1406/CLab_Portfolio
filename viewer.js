(() => {
  "use strict";

  const photoImages = Array.from(document.querySelectorAll(".photo img:not(.video-still)"));
  if (!photoImages.length) return;

  const photos = [];
  const photoIndexes = new Map();

  photoImages.forEach((img) => {
    const figure = img.closest("figure");
    const caption = figure?.querySelector(".photo-caption")?.textContent.trim() || "";
    const alt = img.getAttribute("alt")?.trim() || "";
    const docCount = Number(img.dataset.docCount || 0);
    const docBase = img.dataset.docBase || "";
    const docTitle = img.dataset.docTitle || caption || "Document";
    const isDoc = docCount > 1 && Boolean(docBase);

    photoIndexes.set(img, photos.length);
    photos.push({
      src: img.currentSrc || img.src,
      alt,
      caption: isDoc ? `${docTitle} \u00b7 page 1 of ${docCount}` : caption || alt || "Photo",
    });

    // Every remaining page of a long document follows its cover, so the
    // whole thing can be read in the viewer without filling the page.
    if (isDoc) {
      for (let page = 2; page <= docCount; page += 1) {
        photos.push({
          src: `${docBase}${String(page).padStart(2, "0")}.jpg`,
          alt: `${docTitle}, page ${page} of ${docCount}`,
          caption: `${docTitle} \u00b7 page ${page} of ${docCount}`,
        });
      }
    }
  });

  const supportsDialog =
    typeof HTMLDialogElement !== "undefined" &&
    typeof document.createElement("dialog").showModal === "function";

  const viewer = document.createElement("dialog");
  viewer.className = "photo-viewer";
  viewer.setAttribute("aria-label", "Photo viewer");
  viewer.innerHTML = `
    <div class="photo-viewer__card">
      <button class="photo-viewer__close" type="button" aria-label="Close photo viewer"><span aria-hidden="true">&times;</span></button>
      <button class="photo-viewer__nav photo-viewer__nav--prev" type="button" aria-label="Previous photo"><span aria-hidden="true">&larr;</span></button>
      <figure class="photo-viewer__figure">
        <div class="photo-viewer__stage" tabindex="0" role="group" aria-label="Scrollable photo">
          <div class="photo-viewer__canvas">
            <img class="photo-viewer__image" alt="" decoding="async">
          </div>
        </div>
        <figcaption class="photo-viewer__caption"></figcaption>
      </figure>
      <button class="photo-viewer__nav photo-viewer__nav--next" type="button" aria-label="Next photo"><span aria-hidden="true">&rarr;</span></button>
      <div class="photo-viewer__toolbar">
        <div class="photo-viewer__zoom" role="group" aria-label="Photo zoom">
          <button class="photo-viewer__zoom-out" type="button" aria-label="Zoom out" disabled>&minus;</button>
          <span class="photo-viewer__zoom-level" aria-live="polite">100%</span>
          <button class="photo-viewer__zoom-in" type="button" aria-label="Zoom in" disabled>+</button>
          <button class="photo-viewer__zoom-reset" type="button" aria-label="Reset zoom to fit" disabled>Fit</button>
        </div>
        <p class="photo-viewer__count" aria-live="polite"></p>
      </div>
    </div>
  `;
  document.body.appendChild(viewer);
  viewer.classList.toggle("is-single", photos.length < 2);

  const viewerImage = viewer.querySelector(".photo-viewer__image");
  const viewerStage = viewer.querySelector(".photo-viewer__stage");
  const viewerImageEl = viewer.querySelector(".photo-viewer__image");
  viewerImageEl.title = "Click to zoom";
  const viewerCanvas = viewer.querySelector(".photo-viewer__canvas");
  const viewerCaption = viewer.querySelector(".photo-viewer__caption");
  const viewerCount = viewer.querySelector(".photo-viewer__count");
  const closeButton = viewer.querySelector(".photo-viewer__close");
  const prevButton = viewer.querySelector(".photo-viewer__nav--prev");
  const nextButton = viewer.querySelector(".photo-viewer__nav--next");
  const zoomOutButton = viewer.querySelector(".photo-viewer__zoom-out");
  const zoomInButton = viewer.querySelector(".photo-viewer__zoom-in");
  const zoomResetButton = viewer.querySelector(".photo-viewer__zoom-reset");
  const zoomLevel = viewer.querySelector(".photo-viewer__zoom-level");

  const zoomSteps = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];
  const fitZoomIndex = 2;

  let current = 0;
  let lastTrigger = null;
  let zoomIndex = fitZoomIndex;
  let fitWidth = 0;
  let fitHeight = 0;
  let renderToken = 0;
  let resizeTimer = 0;

  const updateZoomControls = () => {
    const ready = fitWidth > 0 && fitHeight > 0;
    zoomOutButton.disabled = !ready || zoomIndex === 0;
    zoomInButton.disabled = !ready || zoomIndex === zoomSteps.length - 1;
    zoomResetButton.disabled = !ready || zoomIndex === fitZoomIndex;
    zoomLevel.textContent = `${Math.round(zoomSteps[zoomIndex] * 100)}%`;
  };

  const centerStage = () => {
    viewerStage.scrollLeft = Math.max(0, (viewerStage.scrollWidth - viewerStage.clientWidth) / 2);
    viewerStage.scrollTop = Math.max(0, (viewerStage.scrollHeight - viewerStage.clientHeight) / 2);
  };

  const applyZoom = () => {
    if (!fitWidth || !fitHeight) return;

    const scale = zoomSteps[zoomIndex];
    const width = fitWidth * scale;
    const height = fitHeight * scale;
    const stageRect = viewerStage.getBoundingClientRect();
    const needsHorizontalScroll = width > stageRect.width;
    const needsVerticalScroll = height > stageRect.height;

    viewerImage.style.width = `${width}px`;
    viewerImage.style.height = `${height}px`;
    viewerStage.style.overflowX = needsHorizontalScroll ? "auto" : "hidden";
    viewerStage.style.overflowY = needsVerticalScroll ? "auto" : "hidden";

    if (scale <= 1) {
      viewerCanvas.style.width = "100%";
      viewerCanvas.style.height = "100%";
    } else {
      viewerCanvas.style.width = `${Math.max(stageRect.width, width)}px`;
      viewerCanvas.style.height = `${Math.max(stageRect.height, height)}px`;
    }

    viewerImage.classList.add("is-ready");
    viewer.classList.toggle("is-zoomed", zoomIndex > fitZoomIndex);
    updateZoomControls();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (scale > 1) {
          centerStage();
        } else {
          viewerStage.scrollLeft = 0;
          viewerStage.scrollTop = 0;
        }
      });
    });
  };

  const fitImage = () => {
    if (!viewer.open || !viewerImage.naturalWidth || !viewerImage.naturalHeight) return;

    const stageRect = viewerStage.getBoundingClientRect();
    const stageWidth = stageRect.width;
    const stageHeight = stageRect.height;
    if (!stageWidth || !stageHeight) return;

    const scale = Math.min(
      stageWidth / viewerImage.naturalWidth,
      stageHeight / viewerImage.naturalHeight
    );

    fitWidth = viewerImage.naturalWidth * scale;
    fitHeight = viewerImage.naturalHeight * scale;
    zoomIndex = fitZoomIndex;
    applyZoom();
  };

  const resetZoomState = () => {
    fitWidth = 0;
    fitHeight = 0;
    zoomIndex = fitZoomIndex;
    viewerImage.classList.remove("is-ready");
    viewer.classList.remove("is-zoomed");
    viewerImage.style.width = "";
    viewerImage.style.height = "";
    viewerStage.style.overflowX = "hidden";
    viewerStage.style.overflowY = "hidden";
    viewerCanvas.style.width = "100%";
    viewerCanvas.style.height = "100%";
    updateZoomControls();
  };

  const render = (index) => {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    const token = ++renderToken;

    resetZoomState();
    viewerImage.onload = () => {
      if (token !== renderToken || !viewer.open) return;
      fitImage();
    };
    viewerImage.src = photo.src;
    viewerImage.alt = photo.alt;
    viewerCaption.textContent = photo.caption;
    viewerCaption.hidden = !photo.caption;
    viewerCount.textContent = `${current + 1} / ${photos.length}`;
    viewer.setAttribute(
      "aria-label",
      photo.caption ? `Photo viewer: ${photo.caption}` : "Photo viewer"
    );

    if (
      viewerImage.complete &&
      viewerImage.naturalWidth &&
      viewerImage.currentSrc === viewerImage.src
    ) {
      requestAnimationFrame(() => {
        if (token === renderToken && viewer.open) fitImage();
      });
    }
  };

  const step = (delta) => render(current + delta);

  const changeZoom = (direction) => {
    if (!fitWidth || !fitHeight) return;
    const next = Math.min(zoomSteps.length - 1, Math.max(0, zoomIndex + direction));
    if (next === zoomIndex) return;
    zoomIndex = next;
    applyZoom();
  };

  const resetZoom = () => {
    if (!fitWidth || !fitHeight || zoomIndex === fitZoomIndex) return;
    zoomIndex = fitZoomIndex;
    applyZoom();
  };

  // Click the page once to open it, again to zoom in far enough to read it.
  const toggleZoom = () => {
    if (!fitWidth || !fitHeight) return;
    zoomIndex = zoomIndex === fitZoomIndex ? 5 : fitZoomIndex;
    applyZoom();
  };

  const cleanup = () => {
    clearTimeout(resizeTimer);
    document.documentElement.classList.remove("is-viewing-photo");
    if (lastTrigger) {
      lastTrigger.focus({ preventScroll: true });
      lastTrigger = null;
    }
  };

  const closeViewer = () => {
    if (viewer.open) viewer.close();
    cleanup();
  };

  photoImages.forEach((img) => {
    const index = photoIndexes.get(img);
    const link = document.createElement("a");
    link.className = "photo-button";
    link.href = img.currentSrc || img.src;
    link.setAttribute("aria-label", `Open photo${photos[index].caption ? `: ${photos[index].caption}` : ""}`);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener");

    img.replaceWith(link);
    link.appendChild(img);

    link.addEventListener("click", (event) => {
      if (!supportsDialog) return;
      event.preventDefault();
      lastTrigger = link;
      if (!viewer.open) viewer.showModal();
      document.documentElement.classList.add("is-viewing-photo");
      render(index);
    });
  });

  if (!supportsDialog) return;

  updateZoomControls();

  closeButton.addEventListener("click", closeViewer);
  prevButton.addEventListener("click", () => step(-1));
  nextButton.addEventListener("click", () => step(1));
  zoomOutButton.addEventListener("click", () => changeZoom(-1));
  zoomInButton.addEventListener("click", () => changeZoom(1));
  zoomResetButton.addEventListener("click", resetZoom);
  viewerImage.addEventListener("click", toggleZoom);

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) closeViewer();
  });

  viewer.addEventListener("keydown", (event) => {
    const stageHasFocus = document.activeElement === viewerStage;

    if (event.key === "ArrowLeft" && !stageHasFocus) {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight" && !stageHasFocus) {
      event.preventDefault();
      step(1);
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      changeZoom(1);
    } else if (event.key === "-" || event.key === "_") {
      event.preventDefault();
      changeZoom(-1);
    } else if (event.key === "0") {
      event.preventDefault();
      resetZoom();
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeViewer();
    }
  });

  viewer.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeViewer();
  });

  viewer.addEventListener("close", cleanup);

  window.addEventListener("resize", () => {
    if (!viewer.open) return;
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (viewer.open) fitImage();
    }, 120);
  });
})();
