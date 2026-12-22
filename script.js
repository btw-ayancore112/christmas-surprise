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


const giftContent = document.getElementById("giftExperienceContent");
const giftExperience = document.getElementById("giftExperience");

function openGift(number) {
    giftExperience.classList.add("active");
    giftContent.innerHTML = "";

    if (number === 0) {
        showGalaxy();
    }

    else if (number === 1) {
        showLetter();
    }

    else if (number === 2) {
        showMysteriousPlace();
    }
}

function closeGift() {
    giftExperience.classList.remove("active");
    giftContent.innerHTML = "";
}


function showGalaxy() {

    const content = document.getElementById("giftExperienceContent");

    content.innerHTML = `
        <div class="cosmic-world" id="cosmicWorld">

            <div class="cosmic-nebula"></div>
            <div class="cosmic-nebula nebula-two"></div>

            <div class="cosmic-heading">
                <span>WELCOME TO</span>
                <h1>Universe Inside</h1>
                <p>A little universe, filled with little wonders.</p>
            </div>

            <div class="cosmic-galaxy">

                <div class="orbit orbit-one"></div>
                <div class="orbit orbit-two"></div>
                <div class="orbit orbit-three"></div>

                <button class="cosmic-planet planet-one"
                    data-message="Somewhere in the universe, there is always a little magic.">
                    ✦
                </button>

                <button class="cosmic-planet planet-two"
                    data-message="Even the smallest stars can light up the darkest skies.">
                    ✧
                </button>

                <button class="cosmic-planet planet-three"
                    data-message="The universe is full of beautiful things waiting to be discovered.">
                    ★
                </button>

                <button class="cosmic-core" id="cosmicCore">
                    ✨
                </button>

            </div>

            <div class="cosmic-message" id="cosmicMessage">
                <p>THE UNIVERSE IS YOURS TO EXPLORE</p>
                <h2>Touch a little star.</h2>
            </div>

            <div class="cosmic-stars" id="cosmicStars"></div>

        </div>
    `;

    const stars = document.getElementById("cosmicStars");

    for (let i = 0; i < 150; i++) {
        const star = document.createElement("span");

        star.className = "cosmic-star";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 4 + "s";

        stars.appendChild(star);
    }

    const message = document.getElementById("cosmicMessage");

    document.querySelectorAll(".cosmic-planet").forEach(planet => {

        planet.addEventListener("click", () => {

            message.innerHTML = `
                <p>A LITTLE DISCOVERY ✨</p>
                <h2>${planet.dataset.message}</h2>
            `;

            message.classList.remove("cosmic-message-active");

            void message.offsetWidth;

            message.classList.add("cosmic-message-active");

        });

    });

    document.getElementById("cosmicCore").addEventListener("click", () => {

        message.innerHTML = `
            <p>THE UNIVERSE INSIDE</p>
            <h2>Some of the most beautiful things
            cannot be explained. They are simply felt.</h2>
        `;

        message.classList.add("cosmic-message-active");

    });

    const world = document.getElementById("cosmicWorld");

    world.addEventListener("mousemove", e => {

        const x = (e.clientX / window.innerWidth - 0.5) * 15;
        const y = (e.clientY / window.innerHeight - 0.5) * 15;

        world.style.setProperty("--move-x", x + "px");
        world.style.setProperty("--move-y", y + "px");

    });

}


function showLetter() {
    giftContent.innerHTML = `
        <div class="magic-letter">
            <h2>💌 A Letter From Christmas</h2>
            <p>
                Dear You,
                <br><br>
                Not every beautiful thing needs to be wrapped
                in ribbons. Sometimes, the best gifts are
                little moments, unexpected happiness and
                memories that stay.
                <br><br>
                May this Christmas leave you with a thousand
                reasons to smile.
                <br><br>
                With warm wishes,<br>
                Ayan ✨
            </p>
        </div>
    `;

    createMagicStars();
}

function showPortal() {
    giftContent.innerHTML = `
        <h1>A Door to Somewhere...</h1>
        <p>Somewhere beyond the ordinary.</p>
        <div class="portal"></div>
        <button onclick="enterPortal()"
        style="padding:13px 25px;border-radius:30px;
        border:none;background:#ffd46e;color:#451b62;
        font-size:16px;cursor:pointer;">
            Enter the Unknown ✨
        </button>
    `;
}

