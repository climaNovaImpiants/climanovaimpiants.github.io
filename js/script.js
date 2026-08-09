document.addEventListener("DOMContentLoaded", () => {

    /* ---------- Mobile menu ---------- */
    const menuBtn = document.querySelector(".menu-btn");
    const menu = document.querySelector(".nav-links");

    if (menuBtn && menu) {
        menuBtn.addEventListener("click", () => {
            const isOpen = menu.classList.toggle("open");
            menuBtn.textContent = isOpen ? "✕" : "☰";
            menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });

        // Close menu automatically when a link is tapped (mobile UX)
        menu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                menu.classList.remove("open");
                menuBtn.textContent = "☰";
                menuBtn.setAttribute("aria-expanded", "false");
            });
        });

        // Close menu if window is resized back to desktop width
        window.addEventListener("resize", () => {
            if (window.innerWidth > 800) {
                menu.classList.remove("open");
                menuBtn.textContent = "☰";
            }
        });
    }

    /* ---------- Highlight current page in nav ---------- */
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(link => {
        const href = link.getAttribute("href");
        if (href === currentPage) {
            link.classList.add("active");
        }
    });

    /* ---------- FAQ accordion (contatti page) ---------- */
    document.querySelectorAll(".faq-question").forEach(btn => {
        btn.addEventListener("click", () => {
            const item = btn.closest(".faq-item");
            const answer = item.querySelector(".faq-answer");

            const isOpen = item.classList.contains("open");

            // close all others
            document.querySelectorAll(".faq-item.open").forEach(openItem => {
                if (openItem !== item) {
                    openItem.classList.remove("open");
                    openItem.querySelector(".faq-answer").style.maxHeight = null;
                }
            });

            if (isOpen) {
                item.classList.remove("open");
                answer.style.maxHeight = null;
            } else {
                item.classList.add("open");
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    /* ---------- Contact form (front-end only feedback) ---------- */
    const contactForm = document.querySelector("#contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const status = document.querySelector("#form-status");
            status.textContent = "Grazie! La tua richiesta è stata inviata, ti risponderemo al più presto.";
            status.classList.add("success");
            contactForm.reset();
        });
    }

});
