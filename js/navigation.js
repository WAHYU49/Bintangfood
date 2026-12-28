document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector(".site-header");
    const nav = document.querySelector(".main-nav");
    const toggle = document.querySelector(".nav-toggle");

    document.querySelectorAll(".main-nav a").forEach(function (link) {
        const linkPath = new URL(link.href, window.location.origin).pathname;
        const currentPath = window.location.pathname.replace(/\/$/, "");

        if (linkPath.replace(/\/$/, "") === currentPath) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    if (header) {
        function updateHeader() {
            header.classList.toggle("scrolled", window.scrollY > 24);
        }

        updateHeader();
        window.addEventListener("scroll", updateHeader, { passive: true });
    }

    if (!nav || !toggle) {
        return;
    }

    function setMenuOpen(isOpen) {
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute(
            "aria-label",
            isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
        );
        nav.classList.toggle("is-open", isOpen);
    }

    toggle.addEventListener("click", function () {
        setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenuOpen(false);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            toggle.getAttribute("aria-expanded") === "true"
        ) {
            setMenuOpen(false);
            toggle.focus();
        }
    });

    document.addEventListener("click", function (event) {
        if (!header.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 900) {
            setMenuOpen(false);
        }
    });
});
