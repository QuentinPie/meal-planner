// recipes.js — Gestion des recettes (CRUD + UI)
const Recipes = {
  recipes: [],
  currentFilter: "all",
  searchQuery: "",
  pendingAssignment: null, // { dayIndex, mealKey } — set when creating from picker

  init() {
    this.recipes = Storage.getRecipes();
    this.bindEvents();
  },

  bindEvents() {
    const searchInput = document.getElementById("recipe-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.render();
      });
    }

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.currentFilter = btn.dataset.filter;
        this.render();
      });
    });
  },

  getFiltered() {
    return this.recipes.filter((r) => {
      const matchCategory = this.currentFilter === "all" || r.category === this.currentFilter;
      const matchSearch = !this.searchQuery || r.name.toLowerCase().includes(this.searchQuery);
      return matchCategory && matchSearch;
    });
  },

  findById(id) {
    return this.recipes.find((r) => r.id === id);
  },

  // Collect all unique ingredient names from all recipes for autocomplete
  getAllIngredientNames() {
    const nameMap = {}; // normalized -> display name
    this.recipes.forEach((r) => {
      r.ingredients.forEach((ing) => {
        const norm = ing.name.toLowerCase().trim();
        // Keep the "best" capitalized version (first seen)
        if (!nameMap[norm]) {
          nameMap[norm] = { name: ing.name, unit: ing.unit, group: ing.group };
        }
      });
    });
    return nameMap;
  },

  // Build and inject the datalist for ingredient autocomplete
  updateIngredientDatalist() {
    let datalist = document.getElementById('ingredient-datalist');
    if (!datalist) {
      datalist = document.createElement('datalist');
      datalist.id = 'ingredient-datalist';
      document.body.appendChild(datalist);
    }
    const nameMap = this.getAllIngredientNames();
    datalist.innerHTML = Object.values(nameMap)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((ing) => `<option value="${ing.name}">`)
      .join('');
  },

  add(recipe) {
    recipe.id = "r_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5);
    this.recipes.push(recipe);
    Storage.saveRecipes(this.recipes);
    this.render();
    return recipe;
  },

  update(id, data) {
    const idx = this.recipes.findIndex((r) => r.id === id);
    if (idx !== -1) {
      this.recipes[idx] = { ...this.recipes[idx], ...data };
      Storage.saveRecipes(this.recipes);
      this.render();
    }
  },

  delete(id) {
    this.recipes = this.recipes.filter((r) => r.id !== id);
    Storage.saveRecipes(this.recipes);
    this.render();
  },

  render() {
    const container = document.getElementById("recipes-grid");
    if (!container) return;

    const filtered = this.getFiltered();

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📖</div>
          <p>Aucune recette trouvée</p>
          <p class="empty-sub">Ajoutez votre première recette !</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered
      .map(
        (r) => `
      <div class="recipe-card" data-id="${r.id}" onclick="Recipes.showDetail('${r.id}')">
        <div class="recipe-card-header">
          <span class="recipe-category-badge ${r.category}">${CATEGORY_LABELS[r.category]}</span>
          <span class="recipe-time"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg> ${r.prepTime} min</span>
        </div>
        <h3 class="recipe-card-title">${r.name}</h3>
        <div class="recipe-card-info">
          <span class="recipe-servings"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> ${r.servings} pers.</span>
          <span class="recipe-ingredients-count">${r.ingredients.length} ingrédients</span>
        </div>
      </div>
    `
      )
      .join("");
  },

  showDetail(id) {
    const recipe = this.findById(id);
    if (!recipe) return;

    const modal = document.getElementById("recipe-detail-modal");
    const content = document.getElementById("recipe-detail-content");

    content.innerHTML = `
      <div class="detail-header">
        <div>
          <span class="recipe-category-badge ${recipe.category}">${CATEGORY_LABELS[recipe.category]}</span>
          <h2>${recipe.name}</h2>
        </div>
        <div class="detail-actions">
          <button class="btn-icon" onclick="Recipes.openEditForm('${recipe.id}')" title="Modifier">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="btn-icon danger" onclick="Recipes.confirmDelete('${recipe.id}')" title="Supprimer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3,6 5,6 21,6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      </div>
      <div class="detail-meta">
        <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg> ${recipe.prepTime} min</span>
        <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg> ${recipe.servings} personnes</span>
      </div>
      <h3 class="detail-section-title">Ingrédients</h3>
      <ul class="detail-ingredients">
        ${recipe.ingredients.map((ing) => `<li><span class="ing-qty">${ing.qty} ${ing.unit}</span> <span class="ing-name">${ing.name}</span></li>`).join("")}
      </ul>
    `;

    modal.classList.add("active");
  },

  confirmDelete(id) {
    const recipe = this.findById(id);
    if (confirm(`Supprimer la recette "${recipe.name}" ?`)) {
      this.delete(id);
      this.closeDetail();
    }
  },

  closeDetail() {
    document.getElementById("recipe-detail-modal").classList.remove("active");
  },

  // ===== Add / Edit Form =====
  openAddForm() {
    this.openForm(null);
  },

  openEditForm(id) {
    this.closeDetail();
    this.openForm(id);
  },

  openForm(editId, defaultCategory) {
    const modal = document.getElementById("recipe-form-modal");
    const title = document.getElementById("form-modal-title");
    const form = document.getElementById("recipe-form");

    if (editId) {
      const recipe = this.findById(editId);
      title.textContent = "Modifier la recette";
      form.dataset.editId = editId;
      document.getElementById("form-name").value = recipe.name;
      document.getElementById("form-category").value = recipe.category;
      document.getElementById("form-preptime").value = recipe.prepTime;
      document.getElementById("form-servings").value = recipe.servings;
      this.renderFormIngredients(recipe.ingredients);
    } else {
      title.textContent = "Nouvelle recette";
      form.dataset.editId = "";
      form.reset();
      document.getElementById("form-category").value = defaultCategory || "lunch";
      this.renderFormIngredients([{ name: "", qty: "", unit: "g", group: "Épicerie", price: "" }]);
    }

    modal.classList.add("active");
    this.updateIngredientDatalist();
  },

  renderFormIngredients(ingredients) {
    const container = document.getElementById("form-ingredients-list");
    const prices = Storage.getPrices();
    container.innerHTML = ingredients
      .map(
        (ing, i) => {
          const priceKey = `${ing.name}_${ing.unit}`;
          const savedPrice = ing.price || prices[priceKey] || "";
          return `
      <div class="form-ingredient-row" data-index="${i}">
        <input type="text" placeholder="Ingrédient" value="${ing.name}" class="ing-input-name" list="ingredient-datalist" autocomplete="off" required onchange="Recipes.onIngredientNameChange(this)">
        <input type="number" placeholder="Qté" value="${ing.qty}" class="ing-input-qty" step="any" min="0" required>
        <select class="ing-input-unit">
          ${["g", "kg", "ml", "L", "pièces", "pièce", "tranches", "gousses", "pincée", "branches", "c. à soupe", "c. à café"]
            .map((u) => `<option value="${u}" ${u === ing.unit ? "selected" : ""}>${u}</option>`)
            .join("")}
        </select>
        <select class="ing-input-group">
          ${INGREDIENT_GROUPS.map((g) => `<option value="${g}" ${g === ing.group ? "selected" : ""}>${g}</option>`).join("")}
        </select>
        <input type="number" placeholder="Prix €" value="${savedPrice}" class="ing-input-price" step="0.01" min="0">
        <button type="button" class="btn-icon small danger" onclick="Recipes.removeFormIngredient(${i})" title="Retirer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    `;
        }
      )
      .join("");
  },

  addFormIngredient() {
    const container = document.getElementById("form-ingredients-list");
    const rows = container.querySelectorAll(".form-ingredient-row");
    const i = rows.length;
    const html = `
      <div class="form-ingredient-row" data-index="${i}">
        <input type="text" placeholder="Ingrédient" class="ing-input-name" list="ingredient-datalist" autocomplete="off" required onchange="Recipes.onIngredientNameChange(this)">
        <input type="number" placeholder="Qté" class="ing-input-qty" step="any" min="0" required>
        <select class="ing-input-unit">
          ${["g", "kg", "ml", "L", "pièces", "pièce", "tranches", "gousses", "pincée", "branches", "c. à soupe", "c. à café"]
            .map((u) => `<option value="${u}">${u}</option>`)
            .join("")}
        </select>
        <select class="ing-input-group">
          ${INGREDIENT_GROUPS.map((g) => `<option value="${g}">${g}</option>`).join("")}
        </select>
        <input type="number" placeholder="Prix €" class="ing-input-price" step="0.01" min="0">
        <button type="button" class="btn-icon small danger" onclick="Recipes.removeFormIngredient(${i})" title="Retirer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", html);
  },

  removeFormIngredient(index) {
    const rows = document.querySelectorAll(".form-ingredient-row");
    if (rows.length <= 1) return;
    rows[index]?.remove();
  },

  // When user selects or types an ingredient name, auto-fill unit/group from known ingredients
  onIngredientNameChange(input) {
    const name = input.value.trim();
    if (!name) return;
    const nameMap = this.getAllIngredientNames();
    const norm = name.toLowerCase();
    const known = nameMap[norm];
    if (known) {
      const row = input.closest('.form-ingredient-row');
      if (row) {
        // Auto-fill unit and group from the known ingredient
        const unitSelect = row.querySelector('.ing-input-unit');
        const groupSelect = row.querySelector('.ing-input-group');
        if (unitSelect) unitSelect.value = known.unit;
        if (groupSelect) groupSelect.value = known.group;
        // Also correct the capitalization to match existing
        input.value = known.name;
        // Auto-fill price if known
        const prices = Storage.getPrices();
        const priceKey = `${known.name}_${known.unit}`;
        const priceInput = row.querySelector('.ing-input-price');
        if (priceInput && !priceInput.value && prices[priceKey]) {
          priceInput.value = prices[priceKey];
        }
      }
    }
  },

  collectFormIngredients() {
    const rows = document.querySelectorAll(".form-ingredient-row");
    const ingredients = [];
    rows.forEach((row) => {
      const name = row.querySelector(".ing-input-name").value.trim();
      const qty = parseFloat(row.querySelector(".ing-input-qty").value);
      const unit = row.querySelector(".ing-input-unit").value;
      const group = row.querySelector(".ing-input-group").value;
      const priceVal = row.querySelector(".ing-input-price").value;
      const price = priceVal ? parseFloat(priceVal) : null;
      if (name && qty) {
        ingredients.push({ name, qty, unit, group, price });
        // Save price to global dictionary for future use
        if (price !== null) {
          Storage.savePrice(`${name}_${unit}`, price);
        }
      }
    });
    return ingredients;
  },

  submitForm(e) {
    e.preventDefault();
    const form = document.getElementById("recipe-form");
    const editId = form.dataset.editId;

    const data = {
      name: document.getElementById("form-name").value.trim(),
      category: document.getElementById("form-category").value,
      prepTime: parseInt(document.getElementById("form-preptime").value),
      servings: parseInt(document.getElementById("form-servings").value),
      ingredients: this.collectFormIngredients()
    };

    if (!data.name || data.ingredients.length === 0) {
      App.showToast("Veuillez remplir le nom et au moins un ingrédient", "error");
      return;
    }

    let newRecipe = null;
    const pending = this.pendingAssignment; // save before closeForm clears it
    if (editId) {
      this.update(editId, data);
      App.showToast("Recette modifiée ✓");
    } else {
      newRecipe = this.add(data);
      App.showToast("Recette ajoutée ✓");
    }

    this.closeForm();

    // If we have a pending assignment from the planner picker, auto-assign
    if (pending && newRecipe) {
      const { dayIndex, mealKey } = pending;
      Planner.assignRecipe(dayIndex, mealKey, newRecipe.id);
    }
  },

  closeForm() {
    document.getElementById("recipe-form-modal").classList.remove("active");
    // Clear pending assignment if user cancels
    this.pendingAssignment = null;
  }
};
