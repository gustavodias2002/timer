const startButton = document.querySelector('#startButton');
const pauseButton = document.querySelector('#pauseButton');
const resetButton = document.querySelector('#resetButton');
let seconds = 0;
const timerElement = document.getElementById('timer');
let iniciado = 'N';

function setTime() {
    esteIntervalo = setInterval(() => {
      seconds++;
      timerElement.textContent = formatTime(seconds);
    }, 1000);
}

startButton.addEventListener('click', function() {
    if (iniciado == 'N' || iniciado == 'P') {
        setTime();
        iniciado = 'S';
    }
    timerElement.style.color = 'black';
});
pauseButton.addEventListener('click', function() {
    clearInterval(esteIntervalo);
    iniciado = 'P';
    timerElement.style.color = 'red';
});
resetButton.addEventListener('click', function() {
    if (iniciado == 'N') {
        setTime();
        iniciado = 'S';
    }else{
        clearInterval(esteIntervalo);
        setTime();
        seconds = -1;
        timerElement.style.color = 'black';
    }
});

function formatTime(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}