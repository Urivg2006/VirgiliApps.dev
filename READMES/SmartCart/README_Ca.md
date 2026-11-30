# 🛒 Supermercat

Aplicació Flutter per gestionar la **llista de la compra**, amb disseny Material 3 i suport multilingüe.

La versió actual és la **3.1**.

---

## ✨ Funcionalitats

### Llista de la compra
- Afegeix productes amb nom, quantitat, preu, **tenda** i **categoria de producte**.
- Marca productes com a **comprats** (checkbox) o tocant-los.
- Elimina productes amb **swipe** (amb opció de **desfer**).
- **Cerca** de productes per nom (barra de cerca a la capçalera).
- **Filtres per categoria de producte** i **per tenda**, combinables entre si.
- **Resum de la compra** amb gradient: total de productes, preu total, unitats, preu per unitat, comprats i tenda més comuna.

### Categories
- **Categories de productes**: Fruites, Verdures, Lactis, Carn, Peix, Ous i embotits, Congelats, Conserves, Dolços i snacks, Condiments i espècies, Pasta i arròs, Forn, Llesques i soja, Begudes, Neteja, Higiene personal i Altres. Cada una amb el seu emoji.
- **Tenda**: camp de text lliure amb **autocompletat**. Només suggereix les tendes que l'usuari ja ha fet servir (si no has posat mai "Consum", no apareix com a suggeriment). Els filtres de tenda de la pantalla principal són **dinàmics** (només surten les tendes en ús).

### Detall del producte
- Pantalla de detall amb icona de la categoria, nom, quantitat, preu per unitat, preu total i tenda.
- Botó **"Marcar com a comprat"**.

### Multilingüe
- Català (`ca`), Espanyol (`es`) i Anglès (`en`).
- Selector d'idioma al menú (drawer).

### Moneda
- Selecció de moneda: Euro (€), Dòlar ($) i Lliura (£).


### Altres pantalles
- Pantalla d'ajuda amb les dades de contacte del desenvolupador.
- Les pantalles de pagament i historial estan previstes per a properes versions.

---

## 📁 Estructura del projecte

```
lib/
├── main.dart       # Punt d'entrada
├── models/         # Models i categories
├── providers/      # Gestió de l'estat
├── screens/        # Pantalles de l'aplicació
├── widgets/        # Components reutilitzables
├── theme/          # Tema i colors
└── l10n/           # Traduccions i configuració regional
```

---

## 📄 Sobre el projecte

Projecte de desenvolupament propi. Per a més informació, ves a la pantalla d'**Ajuda** de l'aplicació o contacta amb el desenvolupador.
