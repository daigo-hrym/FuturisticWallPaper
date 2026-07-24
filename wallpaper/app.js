(function () {
  "use strict";

  const CITY_ORDER = ["tokyo-jp", "london-gb", "new-york-us"];
  const CITY_CODES = {
    "tokyo-jp": "TYO",
    "london-gb": "LON",
    "new-york-us": "NYC"
  };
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
  const ROTATION_MS = 25 * 60 * 1000;
  const TRANSITION_RENDER_DELAY_MS = 720;
  const TRANSITION_SETTLE_MS = 3700;
  const SIGNAL_INTERVAL_MS = 12 * 60 * 1000;
  const SIGNAL_DURATION_MS = 2000;
  const MESSAGE_INTERVAL_MS = 7 * 60 * 1000;
  const MESSAGE_MATERIALIZE_MS = 1200;
  const MESSAGE_DWELL_MS = 45000;
  const MESSAGE_DISSOLVE_MS = 1200;

  const SIGNAL_PATTERNS = {
    "tokyo-jp": { label: "ORBITAL PATTERN 01", path: "M4 62h35l15-21 20 39 24-51 28 36 22-12 18 8 28-38 25 43 22-18 20 14h35" },
    "london-gb": { label: "ATLANTIC PATTERN 02", path: "M4 58h30l18-12 24 20 26-38 30 49 27-21 24 8 31-30 27 37 22-13h37" },
    "new-york-us": { label: "CONTINENTAL PATTERN 03", path: "M4 64h31l22-31 24 46 31-18 22 11 29-44 31 39 24-9 25 20 23-22h18" }
  };
  const HOLO_MESSAGES = {
    "tokyo-jp": ["PACIFIC WEATHER FIELD // OBSERVATION LOCKED", "TOKYO VECTOR // SNAPSHOT ALIGNED"],
    "london-gb": ["ATLANTIC WEATHER FIELD // SIGNAL RESOLVED", "LONDON VECTOR // SNAPSHOT ALIGNED"],
    "new-york-us": ["NORTH AMERICAN FIELD // OBSERVATION LOCKED", "NEW YORK VECTOR // SNAPSHOT ALIGNED"]
  };
  const FALLBACK_SNAPSHOT = {
    $schema: "./schemas/weather.snapshot.v1.schema.json",
    schemaVersion: "1.0",
    snapshotId: "sample-2026-07-23T12:00:00Z",
    generatedAt: "2026-07-23T12:00:00Z",
    snapshotOrigin: "sample",
    availability: "available",
    freshness: {
      status: "sample",
      lastSuccessfulUpdate: "2026-07-23T12:00:00Z",
      expiresAt: null,
      failureCount: 0
    },
    cities: [
      {
        id: "tokyo-jp",
        displayName: "Tokyo",
        countryCode: "JP",
        timeZone: "Asia/Tokyo",
        coordinates: { latitude: 35.6762, longitude: 139.6503 },
        observedAt: "2026-07-23T12:00:00Z",
        weather: {
          conditionCode: "partly-cloudy",
          conditionLabel: "PARTLY CLOUDY",
          temperatureC: 30,
          feelsLikeC: null,
          precipitationProbabilityPct: null,
          isDaylight: true
        }
      },
      {
        id: "london-gb",
        displayName: "London",
        countryCode: "GB",
        timeZone: "Europe/London",
        coordinates: { latitude: 51.5072, longitude: -0.1276 },
        observedAt: "2026-07-23T12:00:00Z",
        weather: {
          conditionCode: "light-rain",
          conditionLabel: "LIGHT RAIN",
          temperatureC: 19,
          feelsLikeC: null,
          precipitationProbabilityPct: null,
          isDaylight: true
        }
      },
      {
        id: "new-york-us",
        displayName: "New York",
        countryCode: "US",
        timeZone: "America/New_York",
        coordinates: { latitude: 40.7128, longitude: -74.006 },
        observedAt: "2026-07-23T12:00:00Z",
        weather: {
          conditionCode: "clear",
          conditionLabel: "CLEAR",
          temperatureC: 27,
          feelsLikeC: null,
          precipitationProbabilityPct: null,
          isDaylight: true
        }
      }
    ]
  };

  const state = {
    snapshot: null,
    snapshotSource: "pending",
    activeCityId: null,
    slot: null,
    motionPreference: "host-default",
    effectiveReduced: false,
    hostPaused: false,
    rotationTimerId: null,
    clockTimerId: null,
    transitionTimerIds: [],
    signalTimerId: null,
    messageTimerId: null,
    eventActive: false,
    eventKind: null
  };

  const elements = {};
  let motionMedia;

  function byId(id) {
    return document.getElementById(id);
  }

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function isIsoDate(value) {
    return typeof value === "string" && Number.isFinite(Date.parse(value));
  }

  function validateSnapshot(snapshot) {
    const errors = [];
    if (!snapshot || typeof snapshot !== "object") {
      return ["snapshot root must be an object"];
    }
    if (snapshot.schemaVersion !== "1.0") {
      errors.push("unsupported schemaVersion");
    }
    if (typeof snapshot.snapshotId !== "string" || snapshot.snapshotId.length === 0) {
      errors.push("snapshotId is required");
    }
    if (!isIsoDate(snapshot.generatedAt)) {
      errors.push("generatedAt must be ISO 8601");
    }
    if (snapshot.snapshotOrigin !== "sample" && snapshot.snapshotOrigin !== "provider") {
      errors.push("snapshotOrigin is invalid");
    }
    if (!["available", "stale", "unavailable"].includes(snapshot.availability)) {
      errors.push("availability is invalid");
    }
    if (!snapshot.freshness ||
        !isIsoDate(snapshot.freshness.lastSuccessfulUpdate) ||
        typeof snapshot.freshness.failureCount !== "number") {
      errors.push("freshness is invalid");
    }
    if (!Array.isArray(snapshot.cities) || snapshot.cities.length !== 3) {
      errors.push("cities must contain exactly three entries");
      return errors;
    }

    const ids = new Set();
    snapshot.cities.forEach((city, index) => {
      const field = `cities[${index}]`;
      if (!CITY_ORDER.includes(city.id) || ids.has(city.id)) {
        errors.push(`${field}.id is invalid or duplicated`);
      }
      ids.add(city.id);
      if (typeof city.displayName !== "string" ||
          city.displayName.length < 1 ||
          city.displayName.length > 32) {
        errors.push(`${field}.displayName is invalid`);
      }
      if (!/^[A-Z]{2}$/.test(city.countryCode || "")) {
        errors.push(`${field}.countryCode is invalid`);
      }
      if (!isIsoDate(city.observedAt)) {
        errors.push(`${field}.observedAt is invalid`);
      }
      if (!city.coordinates ||
          !Number.isFinite(city.coordinates.latitude) ||
          city.coordinates.latitude < -90 ||
          city.coordinates.latitude > 90 ||
          !Number.isFinite(city.coordinates.longitude) ||
          city.coordinates.longitude < -180 ||
          city.coordinates.longitude > 180) {
        errors.push(`${field}.coordinates are invalid`);
      }
      if (!city.weather ||
          !CONDITION_CODES.has(city.weather.conditionCode) ||
          typeof city.weather.conditionLabel !== "string" ||
          !Number.isFinite(city.weather.temperatureC)) {
        errors.push(`${field}.weather is invalid`);
      }
      try {
        new Intl.DateTimeFormat("en-US", { timeZone: city.timeZone }).format(new Date());
      } catch (error) {
        errors.push(`${field}.timeZone is invalid`);
      }
    });

    if (CITY_ORDER.some((id) => !ids.has(id))) {
      errors.push("approved city order is incomplete");
    }
    return errors;
  }

  async function loadSnapshot() {
    try {
      const response = await fetch("./assets/weather.snapshot.v1.json", {
        cache: "no-store"
      });
      if (!response.ok) {
        throw new Error(`fixture response ${response.status}`);
      }
      const candidate = await response.json();
      const errors = validateSnapshot(candidate);
      if (errors.length > 0) {
        throw new Error(errors.join("; "));
      }
      state.snapshot = candidate;
      state.snapshotSource = "packaged-json";
    } catch (error) {
      const fallback = deepClone(FALLBACK_SNAPSHOT);
      const errors = validateSnapshot(fallback);
      if (errors.length > 0) {
        throw new Error(`validated fallback unavailable: ${errors.join("; ")}`);
      }
      state.snapshot = fallback;
      state.snapshotSource = "in-memory-fallback";
      console.warn("[LHO] Packaged fixture unavailable; validated fallback selected.", error.message);
    }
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
    const epochMs = tokyoDayStartMs(new Date(nowMs));
    const absoluteSlot = Math.floor(Math.max(0, nowMs - epochMs) / ROTATION_MS);
    return {
      absoluteSlot,
      cityId: CITY_ORDER[absoluteSlot % CITY_ORDER.length],
      nextAt: epochMs + ((absoluteSlot + 1) * ROTATION_MS)
    };
  }

  function formatTokyoClock(date) {
    const formatted = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tokyo",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(date);
    return `${formatted} JST`;
  }

  function formatLastUpdated(value) {
    if (!isIsoDate(value)) {
      return "LAST UPDATED —";
    }
    const formatted = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tokyo",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date(value));
    return `LAST UPDATED ${formatted.toUpperCase()} JST`;
  }

  function updateClock() {
    const now = new Date();
    const text = formatTokyoClock(now);
    elements.clock.textContent = text;
    elements.clock.dateTime = now.toISOString();
  }

  function scheduleClock() {
    clearTimeout(state.clockTimerId);
    state.clockTimerId = null;
    if (document.hidden || state.hostPaused) {
      return;
    }
    updateClock();
    const delay = 60000 - (Date.now() % 60000) + 20;
    state.clockTimerId = window.setTimeout(scheduleClock, delay);
  }

  function resolveMotionPreference() {
    if (state.motionPreference === "reduced") {
      state.effectiveReduced = true;
    } else if (state.motionPreference === "full") {
      state.effectiveReduced = false;
    } else {
      state.effectiveReduced = motionMedia.matches;
    }
    document.documentElement.classList.toggle("reduced-motion", state.effectiveReduced);
  }

  function findCity(cityId) {
    return state.snapshot.cities.find((city) => city.id === cityId);
  }

  function renderSnapshotState() {
    const loadedText = state.snapshot.availability === "stale"
      ? "CACHED SNAPSHOT"
      : "WEATHER SNAPSHOT LOADED";
    const updatedText = formatLastUpdated(state.snapshot.freshness.lastSuccessfulUpdate);
    const originText = state.snapshotSource === "packaged-json"
      ? "BUNDLED SAMPLE"
      : "VALIDATED FALLBACK";

    elements.snapshotState.textContent = loadedText;
    elements.snapshotUpdated.textContent = updatedText;
    elements.snapshotOrigin.textContent = originText;
    elements.snapshotInlineState.textContent = loadedText;
    elements.snapshotInlineUpdated.textContent = updatedText;
  }

  function renderCity(cityId) {
    const city = findCity(cityId);
    if (!city) {
      return;
    }
    elements.observationLabel.textContent = `OBSERVATION // ${CITY_CODES[city.id]}`;
    elements.cityName.textContent = city.displayName;
    elements.temperature.textContent = `${city.weather.temperatureC}°C`;
    elements.condition.textContent = city.weather.conditionLabel;

    elements.pins.forEach((pin) => {
      pin.classList.toggle("is-active", pin.dataset.cityId === city.id);
    });
    elements.cityRows.forEach((row) => {
      row.classList.toggle("is-active", row.dataset.cityId === city.id);
    });
    const pattern = SIGNAL_PATTERNS[city.id];
    elements.signalBase.setAttribute("d", pattern.path);
    elements.signalAccent.setAttribute("d", pattern.path);
    elements.signalPatternLabel.textContent = pattern.label;
  }

  function clearTransitionTimers() {
    state.transitionTimerIds.forEach((timerId) => clearTimeout(timerId));
    state.transitionTimerIds = [];
  }

  function clearAmbientTimers() {
    clearTimeout(state.signalTimerId);
    clearTimeout(state.messageTimerId);
    state.signalTimerId = null;
    state.messageTimerId = null;
  }

  function hideHoloMessage() {
    elements.holoMessage.textContent = "";
    elements.holoMessage.setAttribute("aria-hidden", "true");
  }

  function settleEvent() {
    clearTransitionTimers();
    state.eventActive = false;
    state.eventKind = null;
    elements.observatory.classList.remove("is-transitioning", "is-materializing", "is-signal-accent", "is-message-materializing", "is-message-present", "is-message-dissolving");
    hideHoloMessage();
  }

  function nextCadenceAt(intervalMs, nowMs) {
    const epochMs = tokyoDayStartMs(new Date(nowMs));
    return epochMs + ((Math.floor(Math.max(0, nowMs - epochMs) / intervalMs) + 1) * intervalMs);
  }

  function canRunSceneEvent() {
    return !state.eventActive && !document.hidden && !state.hostPaused && Boolean(state.snapshot);
  }

  function finishSceneEvent() {
    settleEvent();
    scheduleAmbientEvents();
  }

  function runSignalAccent() {
    if (!canRunSceneEvent() || state.effectiveReduced) {
      scheduleAmbientEvents();
      return;
    }
    clearAmbientTimers();
    state.eventActive = true;
    state.eventKind = "signal";
    elements.observatory.classList.add("is-signal-accent");
    state.transitionTimerIds.push(window.setTimeout(finishSceneEvent, SIGNAL_DURATION_MS));
  }

  function selectedHoloMessage() {
    if (state.snapshot.availability === "stale") {
      return "RETAINED WEATHER FIELD // OBSERVATION CONTINUES";
    }
    if (state.snapshotSource === "in-memory-fallback") {
      return "BUNDLED WEATHER FIELD // LOCAL STATE READY";
    }
    const messages = HOLO_MESSAGES[state.activeCityId];
    return messages[Math.abs(state.slot) % messages.length];
  }

  function runHoloMessage() {
    if (!canRunSceneEvent()) {
      scheduleAmbientEvents();
      return;
    }
    clearAmbientTimers();
    state.eventActive = true;
    state.eventKind = "message";
    elements.holoMessage.textContent = selectedHoloMessage();
    elements.holoMessage.setAttribute("aria-hidden", "false");

    if (state.effectiveReduced) {
      elements.observatory.classList.add("is-message-present");
      state.transitionTimerIds.push(window.setTimeout(finishSceneEvent, MESSAGE_DWELL_MS));
      return;
    }

    elements.observatory.classList.add("is-message-materializing");
    state.transitionTimerIds.push(window.setTimeout(() => {
      elements.observatory.classList.remove("is-message-materializing");
      elements.observatory.classList.add("is-message-present");
    }, MESSAGE_MATERIALIZE_MS));
    state.transitionTimerIds.push(window.setTimeout(() => {
      elements.observatory.classList.remove("is-message-present");
      elements.observatory.classList.add("is-message-dissolving");
    }, MESSAGE_MATERIALIZE_MS + MESSAGE_DWELL_MS));
    state.transitionTimerIds.push(window.setTimeout(finishSceneEvent, MESSAGE_MATERIALIZE_MS + MESSAGE_DWELL_MS + MESSAGE_DISSOLVE_MS));
  }

  function scheduleAmbientEvents() {
    clearAmbientTimers();
    if (document.hidden || state.hostPaused || !state.snapshot || state.eventActive) {
      return;
    }
    const nowMs = Date.now();
    state.signalTimerId = window.setTimeout(runSignalAccent, Math.max(50, nextCadenceAt(SIGNAL_INTERVAL_MS, nowMs) - nowMs));
    state.messageTimerId = window.setTimeout(runHoloMessage, Math.max(50, nextCadenceAt(MESSAGE_INTERVAL_MS, nowMs) - nowMs));
  }

  function directReconcile(reason) {
    settleEvent();
    const slot = calculateSlot(Date.now());
    state.slot = slot.absoluteSlot;
    state.activeCityId = slot.cityId;
    renderCity(slot.cityId);
    scheduleRotation(slot.nextAt);
    scheduleAmbientEvents();
    console.info(`[LHO] reconciled ${reason}: ${slot.cityId}`);
  }

  function runCityTransition(targetSlot) {
    settleEvent();
    clearAmbientTimers();
    state.eventActive = true;
    state.eventKind = "city";
    elements.observatory.classList.add("is-transitioning");

    state.transitionTimerIds.push(window.setTimeout(() => {
      state.slot = targetSlot.absoluteSlot;
      state.activeCityId = targetSlot.cityId;
      renderCity(targetSlot.cityId);
    }, TRANSITION_RENDER_DELAY_MS));

    state.transitionTimerIds.push(window.setTimeout(() => {
      settleEvent();
      scheduleRotation(targetSlot.nextAt);
      scheduleAmbientEvents();
    }, TRANSITION_SETTLE_MS));
  }

  function scheduleRotation(nextAt) {
    clearTimeout(state.rotationTimerId);
    state.rotationTimerId = null;
    if (document.hidden || state.hostPaused || !state.snapshot) {
      return;
    }
    const delay = Math.max(50, nextAt - Date.now());
    state.rotationTimerId = window.setTimeout(() => {
      const targetSlot = calculateSlot(Date.now());
      const changed = targetSlot.cityId !== state.activeCityId;
      if (!changed || state.effectiveReduced || document.hidden || state.hostPaused) {
        directReconcile("rotation-boundary");
        return;
      }
      runCityTransition(targetSlot);
    }, Math.min(2147483647, delay));
  }

  function runInitialMaterialize() {
    if (state.effectiveReduced || document.hidden || state.hostPaused) {
      scheduleAmbientEvents();
      return;
    }
    clearAmbientTimers();
    state.eventActive = true;
    state.eventKind = "materialize";
    elements.observatory.classList.add("is-materializing");
    state.transitionTimerIds.push(window.setTimeout(finishSceneEvent, 2500));
  }

  function suspend(reason) {
    clearTimeout(state.rotationTimerId);
    clearTimeout(state.clockTimerId);
    clearAmbientTimers();
    state.rotationTimerId = null;
    state.clockTimerId = null;
    settleEvent();
    console.info(`[LHO] suspended: ${reason}`);
  }

  function resume(reason) {
    resolveMotionPreference();
    updateClock();
    if (!state.snapshot) {
      scheduleClock();
      return;
    }
    directReconcile(reason);
    scheduleClock();
  }
  function toBoolean(value) {
    if (typeof value === "string") {
      return value.toLowerCase() === "true";
    }
    return Boolean(value);
  }

  window.livelyPropertyListener = function (name, value) {
    if (name !== "motionPreference") {
      return;
    }
    const preferences = ["host-default", "full", "reduced"];
    state.motionPreference = preferences[Number(value)] || "host-default";
    resolveMotionPreference();
    if (state.effectiveReduced && state.snapshot) {
      directReconcile("motion-reduced");
    }
  };

  window.livelyWallpaperPlaybackChanged = function (data) {
    try {
      const payload = typeof data === "string" ? JSON.parse(data) : data;
      state.hostPaused = toBoolean(payload && (payload.IsPaused ?? payload.isPaused));
      if (state.hostPaused) {
        suspend("lively-pause");
      } else {
        resume("lively-resume");
      }
    } catch (error) {
      suspend("invalid-lively-playback-payload");
    }
  };

  function cacheElements() {
    elements.observatory = byId("observatory");
    elements.clock = byId("tokyo-clock");
    elements.observationLabel = byId("observation-label");
    elements.cityName = byId("city-name");
    elements.temperature = byId("temperature");
    elements.condition = byId("condition");
    elements.snapshotState = byId("snapshot-state");
    elements.snapshotUpdated = byId("snapshot-updated");
    elements.snapshotOrigin = byId("snapshot-origin");
    elements.snapshotInlineState = byId("snapshot-inline-state");
    elements.snapshotInlineUpdated = byId("snapshot-inline-updated");
    elements.signalBase = byId("signal-base");
    elements.signalAccent = byId("signal-accent");
    elements.signalPatternLabel = byId("signal-pattern-label");
    elements.holoMessage = byId("holo-message");
    elements.pins = Array.from(document.querySelectorAll(".city-pin"));
    elements.cityRows = Array.from(document.querySelectorAll(".city-index li"));
  }

  function wireLifecycle() {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        suspend("document-hidden");
      } else if (!state.hostPaused) {
        resume("document-visible");
      }
    });
    motionMedia.addEventListener("change", () => {
      if (state.motionPreference !== "host-default") {
        return;
      }
      resolveMotionPreference();
      if (state.effectiveReduced) {
        directReconcile("os-motion-reduced");
      }
    });
  }

  async function initialize() {
    cacheElements();
    motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    wireLifecycle();
    resolveMotionPreference();
    updateClock();
    await loadSnapshot();
    renderSnapshotState();

    const slot = calculateSlot(Date.now());
    state.slot = slot.absoluteSlot;
    state.activeCityId = slot.cityId;
    renderCity(slot.cityId);
    scheduleRotation(slot.nextAt);
    scheduleClock();
    runInitialMaterialize();
  }

  initialize().catch((error) => {
    console.error("[LHO] Wallpaper initialization failed.", error);
  });
}());
