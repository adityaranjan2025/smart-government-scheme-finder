
document.addEventListener("DOMContentLoaded", () => {

    // Scheme search
    const searchForm = document.getElementById("schemeSearchForm");
    const searchInput = document.getElementById("schemeSearchInput");

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const query = searchInput.value.trim();

            if (!query) {
                searchInput.focus();
                return;
            }

            window.location.href = `schemes.html?q=${encodeURIComponent(query)}`;
        });
    }

    // Popular search chips
    const searchChips = document.querySelectorAll(".search-chip");

    searchChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            const searchValue = chip.dataset.search;

            if (searchInput) {
                searchInput.value = searchValue;
            }

            window.location.href = `schemes.html?q=${encodeURIComponent(searchValue)}`;
        });
    });

});
