const start = document.getElementById("start");
const timer1 = document.getElementById("timer1");
const timer2 = document.getElementById("timer2");

let timeLeftCook = 10 * 60;
let timeLeftRest = 12 * 60;
let interval;

// Update the display for BOTH timers
const updateTimer = () => {
    const minC = Math.floor(timeLeftCook / 60);
    const secC = timeLeftCook % 60;
    timer1.innerHTML = `${minC.toString().padStart(2, "0")}:${secC.toString().padStart(2, "0")}`;

    const minR = Math.floor(timeLeftRest / 60);
    const secR = timeLeftRest % 60;
    timer2.innerHTML = `${minR.toString().padStart(2, "0")}:${secR.toString().padStart(2, "0")}`;
};

const startTimer = () => {
    // 1. Prevent overlapping timers
    if (interval) clearInterval(interval);

    // 2. Start the interval
    interval = setInterval(() => {
        if (timeLeftCook > 0) {
            // PHASE 1: Cooking
            timeLeftCook--;
        } else if (timeLeftRest > 0) {
            // PHASE 2: Resting (Show the hidden timer)
            timer2.hidden = false;
            timeLeftRest--;
        } else {
            // FINISHED
            clearInterval(interval);
            alert("Rice is ready!");
        }
        
        updateTimer();
    }, 1000);
};

// Event Listeners
start.addEventListener("click", startTimer);

// Initial call to show 10:00 on page load
updateTimer();