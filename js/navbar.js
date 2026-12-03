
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
        // Load shared navbar
        const response = await fetch(componentPath);

        if (!response.ok) {
            throw new Error("Navbar could not load");
        }

        navbarContainer.innerHTML = await response.text();

        // Fix brand link
        const brand = navbarContainer.querySelector(".sg-brand");
        if (brand) brand.href = rootPath + "index.html";

        // Fix logo
        const logo = navbarContainer.querySelector(".sg-logo");
        if (logo) logo.src = rootPath + "assets/images/logos.png";

        // Navigation links
        const pageLinks = {
            home: rootPath + "index.html",
            schemes: pagePath + "schemes.html",
            categories: pagePath + "categories.html",
            eligibility: pagePath + "eligibility.html",
            about: pagePath + "about.html",
            contact: pagePath + "contact.html"
        };

        navbarContainer.querySelectorAll(".sg-nav-link").forEach(link => {
            const page = link.dataset.page;
            if (pageLinks[page]) link.href = pageLinks[page];
        });

        // Fix Login and Signup paths
        const loginBtn = navbarContainer.querySelector("#sgLoginBtn");
        const signupBtn = navbarContainer.querySelector("#sgSignupBtn");

        if (loginBtn) loginBtn.href = rootPath + "login.html";
        if (signupBtn) signupBtn.href = rootPath + "signup.html";

        // Active page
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

        // Supabase Authentication
        const authButtons = navbarContainer.querySelector("#sgAuthButtons");
        const userArea = navbarContainer.querySelector("#sgUserArea");
        const userName = navbarContainer.querySelector("#sgUserName");
        const logoutBtn = navbarContainer.querySelector("#sgLogoutBtn");

        function updateNavbar(user) {
            if (user) {
                if (authButtons) authButtons.style.display = "none";
                if (userArea) userArea.style.display = "flex";

                const name =
                    user.user_metadata?.full_name ||
                    user.email?.split("@")[0] ||
                    "User";

                if (userName) userName.textContent = name;
            } else {
                if (authButtons) authButtons.style.display = "flex";
                if (userArea) userArea.style.display = "none";
            }
        }

        if (window.supabaseClient) {
            // Check existing login session
            const { data, error } =
                await window.supabaseClient.auth.getSession();

            if (error) {
                console.error("Session error:", error.message);
            }

            updateNavbar(data?.session?.user || null);

            // Listen for login and logout changes
            window.supabaseClient.auth.onAuthStateChange(
                (event, session) => {
                    updateNavbar(session?.user || null);
                }
            );

            // Logout
            if (logoutBtn) {
                logoutBtn.addEventListener("click", async () => {
                    logoutBtn.disabled = true;
                    logoutBtn.textContent = "Logging out...";

                    const { error } =
                        await window.supabaseClient.auth.signOut();

                    if (error) {
                        alert(error.message);
                        logoutBtn.disabled = false;
                        logoutBtn.textContent = "Logout";
                    } else {
                        window.location.href = rootPath + "index.html";
                    }
                });
            }
        } else {
            console.error(
                "Supabase client not found. Check js/supabase.js loading order."
            );
        }

        console.log("Navbar loaded successfully!");

    } catch (error) {
        console.error("Navbar loading error:", error);
    }
});
