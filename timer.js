let timerInterval;

document.getElementById("startBtn").addEventListener("click", function () {
    const targetDate = document.getElementById("targetDate").value;

    if (!targetDate) {
        alert("Please select a date and time.");
        return;
    }

    clearInterval(timerInterval); 

    timerInterval = setInterval(() => {
        const endDate = new Date(targetDate).getTime();
        const now = new Date().getTime();
        const diff = endDate - now;

        if (diff <= 0) {
            clearInterval(timerInterval);
            document.getElementById("message").innerText = "Time's Up!";
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days;
        document.getElementById("hours").innerText = hours;
        document.getElementById("minutes").innerText = minutes;
        document.getElementById("seconds").innerText = seconds;
    }, 1000);
});
