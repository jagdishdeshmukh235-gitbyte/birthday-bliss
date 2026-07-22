/* ==========================================================
   Birthday Bliss
   Version 4.0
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

const wishSection = document.getElementById("wishSection");

const continueBtn = document.getElementById("continueBtn");

const bgMusic = document.getElementById("bgMusic");

const wishPersonName = document.getElementById("wishPersonName");

const welcomeContainer = document.querySelector(".container");


// ==========================================================
// Set Name
// ==========================================================

if (wishPersonName) {
    wishPersonName.textContent = personName;
}


// ==========================================================
// Welcome Button
// ==========================================================

startBtn.addEventListener("click", startCelebration);


// ==========================================================
// Start Celebration
// ==========================================================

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

playMusicBtn.addEventListener("click", () => {

    bgMusic.play().catch(error => {

        console.log("Music autoplay blocked:", error);

    });

    showCake();

});

skipMusicBtn.addEventListener("click", showCake);

function showCake() {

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

    launchConfetti();

    setTimeout(() => {

        cakeSection.style.display = "none";

        wishSection.style.display = "flex";

        if (typeof gsap !== "undefined") {

            gsap.from(".wish-card", {
                opacity: 0,
                y: 80,
                scale: 0.8,
                duration: 1.2,
                ease: "power3.out"
            });

        }

    }, 1500);

}


// ==========================================================
// Confetti
// ==========================================================

function launchConfetti() {

    if (typeof confetti !== "undefined") {

        confetti({
            particleCount: 180,
            spread: 120,
            origin: {
                y: 0.6
            }
        });

    }

}


// ==========================================================
// Continue Button
// ==========================================================

continueBtn.addEventListener("click", () => {

    wishSection.style.display = "none";

    const fireworksSection = document.getElementById("fireworksSection");

    fireworksSection.style.display = "flex";

    launchFireworks();

});


// ==========================================================
// Console
// ==========================================================

console.log("🎉 Birthday Bliss Version 4.0 Loaded Successfully ❤️");

/* ==========================================================
   Fireworks
========================================================== */

function launchFireworks(){

    const duration = 5000;

    const animationEnd = Date.now() + duration;

    (function frame(){

        confetti({

            particleCount:5,

            angle:60,

            spread:70,

            origin:{ x:0 }

        });

        confetti({

            particleCount:5,

            angle:120,

            spread:70,

            origin:{ x:1 }

        });

        if(Date.now() < animationEnd){

            requestAnimationFrame(frame);

        }

    })();

}
bgMusic.volume = 0.35;