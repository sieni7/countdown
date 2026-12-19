/**
 * Configuration centrale du compte à rebours.
 * La cible est un instant UTC absolu : Abidjan est en UTC+0.
 */
export const COUNTDOWN_CONFIG = Object.freeze({
  targetIso: "2027-01-01T00:00:00Z",
  targetTimestamp: Date.parse("2027-01-01T00:00:00Z"),
  refreshIntervalMs: 1000,
  displayLocale: "fr-FR",
  referenceTimeZone: "Africa/Abidjan"
});
