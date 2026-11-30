# 🛒 Lista de la compra

Aplicación Flutter para gestionar la **lista de la compra**, con diseño Material 3 y soporte multilingüe.

La versión actual es la **3.1**.

---

## ✨ Funcionalidades

### Lista de la compra
- Añade productos con nombre, cantidad, precio, **tienda** y **categoría de producto**.
- Marca los productos como **comprados** (casilla de verificación) o tocándolos.
- Elimina productos deslizando el dedo, con opción para **deshacer**.
- **Búsqueda** de productos por nombre (barra de búsqueda en la cabecera).
- **Filtros por categoría de producto** y **por tienda**, combinables entre sí.
- **Resumen de la compra** con degradado: número de productos, precio total, unidades, precio por unidad, productos comprados y tienda más frecuente.

### Categorías
- **Categorías de productos**: Frutas, Verduras, Lácteos, Carne, Pescado, Huevos y embutidos, Congelados, Conservas, Dulces y aperitivos, Condimentos y especias, Pasta y arroz, Panadería, Rebanadas y soja, Bebidas, Limpieza, Higiene personal y Otros. Cada una tiene su emoji.
- **Tienda**: campo de texto libre con **autocompletado**. Solo sugiere las tiendas que el usuario ya ha utilizado (si nunca has escrito «Consum», no aparecerá como sugerencia). Los filtros de tienda de la pantalla principal son **dinámicos** (solo aparecen las tiendas que están en uso).

### Detalle del producto
- Pantalla de detalle con el icono de la categoría, nombre, cantidad, precio por unidad, precio total y tienda.
- Botón **«Marcar como comprado»**.

### Multilingüe
- Catalán (`ca`), español (`es`) e inglés (`en`).
- Selector de idioma en el menú lateral.

### Moneda
- Selección de moneda: euro (€), dólar ($) y libra (£).

### Otras pantallas
- Pantalla de ayuda con los datos de contacto del desarrollador.
- Las pantallas de pago e historial están previstas para próximas versiones.

---

## 📁 Estructura del proyecto

```text
lib/
├── main.dart       # Punto de entrada
├── models/         # Modelos y categorías
├── providers/      # Gestión del estado
├── screens/        # Pantallas de la aplicación
├── widgets/        # Componentes reutilizables
├── theme/          # Tema y colores
└── l10n/           # Traducciones y configuración regional
```

---

## 📄 Sobre el proyecto

Proyecto de desarrollo propio. Para más información, consulta la pantalla de **Ayuda** de la aplicación o contacta con el desarrollador.
