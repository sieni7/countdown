import { COUNTDOWN_CONFIG } from "../config.js";
import { calculateRemainingSeconds, splitDuration, formatDuration } from "./countdown.js";

const SEGMENTS = ["a", "b", "c", "d", "e", "f", "g"];
const DIGIT_MAP = {
  0: ["a", "b", "c", "d", "e", "f"],
  1: ["b", "c"],
  2: ["a", "b", "g", "e", "d"],
  3: ["a", "b", "g", "c", "d"],
  4: ["f", "g", "b", "c"],
  5: ["a", "f", "g", "c", "d"],
  6: ["a", "f", "g", "e", "c", "d"],
  7: ["a", "b", "c"],
  8: SEGMENTS,
  9: ["a", "b", "c", "d", "f", "g"]
};

const container = document.querySelector("#countdown");

function createDigit(value) {
  const digit = document.createElement("span");
  digit.className = "digit";
  digit.setAttribute("aria-hidden", "true");
  for (const name of SEGMENTS) {
    const segment = document.createElement("i");
    segment.className = `segment ${name}`;
    digit.append(segment);
  }
  setDigit(digit, value);
  return digit;
}

function setDigit(element, value) {
  const active = new Set(DIGIT_MAP[value]);
  for (const segment of element.children) {
    segment.classList.toggle("on", active.has(SEGMENTS.find(name => segment.classList.contains(name))));
  }
}

function render(value) {
  const digits = value.replaceAll(":", "").split("");
  container.replaceChildren();
  let index = 0;
  for (let group = 0; group < 4; group += 1) {
    const width = group === 0 ? 3 : 2;
    for (let i = 0; i < width; i += 1) {
      container.append(createDigit(digits[index++]));
    }
    if (group < 3) {
      const separator = document.createElement("span");
      separator.className = "separator";
      separator.textContent = ":";
      separator.setAttribute("aria-hidden", "true");
      container.append(separator);
    }
  }
  container.setAttribute("aria-label", value);
}

function tick() {
  const remaining = calculateRemainingSeconds(COUNTDOWN_CONFIG.targetTimestamp, Date.now());
  const parts = splitDuration(remaining);
  render(formatDuration(parts));
  return remaining > 0;
}

tick();
const timerId = window.setInterval(() => {
  if (!tick()) window.clearInterval(timerId);
}, COUNTDOWN_CONFIG.refreshIntervalMs);
