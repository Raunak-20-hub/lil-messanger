/* ==========================================
   NAME SYSTEM
========================================== */

const nameInput =
    document.getElementById("nameInput");

const beginBtn =
    document.getElementById("beginBtn");

const welcomeScreen =
    document.getElementById("welcomeScreen");

const mainContent =
    document.getElementById("mainContent");


beginBtn.addEventListener("click", function () {

    const name =
        nameInput.value.trim();


    if (name === "") {

        nameInput.style.borderColor =
            "#d85d8d";

        nameInput.placeholder =
            "Please enter your name 🌸";

        return;
    }


    /*
       Put her name everywhere.
    */

    document.getElementById("heroName")
        .textContent = name;

    document.getElementById("name1")
        .textContent = name;

    document.getElementById("name2")
        .textContent = name;

    document.getElementById("name3")
        .textContent = name;


    /*
       Hide welcome screen.
    */

    welcomeScreen.style.display =
        "none";


    /*
       Show website.
    */

    mainContent.classList.remove(
        "hidden"
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    createHearts(15);

});



/* ==========================================
   ENTER KEY
========================================== */

nameInput.addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {

            beginBtn.click();

        }

    }
);



/* ==========================================
   READ HEART BUTTON
========================================== */

const heartBtn =
    document.getElementById("heartBtn");


heartBtn.addEventListener(
    "click",
    function() {

        document
            .getElementById("letterSection")
            .scrollIntoView({
                behavior: "smooth"
            });


        createHearts(10);

    }
);



/* ==========================================
   PANDA MESSAGES
========================================== */

const pandaBtn =
    document.getElementById("pandaBtn");

const pandaMessage =
    document.getElementById("pandaMessage");


const pandaMessages = [

    "🐼 Panda says: A genuine apology doesn't need excuses. It just needs honesty. 🌸",

    "🐼 Panda says: It's okay if forgiveness takes time. Good things shouldn't be rushed. 🤍",

    "🐼 Panda says: Sometimes the first step toward fixing a friendship is simply saying 'I'm sorry.' 💗",

    "🐼 Panda says: Don't promise perfection. Promise that you'll try to do better. 🌱",

    "🐼 Panda says: No pressure. No forcing. Just one honest conversation. 🌷",

    "🐼 Panda says: If the friendship matters, show it through your actions too. 🤝"

];


let pandaIndex = 0;


pandaBtn.addEventListener(
    "click",
    function() {

        pandaMessage.style.opacity =
            "0";


        setTimeout(function() {

            pandaMessage.textContent =
                pandaMessages[pandaIndex];


            pandaMessage.style.opacity =
                "1";


            pandaIndex++;


            if (
                pandaIndex >=
                pandaMessages.length
            ) {

                pandaIndex = 0;

            }

        }, 250);


        createHearts(5);

    }
);



/* ==========================================
   MEMORY
========================================== */

const memoryBtn =
    document.getElementById("memoryBtn");

const memoryReveal =
    document.getElementById("memoryReveal");


memoryBtn.addEventListener(
    "click",
    function() {

        memoryReveal.classList.toggle(
            "show"
        );


        if (
            memoryReveal.classList.contains(
                "show"
            )
        ) {

            memoryBtn.textContent =
                "💗 Hide This";

        } else {

            memoryBtn.textContent =
                "✨ There's Something More";

        }

    }
);



/* ==========================================
   YES BUTTON
========================================== */

const yesBtn =
    document.getElementById("yesBtn");

const answer =
    document.getElementById("answer");


yesBtn.addEventListener(
    "click",
    function() {

        answer.innerHTML =
            "🌸 Thank you. Let's take it slowly, talk honestly, and try to make our friendship better. 🤍";


        createConfetti();

        createHearts(20);

    }
);



/* ==========================================
   NEED TIME BUTTON
========================================== */

const timeBtn =
    document.getElementById("timeBtn");


timeBtn.addEventListener(
    "click",
    function() {

        answer.innerHTML =
            "💭 That's okay. You don't have to decide anything right now. Take whatever time you need. 🌷";

    }
);



/* ==========================================
   DARK / LIGHT MODE
========================================== */

const themeBtn =
    document.getElementById("themeBtn");


