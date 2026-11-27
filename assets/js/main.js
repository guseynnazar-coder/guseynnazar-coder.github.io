// Website navigation and scroll button
const header = document.getElementById("header");
const menuButton = document.querySelector(".header-toggle");
const scrollButton = document.getElementById("scroll-top");

if (menuButton) {
    menuButton.addEventListener("click", function () {
        const isOpen = header.classList.toggle("menu-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });
}

// Close navigation after clicking a section link
const navigationLinks = document.querySelectorAll(".navmenu a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        header.classList.remove("menu-open");
        if (menuButton) menuButton.setAttribute("aria-expanded", "false");
    });
});

// Highlight the current section and show/hide the scroll button
function updateNavigation() {
    if (scrollButton) {
        scrollButton.classList.toggle("hidden", window.scrollY < 200);
    }

    let currentSection = "hero";
    document.querySelectorAll("main section[id]").forEach(function (section) {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.4) {
            currentSection = section.id;
        }
    });

    navigationLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
    });
}

window.addEventListener("scroll", updateNavigation);
updateNavigation();

if (scrollButton) {
    scrollButton.addEventListener("click", function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// Simple typing effect in the first section
const typedText = document.querySelector(".typed");

if (typedText) {
    const words = typedText.dataset.typedItems.split(",").map(word => word.trim());
    let wordIndex = 0;
    let letterIndex = 0;
    let deleting = false;

    function typeWord() {
        const word = words[wordIndex];
        typedText.textContent = word.slice(0, letterIndex);

        if (!deleting && letterIndex < word.length) {
            letterIndex++;
            setTimeout(typeWord, 90);
        } else if (!deleting) {
            deleting = true;
            setTimeout(typeWord, 1300);
        } else if (letterIndex > 0) {
            letterIndex--;
            setTimeout(typeWord, 45);
        } else {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(typeWord, 250);
        }
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typedText.textContent = words[0];
    } else {
        typeWord();
    }
}
