const stoneField = document.querySelector(".stone-field");
const dustField = document.querySelector(".dust-field");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const revealItems = document.querySelectorAll(".reveal");
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function setMenuState(isOpen) {
    if (!menuToggle || !siteNav) {
        return;
    }

    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    siteNav.classList.toggle("is-open", isOpen);
}

function showAllRevealItems() {
    revealItems.forEach((item) => item.classList.add("is-visible"));
}

function createStoneElement() {
    const stone = document.createElement("span");
    const depth = Math.random();
    const size = `${16 + depth * 52}px`;
    const blur = `${0.2 + (1 - depth) * 1.7}px`;
    const opacity = (0.14 + depth * 0.34).toFixed(2);
    const duration = `${11 + (1 - depth) * 10}s`;
    const spin = `${2.6 + Math.random() * 2.6}s`;
    const delay = `${Math.random() * -18}s`;
    const drift = `${-60 + Math.random() * 120}px`;
    const left = `${Math.random() * 100}%`;
    const stoneClass = depth > 0.72 ? "stone stone--near" : depth > 0.34 ? "stone stone--mid" : "stone stone--far";

    stone.className = stoneClass;
    stone.style.setProperty("--stone-size", size);
    stone.style.setProperty("--stone-blur", blur);
    stone.style.setProperty("--stone-opacity", opacity);
    stone.style.setProperty("--stone-duration", duration);
    stone.style.setProperty("--stone-spin", spin);
    stone.style.setProperty("--stone-delay", delay);
    stone.style.setProperty("--stone-drift", drift);
    stone.style.setProperty("--stone-left", left);

    return stone;
}

function createDustElement() {
    const dust = document.createElement("span");
    const size = `${48 + Math.random() * 160}px`;
    const opacity = (0.08 + Math.random() * 0.18).toFixed(2);
    const blur = `${14 + Math.random() * 26}px`;
    const duration = `${18 + Math.random() * 18}s`;
    const sway = `${3.4 + Math.random() * 2.8}s`;
    const delay = `${Math.random() * -24}s`;
    const drift = `${-80 + Math.random() * 160}px`;
    const left = `${Math.random() * 100}%`;

    dust.className = "dust";
    dust.style.setProperty("--dust-size", size);
    dust.style.setProperty("--dust-opacity", opacity);
    dust.style.setProperty("--dust-blur", blur);
    dust.style.setProperty("--dust-duration", duration);
    dust.style.setProperty("--dust-sway", sway);
    dust.style.setProperty("--dust-delay", delay);
    dust.style.setProperty("--dust-drift", drift);
    dust.style.setProperty("--dust-left", left);

    return dust;
}

function fillAmbientLayers() {
    if (!stoneField || !dustField) {
        return;
    }

    stoneField.innerHTML = "";
    dustField.innerHTML = "";

    if (motionQuery.matches) {
        return;
    }

    const stoneCount = window.innerWidth < 640 ? 12 : window.innerWidth < 960 ? 18 : 26;
    const dustCount = window.innerWidth < 640 ? 12 : 20;

    for (let index = 0; index < stoneCount; index += 1) {
        stoneField.appendChild(createStoneElement());
    }

    for (let index = 0; index < dustCount; index += 1) {
        dustField.appendChild(createDustElement());
    }
}

function setUpRevealMotion() {
    if (motionQuery.matches || !("IntersectionObserver" in window)) {
        showAllRevealItems();
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.18,
            rootMargin: "0px 0px -8% 0px"
        }
    );

    revealItems.forEach((item) => observer.observe(item));
}

fillAmbientLayers();
setUpRevealMotion();

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
        setMenuState(!siteNav.classList.contains("is-open"));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            setMenuState(false);
        });
    });
}

let resizeFrame = 0;

window.addEventListener(
    "resize",
    () => {
        if (motionQuery.matches) {
            return;
        }

        window.cancelAnimationFrame(resizeFrame);
        resizeFrame = window.requestAnimationFrame(fillAmbientLayers);
    },
    { passive: true }
);

motionQuery.addEventListener?.("change", () => {
    fillAmbientLayers();

    if (motionQuery.matches) {
        showAllRevealItems();
    }
});
