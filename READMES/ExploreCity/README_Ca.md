### ExploreCity

Aplicació Flutter (Material 3) per descobrir, filtrar i comparar 10.000 ciutats d'arreu del món.
Producció: https://explorecity.web.app

### Funcionalitats

- Cercador de ciutats, amb 10.000 ciutats carregades.
- Puntuació de 0 a 100, amb normalització per percentil.
- 14 filtres en 6 seccions.
- Fitxa de detall amb 7 seccions de mètriques: Demografia i Territori, Medi Ambient i Clima, Seguretat i Societat, Economia i Costos, Serveis, Llocs d'Interès i Estada i Allotjament.
- Comparador de 2 a 4 ciutats.
- 50 idiomes, amb el català com a base.
- Contacte i reporte de dades.

### Puntuació de ciutats

#### Normalització

Cada mètrica es converteix en un rang percentil de 0 a 1 dins de les ciutats carregades, perquè els valors extrems no trenquin l'escala. La puntuació final es reescala a tot el rang de 0 a 100: la millor ciutat obté 100 i la pitjor, 0. Els subtotals per categoria es reescalen de forma independent.

Quan una ciutat no té una dada directa, s'assigna la mediana de les ciutats del mateix país i es marca com a estimació a la fitxa, amb la insígnia «Estimació» a l'apartat corresponent. El valor és orientatiu: serveix per comparar, no com a mesura exacta d'aquella ciutat.

#### Categories

- Demografia i Territori: població, àrea i densitat.
- Medi Ambient i Clima: temperatura mitjana, mínima i màxima, hores de sol a l'any i qualitat de l'aire (AQI).
- Seguretat i Societat: índex de seguretat i nivell d'anglès.
- Economia i Costos: cost de vida, lloguer mitjà i salari net mitjà.
- Serveis: velocitat d'internet, cost del transport i índex de sanitat.
- Llocs d'Interès: puntuació d'atraccions turístiques, llocs UNESCO i exemples de llocs.
- Estada i Allotjament: preus econòmic, mitjà i de luxe, i exemples d'allotjament.

#### Perfils i pesos

La puntuació depèn del perfil triat. Cada perfil reparteix 100 punts entre les mètriques: Equilibri, Pressupost, Qualitat de vida, Viatge i Família. A la taula de pesos, una fletxa cap amunt vol dir que com més alt és el valor, millor; una fletxa cap avall, que com més baix, millor. La temperatura mitjana puntua per proximitat al rang ideal de 18 a 24 °C.

| Mètrica | Equilibri | Pressupost | Qualitat de vida | Viatge | Família |
|---|---:|---:|---:|---:|---:|
| Índex de seguretat ↑ | 16 | 10 | 18 | 14 | 18 |
| Nivell d'anglès ↑ | 5 | 4 | 6 | 6 | 6 |
| Cost de vida ↓ | 11 | 20 | 5 | 4 | 12 |
| Salari net mitjà ↑ | 11 | 8 | 5 | 0 | 8 |
| Lloguer mitjà ↓ | 7 | 18 | 3 | 3 | 10 |
| Cost del transport ↓ | 5 | 8 | 4 | 8 | 5 |
| Allotjament de gamma mitjana ↓ | 5 | 10 | 2 | 16 | 3 |
| Índex de sanitat ↑ | 14 | 6 | 20 | 3 | 16 |
| Internet ↑ | 9 | 6 | 12 | 3 | 6 |
| Qualitat de l'aire ↓ | 9 | 6 | 15 | 5 | 8 |
| Hores de sol a l'any ↑ | 3 | 0 | 4 | 8 | 2 |
| Atraccions turístiques ↑ | 3 | 2 | 2 | 14 | 1 |
| Llocs UNESCO ↑ | 2 | 1 | 2 | 12 | 1 |
| Àrea ↑ | 0 | 0 | 0 | 0 | 2 |
| Densitat ↓ | 0 | 0 | 0 | 0 | 1 |
| Temperatura mitjana (ideal: 18–24 °C) | 0 | 1 | 2 | 4 | 1 |
| **Total** | **100** | **100** | **100** | **100** | **100** |

↑ com més alt, millor · ↓ com més baix, millor · La temperatura mitjana puntua per proximitat al rang ideal, no per «com més calor, millor».

### Idiomes

50 idiomes, amb el català com a idioma base.

### Fonts de dades

- Demografia i Territori: Wikidata · GeoNames
- Medi Ambient i Clima: Open-Meteo (ERA5 · CAMS)
- Seguretat i Societat: Numbeo · EF English Proficiency Index
- Economia i Costos: Numbeo · SalaryExplorer
- Serveis: Ookla Speedtest Global Index · Numbeo
- Llocs d'Interès: OpenStreetMap · UNESCO World Heritage Centre · Wikidata
- Estada i Allotjament: OpenStreetMap · Numbeo · Booking · Hostelworld

Les dades són orientatives i poden variar segons l'any de l'estudi. Quan una ciutat no té una dada directa, s'assigna la mediana del seu país i es marca com a estimació a la fitxa.

Atribucions: © OpenStreetMap contributors (ODbL) · Wikidata (CC0) · GeoNames (CC BY 4.0) · Open-Meteo.

### Crèdits

Projecte de VirgiliApps — titular: Oriol Virgili Garrigós.