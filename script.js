/* ==========================================
   BIRTHDAY WEBSITE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* ==========================================
       CONFETTI
    ========================================== */

    function createConfetti(amount) {

        const container =
            document.getElementById("confetti-container");

        if (!container) return;

        for (let i = 0; i < amount; i++) {

            const confetti =
                document.createElement("div");

            confetti.classList.add("confetti");

            confetti.style.left =
                Math.random() * 100 + "vw";

            const size =
                Math.random() * 8 + 5;

            confetti.style.width =
                size + "px";

            confetti.style.height =
                size * 1.5 + "px";

            confetti.style.animationDuration =
                Math.random() * 3 + 2 + "s";

            confetti.style.animationDelay =
                Math.random() * 1.5 + "s";

            if (Math.random() > 0.5) {
                confetti.style.borderRadius = "50%";
            }

            container.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 6000);
        }
    }


    /* ==========================================
       CELEBRATE BUTTON
    ========================================== */

    const celebrateBtn =
        document.getElementById("celebrateBtn");

    if (celebrateBtn) {

        celebrateBtn.addEventListener("click", function () {

            createConfetti(120);

            setTimeout(() => {

                const memories =
                    document.querySelector(".memories");

                if (memories) {

                    memories.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }, 500);

        });
    }


    /* ==========================================
       MESSAGE BUTTON ❤️
    ========================================== */

    const messageBtn =
        document.getElementById("messageBtn");

    const hiddenMessage =
        document.getElementById("hiddenMessage");


    if (messageBtn && hiddenMessage) {

        messageBtn.addEventListener("click", function () {

            hiddenMessage.classList.toggle("show");

            if (hiddenMessage.classList.contains("show")) {

                messageBtn.innerHTML =
                    "💖 Hide My Message";

                createConfetti(80);

            } else {

                messageBtn.innerHTML =
                    "💌 Open My Message";

            }

        });

    }


    /* ==========================================
       GIFT BOX 🎁
    ========================================== */

    const giftBox =
        document.getElementById("giftBox");

    const giftMessage =
        document.getElementById("giftMessage");


    if (giftBox && giftMessage) {

        giftBox.addEventListener("click", function () {

            giftBox.classList.toggle("open");

            if (giftBox.classList.contains("open")) {

                giftMessage.classList.add("show");

                createConfetti(100);

            } else {

                giftMessage.classList.remove("show");

            }

        });

    }


    /* ==========================================
       MUSIC BUTTON
    ========================================== */

    const musicBtn =
        document.getElementById("musicBtn");

    let musicPlaying = false;

    let audio = null;


    if (musicBtn) {

        musicBtn.addEventListener("click", function () {

            if (!audio) {

                alert(
                    "🎵 Add your birthday song first!"
                );

                return;
            }

            if (!musicPlaying) {

                audio.play();

                musicPlaying = true;

                musicBtn.innerHTML =
                    "🔊 Music On";

            } else {

                audio.pause();

                musicPlaying = false;

                musicBtn.innerHTML =
                    "🎵 Music";

            }

        });

    }


    /* ==========================================
       LITTLE HEARTS ❤️
    ========================================== */

    document.addEventListener("click", function (event) {

        if (
            event.target.tagName === "BUTTON" ||
            event.target.closest(".gift")
        ) {
            return;
        }

        const heart =
            document.createElement("div");

        heart.innerHTML = "💖";

        heart.style.position = "fixed";

        heart.style.left =
            event.clientX + "px";

        heart.style.top =
            event.clientY + "px";

        heart.style.pointerEvents = "none";

        heart.style.fontSize = "20px";

        heart.style.zIndex = "9999";

        heart.style.animation =
            "heartClick 1s ease forwards";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);

    });


    /* ==========================================
       HEART ANIMATION
    ========================================== */

    const style =
        document.createElement("style");

    style.innerHTML = `

        @keyframes heartClick {

            0% {
                transform:
                    translate(-50%, -50%)
                    scale(0.5);
                opacity: 1;
            }

            100% {
                transform:
                    translate(-50%, -100px)
                    scale(1.5);
                opacity: 0;
            }

        }

    `;

    document.head.appendChild(style);


    /* ==========================================
       AUTO CONFETTI
    ========================================== */

    setTimeout(() => {
        createConfetti(50);
    }, 1000);


    console.log(
        "🎂 Birthday website JavaScript loaded successfully! 💖"
    );

});

