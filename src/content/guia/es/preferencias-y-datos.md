---
title: Preferencias y tus datos
navTitle: Preferencias y datos
description: Tema, idioma y comportamiento de la ventana de HiveShock, dónde se guardan tus perfiles y configuraciones, y cómo hacer una copia de seguridad.
section: mas
order: 3
---

## Preferencias

Se abren con el botón de **Preferencias** en la barra superior.

| Opción | Qué hace |
| --- | --- |
| **Tema** | **Oscuro**, **Claro** o **Sistema** (sigue el de tu equipo). |
| **Idioma** | Español, English o Português (Brasil). |
| **Al cerrar la ventana (X)** | **Seguir en segundo plano** (en la bandeja del sistema, con el directo funcionando) o **Cerrar HiveShock**. Ver [La X de la ventana](/guia/la-ventana/#la-x-de-la-ventana). |
| **Ver el tutorial otra vez** | Repite el recorrido guiado. |

## Tus datos

Tus perfiles, regalos, comandos, metas, contador, tema y overlays se guardan **en tu carpeta de usuario**, con una copia junto al programa. Por eso siguen ahí aunque actualices HiveShock o lo descomprimas en otra carpeta.

| Sistema | Carpeta de usuario |
| --- | --- |
| Windows | `%LOCALAPPDATA%\HiveShock` |
| macOS | `~/Library/Application Support/HiveShock` |
| Linux | `~/.local/share/HiveShock` |

En Windows, pega `%LOCALAPPDATA%\HiveShock` en la barra del Explorador para abrirla.

- Tus **perfiles propios** están en la subcarpeta `profiles`.
- Cada guardado es **atómico** y deja una copia `.bak` del anterior: si el equipo se apaga a mitad de guardar, no se pierde la configuración.
- Tus **cuentas** (usuario de TikTok, permiso de Twitch) y la conexión con el juego se guardan en el archivo `.env`, **junto al programa**. Las actualizaciones no lo tocan.

## Copia de seguridad

Para llevarte todo a otro equipo o guardarlo por si acaso, con HiveShock cerrado copia:

1. La **carpeta de usuario** entera.
2. El archivo **`.env`** de la carpeta del programa (si quieres conservar las cuentas; si no, vuelves a entrar).

Para restaurar, pon cada cosa en el mismo sitio del otro equipo.

Para compartir solo la configuración de un juego, usa **Exportar** en [TikTok → Avanzado](/guia/tiktok/#avanzado); para los diseños de overlays, **Exportar diseños** en [Overlays](/guia/overlays/#diseñar-cada-overlay).

> [!CAUTION]
> No compartas el archivo `.env` con nadie: incluye el permiso de tu cuenta de Twitch.
