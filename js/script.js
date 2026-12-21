document.addEventListener("DOMContentLoaded", function () {
    initGalleryFilter();
    initCurrentYear();
});

/**
 * Filter galeri berdasarkan kategori brand.
 */
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll("[data-filter]");
    const galleryItems = document.querySelectorAll(
        ".gallery-item[data-category]"
    );

    if (!filterButtons.length || !galleryItems.length) {
        return;
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedFilter = button.dataset.filter;

            // Mengatur tombol filter aktif.
            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            // Menampilkan galeri sesuai kategori.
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
