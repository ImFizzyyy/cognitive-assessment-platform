
const duration = 5;
let timeLeft = duration;

const countdown = document.getElementById("countdown");
const progress = document.getElementById("loading-progress");

countdown.textContent = timeLeft;

const timer = setInterval(() => {
    timeLeft--;

    countdown.textContent = timeLeft;

    progress.style.width =
        `${((duration - timeLeft) / duration) * 100}%`;

    if (timeLeft <= 0) {
        clearInterval(timer);

        window.location.replace("dashboard.html");
    }
}, 1000);
