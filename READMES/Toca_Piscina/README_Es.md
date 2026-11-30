# 🏊 Toca Piscina

Aplicación para gestionar las reservas de la piscina de una comunidad de vecinos, desarrollada con **Flutter** y **Firebase**.

## ✨ Funcionalidades

- Consulta el calendario y las reservas, con actualizaciones en tiempo real.
- Crea, modifica o cancela tus reservas, según la disponibilidad y el horario de la piscina.
- Evita solapamientos y aplica los límites de reserva configurados para cada usuario.
- Recibe recordatorios locales una hora antes de las reservas y notificaciones de los cambios realizados por otros usuarios, en dispositivos compatibles.
- Inicia sesión con correo electrónico y contraseña o con Google en las plataformas compatibles.
- Elige entre catalán, castellano e inglés, y entre el tema del sistema, claro u oscuro.

### Administración

Los administradores pueden configurar el horario habitual, los días excepcionales y los periodos de cierre; añadir franjas de mantenimiento; y gestionar los usuarios y sus límites diarios de reserva.

## 🧰 Tecnologías

- **Flutter** para la aplicación multiplataforma.
- **Firebase Authentication** para la autenticación.
- **Cloud Firestore** para guardar y sincronizar los datos.
- **Cloud Functions** para enviar notificaciones push.

## 📁 Estructura del proyecto

```text
lib/
├── main.dart       # Punto de entrada
├── models/         # Usuarios, reservas y configuración de la piscina
├── providers/      # Gestión del estado
├── screens/        # Inicio de sesión, calendario, reservas y administración
├── services/       # Autenticación, datos y notificaciones
├── widgets/        # Componentes reutilizables
└── l10n/           # Traducciones
functions/src/      # Funciones de backend para notificaciones
```

## 📄 Licencia y marcas

El código está publicado bajo la **licencia Apache 2.0**. Consulta [LICENSE](LICENSE) para ver los términos completos.

**Toca Piscina** y **Play Pool** son marcas de Toca Piscina. La licencia del código no concede derechos de uso de estas marcas. Consulta [NOTICE](NOTICE) para obtener más información.

**Copyright © 2026 Toca Piscina**
