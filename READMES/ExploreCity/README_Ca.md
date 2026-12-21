# ExploreCity

Aplicació per **descobrir, filtrar i comparar ciutats** segons les teves preferències: demografia, clima, seguretat, economia, serveis i turisme.

**Prova-la:** https://explorecity.web.app

Ja som l'app del món amb més ciutats comparables, amb un **76% de camps reals**: **15.000 ciutats** en **50 idiomes**.

## Funcionalitats

- **Cercador** de ciutats per nom o país, amb neteja ràpida.
- **Puntuació general de 0 a 100** per a cada ciutat, amb subtotals per categoria a la fitxa de detall.
- **Cinc perfils de preferència** —Equilibri, Pressupost, Qualitat de vida, Viatge i Família— que ajusten els pesos de la puntuació segons el que busques.
- **14 filtres** organitzats en 6 seccions: demografia, medi ambient, seguretat, economia, serveis i cultura/turisme.
- **Fitxa de detall** per ciutat: població, temperatura, salari, mètriques per categoria, llocs d'interès i exemples d'allotjament.
- **Comparador de 2 a 4 ciutats**, amb les mètriques en paral·lel i el millor valor de cada fila ressaltat.
- **50 idiomes**, cadascun amb la seva URL pròpia. Per exemple, la fitxa de Barcelona en anglès és a `/en/barcelona`.
- **Compartir** l'app o qualsevol ciutat amb un enllaç directe, amb vista prèvia per a WhatsApp i xarxes socials.
- **Contacte i report de dades** des de la mateixa app, per avisar-nos si veus una dada incorrecta.
- **Colabora**: donació voluntària per ajudar amb els costos de dades i allotjament, sense cap contraprestació.

## Com es puntuen les ciutats

Cada ciutat rep una puntuació general de 0 a 100 i uns subtotals per categoria, calculats a partir de les seves mètriques:

- Cada mètrica es converteix en un **rang percentil** (0–1) dins del conjunt de ciutats, perquè els valors extrems no aplanin la resta.
- La puntuació final **es reescala** perquè ocupi tot el rang 0–100: la millor ciutat puntua 100 i la pitjor, 0.
- Els subtotals de cada categoria **es reescalen** de manera independent, perquè les barres siguin comparables entre si.
- Si una ciutat no té una dada, aquella mètrica s'ignora per a ella i el pes es reparteix entre les mètriques disponibles.
- La temperatura es puntua per proximitat al rang ideal de 18–24 °C, no per «més calor, millor».

Les categories són demografia, seguretat, economia, serveis, medi ambient i interès turístic. El perfil per defecte és **Equilibri**, orientat a viure-hi; els altres perfils prioritzen, per exemple, el cost de vida, la sanitat i la seguretat, o les atraccions i el patrimoni UNESCO.

## Dades i estimacions

El dataset actual té **15.000 ciutats**, seleccionades amb un llindar de 10.000 habitants, sense excepcions. Un **76% dels camps són reals**; la resta són estimacions.

Quan no hi ha una dada directa d'una ciutat, s'utilitza una estimació a partir de la mediana del seu país, i la fitxa ho marca amb l'etiqueta **«Estimació»**. Això passa amb **12.788 de les 15.000 ciutats** en alguna secció socioeconòmica. La població, l'àrea, el clima i els llocs d'interès no es marquen mai com a estimació. Una estimació és una aproximació útil per comparar, no una dada exacta, i per això sempre va senyalada.

Les ciutats diferents que comparteixen nom es distingeixen amb la província o regió entre parèntesis, traduïda a l'idioma de la interfície.

## Fonts de dades

- **Wikidata**: població, àrea i coordenades.
- **GeoNames**: selecció i dades bàsiques de ciutats. GeoNames, llicència CC BY.
- **OpenStreetMap**: llocs d'interès i allotjaments reals. © OpenStreetMap contributors, llicència ODbL.
- **Open-Meteo**: clima i qualitat de l'aire.
- **Numbeo**: seguretat, cost de vida, lloguer i salari.
- **EF English Proficiency Index**: nivell d'anglès.
- **SalaryExplorer**: salaris.
- **Ookla Speedtest Global Index**: velocitat d'internet.
- **UNESCO**: llocs patrimoni mundial.
- **Preus d'allotjament**: Booking, Hostelworld i Numbeo.

Quan una font no té dada directa d'una ciutat, s'aplica l'estimació explicada a dalt i es marca com a tal.

## Tecnologia

ExploreCity està feta amb **Flutter** (Material 3) i **Firebase**, i funciona al navegador en 50 idiomes, amb una URL pròpia per a cada idioma i cada ciutat.

## Crèdits

Projecte de **VirgiliApps** — titular: Oriol Virgili Garrigós.
