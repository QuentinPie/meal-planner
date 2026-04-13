// data.js — Recettes prédéfinies françaises
const DEFAULT_RECIPES = [
  // ===== PETIT-DÉJEUNER =====
  {
    id: "r1",
    name: "Tartines beurre & confiture",
    category: "breakfast",
    prepTime: 5,
    servings: 1,
    ingredients: [
      { name: "Pain de campagne", qty: 2, unit: "tranches", group: "Boulangerie" },
      { name: "Beurre", qty: 15, unit: "g", group: "Produits laitiers" },
      { name: "Confiture de fraise", qty: 30, unit: "g", group: "Épicerie" }
    ]
  },
  {
    id: "r2",
    name: "Croissants & café",
    category: "breakfast",
    prepTime: 5,
    servings: 1,
    ingredients: [
      { name: "Croissant", qty: 2, unit: "pièces", group: "Boulangerie" },
      { name: "Café moulu", qty: 10, unit: "g", group: "Épicerie" },
      { name: "Sucre", qty: 5, unit: "g", group: "Épicerie" }
    ]
  },
  {
    id: "r3",
    name: "Œufs brouillés & toast",
    category: "breakfast",
    prepTime: 10,
    servings: 1,
    ingredients: [
      { name: "Œufs", qty: 3, unit: "pièces", group: "Produits laitiers" },
      { name: "Beurre", qty: 10, unit: "g", group: "Produits laitiers" },
      { name: "Pain de mie", qty: 2, unit: "tranches", group: "Boulangerie" },
      { name: "Sel", qty: 1, unit: "pincée", group: "Épicerie" },
      { name: "Poivre", qty: 1, unit: "pincée", group: "Épicerie" }
    ]
  },
  {
    id: "r4",
    name: "Pancakes au sirop d'érable",
    category: "breakfast",
    prepTime: 20,
    servings: 2,
    ingredients: [
      { name: "Farine", qty: 150, unit: "g", group: "Épicerie" },
      { name: "Lait", qty: 200, unit: "ml", group: "Produits laitiers" },
      { name: "Œufs", qty: 2, unit: "pièces", group: "Produits laitiers" },
      { name: "Sucre", qty: 30, unit: "g", group: "Épicerie" },
      { name: "Beurre", qty: 20, unit: "g", group: "Produits laitiers" },
      { name: "Sirop d'érable", qty: 50, unit: "ml", group: "Épicerie" },
      { name: "Levure chimique", qty: 5, unit: "g", group: "Épicerie" }
    ]
  },
  {
    id: "r5",
    name: "Bol de granola & yaourt",
    category: "breakfast",
    prepTime: 5,
    servings: 1,
    ingredients: [
      { name: "Granola", qty: 60, unit: "g", group: "Épicerie" },
      { name: "Yaourt nature", qty: 150, unit: "g", group: "Produits laitiers" },
      { name: "Miel", qty: 15, unit: "g", group: "Épicerie" },
      { name: "Fruits rouges", qty: 80, unit: "g", group: "Fruits & Légumes" }
    ]
  },

  // ===== DÉJEUNER =====
  {
    id: "r6",
    name: "Salade César",
    category: "lunch",
    prepTime: 15,
    servings: 2,
    ingredients: [
      { name: "Laitue romaine", qty: 1, unit: "pièce", group: "Fruits & Légumes" },
      { name: "Poulet", qty: 200, unit: "g", group: "Viandes" },
      { name: "Parmesan", qty: 40, unit: "g", group: "Produits laitiers" },
      { name: "Croûtons", qty: 50, unit: "g", group: "Boulangerie" },
      { name: "Sauce César", qty: 40, unit: "ml", group: "Épicerie" },
      { name: "Huile d'olive", qty: 15, unit: "ml", group: "Épicerie" }
    ]
  },
  {
    id: "r7",
    name: "Quiche Lorraine",
    category: "lunch",
    prepTime: 45,
    servings: 4,
    ingredients: [
      { name: "Pâte brisée", qty: 1, unit: "pièce", group: "Boulangerie" },
      { name: "Lardons", qty: 200, unit: "g", group: "Viandes" },
      { name: "Œufs", qty: 3, unit: "pièces", group: "Produits laitiers" },
      { name: "Crème fraîche", qty: 200, unit: "ml", group: "Produits laitiers" },
      { name: "Gruyère râpé", qty: 100, unit: "g", group: "Produits laitiers" },
      { name: "Noix de muscade", qty: 1, unit: "pincée", group: "Épicerie" }
    ]
  },
  {
    id: "r8",
    name: "Croque-monsieur",
    category: "lunch",
    prepTime: 15,
    servings: 1,
    ingredients: [
      { name: "Pain de mie", qty: 2, unit: "tranches", group: "Boulangerie" },
      { name: "Jambon blanc", qty: 2, unit: "tranches", group: "Viandes" },
      { name: "Gruyère râpé", qty: 50, unit: "g", group: "Produits laitiers" },
      { name: "Beurre", qty: 10, unit: "g", group: "Produits laitiers" },
      { name: "Béchamel", qty: 30, unit: "ml", group: "Épicerie" }
    ]
  },
  {
    id: "r9",
    name: "Pâtes à la carbonara",
    category: "lunch",
    prepTime: 20,
    servings: 2,
    ingredients: [
      { name: "Spaghetti", qty: 250, unit: "g", group: "Épicerie" },
      { name: "Lardons", qty: 150, unit: "g", group: "Viandes" },
      { name: "Œufs", qty: 2, unit: "pièces", group: "Produits laitiers" },
      { name: "Parmesan", qty: 60, unit: "g", group: "Produits laitiers" },
      { name: "Poivre noir", qty: 2, unit: "g", group: "Épicerie" }
    ]
  },
  {
    id: "r10",
    name: "Wrap poulet-avocat",
    category: "lunch",
    prepTime: 10,
    servings: 1,
    ingredients: [
      { name: "Tortilla de blé", qty: 1, unit: "pièce", group: "Boulangerie" },
      { name: "Poulet", qty: 120, unit: "g", group: "Viandes" },
      { name: "Avocat", qty: 1, unit: "pièce", group: "Fruits & Légumes" },
      { name: "Tomate", qty: 1, unit: "pièce", group: "Fruits & Légumes" },
      { name: "Salade verte", qty: 30, unit: "g", group: "Fruits & Légumes" },
      { name: "Sauce yaourt", qty: 20, unit: "ml", group: "Épicerie" }
    ]
  },

  // ===== DÎNER =====
  {
    id: "r11",
    name: "Poulet rôti & légumes",
    category: "dinner",
    prepTime: 60,
    servings: 4,
    ingredients: [
      { name: "Poulet entier", qty: 1.5, unit: "kg", group: "Viandes" },
      { name: "Pommes de terre", qty: 500, unit: "g", group: "Fruits & Légumes" },
      { name: "Carottes", qty: 300, unit: "g", group: "Fruits & Légumes" },
      { name: "Oignon", qty: 2, unit: "pièces", group: "Fruits & Légumes" },
      { name: "Ail", qty: 4, unit: "gousses", group: "Fruits & Légumes" },
      { name: "Thym", qty: 3, unit: "branches", group: "Épicerie" },
      { name: "Huile d'olive", qty: 30, unit: "ml", group: "Épicerie" }
    ]
  },
  {
    id: "r12",
    name: "Saumon grillé & riz",
    category: "dinner",
    prepTime: 25,
    servings: 2,
    ingredients: [
      { name: "Pavé de saumon", qty: 2, unit: "pièces", group: "Poissons" },
      { name: "Riz basmati", qty: 200, unit: "g", group: "Épicerie" },
      { name: "Citron", qty: 1, unit: "pièce", group: "Fruits & Légumes" },
      { name: "Aneth", qty: 5, unit: "g", group: "Fruits & Légumes" },
      { name: "Beurre", qty: 20, unit: "g", group: "Produits laitiers" },
      { name: "Haricots verts", qty: 200, unit: "g", group: "Fruits & Légumes" }
    ]
  },
  {
    id: "r13",
    name: "Bœuf bourguignon",
    category: "dinner",
    prepTime: 120,
    servings: 4,
    ingredients: [
      { name: "Bœuf à braiser", qty: 800, unit: "g", group: "Viandes" },
      { name: "Vin rouge", qty: 500, unit: "ml", group: "Épicerie" },
      { name: "Carottes", qty: 300, unit: "g", group: "Fruits & Légumes" },
      { name: "Oignon", qty: 2, unit: "pièces", group: "Fruits & Légumes" },
      { name: "Champignons", qty: 200, unit: "g", group: "Fruits & Légumes" },
      { name: "Lardons", qty: 100, unit: "g", group: "Viandes" },
      { name: "Bouquet garni", qty: 1, unit: "pièce", group: "Épicerie" },
      { name: "Farine", qty: 30, unit: "g", group: "Épicerie" },
      { name: "Beurre", qty: 30, unit: "g", group: "Produits laitiers" }
    ]
  },
  {
    id: "r14",
    name: "Gratin dauphinois",
    category: "dinner",
    prepTime: 60,
    servings: 4,
    ingredients: [
      { name: "Pommes de terre", qty: 1, unit: "kg", group: "Fruits & Légumes" },
      { name: "Crème fraîche", qty: 300, unit: "ml", group: "Produits laitiers" },
      { name: "Lait", qty: 200, unit: "ml", group: "Produits laitiers" },
      { name: "Ail", qty: 2, unit: "gousses", group: "Fruits & Légumes" },
      { name: "Gruyère râpé", qty: 100, unit: "g", group: "Produits laitiers" },
      { name: "Noix de muscade", qty: 1, unit: "pincée", group: "Épicerie" },
      { name: "Beurre", qty: 20, unit: "g", group: "Produits laitiers" }
    ]
  },
  {
    id: "r15",
    name: "Ratatouille",
    category: "dinner",
    prepTime: 45,
    servings: 4,
    ingredients: [
      { name: "Courgettes", qty: 2, unit: "pièces", group: "Fruits & Légumes" },
      { name: "Aubergine", qty: 1, unit: "pièce", group: "Fruits & Légumes" },
      { name: "Poivron rouge", qty: 1, unit: "pièce", group: "Fruits & Légumes" },
      { name: "Poivron jaune", qty: 1, unit: "pièce", group: "Fruits & Légumes" },
      { name: "Tomate", qty: 4, unit: "pièces", group: "Fruits & Légumes" },
      { name: "Oignon", qty: 1, unit: "pièce", group: "Fruits & Légumes" },
      { name: "Ail", qty: 3, unit: "gousses", group: "Fruits & Légumes" },
      { name: "Huile d'olive", qty: 40, unit: "ml", group: "Épicerie" },
      { name: "Herbes de Provence", qty: 5, unit: "g", group: "Épicerie" }
    ]
  },
  {
    id: "r16",
    name: "Omelette aux champignons",
    category: "dinner",
    prepTime: 15,
    servings: 1,
    ingredients: [
      { name: "Œufs", qty: 3, unit: "pièces", group: "Produits laitiers" },
      { name: "Champignons", qty: 100, unit: "g", group: "Fruits & Légumes" },
      { name: "Beurre", qty: 15, unit: "g", group: "Produits laitiers" },
      { name: "Persil", qty: 5, unit: "g", group: "Fruits & Légumes" },
      { name: "Sel", qty: 1, unit: "pincée", group: "Épicerie" },
      { name: "Poivre", qty: 1, unit: "pincée", group: "Épicerie" }
    ]
  },
  {
    id: "r17",
    name: "Soupe à l'oignon",
    category: "dinner",
    prepTime: 40,
    servings: 4,
    ingredients: [
      { name: "Oignon", qty: 4, unit: "pièces", group: "Fruits & Légumes" },
      { name: "Beurre", qty: 40, unit: "g", group: "Produits laitiers" },
      { name: "Bouillon de bœuf", qty: 1, unit: "L", group: "Épicerie" },
      { name: "Vin blanc", qty: 100, unit: "ml", group: "Épicerie" },
      { name: "Pain", qty: 4, unit: "tranches", group: "Boulangerie" },
      { name: "Gruyère râpé", qty: 100, unit: "g", group: "Produits laitiers" },
      { name: "Farine", qty: 15, unit: "g", group: "Épicerie" }
    ]
  },
  {
    id: "r18",
    name: "Steak-frites",
    category: "dinner",
    prepTime: 30,
    servings: 2,
    ingredients: [
      { name: "Steak de bœuf", qty: 2, unit: "pièces", group: "Viandes" },
      { name: "Pommes de terre", qty: 500, unit: "g", group: "Fruits & Légumes" },
      { name: "Huile de tournesol", qty: 500, unit: "ml", group: "Épicerie" },
      { name: "Beurre", qty: 20, unit: "g", group: "Produits laitiers" },
      { name: "Sel", qty: 1, unit: "pincée", group: "Épicerie" },
      { name: "Poivre", qty: 1, unit: "pincée", group: "Épicerie" }
    ]
  }
];

const INGREDIENT_GROUPS = [
  "Fruits & Légumes",
  "Viandes",
  "Poissons",
  "Produits laitiers",
  "Boulangerie",
  "Épicerie"
];

const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
const MEALS = [
  { key: "breakfast", label: "Matin", icon: "☀️" },
  { key: "lunch", label: "Midi", icon: "🌤️" },
  { key: "dinner", label: "Soir", icon: "🌙" }
];

const CATEGORY_LABELS = {
  breakfast: "Petit-déjeuner",
  lunch: "Déjeuner",
  dinner: "Dîner"
};
