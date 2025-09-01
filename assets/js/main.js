const startButton = document.querySelector('#startButton');
const pauseButton = document.querySelector('#pauseButton');
const resetButton = document.querySelector('#resetButton');
let seconds = 0;
const timerElement = document.getElementById('timer');
let iniciado = false;

function setTime() {
    esteIntervalo = setInterval(() => {
      seconds++;
      timerElement.textContent = formatTime(seconds);
    }, 1000);
}

startButton.addEventListener('click', function() {
    if (iniciado == false) {
        setTime();
        iniciado = true;
    }
    timerElement.style.color = 'black';
});
pauseButton.addEventListener('click', function() {
    clearInterval(esteIntervalo);
    iniciado = false;
    timerElement.style.color = 'red';
});
resetButton.addEventListener('click', function() {
  seconds = 0;
  clearInterval(esteIntervalo);
  setTime();
  timerElement.style.color = 'black';
});

function formatTime(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}