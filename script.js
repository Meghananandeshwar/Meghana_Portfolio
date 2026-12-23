
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. LUCIDE ICONS
    // =================================

    function refreshIcons() {
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    refreshIcons();


    // =================================
    // 2. MOBILE NAVIGATION
    // =================================

    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");

    menuBtn.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("open");

        menuBtn.setAttribute("aria-expanded", isOpen);

        menuBtn.innerHTML = isOpen
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        refreshIcons();
    });

    document.querySelectorAll(".nav-link").forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("open");

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.innerHTML = '<i data-lucide="menu"></i>';

            refreshIcons();

        });

    });


    // =================================
    // 3. DARK / LIGHT MODE
    // =================================

    const themeBtn = document.getElementById("themeBtn");

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    function updateThemeIcon() {

        const isLight = document.body.classList.contains("light-theme");

        themeBtn.innerHTML = isLight
            ? '<i data-lucide="moon"></i>'
            : '<i data-lucide="sun"></i>';

        refreshIcons();
    }

    updateThemeIcon();

    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("light-theme");

        const currentTheme = document.body.classList.contains("light-theme")
            ? "light"
            : "dark";

        localStorage.setItem("portfolio-theme", currentTheme);

        updateThemeIcon();

    });


    // =================================
    // 4. TYPING ANIMATION
    // =================================

    const typingElement = document.getElementById("typing");

    const roles = [
        "Python Developer",
        "AI & ML Enthusiast",
        "Front-End Developer",
        "Technology Enthusiast",
        "Data Analyst"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        typingElement.textContent =
            currentRole.substring(0, characterIndex);

        if (!deleting && characterIndex < currentRole.length) {

            characterIndex++;

            setTimeout(typeEffect, 90);

        }

        else if (deleting && characterIndex > 0) {

            characterIndex--;

            setTimeout(typeEffect, 45);

        }

        else {

            deleting = !deleting;

            if (!deleting) {
                roleIndex = (roleIndex + 1) % roles.length;
            }

            setTimeout(typeEffect, deleting ? 1200 : 300);

        }

    }

    typeEffect();


    // =================================
    // 5. SCROLL REVEAL ANIMATION
    // =================================

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });


    // =================================
    // 6. ACTIVE NAVIGATION
    // =================================

    const sections = document.querySelectorAll("main section[id]");

    const navLinks = document.querySelectorAll(".nav-link");

    const navObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    navLinks.forEach(function (link) {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );

                    });

                }

            });

        },

        {
            rootMargin: "-35% 0px -55% 0px"
        }

    );

    sections.forEach(function (section) {

        navObserver.observe(section);

    });


    // =================================
    // 7. BACK TO TOP BUTTON
    // =================================

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {

            backToTop.classList.add("visible");

        } else {

            backToTop.classList.remove("visible");

        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =================================
    // 8. CONTACT FORM
    // =================================

    const contactForm = document.getElementById("contactForm");

    const formNote = document.getElementById("formNote");

    // IMPORTANT: Replace this with your real email address.
    const YOUR_EMAIL = "your.email@example.com";

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        const subject = encodeURIComponent(
            "Portfolio enquiry from " + name
        );

        const body = encodeURIComponent(
            message +
            "\n\nFrom: " + name +
            "\nEmail: " + email
        );

        window.location.href =
            "mailto:" + YOUR_EMAIL +
            "?subject=" + subject +
            "&body=" + body;

        formNote.textContent =
            "Your email application should open with your prepared message. Please review and send it.";

    });


    // =================================
    // 9. AUTOMATIC COPYRIGHT YEAR
    // =================================

    document.getElementById("year").textContent =
        new Date().getFullYear();


    // =================================
    // 10. FINISH INITIALIZATION
    // =================================

    refreshIcons();

});
