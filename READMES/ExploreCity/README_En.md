### ExploreCity

A Flutter (Material 3) app to discover, filter, and compare 10,000 cities around the world.
Production: https://explorecity.web.app

### Features

- City search with 10,000 cities loaded.
- Score from 0 to 100 with percentile normalization.
- 14 filters across 6 sections.
- Detail page with 7 metric sections: Demographics and Territory, Environment and Climate, Safety and Society, Economy and Costs, Services, Places of Interest, and Stay and Accommodation.
- Comparison of 2 to 4 cities.
- 50 languages, with Catalan as the base language.
- Contact and data reporting.

### City scoring

#### Normalization

Each metric is converted to a percentile rank from 0 to 1 within the loaded cities, so extreme values do not distort the scale. The final score is rescaled across the full 0–100 range: the best city gets 100 and the worst gets 0. Category subtotals are rescaled independently.

When a city has no direct value, the median for cities in the same country is used and it is marked as an estimate on the detail page, with an “Estimate” badge in the corresponding section. The value is indicative: it is useful for comparison, not as an exact measurement for that city.

#### Categories

- Demographics and Territory: population, area, and density.
- Environment and Climate: average, minimum, and maximum temperature, annual sunshine hours, and air quality (AQI).
- Safety and Society: safety index and English level.
- Economy and Costs: cost of living, average rent, and average net salary.
- Services: internet speed, transport cost, and healthcare index.
- Places of Interest: tourist attraction score, UNESCO sites, and example places.
- Stay and Accommodation: budget, mid-range, and luxury prices, and accommodation examples.

#### Profiles and weights

The score depends on the selected profile. Each profile distributes 100 points among the metrics: Balance, Budget, Quality of Life, Travel, and Family. In the weight table, an upward arrow means that the higher the value, the better; a downward arrow means that the lower the value, the better. Average temperature is scored based on proximity to the ideal range of 18 to 24 °C.

| Metric | Balance | Budget | Quality of Life | Travel | Family |
|---|---:|---:|---:|---:|---:|
| Safety index ↑ | 16 | 10 | 18 | 14 | 18 |
| English level ↑ | 5 | 4 | 6 | 6 | 6 |
| Cost of living ↓ | 11 | 20 | 5 | 4 | 12 |
| Average net salary ↑ | 11 | 8 | 5 | 0 | 8 |
| Average rent ↓ | 7 | 18 | 3 | 3 | 10 |
| Transport cost ↓ | 5 | 8 | 4 | 8 | 5 |
| Mid-range accommodation ↓ | 5 | 10 | 2 | 16 | 3 |
| Healthcare index ↑ | 14 | 6 | 20 | 3 | 16 |
| Internet ↑ | 9 | 6 | 12 | 3 | 6 |
| Air quality ↓ | 9 | 6 | 15 | 5 | 8 |
| Annual sunshine hours ↑ | 3 | 0 | 4 | 8 | 2 |
| Tourist attractions ↑ | 3 | 2 | 2 | 14 | 1 |
| UNESCO sites ↑ | 2 | 1 | 2 | 12 | 1 |
| Area ↑ | 0 | 0 | 0 | 0 | 2 |
| Density ↓ | 0 | 0 | 0 | 0 | 1 |
| Average temperature (ideal: 18–24 °C) | 0 | 1 | 2 | 4 | 1 |
| **Total** | **100** | **100** | **100** | **100** | **100** |

↑ higher is better · ↓ lower is better · Average temperature is scored by proximity to the ideal range, not by “the hotter, the better”.

### Languages

50 languages, with Catalan as the base language.

### Data sources

- Demographics and Territory: Wikidata · GeoNames
- Environment and Climate: Open-Meteo (ERA5 · CAMS)
- Safety and Society: Numbeo · EF English Proficiency Index
- Economy and Costs: Numbeo · SalaryExplorer
- Services: Ookla Speedtest Global Index · Numbeo
- Places of Interest: OpenStreetMap · UNESCO World Heritage Centre · Wikidata
- Stay and Accommodation: OpenStreetMap · Numbeo · Booking · Hostelworld

The data is indicative and may vary depending on the study year. When a city has no direct value, the median for its country is used and it is marked as an estimate on the detail page.

Attributions: © OpenStreetMap contributors (ODbL) · Wikidata (CC0) · GeoNames (CC BY 4.0) · Open-Meteo.

### Credits

VirgiliApps project — owner: Oriol Virgili Garrigós.
