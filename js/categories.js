
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("categorySearch");
    const searchButton = document.getElementById("searchCategoryBtn");
    const categoriesGrid = document.getElementById("categoriesGrid");
    const categoryCards = Array.from(
        document.querySelectorAll(".category-card")
    );

    // Search categories
    function searchCategories() {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        categoryCards.forEach(card => {
            const categoryName = card.dataset.category.toLowerCase();
            const cardText = card.innerText.toLowerCase();

            const matched =
                categoryName.includes(query) ||
                cardText.includes(query);

            card.style.display = matched ? "flex" : "none";

            if (matched) visibleCount++;
        });

        // No results message
        let noResults = document.getElementById("categoryNoResults");

        if (visibleCount === 0) {
            if (!noResults) {
                noResults = document.createElement("div");
                noResults.id = "categoryNoResults";
                noResults.className = "category-no-results";

                noResults.innerHTML = `
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <h3>No categories found</h3>
                    <p>Try searching with another category name.</p>
                `;

                categoriesGrid.appendChild(noResults);
            }
        } else if (noResults) {
            noResults.remove();
        }
    }

    // Button click
    searchButton.addEventListener("click", searchCategories);

    // Search on Enter
    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchCategories();
        }
    });

    // Live search
    searchInput.addEventListener("input", searchCategories);

    // Image fallback for missing images
    document.querySelectorAll(".category-image").forEach(image => {
        image.addEventListener("error", function () {
            this.src = "../assets/images/hero.png";
        }, { once: true });
    });
});
