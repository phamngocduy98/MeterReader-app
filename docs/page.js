// Ties the animation to scrolling. Without this script the page is complete, only still.
const root = document.documentElement, story = document.getElementById('how'), cost = document.getElementById('cost');
const scenes = story.querySelectorAll('li'), bars = story.querySelectorAll('.bar i'), rows = story.querySelectorAll('tr');
const marks = story.querySelectorAll('.mark'), digits = story.querySelectorAll('.number span');
const parts = document.querySelectorAll('[data-r]');
const may = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 34rem)');
const part = (x, from, to) => Math.min(1, Math.max(0, (x - from) / (to - from)));
const smooth = x => x * x * (3 - 2 * x);
const set = (el, name, x) => el.style.setProperty(name, x.toFixed(4));
const total = cost.textContent;
let shown = null, waiting = 0;

function draw(p) {
  scenes.forEach((scene, i) => {
    const q = p * 3 - i, last = i === scenes.length - 1;
    const enter = i ? smooth(part(q, -.1, .1)) : 1, leave = last ? 0 : smooth(part(q, .88, 1.08));
    set(scene, '--o', enter * (1 - leave));
    set(scene, '--y', 1 - enter - leave);
    set(bars[i], '--q', part(q, 0, 1));
  });
  const [photo, read] = scenes;
  set(photo, '--m', smooth(part(p * 3, .04, .5)));
  set(photo, '--f', smooth(part(p * 3, .46, .62)));
  set(photo, '--l', part(p * 3, .66, .69) * (1 - part(p * 3, .69, .8)));
  // A line passes over the photo, then each digit and dial is marked and written down.
  set(read, '--t', part(p * 3, 1.1, 1.13) * (1 - part(p * 3, 1.27, 1.3)));
  set(read, '--w', part(p * 3, 1.12, 1.28));
  [marks, digits].forEach((list, late) => list.forEach((el, i) => set(el, '--o', part(p * 3, 1.3 + i * .06 + late * .02, 1.34 + i * .06 + late * .02))));
  rows.forEach((row, i) => set(row, '--o', smooth(part(p * 3, 2.12 + i * .1, 2.24 + i * .1))));
  cost.textContent = (Math.round(60 * smooth(part(p * 3, 2.52, 2.85))) * 1000).toLocaleString(root.lang) + ' ₫';
}

function frame() {
  waiting = 0;
  if (!may.matches) return;
  const high = innerHeight, box = story.getBoundingClientRect(), boxes = [...parts].map(el => el.getBoundingClientRect());
  const goal = part(-box.top, 0, box.height - high);
  shown = shown === null || Math.abs(goal - shown) < .0005 ? goal : shown + (goal - shown) * .2;
  draw(shown);
  parts.forEach((el, i) => {
    const { top, height } = boxes[i];
    set(el, '--r', el.dataset.r ? part(-top, 0, height) : smooth(part(high - top, high * .15, high * .85)));
  });
  if (shown !== goal) ask();
}
const ask = () => waiting ||= requestAnimationFrame(frame);

function start() {
  root.classList.toggle('move', may.matches);
  shown = null;
  if (may.matches) return ask();
  for (const el of [...scenes, ...bars, ...rows, ...marks, ...digits, ...parts]) for (const name of ['--o', '--y', '--q', '--m', '--f', '--l', '--t', '--w', '--r']) el.style.removeProperty(name);
  cost.textContent = total;
}
may.addEventListener('change', start);
addEventListener('scroll', ask, { passive: true });
addEventListener('resize', ask);
start();
