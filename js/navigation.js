document.addEventListener("DOMContentLoaded", function () {
    initActiveNavigation();
    initHeaderScroll();
    initOutsideClick();
});

/**
 * Menandai menu navigasi berdasarkan halaman yang sedang dibuka.
 */
function initActiveNavigation() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll(".main-nav a");

    navLinks.forEach(function (link) {
        const linkPath = new URL(link.href, window.location.origin).pathname;

        if (linkPath === currentPath) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });
}

/**
 * Memberikan efek pada header ketika halaman digulir.
 */
function initHeaderScroll() {
    const header = document.querySelector(".site-header");

    if (!header) {
        return;
    }

    function updateHeader() {
        header.classList.toggle("scrolled", window.scrollY > 30);
    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });
}

/**
 * Menutup dropdown ketika pengguna mengklik area di luar navigasi.
 * Berlaku jika dropdown ditambahkan pada pengembangan berikutnya.
 */
function initOutsideClick() {
    document.addEventListener("click", function (event) {
        const dropdowns = document.querySelectorAll(".nav-dropdown");

        dropdowns.forEach(function (dropdown) {
            if (!dropdown.contains(event.target)) {
                dropdown.classList.remove("open");
            }
        });
    });
}
