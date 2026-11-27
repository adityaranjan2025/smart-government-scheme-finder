document.addEventListener("DOMContentLoaded", async () => {
    const navbarContainer = document.getElementById("navbar");
    if (!navbarContainer) return;

    const isInsideHTMLFolder = window.location.pathname.includes("/html/");
    const componentPath = isInsideHTMLFolder
        ? "../components/navbar.html"
        : "components/navbar.html";

    const rootPath = isInsideHTMLFolder ? "../" : "";
    const pagePath = isInsideHTMLFolder ? "" : "html/";

    try {
        const response = await fetch(componentPath);
        if (!response.ok) throw new Error("Navbar could not load");

        navbarContainer.innerHTML = await response.text();

        // Fix navigation paths automatically
        const links = navbarContainer.querySelectorAll(".sg-nav-link");

        const pageLinks = {
            home: rootPath + "index.html",
            schemes: pagePath + "schemes.html",
            categories: pagePath + "categories.html",
            eligibility: pagePath + "eligibility.html",
            about: pagePath + "about.html",
            contact: pagePath + "contact.html"
        };

        links.forEach(link => {
            const page = link.dataset.page;
            if (pageLinks[page]) {
                link.href = pageLinks[page];
            }
        });

        // Fix logo link
        const brand = navbarContainer.querySelector(".sg-brand");
        if (brand) brand.href = rootPath + "index.html";

        // Active page highlight
        const currentPage = window.location.pathname.split("/").pop();

        const pageMap = {
            "index.html": "home",
            "schemes.html": "schemes",
            "categories.html": "categories",
            "eligibility.html": "eligibility",
            "about.html": "about",
            "contact.html": "contact"
        };

        const activePage = pageMap[currentPage];
        if (activePage) {
            const activeLink = navbarContainer.querySelector(
                `[data-page="${activePage}"]`
            );
            if (activeLink) activeLink.classList.add("active");
        }

        // Mobile menu
        const menuToggle = navbarContainer.querySelector("#sgMenuToggle");
        const navigation = navbarContainer.querySelector("#sgNavigation");

        if (menuToggle && navigation) {
            menuToggle.addEventListener("click", () => {
                navigation.classList.toggle("open");
            });

            navigation.querySelectorAll("a").forEach(link => {
                link.addEventListener("click", () => {
                    navigation.classList.remove("open");
                });
            });
        }

    } catch (error) {
        console.error("Navbar loading error:", error);
    }
});