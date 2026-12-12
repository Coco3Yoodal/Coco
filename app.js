"use strict";
const CHARS = {
  dumpling: {
    label: "Original cartoon dumpling squishy character",
    svg: `<ellipse cx="150" cy="248" rx="105" ry="16" fill="#e8b07d"/>
      <path d="M45 235 Q45 130 150 118 Q255 130 255 235 Q255 252 235 252 L65 252 Q45 252 45 235Z" fill="#fff3d6" stroke="#d99a55" stroke-width="5"/>
      <path d="M70 150 Q90 112 112 146 Q128 104 150 142 Q172 104 188 146 Q210 112 230 150" fill="none" stroke="#d99a55" stroke-width="9" stroke-linecap="round"/>
      <circle cx="112" cy="198" r="9" fill="#33261a"/><circle cx="188" cy="198" r="9" fill="#33261a"/>
      <ellipse cx="88" cy="218" rx="16" ry="9" fill="#ffb3a0"/><ellipse cx="212" cy="218" rx="16" ry="9" fill="#ffb3a0"/>
      <path d="M132 216 Q150 232 168 216" fill="none" stroke="#33261a" stroke-width="6" stroke-linecap="round"/>`
  },
  butter: {
    label: "Original cartoon butter squishy character",
    svg: `<ellipse cx="150" cy="250" rx="105" ry="15" fill="#e8d28a"/>
      <rect x="55" y="120" width="190" height="125" rx="28" fill="#ffe066" stroke="#e0aa2e" stroke-width="5"/>
      <path d="M55 150 Q110 128 160 148 Q215 168 245 142 L245 120 Q245 120 55 120Z" fill="#fff0a6"/>
      <circle cx="112" cy="190" r="9" fill="#33261a"/><circle cx="188" cy="190" r="9" fill="#33261a"/>
      <ellipse cx="86" cy="212" rx="16" ry="9" fill="#ffb3a0"/><ellipse cx="214" cy="212" rx="16" ry="9" fill="#ffb3a0"/>
      <path d="M132 208 Q150 224 168 208" fill="none" stroke="#33261a" stroke-width="6" stroke-linecap="round"/>`
  },
  cheese: {
    label: "Original cartoon cheese squishy character",
    svg: `<ellipse cx="150" cy="250" rx="110" ry="15" fill="#e8b07d"/>
      <path d="M38 245 L150 105 L262 245 Q262 258 245 258 L55 258 Q38 258 38 245Z" fill="#ffc93c" stroke="#e08a1e" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="105" cy="218" r="17" fill="#f2a71b"/><circle cx="205" cy="228" r="13" fill="#f2a71b"/><circle cx="168" cy="168" r="11" fill="#f2a71b"/>
      <circle cx="128" cy="200" r="8" fill="#33261a"/><circle cx="176" cy="200" r="8" fill="#33261a"/>
      <path d="M138 222 Q152 234 166 222" fill="none" stroke="#33261a" stroke-width="6" stroke-linecap="round"/>`
  }
};
const stage = document.getElementById("stage");
const body = document.getElementById("body");
const svg = document.getElementById("squishy");
const countEl = document.getElementById("count");
const comboEl = document.getElementById("combo");
const bestEl = document.getElementById("best");
let current = "dumpling", count = 0, streak = 0, best = 0, last = 0, down = false;

function setChar(name) {
  current = name;
  body.innerHTML = CHARS[name].svg;
  svg.setAttribute("aria-label", CHARS[name].label);
  document.querySelectorAll(".pick").forEach(b => b.classList.toggle("active", b.dataset.char === name));
}
document.querySelectorAll(".pick").forEach(b => b.addEventListener("click", () => setChar(b.dataset.char)));

function beep() {
  if (!document.getElementById("sound").checked) return;
  try {
    const ctx = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)());
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(420, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.16);
    g.gain.setValueAtTime(0.12, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.2);
  } catch (e) { /* sound is optional */ }
}
function press(e) {
  if (down) return; down = true;
  if (e.cancelable) e.preventDefault();
  stage.classList.add("squished");
  const now = Date.now();
  streak = (now - last < 1200) ? streak + 1 : 1;
  last = now; best = Math.max(best, streak); count += 1;
  countEl.textContent = count;
  comboEl.textContent = "x" + Math.min(9, 1 + Math.floor(streak / 5));
  bestEl.textContent = best;
  beep();
}
function release() { down = false; stage.classList.remove("squished"); }
stage.addEventListener("pointerdown", press);
window.addEventListener("pointerup", release);
window.addEventListener("pointercancel", release);
stage.addEventListener("contextmenu", e => e.preventDefault());

document.getElementById("share").addEventListener("click", async () => {
  const text = `I squished the ${current} ${count} times at Squish Lab (best streak ${best})! Dumpling vs butter vs cheese — which squishy wins?`;
  const out = document.getElementById("shared");
  try { await navigator.clipboard.writeText(text); out.textContent = "Copied! Paste it anywhere."; }
  catch (e) { out.textContent = text; }
});

const ITEMS = ["Dumpling squishy (classic)", "Dumpling squishy (glitter)", "Butter squishy", "Cheese squishy",
  "Noodle squishy", "Glitter spider squishy", "Mini squishy multipack", "Steamer basket set",
  "Slow-rising squishy", "Crunchy squishy", "Scented squishy", "Giant squishy"];
const list = document.getElementById("checklist");
const saved = JSON.parse(localStorage.getItem("squishlab-collection") || "[]");
function progress() {
  const n = list.querySelectorAll("input:checked").length;
  document.getElementById("progress").textContent = `${n} of ${ITEMS.length} collected` + (n === ITEMS.length ? " — full set!" : "");
}
ITEMS.forEach((item, i) => {
  const label = document.createElement("label");
  const box = document.createElement("input");
  box.type = "checkbox"; box.checked = saved.includes(i);
  box.addEventListener("change", () => {
    const now = [...list.querySelectorAll("input")].map((b, j) => b.checked ? j : -1).filter(j => j >= 0);
    localStorage.setItem("squishlab-collection", JSON.stringify(now));
    progress();
  });
  label.append(box, " " + item);
  list.append(label);
});
progress();
setChar("dumpling");
