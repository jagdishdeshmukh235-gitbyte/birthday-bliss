/* ==========================================================
   Birthday Bliss
   Version 3.1 - Clean Stable Build
   Author: Jagdish Deshmukh
========================================================== */

// ==========================================================
// Dynamic Name
// ==========================================================

const personName = "Friend";
document.getElementById("personName").textContent = personName;


// ==========================================================
// Elements
// ==========================================================

const startBtn = document.getElementById("startBtn");

const musicModal = document.getElementById("musicModal");

const playMusicBtn = document.getElementById("playMusicBtn");

const skipMusicBtn = document.getElementById("skipMusicBtn");

const cakeSection = document.getElementById("cakeSection");

const blowBtn = document.getElementById("blowBtn");

const flames = document.querySelectorAll(".flame");

const welcomeContainer = document.querySelector(".container");


// ==========================================================
// Start Celebration
// ==========================================================

startBtn.addEventListener("click", startCelebration);

function startCelebration() {

    startBtn.innerHTML =
        `<i class="fa-solid fa-spinner fa-spin"></i> Loading...`;

    startBtn.disabled = true;

    setTimeout(() => {

        musicModal.style.display = "flex";

        startBtn.innerHTML =
            `Begin Celebration <i class="fa-solid fa-arrow-right"></i>`;

        startBtn.disabled = false;

    }, 1200);

}


// ==========================================================
// Music Buttons
// ==========================================================

playMusicBtn.addEventListener("click", showCakeSection);

skipMusicBtn.addEventListener("click", showCakeSection);

function showCakeSection() {

    musicModal.style.display = "none";

    welcomeContainer.style.display = "none";

    cakeSection.style.display = "flex";

}


// ==========================================================
// Blow Candles
// ==========================================================

blowBtn.addEventListener("click", blowCandles);

function blowCandles() {

    flames.forEach((candle) => {

        candle.classList.remove("flame");

    });

    blowBtn.innerHTML = "🎉 Wish Made!";

    blowBtn.disabled = true;

}


// ==========================================================
// Console
// ==========================================================

console.log("🎉 Birthday Bliss Version 3.1 Loaded Successfully ❤️");