(function () {
  "use strict";

  const CITY_ORDER = ["tokyo-jp", "london-gb", "new-york-us"];
  const NORMAL_INTERVAL_MS = 25 * 60 * 1000;
  const TEST_INTERVAL_MS = 10 * 1000;
  const MAX_LOG_ITEMS = 80;
  const CONDITION_CODES = new Set([
    "clear",
    "partly-cloudy",
    "cloudy",
    "fog",
    "light-rain",
    "rain",
    "snow",
    "storm",
    "wind",
    "unknown"
  ]);

  const state = {
    snapshot: null,
    loader: "pending",
    loaderReason: "pending",
    configuredMotion: "host-default",
    effectiveReduced: false,
    testMode: true,
    viewportMode: "1200",
    activeCityId: null,
    slot: null,
    nextTimerId: null,
    expectedTimerAt: null,
    animationTimerId: null
  };

  const elements = {};
  let motionMedia;

  function byId(id) {
    return document.getElementById(id);
  }

  function setText(id, value) {
    byId(id).textContent = String(value);
  }

  function logEvent(type, detail) {
    const entry = {
      at: new Date().toISOString(),
      type,
      detail
    };
    console.info("[LHO validation]", entry);
    const item = document.createElement("li");
    item.textContent = `${entry.at.slice(11, 23)} ${type}: ${detail}`;
    elements.eventLog.prepend(item);
    while (elements.eventLog.children.length > MAX_LOG_ITEMS) {
      elements.eventLog.lastElementChild.remove();
    }
  }

  function cloneFallback() {
    return JSON.parse(JSON.stringify(window.LHO_IN_MEMORY_FIXTURE));
  }

  function isIsoDate(value) {
    return typeof value === "string" && Number.isFinite(Date.parse(value));
  }

  function validateSnapshot(snapshot) {
    const errors = [];
    if (!snapshot || typeof snapshot !== "object") {
      return { valid: false, errors: ["root must be an object"] };
    }
    if (snapshot.schemaVersion !== "1.0") {
      errors.push("schemaVersion must be 1.0");
    }
    if (typeof snapshot.snapshotId !== "string" || snapshot.snapshotId.length === 0) {
      errors.push("snapshotId is required");
    }
    if (!isIsoDate(snapshot.generatedAt)) {
      errors.push("generatedAt must be an ISO date-time");
    }
    if (snapshot.snapshotOrigin !== "sample" && snapshot.snapshotOrigin !== "provider") {
      errors.push("snapshotOrigin must be sample or provider");
    }
    if (!["available", "stale", "unavailable"].includes(snapshot.availability)) {
      errors.push("availability is invalid");
    }
    if (!Array.isArray(snapshot.cities) || snapshot.cities.length !== 3) {
      errors.push("cities must contain exactly three entries");
    } else {
      const ids = new Set();
      snapshot.cities.forEach((city, index) => {
        const prefix = `cities[${index}]`;
        if (!CITY_ORDER.includes(city.id)) {
          errors.push(`${prefix}.id is not an approved MVP city`);
        }
        if (ids.has(city.id)) {
          errors.push(`${prefix}.id is duplicated`);
        }
        ids.add(city.id);
        if (typeof city.displayName !== "string" || city.displayName.length === 0) {
          errors.push(`${prefix}.displayName is required`);
        }
        if (!/^[A-Z]{2}$/.test(city.countryCode || "")) {
          errors.push(`${prefix}.countryCode is invalid`);
        }
        if (!city.coordinates ||
            !Number.isFinite(city.coordinates.latitude) ||
            city.coordinates.latitude < -90 ||
            city.coordinates.latitude > 90 ||
            !Number.isFinite(city.coordinates.longitude) ||
            city.coordinates.longitude < -180 ||
            city.coordinates.longitude > 180) {
          errors.push(`${prefix}.coordinates are invalid`);
        }
        if (!city.weather ||
            !CONDITION_CODES.has(city.weather.conditionCode) ||
            !Number.isFinite(city.weather.temperatureC)) {
          errors.push(`${prefix}.weather is invalid`);
        }
      });
    }
    return { valid: errors.length === 0, errors };
  }

  function fixtureUrl(mode) {
    if (mode === "invalid") {
      return "./weather.snapshot.invalid.json";
    }
    if (mode === "missing") {
      return "./weather.snapshot.missing.json";
    }
    return "./weather.snapshot.v1.json";
  }

  async function loadFixture(mode) {
    const url = fixtureUrl(mode);
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const candidate = await response.json();
      const validation = validateSnapshot(candidate);
      if (!validation.valid) {
        throw new Error(`schema validation: ${validation.errors.join("; ")}`);
      }
      state.snapshot = candidate;
      state.loader = "relative-json";
      state.loaderReason = `${url} validated`;
    } catch (error) {
      const fallback = cloneFallback();
      const fallbackValidation = validateSnapshot(fallback);
      if (!fallbackValidation.valid) {
        throw new Error(`in-memory fallback invalid: ${fallbackValidation.errors.join("; ")}`);
      }
      state.snapshot = fallback;
      state.loader = "in-memory-fallback";
      state.loaderReason = `${url} failed: ${error.message}`;
    }
    setText("diag-loader", state.loader);
    setText("diag-loader-reason", state.loaderReason);
    setText("loader-badge", `LOADER: ${state.loader}`);
    logEvent("fixture", `${state.loader}; ${state.loaderReason}`);
    reconcile("fixture-loaded", false);
  }

  function tokyoDayStartMs(now) {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Tokyo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(now);
    const values = {};
    parts.forEach((part) => {
      if (part.type !== "literal") {
        values[part.type] = part.value;
      }
    });
    return Date.parse(`${values.year}-${values.month}-${values.day}T00:00:00+09:00`);
  }

  function calculateSlot(nowMs) {
    const intervalMs = state.testMode ? TEST_INTERVAL_MS : NORMAL_INTERVAL_MS;
    const epochMs = state.testMode ? 0 : tokyoDayStartMs(new Date(nowMs));
    const elapsedMs = Math.max(0, nowMs - epochMs);
    const absoluteSlot = Math.floor(elapsedMs / intervalMs);
    return {
      intervalMs,
      epochMs,
      absoluteSlot,
      cityIndex: absoluteSlot % CITY_ORDER.length,
      nextAt: epochMs + (absoluteSlot + 1) * intervalMs
    };
  }

  function resolveMotion() {
    const osReduced = motionMedia.matches;
    if (state.configuredMotion === "reduced") {
      state.effectiveReduced = true;
    } else if (state.configuredMotion === "full") {
      state.effectiveReduced = false;
    } else {
      state.effectiveReduced = osReduced;
    }
    setText("diag-os-motion", osReduced ? "reduce" : "no-preference");
    setText("diag-config-motion", state.configuredMotion);
    setText("diag-effective-motion", state.effectiveReduced ? "reduced" : "full");
    logEvent(
      "motion",
      `configured=${state.configuredMotion}, os=${osReduced ? "reduce" : "no-preference"}, effective=${state.effectiveReduced ? "reduced" : "full"}`
    );
  }

  function cancelAnimation(reason) {
    if (state.animationTimerId !== null) {
      clearTimeout(state.animationTimerId);
      state.animationTimerId = null;
    }
    elements.sweep.classList.remove("running");
    setText("diag-animation", `idle (${reason})`);
    logEvent("animation-cancel", reason);
  }

  function runFiniteSweep(reason) {
    cancelAnimation("replace-before-start");
    if (state.effectiveReduced || document.hidden) {
      setText("diag-animation", `suppressed (${state.effectiveReduced ? "reduced" : "hidden"})`);
      logEvent("animation-suppressed", reason);
      return;
    }
    void elements.sweep.offsetWidth;
    elements.sweep.classList.add("running");
    setText("diag-animation", `running (${reason})`);
    logEvent("animation-start", reason);
    state.animationTimerId = window.setTimeout(() => {
      elements.sweep.classList.remove("running");
      state.animationTimerId = null;
      setText("diag-animation", "settled");
      logEvent("animation-settle", reason);
    }, 950);
  }

  function renderCity(cityId) {
    const city = state.snapshot.cities.find((item) => item.id === cityId);
    if (!city) {
      throw new Error(`resolved city missing: ${cityId}`);
    }
    setText("city-name", city.displayName);
    setText("weather-value", `${city.weather.temperatureC} °C · ${city.weather.conditionLabel}`);
    document.querySelectorAll("#pins circle").forEach((pin) => {
      pin.classList.toggle("active", pin.dataset.city === cityId);
    });
    elements.cityIndex.replaceChildren();
    state.snapshot.cities.forEach((item) => {
      const row = document.createElement("li");
      row.textContent = `${item.displayName} · ${item.countryCode}`;
      row.classList.toggle("active", item.id === cityId);
      elements.cityIndex.append(row);
    });
  }

  function scheduleNext(slot) {
    if (state.nextTimerId !== null) {
      clearTimeout(state.nextTimerId);
    }
    const now = Date.now();
    state.expectedTimerAt = Math.max(now + 50, slot.nextAt);
    const delay = Math.min(2147483647, Math.max(50, state.expectedTimerAt - now));
    state.nextTimerId = window.setTimeout(() => {
      const actual = Date.now();
      const delayMs = actual - state.expectedTimerAt;
      setText("diag-timer", `${delayMs >= 0 ? "+" : ""}${delayMs} ms`);
      logEvent("timer-fired", `expected=${new Date(state.expectedTimerAt).toISOString()}, delay=${delayMs}ms`);
      reconcile("timer-fired", true);
    }, delay);
    logEvent("timer-scheduled", `next=${new Date(state.expectedTimerAt).toISOString()}`);
  }

  function reconcile(reason, allowAnimation) {
    if (!state.snapshot) {
      return;
    }
    const now = Date.now();
    const slot = calculateSlot(now);
    const cityId = CITY_ORDER[slot.cityIndex];
    const changed = state.activeCityId !== null && state.activeCityId !== cityId;
    state.slot = slot.absoluteSlot;
    state.activeCityId = cityId;
    renderCity(cityId);
    setText(
      "diag-slot",
      `${slot.absoluteSlot} -> ${cityId}; next ${new Date(slot.nextAt).toISOString()}`
    );
    logEvent("reconcile", `${reason}; finalSlot=${slot.absoluteSlot}; city=${cityId}; no replay`);
    if (allowAnimation && changed) {
      runFiniteSweep(reason);
    } else {
      cancelAnimation(`${reason}-direct`);
    }
    scheduleNext(slot);
  }

  function setViewportMode(value) {
    state.viewportMode = value === "1080" ? "1080" : "1200";
    elements.scene.classList.toggle("mode-1080", state.viewportMode === "1080");
    setText("diag-viewport", state.viewportMode === "1080" ? "1920x1080" : "1920x1200");
    logEvent("viewport", state.viewportMode);
  }

  function setOverlay(enabled) {
    elements.scene.classList.toggle("show-overlays", Boolean(enabled));
    logEvent("safe-zone-overlay", enabled ? "shown" : "hidden");
  }

  function applyMotionPreference(value) {
    const accepted = ["host-default", "full", "reduced"];
    state.configuredMotion = accepted.includes(value) ? value : "host-default";
    elements.motionMode.value = state.configuredMotion;
    resolveMotion();
    if (state.effectiveReduced) {
      cancelAnimation("reduced-motion-applied");
      reconcile("reduced-motion-applied", false);
    }
  }

  window.livelyPropertyListener = function (name, value) {
    logEvent("lively-property", `${name}=${value}`);
    if (name === "motionPreference") {
      applyMotionPreference(["host-default", "full", "reduced"][Number(value)] || "host-default");
    } else if (name === "testMode") {
      state.testMode = Boolean(value);
      elements.testMode.checked = state.testMode;
      reconcile("lively-test-mode", false);
    } else if (name === "safeZoneOverlay") {
      elements.overlayMode.checked = Boolean(value);
      setOverlay(Boolean(value));
    } else if (name === "viewportMode") {
      const mode = Number(value) === 1 ? "1080" : "1200";
      elements.viewportMode.value = mode;
      setViewportMode(mode);
    }
  };

  window.livelyWallpaperPlaybackChanged = function (data) {
    try {
      const payload = typeof data === "string" ? JSON.parse(data) : data;
      const paused = Boolean(payload && (payload.IsPaused ?? payload.isPaused));
      setText("diag-host-playback", paused ? "paused" : "playing");
      logEvent("lively-playback", `paused=${paused}; payload=${JSON.stringify(payload)}`);
      if (paused) {
        cancelAnimation("lively-host-paused");
        if (state.nextTimerId !== null) {
          clearTimeout(state.nextTimerId);
          state.nextTimerId = null;
        }
      } else {
        reconcile("lively-playback-resumed", false);
      }
    } catch (error) {
      setText("diag-host-playback", "invalid callback payload");
      logEvent("lively-playback-error", error.message);
    }
  };
  function wireEvents() {
    elements.reloadFixture.addEventListener("click", () => loadFixture(elements.fixtureMode.value));
    elements.reconcileNow.addEventListener("click", () => reconcile("manual", true));
    elements.motionMode.addEventListener("change", () => applyMotionPreference(elements.motionMode.value));
    elements.testMode.addEventListener("change", () => {
      state.testMode = elements.testMode.checked;
      reconcile("test-mode-changed", false);
    });
    elements.overlayMode.addEventListener("change", () => setOverlay(elements.overlayMode.checked));
    elements.viewportMode.addEventListener("change", () => setViewportMode(elements.viewportMode.value));
    document.addEventListener("visibilitychange", () => {
      setText("diag-visibility", document.visibilityState);
      logEvent("visibilitychange", document.visibilityState);
      if (document.hidden) {
        cancelAnimation("document-hidden");
        if (state.nextTimerId !== null) {
          clearTimeout(state.nextTimerId);
          state.nextTimerId = null;
        }
      } else {
        reconcile("document-visible", false);
      }
    });
    motionMedia.addEventListener("change", () => {
      logEvent("prefers-reduced-motion-change", motionMedia.matches);
      applyMotionPreference(state.configuredMotion);
    });
  }

  function cacheElements() {
    elements.scene = byId("scene");
    elements.sweep = byId("sweep");
    elements.cityIndex = byId("city-index");
    elements.eventLog = byId("event-log");
    elements.fixtureMode = byId("fixture-mode");
    elements.reloadFixture = byId("reload-fixture");
    elements.motionMode = byId("motion-mode");
    elements.testMode = byId("test-mode");
    elements.overlayMode = byId("overlay-mode");
    elements.viewportMode = byId("viewport-mode");
    elements.reconcileNow = byId("reconcile-now");
  }

  async function initialize() {
    cacheElements();
    motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    wireEvents();
    setOverlay(true);
    setViewportMode("1200");
    setText("diag-visibility", document.visibilityState);
    resolveMotion();
    window.setInterval(() => {
      setText(
        "clock",
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Tokyo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date())
      );
    }, 1000);
    setText("clock", "--:--:--");
    logEvent("startup", `visibility=${document.visibilityState}; href=${location.href}`);
    await loadFixture("valid");
  }

  initialize().catch((error) => {
    console.error("[LHO validation] fatal", error);
    logEvent("fatal", error.stack || error.message);
  });
}());
