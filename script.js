// Core selectors
const startQuizBtn = document.getElementById("startQuizBtn");
const viewSavedBtn = document.getElementById("viewSavedBtn");
const skinQuizForm = document.getElementById("skinQuizForm");
const quizCard = document.getElementById("quizCard");
const resultsCard = document.getElementById("resultsCard");
const morningRoutineList = document.getElementById("morningRoutineList");
const nightRoutineList = document.getElementById("nightRoutineList");
const resultsSummary = document.getElementById("resultsSummary");
const themeToggle = document.getElementById("themeToggle");
const saveRoutineBtn = document.getElementById("saveRoutineBtn");
const editAnswersBtn = document.getElementById("editAnswersBtn");
const resetQuizBtn = document.getElementById("resetQuizBtn");
const saveStatus = document.getElementById("saveStatus");
const clearSavedBtn = document.getElementById("clearSavedBtn");
const yearSpan = document.getElementById("yearSpan");

// Constants
const STORAGE_KEYS = {
  routine: "skinwise:routine",
  theme: "skinwise:theme",
};

// Utility to scroll smoothly to an element
function scrollToElement(el) {
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Generate a routine based on quiz inputs.
// The mapping is ingredient-focused and avoids specific brands.
function buildRoutine({ skinType, skinConcern, sensitivity, ageGroup }) {
  const base = {
    morning: [],
    night: [],
  };

  // Helper to push routine steps with a main label and a product hint
  const addStep = (time, main, detail) => {
    base[time].push({ main, detail });
  };

  // Universal basics
  addStep(
    "morning",
    "Gentle Cleanser",
    "Use a low-foam gel or cream cleanser suited to your skin type."
  );
  addStep(
    "night",
    "Evening Cleanser",
    "Use a gentle cleanser to remove sunscreen, makeup, and the day."
  );

  // Skin-type focused tweaks
  switch (skinType) {
    case "oily":
      addStep(
        "morning",
        "Balancing Toner (optional)",
        "Look for a lightweight, alcohol-free toner that supports oil control."
      );
      addStep(
        "night",
        "Lightweight Moisturizer",
        "Choose a gel-cream or fluid moisturizer labelled non-comedogenic."
      );
      break;
    case "dry":
      addStep(
        "morning",
        "Hydrating Essence or Serum",
        "Use a hydrating serum with hyaluronic acid or glycerin."
      );
      addStep(
        "night",
        "Nourishing Moisturizer",
        "Use a richer cream with ceramides or nourishing oils."
      );
      break;
    case "combination":
      addStep(
        "morning",
        "Balancing Serum",
        "Use a lightweight hydrating serum, focusing more on drier areas."
      );
      addStep(
        "night",
        "Gel-Cream Moisturizer",
        "Choose a texture that hydrates dry areas without feeling heavy on the T-zone."
      );
      break;
    case "normal":
      addStep(
        "morning",
        "Simple Hydrating Serum",
        "Look for humectants like hyaluronic acid for comfortable hydration."
      );
      addStep(
        "night",
        "Comforting Moisturizer",
        "Use a medium-weight cream that keeps skin balanced."
      );
      break;
    case "sensitive":
      addStep(
        "morning",
        "Barrier-Supporting Serum",
        "Look for ingredients like niacinamide and panthenol in a fragrance-free formula."
      );
      addStep(
        "night",
        "Barrier Repair Cream",
        "Choose a ceramide-rich moisturizer designed for sensitive skin."
      );
      break;
    default:
      break;
  }

  // Concern-focused actives
  if (skinConcern === "acne") {
    addStep(
      "morning",
      "Niacinamide Serum",
      "Use a lightweight niacinamide serum to help regulate oil and support the skin barrier."
    );

    if (sensitivity === "low" || sensitivity === "medium") {
      addStep(
        "night",
        "Salicylic Acid Treatment (2–3 nights/week)",
        "Use a leave-on salicylic acid product on breakout-prone areas; alternate with barrier-focused nights."
      );
    } else {
      addStep(
        "night",
        "Targeted Blemish Treatment",
        "Use a gentle, fragrance-free spot treatment on individual blemishes instead of all over."
      );
    }
  } else if (skinConcern === "pigmentation") {
    addStep(
      "morning",
      "Vitamin C or Brightening Serum",
      "Use a brightening serum with vitamin C or similar ingredients under sunscreen."
    );
    if (ageGroup === "30-40" || ageGroup === "40plus") {
      if (sensitivity === "low") {
        addStep(
          "night",
          "Retinol Serum (2–3 nights/week)",
          "Introduce a gentle retinol serum slowly to support tone and texture."
        );
      } else {
        addStep(
          "night",
          "Gentle Night Treatment",
          "Look for a fragrance-free brightening serum with niacinamide or similar ingredients."
        );
      }
    } else {
      addStep(
        "night",
        "Hydrating Brightening Serum",
        "Use a non-irritating brightening serum and always pair with moisturizer."
      );
    }
  } else if (skinConcern === "dullness") {
    addStep(
      "morning",
      "Vitamin C or Antioxidant Serum",
      "Use an antioxidant serum to support brightness and defend against environmental stressors."
    );
    if (sensitivity === "low") {
      addStep(
        "night",
        "Gentle Exfoliating Serum (1–2 nights/week)",
        "Use a mild exfoliating serum and avoid combining with other strong actives on the same night."
      );
    } else {
      addStep(
        "night",
        "Rich Hydrating Layer",
        "Layer a hydrating serum under a nourishing moisturizer to boost radiance without strong exfoliants."
      );
    }
  } else if (skinConcern === "aging") {
    addStep(
      "morning",
      "Hydrating Antioxidant Serum",
      "Use a hydrating antioxidant serum under moisturizer and sunscreen."
    );

    if (sensitivity === "low") {
      addStep(
        "night",
        "Retinol or Retinoid (2–3 nights/week)",
        "Use a gentle retinol, starting slowly and sandwiching with moisturizer if needed."
      );
    } else {
      addStep(
        "night",
        "Peptide or Barrier Serum",
        "Use a peptide-rich or barrier-supporting serum instead of strong actives."
      );
    }
  } else if (skinConcern === "pores") {
    addStep(
      "morning",
      "Niacinamide + Lightweight Hydration",
      "Use a niacinamide serum with a lightweight moisturizer to help improve the look of pores."
    );
    addStep(
      "night",
      "Texture-Smoothing Serum (1–2 nights/week)",
      "Use a gentle exfoliating or pore-refining serum on areas with visible pores."
    );
  }

  // Sensitivity overlays
  if (sensitivity === "high") {
    addStep(
      "morning",
      "Extra Soothing Support",
      "Look for fragrance-free, minimal-ingredient products and avoid layering many actives at once."
    );
    addStep(
      "night",
      "Repair-Focused Night",
      "Dedicate most nights to gentle hydration and barrier repair rather than multiple strong treatments."
    );
  }

  // Age-focused guidance, mostly as final moisturizer/layer advice
  if (ageGroup === "under20") {
    addStep(
      "night",
      "Keep It Simple",
      "Focus on cleansing, light hydration, and sun protection; strong actives are rarely necessary."
    );
  } else if (ageGroup === "40plus") {
    addStep(
      "night",
      "Extra Overnight Hydration",
      "Consider a thicker night cream or sleeping mask a few nights per week."
    );
  }

  // Universal final step: sunscreen in the morning
  addStep(
    "morning",
    "Broad-Spectrum Sunscreen SPF 30+",
    "Use a broad-spectrum sunscreen as the last step of your morning routine, in a texture your skin enjoys."
  );

  return base;
}

// Render a routine into the DOM
function renderRoutine(routine) {
  morningRoutineList.innerHTML = "";
  nightRoutineList.innerHTML = "";

  routine.morning.forEach((step) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="sw-routine-step-main">${step.main}</span>
      <span class="sw-routine-step-detail">${step.detail}</span>
    `;
    morningRoutineList.appendChild(li);
  });

  routine.night.forEach((step) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="sw-routine-step-main">${step.main}</span>
      <span class="sw-routine-step-detail">${step.detail}</span>
    `;
    nightRoutineList.appendChild(li);
  });
}

