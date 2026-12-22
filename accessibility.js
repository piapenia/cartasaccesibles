(function () {
  "use strict";

  var CONTRAST_KEY = "ca-contrast";
  var FONT_SIZE_KEY = "ca-font-size";
  var SIZE_LABELS = {
    1: "Normal (100%)",
    2: "Grande (115%)",
    3: "Muy grande (130%)",
    4: "Extra grande (150%)"
  };

  var root = document.documentElement;
  var statusEl = document.getElementById("a11y-status");
  var contrastBtn = document.getElementById("toggle-contrast");
  var decreaseBtn = document.getElementById("font-decrease");
  var resetBtn = document.getElementById("font-reset");
  var increaseBtn = document.getElementById("font-increase");
  var sizeBadge = document.getElementById("font-size-label");

  function announce(message) {
    if (!statusEl) return;
    statusEl.textContent = "";
    window.setTimeout(function () {
      statusEl.textContent = message;
    }, 30);
  }

  function getStoredContrast() {
    try {
      return localStorage.getItem(CONTRAST_KEY) === "high";
    } catch (e) {
      return false;
    }
  }

  function getStoredFontSize() {
    try {
      var val = parseInt(localStorage.getItem(FONT_SIZE_KEY), 10);
      if (val >= 1 && val <= 4) return val;
    } catch (e) {
      // ignore storage errors
    }
    return 1;
  }

  function applyContrast(isHigh, shouldAnnounce) {
    if (isHigh) {
      root.setAttribute("data-contrast", "high");
    } else {
      root.removeAttribute("data-contrast");
    }

    if (contrastBtn) {
      contrastBtn.setAttribute("aria-pressed", isHigh ? "true" : "false");
      contrastBtn.textContent = isHigh ? "Alto contraste: activado" : "Alto contraste";
    }

    try {
      localStorage.setItem(CONTRAST_KEY, isHigh ? "high" : "normal");
    } catch (e) {
      // ignore storage errors
    }

    if (shouldAnnounce) {
      announce(isHigh ? "Modo de alto contraste activado." : "Modo de alto contraste desactivado.");
    }
  }

  function applyFontSize(level, shouldAnnounce) {
    var safeLevel = Math.min(4, Math.max(1, level));
    root.setAttribute("data-font-size", String(safeLevel));

    if (sizeBadge) {
      sizeBadge.textContent = "Tamaño: " + SIZE_LABELS[safeLevel];
    }

    if (decreaseBtn) {
      decreaseBtn.disabled = safeLevel === 1;
    }

    if (increaseBtn) {
      increaseBtn.disabled = safeLevel === 4;
    }

    if (resetBtn) {
      resetBtn.disabled = safeLevel === 1;
    }

    try {
      localStorage.setItem(FONT_SIZE_KEY, String(safeLevel));
    } catch (e) {
      // ignore storage errors
    }

    if (shouldAnnounce) {
      announce("Tamaño de letra: " + SIZE_LABELS[safeLevel] + ".");
    }
  }

  // Inicialización
  applyContrast(getStoredContrast(), false);
  applyFontSize(getStoredFontSize(), false);

  // Eventos
  if (contrastBtn) {
    contrastBtn.addEventListener("click", function () {
      var isCurrentlyHigh = root.getAttribute("data-contrast") === "high";
      applyContrast(!isCurrentlyHigh, true);
    });
  }

  if (decreaseBtn) {
    decreaseBtn.addEventListener("click", function () {
      applyFontSize(getStoredFontSize() - 1, true);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      applyFontSize(1, true);
    });
  }

  if (increaseBtn) {
    increaseBtn.addEventListener("click", function () {
      applyFontSize(getStoredFontSize() + 1, true);
    });
  }
})();
