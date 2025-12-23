const btnTrans = document.querySelector(".btnTrans");
const startStop = document.getElementById("startStop");
const resetBtn = document.getElementById("resetBtn");
const timeEl = document.getElementById("time");

const root = document.documentElement;

let totalSeconds = 60;
let timerId = null;

btnTrans.addEventListener("click", () => {
    const bgColor = getComputedStyle(root)
        .getPropertyValue("--bg-color")
        .trim();

    if (bgColor === "#303f61") {
        root.style.setProperty("--bg-color", "white");
        root.style.setProperty("--text-color", "#303f61");
        btnTrans.textContent = "Blue";
    } else {
        root.style.setProperty("--bg-color", "#303f61");
        root.style.setProperty("--text-color", "white");
        btnTrans.textContent = "White";
    }
});

function updateDisplay() {
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    timeEl.textContent = `${minutes}:${seconds}`;
}

function startTimer() {
    if (timerId !== null) return;

    timerId = setInterval(() => {
        if (totalSeconds <= 0) {
            stopTimer();
            startStop.textContent = "Start";

            const shouldReload = confirm("Time's up! Do you want to reload the page?");
            if (shouldReload) {
                location.reload();
            }

            return;
        }

        totalSeconds--;
        updateDisplay();
    }, 1000);
}

function stopTimer() {
    clearInterval(timerId);
    timerId = null;
}

function resetTimer() {
    stopTimer();
    totalSeconds = 0;
    updateDisplay();
    startStop.textContent = "Start";

    const shouldReload = confirm("Do you want to reload the page?");
    if (shouldReload) {
        location.reload();
    }
}

startStop.addEventListener("click", () => {
    if (timerId === null) {
        startTimer();
        startStop.textContent = "Stop";
    } else {
        stopTimer();
        startStop.textContent = "Start";
    }
});

resetBtn.addEventListener("click", resetTimer);

function addTime(seconds) {
    totalSeconds += seconds;
    updateDisplay();
}

updateDisplay();