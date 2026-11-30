# 🏊 Toca Piscina

An app for managing swimming pool reservations in a residential community, built with **Flutter** and **Firebase**.

## ✨ Features

- View the reservation calendar, with real-time updates.
- Create, edit, or cancel your reservations, subject to availability and pool hours.
- Prevents overlapping reservations and enforces the reservation limits configured for each user.
- Get local reminders one hour before reservations and notifications when other users make changes, on supported devices.
- Sign in with email and password, or with Google on supported platforms.
- Choose Catalan, Spanish, or English, and follow the system, light, or dark theme.

### Administration

Administrators can set regular opening hours, exceptional days, and closure periods; add maintenance slots; and manage users and their daily reservation limits.

## 🧰 Technologies

- **Flutter** for the cross-platform app.
- **Firebase Authentication** for sign-in.
- **Cloud Firestore** to store and sync data.
- **Cloud Functions** to send push notifications.

## 📁 Project structure

```text
lib/
├── main.dart       # Entry point
├── models/         # Users, reservations, and pool configuration
├── providers/      # State management
├── screens/        # Sign-in, calendar, reservations, and administration
├── services/       # Authentication, data, and notifications
├── widgets/        # Reusable components
└── l10n/           # Translations
functions/src/      # Backend notification functions
```

## 📄 License and trademarks

The code is released under the **Apache License 2.0**. See [LICENSE](LICENSE) for the full terms.

**Toca Piscina** and **Play Pool** are trademarks of Toca Piscina. The code license does not grant rights to use these trademarks. See [NOTICE](NOTICE) for more information.

**Copyright © 2026 Toca Piscina**
