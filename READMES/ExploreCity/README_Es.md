### ExploreCity

Aplicación Flutter (Material 3) para descubrir, filtrar y comparar 10.000 ciudades de todo el mundo.
Producción: https://explorecity.web.app

### Funcionalidades

- Buscador de ciudades, con 10.000 ciudades cargadas.
- Puntuación de 0 a 100, con normalización por percentil.
- 14 filtros en 6 secciones.
- Ficha de detalle con 7 secciones de métricas: Demografía y Territorio, Medio Ambiente y Clima, Seguridad y Sociedad, Economía y Costes, Servicios, Lugares de Interés y Estancia y Alojamiento.
- Comparador de 2 a 4 ciudades.
- 50 idiomas, con el catalán como idioma base.
- Contacto e informes de datos.

### Puntuación de las ciudades

#### Normalización

Cada métrica se convierte en un rango percentil de 0 a 1 dentro de las ciudades cargadas, para que los valores extremos no distorsionen la escala. La puntuación final se vuelve a escalar a todo el rango de 0 a 100: la mejor ciudad obtiene 100 y la peor, 0. Los subtotales por categoría se reescalan de forma independiente.

Cuando una ciudad no tiene un dato directo, se asigna la mediana de las ciudades del mismo país y se marca como estimación en la ficha, con la insignia «Estimación» en el apartado correspondiente. El valor es orientativo: sirve para comparar, no como una medida exacta de esa ciudad.

#### Categorías

- Demografía y Territorio: población, área y densidad.
- Medio Ambiente y Clima: temperatura media, mínima y máxima, horas de sol al año y calidad del aire (AQI).
- Seguridad y Sociedad: índice de seguridad y nivel de inglés.
- Economía y Costes: coste de vida, alquiler medio y salario neto medio.
- Servicios: velocidad de internet, coste del transporte e índice de sanidad.
- Lugares de Interés: puntuación de atracciones turísticas, lugares UNESCO y ejemplos de lugares.
- Estancia y Alojamiento: precios económico, medio y de lujo, y ejemplos de alojamiento.

#### Perfiles y pesos

La puntuación depende del perfil elegido. Cada perfil distribuye 100 puntos entre las métricas: Equilibrio, Presupuesto, Calidad de vida, Viaje y Familia. En la tabla de pesos, una flecha hacia arriba significa que cuanto más alto sea el valor, mejor; una flecha hacia abajo significa que cuanto más bajo sea el valor, mejor. La temperatura media se puntúa por proximidad al rango ideal de 18 a 24 °C.

| Métrica | Equilibrio | Presupuesto | Calidad de vida | Viaje | Familia |
|---|---:|---:|---:|---:|---:|
| Índice de seguridad ↑ | 16 | 10 | 18 | 14 | 18 |
| Nivel de inglés ↑ | 5 | 4 | 6 | 6 | 6 |
| Coste de vida ↓ | 11 | 20 | 5 | 4 | 12 |
| Salario neto medio ↑ | 11 | 8 | 5 | 0 | 8 |
| Alquiler medio ↓ | 7 | 18 | 3 | 3 | 10 |
| Coste del transporte ↓ | 5 | 8 | 4 | 8 | 5 |
| Alojamiento de gama media ↓ | 5 | 10 | 2 | 16 | 3 |
| Índice de sanidad ↑ | 14 | 6 | 20 | 3 | 16 |
| Internet ↑ | 9 | 6 | 12 | 3 | 6 |
| Calidad del aire ↓ | 9 | 6 | 15 | 5 | 8 |
| Horas de sol al año ↑ | 3 | 0 | 4 | 8 | 2 |
| Atracciones turísticas ↑ | 3 | 2 | 2 | 14 | 1 |
| Lugares UNESCO ↑ | 2 | 1 | 2 | 12 | 1 |
| Área ↑ | 0 | 0 | 0 | 0 | 2 |
| Densidad ↓ | 0 | 0 | 0 | 0 | 1 |
| Temperatura media (ideal: 18–24 °C) | 0 | 1 | 2 | 4 | 1 |
| **Total** | **100** | **100** | **100** | **100** | **100** |

↑ cuanto más alto, mejor · ↓ cuanto más bajo, mejor · La temperatura media se puntúa por proximidad al rango ideal, no por «cuanto más calor, mejor».

### Idiomas

50 idiomas, con el catalán como idioma base.

### Fuentes de datos

- Demografía y Territorio: Wikidata · GeoNames
- Medio Ambiente y Clima: Open-Meteo (ERA5 · CAMS)
- Seguridad y Sociedad: Numbeo · EF English Proficiency Index
- Economía y Costes: Numbeo · SalaryExplorer
- Servicios: Ookla Speedtest Global Index · Numbeo
- Lugares de Interés: OpenStreetMap · UNESCO World Heritage Centre · Wikidata
- Estancia y Alojamiento: OpenStreetMap · Numbeo · Booking · Hostelworld

Los datos son orientativos y pueden variar según el año del estudio. Cuando una ciudad no tiene un dato directo, se asigna la mediana de su país y se marca como estimación en la ficha.

Atribuciones: © OpenStreetMap contributors (ODbL) · Wikidata (CC0) · GeoNames (CC BY 4.0) · Open-Meteo.

### Créditos

Proyecto de VirgiliApps — titular: Oriol Virgili Garrigós.
