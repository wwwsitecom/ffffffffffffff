// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (nav.classList.contains("active")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

}

// Close menu after clicking a link

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


// ==========================================
// STICKY HEADER
// ==========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(7,17,31,.98)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";

    } else {

        header.style.background = "rgba(7,17,31,.90)";
        header.style.boxShadow = "none";

    }

});


// ==========================================
// SCROLL TO TOP
// ==========================================

const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ==========================================
// FAQ ACCORDION
// ==========================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if (faq !== item) {

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});


// ==========================================
// SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});
// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(
    ".market-card, .feature-card, .plan-card, .stat-box, .testimonial-card"
);

const revealOnScroll = () => {

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < triggerBottom) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

};

// Initial styles

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// ==========================================
// ANIMATED COUNTERS
// ==========================================

const counters = document.querySelectorAll(".stat-box h2");

let counterStarted = false;

function animateCounters() {

    if (counterStarted) return;

    const statsSection = document.querySelector(".statistics");

    const top = statsSection.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const original = counter.innerText;

            const numeric = parseFloat(
                original.replace(/[^0-9.]/g, "")
            );

            let current = 0;

            const increment = numeric / 80;

            const timer = setInterval(() => {

                current += increment;

                if (current >= numeric) {

                    counter.innerText = original;

                    clearInterval(timer);

                } else {

                    let display = current.toFixed(
                        numeric % 1 === 0 ? 0 : 1
                    );

                    if (original.includes("$")) display = "$" + display;
                    if (original.includes("%")) display += "%";
                    if (original.includes("+")) display += "+";
                    if (original.includes("K")) display += "K";
                    if (original.includes("B")) display += "B";

                    counter.innerText = display;

                }

            }, 20);

        });

    }

}

window.addEventListener("scroll", animateCounters);


// ==========================================
// LIVE MARKET PRICE SIMULATION
// ==========================================

const marketCards = document.querySelectorAll(".market-card");

marketCards.forEach(card => {

    const priceElement = card.querySelector("h2");

    if (!priceElement) return;

    let originalPrice = priceElement.innerText;

    setInterval(() => {

        const clean = originalPrice.replace(/[$,]/g, "");

        const base = parseFloat(clean);

        if (isNaN(base)) return;

        const change = (Math.random() - 0.5) * (base * 0.003);

        let newPrice = base + change;

        if (originalPrice.includes("$")) {

            priceElement.innerText =
                "$" + newPrice.toLocaleString(undefined, {
                    maximumFractionDigits: 2
                });

        } else {

            priceElement.innerText =
                newPrice.toFixed(4);

        }

    }, 3000);

});


// ==========================================
// BUTTON RIPPLE EFFECT
// ==========================================

const buttons = document.querySelectorAll(
    ".start-btn, .learn-btn, .plan-btn, .cta-btn, .register-btn, .login-btn"
);

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "";

    });

});


// ==========================================
// HERO IMAGE PARALLAX
// ==========================================

const heroImage = document.querySelector(".hero-image img");

window.addEventListener("mousemove", e => {

    if (!heroImage) return;

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    heroImage.style.transform =
        `translate(${x}px, ${y}px)`;

});
// ==========================================
// PAGE LOADER
// ==========================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("class");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (
            href &&
            href !== "#" &&
            current &&
            href.includes(current)
        ) {

            link.classList.add("active");

        }

    });

});


// ==========================================
// MARKET GAIN / LOSS ANIMATION
// ==========================================

const percentages = document.querySelectorAll(".market-top span");

percentages.forEach(item => {

    setInterval(() => {

        const positive = Math.random() > 0.5;

        const value = (Math.random() * 5).toFixed(2);

        if (positive) {

            item.textContent = "+" + value + "%";
            item.classList.remove("down");
            item.classList.add("up");

        } else {

            item.textContent = "-" + value + "%";
            item.classList.remove("up");
            item.classList.add("down");

        }

    }, 4000);

});


// ==========================================
// CARD HOVER EFFECT
// ==========================================

const cards = document.querySelectorAll(
    ".market-card, .feature-card, .plan-card, .testimonial-card"
);

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `radial-gradient(circle at ${x}px ${y}px,
        rgba(0,208,132,.15),
        #13233b 70%)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#13233b";

    });

});


// ==========================================
// CURRENT YEAR
// ==========================================

const copyright = document.querySelector(".copyright p");

if (copyright) {

    copyright.innerHTML =
        `© ${new Date().getFullYear()} PrimeFX. All Rights Reserved.`;

}


// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log("%cPrimeFX Forex Platform", "color:#00d084;font-size:22px;font-weight:bold;");
console.log("%cWebsite Loaded Successfully", "color:#00a6ff;font-size:14px;");


// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        revealOnScroll();

    }, 200);

});


// ==========================================
// DISABLE RIGHT CLICK (OPTIONAL)
// ==========================================

// Uncomment if you want to disable right-click.
//
// document.addEventListener("contextmenu", e => {
//     e.preventDefault();
// });


// ==========================================
// END OF SCRIPT
// ==========================================
