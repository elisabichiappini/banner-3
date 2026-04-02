const clickTag = "https://www.google.com";

const banner = document.getElementById("banner");
const frame = document.getElementById("frame");

const texts = [
    "Nuova collezione",
    "Solo per pochi giorni",
    "Fino al -50%"
];

let current = 0;
let timeoutId = null;
let isPaused = false;

/* TEXT ANIMATION */
function animateText(text) {
    frame.innerHTML = "";

    text.split("").forEach((char, i) => {
        const span = document.createElement("span");

        if (char === " ") {
            span.innerHTML = "&nbsp;";
        } else {
            span.textContent = char;
            span.classList.add("letter");
            span.style.animationDelay = `${i * 0.04}s`;
        }

        frame.appendChild(span);
    });
}

/* LOOP */
function run() {
    if (isPaused) return;

    animateText(texts[current]);

    current = (current + 1) % texts.length;

    timeoutId = setTimeout(run, 3000);
}

/* HOVER PAUSE */
banner.addEventListener("mouseenter", () => {
    isPaused = true;
    clearTimeout(timeoutId);
});

banner.addEventListener("mouseleave", () => {
    isPaused = false;
    run();
});

/* CLICK */
banner.addEventListener("click", () => {
    window.open(clickTag, "_blank");
});

/* INIT */
run();