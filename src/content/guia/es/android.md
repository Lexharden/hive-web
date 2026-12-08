---
title: HiveShock en Android
navTitle: Android
description: Cómo usar HiveShock desde el teléfono - instalar el APK, sus cuatro pestañas, mantener el directo en segundo plano y servir overlays a OBS desde el móvil.
section: mas
order: 1
---

La app de Android hace lo mismo que la de escritorio, pensada para el teléfono: conectas tu directo, asignas efectos y mandas todo al juego, que puede estar en el mismo teléfono o en un PC de tu red.

La instalación está en [Instalar → Android](/guia/instalar/#android).

## Las pestañas

| Pestaña | Qué tiene |
| --- | --- |
| **Directo** | Conectar, el resumen de este directo (regalos, diamantes, seguidores, efectos), la actividad, **Probar un efecto** y la pausa. |
| **Reglas** | Regalos, catálogo, comandos de chat, eventos y metas. Funcionan igual que en el escritorio. |
| **Juego** | Elegir el juego, **dónde está el juego** (este teléfono u otro equipo de la red), contador, rescatar, borrar partida y opciones avanzadas. |
| **Ajustes** | Cuentas de TikTok y Twitch, directo en segundo plano, overlays para OBS, moderación, idioma, actualizaciones y más. |

Los cambios se guardan solos.

## Dónde está el juego

En **Juego → Dónde está el juego**:

- **Este teléfono**: el juego corre en el mismo móvil.
- **Otro equipo de tu red**: escribe su IP. Ese equipo debe aceptar conexiones de la red (escuchar en `0.0.0.0`), no solo de sí mismo, y tener el puerto 43000 abierto. Ver [Juego en otro PC](/guia/juegos-y-perfiles/#juego-en-otro-pc-de-la-red).

## Directo en segundo plano

Para que el directo siga con la pantalla apagada, mientras usas el juego u otra app, Android necesita dos cosas. Están en **Ajustes → Directo en segundo plano**:

1. **Notificación del directo**: permítela. Mientras estás conectado verás «HiveShock · en directo» con los botones **Pausar** y **Detener**. Con ella, Android no cierra HiveShock.
2. **Sin límite de batería**: quita la optimización de batería para HiveShock, para que el ahorro no corte la conexión.

> [!WARNING]
> Android 15 corta los servicios en segundo plano tras unas **6 horas**. Si pasa, HiveShock te avisa y basta con pulsar **Conectar** otra vez.

## Overlays desde el teléfono

El teléfono también sirve los overlays. En **Ajustes → Directo en OBS**:

- **OBS en un PC (misma wifi)**: copia la dirección y añádela en OBS como **Fuente de navegador** (1920 × 1080). Las direcciones llevan la IP del teléfono y una **clave privada**: no las compartas.
- **Apps de streaming del mismo teléfono** que admitan overlays web: usa la dirección con `127.0.0.1`.
- **Diseñar**: el mismo diseñador que en el escritorio. Con **Exportar** e **Importar** llevas tus diseños entre el teléfono y el PC.

Más sobre cada overlay en [Overlays para OBS](/guia/overlays/).

## Actualizar

En **Ajustes → Buscar versión nueva**, o descarga el APK nuevo de [Descargas](/descargas/) e instálalo **encima** del anterior. No hace falta desinstalar; tus reglas se conservan.
