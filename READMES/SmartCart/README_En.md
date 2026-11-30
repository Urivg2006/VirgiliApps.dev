# 🛒 Shopping List

A Flutter app for managing your **shopping list**, with Material 3 design and multilingual support.

The current version is **3.1**.

---

## ✨ Features

### Shopping list
- Add products with a name, quantity, price, **store**, and **product category**.
- Mark products as **purchased** (checkbox) or by tapping them.
- Remove products with a swipe, with an option to **undo**.
- **Search** for products by name (search bar in the header).
- Combine **product category** and **store filters**.
- A gradient **shopping summary** showing the number of products, total price, units, price per unit, purchased products, and most-used store.

### Categories
- **Product categories**: Fruit, Vegetables, Dairy, Meat, Fish, Eggs and deli meats, Frozen foods, Canned goods, Sweets and snacks, Seasonings and spices, Pasta and rice, Bakery, Slices and soy, Beverages, Cleaning, Personal care, and Other. Each has its own emoji.
- **Store**: free-text field with **autocomplete**. It only suggests stores the user has already used (if you have never entered “Consum,” it will not appear as a suggestion). Store filters on the main screen are **dynamic** (only stores currently in use are shown).

### Product details
- Detail screen with the category icon, name, quantity, unit price, total price, and store.
- **“Mark as purchased”** button.

### Languages
- Catalan (`ca`), Spanish (`es`), and English (`en`).
- Language selector in the navigation drawer.

### Currency
- Currency selection: euro (€), US dollar ($), and pound sterling (£).

### Other screens
- Help screen with the developer’s contact details.
- Payment and purchase history screens are planned for future versions.

---

## 📁 Project structure

```text
lib/
├── main.dart       # Entry point
├── models/         # Models and categories
├── providers/      # State management
├── screens/        # App screens
├── widgets/        # Reusable components
├── theme/          # Theme and colors
└── l10n/           # Translations and locale configuration
```

---

## 📄 About the project

Independently developed project. For more information, see the app’s **Help** screen or contact the developer.
