window.LHO_IN_MEMORY_FIXTURE = Object.freeze({
  schemaVersion: "1.0",
  snapshotId: "spike-in-memory-fallback",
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
});