themeBtn.addEventListener(
    "click",
    function() {

        document.body.classList.toggle(
            "dark"
        );


        if (
            document.body.classList.contains(
                "dark"
            )
        ) {

            themeBtn.textContent =
                "☀️";

            localStorage.setItem(
                "theme",
                "dark"
            );

        } else {

            themeBtn.textContent =
                "🌙";

            localStorage.setItem(
                "theme",
                "light"
            );

        }

    }
);



/* ==========================================
   LOAD SAVED THEME
========================================== */

const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add(
        "dark"
    );

    themeBtn.textContent =
        "☀️";

}



/* ==========================================
   HEART ANIMATION
========================================== */

function createHearts(amount) {

    const symbols = [
        "♡",
        "♥",
        "💗",
        "💕",
        "🌸",
        "✨"
    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const heart =
            document.createElement("div");


        heart.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        heart.style.position =
            "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom =
            "-30px";

        heart.style.fontSize =
            (18 +
            Math.random() * 22) +
            "px";

        heart.style.zIndex =
            "9999";

        heart.style.pointerEvents =
            "none";


        document.body.appendChild(
            heart
        );


        const animation =
            heart.animate(

                [
                    {
                        transform:
                            "translateY(0) scale(1) rotate(0deg)",

                        opacity: 1
                    },

                    {
                        transform:
                            "translateY(-500px) scale(1.5) rotate(360deg)",

                        opacity: 0
                    }
                ],

                {
                    duration:
                        1800 +
                        Math.random() * 1500,

                    easing:
                        "ease-out"
                }

            );


        animation.onfinish =
            function() {

                heart.remove();

            };

    }

}



/* ==========================================
   CONFETTI
========================================== */

function createConfetti() {

    const symbols = [

        "🌸",
        "💗",
        "💕",
        "🐼",
        "✨",
        "♡",
        "🌷"

    ];


    for (
        let i = 0;
        i < 55;
        i++
    ) {

        const piece =
            document.createElement("div");


        piece.className =
            "confetti";


        piece.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        piece.style.left =
            Math.random() * 100 +
            "vw";


        piece.style.animationDuration =
            (2 +
            Math.random() * 2) +
            "s";


        piece.style.animationDelay =
            Math.random() * .7 +
            "s";


        document.body.appendChild(
            piece
        );


        setTimeout(
            function() {

                piece.remove();

            },
            4500
        );

    }

}



/* ==========================================
   SOUND
========================================== */

const soundBtn =
    document.getElementById("soundBtn");


let soundEnabled = false;

let audioContext = null;


soundBtn.addEventListener(
    "click",
    function() {

        if (!audioContext) {

            audioContext =
                new (
                    window.AudioContext ||
                    window.webkitAudioContext
                )();

        }


        soundEnabled =
            !soundEnabled;


        if (soundEnabled) {

            soundBtn.textContent =
                "🎵";

            playSound();

        } else {

            soundBtn.textContent =
                "🔇";

        }

    }
);



/* ==========================================
   SOFT SOUND
========================================== */

function playSound() {

    if (!audioContext) return;


    const oscillator =
        audioContext
            .createOscillator();


    const gain =
        audioContext.createGain();


    oscillator.type =
        "sine";


    oscillator.frequency.setValueAtTime(
        523.25,
        audioContext.currentTime
    );


    gain.gain.setValueAtTime(
        .001,
        audioContext.currentTime
    );


    gain.gain.exponentialRampToValueAtTime(
        .07,
        audioContext.currentTime + .05
    );


    gain.gain.exponentialRampToValueAtTime(
        .001,
        audioContext.currentTime + .8
    );


    oscillator.connect(gain);

    gain.connect(
        audioContext.destination
    );


    oscillator.start();


    oscillator.stop(
        audioContext.currentTime + .8
    );

}



/* ==========================================
   BUTTON CLICK EFFECT
========================================== */

document
    .querySelectorAll("button")
    .forEach(
        function(button) {

            button.addEventListener(
                "click",
                function() {

                    this.style.transform =
                        "scale(.96)";


                    setTimeout(
                        () => {

                            this.style.transform =
                                "";

                        },
                        120
                    );

                }
            );

        }
    );
