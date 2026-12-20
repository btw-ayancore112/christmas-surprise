// FIRST CHRISTMAS SURPRISE

function openSurprise() {

    const message = document.getElementById("surprise-message");

    if (message.style.display === "block") {

        message.style.display = "none";

    } else {

        message.style.display = "block";

    }

}


// CHRISTMAS GIFTS

function openGift(number) {

    const messages = [

        "🍫 A little sweetness to make your Christmas special!",

        "🧸 May you always keep your inner child happy!",

        "🎄 Wishing you a Christmas as beautiful as you are!"

    ];

    document.getElementById("gift-message").innerHTML =
        messages[number];

}


// CHRISTMAS ENVELOPE

function openLetter() {

    const scene = document.getElementById("envelope-scene");

    const hint = document.getElementById("envelope-hint");

    scene.classList.toggle("open");

    if (scene.classList.contains("open")) {

        hint.innerHTML = "A little message, just for you ❤️";

        setTimeout(function() {

            document.getElementById("christmas-letter")
                .scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

        }, 500);

    } else {

        hint.innerHTML = "Tap the envelope to open your letter 💌";

    }

}


// CHRISTMAS SNOWFALL

function createSnowflake() {

    const snow = document.createElement("div");

    snow.classList.add("snowflake");

    snow.innerHTML = "❄";

    snow.style.left = Math.random() * 100 + "vw";

    snow.style.fontSize =
        Math.random() * 12 + 10 + "px";

    snow.style.opacity =
        Math.random() * 0.7 + 0.3;

    const duration = Math.random() * 5 + 5;

    snow.style.animationDuration = duration + "s";

    document.getElementById("snow-container").appendChild(snow);

    setTimeout(function() {

        snow.remove();

    }, duration * 1000);

}


// CREATE SNOW CONTINUOUSLY

setInterval(createSnowflake, 180);
const music = document.getElementById("christmasMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", () => {

    if (music.paused) {
        music.play();
        musicButton.innerHTML = "⏸ Pause Christmas Music";
    } else {
        music.pause();
        musicButton.innerHTML = "🎵 Play Christmas Music";
    }

});