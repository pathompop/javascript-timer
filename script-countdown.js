const lightButton = document.getElementById('light');
const darkButton = document.getElementById('dark');

const add30sButton = document.getElementById('add30s');
const add1mButton = document.getElementById('add1m');
const add5mButton = document.getElementById('add5m');

const startButton = document.getElementById('start');
const pauseButton = document.getElementById('pause');
const resetButton = document.getElementById('reset');
const playButton = document.getElementById('play');

let totalSeconds = 300;
let timerInterval;

function formattime() {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    document.querySelector('.display').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    document.title = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function updateTimer() {
    if (totalSeconds > 0) {
        totalSeconds--;
    } else {
        clearInterval(timerInterval);
        addhidden();
        pauseButton.classList.add('hidden-cb');
        resetButton.style.backgroundColor = 'red';
        resetButton.style.padding = '10px 200px';
    }
    formattime();
}

function resetTimer() {
    clearInterval(timerInterval);
    totalSeconds = 300;
    formattime();

    removehidden();
    startButton.classList.remove('hidden-cb');
    playButton.classList.add('hidden-cb');
    pauseButton.classList.add('hidden-cb');
    resetButton.classList.add('hidden-cb');

    resetButton.style.padding = '10px 100px';
    resetButton.style.backgroundColor = 'lightgray';
    playButton.style.backgroundColor = 'lightgray';
    document.title = 'countdown';
}

function runtime() {
    timerInterval = setInterval(updateTimer, 1000);
}

function addhidden () {
    add30sButton.classList.add('hidden-at');
    add1mButton.classList.add('hidden-at');
    add5mButton.classList.add('hidden-at');
}

function removehidden () {
    add30sButton.classList.remove('hidden-at');
    add1mButton.classList.remove('hidden-at');
    add5mButton.classList.remove('hidden-at');
}


lightButton.addEventListener('click', () => {
    document.body.style.backgroundColor = 'darkgray';
});

darkButton.addEventListener('click', () => {
    document.body.style.backgroundColor = 'gray';
});


add30sButton.addEventListener('click', () => {
    totalSeconds += 30;
    formattime();
});

add1mButton.addEventListener('click', () => {
    totalSeconds += 60;
    formattime();
});

add5mButton.addEventListener('click', () => {
    totalSeconds += 300;
    formattime();
});


startButton.addEventListener('click', () => {
    // document.querySelector('.display').textContent = "ไอ่หน้าหี";

    runtime();

    addhidden();
    startButton.classList.add('hidden-cb');
    pauseButton.classList.remove('hidden-cb');
    resetButton.classList.remove('hidden-cb');
});

resetButton.addEventListener('click', () => {
    resetTimer();
});

pauseButton.addEventListener('click', () => {

    clearInterval(timerInterval);

    removehidden();
    pauseButton.classList.add('hidden-cb');
    playButton.classList.remove('hidden-cb');

    playButton.style.backgroundColor = 'darkorange';
    resetButton.style.backgroundColor = 'darkorange';
});

playButton.addEventListener('click', () => {

    runtime();

    addhidden();
    playButton.classList.add('hidden-cb');
    pauseButton.classList.remove('hidden-cb');

    resetButton.style.backgroundColor = 'lightgray';
});

// Initial display update
// formattime();