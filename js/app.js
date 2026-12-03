document.addEventListener("DOMContentLoaded", () => {

    // Scheme Search
    const searchForm = document.getElementById("schemeSearchForm");
    const searchInput = document.getElementById("schemeSearchInput");

    // Search form
    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const query = searchInput.value.trim();

            if (!query) {
                searchInput.focus();
                return;
            }

            window.location.href =
                `html/schemes.html?q=${encodeURIComponent(query)}`;
        });
    }

    // Popular search buttons
    const searchChips = document.querySelectorAll(".search-chip");

    searchChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            const searchValue = chip.dataset.search;

            if (!searchValue) return;

            window.location.href =
                `html/schemes.html?q=${encodeURIComponent(searchValue)}`;
        });
    });

});