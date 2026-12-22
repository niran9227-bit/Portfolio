
// ================================================
// NIRANJAN S J - PORTFOLIO JAVASCRIPT
// ================================================


// HANDWRITING LOADER

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    document.body.classList.add("loading");

    setTimeout(() => {
        loader.classList.add("loader-hidden");
        document.body.classList.remove("loading");
    }, 6500);
});



// 2. TYPEWRITER ANIMATION
const typingText = document.getElementById("typing-text");

const roles = [
    "Aspiring AI/ML Developer",
    "Tech Enthusiast",
    "CSE (AI & ML) Student"
];

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentRole.substring(
        0,
        characterIndex
    );

    let typingSpeed = isDeleting ? 45 : 90;

    if (!isDeleting && characterIndex === currentRole.length) {
        typingSpeed = 1800;
        isDeleting = true;
    } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;

        roleIndex++;

        if (roleIndex >= roles.length) {
            roleIndex = 0;
        }

        typingSpeed = 500;
    }

    setTimeout(typeEffect, typingSpeed);
}

if (typingText) {
    typeEffect();
}


// 3. RESUME MODAL
const resumeButton = document.getElementById("view-resume");
const resumeModal = document.getElementById("resume-modal");
const closeResume = document.getElementById("close-resume");

if (resumeButton && resumeModal && closeResume) {

    resumeButton.addEventListener("click", (event) => {
        event.preventDefault();

        resumeModal.classList.add("active");

        document.body.style.overflow = "hidden";
    });

    closeResume.addEventListener("click", () => {
        resumeModal.classList.remove("active");

        document.body.style.overflow = "auto";
    });

    resumeModal.addEventListener("click", (event) => {
        if (event.target === resumeModal) {
            resumeModal.classList.remove("active");

            document.body.style.overflow = "auto";
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            resumeModal.classList.remove("active");

            document.body.style.overflow = "auto";
        }
    });
}


// 4. PARTICLE BACKGROUND
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    createParticles();
}

class Particle {

    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.size = Math.random() * 2 + 0.5;

        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;

        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) {
            this.speedX *= -1;
        }

        if (this.y < 0 || this.y > canvas.height) {
            this.speedY *= -1;
        }
    }

    draw() {
        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(163, 28, 27, ${this.opacity})`;

        ctx.shadowBlur = 10;
        ctx.shadowColor = "#A31C1B";

        ctx.fill();

        ctx.shadowBlur = 0;
    }
}

function createParticles() {
    particles = [];

    // Mobile performance optimization
    const particleCount = window.innerWidth < 768 ? 35 : 75;

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach((particle) => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateParticles);
}

resizeCanvas();

animateParticles();

window.addEventListener("resize", resizeCanvas);


// 5. NAVBAR SCROLL EFFECT
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.style.background = "rgba(6, 17, 12, 0.95)";

        navbar.style.boxShadow =
            "0 0 25px rgba(163, 28, 27, 0.15)";
    } else {
        navbar.style.background = "rgba(23, 23, 23, 0.85)";

        navbar.style.boxShadow =
            "0 0 30px rgba(0, 0, 0, 0.3)";
    }

});


// 6. SECTION REVEAL ANIMATION
const sections = document.querySelectorAll(
    ".section-placeholder"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);

sections.forEach((section) => {

    section.style.opacity = "0";

    section.style.transform = "translateY(40px)";

    section.style.transition =
        "opacity 0.8s ease, transform 0.8s ease";

    observer.observe(section);

});


// 7. CONSOLE BRANDING
console.log(
    "%c NIRANJAN S J | PORTFOLIO ",
    "background:#171717;color:#A31C1B;font-size:20px;font-weight:bold;"
);

console.log(
    "Learning Today. Innovating Tomorrow."
);
/* ================================
   CUSTOM CURSOR GLOW
================================ */

if (window.matchMedia("(hover: hover)").matches) {

    const cursorGlow = document.createElement("div");

    cursorGlow.className = "cursor-glow";

    document.body.appendChild(cursorGlow);

    document.addEventListener("mousemove", (event) => {

        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";

    });

}
/* ================================
   SECTION REVEAL ON SCROLL
================================ */

const revealElements = document.querySelectorAll(
    ".about-section, .skills-section, .projects-section, .achievements-section, .contact-section"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});
/* ================================
   BACK TO TOP
================================ */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}