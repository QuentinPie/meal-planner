// app.js — Point d'entrée et navigation
const App = {
  currentView: "planner",

  init() {
    Storage.init();
    Recipes.init();
    Planner.init();
    Shopping.init();

    this.bindNavigation();
    this.bindModals();
    this.navigate("planner");
  },

  bindNavigation() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.navigate(btn.dataset.view);
      });
    });
  },

  bindModals() {
    // Close modals on overlay click
    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
          overlay.classList.remove("active");
        }
      });
    });

    // Close modals on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-overlay.active").forEach((m) => {
          m.classList.remove("active");
        });
      }
    });

    // Recipe form submission
    const form = document.getElementById("recipe-form");
    if (form) {
      form.addEventListener("submit", (e) => Recipes.submitForm(e));
    }
  },

  navigate(view) {
    this.currentView = view;

    // Update nav buttons
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });

    // Show corresponding view
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${view}`);
    });

    // Re-render the target view
    if (view === "planner") Planner.render();
    if (view === "recipes") Recipes.render();
    if (view === "shopping") Shopping.render();
  },

  showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  },

  exportData() {
    Storage.exportData();
    this.showToast("Données exportées ✓");
  },

  async importData() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        await Storage.importData(file);
        Recipes.recipes = Storage.getRecipes();
        Recipes.render();
        Planner.render();
        Shopping.render();
        this.showToast("Données importées ✓");
      } catch (err) {
        this.showToast("Erreur d'import", "error");
        console.error(err);
      }
    };
    input.click();
  },

  resetData() {
    if (confirm("Êtes-vous sûr de vouloir réinitialiser toutes les données ? Cette action est irréversible.")) {
      localStorage.clear();
      Storage.init();
      Recipes.recipes = Storage.getRecipes();
      this.navigate(this.currentView);
      this.showToast("Données réinitialisées");
    }
  }
};

// Boot
document.addEventListener("DOMContentLoaded", () => App.init());
