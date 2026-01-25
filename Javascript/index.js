      const themeToggleBtn = document.getElementById("themeToggle");
      const startStopBtn = document.getElementById("startStopBtn");
      const resetBtn = document.getElementById("resetBtn");
      const timeDisplay = document.getElementById("timeDisplay");
      const addTimeBtns = document.querySelectorAll(".add-time-btn");

      let totalSeconds = 60; 
      let timerInterval = null;
      let isRunning = false;

    
      themeToggleBtn.addEventListener("click", () => {
          document.body.classList.toggle("light-theme");

          if (document.body.classList.contains("light-theme")) {
              themeToggleBtn.textContent = "Dark Mode";
          } else {
              themeToggleBtn.textContent = "Light Mode";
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

          alert("Time's up Mr.Hassan, please get back to the session");
      }

      function resetTimer() {
          stopTimer();
          totalSeconds = 0;
          updateDisplay();
          document.title = "Timer";
      }

      // 4. Event Listeners
      startStopBtn.addEventListener("click", () => {
          if (isRunning) {
              stopTimer();
          } else {
              startTimer();
          }
      });

      resetBtn.addEventListener("click", () => {

          if (confirm("Are you sure you want to reset?")) {
              resetTimer();
          }
      });

      addTimeBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
              const secondsToAdd = parseInt(btn.getAttribute("data-seconds"));
              totalSeconds += secondsToAdd;
              updateDisplay();
          });
      });

      updateDisplay();


