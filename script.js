/* ==========================================================
   Birthday Bliss
   Version 4.0
========================================================== */

// ==========================================================
// Dynamic Name
// ==========================================================

const params = new URLSearchParams(window.location.search);

const personName = (params.get("name") || "").trim() || "Friend";
// Welcome Screen
document.getElementById("personName").textContent = personName;

// Wish Card
document.getElementById("wishPersonName").textContent = personName;

// Final Screen
document.getElementById("finalName").textContent = personName + " ❤️";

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

const typewriter = document.getElementById("typewriter");

const petals = document.getElementById("petals");

const balloons=document.getElementById("balloons");

const giftBox=document.getElementById("giftBox");

const giftMessage = document.getElementById("giftMessage");

const finalScreen=document.getElementById("finalScreen");

const finalName=document.getElementById("finalName");

const musicToggle=document.getElementById("musicToggle");

const musicRestart=document.getElementById("musicRestart");

const gallery=document.getElementById("memoryGallery");

const galleryImage=document.getElementById("galleryImage");

const galleryCaption=document.getElementById("galleryCaption");

const progressBar = document.getElementById("memoryProgress");

const memoryCount = document.getElementById("memoryCount");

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
        startTypewriter();
        startPetals();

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

    clearInterval(petalInterval);
    
    petals.innerHTML = "";

    wishSection.style.display = "none";

    const fireworksSection = document.getElementById("fireworksSection");

    fireworksSection.style.display = "flex";

    launchFireworks();
    startBalloons();

    // 🎁 Show Gift Box after 3 sec
    setTimeout(() => {

        giftBox.classList.add("show");

    },3000);

});


// ==========================================================
// Console
// ==========================================================

console.log("🎉 Birthday Bliss Version 4.0 Loaded Successfully ❤️");

/* ==========================================================
   Premium Fireworks
========================================================== */

function launchFireworks() {

    const duration = 6000;
    const animationEnd = Date.now() + duration;

    (function frame() {

        confetti({
            particleCount: 25,
            angle: 60,
            spread: 90,
            origin: {
                x: Math.random() * 0.3,
                y: Math.random() * 0.6
            }
        });

        confetti({
            particleCount: 25,
            angle: 120,
            spread: 90,
            origin: {
                x: 0.7 + Math.random() * 0.3,
                y: Math.random() * 0.6
            }
        });

        confetti({
            particleCount: 35,
            spread: 150,
            startVelocity: 45,
            origin: {
                x: Math.random(),
                y: Math.random() * 0.5
            }
        });

        if (Date.now() < animationEnd) {
            requestAnimationFrame(frame);
        }

    })();

}
bgMusic.volume = 0.35;

/* ==========================================================
   Typewriter Effect
========================================================== */

const birthdayMessage =
`Happy Birthday ${personName}! ❤️

May your life always be filled with
happiness, success and endless smiles.

May all your dreams come true.

Enjoy your special day! 🎂🎉`;

function startTypewriter() {

    let index = 0;

    typewriter.innerHTML = "";

    const timer = setInterval(() => {

        if (index < birthdayMessage.length) {

            const char = birthdayMessage.charAt(index);

            if (char === "\n") {

                typewriter.innerHTML += "<br>";

            } else {

                typewriter.innerHTML += char;

            }

            index++;

        } else {

            clearInterval(timer);

        }

    }, 45);

}
/* ==========================================================
   Version 4.4
   Floating Flower Petals
========================================================== */

let petalInterval;

function startPetals(){

    if(petalInterval) return;

    petalInterval = setInterval(()=>{

        const petal=document.createElement("span");

        petal.className="petal";

        petal.innerHTML="🌸";

        petal.style.left=Math.random()*100+"%";

        petal.style.fontSize=(18+Math.random()*18)+"px";

        petal.style.animationDuration=(5+Math.random()*4)+"s";

        petals.appendChild(petal);

        setTimeout(()=>{

            petal.remove();

        },9000);

    },300);

}
/* ==========================================================
   Balloons
========================================================== */

let balloonInterval;

function startBalloons(){

    if(balloonInterval) return;

    const emojis=["🎈","🎈","🎈","🎈","🎈"];

    balloonInterval=setInterval(()=>{

        const balloon=document.createElement("span");

        balloon.className="balloon";

        balloon.innerHTML=
        emojis[Math.floor(Math.random()*emojis.length)];

        balloon.style.left=Math.random()*100+"%";

        balloon.style.animationDuration=
        (6+Math.random()*4)+"s";

        balloons.appendChild(balloon);

        setTimeout(()=>{

            balloon.remove();

        },10000);

    },450);

}
/* ==========================================================
   Gift Box Click
========================================================== */

/* ==========================================================
   Gift Box Click
========================================================== */

giftBox.addEventListener("click", () => {

    // Gift Box Animation
    giftBox.style.transform =
        "translateX(-50%) scale(0.8) rotate(-15deg)";

    // Show Gift Message
    giftMessage.classList.add("show");

    // Heart Explosion
    for (let i = 0; i < 25; i++) {

        confetti({
            particleCount: 1,
            shapes: ["heart"],
            spread: 360,
            startVelocity: 25,
            origin: {
                x: 0.5,
                y: 0.8
            }
        });

    }

});
function fadeMusic(){

    const fade = setInterval(() => {

        if(bgMusic.volume > 0.05){

            bgMusic.volume -= 0.05;

        }else{

            bgMusic.pause();

            bgMusic.volume = 1;

            musicToggle.innerHTML = "🔇";

            clearInterval(fade);

        }

    },200);

}
/* ==========================================================
   Golden Sparkles
========================================================== */

