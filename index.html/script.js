
// =================================
// CHRISTMAS SNOW EFFECT ❄️
// =================================

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width;
let height;
let snowflakes = [];

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);


// Create snowflakes

for (let i = 0; i < 140; i++) {
    snowflakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 1.5 + 0.5,
        wind: Math.random() * 0.7 - 0.35,
        opacity: Math.random() * 0.6 + 0.3
    });
}


// Animate snow

function animateSnow() {

    ctx.clearRect(0, 0, width, height);

    snowflakes.forEach(flake => {

        ctx.beginPath();

        ctx.fillStyle = `rgba(255,255,255,${flake.opacity})`;

        ctx.arc(
            flake.x,
            flake.y,
            flake.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        flake.y += flake.speed;
        flake.x += flake.wind;

        if (flake.y > height) {
            flake.y = -10;
            flake.x = Math.random() * width;
        }

        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;

    });

    requestAnimationFrame(animateSnow);
}

animateSnow();


// =================================
// SMOOTH CHAPTER NAVIGATION
// =================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// =================================
// REVEAL ANIMATIONS
// =================================

const revealElements = document.querySelectorAll(
    ".intro, .chapter-card, .ending"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});
