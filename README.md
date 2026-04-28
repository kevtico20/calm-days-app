# Calm Days — Días en Calma

Una aplicación móvil de bienestar emocional diseñada para ayudarte a pausar antes de reaccionar. La premisa es simple: no se trata de ser perfecto, se trata de construir el hábito de detenerse un momento antes de actuar desde el enojo.

---

## ¿Qué hace la app?

Calm Days te permite registrar cómo manejaste tus emociones cada día, visualizar tu progreso y acceder a herramientas de apoyo cuando más las necesitas.

### Funciones principales

- **Racha de días en calma** — lleva la cuenta de cuántos días consecutivos lograste pausar antes de reaccionar.
- **Check-ins diarios** — registra tu estado emocional del día con tres opciones: *Hoy pausé*, *Me costó* o *Me alteré*.
- **Notas de reflexión** — escribe qué pasó y qué desencadenó la situación (discusión, celos, estrés, cansancio, inseguridad u otro).
- **Botón de emergencia** — guía paso a paso para calmarte cuando estás en el pico de la emoción.
- **Gráfico de progreso** — visualización de los últimos 7 días con código de colores.
- **Mensajes de apoyo** — mensajes contextuales que cambian según la hora del día.
- **Notificaciones** — recordatorios diarios a las 8:00 AM y a las 9:30 PM para hacer tu check-in.

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Expo ~54 + React Native 0.81 |
| Lenguaje | TypeScript (strict) |
| Navegación | Expo Router (file-based) |
| Estilos | NativeWind (Tailwind CSS para RN) |
| Almacenamiento | AsyncStorage (local, sin servidor) |
| Animaciones | React Native Reanimated |
| Notificaciones | Expo Notifications |
| Gráficos | react-native-chart-kit |
| Plataformas | Android · iOS · Web |

---

## Estructura del proyecto

```
src/modules/
├── home/           # Pantalla principal y contador de racha
├── checkins/       # Sistema de check-in diario e historial
├── messages/       # Mensajes motivacionales contextuales
├── emergency/      # Botón y guía de desescalada
├── notifications/  # Recordatorios programados
└── shared/         # Utilidades compartidas (storage)
```

---

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npx expo start

# Android
npx expo run:android

# iOS
npx expo run:ios
```

Requiere Node.js 18+ y Expo CLI instalado globalmente.

---

## Filosofía

La app no pide perfección. Cada día es una oportunidad de elegir la pausa sobre la reacción. Si un día fue difícil, la racha se reinicia — y eso también es parte del proceso.
