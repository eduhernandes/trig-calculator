const angleInput = document.getElementById('angle');
const hypotenuseInput = document.getElementById('hypotenuse');
const oppositeInput = document.getElementById('opposite');
const adjacentInput = document.getElementById('adjacent');
const angleValue = document.getElementById('angleValue');
const radiansValue = document.getElementById('radiansValue');
const themeToggle = document.getElementById('themeToggle');
const resetButton = document.getElementById('resetButton');

const sinusFormula = document.getElementById('sinFormula');
const cosinusFormula = document.getElementById('cosFormula');
const tangenteFormula = document.getElementById('tanFormula');

const sinValue = document.getElementById('sinValue');
const cosValue = document.getElementById('cosValue');
const tanValue = document.getElementById('tanValue');
const sinExplanation = document.getElementById('sinExplanation');
const cosExplanation = document.getElementById('cosExplanation');
const tanExplanation = document.getElementById('tanExplanation');

const trianglePath = document.getElementById('trianglePath');
const angleArc = document.getElementById('angleArc');
const pointA = document.getElementById('pointA');
const pointB = document.getElementById('pointB');
const pointC = document.getElementById('pointC');

const angleLabel = document.getElementById('angleLabel');
const oppositeLabel = document.getElementById('oppositeLabel');
const adjacentLabel = document.getElementById('adjacentLabel');
const hypotenuseLabel = document.getElementById('hypotenuseLabel');

const adjacentGuide = document.getElementById('adjacentGuide');
const oppositeGuide = document.getElementById('oppositeGuide');

const presetButtons = document.querySelectorAll('.preset-btn');

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function formatNumber(value) {
  return Number(value).toFixed(2);
}

function updateTriangleVisualization(thetaDegrees, hypotenuse) {
  const thetaRadians = (thetaDegrees * Math.PI) / 180;
  const opposite = hypotenuse * Math.sin(thetaRadians);
  const adjacent = hypotenuse * Math.cos(thetaRadians);

  const originX = 120;
  const originY = 260;
  const maxSide = Math.max(hypotenuse, opposite, adjacent, 1);
  const scale = 220 / maxSide;

  const adjacentX = originX + adjacent * scale;
  const oppositeY = originY - opposite * scale;

  const pointAx = originX;
  const pointAy = originY;
  const pointBx = adjacentX;
  const pointBy = originY;
  const pointCx = originX;
  const pointCy = oppositeY;

  trianglePath.setAttribute(
    'd',
    `M ${pointAx} ${pointAy} L ${pointBx} ${pointBy} L ${pointCx} ${pointCy} Z`
  );

  pointA.setAttribute('cx', pointAx);
  pointA.setAttribute('cy', pointAy);
  pointB.setAttribute('cx', pointBx);
  pointB.setAttribute('cy', pointBy);
  pointC.setAttribute('cx', pointCx);
  pointC.setAttribute('cy', pointCy);

  adjacentGuide.setAttribute('x1', pointAx);
  adjacentGuide.setAttribute('y1', pointAy);
  adjacentGuide.setAttribute('x2', pointBx);
  adjacentGuide.setAttribute('y2', pointBy);

  oppositeGuide.setAttribute('x1', pointAx);
  oppositeGuide.setAttribute('y1', pointAy);
  oppositeGuide.setAttribute('x2', pointCx);
  oppositeGuide.setAttribute('y2', pointCy);

  const arcRadius = 54;
  const arcEndX = pointAx + arcRadius * Math.cos(thetaRadians);
  const arcEndY = pointAy - arcRadius * Math.sin(thetaRadians);
  angleArc.setAttribute(
    'd',
    `M ${pointAx} ${pointAy} A ${arcRadius} ${arcRadius} 0 0 1 ${arcEndX} ${arcEndY}`
  );

  const angleTextX = pointAx + (arcRadius * 0.7) * Math.cos(thetaRadians / 2);
  const angleTextY = pointAy - (arcRadius * 0.7) * Math.sin(thetaRadians / 2) - 10;
  angleLabel.setAttribute('x', angleTextX);
  angleLabel.setAttribute('y', angleTextY);
  angleLabel.textContent = 'θ';

  const oppositeMidX = pointAx - 46;
  const oppositeMidY = (pointAy + pointCy) / 2 - 10;
  oppositeLabel.setAttribute('x', oppositeMidX);
  oppositeLabel.setAttribute('y', oppositeMidY);

  const adjacentMidX = (pointAx + pointBx) / 2 + 16;
  const adjacentMidY = pointBy + 34;
  adjacentLabel.setAttribute('x', adjacentMidX);
  adjacentLabel.setAttribute('y', adjacentMidY);

  const hypotenuseMidX = (pointBx + pointCx) / 2 + 4;
  const hypotenuseMidY = (pointBy + pointCy) / 2 - 16;
  hypotenuseLabel.setAttribute('x', hypotenuseMidX);
  hypotenuseLabel.setAttribute('y', hypotenuseMidY);

  return { opposite, adjacent, thetaRadians };
}

