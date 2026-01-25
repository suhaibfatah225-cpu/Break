const themeToggleBtn = document.getElementById("themeToggle");
const startStopBtn = document.getElementById("startStopBtn");
const resetBtn = document.getElementById("resetBtn");
const timeDisplay = document.getElementById("timeDisplay");
const addTimeBtns = document.querySelectorAll(".add-time-btn");

const soundBtn = document.getElementById("soundBtn");
const soundIcon = document.getElementById("soundIcon");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const fullscreenIcon = document.getElementById("fullscreenIcon");

const alarmSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3");

alarmSound.loop = true;

let totalSeconds = 60;
let timerInterval = null;
let isRunning = false;
let isMuted = false;

function stopAlarmSound() {
    alarmSound.pause();
    alarmSound.currentTime = 0;
}

themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    if (document.body.classList.contains("light-theme")) {
        themeToggleBtn.textContent = "Dark Mode";
    } else {
        themeToggleBtn.textContent = "Light Mode";
    }
});

soundBtn.addEventListener("click", () => {
    isMuted = !isMuted;

    if (isMuted) {
        soundIcon.classList.remove("fa-volume-high");
        soundIcon.classList.add("fa-volume-xmark");
        stopAlarmSound();
    } else {
        soundIcon.classList.remove("fa-volume-xmark");
        soundIcon.classList.add("fa-volume-high");
    }
});

fullscreenBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {});
        fullscreenIcon.classList.remove("fa-expand");
        fullscreenIcon.classList.add("fa-compress");
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
        fullscreenIcon.classList.remove("fa-compress");
        fullscreenIcon.classList.add("fa-expand");
    }
});

function updateDisplay() {
    if (totalSeconds < 0) totalSeconds = 0;

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    const formattedMin = String(minutes).padStart(2, "0");
    const formattedSec = String(seconds).padStart(2, "0");

    timeDisplay.textContent = `${formattedMin}:${formattedSec}`;
    document.title = `${formattedMin}:${formattedSec} - Timer`;
}

function startTimer() {
    stopAlarmSound();

    if (isRunning) return;
    if (totalSeconds === 0) {
        alert("Please add time first!");
        return;
    }

    isRunning = true;
    startStopBtn.textContent = "Stop";

    timerInterval = setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateDisplay();
        } else {
            timerFinished();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    startStopBtn.textContent = "Start";
}

function timerFinished() {
    stopTimer();
    if (!isMuted) {
        alarmSound.play().catch((error) => console.log("Sound blocked:", error));
    }
}

function resetTimer() {
    stopTimer();
    stopAlarmSound();
    totalSeconds = 0;
    updateDisplay();
    document.title = "Timer";
}

startStopBtn.addEventListener("click", () => {
    if (isRunning) {
        stopTimer();
    } else {
        if (!isMuted) {
            alarmSound.play().then(() => {
                alarmSound.pause();
            }).catch(() => {});
        }
        startTimer();
    }
});

resetBtn.addEventListener("click", () => {
    stopAlarmSound();
    if (totalSeconds > 0 && confirm("Are you sure you want to reset?")) {
        resetTimer();
    } else {
        resetTimer();
    }
});

addTimeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        stopAlarmSound();
        const secondsToAdd = parseInt(btn.getAttribute("data-seconds"));
        totalSeconds += secondsToAdd;
        updateDisplay();
    });
});

updateDisplay();
