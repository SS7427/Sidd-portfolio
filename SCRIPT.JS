document.addEventListener("DOMContentLoaded", () => {

    // ROTATING PROFESSIONAL TITLE

    const rotatingText = document.getElementById("rotating-text");

    const titles = [
        "Software Developer",
        "AI & Automation Enthusiast",
        "Web Developer",
        "Technology Explorer"
    ];

    let titleIndex = 0;

    setInterval(() => {
        rotatingText.classList.add("changing");

        setTimeout(() => {
            titleIndex = (titleIndex + 1) % titles.length;
            rotatingText.textContent = titles[titleIndex];
            rotatingText.classList.remove("changing");
        }, 300);

    }, 2500);


    // SCROLL REVEAL

    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });


    // MOUSE GLOW

    const mouseGlow = document.querySelector(".mouse-glow");

    window.addEventListener("mousemove", (event) => {

        mouseGlow.style.left = event.clientX + "px";
        mouseGlow.style.top = event.clientY + "px";

    });


// SCROLL PROGRESS BAR

function updateScrollProgress() {
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    document.body.style.setProperty(
        "--scroll-progress",
        progress + "%"
    );

    document.body.style.setProperty(
        "position",
        "relative"
    );

    document.body.style.setProperty(
        "--progress-width",
        progress + "%"
    );

    document.body.style.setProperty(
        "background-size",
        "100% 100%"
    );

    document.body.style.setProperty(
        "border-top",
        "none"
    );

    document.body.querySelector("style")?.remove();
    document.body.style.setProperty("--unused-progress", "0");
    document.body.style.setProperty("--scroll-value", progress + "%");

    document.body.style.setProperty(
        "--bar-width",
        progress + "%"
    );

    const bar = document.querySelector(".scroll-progress");
    if (bar) bar.style.width = progress + "%";
}

let progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

// CUSTOM CURSOR

const cursor = document.createElement("div");
cursor.className = "cursor-dot";
document.body.appendChild(cursor);

window.addEventListener("mousemove", (event) => {
    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";
});

/* MAGNETIC BUTTON */

const magneticButton = document.querySelector(".primary-btn");

magneticButton.addEventListener("mousemove", (event) => {
    const rect = magneticButton.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    magneticButton.style.transform =
        `translate(${x * 0.15}px, ${y * 0.15}px)`;
});

magneticButton.addEventListener("mouseleave", () => {
    magneticButton.style.transform = "translate(0, 0)";
});

/* 3D PROJECT CARD TILT */

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -8;
        const rotateY = ((x / rect.width) - 0.5) * 8;

        card.style.transform =
            `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });

});
});
