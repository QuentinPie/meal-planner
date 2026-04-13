// storage.js — Abstraction localStorage
const Storage = {
  KEYS: {
    RECIPES: "mealplanner_recipes",
    PLANNINGS: "mealplanner_plannings",
    SHOPPING_CHECKED: "mealplanner_shopping_checked",
    PRICES: "mealplanner_prices",
    VERSION: "mealplanner_version"
  },

  CURRENT_VERSION: 1,

  init() {
    const version = this.load(this.KEYS.VERSION);
    if (!version) {
      // First launch — seed with default recipes
      this.save(this.KEYS.RECIPES, DEFAULT_RECIPES);
      this.save(this.KEYS.VERSION, this.CURRENT_VERSION);
      this.save(this.KEYS.PLANNINGS, {});
      this.save(this.KEYS.SHOPPING_CHECKED, {});
    }
  },

  save(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error("Storage save error:", e);
      return false;
    }
  },

  load(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error("Storage load error:", e);
      return null;
    }
  },

  // Recipes
  getRecipes() {
    return this.load(this.KEYS.RECIPES) || [];
  },

  saveRecipes(recipes) {
    this.save(this.KEYS.RECIPES, recipes);
  },

  // Plannings — keyed by week start date (YYYY-MM-DD)
  getPlannings() {
    return this.load(this.KEYS.PLANNINGS) || {};
  },

  getWeekPlanning(weekKey) {
    const plannings = this.getPlannings();
    return plannings[weekKey] || this.createEmptyWeek();
  },

  saveWeekPlanning(weekKey, weekData) {
    const plannings = this.getPlannings();
    plannings[weekKey] = weekData;
    this.save(this.KEYS.PLANNINGS, plannings);
  },

  createEmptyWeek() {
    const week = {};
    DAYS.forEach((day, i) => {
      week[i] = { breakfast: null, lunch: null, dinner: null };
    });
    return week;
  },

  // Shopping checked state
  getShoppingChecked(weekKey) {
    const all = this.load(this.KEYS.SHOPPING_CHECKED) || {};
    return all[weekKey] || {};
  },

  saveShoppingChecked(weekKey, checked) {
    const all = this.load(this.KEYS.SHOPPING_CHECKED) || {};
    all[weekKey] = checked;
    this.save(this.KEYS.SHOPPING_CHECKED, all);
  },

  // Ingredient prices — global dictionary { "ingredient_unit": pricePerUnit }
  getPrices() {
    return this.load(this.KEYS.PRICES) || {};
  },

  savePrice(key, price) {
    const prices = this.getPrices();
    prices[key] = price;
    this.save(this.KEYS.PRICES, prices);
  },

  savePrices(prices) {
    this.save(this.KEYS.PRICES, prices);
  },

  // Export / Import
  exportData() {
    const data = {
      version: this.CURRENT_VERSION,
      recipes: this.getRecipes(),
      plannings: this.getPlannings(),
      prices: this.getPrices(),
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `meal-planner-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importData(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.recipes) this.saveRecipes(data.recipes);
          if (data.plannings) this.save(this.KEYS.PLANNINGS, data.plannings);
          if (data.prices) this.savePrices(data.prices);
          resolve(true);
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  }
};
