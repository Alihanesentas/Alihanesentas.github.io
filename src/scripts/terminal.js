import { createShell } from './shell.js';

const shell = createShell(JSON.parse(document.getElementById('fs').textContent));
const log = document.getElementById('log');
const form = document.getElementById('prompt');
const input = document.getElementById('input');
const path = document.getElementById('path');
const history = [];
let pos = 0;

const print = (text, className) => {
  const el = document.createElement('div');
  el.className = className;
  el.textContent = text;
  log.append(el);
};

function execute(line) {
  print(`alihan@anyone:${shell.prompt()}$ ${line}`, 'cmd');
  const result = shell.run(line);
  if (result.clear) log.textContent = '';
  else if (result.out) print(result.out, 'out');
  path.textContent = shell.prompt();
  if (line.trim()) history.push(line);
  pos = history.length;
  if (result.url) location.href = result.url;
  else form.scrollIntoView({ block: 'nearest' });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  execute(input.value);
  input.value = '';
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault();
    pos = Math.max(0, Math.min(history.length, pos + (e.key === 'ArrowUp' ? -1 : 1)));
    input.value = history[pos] ?? '';
  } else if (e.key === 'Tab' && input.value) {
    const done = shell.complete(input.value);
    if (done !== input.value) {
      e.preventDefault();
      input.value = done;
    }
  }
});
