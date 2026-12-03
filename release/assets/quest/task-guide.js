const tasks = [...document.querySelectorAll('[data-task]')];
const search = document.querySelector('#task-search');
const toggle = document.querySelector('#expand-tasks');
const status = document.querySelector('#task-results');
const groups = [...document.querySelectorAll('[data-group]')];
const empty = document.querySelector('#task-empty');
toggle.hidden = false;
let expanded = false;
toggle.addEventListener('click', () => {
  expanded = !expanded;
  for (const task of tasks) if (!task.hidden) task.open = expanded;
  toggle.textContent = expanded ? 'Collapse all tasks' : 'Expand all tasks';
});
search.addEventListener('input', () => {
  const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  let found = 0;
  for (const task of tasks) {
    task.hidden = !terms.every(term => task.textContent.toLocaleLowerCase().includes(term));
    if (!task.hidden) found++;
  }
  for (const group of groups) group.hidden = ![...group.querySelectorAll('[data-task]')].some(task => !task.hidden);
  empty.hidden = found !== 0;
  status.textContent = found + (found === 1 ? ' task matches.' : ' tasks match.');
});
function revealHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = tasks.find(task => task.id === id);
  if (!target) return;
  search.value = '';
  search.dispatchEvent(new Event('input'));
  target.open = true;
  target.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange', revealHash);
revealHash();
