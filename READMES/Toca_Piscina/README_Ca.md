# 🏊 Toca Piscina

Aplicació per gestionar les reserves de la piscina d'una comunitat de veïns, desenvolupada amb **Flutter** i **Firebase**.

## ✨ Funcionalitats

- Consulta el calendari i les reserves, amb actualitzacions en temps real.
- Crea, modifica o cancel·la les teves reserves, subjecte a la disponibilitat i a l'horari de la piscina.
- Evita solapaments i aplica els límits de reserva configurats per a cada usuari.
- Rep recordatoris locals una hora abans de les reserves i notificacions dels canvis fets per altres usuaris, en dispositius compatibles.
- Inicia sessió amb correu electrònic i contrasenya o amb Google en les plataformes compatibles.
- Tria entre català, castellà i anglès, i entre el tema del sistema, clar o fosc.

### Administració

Els administradors poden configurar l'horari habitual, els dies excepcionals i els períodes de tancament; afegir franges de manteniment; i gestionar els usuaris i els seus límits diaris de reserva.

## 🧰 Tecnologies

- **Flutter** per a l'aplicació multiplataforma.
- **Firebase Authentication** per a l'autenticació.
- **Cloud Firestore** per desar i sincronitzar les dades.
- **Cloud Functions** per enviar notificacions push.

## 📁 Estructura del projecte

```text
lib/
├── main.dart       # Punt d'entrada
├── models/         # Usuaris, reserves i configuració de la piscina
├── providers/      # Gestió de l'estat
├── screens/        # Inici de sessió, calendari, reserves i administració
├── services/       # Autenticació, dades i notificacions
├── widgets/        # Components reutilitzables
└── l10n/           # Traduccions
functions/src/      # Funcions de backend per a notificacions
```

## 📄 Llicència i marques

El codi està publicat sota la **llicència Apache 2.0**. Consulta [LICENSE](LICENSE) per als termes complets.

**Toca Piscina** i **Play Pool** són marques de Toca Piscina. La llicència del codi no concedeix drets d'ús d'aquestes marques. Consulta [NOTICE](NOTICE) per a més informació.

**Copyright © 2026 Toca Piscina**
