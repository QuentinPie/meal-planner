// planner.js — Logique du planning hebdomadaire
const Planner = {
  currentWeekOffset: 0,

  init() {
    this.render();
    this.bindEvents();
  },

  bindEvents() {
    document.getElementById("prev-week")?.addEventListener("click", () => {
      this.currentWeekOffset--;
      this.render();
    });
    document.getElementById("next-week")?.addEventListener("click", () => {
      this.currentWeekOffset++;
      this.render();
    });
    document.getElementById("today-week")?.addEventListener("click", () => {
      this.currentWeekOffset = 0;
      this.render();
    });
  },

  getWeekKey() {
    const now = new Date();
    const day = now.getDay();
    // Monday = start of week
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(now.setDate(diff));
    monday.setDate(monday.getDate() + this.currentWeekOffset * 7);
    return monday.toISOString().slice(0, 10);
  },

  getWeekDates() {
    const weekKey = this.getWeekKey();
    const monday = new Date(weekKey + "T00:00:00");
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      dates.push(d);
    }
    return dates;
  },

  formatDate(date) {
    return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  },

  getWeekLabel() {
    const dates = this.getWeekDates();
    const start = dates[0];
    const end = dates[6];
    const startStr = start.toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
    const endStr = end.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    return `${startStr} — ${endStr}`;
  },

  render() {
    const weekKey = this.getWeekKey();
    const weekData = Storage.getWeekPlanning(weekKey);
    const dates = this.getWeekDates();

    // Update week label
    const label = document.getElementById("week-label");
    if (label) label.textContent = this.getWeekLabel();

    // Highlight today button
    const todayBtn = document.getElementById("today-week");
    if (todayBtn) {
      todayBtn.style.display = this.currentWeekOffset === 0 ? "none" : "inline-flex";
    }

    const grid = document.getElementById("planner-grid");
    if (!grid) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let html = "";

    dates.forEach((date, dayIndex) => {
      const isToday = date.toDateString() === today.toDateString();
      const isPast = date < today;
      const dayData = weekData[dayIndex] || { breakfast: null, lunch: null, dinner: null };

      html += `
        <div class="planner-day ${isToday ? "is-today" : ""} ${isPast ? "is-past" : ""}">
          <div class="day-header">
            <span class="day-name">${DAYS[dayIndex]}</span>
            <span class="day-date">${this.formatDate(date)}</span>
          </div>
          <div class="day-meals">
      `;

      MEALS.forEach((meal) => {
        const recipeId = dayData[meal.key];
        const recipe = recipeId ? Recipes.findById(recipeId) : null;

        html += `
          <div class="meal-slot ${meal.key}" data-day="${dayIndex}" data-meal="${meal.key}">
            <div class="meal-label">${meal.icon} ${meal.label}</div>
        `;

        if (recipe) {
          html += `
            <div class="meal-recipe filled">
              <span class="meal-recipe-name">${recipe.name}</span>
              <div class="meal-actions">
                <button class="btn-icon tiny" onclick="Recipes.showDetail('${recipe.id}')" title="Voir">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                </button>
                <button class="btn-icon tiny danger" onclick="Planner.removeRecipe(${dayIndex}, '${meal.key}')" title="Retirer">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>
            </div>
          `;
        } else {
          html += `
            <div class="meal-recipe empty" onclick="Planner.openPicker(${dayIndex}, '${meal.key}')">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              <span>Ajouter</span>
            </div>
          `;
        }

        html += `</div>`;
      });

      html += `</div></div>`;
    });

    grid.innerHTML = html;
  },

  openPicker(dayIndex, mealKey) {
    const modal = document.getElementById("recipe-picker-modal");
    const list = document.getElementById("picker-recipes-list");
    const searchInput = document.getElementById("picker-search");

    modal.dataset.day = dayIndex;
    modal.dataset.meal = mealKey;

    const dayName = DAYS[dayIndex];
    const mealLabel = MEALS.find((m) => m.key === mealKey).label;
    document.getElementById("picker-title").textContent = `${dayName} — ${mealLabel}`;

    // Filter recipes by meal category preference
    const renderPicker = (query = "") => {
      let recipes = Recipes.recipes;
      if (query) {
        recipes = recipes.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()));
      }

      // Sort: matching category first
      recipes.sort((a, b) => {
        if (a.category === mealKey && b.category !== mealKey) return -1;
        if (b.category === mealKey && a.category !== mealKey) return 1;
        return a.name.localeCompare(b.name);
      });

      list.innerHTML = `
        <div class="picker-create-btn" onclick="Planner.createRecipeFromPicker(${dayIndex}, '${mealKey}')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          <span>Créer une nouvelle recette</span>
        </div>
      ` + recipes
        .map(
          (r) => `
        <div class="picker-recipe-item ${r.category === mealKey ? "suggested" : ""}" onclick="Planner.assignRecipe(${dayIndex}, '${mealKey}', '${r.id}')">
          <div class="picker-recipe-info">
            <span class="picker-recipe-name">${r.name}</span>
            <span class="picker-recipe-meta">${CATEGORY_LABELS[r.category]} · ${r.prepTime} min · ${r.ingredients.length} ingrédients</span>
          </div>
          ${r.category === mealKey ? '<span class="suggested-badge">Suggéré</span>' : ""}
        </div>
      `
        )
        .join("");
    };

    searchInput.value = "";
    searchInput.oninput = (e) => renderPicker(e.target.value);
    renderPicker();

    modal.classList.add("active");
    searchInput.focus();
  },

  closePicker() {
    document.getElementById("recipe-picker-modal").classList.remove("active");
  },

  createRecipeFromPicker(dayIndex, mealKey) {
    // Close picker, set pending assignment, open recipe form
    this.closePicker();
    Recipes.pendingAssignment = { dayIndex, mealKey };
    Recipes.openForm(null, mealKey);
  },

  assignRecipe(dayIndex, mealKey, recipeId) {
    const weekKey = this.getWeekKey();
    const weekData = Storage.getWeekPlanning(weekKey);
    if (!weekData[dayIndex]) {
      weekData[dayIndex] = { breakfast: null, lunch: null, dinner: null };
    }
    weekData[dayIndex][mealKey] = recipeId;
    Storage.saveWeekPlanning(weekKey, weekData);
    this.closePicker();
    this.render();
    App.showToast("Repas planifié ✓");
  },

  removeRecipe(dayIndex, mealKey) {
    const weekKey = this.getWeekKey();
    const weekData = Storage.getWeekPlanning(weekKey);
    if (weekData[dayIndex]) {
      weekData[dayIndex][mealKey] = null;
      Storage.saveWeekPlanning(weekKey, weekData);
      this.render();
      App.showToast("Repas retiré du planning");
    }
  }
};
