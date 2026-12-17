
// =====================================
// LOKESH NIKAM - PORTFOLIO JAVASCRIPT
// =====================================

// 1. Welcome message
console.log("Welcome to Lokesh Nikam's Portfolio!");

// 2. Typing animation
const roles = [
    "Computer Engineering Student",
    "AI/ML Enthusiast",
    "Software Developer",
    "Problem Solver"
];

const heroSubtitle = document.querySelector(".hero h2");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (!heroSubtitle) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    heroSubtitle.textContent =
        currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// 3. Scroll reveal animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    {
        threshold: 0.15
    }
);

sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});

// 4. Update footer year automatically
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Lokesh Nikam | All Rights Reserved`;
}

// 5. Navigation click effect
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// 6. Project card interaction
const projects = document.querySelectorAll(".project");

projects.forEach((project) => {
    project.addEventListener("mouseenter", () => {
        project.style.transform = "translateY(-6px)";
    });

    project.addEventListener("mouseleave", () => {
        project.style.transform = "translateY(0)";
    });
});