/* ==========================================
   BIRTHDAY CAKE INTRO 🎂
========================================== */

const birthdayIntro =
    document.getElementById("birthdayIntro");

const blowButton =
    document.getElementById("blowButton");

const countdownText =
    document.getElementById("countdownText");

const blowText =
    document.getElementById("blowText");

const candles =
    document.querySelectorAll(".intro-candle");


let countdownStarted = false;


if (blowButton) {

    blowButton.addEventListener("click", function () {

        if (countdownStarted) return;

        countdownStarted = true;

        blowButton.style.display = "none";

        blowText.innerHTML =
            "✨ Make your wish... ✨";


        let count = 3;

        countdownText.innerHTML = count;


        const countdown =
            setInterval(function () {

                count--;

                if (count > 0) {

                    countdownText.innerHTML = count;

                } else {

                    clearInterval(countdown);

                    countdownText.innerHTML = "💨";

                    blowText.innerHTML =
                        "🎉 Candles blown! 🎉";


                    /* Blow out candles */

                    candles.forEach(function (candle, index) {

                        setTimeout(function () {

                            candle.classList.add("candle-blown");

                        }, index * 150);

                    });


                    /* Confetti */

                    if (typeof createConfetti === "function") {
                        createConfetti(180);
                    }


                    /* Show birthday website */

                    setTimeout(function () {

                        birthdayIntro.classList.add("hide-intro");

                    }, 1500);

                }

            }, 1000);

    });

}


/* ==========================================
   🌸 OPENING SCREEN
========================================== */

const welcomeScreen =
    document.getElementById("welcomeScreen");

const startSurpriseBtn =
    document.getElementById("startSurpriseBtn");


if (startSurpriseBtn && welcomeScreen) {

    startSurpriseBtn.addEventListener("click", function () {

        /* Little confetti */

        if (typeof createConfetti === "function") {
            createConfetti(50);
        }

        /* Hide opening screen */

        welcomeScreen.classList.add("hide-welcome");

    });

}



/* ==========================================
   🎬 CINEMATIC FINAL VIDEO
========================================== */

const cinematicVideo =
    document.getElementById("cinematicVideo");

const finalVideo =
    document.getElementById("finalVideo");

const closeVideo =
    document.getElementById("closeVideo");

const giftBox =
    document.getElementById("giftBox");


/* ==========================================
   🎁 CLICK GIFT → OPEN CINEMATIC VIDEO
========================================== */

if (giftBox && cinematicVideo && finalVideo) {

    giftBox.addEventListener("click", function () {

        /* Open full-screen video */

        cinematicVideo.classList.add("show");

        /* Prevent page scrolling */

        document.body.style.overflow = "hidden";

        /* Start video */

        finalVideo.currentTime = 0;

        finalVideo.play().catch(function(error) {

            console.log(
                "Video autoplay was blocked:",
                error
            );

        });

        /* Celebration */

        if (typeof createConfetti === "function") {

            createConfetti(120);

        }

    });

}


/* ==========================================
   🎬 VIDEO FINISHED
========================================== */

if (finalVideo) {

    finalVideo.addEventListener("ended", function () {

        /*
           Video finishes.
           Show your existing cute message.
        */

        const giftMessage =
            document.getElementById("giftMessage");

        if (giftMessage) {

            giftMessage.classList.add("show");

        }

        /*
           Small delay before message appears
        */

        setTimeout(function () {

            createConfetti(100);

        }, 300);

    });

}


/* ==========================================
   ✕ CLOSE VIDEO
========================================== */

if (closeVideo) {

    closeVideo.addEventListener("click", function () {

        cinematicVideo.classList.remove("show");

        finalVideo.pause();

        document.body.style.overflow = "";

    });

}