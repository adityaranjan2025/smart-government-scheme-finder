
document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // ELEMENTS
  // ==========================================

  const steps = [
    document.getElementById("formStep1"),
    document.getElementById("formStep2"),
    document.getElementById("formStep3")
  ];

  const backBtn = document.getElementById("backBtn");
  const nextBtn = document.getElementById("nextBtn");
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");
  const stepLabel = document.getElementById("stepLabel");
  const stepTitle = document.getElementById("stepTitle");
  const stepDescription = document.getElementById("stepDescription");

  const matchingGrid = document.getElementById("matchingGrid");
  const matchingCount = document.getElementById("matchingCount");
  const resultCount = document.getElementById("resultCount");
  const sortSchemes = document.getElementById("sortSchemes");

  const resultsBanner = document.getElementById("resultsBanner");
  const matchingSection = document.getElementById("matchingSection");

  let currentStep = 1;
  let profileCompleted = false;

  // ==========================================
  // SCHEME DATA
  // ==========================================

  const schemes = [
    {
      name: "National Scholarship Portal",
      category: "Education",
      tag: "Students",
      tagClass: "blue",
      subtitle: "Central & State Scholarship schemes",
      description: "One-stop platform for various scholarships and financial assistance for students.",
      benefit: "Scholarships up to ₹1 lakh+",
      image: "student.jpg",
      interests: ["Education"],
      occupations: ["Student"],
      official: "https://scholarships.gov.in/"
    },
    {
      name: "Skill India Digital Hub",
      category: "Employment",
      tag: "Skill Development",
      tagClass: "",
      subtitle: "PMKVY & Vocational Certifications",
      description: "Explore skill development courses and training opportunities.",
      benefit: "Free and subsidized courses",
      image: "skill.jpg",
      interests: ["Employment", "Education"],
      occupations: ["Student", "Unemployed", "Worker"],
      official: "https://www.skillindiadigital.gov.in/"
    },
    {
      name: "Pradhan Mantri Mudra Yojana",
      category: "Business",
      tag: "Business",
      tagClass: "pink",
      subtitle: "Micro Units Development & Refinance",
      description: "Collateral-free loans for eligible micro and small businesses.",
      benefit: "Loans up to ₹10 lakh",
      image: "stand-up.jpg",
      interests: ["Business", "Employment"],
      occupations: ["Self Employed", "Business Owner"],
      official: "https://www.mudra.org.in/"
    },
    {
      name: "Pradhan Mantri Awas Yojana",
      category: "Housing",
      tag: "Housing",
      tagClass: "orange",
      subtitle: "Affordable Housing Assistance",
      description: "Housing assistance for eligible urban and rural families.",
      benefit: "Financial assistance for housing",
      image: "housing.jpg",
      interests: ["Housing"],
      occupations: ["Worker", "Unemployed", "Farmer", "Other"],
      official: "https://pmaymis.gov.in/"
    },
    {
      name: "Ayushman Bharat PM-JAY",
      category: "Healthcare",
      tag: "Healthcare",
      tagClass: "cyan",
      subtitle: "National Health Protection Mission",
      description: "Health coverage for eligible families under the scheme.",
      benefit: "Health cover up to ₹5 lakh",
      image: "healthcare.jpg",
      interests: ["Healthcare"],
      occupations: ["Student", "Farmer", "Worker", "Unemployed", "Other"],
      official: "https://pmjay.gov.in/"
    },
    {
      name: "PM-KISAN",
      category: "Agriculture",
      tag: "Farmers",
      tagClass: "",
      subtitle: "Pradhan Mantri Kisan Samman Nidhi",
      description: "Income support for eligible farmer families.",
      benefit: "₹6,000 annual income support",
      image: "farmer.jpg",
      interests: ["Agriculture"],
      occupations: ["Farmer"],
      official: "https://pmkisan.gov.in/"
    },
    {
      name: "Pradhan Mantri Ujjwala Yojana",
      category: "Women Welfare",
      tag: "Women",
      tagClass: "pink",
      subtitle: "Clean Cooking Fuel",
      description: "LPG connections for eligible women from poor households.",
      benefit: "LPG connection assistance",
      image: "ujwala.jpg",
      interests: ["Women Welfare", "Healthcare"],
      occupations: ["Homemaker", "Unemployed", "Worker", "Other"],
      official: "https://www.pmuy.gov.in/"
    },
    {
      name: "National Social Assistance Programme",
      category: "Pension",
      tag: "Senior Citizens",
      tagClass: "orange",
      subtitle: "Social assistance and pension",
      description: "Social pension assistance for eligible beneficiaries.",
      benefit: "Monthly pension assistance",
      image: "pension.jpg",
      interests: ["Pension"],
      occupations: ["Senior Citizen"],
      official: "https://nsap.nic.in/"
    },
    {
      name: "Stand-Up India",
      category: "Business",
      tag: "Business",
      tagClass: "purple",
      subtitle: "Entrepreneurship Finance",
      description: "Support for eligible SC/ST and women entrepreneurs starting businesses.",
      benefit: "Business loan support",
      image: "stand-up.jpg",
      interests: ["Business"],
      occupations: ["Business Owner", "Self Employed"],
      official: "https://www.standupmitra.in/"
    },
    {
      name: "Crop Insurance Scheme",
      category: "Agriculture",
      tag: "Farmers",
      tagClass: "",
      subtitle: "PM Fasal Bima Yojana",
      description: "Crop insurance support against eligible crop losses.",
      benefit: "Crop insurance coverage",
      image: "crop-insurance.jpg",
      interests: ["Agriculture"],
      occupations: ["Farmer"],
      official: "https://pmfby.gov.in/"
    }
  ];

  // ==========================================
  // STEP TITLES
  // ==========================================

  const stepContent = {
    1: {
      label: "Step 1 of 3",
      title: "Tell us about yourself",
      description: "This helps us find schemes relevant to you."
    },
    2: {
      label: "Step 2 of 3",
      title: "Your income & occupation",
      description: "Help us understand your financial and work situation."
    },
    3: {
      label: "Step 3 of 3",
      title: "Choose your interests",
      description: "Select the types of government support you need."
    }
  };

  // ==========================================
  // SHOW STEP
  // ==========================================

  function showStep(step) {
    currentStep = step;

    steps.forEach((element, index) => {
      element.classList.toggle("active", index + 1 === step);
    });

    const content = stepContent[step];

    stepLabel.textContent = content.label;
    stepTitle.textContent = content.title;
    stepDescription.textContent = content.description;

    const progress = (step / 3) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${Math.round(progress)}% Complete`;

    backBtn.style.visibility = step === 1 ? "hidden" : "visible";

    nextBtn.textContent = step === 3 ? "Find Schemes →" : "Next Step →";

    document.querySelectorAll("[data-sidebar-step]").forEach(item => {
      const itemStep = Number(item.dataset.sidebarStep);

      item.classList.toggle("active", itemStep === step);
      item.classList.toggle("completed", itemStep < step);
    });
  }

  // ==========================================
  // VALIDATION
  // ==========================================

  function validateCurrentStep() {
    const currentForm = steps[currentStep - 1];
    const requiredFields = currentForm.querySelectorAll("[required]");

    for (const field of requiredFields) {
      if (!field.value) {
        field.focus();
        field.style.borderColor = "#e55c5c";

        field.addEventListener("change", function resetBorder() {
          field.style.borderColor = "";
          field.removeEventListener("change", resetBorder);
        });

        return false;
      }
    }

    return true;
  }

  // ==========================================
  // NEXT BUTTON
  // ==========================================

  nextBtn.addEventListener("click", () => {

    if (!validateCurrentStep()) {
      return;
    }

    if (currentStep < 3) {
      showStep(currentStep + 1);
      return;
    }

    // Final step
    profileCompleted = true;
    updateProfileSummary();
    renderSchemes();
    showResults();
    showStep(3);

    document.querySelectorAll("[data-sidebar-step]").forEach(item => {
      item.classList.toggle("completed", Number(item.dataset.sidebarStep) < 4);
      item.classList.toggle("active", Number(item.dataset.sidebarStep) === 4);
    });

    progressFill.style.width = "100%";
    progressText.textContent = "100% Complete";
    stepLabel.textContent = "Completed";
    stepTitle.textContent = "Your personalized results";
    stepDescription.textContent = "Schemes matched with your profile.";

    resultsBanner.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });

  // ==========================================
  // BACK BUTTON
  // ==========================================

  backBtn.addEventListener("click", () => {
    if (currentStep > 1) {
      showStep(currentStep - 1);
    }
  });

  // ==========================================
  // GET PROFILE
  // ==========================================

  function getProfile() {
    return {
      age: document.getElementById("ageGroup").value,
      gender: document.getElementById("gender").value,
      state: document.getElementById("state").value,
      social: document.getElementById("socialCategory").value,
      income: document.getElementById("income").value,
      occupation: document.getElementById("occupation").value,
      area: document.getElementById("area").value,
      interests: Array.from(
        document.querySelectorAll('input[name="interest"]:checked')
      ).map(input => input.value)
    };
  }

  // ==========================================
  // SUMMARY
  // ==========================================

  function updateProfileSummary() {
    const profile = getProfile();

    const ageLabels = {
      below18: "Below 18 years",
      "18-25": "18–25 years",
      "26-35": "26–35 years",
      "36-45": "36–45 years",
      "46-59": "46–59 years",
      "60+": "60+ years"
    };

    const incomeLabels = {
      below1: "Below ₹1 lakh",
      "1-2.5": "₹1–2.5 lakh",
      " " : "",
      "2.5-5": "₹2.5–5 lakh",
      "5-8": "₹5–8 lakh",
      above8: "Above ₹8 lakh"
    };

    document.getElementById("summaryAge").textContent =
      ageLabels[profile.age] || "Not specified";

    document.getElementById("summaryGender").textContent =
      profile.gender || "Not specified";

    document.getElementById("summaryState").textContent =
      profile.state || "Not specified";

    document.getElementById("summarySocial").textContent =
      profile.social || "Not specified";

    document.getElementById("summaryIncome").textContent =
      incomeLabels[profile.income] || "Not specified";

    document.getElementById("summaryOccupation").textContent =
      profile.occupation || "Not specified";

    document.getElementById("summaryArea").textContent =
      profile.area || "Not specified";

    const interestContainer = document.getElementById("summaryInterests");

    interestContainer.innerHTML = profile.interests.length
      ? profile.interests.map(interest =>
          `<span class="interest-chip">${escapeHTML(interest)}</span>`
        ).join("")
      : `<span class="interest-chip">No interests selected</span>`;
  }

  // ==========================================
  // SCHEME MATCHING
  // ==========================================

  function getMatchingSchemes() {
    const profile = getProfile();

    let matched = schemes.filter(scheme => {

      // Match interests if selected
      const interestMatch =
        profile.interests.length === 0 ||
        scheme.interests.some(interest =>
          profile.interests.includes(interest)
        );

      // Match occupation if applicable
      const occupationMatch =
        !scheme.occupations ||
        scheme.occupations.includes(profile.occupation);

      // Allow general schemes with broad applicability
      return interestMatch && occupationMatch;
    });

    // If no matching results, show general schemes
    if (matched.length === 0) {
      matched = schemes.slice(0, 5);
    }

    return matched;
  }

  // ==========================================
  // RENDER SCHEME CARDS
  // ==========================================

  function renderSchemes() {
    let matched = getMatchingSchemes();

    if (sortSchemes.value === "name") {
      matched = [...matched].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    matchingGrid.innerHTML = "";

    matchingCount.textContent = matched.length;
    resultCount.textContent = `${matched.length} government schemes`;

    if (matched.length === 0) {
      matchingGrid.innerHTML = `
        <div class="no-results">
          <h3>No matching schemes found</h3>
          <p>Try selecting different interests.</p>
        </div>
      `;
      return;
    }

    matched.forEach(scheme => {
      const card = document.createElement("article");
      card.className = "matching-scheme-card";

      card.innerHTML = `
        <div class="scheme-card-top">
          <span class="scheme-tag ${scheme.tagClass}">
            ${escapeHTML(scheme.tag)}
          </span>
          <button class="favorite-btn" type="button" title="Save scheme">♡</button>
        </div>

        <img
          class="scheme-card-image"
          src="../assets/images/${escapeHTML(scheme.image)}"
          alt="${escapeHTML(scheme.name)}"
          loading="lazy"
        >

        <h4>${escapeHTML(scheme.name)}</h4>
        <p class="scheme-subtitle">${escapeHTML(scheme.subtitle)}</p>
        <p class="scheme-description">${escapeHTML(scheme.description)}</p>

        <div class="scheme-benefit">
          <span>✓</span>
          <span>${escapeHTML(scheme.benefit)}</span>
        </div>

        <div class="scheme-card-bottom">
          <a href="${escapeHTML(scheme.official)}"
             target="_blank"
             rel="noopener noreferrer"
             class="details-link">
             View Details →
          </a>

          <a href="${escapeHTML(scheme.official)}"
             target="_blank"
             rel="noopener noreferrer"
             class="official-link">
             Official Website ↗
          </a>
        </div>
      `;

      // Save favorite
      const favoriteBtn = card.querySelector(".favorite-btn");

      favoriteBtn.addEventListener("click", () => {
        favoriteBtn.classList.toggle("saved");
        favoriteBtn.textContent =
          favoriteBtn.classList.contains("saved") ? "♥" : "♡";
      });

      matchingGrid.appendChild(card);
    });
  }

  // ==========================================
  // RESULTS VISIBILITY
  // ==========================================

  function showResults() {
    resultsBanner.style.display = "flex";
    matchingSection.style.display = "block";
  }

  // ==========================================
  // SORT
  // ==========================================

  sortSchemes.addEventListener("change", () => {
    if (profileCompleted) {
      renderSchemes();
    }
  });

  // ==========================================
  // EDIT PROFILE
  // ==========================================

  document.getElementById("editProfileBtn").addEventListener("click", () => {
    profileCompleted = false;
    showStep(1);
    document.querySelector(".checker-card").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  document.getElementById("editAnswersBtn").addEventListener("click", () => {
    profileCompleted = false;
    showStep(1);
    document.querySelector(".checker-card").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  // ==========================================
  // RESTART
  // ==========================================

  document.getElementById("restartBtn").addEventListener("click", () => {
    document.querySelectorAll(".checker-card select").forEach(select => {
      select.value = "";
    });

    document.querySelectorAll('input[name="interest"]').forEach(input => {
      input.checked = false;
    });

    profileCompleted = false;

    resultsBanner.style.display = "none";
    matchingSection.style.display = "none";

    showStep(1);

    document.querySelector(".checker-card").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  // ==========================================
  // SAFE HTML
  // ==========================================

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));
  }

  // ==========================================
  // INITIALIZE
  // ==========================================

  // Start with results hidden until user completes the form
  resultsBanner.style.display = "none";
  matchingSection.style.display = "none";

  showStep(1);

});