let sparkleInterval;

function startGoldenSparkles() {

    sparkleInterval = setInterval(() => {

        confetti({

            particleCount: 2,

            spread: 360,

            startVelocity: 12,

            ticks: 200,

            origin: {

                x: Math.random(),

                y: Math.random()

            }

        });

    }, 250);
    function stopGoldenSparkles(){

    clearInterval(sparkleInterval);

}

    setTimeout(() => {

        clearInterval(sparkleInterval);

    }, 8000);

}
const heartsContainer=document.getElementById("floatingHearts");

let heartInterval;

function startFloatingHearts(){

    if(heartInterval) return;

    const emojis=["❤️","💖","💕","💗","💝"];

    heartInterval=setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

        heart.style.left=Math.random()*100+"%";

        heart.style.animationDuration=(6+Math.random()*5)+"s";

        heart.style.fontSize=(18+Math.random()*24)+"px";

        heartsContainer.appendChild(heart);

        setTimeout(()=>heart.remove(),11000);

    },500);

}
function stopFloatingHearts(){

    clearInterval(heartInterval);

    heartInterval = null;

    heartsContainer.innerHTML = "";

}
const mouseGlow=document.getElementById("mouseGlow");

document.addEventListener("mousemove",(e)=>{

    if(finalScreen.style.display==="flex"){

        mouseGlow.style.opacity="1";

        mouseGlow.style.left=e.clientX+"px";

        mouseGlow.style.top=e.clientY+"px";

    }

});
let glowTimer;

document.addEventListener("mousemove",(e)=>{

    if(finalScreen.style.display==="flex"){

        mouseGlow.style.opacity="1";

        mouseGlow.style.left=e.clientX+"px";

        mouseGlow.style.top=e.clientY+"px";

        clearTimeout(glowTimer);

        glowTimer=setTimeout(()=>{

            mouseGlow.style.opacity="0";

        },1200);

    }

});
musicToggle.addEventListener("click", () => {

    bgMusic.muted = !bgMusic.muted;

    musicToggle.innerHTML = bgMusic.muted ? "🔇" : "🔊";

});
musicRestart.addEventListener("click", () => {

    bgMusic.currentTime = 0;

    bgMusic.muted = false;

    musicToggle.innerHTML = "🔊";

    bgMusic.play();

});
document.addEventListener("visibilitychange",()=>{

    if(document.hidden){

        bgMusic.pause();

    }else{

        if(!bgMusic.muted){

            bgMusic.play().catch(()=>{});

        }

    }

});
const memories=[
    

{

image:"assets/images/photo1.jpg",

caption:"The day that brought endless smiles ❤️"

},

{

image:"assets/images/photo2.jpg",

caption:"A memory we'll cherish forever ✨"

},

{

image:"assets/images/photo3.jpg",

caption:"Happiness looks beautiful on you 😊"

},

{

image:"assets/images/photo4.jpg",

caption:"Every picture tells a story 💖"

},

{

image:"assets/images/photo5.jpg",

caption:"Wishing you endless happiness 🎂"

}
];
memories.forEach(memory => {

    const img = new Image();

    img.src = memory.image;

});
let galleryIndex=0;
function startMemoryGallery(){

    galleryIndex = 0;

    gallery.style.display = "flex";

    showMemory();

}
function showMemory() {

    galleryImage.style.opacity = 0;

    setTimeout(() => {

        galleryImage.src = memories[galleryIndex].image;

        galleryCaption.textContent =
            memories[galleryIndex].caption;

        memoryCount.textContent =
            `${galleryIndex + 1} / ${memories.length}`;

        progressBar.style.width =
            `${((galleryIndex + 1) / memories.length) * 100}%`;

        galleryImage.onload = () => {
            galleryImage.style.opacity = 1;
        };

        if (galleryIndex === memories.length - 1) {

            setTimeout(() => {

                gallery.style.display = "none";
                finalScreen.style.display = "flex";

                startGoldenSparkles();
                startFloatingHearts();

            }, 3500);

            return;
        }

        setTimeout(() => {

            galleryIndex++;
            showMemory();

        }, 3500);

    }, 300);

}
/* ==========================================
   Premium Loader
========================================== */

const loader = document.getElementById("loader");
const loaderProgress = document.getElementById("loaderProgress");

function startLoader(){

    let progress = 0;

    const timer = setInterval(() => {

        progress++;

        loaderProgress.style.width = progress + "%";

        if(progress >= 100){

            clearInterval(timer);

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            },800);

        }

    },20);

}

window.addEventListener("load", startLoader);
const continueGallery =
document.getElementById("continueGallery");

continueGallery.addEventListener("click",()=>{

    giftMessage.classList.remove("show");

    const fireworksSection =
    document.getElementById("fireworksSection");

    // fadeMusic();

    fireworksSection.style.display="none";

    startMemoryGallery();

});