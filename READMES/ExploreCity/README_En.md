# ExploreCity

ExploreCity is a Flutter (Material 3) app for **discovering, filtering, and comparing cities** according to preferences such as demographics, climate, safety, economy, services, and tourism.

The main flow goes from the nighttime hero and search filters to the city detail page and a side-by-side comparison of 2 to 4 cities.

**Production:** https://explorecity.web.app

## Features

- **City search** by name or country, with a quick-clear control.
- **Overall score from 0 to 100**, calculated in the app from dataset metrics using percentile normalization. Category subtotals are shown on the detail page. Five preference profiles (Balanced, Budget, Quality of Life, Travel, and Family) adjust the weights from a dropdown in the results header. Results are sorted from highest to lowest score and include a badge for each city.
- **14 filters** organized into 6 sections: demographics, environment, safety, economy, services, and culture/tourism, inside a collapsible panel.
- **City detail page** with population, temperature, salary, 7 metric sections, points of interest, and accommodation examples.
- **Localized URLs and direct links:** `/<language>/` for the home page and `/<language>/<city-id>` for detail pages (for example `/en/barcelona`). A route language takes precedence over the saved preference and opens the requested city directly.
- **Sharing:** buttons share the app and individual cities using `navigator.share`, or copy the link when the browser does not support sharing. Localized Open Graph/Twitter preview pages are generated for WhatsApp and social networks.
- **Comparison of 2 to 4 cities** with parallel metrics and the best value in each row highlighted in green.
- **50 languages**, with a header selector and a preference saved on the device. Each language has its own URL.
- **Contact and data reports:** a form that saves messages to Firestore.
- **Sponsorships:** featured blocks in the accommodation and points-of-interest sections, with a simulated checkout and manual approval in Firebase.
- **Support:** an optional Stripe Payment Link donation and an optional supporter list containing names only, never amounts. See [Support](#support).

## City scoring

Each city receives an **overall score from 0 to 100** and category subtotals calculated in the app from the city dataset (served by the `citiesData` function). When cities are added or changed, percentiles and scores are recalculated automatically as the data loads.

### Normalization

- Each metric is converted into a **percentile rank** from 0 to 1 across the loaded city set. This prevents extreme values from distorting the rest of the scale.
- The final score is rescaled to the full 0–100 range: the best city gets 100 and the worst gets 0.
- Category subtotals are rescaled independently so that their bars remain comparable.
- If a city has no value for a metric, the metric is ignored for that city and its weight is redistributed among the available metrics. `CityData.availableFields` distinguishes an absent field from a legitimate zero (free transport or 0 °C).

### Categories

`demographics`, `safety`, `economy`, `services`, `environment`, and `interest`. The detail page only shows categories with weight in the active profile.

### Profiles and weights

The profile is selected from the results-header dropdown. **Balanced** is the default and is oriented toward general quality of life.

| Metric | Balanced | Budget | Quality of Life | Travel | Family |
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

↑ higher is better · ↓ lower is better · `avgTemperature` is scored by proximity to the ideal range, not by “the hotter, the better.”

## Project structure (`lib/`)

| Folder / file | Purpose |
|---|---|
| `main.dart` | Initializes Firebase and Firebase App Check, reads the initial language from `/<language>/...` or from the saved preference, and starts the app with `FilterScreen`. |
| `firebase_options.dart` | FlutterFire-generated configuration for web, Android, iOS, macOS, and Windows. |
| `screens/filter_screen.dart` | Main screen: hero, search, filters, results, and comparison button. |
| `screens/city_detail_screen.dart` | City detail page. |
| `screens/compare_screen.dart` | Side-by-side comparison of 2 to 4 cities. |
| `screens/sponsorship_screen.dart` | Business form and simulated sponsorship checkout. |
| `screens/methodology_screen.dart` | Explains data sources, scoring, and limitations. |
| `screens/support_screen.dart` | Support page: donation, opt-in, and published supporter names. |
| `widgets/hero_skyline.dart` | Hero background (520–560 px depending on width) using `assets/Skyline.jpg`. |
| `widgets/city_search_bar.dart` | Search field for city or country name. |
| `widgets/filter_dropdown.dart` | Reusable filter dropdown. |
| `widgets/city_list_tile.dart` | Result row with comparison selection. |
| `widgets/city_card.dart` | City card. |
| `widgets/category_section.dart` | Metric section with category color and icon. |
| `widgets/data_sources_card.dart` | Card containing category data sources. |
| `widgets/feedback_sheet.dart` | Bottom sheet for contact and data reports. |
| `widgets/sponsored_section.dart` | Featured block with active businesses and a promotion call-to-action. |
| `services/city_service.dart` | Requests the `citiesData` dataset using Firebase App Check, caches it in memory, and retries with a refreshed token after 403. |
| `services/locale_url*.dart` | Parses and updates localized routes (`/<language>/` and `/<language>/<city-id>`) using `history.replaceState` on web. |
| `services/share_service*.dart` | Uses `navigator.share` on web and falls back to `Clipboard` copying. |
| `services/city_score.dart` | 0–100 scoring: percentiles, profile weights, and category subtotals. |
| `models/` | `City`, `CityData` (20+ metrics), `PlaceOfInterest`, `AccommodationExample`, `CityReport`, and `Sponsorship`. |
| `data/languages.dart` | List of the 50 supported languages. |
| `data/data_sources.dart` | Data sources by category. |
| `l10n6/` + `generated/` | 50 `.arb` translation files and generated code (do not edit generated code). |

## Data (Firestore and `citiesData`)

The city dataset is published as JSON by the `citiesData` Cloud Function and requires Firebase App Check. Other data, including reports, sponsorships, and supporters, remains in Cloud Firestore.

- **`cities` collection:** one document per city containing metrics, points of interest, and accommodation. It is a private copy for manual corrections and is accessible only through the Admin SDK.
- **`reports` collection:** contact and data-report messages (1 to 2000 characters). Only creation is allowed to clients.
- **`sponsorships` collection:** sponsored businesses. The client can create only `pending` requests and read `active` requests. Approval is performed from the Firebase console.
- **`supporters` collection:** supporters. The client can create `pending` requests and read active ones; the Stripe webhook activates the document after payment.
- Firestore rules are in `firestore.rules`.
- **Initial seed:** `firestore_seed.json` contains 10 cities: Barcelona, Madrid, London, Paris, Berlin, Rome, Lisbon, Amsterdam, Tokyo, and New York.
- **Import scripts** under `DB/`: `upload.js`, `upload_batch.js`, and `add_cities.js`. They regenerate the estimated and static JSON files and update `meta/cities` once at the end of an upload.

## Sponsorships

> **Current status: hidden section.** The **Sponsored** block is disabled by default in `lib/data/feature_flags.dart` (`FeatureFlags.sponsorship`). When disabled, city detail pages do not render the block or query `sponsorships`. To enable it:
>
> ```bash
> flutter run --dart-define=SPONSORSHIP_ENABLED=true
> flutter build web --dart-define=SPONSORSHIP_ENABLED=true
> ```

When enabled, the **Sponsored** block appears below accommodation and point-of-interest examples. It always includes a promotion call-to-action, even if no sponsorship is active.

- **Single plan:** annual subscription of **€49/year** per city and category.
- **Simulated payment:** checkout is a demo with test card `4242 4242 4242 4242`.
- **Sensitive data:** only `cardLast4` and `paymentRef` are stored; never the full card number or CVC.
- **Manual approval:** requests start as `pending`. An administrator sets `status: active`, `startsAt`, and `expiresAt` (+1 year).

Create a compound Firestore index:

- Collection: `sponsorships`
- Fields: `status` (ascending) and `cityId` (ascending)

Test it locally:

```bash
cd DB
node seed_sponsorships.js --check
node seed_sponsorships.js
```

## Support

The **Support** screen is available from the header and legal footer. It offers a **voluntary, consideration-free** donation: it grants no badge, link, logo, or benefit and generates no invoice.

### Payment Link configuration

In the Stripe Dashboard, create a Payment Link of type **“Customers choose what to pay”** with a title similar to **“Support ExploreCity data and hosting costs”**.

- Enable **Collect customer names → Individual names**.
- Enable **Collect customer addresses → Billing addresses only**.

Stripe collects the name and billing address required for the tax receipt. ExploreCity does not copy or display these fields in the app; they are available to the administrator in the Stripe Dashboard.

```bash
flutter build web --release --dart-define=SUPPORT_URL=https://buy.stripe.com/...
```

No secret key is embedded in the app.

### Webhook

`DB/functions/stripe_webhook.js` listens to `checkout.session.completed` and `checkout.session.async_payment_succeeded`, verifies the raw-body HMAC-SHA256 signature, reads `client_reference_id`, and idempotently activates `supporters/{id}`.

Deploy and configure the webhook:

```bash
cd DB/functions && npm install
firebase functions:secrets:set STRIPE_WEBHOOK_SECRET
firebase deploy --only functions,firestore:rules,hosting
```

Create a **Live** endpoint in the Stripe Dashboard pointing to the `stripeWebhook` function URL and copy its signing secret to `STRIPE_WEBHOOK_SECRET`. Never commit the secret to the repository.

### Supporter collection

| Field | Type | Notes |
|---|---|---|
| `displayName` | string | Name or alias (1–40 characters); the only public field. |
| `status` | string | `pending` until payment, `active` after the webhook. |
| `consent` | bool | Express and revocable consent to publish the name. |
| `clientReferenceId` | string | Document ID sent to Stripe. |
| `createdAt` | timestamp | Request date. |
| `paidAt` | timestamp? | Confirmed payment date. |
| `stripeSessionId` | string? | Stripe session ID (private). |
| `amountTotal`, `currency`, `paymentStatus` | private | Tax receipt fields; never displayed in the app. |

The app performs one active-status read and shows only `displayName`. Names can be removed by email to `ovirgilig@gmail.com`.

## Email notifications

When someone sends a report/suggestion or creates or modifies a sponsorship, the `reportsNotifier`, `sponsorshipsNotifier`, and `sponsorshipsNotifierUpdate` Cloud Functions send an email to the administrator.

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=ovirgilig@gmail.com
SMTP_FROM=ovirgilig@gmail.com
ADMIN_EMAIL=ovirgilig@gmail.com
```

Place non-sensitive configuration in `DB/functions/.env` (not versioned). Store the password in Secret Manager:

```bash
firebase functions:secrets:set SMTP_PASS --project comparecity-26
firebase deploy --only functions:reportsNotifier,functions:sponsorshipsNotifier,functions:sponsorshipsNotifierUpdate --project comparecity-26
```

With Gmail, use a 16-character app password with two-step verification enabled. The secret must never be committed to the repository.

## Methodology

The `screens/methodology_screen.dart` page explains how data is obtained, which sources are used for each category, how the 0–100 score is calculated, and what limitations apply.

- **Update year:** `DataMeta.dataYear` in `lib/data/data_meta.dart` indicates when the database was reviewed or expanded, not the year of every underlying dataset.
- **Estimates:** socioeconomic indexes built from country medians are marked **“Estimate”** on the detail page. The source of truth is `DB/estimated_cities.csv`; `DB/make_static_json.js` injects `estimated` and `estimatedSections` into the `citiesData` JSON.
- **Coverage:** read from `citiesData?meta=1` using App Check. If it fails, the coverage line is hidden and the app remains usable.
- **Languages:** the complete text is maintained in `app_ca`, `app_es`, `app_en`, and `app_pt`; other languages fall back to English.
- **Category sources:** the source list is defined once in `lib/data/data_sources.dart` and shared with the source card.

## Languages

There are 50 languages under `lib/l10n6/app_*.arb`. `app_en.arb` is the template, `l10n.yaml` defines localization generation, Catalan is the app default, and generated code goes under `lib/generated/`.

The language selector remains between sessions. On web, the address bar reflects the effective language:

- `/` — Catalan by default
- `/<language>/` — localized home page
- `/<language>/<city-id>` — localized city detail
- `/data/cities.json` redirects to `/`

Localized city names are resolved from `localized_names.dart`, then `city_exonyms.dart` and `region_names.dart`. The same logic is exported to `localized_names.json` and used by `cityShare`.

## Localized URLs and sharing

- The app reads the first route segment as language and the second segment as `cityId`. A direct city route takes precedence over the saved language.
- `tool/generate_localized_pages.js` generates localized static pages under `build/web/<language>/`.
- `DB/functions/city_share.js` responds to Hosting rewrites at `/<language>/**` with localized OG/Twitter metadata and returns 404 `noindex` for unknown cities.
- The generic OG image is `web/og-image.jpg` (1200×630), served as `https://explorecity.web.app/og-image.jpg`.
- If `navigator.share` is unavailable or fails, the app copies the link and shows a localized notice.

## Firebase

- **Project:** `comparecity-26` (`.firebaserc`)
- **Application ID / Bundle ID:** `dev.virgiliapps.explorecity`
- **Hosting:** serves `build/web`, with localized routes rewritten to `cityShare` and all remaining routes to `/index.html`.
- **Data function:** `citiesData` (HTTPS, `europe-west1`) requires Firebase App Check.
- **Sharing function:** `cityShare` (HTTPS, `europe-west1`) serves public preview pages.
- **App Check:** reCAPTCHA Enterprise is initialized in `lib/main.dart`, and every data request sends `X-Firebase-AppCheck`.
- Key dependencies: `firebase_core`, `firebase_app_check`, `cloud_firestore`, `flutter_localizations`, `intl`, `http`, `shared_preferences`, `url_launcher`, and `web`.

## City data

The current dataset contains **15,000 cities** (12,788 marked as estimates). The app makes one request to the `citiesData` Cloud Function and does not read Firestore or public Hosting files directly.

- `citiesData` is defined in `DB/functions/cities_data.js`.
- Static JSON is compressed with gzip when supported and uses ETag/304 responses.
- Cache-Control is `private, no-store`.
- Invalid or missing App Check tokens receive **403**.
- `DB/make_static_json.js` reads `DB/ciutats.json` and `DB/estimated_cities.csv` and generates `cities.json`, `cities.json.gz`, and `cities.meta.json`.
- `DB/make_share_index.js` generates `cities_share.json` for `cityShare` without changing the `citiesData` version.
- `upload.js` supports `--prune` to remove Firestore IDs that are no longer present in the JSON.

During local development, the app points to the production function. Add a debug token and pass it with:

```bash
flutter run --dart-define=APP_CHECK_DEBUG_TOKEN=...
```

Other overrides include `CITY_DATA_URL` and `RECAPTCHA_ENTERPRISE_SITE_KEY`.

## Installation and running

Requirements: Flutter SDK and access to the Firebase project.

```bash
flutter pub get
flutter gen-l10n
flutter run
```

Web build:

```bash
flutter build web --release
```

Android APK:

```bash
flutter build apk --release
```

On Windows with Smart App Control:

```powershell
flutter build apk --release --android-skip-build-dependency-validation --target-platform android-arm64 --no-tree-shake-icons
flutter build web --release --no-tree-shake-icons --no-wasm-dry-run
```

`--no-tree-shake-icons` includes the complete Material Icons font. `--no-wasm-dry-run` skips the extra WASM check.

## Deployment

Recommended order: generate data and text, deploy functions, build with localized pages, deploy Hosting, and verify.

```bash
# Generate data and share index
node DB/make_static_json.js
node DB/make_share_index.js

# Export localized names and share text
dart run tool/export_localized_names.dart
node tool/generate_localized_pages.js --share-only

# Deploy functions
firebase deploy --only functions

# Build
flutter build web --release

# Generate localized static pages
node tool/generate_localized_pages.js

# Publish Hosting
firebase deploy --only hosting
```

Import cities:

```bash
cd DB
npm install
node upload.js
```

`citiesData` only serves data with a valid App Check token. After deployment, an older open app may continue using its in-memory JSON, but a reload requires the new build.

## Estimates

`DB/estimated_cities.csv` is the source of truth for the **Estimate** badge. A city enters the file when it matches 13 socioeconomic values with another city in the same country. It represents the country median or template, not a city-specific measurement.

The badge applies only to Safety and Society, Economy and Costs, and Services. Population, area, climate, and points of interest are never marked.

To change the estimation criteria:

```bash
python DB/estimated_cities.py
node DB/make_static_json.js
node DB/make_share_index.js
firebase deploy --only functions
```

After editing ARB files or localized names, regenerate Flutter localizations and localized pages before rebuilding and deploying.

## Data sources

Wikidata (QLever: population, area, and coordinates) · Open-Meteo (ERA5: climate; CAMS: air quality) · Numbeo (safety, cost of living, rent, and salary) · EF English Proficiency Index · SalaryExplorer · Ookla Speedtest Global Index (internet) · UNESCO · Accommodation prices (Booking, Hostelworld, Numbeo).

When no direct city value is available, the country median is used and marked as an estimate.

## Credits

Project by **VirgiliApps** — owner: Oriol Virgili Garrigós.
