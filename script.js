const coutdownDate = new Date("february 25, 2026 11:30:00").getTime();

const daysEl = document.querySelectorAll(".card ul")[0];
const hoursEl = document.querySelectorAll(".card ul")[1];
const minsEl = document.querySelectorAll(".card ul")[2];
const secsEl = document.querySelectorAll(".card ul")[3];

const intervalId = setInterval(() => {
    const now = new Date().getTime();
    const timeLeft = coutdownDate - now;

    if (timeLeft < 0){
        clearInterval(intervalId);
        daysEl.innerText = "00"
        hoursEl.innerText = "00"
        minsEl.innerText = "00"
        secsEl.innerText = "00"
        return;
    }

    const days = Math.floor(timeLeft / (1000* 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000* 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000* 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000* 60)) / 1000);

    daysEl.innerText = days < 10 ? "0" + days : days;
    hoursEl.innerText = hours < 10 ? "0" + hours : hours;
    minsEl.innerText = minutes < 10 ? "0" + minutes : minutes;
    secsEl.innerText = seconds < 10 ? "0" + seconds : seconds;

}, 1000);