function enterPortal() {
    giftContent.innerHTML = `
        <div class="portal-world">
            <h1>Welcome to a Little Christmas Magic ❄️</h1>
            <p style="font-size:19px;color:#fff;">
                May the world always surprise you
                in the most beautiful ways.
            </p>
            <div style="font-size:55px;margin:20px;">
                🌌 ❄️ ⭐ 🎄
            </div>
            <p>You found the magic. Merry Christmas!</p>
        </div>
    `;
}

function createMagicStars() {
    for (let i = 0; i < 35; i++) {
        const star = document.createElement("span");
        star.className = "magic-star";
        star.innerHTML = "✦";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = (40 + Math.random() * 50) + "%";
        star.style.animationDelay = Math.random() * 2 + "s";

        giftExperience.appendChild(star);

        setTimeout(() => star.remove(), 3500);
    }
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

/* ===== INTERACTIVE UNIVERSE ===== */

const universeScene = document.getElementById("universeScene");
const universeCanvas = document.getElementById("universeCanvas");
const universeCtx = universeCanvas.getContext("2d");

let universeStars = [];
let universeAnimationStarted = false;

function resizeUniverse() {
    universeCanvas.width = window.innerWidth;
    universeCanvas.height = window.innerHeight;

    universeStars = Array.from({ length: 450 }, () => ({
        x: Math.random() * universeCanvas.width,
        y: Math.random() * universeCanvas.height,
        size: Math.random() * 1.8 + 0.3,
        speed: Math.random() * 0.35 + 0.08
    }));
}

function animateUniverse() {
    universeCtx.clearRect(
        0, 0,
        universeCanvas.width,
        universeCanvas.height
    );

    universeStars.forEach(star => {
        star.y -= star.speed;

        if (star.y < 0) {
            star.y = universeCanvas.height;
            star.x = Math.random() * universeCanvas.width;
        }

        universeCtx.beginPath();
        universeCtx.arc(
            star.x, star.y,
            star.size, 0, Math.PI * 2
        );

        universeCtx.fillStyle = "rgba(235,220,255,0.85)";
        universeCtx.fill();
    });

    requestAnimationFrame(animateUniverse);
}

function showMysteriousPlace() {
    universeScene.style.display = "block";

    if (!universeAnimationStarted) {
        resizeUniverse();
        animateUniverse();
        universeAnimationStarted = true;
    }

    document.getElementById("placeReveal").classList.remove("show");
    document.getElementById("universeContent").style.display = "flex";
}

window.addEventListener("resize", () => {
    if (universeAnimationStarted) resizeUniverse();
});

/* ENTER PORTAL */

document.getElementById("portalContainer").addEventListener("click", () => {

    const portal = document.querySelector(".portal-ring");
    const content = document.getElementById("universeContent");
    const place = document.getElementById("placeReveal");

    portal.style.transform = "scale(15)";
    portal.style.opacity = "0";

    setTimeout(() => {
        content.style.display = "none";
        place.classList.add("show");
    }, 1100);

});

/* RETURN TO UNIVERSE */

document.getElementById("returnUniverse").addEventListener("click", () => {

    document.getElementById("placeReveal").classList.remove("show");

    setTimeout(() => {
        document.getElementById("universeContent").style.display = "flex";

        const portal = document.querySelector(".portal-ring");
        portal.style.transition = "none";
        portal.style.transform = "scale(1)";
        portal.style.opacity = "1";

        setTimeout(() => {
            portal.style.transition = "transform 1.2s";
        }, 50);

    }, 1500);

});
/* CLOSE UNIVERSE AND RETURN HOME */

document.getElementById("closeUniverse").addEventListener("click", () => {

    const scene = document.getElementById("universeScene");

    scene.style.display = "none";

    // Reset portal for the next visit
    document.getElementById("placeReveal").classList.remove("show");

    document.getElementById("universeContent").style.display = "flex";

    const portal = document.querySelector(".portal-ring");

    portal.style.transition = "none";
    portal.style.transform = "scale(1)";
    portal.style.opacity = "1";

    setTimeout(() => {
        portal.style.transition = "transform 1.2s";
    }, 50);

});