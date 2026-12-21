# ExploreCity

ExploreCity es una aplicación Flutter (Material 3) para **descubrir, filtrar y comparar ciudades** según preferencias como demografía, clima, seguridad, economía, servicios y turismo.

El flujo principal va desde el hero nocturno y los filtros de búsqueda hasta la ficha de detalle y un comparador paralelo de 2 a 4 ciudades.

**Producción:** https://explorecity.web.app

## Funcionalidades

- **Buscador de ciudades** por nombre o país, con limpieza rápida.
- **Puntuación general de 0 a 100**, calculada en la aplicación a partir de las métricas del dataset con normalización por percentil. Los subtotales por categoría aparecen en la ficha de detalle. Cinco perfiles de preferencia (Equilibrio, Presupuesto, Calidad de vida, Viaje y Familia) ajustan los pesos desde un desplegable en la cabecera de resultados.
- **14 filtros** organizados en 6 secciones: demografía, medio ambiente, seguridad, economía, servicios y cultura/turismo, dentro de un panel plegable.
- **Ficha de detalle** con población, temperatura, salario, 7 secciones de métricas, lugares de interés y ejemplos de alojamiento.
- **URLs localizadas y enlaces directos:** `/<idioma>/` para la portada y `/<idioma>/<id-ciudad>` para cada ficha (por ejemplo `/es/barcelona`). El idioma de la ruta tiene prioridad sobre el guardado y carga la ciudad directamente.
- **Compartir:** botones para compartir la aplicación y cada ciudad con `navigator.share`, o copiar el enlace si el navegador no permite compartir. Se generan vistas previas Open Graph/Twitter localizadas para WhatsApp y redes sociales.
- **Comparador de 2 a 4 ciudades** con las métricas en paralelo y el mejor valor de cada fila resaltado en verde.
- **50 idiomas**, con selector en la cabecera y preferencia guardada en el dispositivo. Cada idioma tiene su propia URL.
- **Contacto y informes de datos:** formulario que guarda los mensajes en Firestore.
- **Patrocinios:** bloques destacados en las secciones de alojamiento y lugares de interés, con checkout simulado y aprobación manual desde Firebase.
- **Colabora:** enlace opcional de donación con Stripe Payment Link y lista opcional de colaboradores que solo contiene nombres, nunca importes. Consulta [Colabora](#colabora).

## Puntuación de las ciudades

Cada ciudad recibe una **puntuación general de 0 a 100** y subtotales por categoría, calculados en la aplicación a partir del dataset (servido por la función `citiesData`). Al añadir o modificar ciudades, los percentiles y resultados se recalculan automáticamente al cargar los datos.

### Normalización

- Cada métrica se convierte en un **rango percentil** de 0 a 1 dentro del conjunto de ciudades cargadas. Así, los valores extremos no aplanan el resto de la escala.
- La puntuación final se vuelve a escalar al rango completo de 0 a 100: la mejor ciudad obtiene 100 y la peor 0.
- Los subtotales de cada categoría se reescalan de forma independiente para que las barras sean comparables.
- Si una ciudad no tiene dato directo, la métrica se ignora y su peso se reparte entre las métricas disponibles. `CityData.availableFields` distingue un campo ausente de un cero legítimo (transporte gratuito o 0 °C).

### Categorías

`demographics`, `safety`, `economy`, `services`, `environment` y `interest`. La ficha solo muestra las categorías con peso en el perfil activo.

### Perfiles y pesos

El perfil se elige desde el desplegable de la cabecera de resultados. **Equilibrio** es el perfil predeterminado y está orientado a la calidad de vida general.

| Métrica | Equilibrio | Presupuesto | Calidad de vida | Viaje | Familia |
|---|---:|---:|---:|---:|---:|
| `safetyIndex` ↑ | 16 | 10 | 18 | 14 | 18 |
| `englishLevel` ↑ | 5 | 4 | 6 | 6 | 6 |
| `costOfLivingIndex` ↓ | 11 | 20 | 5 | 4 | 12 |
| `avgNetSalaryEur` ↑ | 11 | 8 | 5 | 0 | 8 |
| `avgRentEur` ↓ | 7 | 18 | 3 | 3 | 10 |
| `transportCostEur` ↓ | 5 | 8 | 4 | 8 | 5 |
| `accommodationMidRangeEur` ↓ | 5 | 10 | 2 | 16 | 3 |
| `healthcareIndex` ↑ | 14 | 6 | 20 | 3 | 16 |
| `internetMbps` ↑ | 9 | 6 | 12 | 3 | 6 |
| `aqi` ↓ | 9 | 6 | 15 | 5 | 8 |
| `sunHoursPerYear` ↑ | 3 | 0 | 4 | 8 | 2 |
| `touristAttractions` ↑ | 3 | 2 | 2 | 14 | 1 |
| `unescoSites` ↑ | 2 | 1 | 2 | 12 | 1 |
| `areaKm2` ↑ | 0 | 0 | 0 | 0 | 2 |
| `density` ↓ | 0 | 0 | 0 | 0 | 1 |
| `avgTemperature` (ideal 18–24 °C) | 0 | 1 | 2 | 4 | 1 |
| **Total** | **100** | **100** | **100** | **100** | **100** |

↑ cuanto más alto, mejor · ↓ cuanto más bajo, mejor · `avgTemperature` se puntúa por proximidad al rango ideal, no por «cuanto más calor, mejor».

## Estructura del proyecto (`lib/`)

| Carpeta / archivo | Contenido |
|---|---|
| `main.dart` | Inicializa Firebase y Firebase App Check, lee el idioma inicial de la ruta `/<idioma>/...` o de la preferencia guardada y arranca la aplicación con `FilterScreen`. |
| `firebase_options.dart` | Configuración generada por FlutterFire para web, Android, iOS, macOS y Windows. |
| `screens/filter_screen.dart` | Pantalla inicial: hero, buscador, filtros, lista de resultados y botón de comparación. |
| `screens/city_detail_screen.dart` | Ficha de detalle de una ciudad. |
| `screens/compare_screen.dart` | Comparador paralelo de 2 a 4 ciudades. |
| `screens/sponsorship_screen.dart` | Formulario de negocio y checkout simulado del patrocinio. |
| `screens/methodology_screen.dart` | Explica cómo se obtienen los datos, cómo se puntúan y qué límites tienen. |
| `screens/support_screen.dart` | Pantalla Colabora: donación, opt-in y nombres publicados. |
| `widgets/hero_skyline.dart` | Fondo del hero (520–560 px según el ancho) con `assets/Skyline.jpg`. |
| `widgets/city_search_bar.dart` | Campo de búsqueda por nombre de ciudad o país. |
| `widgets/filter_dropdown.dart` | Desplegable de filtro reutilizable. |
| `widgets/city_list_tile.dart` | Fila de resultado con selección para comparar. |
| `widgets/city_card.dart` | Tarjeta de ciudad. |
| `widgets/category_section.dart` | Sección de métricas con color e icono por categoría. |
| `widgets/data_sources_card.dart` | Tarjeta con las fuentes de datos por categoría. |
| `widgets/feedback_sheet.dart` | Hoja inferior de contacto e informes de datos. |
| `widgets/sponsored_section.dart` | Bloque patrocinado con negocios activos y llamada a promocionar uno. |
| `services/city_service.dart` | Solicita el dataset a `citiesData` con App Check, lo guarda en memoria y reintenta con un token actualizado si recibe 403. |
| `services/locale_url*.dart` | Interpreta y actualiza rutas localizadas (`/<idioma>/` y `/<idioma>/<id-ciudad>`) con `history.replaceState` en web. |
| `services/share_service*.dart` | Comparte con `navigator.share` en web y, si falla, copia el enlace con `Clipboard`. |
| `services/city_score.dart` | Puntuación 0–100: percentiles, perfiles de pesos y subtotales por categoría. |
| `models/` | `City`, `CityData` (más de 20 métricas), `PlaceOfInterest`, `AccommodationExample`, `CityReport` y `Sponsorship`. |
| `data/languages.dart` | Lista de los 50 idiomas soportados. |
| `data/data_sources.dart` | Fuentes de datos por categoría. |
| `l10n6/` + `generated/` | 50 archivos `.arb` de traducción y código generado (no editar). |

## Datos (Firestore y función `citiesData`)

El dataset de ciudades se publica como JSON desde la Cloud Function `citiesData`, con App Check obligatorio. El resto de datos (informes, patrocinios y colaboradores) sigue en Cloud Firestore.

- **Colección `cities`:** un documento por ciudad con métricas, lugares de interés y alojamientos. Es la copia privada para correcciones manuales y solo puede accederse mediante Admin SDK.
- **Colección `reports`:** mensajes de contacto e informes de datos (texto de 1 a 2000 caracteres). Solo se permite crear desde el cliente.
- **Colección `sponsorships`:** negocios patrocinados. El cliente solo puede crear solicitudes `pending` y leer las que están `active`. La aprobación se hace desde la consola de Firebase.
- **Colección `supporters`:** colaboradores. El cliente solo puede crear solicitudes `pending` y leer las activas. El webhook de Stripe activa el documento después del pago.
- Las reglas están en `firestore.rules`.
- **Seed inicial:** `firestore_seed.json` contiene 10 ciudades: Barcelona, Madrid, Londres, París, Berlín, Roma, Lisboa, Ámsterdam, Tokio y Nueva York.
- **Scripts de importación** en `DB/`: `upload.js`, `upload_batch.js` y `add_cities.js`. Regeneran los JSON estimados y estáticos y actualizan `meta/cities` una sola vez al terminar una subida.

## Patrocinios

> **Estado actual: sección oculta.** El bloque **Patrocinado** está desactivado por defecto en `lib/data/feature_flags.dart` (`FeatureFlags.sponsorship`). Cuando está desactivado, la ficha no muestra el bloque ni consulta `sponsorships`. Para activarlo:
>
> ```bash
> flutter run --dart-define=SPONSORSHIP_ENABLED=true
> flutter build web --dart-define=SPONSORSHIP_ENABLED=true
> ```

Cuando se activa, el bloque **Patrocinado** aparece debajo de los ejemplos de las secciones **Estancia y Alojamiento** y **Lugares de interés**. Siempre muestra una llamada para promocionar un negocio, aunque no haya ningún patrocinio activo.

- **Plan único:** suscripción anual de **49 €/año** por ciudad y categoría.
- **Pago simulado:** el checkout es una demo con la tarjeta de prueba `4242 4242 4242 4242`.
- **Datos sensibles:** solo se guardan `cardLast4` y `paymentRef`; nunca el número completo ni el CVC.
- **Aprobación manual:** la solicitud comienza como `pending`. Un administrador establece `status: active`, `startsAt` y `expiresAt` (+1 año).

Crear un índice compuesto en Firestore:

- Colección: `sponsorships`
- Campos: `status` (ascendente) y `cityId` (ascendente)

Probarlo:

```bash
cd DB
node seed_sponsorships.js --check
node seed_sponsorships.js
```

## Colabora

La pantalla **Colabora** está disponible desde la cabecera y el pie legal. Permite una donación **voluntaria y sin contraprestación**: no da derecho a insignia, enlace, logo ni ventaja, y no genera factura.

### Configuración del Payment Link

En el Dashboard de Stripe, crea un Payment Link de tipo **«Customers choose what to pay»** con un título similar a **«Apoyo a los costes de datos y alojamiento de ExploreCity»**.

- Activa **Collect customer names → Individual names**.
- Activa **Collect customer addresses → Billing addresses only**.

Stripe recoge el nombre y la dirección de facturación necesarios para el justificante fiscal. ExploreCity no copia ni muestra estos datos en la aplicación; el administrador los consulta en el Dashboard de Stripe.

```bash
flutter build web --release --dart-define=SUPPORT_URL=https://buy.stripe.com/...
```

No se incorpora ninguna clave secreta en la aplicación.

### Webhook

`DB/functions/stripe_webhook.js` escucha `checkout.session.completed` y `checkout.session.async_payment_succeeded`, verifica la firma HMAC-SHA256 del cuerpo raw, lee `client_reference_id` y activa de forma idempotente `supporters/{id}`.

Despliegue y configuración:

```bash
cd DB/functions && npm install
firebase functions:secrets:set STRIPE_WEBHOOK_SECRET
firebase deploy --only functions,firestore:rules,hosting
```

Crea un endpoint **Live** en Stripe apuntando a la URL de la función `stripeWebhook` y copia su signing secret en `STRIPE_WEBHOOK_SECRET`. Nunca guardes el secreto en el repositorio.

### Colección `supporters`

| Campo | Tipo | Notas |
|---|---|---|
| `displayName` | string | Nombre o alias (1–40 caracteres); único campo público. |
| `status` | string | `pending` hasta el pago; `active` después del webhook. |
| `consent` | bool | Consentimiento expreso y revocable para publicar el nombre. |
| `clientReferenceId` | string | ID del documento enviado a Stripe. |
| `createdAt` | timestamp | Fecha de la solicitud. |
| `paidAt` | timestamp? | Fecha del pago confirmado. |
| `stripeSessionId` | string? | ID de sesión de Stripe (privado). |
| `amountTotal`, `currency`, `paymentStatus` | privados | Justificante fiscal; nunca se muestran en la aplicación. |

La aplicación hace una sola lectura con `status == active` y muestra solo `displayName`. La retirada del nombre se solicita por correo a `ovirgilig@gmail.com`.

## Notificaciones por correo

Cuando alguien envía un informe/sugerencia o crea o modifica un patrocinio, las Cloud Functions `reportsNotifier`, `sponsorshipsNotifier` y `sponsorshipsNotifierUpdate` envían un correo al administrador.

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=ovirgilig@gmail.com
SMTP_FROM=ovirgilig@gmail.com
ADMIN_EMAIL=ovirgilig@gmail.com
```

La configuración no sensible va en `DB/functions/.env` (no versionado). La contraseña se guarda en Secret Manager:

```bash
firebase functions:secrets:set SMTP_PASS --project comparecity-26
firebase deploy --only functions:reportsNotifier,functions:sponsorshipsNotifier,functions:sponsorshipsNotifierUpdate --project comparecity-26
```

Con Gmail se usa una contraseña de aplicación de 16 caracteres y verificación en dos pasos. El secreto nunca debe guardarse en el repositorio.

## Metodología

La página `screens/methodology_screen.dart` explica cómo se obtienen los datos, qué fuentes se usan por categoría, cómo se calcula la puntuación de 0 a 100 y qué límites tiene la información.

- **Año de actualización:** `DataMeta.dataYear` en `lib/data/data_meta.dart` indica cuándo se revisó o amplió la base, no el año de todos los datos subyacentes.
- **Estimaciones:** los índices socioeconómicos construidos con medianas de país aparecen como **«Estimación»** en la ficha. La fuente de verdad es `DB/estimated_cities.csv`; `DB/make_static_json.js` añade `estimated` y `estimatedSections` al JSON de `citiesData`.
- **Cobertura:** se lee de `citiesData?meta=1` con App Check. Si falla, la línea se oculta y la aplicación sigue funcionando.
- **Idiomas:** el texto completo se mantiene en `app_ca`, `app_es`, `app_en` y `app_pt`; el resto recurre al inglés.
- **Fuentes por categoría:** la lista se define una sola vez en `lib/data/data_sources.dart` y se comparte con la tarjeta de fuentes.

## Idiomas

Hay 50 idiomas en `lib/l10n6/app_*.arb`. `app_en.arb` es la plantilla, `l10n.yaml` define la generación de localizaciones, el catalán es el idioma predeterminado y el código generado se guarda en `lib/generated/`.

El idioma se conserva entre sesiones. En web, la barra de dirección refleja el idioma efectivo:

- `/` — catalán por defecto
- `/<idioma>/` — portada localizada
- `/<idioma>/<id-ciudad>` — ficha localizada
- `/data/cities.json` redirige a `/`

Los nombres de ciudad se resuelven desde `localized_names.dart`, `city_exonyms.dart` y `region_names.dart`. La misma lógica se exporta a `localized_names.json` y se usa en `cityShare`.

## URLs localizadas y compartir

- La aplicación lee el primer segmento de la ruta como idioma y el segundo como `cityId`. Una ruta directa de ciudad tiene prioridad sobre el idioma guardado.
- `tool/generate_localized_pages.js` genera páginas estáticas localizadas en `build/web/<idioma>/`.
- `DB/functions/city_share.js` responde a las reescrituras `/<idioma>/**` de Hosting con metadatos OG/Twitter localizados y devuelve 404 `noindex` para ciudades desconocidas.
- La imagen OG genérica es `web/og-image.jpg` (1200×630), servida en `https://explorecity.web.app/og-image.jpg`.
- Si `navigator.share` no está disponible o falla, la aplicación copia el enlace y muestra un aviso localizado.

## Firebase

- **Proyecto:** `comparecity-26` (`.firebaserc`)
- **Application ID / Bundle ID:** `dev.virgiliapps.explorecity`
- **Hosting:** sirve `build/web`, con rutas localizadas reescribidas a `cityShare` y el resto a `/index.html`.
- **Función de datos:** `citiesData` (HTTPS, `europe-west1`) requiere Firebase App Check.
- **Función de compartir:** `cityShare` (HTTPS, `europe-west1`) sirve páginas públicas de vista previa.
- **App Check:** reCAPTCHA Enterprise se inicializa en `lib/main.dart`; cada petición de datos envía `X-Firebase-AppCheck`.
- Dependencias principales: `firebase_core`, `firebase_app_check`, `cloud_firestore`, `flutter_localizations`, `intl`, `http`, `shared_preferences`, `url_launcher` y `web`.

## Datos de ciudades

El dataset actual contiene **15.000 ciudades** (12.788 marcadas como estimaciones). La aplicación hace una petición a la Cloud Function `citiesData` y no lee Firestore ni archivos públicos de Hosting directamente.

- `citiesData` está definida en `DB/functions/cities_data.js`.
- El JSON estático se comprime con gzip cuando está disponible y usa respuestas ETag/304.
- `Cache-Control` es `private, no-store`.
- Los tokens de App Check inválidos o ausentes reciben **403**.
- `DB/make_static_json.js` lee `DB/ciutats.json` y `DB/estimated_cities.csv` y genera `cities.json`, `cities.json.gz` y `cities.meta.json`.
- `DB/make_share_index.js` genera `cities_share.json` para `cityShare` sin cambiar la versión de `citiesData`.
- `upload.js` admite `--prune` para eliminar IDs de Firestore que ya no estén en el JSON.

Durante el desarrollo local, la aplicación apunta a la función de producción. Añade un token de depuración y pásalo con:

```bash
flutter run --dart-define=APP_CHECK_DEBUG_TOKEN=...
```

También existen las opciones `CITY_DATA_URL` y `RECAPTCHA_ENTERPRISE_SITE_KEY`.

## Instalación y ejecución

Requisitos: SDK de Flutter y acceso al proyecto Firebase.

```bash
flutter pub get
flutter gen-l10n
flutter run
```

Compilación web:

```bash
flutter build web --release
```

APK de Android:

```bash
flutter build apk --release
```

En Windows con Smart App Control:

```powershell
flutter build apk --release --android-skip-build-dependency-validation --target-platform android-arm64 --no-tree-shake-icons
flutter build web --release --no-tree-shake-icons --no-wasm-dry-run
```

`--no-tree-shake-icons` incluye la fuente completa de Material Icons. `--no-wasm-dry-run` evita la comprobación adicional de WASM.

## Despliegue

Orden recomendado: generar datos y textos, desplegar funciones, construir con páginas localizadas, desplegar Hosting y verificar.

```bash
# Generar datos e índice de compartir
node DB/make_static_json.js
node DB/make_share_index.js

# Exportar nombres localizados y textos compartidos
dart run tool/export_localized_names.dart
node tool/generate_localized_pages.js --share-only

# Desplegar funciones
firebase deploy --only functions

# Compilar
flutter build web --release

# Generar páginas estáticas localizadas
node tool/generate_localized_pages.js

# Publicar Hosting
firebase deploy --only hosting
```

Importar ciudades:

```bash
cd DB
npm install
node upload.js
```

`citiesData` solo sirve datos con un token válido de App Check. Después del despliegue, una aplicación antigua abierta puede seguir usando el JSON que ya tiene en memoria, pero una recarga requiere el nuevo build.

## Estimaciones

`DB/estimated_cities.csv` es la fuente de verdad de la insignia **«Estimación»**. Una ciudad entra en el archivo cuando coincide exactamente en 13 valores socioeconómicos con otra ciudad del mismo país. Representa la mediana o plantilla del país, no una medida propia.

La insignia solo se aplica a Seguridad y Sociedad, Economía y Costes, y Servicios. Población, área, clima y lugares de interés nunca se marcan.

Para cambiar el criterio de estimación:

```bash
python DB/estimated_cities.py
node DB/make_static_json.js
node DB/make_share_index.js
firebase deploy --only functions
```

Después de editar archivos ARB o nombres localizados, vuelve a generar las localizaciones y las páginas antes de compilar y desplegar.

## Fuentes de datos

Wikidata (QLever: población, área y coordenadas) · Open-Meteo (ERA5: clima; CAMS: calidad del aire) · Numbeo (seguridad, coste de vida, alquiler y salario) · EF English Proficiency Index · SalaryExplorer · Ookla Speedtest Global Index (internet) · UNESCO · Precios de alojamiento (Booking, Hostelworld, Numbeo).

Cuando no existe un dato directo de una ciudad, se usa la mediana del país y se marca como estimación.

## Créditos

Proyecto de **VirgiliApps** — titular: Oriol Virgili Garrigós.
