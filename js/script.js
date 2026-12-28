document.addEventListener("DOMContentLoaded", function () {
    initGalleryFilter();
    initGalleryLightbox();
    initCurrentYear();
    initContactForm();
    openArticleFromHash();
    window.addEventListener("hashchange", openArticleFromHash);
});

/**
 * Filter galeri berdasarkan kategori brand.
 */
function initGalleryFilter() {
    const filter = document.getElementById("gallery-filter");

    if (!filter) {
        return;
    }

    const filterButtons = filter.querySelectorAll("[data-filter]");
    const galleryItems = document.querySelectorAll(
        ".gallery-item[data-category]"
    );

    if (!filterButtons.length || !galleryItems.length) {
        return;
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedFilter = button.dataset.filter;

            filterButtons.forEach(function (item) {
                const isActive = item === button;
                item.classList.toggle("active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });

            galleryItems.forEach(function (item) {
                const itemCategory = item.dataset.category;

                const isVisible =
                    selectedFilter === "all" ||
                    itemCategory === selectedFilter;

                item.hidden = !isVisible;
            });
        });
    });
}

function initGalleryLightbox() {
    const lightbox = document.getElementById("gallery-lightbox");

    if (!lightbox) {
        return;
    }

    const closeButton = lightbox.querySelector(".gallery-lightbox-close");
    const lightboxLabel = lightbox.querySelector("#gallery-lightbox-label");
    const lightboxCaption = lightbox.querySelector("#gallery-lightbox-title");
    let activeButton = null;
    let previousBodyOverflow = "";

    function closeLightbox() {
        lightbox.hidden = true;
        document.body.style.overflow = previousBodyOverflow;
        document.removeEventListener("keydown", handleKeydown);

        if (activeButton) {
            activeButton.focus();
            activeButton = null;
        }
    }

    function handleKeydown(event) {
        if (event.key === "Escape") {
            closeLightbox();
            return;
        }

        if (event.key === "Tab") {
            event.preventDefault();
            closeButton.focus();
        }
    }

    document.querySelectorAll(".gallery-image-button").forEach(function (button) {
        button.addEventListener("click", function () {
            const label = button.dataset.galleryLabel;
            activeButton = button;
            previousBodyOverflow = document.body.style.overflow;
            lightboxLabel.textContent = "#";
            lightboxCaption.textContent = label;
            lightbox.hidden = false;
            document.body.style.overflow = "hidden";
            closeButton.focus();
            document.addEventListener("keydown", handleKeydown);
        });
    });

    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
}

/**
 * Memperbarui tahun pada elemen footer.
 * Gunakan elemen dengan class .current-year.
 */
function initCurrentYear() {
    const yearElements = document.querySelectorAll(".current-year");
    const currentYear = new Date().getFullYear();

    yearElements.forEach(function (element) {
        element.textContent = currentYear;
    });
}

function initContactForm() {
    const form = document.getElementById("message-form");
    const feedback = document.getElementById("form-feedback");

    if (!form || !feedback) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        feedback.textContent =
            "Formulir ini belum terhubung ke layanan pengiriman. Pesan Anda belum dikirim.";
        feedback.hidden = false;
    });
}

function openArticleFromHash() {
    if (!window.location.hash) {
        return;
    }

    const target = document.getElementById(window.location.hash.slice(1));

    if (target && target.matches("details.news-read-more")) {
        target.open = true;
    }
}