// Persist routine and metadata to localStorage
function saveRoutineToStorage(payload) {
  try {
    localStorage.setItem(STORAGE_KEYS.routine, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

// Read saved routine, if present
function getSavedRoutine() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.routine);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// Apply saved theme preference if it exists
function applySavedThemePreference() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")
    .matches;
  const shouldUseDark =
    savedTheme === "dark" || (!savedTheme && prefersDark === true);

  if (shouldUseDark) {
    document.body.classList.add("sw-dark");
  } else {
    document.body.classList.remove("sw-dark");
  }
  updateThemeToggleLabel();
}

// Update label for theme toggle based on current mode
function updateThemeToggleLabel() {
  const labelEl = themeToggle.querySelector(".sw-icon-button-label");
  if (!labelEl) return;
  const isDark = document.body.classList.contains("sw-dark");
  labelEl.textContent = isDark ? "Light" : "Dark";
}

// Show quiz, hide results
function showQuiz() {
  quizCard.classList.remove("sw-hidden");
  resultsCard.classList.add("sw-hidden");
}

// Show results, hide quiz
function showResults() {
  quizCard.classList.add("sw-hidden");
  resultsCard.classList.remove("sw-hidden");
}

// Initialize year in footer
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

// Event wiring
if (startQuizBtn) {
  startQuizBtn.addEventListener("click", () => {
    scrollToElement(document.getElementById("quiz"));
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const willBeDark = !document.body.classList.contains("sw-dark");
    document.body.classList.toggle("sw-dark", willBeDark);
    localStorage.setItem(STORAGE_KEYS.theme, willBeDark ? "dark" : "light");
    updateThemeToggleLabel();
  });
}

if (resetQuizBtn) {
  resetQuizBtn.addEventListener("click", () => {
    saveStatus.textContent = "";
  });
}

if (editAnswersBtn) {
  editAnswersBtn.addEventListener("click", () => {
    showQuiz();
    scrollToElement(quizCard);
  });
}

if (clearSavedBtn) {
  clearSavedBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.routine);
    if (viewSavedBtn) {
      viewSavedBtn.hidden = true;
    }
    saveStatus.textContent = "Saved routine cleared from this browser.";
  });
}

