// hamburger js

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const themeToggle = document.querySelector(".theme-toggle");

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
if (initialTheme === "dark") {
    document.body.classList.add("dark-theme");
}

function updateThemeIcon() {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector("i");
    if (document.body.classList.contains("dark-theme")) {
        icon.className = "fas fa-sun";
        themeToggle.setAttribute("aria-label", "Switch to light theme");
    } else {
        icon.className = "fas fa-moon";
        themeToggle.setAttribute("aria-label", "Switch to dark theme");
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        const current = document.body.classList.contains("dark-theme") ? "dark" : "light";
        localStorage.setItem("theme", current);
        updateThemeIcon();
    });
}

updateThemeIcon();

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));








// section-header js

const observerOptions1 = {
    threshold: 0.5
};

const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions1);

document.querySelectorAll('.section-header').forEach(header => {
    header.style.opacity = "0";
    header.style.transform = "translateY(20px)";
    header.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
    headerObserver.observe(header);
});






// hero js

document.addEventListener("DOMContentLoaded", () => {
    const bgMedia = document.querySelector(".hero-bg-image img, .hero-bg-image video");
    const heroCard = document.querySelector(".hero-overlay-card");

    if (bgMedia) {
        bgMedia.style.transition = "transform 10s ease-out";
        setTimeout(() => {
            bgMedia.style.transform = "scale(1)";
        }, 100);
    }

    if (heroCard) {
        heroCard.style.opacity = "0";
        heroCard.style.transform = "translateY(60px)";

        setTimeout(() => {
            heroCard.style.transition = "all 1.2s cubic-bezier(0.16, 1, 0.3, 1)";
            heroCard.style.opacity = "1";
            heroCard.style.transform = "translateY(0)";
        }, 400);
    }
});







// partners js 

document.addEventListener("DOMContentLoaded", () => {
    const partnerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.reveal-item');

                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('active');
                    }, index * 120);
                });

                partnerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const container = document.querySelector('.partners-container');
    if (container) partnerObserver.observe(container);
});







// section 2

const observerOptions = {
    threshold: 0.2
};

const propertyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }, index * 150);
        }
    });
}, observerOptions);

document.querySelectorAll('.property-card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "all 0.6s ease-out";
    propertyObserver.observe(card);
});







// gallery 2

document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector('.showcase-track');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: 480, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -480, behavior: 'smooth' });
        });
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    const showcase = document.querySelector('.luxury-showcase');
    showcase.style.opacity = "0";
    showcase.style.transform = "translateY(40px)";
    showcase.style.transition = "all 1s ease-out";
    observer.observe(showcase);
});







// section 3

document.addEventListener("DOMContentLoaded", () => {
    const serviceCards = document.querySelectorAll('.reveal');

    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    serviceCards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
        card.style.transition = `all 0.8s ease ${index * 0.2}s`;

        revealOnScroll.observe(card);
    });
});








// how it work js 

document.addEventListener("DOMContentLoaded", () => {
    const steps = document.querySelectorAll('.step-card');

    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }, index * 250);
            }
        });
    }, { threshold: 0.2 });

    steps.forEach(step => {
        step.style.opacity = "0";
        step.style.transform = "translateY(50px)";
        step.style.transition = "all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
        stepObserver.observe(step);
    });
});








// agent js 

document.addEventListener("DOMContentLoaded", () => {
    const agentCards = document.querySelectorAll('.agent-card');

    const agentObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = "1";
                    entry.target.style.filter = "blur(0)";
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });

    agentCards.forEach(card => {
        card.style.opacity = "0";
        card.style.filter = "blur(10px)";
        card.style.transition = "all 0.8s ease";
        agentObserver.observe(card);
    });
});







// gallery js 

window.addEventListener('scroll', () => {
    const galleryImages = document.querySelectorAll('.gallery-item img');
    const scrollValue = window.scrollY;

    galleryImages.forEach(img => {
        const speed = 0.05;
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            img.style.transform = `scale(1.1) translateY(${(rect.top * speed)}px)`;
        }
    });
});







// section 4

const items = document.querySelectorAll('.testimonial-item');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
let currentIndex = 0;

function updateSlider(index) {
    items.forEach((item, i) => {
        item.classList.remove('active');
        if (i === index) {
            item.classList.add('active');
        }
    });
}

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % items.length;
    updateSlider(currentIndex);
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    updateSlider(currentIndex);
});

setInterval(() => {
    currentIndex = (currentIndex + 1) % items.length;
    updateSlider(currentIndex);
}, 5000);







// FQA js

document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(otherItem => {
            otherItem.classList.remove('active');
        });

        if (!isOpen) {
            item.classList.add('active');
        }
    });
});






// CTA js

document.addEventListener("DOMContentLoaded", () => {
    const ctaCard = document.querySelector('.cta-card');

    const ctaObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transform = "scale(1)";
                entry.target.style.opacity = "1";
            }
        });
    }, { threshold: 0.3 });

    ctaCard.style.transform = "scale(0.9)";
    ctaCard.style.opacity = "0";
    ctaCard.style.transition = "all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)";

    ctaObserver.observe(ctaCard);
});








// foogter js 

document.querySelector('.footer-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const input = e.target.querySelector('input');

    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.backgroundColor = 'var(--action-success)';
    input.value = "Thanks for joining!";
    input.disabled = true;
});