function updateResults() {
  const thetaDegrees = clamp(Number(angleInput.value), 1, 89);
  const thetaRadians = (thetaDegrees * Math.PI) / 180;

  const activeField = document.activeElement?.id;
  let hypotenuse = Number(hypotenuseInput.value);
  let opposite = Number(oppositeInput.value);
  let adjacent = Number(adjacentInput.value);

  if (activeField === 'hypotenuse') {
    hypotenuse = Number.isFinite(hypotenuse) ? clamp(hypotenuse, 1, 300) : 100;
    opposite = hypotenuse * Math.sin(thetaRadians);
    adjacent = hypotenuse * Math.cos(thetaRadians);
  } else if (activeField === 'opposite') {
    opposite = Number.isFinite(opposite) ? clamp(opposite, 1, 300) : 50;
    hypotenuse = opposite / Math.sin(thetaRadians);
    adjacent = hypotenuse * Math.cos(thetaRadians);
  } else if (activeField === 'adjacent') {
    adjacent = Number.isFinite(adjacent) ? clamp(adjacent, 1, 300) : 86.6;
    hypotenuse = adjacent / Math.cos(thetaRadians);
    opposite = hypotenuse * Math.sin(thetaRadians);
  } else {
    hypotenuse = Number.isFinite(hypotenuse) ? clamp(hypotenuse, 1, 300) : 100;
    opposite = hypotenuse * Math.sin(thetaRadians);
    adjacent = hypotenuse * Math.cos(thetaRadians);
  }

  angleInput.value = thetaDegrees;
  hypotenuseInput.value = Number(hypotenuse.toFixed(2));
  oppositeInput.value = Number(opposite.toFixed(2));
  adjacentInput.value = Number(adjacent.toFixed(2));
  angleValue.textContent = `${thetaDegrees}°`;

  radiansValue.textContent = `${thetaRadians.toFixed(2)} rad`;

  const sinValueNumber = opposite / hypotenuse;
  const cosValueNumber = adjacent / hypotenuse;
  const tanValueNumber = opposite / adjacent;

  updateTriangleVisualization(thetaDegrees, hypotenuse);

  sinusFormula.textContent = `sin(${thetaDegrees}°) = ${formatNumber(opposite)} / ${formatNumber(hypotenuse)}`;
  cosinusFormula.textContent = `cos(${thetaDegrees}°) = ${formatNumber(adjacent)} / ${formatNumber(hypotenuse)}`;
  tangenteFormula.textContent = `tan(${thetaDegrees}°) = ${formatNumber(opposite)} / ${formatNumber(adjacent)}`;

  sinValue.textContent = formatNumber(sinValueNumber);
  cosValue.textContent = formatNumber(cosValueNumber);
  tanValue.textContent = formatNumber(tanValueNumber);

  sinExplanation.textContent = `A razão do cateto oposto pela hipotenusa. Neste caso: ${formatNumber(opposite)} ÷ ${formatNumber(hypotenuse)} = ${formatNumber(sinValueNumber)}.`;
  cosExplanation.textContent = `A razão do cateto adjacente pela hipotenusa. Neste caso: ${formatNumber(adjacent)} ÷ ${formatNumber(hypotenuse)} = ${formatNumber(cosValueNumber)}.`;
  tanExplanation.textContent = `A razão do cateto oposto pelo cateto adjacente. Neste caso: ${formatNumber(opposite)} ÷ ${formatNumber(adjacent)} = ${formatNumber(tanValueNumber)}.`;
}

function toggleTheme() {
  const isDarkMode = document.body.classList.toggle('dark-mode');
  const icon = themeToggle.querySelector('.btn-icon');
  const label = themeToggle.querySelector('.btn-label');

  icon.textContent = isDarkMode ? '🌙' : '☀️';
  label.textContent = isDarkMode ? 'Escuro' : 'Claro';
  themeToggle.setAttribute('aria-pressed', String(isDarkMode));
}

function resetApp() {
  angleInput.value = 30;
  hypotenuseInput.value = 100;
  oppositeInput.value = 50;
  adjacentInput.value = 86.6;
  if (!document.body.classList.contains('dark-mode')) {
    document.body.classList.remove('dark-mode');
  }
  updateResults();
}

angleInput.addEventListener('input', updateResults);
hypotenuseInput.addEventListener('input', updateResults);
oppositeInput.addEventListener('input', updateResults);
adjacentInput.addEventListener('input', updateResults);
resetButton.addEventListener('click', resetApp);
themeToggle.addEventListener('click', toggleTheme);

presetButtons.forEach((button) => {
  button.addEventListener('click', () => {
    angleInput.value = button.dataset.angle;
    updateResults();
  });
});

updateResults();
