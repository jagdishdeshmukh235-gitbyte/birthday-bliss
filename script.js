/* ==========================================================
   Birthday Bliss
   JavaScript Part-1
========================================================== */

// ==========================================================
// Dynamic Name
// ==========================================================

// Default Name
const personName = "Friend";

// Set Name
document.getElementById("personName").textContent = personName;


// ==========================================================
// Welcome Button
// ==========================================================

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", startCelebration);


// ==========================================================
// Function
// ==========================================================

function startCelebration(){

    startBtn.innerHTML =
    `<i class="fa-solid fa-spinner fa-spin"></i> Loading...`;

    startBtn.disabled = true;

    setTimeout(()=>{

        alert(
`🎉 Welcome to Birthday Bliss!

Next Version will include:

🎵 Music

🎂 Cake

🎊 Confetti

🎆 Fireworks

Let's Celebrate!`
        );

        startBtn.innerHTML =
        `Begin Celebration <i class="fa-solid fa-arrow-right"></i>`;

        startBtn.disabled = false;

    },1800);

}


// ==========================================================
// Console Message
// ==========================================================

console.log("Birthday Bliss Loaded Successfully ❤️");

/* ==========================================
   MUSIC MODAL
========================================== */

const musicModal = document.getElementById("musicModal");

const playMusicBtn = document.getElementById("playMusicBtn");

const skipMusicBtn = document.getElementById("skipMusicBtn");

function startCelebration(){

    startBtn.innerHTML =
    `<i class="fa-solid fa-spinner fa-spin"></i> Loading...`;

    startBtn.disabled = true;

    setTimeout(()=>{

        musicModal.style.display="flex";

        startBtn.innerHTML =
        `Begin Celebration <i class="fa-solid fa-arrow-right"></i>`;

        startBtn.disabled=false;

    },1200);

}

playMusicBtn.addEventListener("click",()=>{

    musicModal.style.display="none";

    alert("🎵 Music feature will be added in Part-3.");

});

skipMusicBtn.addEventListener("click",()=>{

    musicModal.style.display="none";

    alert("🎂 Welcome! Cake screen will be added in Part-3.");

});
/* ==========================================
   Cake Celebration
========================================== */

const cakeSection=document.getElementById("cakeSection");

const blowBtn=document.getElementById("blowBtn");

const flames=document.querySelectorAll(".flame");

playMusicBtn.addEventListener("click",()=>{

    musicModal.style.display="none";

    document.querySelector(".container").style.display="none";

    cakeSection.style.display="flex";

});

skipMusicBtn.addEventListener("click",()=>{

    musicModal.style.display="none";

    document.querySelector(".container").style.display="none";

    cakeSection.style.display="flex";

});

blowBtn.addEventListener("click",()=>{

    flames.forEach(candle=>{

        candle.classList.remove("flame");

    });

    blowBtn.innerHTML="🎉 Wish Made!";
});