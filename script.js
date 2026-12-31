const subjects = document.getElementById('subjects');
const addButton = document.getElementById('addSubject');
const calculateButton = document.getElementById('calculate');
const resetButton = document.getElementById('reset');
const resultValue = document.getElementById('apsValue');
const resultText = document.getElementById('resultText');

function pointsFor(mark) {
  if (mark >= 80) return 7;
  if (mark >= 70) return 6;
  if (mark >= 60) return 5;
  if (mark >= 50) return 4;
  if (mark >= 40) return 3;
  if (mark >= 30) return 2;
  return 1;
}
function updateSubjectLabels() {
  [...subjects.querySelectorAll('.subject-row')].forEach((row, index) => {
    row.querySelector('span').textContent = `Subject ${index + 1}`;
    row.querySelector('input').setAttribute('aria-label', `Subject ${index + 1} percentage`);
  });
  addButton.disabled = subjects.querySelectorAll('.subject-row').length >= 7;
  addButton.textContent = addButton.disabled ? '7 subjects added' : '+ Add 7th subject';
}
addButton.addEventListener('click', () => {
  if (subjects.querySelectorAll('.subject-row').length >= 7) return;
  const n = subjects.querySelectorAll('.subject-row').length + 1;
  const label = document.createElement('label');
  label.className = 'subject-row';
  label.innerHTML = `<span>Subject ${n}</span><input type="number" min="0" max="100" inputmode="numeric" placeholder="e.g. 74" aria-label="Subject ${n} percentage">`;
  subjects.appendChild(label);
  updateSubjectLabels();
});
calculateButton.addEventListener('click', () => {
  const inputs = [...subjects.querySelectorAll('input')];
  const entered = inputs.map(input => input.value.trim()).filter(value => value !== '');
  if (entered.length < 6) {
    resultValue.textContent = '—';
    resultText.textContent = 'Please enter at least 6 subject marks.';
    return;
  }
  const marks = entered.map(Number);
  if (marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
    resultValue.textContent = '—';
    resultText.textContent = 'Each mark must be a number from 0 to 100.';
    return;
  }
  const total = marks.reduce((sum, mark) => sum + pointsFor(mark), 0);
  resultValue.textContent = total;
  resultText.textContent = `Based on ${marks.length} subjects using the scale shown. This is an estimate only.`;
});
resetButton.addEventListener('click', () => {
  subjects.querySelectorAll('input').forEach(input => input.value = '');
  resultValue.textContent = '—';
  resultText.textContent = 'Enter your marks and select Calculate APS.';
});
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
updateSubjectLabels();
