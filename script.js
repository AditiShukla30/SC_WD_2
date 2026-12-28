const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let running = false;
let lapCount = 0;
let lastLapTime = 0;

function formatTime(time) {
    let hours = Math.floor(time / 3600000);
    let minutes = Math.floor((time % 3600000) / 60000);
    let seconds = Math.floor((time % 60000) / 1000);
    let milliseconds = Math.floor((time % 1000) / 10);

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(milliseconds).padStart(2, "0")
    );
}

function updateDisplay() {
    display.textContent = formatTime(elapsedTime);
}

function updateButtons() {
    startBtn.disabled = running;
    pauseBtn.disabled = !running;
    lapBtn.disabled = !running;
}

// Start or resume stopwatch
function startStopwatch() {
    if (running) return;

    startTime = performance.now() - elapsedTime;
    running = true;

    timerInterval = setInterval(function () {
        elapsedTime = performance.now() - startTime;
        updateDisplay();
    }, 10);

    updateButtons();
}

// Pause stopwatch
function pauseStopwatch() {
    if (!running) return;

    elapsedTime = performance.now() - startTime;
    clearInterval(timerInterval);
    timerInterval = null;
    running = false;

    updateDisplay();
    updateButtons();
}

// Reset stopwatch
function resetStopwatch() {
    clearInterval(timerInterval);
    timerInterval = null;
    running = false;
    elapsedTime = 0;
    startTime = 0;
    lapCount = 0;
    lastLapTime = 0;

    laps.innerHTML = "";

    updateDisplay();
    updateButtons();
}

// Record lap time
function recordLap() {
    if (!running) return;

    elapsedTime = performance.now() - startTime;

    let lapTime = elapsedTime - lastLapTime;
    lastLapTime = elapsedTime;
    lapCount++;

    let li = document.createElement("li");

    let label = document.createElement("span");
    label.textContent = "Lap " + lapCount;

    let time = document.createElement("span");
    time.textContent = formatTime(lapTime);

    li.append(label, time);
    laps.prepend(li);

    updateDisplay();
}

startBtn.addEventListener("click", startStopwatch);
pauseBtn.addEventListener("click", pauseStopwatch);
resetBtn.addEventListener("click", resetStopwatch);
lapBtn.addEventListener("click", recordLap);

updateButtons();