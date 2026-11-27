
/* ==========================================
   SMART GOVERNMENT SCHEME FINDER
   SCHEMES PAGE LOGIC
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // SCHEME DATA
    // ==========================================

let schemes = [];

async function loadSchemesFromSupabase() {
    const { data, error } = await window.supabaseClient
        .from("schemes")
        .select("*")
        .eq("is_active", true);

    if (error) {
        console.error("Schemes loading error:", error);
        return;
    }

    console.log("Supabase schemes loaded:", data);

    // ADD THIS LINE
schemes = data.map(scheme => ({
    ...scheme,
    tags: scheme.tags || [],
    types: scheme.types || [],
    occupations: scheme.occupations || [],
    age: scheme.age || "0-100",
    income: scheme.income || "all",
    popularity: scheme.popularity || 0,
image: scheme.image || (
    scheme.category === "Farmers" ? "../assets/images/farmer.jpg" :
    scheme.category === "Healthcare" ? "../assets/images/healthcare.jpg" :
    scheme.category === "Women" ? "../assets/images/women-savings.jpg" :
    scheme.category === "Students" ? "../assets/images/student.jpg" :
    "../assets/images/student.jpg"
),    subtitle: scheme.subtitle || "",
    benefit: scheme.benefit || scheme.benefits || "",
    official: scheme.official || scheme.official_url || "#"
}));    renderResults();
}

loadSchemesFromSupabase();

    // ==========================================
    // ELEMENTS
    // ==========================================

    const grid = document.getElementById("schemeGrid");
    const searchInput = document.getElementById("filterSearch");
    const categoryInputs = document.querySelectorAll(".category-filter");
    const typeInputs = document.querySelectorAll(".type-filter");
    const ageSelect = document.getElementById("ageFilter");
    const genderSelect = document.getElementById("genderFilter");
    const stateSelect = document.getElementById("stateFilter");
    const occupationSelect = document.getElementById("occupationFilter");
    const incomeSelect = document.getElementById("incomeFilter");
    const sortSelect = document.getElementById("sortSelect");
    const resultsCount = document.getElementById("resultsCount");
    const pagination = document.getElementById("pagination");
    const noResults = document.getElementById("noResults");

    const gridViewBtn = document.getElementById("gridViewBtn");
    const listViewBtn = document.getElementById("listViewBtn");
    const resetButton = document.getElementById("resetFilters");
    const emptyResetButton = document.getElementById("emptyResetBtn");
    // ==========================================
    // STATE
    // ==========================================

    let currentPage = 1;
    const perPage = 12;
    let listView = false;
    const favorites = new Set();

    // ==========================================
    // HELPERS
    // ==========================================

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char]));
    }

    function categoryClass(category) {
        return "badge-" + category.toLowerCase().replace(/\s+/g, "-");
    }

    function iconSVG(type) {
        const icons = {
            benefit: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M8 12H16M8 8H13M8 16H14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
            eligibility: `<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1.7"/><path d="M3 20V18C3 16 5 15 7 15H11C13 15 15 16 15 18V20M16 11L18 13L22 9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
            official: `<svg viewBox="0 0 24 24" fill="none"><path d="M14 4H20V10M20 4L11 13M18 13V19C18 20 17 21 16 21H5C4 21 3 20 3 19V8C3 7 4 6 5 6H11" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
            heart: `<svg viewBox="0 0 24 24" fill="none"><path d="M20.8 5.8C18.8 3.8 15.5 3.8 13.5 5.8L12 7.3L10.5 5.8C8.5 3.8 5.2 3.8 3.2 5.8C1.2 7.8 1.2 11.1 3.2 13.1L12 21L20.8 13.1C22.8 11.1 22.8 7.8 20.8 5.8Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`
        };

        return icons[type] || "";
    }

    // ==========================================
    // RENDER CARD
    // ==========================================

    function renderCard(scheme) {
        const favorite = favorites.has(scheme.id);

        return `
            <article class="scheme-result-card" data-id="${scheme.id}">

                <div class="scheme-card-top">
                    <span class="scheme-category-badge ${categoryClass(scheme.category)}">
                        ${escapeHTML(scheme.category)}
                    </span>

                    <button class="favorite-btn ${favorite ? "favorited" : ""}"
                    data-favorite="${scheme.id}"
                    aria-label="Add to favorites"
                    title="Add to favorites">
                        ${iconSVG("heart")}
                    </button>
                </div>

                <div class="scheme-card-heading">
                    <div class="scheme-card-title-block">
                        <h3>${escapeHTML(scheme.name)}</h3>
                        <div class="scheme-subtitle">${escapeHTML(scheme.subtitle)}</div>
            </div>

                    <img class="scheme-thumbnail"
                         src="${escapeHTML(scheme.image)}"
                         alt="${escapeHTML(scheme.name)}"
                         loading="lazy"
                         onerror="this.onerror=null;this.src='../assets/images/hero.png'">
                </div>

                <p class="scheme-card-description">
                    ${escapeHTML(scheme.description)}
                </p>

                <div class="scheme-meta">

                    <div class="scheme-meta-row">
                        ${iconSVG("benefit")}
                        <span>${escapeHTML(scheme.benefit)}</span>
                    </div>

                    <div class="scheme-meta-row">
                        ${iconSVG("eligibility")}
                        <span>${escapeHTML(scheme.eligibility)}</span>
                    </div>

                    <div class="scheme-tags">
                        ${scheme.tags.map(tag => `<span class="scheme-small-tag">${escapeHTML(tag)}</span>`).join("")}
                    </div>

                </div>

                <div class="scheme-card-actions">
                    <button class="scheme-detail-btn" data-details="${scheme.id}">
                        View Details <span>→</span>
                    </button>

                    <a class="scheme-official-btn"
                       href="${escapeHTML(scheme.official)}"
                       target="_blank"
                       rel="noopener noreferrer">
                        Official Website ${iconSVG("official")}
                    </a>
                </div>

            </article>
        `;
    }

    // ==========================================
    // FILTERING
    // ==========================================

    function getSelectedCategories() {
        return [...categoryInputs]
            .filter(input => input.checked && input.value !== "all")
            .map(input => input.value);
    }

    function getSelectedTypes() {
        return [...typeInputs]
            .filter(input => input.checked)
            .map(input => input.value);
    }

    function matchesAge(scheme, selectedAge) {
        if (!selectedAge) return true;

        if (selectedAge === "60+") {
            return scheme.age.includes("60") || scheme.occupations.includes("Senior Citizen");
        }

        const [min, max] = selectedAge.split("-").map(Number);
        const [schemeMin, schemeMax] = scheme.age.split("-").map(Number);

        return schemeMin <= max && schemeMax >= min;
    }

    function matchesIncome(scheme, selectedIncome) {
        if (!selectedIncome) return true;

        // This demo uses simplified income buckets.
        return scheme.income === selectedIncome ||
               scheme.income === "0-500000" ||
               selectedIncome === "0-100000";
    }

    function filterSchemes() {
        const query = searchInput.value.trim().toLowerCase();
        const selectedCategories = getSelectedCategories();
        const selectedTypes = getSelectedTypes();

        return schemes.filter(scheme => {

            const searchableText = [
                scheme.name,
                scheme.category,
                scheme.subtitle,
                scheme.description,
                scheme.benefit,
                scheme.eligibility,
                ...scheme.tags,
                ...scheme.types
            ].join(" ").toLowerCase();

            const matchesSearch = !query || searchableText.includes(query);

            const matchesCategory =
                selectedCategories.length === 0 ||
                selectedCategories.includes(scheme.category);

            const matchesType =
                selectedTypes.length === 0 ||
                selectedTypes.some(type => scheme.types.includes(type));

            const matchesGender =
                !genderSelect.value ||
                genderSelect.value === "All" ||
                scheme.gender === "All" ||
                scheme.gender === genderSelect.value;

            const matchesOccupation =
                !occupationSelect.value ||
            scheme.occupations.includes(occupationSelect.value);

            const matchesState =
                !stateSelect.value ||
            scheme.state === "All India" ||
            scheme.state === stateSelect.value;

            const matchesSelectedAge =
                matchesAge(scheme, ageSelect.value);

            const matchesSelectedIncome =
                matchesIncome(scheme, incomeSelect.value);

            return matchesSearch &&
                   matchesCategory &&
                   matchesType &&
                   matchesGender &&
                   matchesOccupation &&
                   matchesState &&
                   matchesSelectedAge &&
                   matchesSelectedIncome;
        });
    }

    // ==========================================
    // SORT
    // ==========================================

    function sortSchemes(list) {
        const sortValue = sortSelect.value;
        const sorted = [...list];

        if (sortValue === "az") {
            sorted.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortValue === "za") {
            sorted.sort((a, b) => b.name.localeCompare(a.name));
        } else {
            sorted.sort((a, b) => b.popularity - a.popularity);
        }

        return sorted;
    }

    // ==========================================
    // PAGINATION
    // ==========================================

    function renderPagination(totalItems) {
        const totalPages = Math.max(1, Math.ceil(totalItems / perPage));

        if (totalItems <= perPage) {
            pagination.innerHTML = "";
            return;
        }

        let html = "";

        html += `
            <button class="page-btn" data-page="prev" ${currentPage === 1 ? "disabled" : ""}>
                ‹
            </button>
        `;

        const pageSet = new Set([1, totalPages, currentPage]);

        if (currentPage - 1 > 1) pageSet.add(currentPage - 1);
        if (currentPage + 1 < totalPages) pageSet.add(currentPage + 1);

        const pages = [...pageSet].sort((a, b) => a - b);

        let lastPage = 0;

        pages.forEach(page => {
            if (lastPage && page - lastPage > 1) {
                html += `<span class="page-ellipsis">...</span>`;
            }

            html += `
                <button class="page-btn ${page === currentPage ? "active" : ""}"
                    data-page="${page}">
                    ${page}
                </button>
            `;

            lastPage = page;
        });

        html += `
            <button class="page-btn" data-page="next" ${currentPage === totalPages ? "disabled" : ""}>
                ›
            </button>
        `;

        pagination.innerHTML = html;
    }

    // ==========================================
    // RENDER RESULTS
    // ==========================================

    function renderResults() {
        let filtered = filterSchemes();
        filtered = sortSchemes(filtered);

        const total = filtered.length;
        const totalPages = Math.max(1, Math.ceil(total / perPage));

        if (currentPage > totalPages) {
            currentPage = totalPages;
        }

        const start = (currentPage - 1) * perPage;
        const visible = filtered.slice(start, start + perPage);

        grid.innerHTML = visible.map(renderCard).join("");

        grid.classList.toggle("list-view", listView);

        noResults.classList.toggle("hidden", total !== 0);
        grid.classList.toggle("hidden", total === 0);

        if (total === 0) {
            resultsCount.innerHTML = `No schemes found`;
        } else {
            resultsCount.innerHTML = `
                Showing <strong>${start + 1} – ${Math.min(start + perPage, total)}</strong>
                of <strong>${total}</strong> schemes
            `;
        }

        renderPagination(total);
    }

    // ==========================================
    // RESET FILTERS
    // ==========================================

    function resetFilters() {
        searchInput.value = "";

        categoryInputs.forEach(input => {
            input.checked = input.value === "all";
        });

        typeInputs.forEach(input => {
            input.checked = false;
        });

        ageSelect.value = "";
        genderSelect.value = "";
        stateSelect.value = "";
        occupationSelect.value = "";
        incomeSelect.value = "";

        currentPage = 1;
        renderResults();
    }

    // ==========================================
    // FAVORITES
    // ==========================================

    grid.addEventListener("click", event => {
        const favoriteButton = event.target.closest("[data-favorite]");

        if (favoriteButton) {
            const id = Number(favoriteButton.dataset.favorite);

            if (favorites.has(id)) {
                favorites.delete(id);
            } else {
                favorites.add(id);
            }

            renderResults();
            return;
        }

        const detailsButton = event.target.closest("[data-details]");

        if (detailsButton) {
            const id = Number(detailsButton.dataset.details);
            const scheme = schemes.find(item => item.id === id);

            if (scheme) {
                showSchemeDetails(scheme);
            }
        }
    });

    // ==========================================
    // DETAILS MODAL
    // ==========================================

    function showSchemeDetails(scheme) {
        const existingModal = document.getElementById("schemeDetailsModal");
        if (existingModal) existingModal.remove();

        const modal = document.createElement("div");
        modal.id = "schemeDetailsModal";
        modal.className = "scheme-modal-overlay";

        modal.innerHTML = `
            <div class="scheme-modal">

                <button class="scheme-modal-close" aria-label="Close">×</button>

                <span class="scheme-category-badge ${categoryClass(scheme.category)}">
                    ${escapeHTML(scheme.category)}
                </span>

                <h2>${escapeHTML(scheme.name)}</h2>

                <p class="scheme-modal-subtitle">
                    ${escapeHTML(scheme.subtitle)}
                </p>

                <p class="scheme-modal-description">
                    ${escapeHTML(scheme.description)}
                </p>

                <div class="scheme-modal-info">
                    <div>
                        <strong>Benefit</strong>
                        <p>${escapeHTML(scheme.benefit)}</p>
                    </div>

                    <div>
                        <strong>Eligibility</strong>
                        <p>${escapeHTML(scheme.eligibility)}</p>
                    </div>

                    <div>
                        <strong>Scheme Tags</strong>
                        <p>${scheme.tags.map(escapeHTML).join(", ")}</p>
                    </div>
                </div>

                <a href="${escapeHTML(scheme.official)}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="scheme-modal-official">
                   Visit Official Website ↗
                </a>

            </div>
        `;

        document.body.appendChild(modal);

        modal.querySelector(".scheme-modal-close").addEventListener("click", () => modal.remove());

        modal.addEventListener("click", event => {
            if (event.target === modal) modal.remove();
        });

        document.addEventListener("keydown", function escHandler(event) {
            if (event.key === "Escape") {
                modal.remove();
                document.removeEventListener("keydown", escHandler);
            }
        });
    }

    // ==========================================
    // EVENTS
    // ==========================================

    searchInput.addEventListener("input", () => {
        currentPage = 1;
        renderResults();
    });

    categoryInputs.forEach(input => {
        input.addEventListener("change", () => {
            if (input.value === "all" && input.checked) {
                categoryInputs.forEach(other => {
                    if (other !== input) other.checked = false;
                });
            } else if (input.value !== "all" && input.checked) {
                const allCheckbox = document.querySelector('.category-filter[value="all"]');
                if (allCheckbox) allCheckbox.checked = false;
            }

            const checkedCategories = getSelectedCategories();

            if (checkedCategories.length === 0) {
                const allCheckbox = document.querySelector('.category-filter[value="all"]');
                if (allCheckbox) allCheckbox.checked = true;
            }

            currentPage = 1;
            renderResults();
        });
    });

    typeInputs.forEach(input => {
        input.addEventListener("change", () => {
            currentPage = 1;
            renderResults();
        });
    });

    [ageSelect, genderSelect, stateSelect, occupationSelect, incomeSelect]
        .forEach(select => {
            select.addEventListener("change", () => {
                currentPage = 1;
                renderResults();
            });
        });

    sortSelect.addEventListener("change", renderResults);

    resetButton.addEventListener("click", resetFilters);
    emptyResetButton.addEventListener("click", resetFilters);

    // Pagination clicks
    pagination.addEventListener("click", event => {
        const button = event.target.closest("[data-page]");
        if (!button || button.disabled) return;

        const totalPages = Math.max(1, Math.ceil(filterSchemes().length / perPage));
        const page = button.dataset.page;

        if (page === "prev") {
            currentPage = Math.max(1, currentPage - 1);
        } else if (page === "next") {
            currentPage = Math.min(totalPages, currentPage + 1);
        } else {
            currentPage = Number(page);
        }

        renderResults();
        window.scrollTo({ top: document.querySelector(".schemes-main").offsetTop - 20, behavior: "smooth" });
    });

    // Grid view
    gridViewBtn.addEventListener("click", () => {
        listView = false;
        gridViewBtn.classList.add("active");
        listViewBtn.classList.remove("active");
        renderResults();
    });

    // List view
    listViewBtn.addEventListener("click", () => {
        listView = true;
        listViewBtn.classList.add("active");
        gridViewBtn.classList.remove("active");
        renderResults();
    });

    // Show more scheme types
    const showMoreButton = document.getElementById("showMoreTypes");
    const extraTypes = document.getElementById("extraTypes");

    showMoreButton.addEventListener("click", () => {
        const isHidden = extraTypes.classList.contains("hidden");

        extraTypes.classList.toggle("hidden");

        showMoreButton.innerHTML = isHidden
            ? 'Show Less <span>⌃</span>'
            : 'Show More <span>⌄</span>';
    });

    // ==========================================
    // HOME PAGE SEARCH QUERY
    // ==========================================

    const params = new URLSearchParams(window.location.search);
    const homeQuery = params.get("q");

    if (homeQuery) {
        searchInput.value = homeQuery;
    }

    // ==========================================
    // INITIAL RENDER
    // ==========================================

    renderResults();

});
