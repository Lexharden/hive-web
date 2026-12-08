---
title: Macros de teclado
navTitle: Teclas
description: Cómo crear macros que pulsan teclas en la ventana del juego cuando pasa algo en el directo, para juegos sin mod de HiveShock. Solo Windows.
section: directo
order: 4
---

Las **macros de teclado** pulsan teclas en la ventana del juego cuando pasa algo en el directo. Sirven para juegos que no tienen mod de HiveShock: un `!saltar` en el chat puede pulsar la barra espaciadora, un regalo puede abrir el inventario…

Cada macro aparece como **un efecto más** en Regalos, Chat, Eventos, Bits, Recompensas y Metas.

![Página Teclas con una macro](../../../assets/guia/es/teclas.webp "Lista de macros, sus pasos y la ventana del juego.")

> [!IMPORTANT]
> Las macros solo funcionan en **Windows**. En macOS y Linux la página avisa: «Este sistema no puede enviar teclas a otra ventana».

## 1. Indica la ventana del juego

En **Ventana del juego**, dile a HiveShock dónde mandar las teclas:

- **Elegir una ventana abierta** (con el juego abierto pulsa **Actualizar**), o
- escribe el **Proceso** (el nombre del `.exe` sin `.exe`, por ejemplo `soh`), y si hace falta
- **El título contiene** o **Título por expresión regular** para afinar.

El indicador te dice el estado: 🟢 lista, 🟡 minimizada (se restaurará al enviar teclas) o 🔴 no se encuentra.

Antes de pulsar, HiveShock trae el juego al frente y, al terminar, **te devuelve a la ventana que estabas usando**.

> [!WARNING]
> Si el juego se ejecuta **como administrador**, HiveShock también debe ejecutarse como administrador; si no, Windows no le deja enviarle teclas.

## 2. Crea la macro

Pulsa **+** (<kbd>Ctrl</kbd>+<kbd>N</kbd>). <kbd>Ctrl</kbd>+<kbd>D</kbd> duplica la seleccionada.

- **Nombre** y **ID**: el ID es lo que se elige al asignarla como efecto (por ejemplo `saltar`).
- **Si se activa otra vez mientras está en marcha**: **Ponerla en cola**, **Ignorar si ya está en marcha** o **Reiniciarla**.
- **Duración máxima**: corta la macro si se alarga más de la cuenta.
- **Atajo global** (opcional): lanza la macro a mano desde cualquier ventana. Necesita <kbd>Ctrl</kbd>, <kbd>Alt</kbd>, <kbd>Shift</kbd> o <kbd>Win</kbd> más una tecla (por ejemplo <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F5</kbd>).
- **Permitir combinaciones bloqueadas** (Win, Alt+F4, Alt+Tab, Ctrl+Alt+Supr): desactivado por seguridad.

## 3. Añade los pasos

Cada paso es una acción sobre una tecla:

| Acción | Qué hace |
| --- | --- |
| **Pulsar** | Pulsa y suelta. |
| **Mantener** | La mantiene pulsada el tiempo que indiques. |
| **Dejar pulsada** | La deja pulsada hasta un paso **Soltar**. |
| **Soltar** | Suelta una tecla que dejaste pulsada. |

Para cada paso: la **tecla** (o **Capturar** y púlsala), **veces que se repite** (×), la **espera después** en milisegundos y una **variación aleatoria** (±%) para que no parezca un robot.

## 4. Pruébala y asígnala

- **Probar macro** la ejecuta ahora en la ventana del juego.
- Después, elígela como efecto en cualquier regla: por ejemplo, un comando de chat `saltar` en [TikTok → Chat](/guia/tiktok/#comandos-de-chat).

> [!TIP]
> Un perfil creado **Con un ejemplo** desde [Nuevo perfil](/guia/juegos-y-perfiles/#crear-un-perfil-propio) trae `!saltar` ya enlazado a una macro, para ver cómo se monta.
