import test from "node:test";
import assert from "node:assert/strict";
import { COUNTDOWN_CONFIG } from "../config.js";
import {
  calculateRemainingSeconds,
  splitDuration,
  formatDuration
} from "../js/countdown.js";

test("la cible est l'instant UTC validé pour minuit à Abidjan", () => {
  assert.equal(COUNTDOWN_CONFIG.targetIso, "2027-01-01T00:00:00Z");
  assert.equal(COUNTDOWN_CONFIG.targetTimestamp, Date.parse("2027-01-01T00:00:00Z"));
});

test("calcule plus de cent jours sans dépendre d'une date locale", () => {
  assert.equal(calculateRemainingSeconds(200 * 86400_000, 0), 200 * 86400);
});

test("décompose exactement jours, heures, minutes et secondes", () => {
  assert.deepEqual(splitDuration(90061), {
    days: 1, hours: 1, minutes: 1, seconds: 1
  });
});

test("gère les frontières d'une journée, d'une heure et d'une minute", () => {
  assert.deepEqual(splitDuration(86400), { days: 1, hours: 0, minutes: 0, seconds: 0 });
  assert.deepEqual(splitDuration(3600), { days: 0, hours: 1, minutes: 0, seconds: 0 });
  assert.deepEqual(splitDuration(60), { days: 0, hours: 0, minutes: 1, seconds: 0 });
  assert.deepEqual(splitDuration(59), { days: 0, hours: 0, minutes: 0, seconds: 59 });
});

test("formate les neuf chiffres selon JJJ:HH:MM:SS", () => {
  assert.equal(formatDuration({ days: 7, hours: 4, minutes: 5, seconds: 9 }), "007:04:05:09");
  assert.equal(formatDuration({ days: 0, hours: 0, minutes: 0, seconds: 0 }), "000:00:00:00");
});

test("ramène la durée à zéro à l'instant cible et après l'échéance", () => {
  const target = COUNTDOWN_CONFIG.targetTimestamp;
  assert.equal(calculateRemainingSeconds(target, target), 0);
  assert.equal(calculateRemainingSeconds(target, target + 1), 0);
  assert.equal(calculateRemainingSeconds(target, target + 60_000), 0);
});

test("produit la même durée pour Abidjan, Paris et New York", () => {
  const target = Date.parse("2027-01-01T00:00:00Z");
  const now = Date.parse("2026-12-19T12:34:56Z");
  const expected = calculateRemainingSeconds(target, now);
  const originalTz = process.env.TZ;

  try {
    for (const timezone of ["Africa/Abidjan", "Europe/Paris", "America/New_York"]) {
      process.env.TZ = timezone;
      assert.equal(calculateRemainingSeconds(target, now), expected, timezone);
      assert.equal(new Date(target).toISOString(), "2027-01-01T00:00:00.000Z");
    }
  } finally {
    if (originalTz === undefined) delete process.env.TZ;
    else process.env.TZ = originalTz;
  }
});

test("rejette les timestamps non finis et les durées non entières", () => {
  assert.throws(() => calculateRemainingSeconds(Number.NaN, 0), TypeError);
  assert.throws(() => splitDuration(1.5), TypeError);
});
