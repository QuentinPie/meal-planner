// shopping.js — Génération de la liste de courses
const Shopping = {
  checkedItems: {},

  init() {
    this.render();
  },

  getWeekIngredients() {
    const weekKey = Planner.getWeekKey();
    const weekData = Storage.getWeekPlanning(weekKey);
    const ingredientMap = {};
    const prices = Storage.getPrices();

    Object.values(weekData).forEach((dayData) => {
      if (!dayData) return;
      Object.values(dayData).forEach((recipeId) => {
        if (!recipeId) return;
        const recipe = Recipes.findById(recipeId);
        if (!recipe) return;

        recipe.ingredients.forEach((ing) => {
          // Normalize key: lowercase + trim to merge "Oignon" / "oignon" / "OIGNON"
          const normName = ing.name.trim().toLowerCase();
          const normKey = `${normName}_${ing.unit}`;
          
          if (ingredientMap[normKey]) {
            ingredientMap[normKey].qty += ing.qty;
          } else {
            // Try multiple price lookups: exact key, normalized key
            const exactKey = `${ing.name}_${ing.unit}`;
            const price = ing.price || prices[exactKey] || prices[normKey] || null;
            // Display name: capitalize first letter for consistency
            const displayName = ing.name.charAt(0).toUpperCase() + ing.name.slice(1).toLowerCase();
            ingredientMap[normKey] = { ...ing, name: displayName, price };
          }
        });
      });
    });

    return ingredientMap;
  },

  groupByCategory(ingredientMap) {
    const groups = {};
    Object.entries(ingredientMap).forEach(([key, ing]) => {
      const group = ing.group || "Autre";
      if (!groups[group]) groups[group] = [];
      groups[group].push({ ...ing, key });
    });

    // Sort groups by INGREDIENT_GROUPS order
    const sorted = {};
    INGREDIENT_GROUPS.forEach((g) => {
      if (groups[g]) {
        sorted[g] = groups[g].sort((a, b) => a.name.localeCompare(b.name));
      }
    });
    // Add any extra groups
    Object.keys(groups).forEach((g) => {
      if (!sorted[g]) sorted[g] = groups[g];
    });

    return sorted;
  },

  render() {
    const container = document.getElementById("shopping-list");
    if (!container) return;

    const weekKey = Planner.getWeekKey();
    this.checkedItems = Storage.getShoppingChecked(weekKey);

    const ingredientMap = this.getWeekIngredients();
    const grouped = this.groupByCategory(ingredientMap);

    const totalCount = Object.keys(ingredientMap).length;

    // Update week label in shopping view
    const label = document.getElementById("shopping-week-label");
    if (label) label.textContent = Planner.getWeekLabel();

    if (totalCount === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🛒</div>
          <p>La liste est vide</p>
          <p class="empty-sub">Planifiez des repas dans l'onglet Planning pour générer votre liste de courses.</p>
        </div>
      `;
      this.updateProgress(0, 0);
      this.updateTotalPrice(0);
      return;
    }

    const checkedCount = Object.values(this.checkedItems).filter(Boolean).length;
    this.updateProgress(checkedCount, totalCount);

    let html = "";
    let grandTotal = 0;
    let hasAnyPrice = false;

    const GROUP_ICONS = {
      "Fruits & Légumes": "🥬",
      "Viandes": "🥩",
      "Poissons": "🐟",
      "Produits laitiers": "🧀",
      "Boulangerie": "🥖",
      "Épicerie": "🏪"
    };

    Object.entries(grouped).forEach(([groupName, items]) => {
      let groupTotal = 0;
      let groupHasPrice = false;

      // Pre-compute group total
      items.forEach((ing) => {
        if (ing.price) {
          const linePrice = ing.price * ing.qty;
          groupTotal += linePrice;
          grandTotal += linePrice;
          groupHasPrice = true;
          hasAnyPrice = true;
        }
      });

      html += `
        <div class="shopping-group">
          <div class="shopping-group-header">
            <span class="shopping-group-icon">${GROUP_ICONS[groupName] || "📦"}</span>
            <span class="shopping-group-name">${groupName}</span>
            <span class="shopping-group-count">${items.length}</span>
            ${groupHasPrice ? `<span class="shopping-group-price">${groupTotal.toFixed(2)} €</span>` : ""}
          </div>
          <div class="shopping-group-items">
      `;

      items.forEach((ing) => {
        const checked = this.checkedItems[ing.key] ? "checked" : "";
        const linePrice = ing.price ? (ing.price * ing.qty) : null;

        html += `
          <label class="shopping-item ${checked}">
            <input type="checkbox" ${checked} onchange="Shopping.toggleItem('${ing.key}')">
            <span class="shopping-item-check"></span>
            <span class="shopping-item-name">${ing.name}</span>
            <span class="shopping-item-qty">${this.formatQty(ing.qty)} ${ing.unit}</span>
            <span class="shopping-item-price" title="Cliquer pour modifier le prix">
              <input type="number"
                class="price-inline-input"
                value="${ing.price || ''}"
                placeholder="—"
                step="0.01"
                min="0"
                onclick="event.stopPropagation(); event.preventDefault();"
                onchange="Shopping.updatePrice('${ing.key}', '${ing.name}', '${ing.unit}', this.value)"
              >
              <span class="price-unit">€/${ing.unit}</span>
              ${linePrice !== null ? `<span class="price-total">${linePrice.toFixed(2)} €</span>` : ""}
            </span>
          </label>
        `;
      });

      html += `</div></div>`;
    });

    container.innerHTML = html;
    this.updateTotalPrice(hasAnyPrice ? grandTotal : null);
  },

  formatQty(qty) {
    if (Number.isInteger(qty)) return qty.toString();
    return parseFloat(qty.toFixed(2)).toString();
  },

  updatePrice(key, name, unit, value) {
    const price = value ? parseFloat(value) : null;
    if (price !== null) {
      Storage.savePrice(key, price);
    }
    // Re-render to recalculate totals
    this.render();
  },

  toggleItem(key) {
    const weekKey = Planner.getWeekKey();
    this.checkedItems[key] = !this.checkedItems[key];
    Storage.saveShoppingChecked(weekKey, this.checkedItems);

    // Update visual state without full re-render
    const totalCount = Object.keys(this.getWeekIngredients()).length;
    const checkedCount = Object.values(this.checkedItems).filter(Boolean).length;
    this.updateProgress(checkedCount, totalCount);

    // Toggle the label class
    const items = document.querySelectorAll(".shopping-item");
    items.forEach((item) => {
      const checkbox = item.querySelector("input[type=checkbox]");
      if (checkbox.checked) {
        item.classList.add("checked");
      } else {
        item.classList.remove("checked");
      }
    });
  },

  updateProgress(checked, total) {
    const bar = document.getElementById("shopping-progress-bar");
    const text = document.getElementById("shopping-progress-text");
    if (!bar || !text) return;

    const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
    bar.style.width = pct + "%";
    text.textContent = total > 0 ? `${checked} / ${total} achetés` : "Aucun ingrédient";
  },

  updateTotalPrice(total) {
    const el = document.getElementById("shopping-total-price");
    if (!el) return;
    if (total !== null && total > 0) {
      el.textContent = `Estimation : ${total.toFixed(2)} €`;
      el.style.display = "block";
    } else {
      el.textContent = "";
      el.style.display = "none";
    }
  },

  uncheckAll() {
    const weekKey = Planner.getWeekKey();
    this.checkedItems = {};
    Storage.saveShoppingChecked(weekKey, {});
    this.render();
  },

  printList() {
    const ingredientMap = this.getWeekIngredients();
    const grouped = this.groupByCategory(ingredientMap);

    let text = `🛒 LISTE DE COURSES\n`;
    text += `Semaine : ${Planner.getWeekLabel()}\n`;
    text += `${"═".repeat(40)}\n\n`;

    let grandTotal = 0;

    Object.entries(grouped).forEach(([groupName, items]) => {
      text += `▸ ${groupName.toUpperCase()}\n`;
      items.forEach((ing) => {
        const check = this.checkedItems[ing.key] ? "✓" : "○";
        let pricePart = "";
        if (ing.price) {
          const linePrice = ing.price * ing.qty;
          grandTotal += linePrice;
          pricePart = ` (${linePrice.toFixed(2)} €)`;
        }
        text += `  ${check} ${ing.name} — ${this.formatQty(ing.qty)} ${ing.unit}${pricePart}\n`;
      });
      text += `\n`;
    });

    if (grandTotal > 0) {
      text += `${"─".repeat(40)}\n`;
      text += `💰 TOTAL ESTIMÉ : ${grandTotal.toFixed(2)} €\n`;
    }

    // Copy to clipboard
    navigator.clipboard.writeText(text).then(() => {
      App.showToast("Liste copiée dans le presse-papiers ✓");
    }).catch(() => {
      // Fallback: open in a new window for printing
      const win = window.open("", "_blank");
      win.document.write(`<pre style="font-family: monospace; font-size: 14px; padding: 20px;">${text}</pre>`);
      win.document.close();
      win.print();
    });
  }
};