// Handle quiz submission and routine generation
if (skinQuizForm) {
  skinQuizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const skinType = document.getElementById("skinType").value;
    const skinConcern = document.getElementById("skinConcern").value;
    const sensitivity = document.getElementById("sensitivity").value;
    const ageGroup = document.getElementById("ageGroup").value;

    if (!skinType || !skinConcern || !sensitivity || !ageGroup) {
      return;
    }

    const routine = buildRoutine({
      skinType,
      skinConcern,
      sensitivity,
      ageGroup,
    });

    const metaSummary = `Skin type: ${skinType.toUpperCase()} • Concern: ${skinConcern
      .charAt(0)
      .toUpperCase()}${skinConcern.slice(1)} • Sensitivity: ${sensitivity.toUpperCase()} • Age: ${
      ageGroup === "under20" ? "Under 20" : ageGroup === "40plus" ? "40+" : ageGroup
    }`;

    resultsSummary.textContent = metaSummary;
    renderRoutine(routine);
    showResults();
    scrollToElement(resultsCard);

    saveStatus.textContent = "";

    const payload = {
      routine,
      inputs: { skinType, skinConcern, sensitivity, ageGroup },
      createdAt: new Date().toISOString(),
    };
    saveRoutineToStorage(payload);
    if (viewSavedBtn) {
      viewSavedBtn.hidden = false;
    }
  });
}

// Save routine manually on button click (also useful after editing answers)
if (saveRoutineBtn) {
  saveRoutineBtn.addEventListener("click", () => {
    if (!morningRoutineList.children.length || !nightRoutineList.children.length) {
      saveStatus.textContent =
        "Generate a routine first, then you can save it.";
      return;
    }

    const skinType = document.getElementById("skinType").value;
    const skinConcern = document.getElementById("skinConcern").value;
    const sensitivity = document.getElementById("sensitivity").value;
    const ageGroup = document.getElementById("ageGroup").value;

    const routine = buildRoutine({
      skinType,
      skinConcern,
      sensitivity,
      ageGroup,
    });

    const payload = {
      routine,
      inputs: { skinType, skinConcern, sensitivity, ageGroup },
      createdAt: new Date().toISOString(),
    };

    const ok = saveRoutineToStorage(payload);
    if (ok) {
      saveStatus.textContent =
        "Your routine is saved in this browser. It will appear when you come back.";
      if (viewSavedBtn) {
        viewSavedBtn.hidden = false;
      }
    } else {
      saveStatus.textContent =
        "Unable to save routine. Your browser may be blocking storage.";
    }
  });
}

// Allow user to view a previously saved routine at any time
if (viewSavedBtn) {
  viewSavedBtn.addEventListener("click", () => {
    const stored = getSavedRoutine();
    if (!stored) return;

    renderRoutine(stored.routine);

    const { skinType, skinConcern, sensitivity, ageGroup } = stored.inputs || {};
    if (skinType && skinConcern && sensitivity && ageGroup) {
      document.getElementById("skinType").value = skinType;
      document.getElementById("skinConcern").value = skinConcern;
      document.getElementById("sensitivity").value = sensitivity;
      document.getElementById("ageGroup").value = ageGroup;

      const metaSummary = `Saved routine • Skin type: ${skinType.toUpperCase()} • Concern: ${skinConcern
        .charAt(0)
        .toUpperCase()}${skinConcern.slice(1)} • Sensitivity: ${sensitivity.toUpperCase()} • Age: ${
        ageGroup === "under20" ? "Under 20" : ageGroup === "40plus" ? "40+" : ageGroup
      }`;
      resultsSummary.textContent = metaSummary;
    } else {
      resultsSummary.textContent = "Saved routine from a previous session.";
    }

    showResults();
    scrollToElement(resultsCard);
    saveStatus.textContent = "Loaded a routine previously saved in this browser.";
  });
}

// On load, apply theme and show saved routine button if needed
document.addEventListener("DOMContentLoaded", () => {
  applySavedThemePreference();

  const stored = getSavedRoutine();
  if (stored && viewSavedBtn) {
    viewSavedBtn.hidden = false;
    // Optionally hint that a saved routine is available
    saveStatus.textContent = "You have a routine saved on this device.";
  }
});

