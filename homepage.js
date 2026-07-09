/* ==========================
   MOBILE MENU
========================== */

const menuBtn = document.getElementById("menu-btn");

const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

});

/* ==========================
   CLOSE MENU AFTER CLICK
========================== */

const menuLinks = document.querySelectorAll("#mobile-menu a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

    });

});

/* ==========================
   CLOSE MENU WHEN CLICKING OUTSIDE
========================== */

document.addEventListener("click", (e) => {

    if (

        !mobileMenu.contains(e.target) &&

        !menuBtn.contains(e.target)

    ) {

        mobileMenu.classList.remove("active");

    }

});

/* ==========================
   SCROLL REVEAL ANIMATION
========================== */

const revealElements = document.querySelectorAll(
    ".why-card, .step, .testimonial-card, .gallery img, .stat-box"
);

const revealOnScroll = () => {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("show");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* ==========================
   STATISTICS COUNTER
========================== */

const counters = document.querySelectorAll(".stat-box h2");

const animateCounter = (counter) => {

    const targetText = counter.innerText;

    const target = parseInt(targetText.replace(/\D/g, ""));

    if (isNaN(target)) return;

    let current = 0;

    const increment = Math.ceil(target / 80);

    const update = () => {

        current += increment;

        if (current >= target) {

            counter.innerText = targetText;

        } else {

            const suffix = targetText.replace(/[0-9]/g, "");

            counter.innerText = current + suffix;

            requestAnimationFrame(update);

        }

    };

    update();

};

const statsSection = document.querySelector(".statistics");

let counterStarted = false;

window.addEventListener("scroll", () => {

    if (!statsSection || counterStarted) return;

    const top = statsSection.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {

        counters.forEach(animateCounter);

        counterStarted = true;

    }

});

/* ==========================
   LOADING SCREEN
========================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 2200);

});