const lightButton = document.getElementById('light');
const darkButton = document.getElementById('dark');

const startButton = document.getElementById('start');
const pauseButton = document.getElementById('pause');
const resetButton = document.getElementById('reset');
const playButton = document.getElementById('play');

let totalminSeconds = 0;
let timerInterval;

function formattime() {
    const minutes = Math.floor(totalminSeconds / 6000);
    const seconds = Math.floor(totalminSeconds / 100 % 60);
    const minseconds = totalminSeconds % 10;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${minseconds.toString().padStart(2, '0')}`;

    document.querySelector('.display').textContent = display;
    document.title = display;
}

function updateTimer() {
    totalminSeconds++;
    formattime();
}

function resetTimer() {
    clearInterval(timerInterval);
    totalminSeconds = 0;
    formattime();

    startButton.classList.remove('hidden-cb');
    playButton.classList.add('hidden-cb');
    pauseButton.classList.add('hidden-cb');
    resetButton.classList.add('hidden-cb');

    resetButton.style.padding = '10px 100px';
    resetButton.style.backgroundColor = 'lightgray';
    playButton.style.backgroundColor = 'lightgray';
    document.title = 'stopwatch';
}

function runtime() {
    timerInterval = setInterval(updateTimer, 10);
}


lightButton.addEventListener('click', () => {
    document.body.style.backgroundColor = 'darkgray';
});

darkButton.addEventListener('click', () => {
    document.body.style.backgroundColor = 'gray';
});

startButton.addEventListener('click', () => {
    runtime();
    startButton.classList.add('hidden-cb');
    pauseButton.classList.remove('hidden-cb');
    resetButton.classList.remove('hidden-cb');
});

pauseButton.addEventListener('click', () => {
    clearInterval(timerInterval);
    pauseButton.classList.add('hidden-cb');
    playButton.classList.remove('hidden-cb');

    resetButton.style.backgroundColor = 'darkorange';
    playButton.style.backgroundColor = 'darkorange';
});

resetButton.addEventListener('click', () => {
    resetTimer();
});

playButton.addEventListener('click', () => {
    runtime();
    playButton.classList.add('hidden-cb');
    pauseButton.classList.remove('hidden-cb');

    resetButton.style.backgroundColor = 'lightgray';
});