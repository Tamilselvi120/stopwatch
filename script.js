let timer;
let isRunning = false;
let [hours, minutes, seconds, milliseconds] = [0, 0, 0, 0];
let lapCount = 0;

// Update stopwatch display
function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;
  document.getElementById("display").innerText = `${h}:${m}:${s}.${ms}`;
}

// Start stopwatch
function start() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      milliseconds++;
      if (milliseconds === 100) { 
        milliseconds = 0;
        seconds++;
      }
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 10); // update every 10ms
  }
}

// Pause stopwatch
function pause() {
  clearInterval(timer);
  isRunning = false;
}

// Reset stopwatch
function reset() {
  clearInterval(timer);
  isRunning = false;
  [hours, minutes, seconds, milliseconds] = [0, 0, 0, 0];
  updateDisplay();
  document.getElementById("laps").innerHTML = "";
  lapCount = 0;
}

// Record Lap
function lap() {
  if (isRunning) {
    lapCount++;
    let lapTime = document.getElementById("display").innerText;
    let li = document.createElement("li");
    li.innerText = `Lap ${lapCount}: ${lapTime}`;
    document.getElementById("laps").appendChild(li);
  }
}
