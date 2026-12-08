---
title: Regalos de TikTok
navTitle: Regalos
description: Cómo asignar un efecto a cada regalo de TikTok, usar combos, mostrarlos en OBS, añadir regalos desde el catálogo y mantener la lista ordenada.
section: configurar
order: 3
---

En **TikTok → Regalos** decides qué pasa en el juego cuando llega cada regalo. A la izquierda está la lista de regalos de este juego; a la derecha, el editor del que tengas seleccionado.

![TikTok → Regalos con el editor de Rose](../../../assets/guia/es/tiktok-regalos.webp "La lista de regalos y el editor. Cada fila dice qué efecto lanza.")

## La lista

- El número junto a **Regalos** es cuántos hay.
- **+** añade un regalo. **···** abre más opciones:
  - **Elegir del catálogo…**: añadir regalos reales de TikTok con su imagen.
  - **Regalo en blanco**: uno vacío para rellenar a mano.
  - **Abrir carpeta de imágenes**: donde están las imágenes de los regalos.
  - **Recargar desde el archivo**: si editaste el archivo a mano.
- **Buscar** (<kbd>Ctrl</kbd>+<kbd>F</kbd>) filtra por nombre de regalo o de efecto.
- Selecciona varios con <kbd>Ctrl</kbd>+clic o <kbd>Shift</kbd>+clic; <kbd>Supr</kbd> los quita (con **Deshacer**). El clic derecho abre el menú de cada regalo.
- Abajo, **Auto** guarda cada cambio al momento. Si lo desmarcas, verás «Cambios sin guardar» y guardas con **Guardar** o <kbd>Ctrl</kbd>+<kbd>S</kbd>.

## Editar un regalo

El editor se divide en tres bloques.

### Qué hace en el juego

- **Nombre del regalo**: el nombre tal como lo manda TikTok (por ejemplo `Rose`).
- **Efecto** y sus parámetros. Ver [Efectos](/guia/efectos/).
- **Después, más efectos**: efectos en cadena con su espera. Ver [Efectos en cadena](/guia/efectos/#efectos-en-cadena).

### Cuándo se activa

En TikTok, una persona puede mandar el mismo regalo varias veces seguidas: es un **combo** (×5, ×10…).

- **Mínimo de regalos seguidos**: cuántos del combo hacen falta para que se active. Con `1`, cualquier regalo basta; con `5`, solo combos de 5 o más.
- **Repetir el efecto en cada regalo del combo**:
  - **Marcado**: un combo ×10 lanza el efecto **10 veces**.
  - **Desmarcado**: lo lanza **una vez** al acabar el combo.

> [!TIP]
> Para regalos baratos que llegan en ráfagas (Rose, TikTok…), deja **Repetir** desmarcado o sube el mínimo. Así un ×50 no satura el juego.

### En pantalla (OBS)

- El interruptor decide si este regalo sale en el [overlay Regalos](/guia/overlays/#regalos), con su imagen y su precio.
- **Texto en pantalla**: lo que se lee en el overlay. Vacío = el nombre del regalo. Útil para explicar qué hace («+1 corazón»).

### Nota y datos avanzados

- **Nota (solo para ti)**: un recordatorio que solo ves tú en la lista.
- **Avanzado: identificación del regalo**: el **ID de TikTok**, **otros nombres** (separados por coma, por si TikTok lo manda con otro nombre o en otro idioma), los **diamantes** y la **imagen**. Normalmente se rellena solo al elegirlo del catálogo.

### Probar

Arriba a la derecha, elige **×** cuántos y pulsa **Probar en el juego** (con la sesión conectada). Ver [Probar un efecto](/guia/efectos/#probar-un-efecto).

## El catálogo de regalos

**TikTok → Catálogo** es la lista de todos los regalos que existen en TikTok, con su imagen y precio.

![Catálogo de regalos de TikTok](../../../assets/guia/es/tiktok-catalogo.webp "Del catálogo eliges qué regalos usar en este juego.")

- Arriba eliges ver **Todos los de TikTok** o solo **los que han llegado en tus directos**.
- Columnas: **Nombre**, **Diamantes** y **Veces visto** (cuántas veces te lo han mandado).
- **Usar en este juego** lo añade a tu lista de regalos para asignarle un efecto. También puedes hacer **doble clic** o **arrastrarlo** a la lista.
- **Añadir un regalo a mano…** por si TikTok estrena uno que aún no está.
- **Editar**, **Abrir carpeta** y **Recargar** para mantener el catálogo.

> [!TIP]
> El modo de sesión **Anotar** recibe los regalos de tu directo y los añade al catálogo sin mandar efectos al juego. Úsalo un directo para descubrir qué regalos te mandan de verdad. Ver [Sesión](/guia/sesion/#modos-de-sesión).
