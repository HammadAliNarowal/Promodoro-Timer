let time = 25 * 60;
let timer;
let isRunning = false;
let isBreak = false;

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  document.getElementById("timer").innerText =
    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;

  timer = setInterval(() => {
    time--;

    if (time <= 0) {
      document.getElementById("alarm").play();

      isBreak = !isBreak;
      time = isBreak ? 5 * 60 : 25 * 60;

      document.getElementById("status").innerText =
        isBreak ? "Break Time ☕" : "Focus Time 💻";
    }

    updateDisplay();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  isBreak = false;
  time = 25 * 60;
  document.getElementById("status").innerText = "Focus Time 💻";
  updateDisplay();
}

updateDisplay();