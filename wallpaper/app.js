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
  const HERO_MANIFEST = Object.freeze({
    weather: Object.freeze({ fieldLabel: "LHO // WEATHER FIELD" }),
    astro: Object.freeze({ fieldLabel: "LHO // ASTRO FIELD" }),
    system: Object.freeze({ fieldLabel: "LHO // SYSTEM FIELD" }),
    app: Object.freeze({ fieldLabel: "LHO // APP FIELD" }),
    orbital: Object.freeze({ fieldLabel: "LHO // ORBITAL FIELD" }),
    terrain: Object.freeze({ fieldLabel: "LHO // TERRAIN FIELD" })
  });
  const HERO_IDS = Object.freeze(Object.keys(HERO_MANIFEST));
  const HERO_CADENCES = Object.freeze({
    normal: Object.freeze({
      minFocusMs: 20 * 1000,
      maxFocusMs: 40 * 1000,
      minMotionMs: 5 * 1000,
      maxMotionMs: 10 * 1000,
      sequence: Object.freeze(["weather", "astro", "system", "app", "orbital", "terrain"])
    }),
    validation: Object.freeze({
      slotDurationMs: 8 * 1000,
      motionDurationMs: 2 * 1000,
      sequence: Object.freeze(["weather", "astro", "system", "app", "orbital", "terrain"])
    })
  });
  const SYSTEM_PROFILE_ORDER = ["nominal", "focus", "reserve"];
  const APP_PROFILE_ORDER = ["build", "research", "organize"];
  const ORBITAL_PROFILE_ORDER = ["relay", "survey", "docking"];
  const TERRAIN_PROFILE_ORDER = ["garden", "delta", "mesa"];
  const FOCUS_WEIGHTS = Object.freeze({
    weather: 25,
    astro: 15,
    system: 15,
    app: 15,
    orbital: 15,
    terrain: 15
  });
  const MICRO_EVENTS = Object.freeze({
    weather: Object.freeze(["cloud-sweep", "city-beacon", "rim-brighten", "orbit-trace", "temperature-shimmer"]),
    astro: Object.freeze(["phase-rim", "tick-light", "star-converge", "moon-sweep", "time-pulse"]),
    system: Object.freeze(["cpu-ping", "memory-trace", "battery-pulse", "value-shimmer", "core-flash"]),
    app: Object.freeze(["workflow-traverse", "active-node", "node-shimmer", "node-handoff", "focus-bracket"]),
    orbital: Object.freeze(["craft-pass", "radar-sweep", "beacon-pulse", "route-handoff", "docking-flash"]),
    terrain: Object.freeze(["terrain-scan", "district-light", "energy-shimmer", "beacon-sequence", "contour-pulse"]),
    flow: Object.freeze(["neural", "signal", "holo", "route-pulse", "projection-flare"])
  });
  const SVG_NS = "http://www.w3.org/2000/svg";
  const HERO_HANDOFF_SWAP_MS = 1200;
  const HERO_HANDOFF_SETTLE_MS = 4000;
  const SYNODIC_MONTH_DAYS = 29.530588853;
  const KNOWN_NEW_MOON_MS = Date.parse("2000-01-06T18:14:00Z");
  const TRANSITION_RENDER_DELAY_MS = 720;
  const TRANSITION_SETTLE_MS = 3700;
  const SIGNAL_INTERVAL_MS = 10 * 60 * 1000;
  const SIGNAL_DURATION_MS = 2800;
  const NEURAL_INTERVAL_MS = 8 * 60 * 1000;
  const NEURAL_DURATION_MS = 2600;
  const MESSAGE_INTERVAL_MS = 5 * 60 * 1000;
  const MESSAGE_MATERIALIZE_MS = 700;
  const MESSAGE_DWELL_MS = 8000;
  const MESSAGE_DISSOLVE_MS = 900;
  const VALIDATION_MESSAGE_MATERIALIZE_MS = 500;
  const VALIDATION_MESSAGE_DWELL_MS = 4000;
  const VALIDATION_MESSAGE_DISSOLVE_MS = 500;
  const VALIDATION_SUPPORT_OFFSET_MS = 5000;
  const WEATHER_CACHE_KEY = "lho.weather.snapshot.v1";
  const WEATHER_REFRESH_MS = 30 * 60 * 1000;
  const WEATHER_REQUEST_TIMEOUT_MS = 12000;
  const OPEN_METEO_ENDPOINT = "https://api.open-meteo.com/v1/forecast";
  const WEATHER_CITIES = [
    { id: "tokyo-jp", displayName: "Tokyo", countryCode: "JP", timeZone: "Asia/Tokyo", latitude: 35.6762, longitude: 139.6503 },
    { id: "london-gb", displayName: "London", countryCode: "GB", timeZone: "Europe/London", latitude: 51.5072, longitude: -0.1276 },
    { id: "new-york-us", displayName: "New York", countryCode: "US", timeZone: "America/New_York", latitude: 40.7128, longitude: -74.006 }
  ];

  const SIGNAL_PATTERNS = {
    "tokyo-jp": { label: "ORBITAL PATTERN 01", path: "M4 62h35l15-21 20 39 24-51 28 36 22-12 18 8 28-38 25 43 22-18 20 14h35" },
    "london-gb": { label: "ATLANTIC PATTERN 02", path: "M4 58h30l18-12 24 20 26-38 30 49 27-21 24 8 31-30 27 37 22-13h37" },
    "new-york-us": { label: "CONTINENTAL PATTERN 03", path: "M4 64h31l22-31 24 46 31-18 22 11 29-44 31 39 24-9 25 20 23-22h18" }
  };
  const NEURAL_ROUTES = Object.freeze({
    weather: "observation",
    astro: "observation",
    system: "system",
    app: "workflow",
    orbital: "observation",
    terrain: "workflow"
  });
  const HOLO_CONTEXTS = Object.freeze(["weather", "astro", "system", "app", "orbital", "terrain", "source"]);
  const SCENE_EVENT_PRIORITY = Object.freeze({
    message: 1,
    signal: 2,
    micro: 3,
    neural: 3,
    city: 4,
    hero: 5,
    lifecycle: 6
  });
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
    systemSnapshot: null,
    systemSnapshotStatus: "pending",
    activeSystemProfileKey: null,
    appSnapshot: null,
    appSnapshotStatus: "pending",
    activeAppProfileKey: null,
    orbitalSnapshot: null,
    orbitalSnapshotStatus: "pending",
    activeOrbitalProfileKey: null,
    terrainSnapshot: null,
    terrainSnapshotStatus: "pending",
    activeTerrainProfileKey: null,
    activeCityId: null,
    slot: null,
    activeHeroId: "weather",
    heroSlot: null,
    heroCadence: "normal",
    motionPreference: "host-default",
    effectiveReduced: false,
    hostPaused: false,
    rotationTimerId: null,
    heroTimerId: null,
    microTimerId: null,
    astroTimerId: null,
    clockTimerId: null,
    transitionTimerIds: [],
    signalTimerId: null,
    neuralTimerId: null,
    messageTimerId: null,
    validationSupportTimerId: null,
    weatherRefreshTimerId: null,
    weatherRequestController: null,
    weatherRefreshInFlight: false,
    nextWeatherAttemptAt: 0,
    eventActive: false,
    eventKind: null,
    heroOverride: null,
    systemProfileOverride: null,
    appProfileOverride: null,
    supportEventOverride: null,
    holoContextOverride: null,
    supportOverridePending: false,
    recentHoloMessages: [],
    carouselDiagnosticsEnabled: false
    ,
    sceneSeed: 0,
    sceneRandomState: 0,
    recentMicroEvents: [],
    lastMicroModule: null,
    moduleCooldownUntil: {},
    focusSequenceIndex: 0
  };

  const elements = {};
  let motionMedia;
  let heroRegistry = new Map();

  function byId(id) {
    return document.getElementById(id);
  }

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function hashSeed(value) {
    const text = String(value || "living-scene-v2");
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0 || 1;
  }

  function sceneRandom() {
    let value = state.sceneRandomState >>> 0;
    value ^= value << 13;
    value ^= value >>> 17;
    value ^= value << 5;
    state.sceneRandomState = value >>> 0 || 1;
    return state.sceneRandomState / 4294967296;
  }

  function randomBetween(minimum, maximum) {
    return Math.round(minimum + sceneRandom() * (maximum - minimum));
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

  function isConfiguredSnapshot(snapshot) {
    if (validateSnapshot(snapshot).length > 0) {
      return false;
    }
    return WEATHER_CITIES.every((configured, index) => {
      const city = snapshot.cities[index];
      return city.id === configured.id && city.timeZone === configured.timeZone &&
        city.coordinates.latitude === configured.latitude &&
        city.coordinates.longitude === configured.longitude;
    });
  }
  async function loadBundledSnapshot() {
    try {
      const response = await fetch("./assets/weather.snapshot.v1.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`fixture response ${response.status}`);
      }
      const candidate = await response.json();
      const errors = validateSnapshot(candidate);
      if (errors.length > 0) {
        throw new Error(errors.join("; "));
      }
      state.snapshot = candidate;
      state.snapshotSource = "fixture";
    } catch (error) {
      const fallback = deepClone(FALLBACK_SNAPSHOT);
      const errors = validateSnapshot(fallback);
      if (errors.length > 0) {
        throw new Error(`validated fallback unavailable: ${errors.join("; ")}`);
      }
      state.snapshot = fallback;
      state.snapshotSource = "fixture";
      console.warn("[LHO] Packaged fixture unavailable; validated fallback selected.", error.message);
    }
  }

  function weatherCodeDisplay(rawCode) {
    const code = Number(rawCode);
    if (code === 0) return { conditionCode: "clear", conditionLabel: "CLEAR" };
    if (code === 1 || code === 2) return { conditionCode: "partly-cloudy", conditionLabel: "PARTLY CLOUDY" };
    if (code === 3) return { conditionCode: "cloudy", conditionLabel: "CLOUDY" };
    if (code === 45 || code === 48) return { conditionCode: "fog", conditionLabel: "FOG" };
    if ([51, 53, 56, 61, 63, 66, 80, 81].includes(code)) return { conditionCode: "light-rain", conditionLabel: "LIGHT RAIN" };
    if ([55, 57, 65, 67, 82].includes(code)) return { conditionCode: "rain", conditionLabel: "RAIN" };
    if ([71, 73, 75, 77, 85, 86].includes(code)) return { conditionCode: "snow", conditionLabel: "SNOW" };
    if ([95, 96, 99].includes(code)) return { conditionCode: "storm", conditionLabel: "STORM" };
    return { conditionCode: "unknown", conditionLabel: "WEATHER UNKNOWN" };
  }

  function providerTimeToIso(localTime, utcOffsetSeconds) {
    if (typeof localTime !== "string" || !Number.isFinite(utcOffsetSeconds)) {
      throw new Error("provider time metadata is invalid");
    }
    const assumedUtcMs = Date.parse(`${localTime}:00Z`);
    if (!Number.isFinite(assumedUtcMs)) {
      throw new Error("provider observation time is invalid");
    }
    return new Date(assumedUtcMs - (utcOffsetSeconds * 1000)).toISOString();
  }

  function buildOpenMeteoUrl() {
    const parameters = new URLSearchParams({
      latitude: WEATHER_CITIES.map((city) => city.latitude).join(","),
      longitude: WEATHER_CITIES.map((city) => city.longitude).join(","),
      current: "temperature_2m,weather_code,is_day",
      timezone: WEATHER_CITIES.map((city) => city.timeZone).join(","),
      forecast_days: "1"
    });
    return `${OPEN_METEO_ENDPOINT}?${parameters.toString()}`;
  }

  function normalizeOpenMeteo(payload, requestedAt) {
    if (!Array.isArray(payload) || payload.length !== WEATHER_CITIES.length) {
      throw new Error("provider must return exactly three locations");
    }
    const cities = WEATHER_CITIES.map((configuredCity, index) => {
      const raw = payload[index];
      if (!raw || raw.timezone !== configuredCity.timeZone || !raw.current ||
          !Number.isFinite(raw.current.temperature_2m) ||
          raw.current.temperature_2m < -100 || raw.current.temperature_2m > 70 ||
          !Number.isInteger(raw.current.weather_code) ||
          (raw.current.is_day !== 0 && raw.current.is_day !== 1)) {
        throw new Error(`provider location ${index} is invalid`);
      }
      const condition = weatherCodeDisplay(raw.current.weather_code);
      return {
        id: configuredCity.id,
        displayName: configuredCity.displayName,
        countryCode: configuredCity.countryCode,
        timeZone: configuredCity.timeZone,
        coordinates: { latitude: configuredCity.latitude, longitude: configuredCity.longitude },
        observedAt: providerTimeToIso(raw.current.time, raw.utc_offset_seconds),
        weather: {
          conditionCode: condition.conditionCode,
          conditionLabel: condition.conditionLabel,
          temperatureC: raw.current.temperature_2m,
          feelsLikeC: null,
          precipitationProbabilityPct: null,
          isDaylight: raw.current.is_day === 1
        }
      };
    });
    const expiresAt = new Date(Date.parse(requestedAt) + WEATHER_REFRESH_MS).toISOString();
    return {
      $schema: "./schemas/weather.snapshot.v1.schema.json",
      schemaVersion: "1.0",
      snapshotId: `open-meteo-${requestedAt}`,
      generatedAt: requestedAt,
      snapshotOrigin: "provider",
      availability: "available",
      freshness: { status: "fresh", lastSuccessfulUpdate: requestedAt, expiresAt, failureCount: 0 },
      cities
    };
  }

  const openMeteoProvider = {
    id: "open-meteo",
    async getSnapshot(signal) {
      const requestedAt = new Date().toISOString();
      const response = await fetch(buildOpenMeteoUrl(), {
        method: "GET",
        cache: "no-store",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal
      });
      if (!response.ok) {
        throw new Error(`provider response ${response.status}`);
      }
      const normalized = normalizeOpenMeteo(await response.json(), requestedAt);
      const errors = validateSnapshot(normalized);
      if (errors.length > 0) {
        throw new Error(`normalized provider snapshot invalid: ${errors.join("; ")}`);
      }
      return normalized;
    }
  };

  function cacheAgeMs(snapshot, nowMs) {
    return Math.max(0, nowMs - Date.parse(snapshot.freshness.lastSuccessfulUpdate));
  }

  function readValidCache() {
    try {
      const serialized = localStorage.getItem(WEATHER_CACHE_KEY);
      const cached = serialized ? JSON.parse(serialized) : null;
      if (!cached || cached.snapshotOrigin !== "provider" || !isConfiguredSnapshot(cached)) {
        return null;
      }
      return cached;
    } catch (error) {
      console.warn("[LHO] Weather cache unavailable.", error.message);
      return null;
    }
  }

  function writeValidCache(snapshot) {
    if (snapshot.snapshotOrigin !== "provider" || !isConfiguredSnapshot(snapshot)) {
      return;
    }
    try {
      localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(snapshot));
    } catch (error) {
      console.warn("[LHO] Weather cache write unavailable.", error.message);
    }
  }

  function useCachedSnapshot(cached, nowMs) {
    const resolved = deepClone(cached);
    if (cacheAgeMs(resolved, nowMs) >= WEATHER_REFRESH_MS) {
      resolved.availability = "stale";
      resolved.freshness.status = "stale";
    }
    state.snapshot = resolved;
    state.snapshotSource = "cache";
  }

  async function loadInitialSnapshot() {
    const cached = readValidCache();
    if (cached) {
      useCachedSnapshot(cached, Date.now());
      return;
    }
    await loadBundledSnapshot();
  }

  function validateSystemSnapshot(snapshot) {
    const errors = [];
    if (!snapshot || typeof snapshot !== "object") {
      return ["system snapshot root must be an object"];
    }
    if (snapshot.schemaVersion !== "1.0") {
      errors.push("system snapshot schemaVersion is invalid");
    }
    if (snapshot.source !== "fixture") {
      errors.push("system snapshot source must be fixture");
    }
    if (!isIsoDate(snapshot.generatedAt)) {
      errors.push("system snapshot generatedAt must be ISO 8601");
    }
    if (snapshot.profileInterval !== "tokyo-local-hour") {
      errors.push("system snapshot profileInterval is invalid");
    }
    if (!Array.isArray(snapshot.profiles) || snapshot.profiles.length !== SYSTEM_PROFILE_ORDER.length) {
      errors.push("system snapshot must contain exactly three profiles");
      return errors;
    }
    const keys = new Set();
    snapshot.profiles.forEach((profile, index) => {
      const field = `profiles[${index}]`;
      if (!profile || !SYSTEM_PROFILE_ORDER.includes(profile.profileKey) || keys.has(profile.profileKey)) {
        errors.push(`${field}.profileKey is invalid or duplicated`);
        return;
      }
      keys.add(profile.profileKey);
      const metrics = profile.metrics;
      ["cpuPct", "memoryPct", "batteryPct"].forEach((metricKey) => {
        const value = metrics && metrics[metricKey];
        if (!Number.isInteger(value) || value < 0 || value > 100) {
          errors.push(`${field}.metrics.${metricKey} must be an integer from 0 through 100`);
        }
      });
    });
    if (SYSTEM_PROFILE_ORDER.some((key) => !keys.has(key))) {
      errors.push("system snapshot profile set is incomplete");
    }
    return errors;
  }

  const fixtureSystemSnapshotSource = {
    id: "fixture-system-snapshot-v1",
    async getSnapshot() {
      const response = await fetch("./assets/system.snapshot.v1.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`system fixture response ${response.status}`);
      }
      const snapshot = await response.json();
      const errors = validateSystemSnapshot(snapshot);
      if (errors.length > 0) {
        throw new Error(errors.join("; "));
      }
      return snapshot;
    }
  };

  async function loadSystemSnapshot() {
    try {
      state.systemSnapshot = await fixtureSystemSnapshotSource.getSnapshot();
      state.systemSnapshotStatus = "available";
    } catch (error) {
      state.systemSnapshot = null;
      state.systemSnapshotStatus = "unavailable";
      console.warn("[LHO] System fixture unavailable; no values will be displayed.", error.message);
    }
  }

  function validateAppSnapshot(snapshot) {
    const errors = [];
    if (!snapshot || typeof snapshot !== "object") {
      return ["app snapshot root must be an object"];
    }
    if (snapshot.schemaVersion !== "1.0") {
      errors.push("app snapshot schemaVersion is invalid");
    }
    if (snapshot.source !== "fixture") {
      errors.push("app snapshot source must be fixture");
    }
    if (!isIsoDate(snapshot.generatedAt)) {
      errors.push("app snapshot generatedAt must be ISO 8601");
    }
    if (snapshot.profileInterval !== "tokyo-local-hour") {
      errors.push("app snapshot profileInterval is invalid");
    }
    if (!Array.isArray(snapshot.profiles) || snapshot.profiles.length !== APP_PROFILE_ORDER.length) {
      errors.push("app snapshot must contain exactly three profiles");
      return errors;
    }
    const profileKeys = new Set();
    snapshot.profiles.forEach((profile, profileIndex) => {
      const field = `profiles[${profileIndex}]`;
      if (!profile || !APP_PROFILE_ORDER.includes(profile.profileKey) || profileKeys.has(profile.profileKey)) {
        errors.push(`${field}.profileKey is invalid or duplicated`);
        return;
      }
      profileKeys.add(profile.profileKey);
      if (!Array.isArray(profile.nodes) || profile.nodes.length < 1 || profile.nodes.length > 7) {
        errors.push(`${field}.nodes must contain one through seven nodes`);
        return;
      }
      const nodeIds = new Set();
      profile.nodes.forEach((node, nodeIndex) => {
        const nodeField = `${field}.nodes[${nodeIndex}]`;
        if (!node || typeof node.id !== "string" || !/^[a-z][a-z0-9-]*$/.test(node.id) || nodeIds.has(node.id)) {
          errors.push(`${nodeField}.id is invalid or duplicated`);
          return;
        }
        nodeIds.add(node.id);
        if (typeof node.label !== "string" || node.label.length < 1 || node.label.length > 16) {
          errors.push(`${nodeField}.label is invalid`);
        }
        if (!Number.isFinite(node.x) || !Number.isFinite(node.y) || node.x < 5 || node.x > 95 || node.y < 5 || node.y > 95) {
          errors.push(`${nodeField} coordinates are invalid`);
        }
      });
      if (typeof profile.activeNodeId !== "string" || !nodeIds.has(profile.activeNodeId)) {
        errors.push(`${field}.activeNodeId does not reference a node`);
      }
      if (!Array.isArray(profile.edges) || profile.edges.length > 12) {
        errors.push(`${field}.edges must contain at most twelve edges`);
        return;
      }
      const edgeKeys = new Set();
      profile.edges.forEach((edge, edgeIndex) => {
        const edgeField = `${field}.edges[${edgeIndex}]`;
        if (!edge || !nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
          errors.push(`${edgeField} references an unknown node`);
          return;
        }
        if (edge.source === edge.target) {
          errors.push(`${edgeField} is a self edge`);
          return;
        }
        const edgeKey = [edge.source, edge.target].sort().join("::");
        if (edgeKeys.has(edgeKey)) {
          errors.push(`${edgeField} duplicates an existing edge`);
          return;
        }
        edgeKeys.add(edgeKey);
      });
    });
    if (APP_PROFILE_ORDER.some((key) => !profileKeys.has(key))) {
      errors.push("app snapshot profile set is incomplete");
    }
    return errors;
  }

  const fixtureAppSnapshotSource = {
    id: "fixture-app-snapshot-v1",
    async getSnapshot() {
      const response = await fetch("./assets/app.snapshot.v1.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`app fixture response ${response.status}`);
      }
      const snapshot = await response.json();
      const errors = validateAppSnapshot(snapshot);
      if (errors.length > 0) {
        throw new Error(errors.join("; "));
      }
      return snapshot;
    }
  };

  async function loadAppSnapshot() {
    try {
      state.appSnapshot = await fixtureAppSnapshotSource.getSnapshot();
      state.appSnapshotStatus = "available";
    } catch (error) {
      state.appSnapshot = null;
      state.appSnapshotStatus = "unavailable";
      console.warn("[LHO] App fixture unavailable; no nodes or edges will be displayed.", error.message);
    }
  }

  function validateOrbitalSnapshot(snapshot) {
    const errors = [];
    if (!snapshot || snapshot.schemaVersion !== "1.0" || snapshot.source !== "fixture" ||
        !isIsoDate(snapshot.generatedAt) || snapshot.profileInterval !== "tokyo-local-hour") {
      return ["orbital snapshot header is invalid"];
    }
    if (!Array.isArray(snapshot.profiles) || snapshot.profiles.length !== ORBITAL_PROFILE_ORDER.length) {
      return ["orbital snapshot must contain exactly three profiles"];
    }
    const keys = new Set();
    snapshot.profiles.forEach((profile, index) => {
      if (!profile || !ORBITAL_PROFILE_ORDER.includes(profile.profileKey) || keys.has(profile.profileKey)) {
        errors.push(`orbital profiles[${index}].profileKey is invalid or duplicated`);
        return;
      }
      keys.add(profile.profileKey);
      if (!Number.isInteger(profile.routeCount) || profile.routeCount < 1 || profile.routeCount > 6) {
        errors.push(`orbital profiles[${index}].routeCount is invalid`);
      }
      if (!Number.isInteger(profile.craftCount) || profile.craftCount < 1 || profile.craftCount > 8) {
        errors.push(`orbital profiles[${index}].craftCount is invalid`);
      }
      if (typeof profile.activeRoute !== "string" || !/^ARC-[0-9]{2}$/.test(profile.activeRoute) ||
          typeof profile.status !== "string" || profile.status.length < 1 || profile.status.length > 24) {
        errors.push(`orbital profiles[${index}] labels are invalid`);
      }
    });
    return errors;
  }

  function validateTerrainSnapshot(snapshot) {
    const errors = [];
    if (!snapshot || snapshot.schemaVersion !== "1.0" || snapshot.source !== "fixture" ||
        !isIsoDate(snapshot.generatedAt) || snapshot.profileInterval !== "tokyo-local-hour") {
      return ["terrain snapshot header is invalid"];
    }
    if (!Array.isArray(snapshot.profiles) || snapshot.profiles.length !== TERRAIN_PROFILE_ORDER.length) {
      return ["terrain snapshot must contain exactly three profiles"];
    }
    const keys = new Set();
    snapshot.profiles.forEach((profile, index) => {
      if (!profile || !TERRAIN_PROFILE_ORDER.includes(profile.profileKey) || keys.has(profile.profileKey)) {
        errors.push(`terrain profiles[${index}].profileKey is invalid or duplicated`);
        return;
      }
      keys.add(profile.profileKey);
      if (typeof profile.terrainZone !== "string" || profile.terrainZone.length > 16 ||
          typeof profile.energyRoute !== "string" || profile.energyRoute.length > 16 ||
          typeof profile.scanState !== "string" || profile.scanState.length > 24) {
        errors.push(`terrain profiles[${index}] labels are invalid`);
      }
      if (!Number.isInteger(profile.beaconCount) || profile.beaconCount < 1 || profile.beaconCount > 8) {
        errors.push(`terrain profiles[${index}].beaconCount is invalid`);
      }
    });
    return errors;
  }

  async function loadLivingFixture(path, validator, label) {
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`${label} fixture response ${response.status}`);
    }
    const snapshot = await response.json();
    const errors = validator(snapshot);
    if (errors.length > 0) {
      throw new Error(errors.join("; "));
    }
    return snapshot;
  }

  async function loadOrbitalSnapshot() {
    try {
      state.orbitalSnapshot = await loadLivingFixture(
        "./assets/orbital.snapshot.v1.json",
        validateOrbitalSnapshot,
        "orbital"
      );
      state.orbitalSnapshotStatus = "available";
    } catch (error) {
      state.orbitalSnapshot = null;
      state.orbitalSnapshotStatus = "unavailable";
      console.warn("[LHO] Orbital fixture unavailable; no values will be displayed.", error.message);
    }
  }

  async function loadTerrainSnapshot() {
    try {
      state.terrainSnapshot = await loadLivingFixture(
        "./assets/terrain.snapshot.v1.json",
        validateTerrainSnapshot,
        "terrain"
      );
      state.terrainSnapshotStatus = "available";
    } catch (error) {
      state.terrainSnapshot = null;
      state.terrainSnapshotStatus = "unavailable";
      console.warn("[LHO] Terrain fixture unavailable; no values will be displayed.", error.message);
    }
  }

  function configureTestOverrides() {
    const parameters = new URLSearchParams(window.location.search);
    const requestedHero = parameters.get("hero");
    const requestedSystemProfile = parameters.get("systemProfile");
    const requestedAppProfile = parameters.get("appProfile");
    const requestedSupportEvent = parameters.get("supportEvent");
    const requestedHoloContext = parameters.get("holoContext");
    const requestedSeed = parameters.get("sceneSeed");
    const requestedSceneMode = parameters.get("sceneMode");
    state.heroOverride = HERO_IDS.includes(requestedHero) ? requestedHero : null;
    state.systemProfileOverride = SYSTEM_PROFILE_ORDER.includes(requestedSystemProfile) ? requestedSystemProfile : null;
    state.appProfileOverride = APP_PROFILE_ORDER.includes(requestedAppProfile) ? requestedAppProfile : null;
    state.supportEventOverride = ["neural", "holo"].includes(requestedSupportEvent) ? requestedSupportEvent : null;
    state.holoContextOverride = HOLO_CONTEXTS.includes(requestedHoloContext) ? requestedHoloContext : null;
    state.supportOverridePending = Boolean(state.supportEventOverride);
    state.carouselDiagnosticsEnabled = parameters.get("carouselDiagnostics") === "1";
    state.sceneSeed = hashSeed(requestedSeed || `${Date.now()}-${window.location.pathname}`);
    state.sceneRandomState = state.sceneSeed;
    if (["normal", "validation"].includes(requestedSceneMode)) {
      state.heroCadence = requestedSceneMode;
    }
  }

  function tokyoLocalHour(now) {
    const hour = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tokyo",
      hour: "2-digit",
      hour12: false,
      hourCycle: "h23"
    }).formatToParts(now).find((part) => part.type === "hour");
    const value = Number(hour && hour.value);
    if (!Number.isInteger(value) || value < 0 || value > 23) {
      throw new Error("Tokyo local hour is unavailable");
    }
    return value;
  }

  function resolveSystemProfile(now) {
    if (!state.systemSnapshot || validateSystemSnapshot(state.systemSnapshot).length > 0) {
      return null;
    }
    const profileKey = state.systemProfileOverride ||
      SYSTEM_PROFILE_ORDER[tokyoLocalHour(now) % SYSTEM_PROFILE_ORDER.length];
    return state.systemSnapshot.profiles.find((profile) => profile.profileKey === profileKey) || null;
  }

  function setSystemArcValue(element, value) {
    element.setAttribute("stroke-dasharray", `${value} 100`);
  }

  function renderSystem(now) {
    const profile = resolveSystemProfile(now);
    const unavailable = !profile;
    elements.systemReadout.classList.toggle("is-unavailable", unavailable);
    elements.systemUnavailable.hidden = !unavailable;
    state.activeSystemProfileKey = profile ? profile.profileKey : null;
    if (unavailable) {
      elements.systemCpu.textContent = "—";
      elements.systemMemory.textContent = "—";
      elements.systemBattery.textContent = "—";
      [elements.systemArcCpu, elements.systemArcMemory, elements.systemArcBattery].forEach((arc) => {
        arc.setAttribute("stroke-dasharray", "0 100");
      });
      return;
    }
    elements.systemCpu.textContent = `${profile.metrics.cpuPct}%`;
    elements.systemMemory.textContent = `${profile.metrics.memoryPct}%`;
    elements.systemBattery.textContent = `${profile.metrics.batteryPct}%`;
    elements.systemProfileLabel.textContent = `FIXTURE PROFILE // ${profile.profileKey.toUpperCase()}`;
    elements.systemPanel.setAttribute(
      "aria-label",
      `System Pulse simulated, CPU ${profile.metrics.cpuPct} percent, memory ${profile.metrics.memoryPct} percent, battery ${profile.metrics.batteryPct} percent`
    );
    setSystemArcValue(elements.systemArcCpu, profile.metrics.cpuPct);
    setSystemArcValue(elements.systemArcMemory, profile.metrics.memoryPct);
    setSystemArcValue(elements.systemArcBattery, profile.metrics.batteryPct);
  }

  function resolveAppProfile(now) {
    if (!state.appSnapshot || validateAppSnapshot(state.appSnapshot).length > 0) {
      return null;
    }
    const profileKey = state.appProfileOverride ||
      APP_PROFILE_ORDER[tokyoLocalHour(now) % APP_PROFILE_ORDER.length];
    return state.appSnapshot.profiles.find((profile) => profile.profileKey === profileKey) || null;
  }

  function appGlyph(label) {
    return label.split(/\s+/).map((part) => part.charAt(0)).join("").slice(0, 2);
  }

  function createSvgElement(name, attributes = {}) {
    const element = document.createElementNS(SVG_NS, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
    return element;
  }

  function renderApp(now) {
    const profile = resolveAppProfile(now);
    const unavailable = !profile;
    elements.appReadout.classList.toggle("is-unavailable", unavailable);
    elements.appUnavailable.hidden = !unavailable;
    elements.appEdges.replaceChildren();
    elements.appNodes.replaceChildren();
    state.activeAppProfileKey = profile ? profile.profileKey : null;
    if (unavailable) {
      elements.appActiveLabel.textContent = "—";
      return;
    }

    const nodes = new Map(profile.nodes.map((node) => [node.id, node]));
    profile.edges.forEach((edge) => {
      const source = nodes.get(edge.source);
      const target = nodes.get(edge.target);
      elements.appEdges.append(createSvgElement("line", {
        class: "app-field__edge",
        x1: source.x * 5.2,
        y1: source.y * 5.2,
        x2: target.x * 5.2,
        y2: target.y * 5.2
      }));
    });

    profile.nodes.forEach((node) => {
      const x = node.x * 5.2;
      const y = node.y * 5.2;
      const active = node.id === profile.activeNodeId;
      const group = createSvgElement("g", {
        class: `app-field__node${active ? " is-active" : ""}`,
        transform: `translate(${x} ${y})`,
        "data-node-id": node.id
      });
      group.append(createSvgElement("circle", { class: "app-field__node-halo", r: active ? 25 : 18 }));
      group.append(createSvgElement("circle", { class: "app-field__node-core", r: active ? 14 : 10 }));
      const glyph = createSvgElement("text", { class: "app-field__node-glyph", x: 0, y: 0 });
      glyph.textContent = appGlyph(node.label);
      group.append(glyph);
      const label = createSvgElement("text", { class: "app-field__node-label", x: 0, y: active ? 38 : 29 });
      label.textContent = node.label;
      group.append(label);
      elements.appNodes.append(group);
    });

    const activeNode = nodes.get(profile.activeNodeId);
    elements.appActiveLabel.textContent = activeNode.label;
    elements.appProfileLabel.textContent = `FIXTURE PROFILE // ${profile.profileKey.toUpperCase()}`;
    elements.appPanel.setAttribute(
      "aria-label",
      `App Constellation simulated, focus app ${activeNode.label}, ${profile.nodes.length} nodes`
    );
  }

  function hourlyFixtureProfile(snapshot, order, validator, now) {
    if (!snapshot || validator(snapshot).length > 0) {
      return null;
    }
    const key = order[tokyoLocalHour(now) % order.length];
    return snapshot.profiles.find((profile) => profile.profileKey === key) || null;
  }

  function renderOrbital(now) {
    const profile = hourlyFixtureProfile(
      state.orbitalSnapshot,
      ORBITAL_PROFILE_ORDER,
      validateOrbitalSnapshot,
      now
    );
    elements.orbitalRoutes.replaceChildren();
    elements.orbitalCraft.replaceChildren();
    elements.orbitalUnavailable.hidden = Boolean(profile);
    state.activeOrbitalProfileKey = profile ? profile.profileKey : null;
    if (!profile) {
      elements.orbitalRouteLabel.textContent = "ROUTE —";
      elements.orbitalCraftLabel.textContent = "CRAFT —";
      elements.orbitalPanel.setAttribute("aria-label", "Orbital Traffic unavailable, simulated fixture");
      return;
    }
    const routePaths = [
      "M62 236C128 83 392 77 462 214",
      "M70 169C171 309 368 315 456 161",
      "M111 299C181 174 337 132 429 94",
      "M113 91C210 142 342 253 420 316",
      "M52 210C165 212 353 207 469 210",
      "M169 52C231 126 315 295 357 365"
    ];
    routePaths.slice(0, profile.routeCount).forEach((pathData, index) => {
      elements.orbitalRoutes.append(createSvgElement("path", {
        d: pathData,
        class: index === 0 ? "is-active-route" : ""
      }));
    });
    const craftPoints = [[94, 194], [148, 119], [207, 281], [274, 91], [329, 278], [387, 143], [431, 232], [347, 337]];
    craftPoints.slice(0, profile.craftCount).forEach(([cx, cy], index) => {
      elements.orbitalCraft.append(createSvgElement("circle", {
        cx,
        cy,
        r: index === 0 ? 4.5 : 3
      }));
    });
    elements.orbitalRouteLabel.textContent = `ACTIVE ${profile.activeRoute}`;
    elements.orbitalCraftLabel.textContent = `${profile.craftCount} CRAFT · ${profile.status}`;
    elements.orbitalProfileLabel.textContent = `PROFILE // ${profile.profileKey.toUpperCase()} · ASSET PENDING`;
    elements.orbitalPanel.setAttribute(
      "aria-label",
      `Orbital Traffic simulated, ${profile.activeRoute}, ${profile.craftCount} craft`
    );
  }

  function renderTerrain(now) {
    const profile = hourlyFixtureProfile(
      state.terrainSnapshot,
      TERRAIN_PROFILE_ORDER,
      validateTerrainSnapshot,
      now
    );
    elements.terrainContours.replaceChildren();
    elements.terrainBeacons.replaceChildren();
    elements.terrainUnavailable.hidden = Boolean(profile);
    state.activeTerrainProfileKey = profile ? profile.profileKey : null;
    if (!profile) {
      elements.terrainZoneLabel.textContent = "ZONE —";
      elements.terrainBeaconLabel.textContent = "BEACONS —";
      elements.terrainPanel.setAttribute("aria-label", "Holo Terrain unavailable, simulated fixture");
      return;
    }
    [
      "M115 262C180 229 352 225 415 254",
      "M142 237C204 206 329 199 389 229",
      "M177 211C228 184 307 181 359 208",
      "M213 185C250 166 292 164 327 183"
    ].forEach((pathData) => {
      elements.terrainContours.append(createSvgElement("path", { d: pathData }));
    });
    const beacons = [[142, 247], [204, 205], [258, 179], [316, 202], [376, 238], [276, 257], [331, 267], [221, 273]];
    beacons.slice(0, profile.beaconCount).forEach(([cx, cy]) => {
      elements.terrainBeacons.append(createSvgElement("circle", { cx, cy, r: 3.2 }));
    });
    elements.terrainZoneLabel.textContent = `ZONE ${profile.terrainZone}`;
    elements.terrainBeaconLabel.textContent = `${profile.beaconCount} BEACONS · ${profile.scanState}`;
    elements.terrainProfileLabel.textContent = `PROFILE // ${profile.profileKey.toUpperCase()} · ${profile.energyRoute} · ASSET PENDING`;
    elements.terrainPanel.setAttribute(
      "aria-label",
      `Holo Terrain simulated, ${profile.terrainZone}, ${profile.beaconCount} beacons`
    );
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

  function calculateHeroSlot(nowMs) {
    if (state.heroOverride) {
      return {
        absoluteSlot: -1,
        heroId: state.heroOverride,
        nextAt: null,
        overridden: true
      };
    }
    if (state.heroCadence !== "validation") {
      return {
        absoluteSlot: state.focusSequenceIndex,
        heroId: HERO_IDS.includes(state.activeHeroId) ? state.activeHeroId : "weather",
        nextAt: null,
        overridden: false
      };
    }
    const epochMs = tokyoDayStartMs(new Date(nowMs));
    const cadence = HERO_CADENCES.validation;
    const absoluteSlot = Math.floor(Math.max(0, nowMs - epochMs) / cadence.slotDurationMs);
    return {
      absoluteSlot,
      heroId: cadence.sequence[absoluteSlot % cadence.sequence.length],
      nextAt: epochMs + ((absoluteSlot + 1) * cadence.slotDurationMs),
      overridden: false
    };
  }

  function positiveModulo(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
  }

  function calculateAstroViewModel(now) {
    const phaseKeys = [
      "new",
      "waxing-crescent",
      "first-quarter",
      "waxing-gibbous",
      "full",
      "waning-gibbous",
      "last-quarter",
      "waning-crescent"
    ];
    const phaseLabels = [
      "NEW MOON",
      "WAXING CRESCENT",
      "FIRST QUARTER",
      "WAXING GIBBOUS",
      "FULL MOON",
      "WANING GIBBOUS",
      "LAST QUARTER",
      "WANING CRESCENT"
    ];
    const ageDays = positiveModulo((now.getTime() - KNOWN_NEW_MOON_MS) / 86400000, SYNODIC_MONTH_DAYS);
    const phaseFraction = ageDays / SYNODIC_MONTH_DAYS;
    const phaseIndex = Math.round(phaseFraction * 8) % 8;
    const illuminationPct = Math.round(((1 - Math.cos(phaseFraction * Math.PI * 2)) / 2) * 100);
    const localTimeLabel = `${new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tokyo",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(now)} JST`;
    const localDateLabel = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tokyo",
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "2-digit"
    }).format(now).toUpperCase();
    return {
      generatedAt: now.toISOString(),
      timeZone: "Asia/Tokyo",
      localTimeLabel,
      localDateLabel,
      moonPhaseKey: phaseKeys[phaseIndex],
      moonPhaseLabel: phaseLabels[phaseIndex],
      illuminationPct,
      source: "local-calculation"
    };
  }

  function moonPhasePresentation(phaseKey) {
    const profiles = {
      new: { d: "M260 192A68 68 0 1 0 260 328A68 68 0 1 0 260 192Z", shadow: .96, color: "99 145 158" },
      "waxing-crescent": { d: "M260 192A68 68 0 0 0 260 328C310 302 310 218 260 192Z", shadow: .94, color: "151 204 216" },
      "first-quarter": { d: "M260 192A68 68 0 0 0 260 328Z", shadow: .92, color: "165 216 227" },
      "waxing-gibbous": { d: "M260 192A68 68 0 0 0 260 328C220 302 220 218 260 192Z", shadow: .86, color: "178 225 234" },
      full: { d: "M260 192Z", shadow: 0, color: "188 230 239" },
      "waning-gibbous": { d: "M260 192A68 68 0 0 1 260 328C300 302 300 218 260 192Z", shadow: .86, color: "178 225 234" },
      "last-quarter": { d: "M260 192A68 68 0 0 1 260 328Z", shadow: .92, color: "165 216 227" },
      "waning-crescent": { d: "M260 192A68 68 0 0 1 260 328C210 302 210 218 260 192Z", shadow: .94, color: "151 204 216" }
    };
    return profiles[phaseKey] || profiles.new;
  }

  function renderAstro(now) {
    try {
      const model = calculateAstroViewModel(now);
      const moonPresentation = moonPhasePresentation(model.moonPhaseKey);
      elements.astroTime.textContent = model.localTimeLabel;
      elements.astroTime.dateTime = model.generatedAt;
      elements.astroDate.textContent = model.localDateLabel;
      elements.astroPhase.textContent = model.moonPhaseLabel;
      elements.astroIllumination.textContent = `ILLUMINATION ${model.illuminationPct}%`;
      elements.astroPanel.style.setProperty("--moon-disc-color", moonPresentation.color);
      elements.astroPanel.style.setProperty("--moon-shadow", String(moonPresentation.shadow));
      elements.astroMeridian.setAttribute("d", moonPresentation.d);
      elements.astroPanel.dataset.phase = model.moonPhaseKey;
      elements.astroPanel.setAttribute(
        "aria-label",
        `Astro Clock, ${model.localTimeLabel}, ${model.moonPhaseLabel}, illumination ${model.illuminationPct} percent`
      );
      const activePhaseIndex = [
        "new",
        "waxing-crescent",
        "first-quarter",
        "waxing-gibbous",
        "full",
        "waning-gibbous",
        "last-quarter",
        "waning-crescent"
      ].indexOf(model.moonPhaseKey);
      elements.astroPhaseMarkers.forEach((marker, index) => {
        marker.classList.toggle("is-active", index === activePhaseIndex);
      });
    } catch (error) {
      elements.astroTime.textContent = "ASTRO OBSERVATION UNAVAILABLE";
      elements.astroTime.removeAttribute("datetime");
      elements.astroDate.textContent = "";
      elements.astroPhase.textContent = "";
      elements.astroIllumination.textContent = "";
      elements.astroPanel.style.removeProperty("--moon-disc-color");
      elements.astroPanel.style.removeProperty("--moon-shadow");
      elements.astroPhaseMarkers.forEach((marker) => marker.classList.remove("is-active"));
      console.warn("[LHO] Astro local calculation unavailable.", error.message);
    }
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

  function clearAstroTimer() {
    clearTimeout(state.astroTimerId);
    state.astroTimerId = null;
  }

  function scheduleAstroClock() {
    clearAstroTimer();
    if (document.hidden || state.hostPaused) {
      return;
    }
    renderAstro(new Date());
    const delay = 60000 - (Date.now() % 60000) + 20;
    state.astroTimerId = window.setTimeout(scheduleAstroClock, delay);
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
    let loadedText = "WEATHER SNAPSHOT FALLBACK";
    let originText = "BUNDLED FIXTURE";
    if (state.snapshotSource === "live") {
      loadedText = "LIVE WEATHER LOADED";
      originText = "OPEN-METEO LIVE";
    } else if (state.snapshotSource === "cache") {
      loadedText = "CACHED SNAPSHOT LOADED";
      originText = "LOCAL CACHE";
    }
    const updatedText = formatLastUpdated(state.snapshot.freshness.lastSuccessfulUpdate);

    elements.systemState.textContent = loadedText;
    elements.snapshotState.textContent = loadedText;
    elements.snapshotUpdated.textContent = updatedText;
    elements.snapshotOrigin.textContent = originText;
    elements.snapshotInlineState.textContent = loadedText;
    elements.snapshotInlineUpdated.textContent = updatedText;
  }

  function clearWeatherRefreshTimer() {
    clearTimeout(state.weatherRefreshTimerId);
    state.weatherRefreshTimerId = null;
  }

  function abortWeatherRequest() {
    if (state.weatherRequestController) {
      state.weatherRequestController.abort();
      state.weatherRequestController = null;
    }
  }

  function scheduleWeatherRefresh() {
    clearWeatherRefreshTimer();
    if (document.hidden || state.hostPaused || !state.snapshot || state.weatherRefreshInFlight) {
      return;
    }
    const nowMs = Date.now();
    let dueAt = Math.max(nowMs, state.nextWeatherAttemptAt);
    if (state.snapshot.snapshotOrigin === "provider") {
      dueAt = Math.max(dueAt, Date.parse(state.snapshot.freshness.lastSuccessfulUpdate) + WEATHER_REFRESH_MS);
    }
    state.weatherRefreshTimerId = window.setTimeout(() => {
      attemptWeatherRefresh("scheduled");
    }, Math.min(2147483647, Math.max(50, dueAt - nowMs)));
  }

  async function attemptWeatherRefresh(reason) {
    clearWeatherRefreshTimer();
    if (document.hidden || state.hostPaused || state.weatherRefreshInFlight || !state.snapshot) {
      return;
    }
    const nowMs = Date.now();
    if (state.snapshot.snapshotOrigin === "provider" && cacheAgeMs(state.snapshot, nowMs) < WEATHER_REFRESH_MS) {
      scheduleWeatherRefresh();
      return;
    }
    if (state.nextWeatherAttemptAt > nowMs) {
      scheduleWeatherRefresh();
      return;
    }

    state.weatherRefreshInFlight = true;
    const controller = new AbortController();
    state.weatherRequestController = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), WEATHER_REQUEST_TIMEOUT_MS);
    try {
      const snapshot = await openMeteoProvider.getSnapshot(controller.signal);
      if (document.hidden || state.hostPaused) {
        return;
      }
      writeValidCache(snapshot);
      state.snapshot = snapshot;
      state.snapshotSource = "live";
      state.nextWeatherAttemptAt = 0;
      renderSnapshotState();
      directReconcile(`weather-${reason}`);
      console.info(`[LHO] Live weather refreshed by ${openMeteoProvider.id}.`);
    } catch (error) {
      if (error.name !== "AbortError" || (!document.hidden && !state.hostPaused)) {
        const cached = readValidCache();
        if (cached) {
          useCachedSnapshot(cached, Date.now());
        } else if (state.snapshot.snapshotOrigin !== "sample") {
          await loadBundledSnapshot();
        }
        state.nextWeatherAttemptAt = Date.now() + WEATHER_REFRESH_MS;
        renderSnapshotState();
        directReconcile(`weather-fallback-${reason}`);
        console.warn("[LHO] Live weather refresh failed; retained safe fallback.", error.message);
      }
    } finally {
      clearTimeout(timeoutId);
      state.weatherRefreshInFlight = false;
      if (state.weatherRequestController === controller) {
        state.weatherRequestController = null;
      }
      scheduleWeatherRefresh();
    }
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
    elements.weatherPanel.setAttribute(
      "aria-label",
      `Weather Globe, ${city.displayName}, ${city.weather.temperatureC} degrees Celsius, ${city.weather.conditionLabel}`
    );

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
    clearTimeout(state.neuralTimerId);
    clearTimeout(state.messageTimerId);
    clearTimeout(state.validationSupportTimerId);
    clearTimeout(state.microTimerId);
    state.signalTimerId = null;
    state.neuralTimerId = null;
    state.messageTimerId = null;
    state.validationSupportTimerId = null;
    state.microTimerId = null;
  }

  function hideHoloMessage() {
    elements.holoMessage.textContent = "";
    elements.holoMessage.setAttribute("aria-hidden", "true");
  }

  function settleEvent() {
    clearTransitionTimers();
    state.eventActive = false;
    state.eventKind = null;
    elements.observatory.classList.remove("is-transitioning", "is-materializing", "is-neural-active", "is-signal-accent", "is-message-materializing", "is-message-present", "is-message-dissolving");
    elements.observatory.classList.remove("is-micro-flow");
    heroRegistry.forEach((entry) => {
      entry.panel.classList.remove(
        "is-hero-entering",
        "is-hero-exiting",
        "is-focus-entering",
        "is-focus-leaving",
        `is-micro-${entry.id}`
      );
      setPanelSemanticState(entry, entry.id === state.activeHeroId);
    });
    hideHoloMessage();
  }

  function nextCadenceAt(intervalMs, nowMs) {
    const epochMs = tokyoDayStartMs(new Date(nowMs));
    return epochMs + ((Math.floor(Math.max(0, nowMs - epochMs) / intervalMs) + 1) * intervalMs);
  }

  function sceneEventCanStart(kind) {
    if (document.hidden || state.hostPaused || !state.snapshot) {
      return false;
    }
    if (!state.eventActive) {
      return true;
    }
    const currentPriority = SCENE_EVENT_PRIORITY[state.eventKind] || 0;
    if (SCENE_EVENT_PRIORITY[kind] <= currentPriority) {
      return false;
    }
    settleEvent();
    return true;
  }

  function finishSceneEvent() {
    settleEvent();
    scheduleAmbientEvents();
  }

  function runSignalAccent() {
    if (!sceneEventCanStart("signal") || state.effectiveReduced) {
      scheduleAmbientEvents();
      return;
    }
    clearAmbientTimers();
    state.eventActive = true;
    state.eventKind = "signal";
    elements.observatory.classList.add("is-signal-accent");
    state.transitionTimerIds.push(window.setTimeout(finishSceneEvent, SIGNAL_DURATION_MS));
  }

  function activeNeuralRoute() {
    return NEURAL_ROUTES[state.activeHeroId] || "observation";
  }

  function renderNeuralRoute() {
    const route = activeNeuralRoute();
    elements.neuralRoutes.forEach((entry) => {
      entry.classList.toggle("is-active", entry.dataset.neuralRoute === route);
    });
    elements.neuralRouteLabel.textContent = `${route.toUpperCase()} ROUTE // SYNTHETIC`;
    return route;
  }

  function runNeuralStream() {
    if (!sceneEventCanStart("neural") || state.effectiveReduced) {
      scheduleAmbientEvents();
      return;
    }
    clearAmbientTimers();
    renderNeuralRoute();
    state.eventActive = true;
    state.eventKind = "neural";
    elements.observatory.classList.add("is-neural-active");
    state.transitionTimerIds.push(window.setTimeout(finishSceneEvent, NEURAL_DURATION_MS));
  }

  function weatherHoloCandidates() {
    const city = findCity(state.activeCityId);
    if (!city) {
      return ["WEATHER FIELD // SNAPSHOT UNAVAILABLE"];
    }
    return [
      `${city.displayName.toUpperCase()} FIELD // ${city.weather.conditionLabel}`,
      `${CITY_CODES[city.id]} WEATHER // OBSERVATION ALIGNED`,
      `${CITY_CODES[city.id]} SNAPSHOT // SEMANTIC FIELD READY`,
      `${city.displayName.toUpperCase()} VECTOR // WEATHER STATE RESOLVED`,
      `WEATHER OBSERVATION // ${CITY_CODES[city.id]} FIELD ACTIVE`
    ];
  }

  function sourceHoloCandidates() {
    if (state.snapshot.availability === "stale" || state.snapshotSource === "cache") {
      return [
        "CACHED WEATHER SOURCE // FIELD RETAINED",
        "WEATHER CACHE // OBSERVATION CONTINUES",
        "RETAINED SNAPSHOT // SOURCE VALIDATED",
        "CACHED FIELD // LAST VALID STATE",
        "WEATHER SOURCE // CACHE ACTIVE"
      ];
    }
    if (state.snapshotSource === "in-memory-fallback" || state.snapshotSource === "fixture") {
      return [
        "BUNDLED WEATHER SOURCE // LOCAL FALLBACK",
        "LOCAL WEATHER FIXTURE // FIELD RETAINED",
        "WEATHER FALLBACK // SNAPSHOT READY",
        "BUNDLED SNAPSHOT // SOURCE VALIDATED",
        "LOCAL WEATHER FIELD // FALLBACK ACTIVE"
      ];
    }
    return [
      "LIVE WEATHER SOURCE // FIELD UPDATED",
      "WEATHER PROVIDER // SNAPSHOT VALIDATED",
      "LIVE SNAPSHOT // OBSERVATION READY",
      "WEATHER SOURCE // PROVIDER ACTIVE",
      "REMOTE WEATHER FIELD // STATE ALIGNED"
    ];
  }

  function holoCandidates(context) {
    if (context === "source") {
      return sourceHoloCandidates();
    }
    if (context === "astro") {
      const model = calculateAstroViewModel(new Date());
      return [
        `${model.moonPhaseLabel} // ILLUMINATION ${model.illuminationPct}%`,
        "TOKYO LUNAR FIELD // LOCAL CALCULATION",
        `LUNAR PHASE // ${model.moonPhaseLabel}`,
        "ASTRO CLOCK // TOKYO OBSERVATION",
        `MOON LIGHT // APPROX ${model.illuminationPct}%`
      ];
    }
    if (context === "system") {
      const profile = (state.activeSystemProfileKey || "unavailable").toUpperCase();
      return [
        `SYSTEM PROFILE ${profile} // SIMULATED`,
        "SYSTEM SNAPSHOT // SIMULATED FIELD",
        `SYSTEM CORE // ${profile} FIXTURE`,
        "CPU MEMORY BATTERY // SIMULATED",
        "SYSTEM OBSERVATION // FIXTURE ACTIVE"
      ];
    }
    if (context === "app") {
      const focus = elements.appActiveLabel.textContent || "UNAVAILABLE";
      if (!state.activeAppProfileKey || focus === "—") {
        return [
          "APP FIELD UNAVAILABLE // FIXTURE",
          "APP FIXTURE // FIELD UNAVAILABLE",
          "WORKFLOW FIELD // NO VALID FIXTURE",
          "APP OBSERVATION // FIXTURE UNAVAILABLE",
          "SIMULATED APP FIELD // SOURCE UNAVAILABLE"
        ];
      }
      return [
        `FOCUS APP ${focus} // SIMULATED`,
        `WORKFLOW ${String(state.activeAppProfileKey || "unavailable").toUpperCase()} // SIMULATED`,
        `APP FIELD ${focus} // FIXTURE FOCUS`,
        "WORKFLOW LINKS // SIMULATED FIELD",
        "APPLICATION OBSERVATION // FIXTURE ACTIVE"
      ];
    }
    if (context === "orbital") {
      const profile = (state.activeOrbitalProfileKey || "unavailable").toUpperCase();
      return [
        `ORBITAL PROFILE ${profile} // SIMULATED`,
        "CRAFT ROUTES // SIMULATED FIELD",
        "ORBITAL TRAFFIC // FIXTURE ACTIVE",
        "ROUTE BEACON // SYNTHETIC",
        "ORBITAL INSTRUMENT // ASSET PENDING"
      ];
    }
    if (context === "terrain") {
      const profile = (state.activeTerrainProfileKey || "unavailable").toUpperCase();
      return [
        `TERRAIN PROFILE ${profile} // SIMULATED`,
        "HOLO TERRAIN // SIMULATED FIELD",
        "CONTOUR ROUTE // SYNTHETIC",
        "TERRAIN BEACONS // FIXTURE ACTIVE",
        "TERRAIN DIORAMA // ASSET PENDING"
      ];
    }
    return [...weatherHoloCandidates(), ...sourceHoloCandidates()];
  }

  function selectHoloMessage(context) {
    const candidates = holoCandidates(context).map((message) => message.slice(0, 52));
    while (state.recentHoloMessages.length > 0 &&
      candidates.every((message) => state.recentHoloMessages.includes(message))) {
      state.recentHoloMessages.shift();
    }
    const seed = Math.abs((state.heroSlot || 0) + (state.slot || 0));
    const start = seed % candidates.length;
    let selected = candidates[start];
    for (let offset = 0; offset < candidates.length; offset += 1) {
      const candidate = candidates[(start + offset) % candidates.length];
      if (!state.recentHoloMessages.includes(candidate)) {
        selected = candidate;
        break;
      }
    }
    state.recentHoloMessages.push(selected);
    state.recentHoloMessages = state.recentHoloMessages.slice(-4);
    return selected;
  }

  function runHoloMessage(forcedContext = null) {
    if (!sceneEventCanStart("message")) {
      scheduleAmbientEvents();
      return;
    }
    clearAmbientTimers();
    state.eventActive = true;
    state.eventKind = "message";
    const context = forcedContext || state.holoContextOverride || state.activeHeroId;
    elements.holoMessage.textContent = selectHoloMessage(context);
    elements.holoMessage.setAttribute("aria-hidden", "false");
    const validationTiming = state.heroCadence === "validation";
    const materializeMs = validationTiming ?
      VALIDATION_MESSAGE_MATERIALIZE_MS : MESSAGE_MATERIALIZE_MS;
    const dwellMs = validationTiming ? VALIDATION_MESSAGE_DWELL_MS : MESSAGE_DWELL_MS;
    const dissolveMs = validationTiming ?
      VALIDATION_MESSAGE_DISSOLVE_MS : MESSAGE_DISSOLVE_MS;

    if (state.effectiveReduced) {
      elements.observatory.classList.add("is-message-present");
      state.transitionTimerIds.push(window.setTimeout(finishSceneEvent, dwellMs));
      return;
    }

    elements.observatory.classList.add("is-message-materializing");
    state.transitionTimerIds.push(window.setTimeout(() => {
      elements.observatory.classList.remove("is-message-materializing");
      elements.observatory.classList.add("is-message-present");
    }, materializeMs));
    state.transitionTimerIds.push(window.setTimeout(() => {
      elements.observatory.classList.remove("is-message-present");
      elements.observatory.classList.add("is-message-dissolving");
    }, materializeMs + dwellMs));
    state.transitionTimerIds.push(window.setTimeout(finishSceneEvent, materializeMs + dwellMs + dissolveMs));
  }

  function chooseMicroMotion(nowMs) {
    const chooseFlow = sceneRandom() < .25;
    let moduleId = chooseFlow ? "flow" : null;
    if (!moduleId) {
      const eligible = HERO_IDS.filter((id) =>
        id !== state.lastMicroModule && (state.moduleCooldownUntil[id] || 0) <= nowMs
      );
      const pool = eligible.length > 0 ? eligible : HERO_IDS.filter((id) => id !== state.lastMicroModule);
      const weighted = [];
      pool.forEach((id) => {
        const weight = id === state.activeHeroId ? 3 : 2;
        for (let index = 0; index < weight; index += 1) {
          weighted.push(id);
        }
      });
      moduleId = weighted[Math.floor(sceneRandom() * weighted.length)] || "weather";
    }
    const options = MICRO_EVENTS[moduleId].filter((eventName) =>
      !state.recentMicroEvents.includes(`${moduleId}:${eventName}`)
    );
    const eventPool = options.length > 0 ? options : MICRO_EVENTS[moduleId];
    const eventName = eventPool[Math.floor(sceneRandom() * eventPool.length)];
    return { moduleId, eventName };
  }

  function runModuleMicroMotion() {
    if (!sceneEventCanStart("micro") || state.effectiveReduced) {
      scheduleAmbientEvents();
      return;
    }
    clearAmbientTimers();
    const selection = chooseMicroMotion(Date.now());
    const key = `${selection.moduleId}:${selection.eventName}`;
    state.eventActive = true;
    state.eventKind = "micro";
    state.lastMicroModule = selection.moduleId;
    state.recentMicroEvents.push(key);
    state.recentMicroEvents = state.recentMicroEvents.slice(-3);
    if (selection.moduleId === "flow") {
      if (selection.eventName === "neural") {
        state.eventActive = false;
        state.eventKind = null;
        runNeuralStream();
        return;
      }
      if (selection.eventName === "signal") {
        state.eventActive = false;
        state.eventKind = null;
        runSignalAccent();
        return;
      }
      if (selection.eventName === "holo") {
        state.eventActive = false;
        state.eventKind = null;
        runHoloMessage();
        return;
      }
      elements.observatory.classList.add("is-micro-flow");
    } else {
      const entry = heroEntry(selection.moduleId);
      entry.panel.classList.add(`is-micro-${selection.moduleId}`);
      state.moduleCooldownUntil[selection.moduleId] = Date.now() + randomBetween(20000, 45000);
    }
    state.transitionTimerIds.push(window.setTimeout(finishSceneEvent, randomBetween(1600, 3000)));
  }

  function scheduleAmbientEvents() {
    clearAmbientTimers();
    if (document.hidden || state.hostPaused || !state.snapshot || state.eventActive || state.effectiveReduced) {
      return;
    }
    if (state.supportOverridePending) {
      state.supportOverridePending = false;
      state.microTimerId = window.setTimeout(() => {
        if (state.supportEventOverride === "neural") {
          runNeuralStream();
        } else {
          runHoloMessage(state.holoContextOverride);
        }
      }, 50);
      return;
    }
    const cadence = HERO_CADENCES[state.heroCadence] || HERO_CADENCES.normal;
    const delay = state.heroCadence === "validation" ?
      cadence.motionDurationMs : randomBetween(cadence.minMotionMs, cadence.maxMotionMs);
    state.microTimerId = window.setTimeout(runModuleMicroMotion, delay);
  }

  function initializeHeroRegistry() {
    const lifecycle = {
      weather: {
        render() {},
        start() {},
        stop() {}
      },
      astro: {
        render(now) { renderAstro(now); },
        start() { scheduleAstroClock(); },
        stop() { clearAstroTimer(); }
      },
      system: {
        render(now) { renderSystem(now); },
        start() {},
        stop() {}
      },
      app: {
        render(now) { renderApp(now); },
        start() {},
        stop() {}
      },
      orbital: {
        render(now) { renderOrbital(now); },
        start() {},
        stop() {}
      },
      terrain: {
        render(now) { renderTerrain(now); },
        start() {},
        stop() {}
      }
    };
    heroRegistry = new Map(HERO_IDS.map((id) => {
      const panel = elements.heroPanels.find((candidate) => candidate.dataset.heroId === id);
      if (!panel) {
        throw new Error(`Hero panel is missing: ${id}`);
      }
      return [id, {
        id,
        panel,
        fieldLabel: HERO_MANIFEST[id].fieldLabel,
        render: lifecycle[id].render,
        start: lifecycle[id].start,
        stop: lifecycle[id].stop
      }];
    }));
    heroRegistry.forEach((entry) => {
      setPanelSemanticState(entry, entry.id === state.activeHeroId);
    });
  }

  function heroEntry(heroId) {
    return heroRegistry.get(heroId) || heroRegistry.get("weather");
  }

  function setPanelSemanticState(entry, active) {
    entry.panel.classList.toggle("is-active", active);
    entry.panel.classList.toggle("is-focused", active);
    entry.panel.setAttribute("aria-hidden", "false");
    entry.panel.inert = false;
  }

  function deactivateHero(entry) {
    entry.stop();
    entry.panel.classList.remove("is-hero-entering", "is-hero-exiting", "is-focus-entering", "is-focus-leaving");
    setPanelSemanticState(entry, false);
  }

  function stopAllHeroTimers() {
    heroRegistry.forEach((entry) => entry.stop());
  }

  function applyHeroContext(heroId) {
    const selected = heroEntry(heroId);
    const selectedId = selected.id;
    state.activeHeroId = selectedId;
    elements.observatory.classList.toggle("is-astro-active", selectedId === "astro");
    elements.observatory.classList.toggle("is-system-active", selectedId === "system");
    elements.observatory.classList.toggle("is-non-weather-active", selectedId !== "weather");
    elements.observatory.dataset.activeHero = selectedId;
    elements.fieldLabel.textContent = selected.fieldLabel;
    renderNeuralRoute();
    return selectedId;
  }

  function applyHeroState(heroId, resolveFixtures = true) {
    const selected = heroEntry(heroId);
    heroRegistry.forEach((entry) => {
      entry.panel.classList.remove("is-focus-entering", "is-focus-leaving");
      if (resolveFixtures) {
        entry.render(new Date());
      }
      setPanelSemanticState(entry, entry.id === selected.id);
    });
    applyHeroContext(selected.id);
    scheduleAstroClock();
  }

  function clearHeroTimer() {
    clearTimeout(state.heroTimerId);
    state.heroTimerId = null;
  }

  function scheduleHero(nextAt) {
    clearHeroTimer();
    if (state.heroOverride || document.hidden || state.hostPaused || !state.snapshot) {
      return;
    }
    let delay;
    if (state.heroCadence === "validation") {
      delay = Math.max(50, (nextAt || calculateHeroSlot(Date.now()).nextAt) - Date.now());
    } else {
      delay = randomBetween(HERO_CADENCES.normal.minFocusMs, HERO_CADENCES.normal.maxFocusMs);
    }
    state.heroTimerId = window.setTimeout(() => {
      let targetSlot;
      if (state.heroCadence === "validation") {
        targetSlot = calculateHeroSlot(Date.now());
      } else {
        const weighted = [];
        HERO_IDS.filter((id) => id !== state.activeHeroId).forEach((id) => {
          for (let index = 0; index < FOCUS_WEIGHTS[id]; index += 1) {
            weighted.push(id);
          }
        });
        const heroId = weighted[Math.floor(sceneRandom() * weighted.length)] || "weather";
        state.focusSequenceIndex += 1;
        targetSlot = { absoluteSlot: state.focusSequenceIndex, heroId, nextAt: null };
      }
      if (targetSlot.heroId === state.activeHeroId || state.effectiveReduced) {
        applyHeroState(targetSlot.heroId, true);
        scheduleHero(targetSlot.nextAt);
      } else {
        runHeroHandoff(targetSlot);
      }
    }, Math.min(2147483647, delay));
  }

  function runHeroHandoff(targetSlot) {
    if (targetSlot.heroId === state.activeHeroId) {
      directReconcile("same-hero-target");
      return;
    }
    settleEvent();
    clearAmbientTimers();
    const outgoing = heroEntry(state.activeHeroId);
    const incoming = heroEntry(targetSlot.heroId);
    incoming.render(new Date());
    state.eventActive = true;
    state.eventKind = "hero";
    outgoing.panel.classList.add("is-focus-leaving");
    incoming.panel.classList.add("is-focus-entering");

    state.transitionTimerIds.push(window.setTimeout(() => {
      state.heroSlot = targetSlot.absoluteSlot;
      applyHeroContext(incoming.id);
      setPanelSemanticState(outgoing, false);
      setPanelSemanticState(incoming, true);
    }, HERO_HANDOFF_SWAP_MS));

    state.transitionTimerIds.push(window.setTimeout(() => {
      settleEvent();
      applyHeroState(targetSlot.heroId, false);
      const currentCitySlot = calculateSlot(Date.now());
      state.slot = currentCitySlot.absoluteSlot;
      state.activeCityId = currentCitySlot.cityId;
      renderCity(currentCitySlot.cityId);
      scheduleRotation(currentCitySlot.nextAt);
      scheduleHero(state.heroCadence === "validation" ? calculateHeroSlot(Date.now()).nextAt : null);
      scheduleAmbientEvents();
    }, HERO_HANDOFF_SETTLE_MS));
  }

  function directReconcile(reason) {
    settleEvent();
    const nowMs = Date.now();
    const slot = calculateSlot(nowMs);
    const heroSlot = calculateHeroSlot(nowMs);
    state.slot = slot.absoluteSlot;
    state.activeCityId = slot.cityId;
    state.heroSlot = heroSlot.absoluteSlot;
    renderCity(slot.cityId);
    const sceneNow = new Date(nowMs);
    heroRegistry.forEach((entry) => entry.render(sceneNow));
    const focusId = state.heroOverride || (state.heroCadence === "validation" ? heroSlot.heroId : state.activeHeroId);
    applyHeroState(focusId || "weather", false);
    scheduleRotation(slot.nextAt);
    scheduleHero(state.heroCadence === "validation" ? heroSlot.nextAt : null);
    scheduleAmbientEvents();
    console.info(`[LHO] reconciled ${reason}: ${heroSlot.heroId}/${slot.cityId}`);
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
      if (state.eventKind === "hero" || state.activeHeroId !== "weather") {
        state.slot = targetSlot.absoluteSlot;
        state.activeCityId = targetSlot.cityId;
        renderCity(targetSlot.cityId);
        scheduleRotation(targetSlot.nextAt);
        return;
      }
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
    clearHeroTimer();
    stopAllHeroTimers();
    clearAmbientTimers();
    clearWeatherRefreshTimer();
    abortWeatherRequest();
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
    scheduleWeatherRefresh();
  }
  function toBoolean(value) {
    if (typeof value === "string") {
      return value.toLowerCase() === "true";
    }
    return Boolean(value);
  }

  window.livelyPropertyListener = function (name, value) {
    if (name === "heroCadence") {
      const cadences = ["normal", "validation"];
      state.heroCadence = cadences[Number(value)] || "normal";
      if (state.snapshot) {
        directReconcile(`hero-cadence-${state.heroCadence}`);
      }
      return;
    }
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

  function carouselDiagnostics() {
    return {
      activeHeroId: state.activeHeroId,
      eventKind: state.eventKind,
      panels: Array.from(heroRegistry.values()).map((entry) => ({
        id: entry.id,
        active: entry.panel.classList.contains("is-active"),
        ariaHidden: entry.panel.getAttribute("aria-hidden"),
        inert: entry.panel.inert,
        entering: entry.panel.classList.contains("is-hero-entering"),
        exiting: entry.panel.classList.contains("is-hero-exiting")
      })),
      timers: {
        focusScheduler: Number(state.heroTimerId !== null),
        microMotionScheduler: Number(state.microTimerId !== null),
        weatherCity: Number(state.rotationTimerId !== null),
        globalClock: Number(state.clockTimerId !== null),
        astroVisual: Number(state.astroTimerId !== null),
        systemVisual: 0,
        appVisual: 0,
        orbitalVisual: 0,
        terrainVisual: 0,
        signal: Number(state.signalTimerId !== null),
        neural: Number(state.neuralTimerId !== null),
        holoMessage: Number(state.messageTimerId !== null),
        validationSupport: Number(state.validationSupportTimerId !== null),
        weatherRefresh: Number(state.weatherRefreshTimerId !== null),
        finiteEvent: state.transitionTimerIds.length
      },
      neuralRoute: activeNeuralRoute(),
      sceneSeed: state.sceneSeed,
      recentMicroEvents: [...state.recentMicroEvents],
      moduleCooldownUntil: { ...state.moduleCooldownUntil },
      recentHoloMessages: [...state.recentHoloMessages],
      holoMessage: elements.holoMessage.textContent
    };
  }

  function cacheElements() {
    elements.observatory = byId("observatory");
    elements.clock = byId("tokyo-clock");
    elements.systemState = byId("system-state");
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
    elements.neuralRoutes = Array.from(document.querySelectorAll("[data-neural-route]"));
    elements.neuralRouteLabel = byId("neural-route-label");
    elements.fieldLabel = byId("field-label");
    elements.weatherPanel = byId("weather-panel");
    elements.astroPanel = byId("astro-panel");
    elements.astroTime = byId("astro-time");
    elements.astroDate = byId("astro-date");
    elements.astroPhase = byId("astro-phase");
    elements.astroIllumination = byId("astro-illumination");
    elements.astroMeridian = document.querySelector(".astro-moon__meridian");
    elements.astroPhaseMarkers = Array.from(document.querySelectorAll("#astro-phase-markers circle"));
    elements.systemPanel = byId("system-panel");
    elements.systemReadout = byId("system-readout");
    elements.systemCpu = byId("system-cpu");
    elements.systemMemory = byId("system-memory");
    elements.systemBattery = byId("system-battery");
    elements.systemProfileLabel = byId("system-profile-label");
    elements.systemUnavailable = byId("system-unavailable");
    elements.systemArcCpu = byId("system-arc-cpu");
    elements.systemArcMemory = byId("system-arc-memory");
    elements.systemArcBattery = byId("system-arc-battery");
    elements.appPanel = byId("app-panel");
    elements.appReadout = byId("app-readout");
    elements.appActiveLabel = byId("app-active-label");
    elements.appProfileLabel = byId("app-profile-label");
    elements.appUnavailable = byId("app-unavailable");
    elements.appEdges = byId("app-edges");
    elements.appNodes = byId("app-nodes");
    elements.orbitalPanel = byId("orbital-panel");
    elements.orbitalRoutes = byId("orbital-routes");
    elements.orbitalCraft = byId("orbital-craft");
    elements.orbitalRouteLabel = byId("orbital-route-label");
    elements.orbitalCraftLabel = byId("orbital-craft-label");
    elements.orbitalProfileLabel = byId("orbital-profile-label");
    elements.orbitalUnavailable = byId("orbital-unavailable");
    elements.terrainPanel = byId("terrain-panel");
    elements.terrainContours = byId("terrain-contours");
    elements.terrainBeacons = byId("terrain-beacons");
    elements.terrainZoneLabel = byId("terrain-zone-label");
    elements.terrainBeaconLabel = byId("terrain-beacon-label");
    elements.terrainProfileLabel = byId("terrain-profile-label");
    elements.terrainUnavailable = byId("terrain-unavailable");
    elements.heroPanels = Array.from(document.querySelectorAll(".hero-panel"));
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
    configureTestOverrides();
    initializeHeroRegistry();
    motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    wireLifecycle();
    resolveMotionPreference();
    updateClock();
    await Promise.all([
      loadInitialSnapshot(),
      loadSystemSnapshot(),
      loadAppSnapshot(),
      loadOrbitalSnapshot(),
      loadTerrainSnapshot()
    ]);
    renderSnapshotState();

    const nowMs = Date.now();
    const slot = calculateSlot(nowMs);
    const heroSlot = calculateHeroSlot(nowMs);
    state.slot = slot.absoluteSlot;
    state.activeCityId = slot.cityId;
    state.heroSlot = heroSlot.absoluteSlot;
    renderCity(slot.cityId);
    applyHeroState(heroSlot.heroId);
    scheduleRotation(slot.nextAt);
    scheduleHero(heroSlot.nextAt);
    scheduleClock();
    runInitialMaterialize();
    scheduleWeatherRefresh();
    if (state.carouselDiagnosticsEnabled) {
      window.__LHO_CAROUSEL_DIAGNOSTICS__ = carouselDiagnostics;
      window.__LHO_SUPPORT_TEST__ = {
        triggerNeural(preserveCurrent = false) {
          if (!preserveCurrent) {
            settleEvent();
          }
          runNeuralStream();
          return carouselDiagnostics();
        },
        triggerSignal(preserveCurrent = false) {
          if (!preserveCurrent) {
            settleEvent();
          }
          runSignalAccent();
          return carouselDiagnostics();
        },
        triggerHolo(context, preserveCurrent = false) {
          if (!preserveCurrent) {
            settleEvent();
          }
          runHoloMessage(HOLO_CONTEXTS.includes(context) ? context : null);
          return carouselDiagnostics();
        },
        validateOrbital(snapshot) {
          return validateOrbitalSnapshot(snapshot);
        },
        validateTerrain(snapshot) {
          return validateTerrainSnapshot(snapshot);
        },
        focus(moduleId) {
          if (HERO_IDS.includes(moduleId)) {
            settleEvent();
            applyHeroState(moduleId, true);
          }
          return carouselDiagnostics();
        }
      };
    }
  }

  initialize().catch((error) => {
    console.error("[LHO] Wallpaper initialization failed.", error);
  });
}());
