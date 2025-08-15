let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;

const display = document.getElementById("display");
const startStopButton = document.getElementById("startStop");
const resetButton = document.getElementById("reset");
const lapButton = document.getElementById("lap");
const lapsList = document.getElementById("laps");

function timeToString(time) {
  const hrs = Math.floor(time / 3600000);
  const mins = Math.floor((time % 3600000) / 60000);
  const secs = Math.floor((time % 60000) / 1000);
  return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function startTimer() {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    display.textContent = timeToString(elapsedTime);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

startStopButton.addEventListener("click", () => {
  if (!isRunning) {
    startTimer();
    startStopButton.textContent = "Pause";
    isRunning = true;
  } else {
    stopTimer();
    startStopButton.textContent = "Start";
    isRunning = false;
  }
});

resetButton.addEventListener("click", () => {
  stopTimer();
  elapsedTime = 0;
  display.textContent = "00:00:00";
  startStopButton.textContent = "Start";
  isRunning = false;
  lapsList.innerHTML = "";
});

lapButton.addEventListener("click", () => {
  if (isRunning) {
    const lapItem = document.createElement("li");
    lapItem.textContent = timeToString(elapsedTime);
    lapsList.appendChild(lapItem);
  }
});
