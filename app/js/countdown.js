/**
 * Moteur pur du compte à rebours.
 * Les fonctions reçoivent des timestamps afin de rester déterministes et testables.
 */

export function calculateRemainingSeconds(targetTimestamp, nowTimestamp) {
  if (!Number.isFinite(targetTimestamp) || !Number.isFinite(nowTimestamp)) {
    throw new TypeError("Les timestamps doivent être des nombres finis.");
  }
  return Math.max(0, Math.trunc((targetTimestamp - nowTimestamp) / 1000));
}

export function splitDuration(totalSeconds) {
  if (!Number.isInteger(totalSeconds)) {
    throw new TypeError("La durée doit être exprimée en secondes entières.");
  }

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

export function formatDuration(parts) {
  const pad = (value, width) => String(value).padStart(width, "0");
  return [
    pad(parts.days, 3),
    pad(parts.hours, 2),
    pad(parts.minutes, 2),
    pad(parts.seconds, 2)
  ].join(":");
}
