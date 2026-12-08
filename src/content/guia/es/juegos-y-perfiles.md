---
title: Juegos y perfiles
description: Cómo elegir el juego activo, crear tus propios perfiles, ocultar los que no usas y configurar la conexión con el juego, el contador de muertes y las herramientas de partida.
section: configurar
order: 1
---

Todo en HiveShock depende del **perfil** activo: el juego al que van los efectos. Cada perfil guarda sus propios regalos, comandos, eventos, metas y macros, así que puedes tener un Majora's Mask y un Super Mario 64 configurados de forma distinta y cambiar de uno a otro con un clic.

Esto se hace en **Inicio → Directo**.

![Inicio con la lista de juegos, la sesión y la conexión](../../../assets/guia/es/inicio.webp "Inicio → Directo. A la izquierda los juegos; a la derecha la sesión y la conexión con el juego.")

## Elegir el juego

En la lista **Juego**, haz clic en la tarjeta de tu juego. La tarjeta activa se ve con **borde dorado** y su nombre aparece también en la barra superior.

Cada tarjeta trae una línea con lo que necesita ese juego (por ejemplo, «2 Ship 2 Harkinian: entra en una partida y activa…»). La guía completa de cada port está en [Juegos](/juegos/).

> [!NOTE]
> Para cambiar de juego, primero **desconecta** la sesión.

## Crear un perfil propio

Los perfiles que vienen con HiveShock son el **catálogo**. Si quieres una versión tuya (otra configuración para el mismo juego, o un juego nuevo hecho con el [SDK](/docs/)), pulsa **Nuevo perfil**:

![Diálogo Nuevo perfil](../../../assets/guia/es/dialogo-nuevo-perfil.webp "Un perfil nuevo puede empezar en blanco, con un ejemplo o como copia del actual.")

- **En blanco**: sin reglas; tú lo configuras todo.
- **Con un ejemplo**: trae un comando de chat de muestra (`!saltar`) enlazado a una macro, para ver cómo se monta.
- **Copia del perfil actual**: duplica todo lo que tienes ahora. Es la forma más segura de experimentar sin romper lo que ya funciona.

Tus perfiles se guardan en tu [carpeta de usuario](/guia/preferencias-y-datos/#tus-datos) y llevan la etiqueta **PROPIO**. Las actualizaciones de HiveShock no los tocan.

## Borrar u ocultar perfiles

Haz **clic derecho** sobre una tarjeta:

- **Borrar**: solo en los perfiles propios. Pide confirmación.
- **Ocultar**: en los del catálogo, para quitarlos de la vista sin borrarlos. Con **Ver ocultos** vuelven a aparecer.

## Conexión con el juego

Indica a qué equipo se mandan los efectos:

- **IP o nombre del equipo**: `127.0.0.1` si el juego está en **este mismo PC** (lo normal). El puerto es **43000**.
- **Probar conexión** comprueba que el juego está escuchando. Debe estar abierto, con su mod activo.

### Juego en otro PC de la red

Si juegas en un PC y usas HiveShock en otro (o en el teléfono):

1. Escribe la **IP local** del PC del juego (por ejemplo `192.168.1.40`).
2. En ese PC, **abre el puerto 43000** en el firewall y haz que el juego acepte conexiones de la red, no solo de sí mismo.
3. Pulsa **Probar conexión**.

## Este juego: contador y herramientas

Debajo de la conexión, el bloque **Este juego** reúne lo que afecta a tu partida:

- **Contador de Muertes / Vidas.** *Muertes* suma una con cada muerte. *Vidas* empieza en el número que pongas en **Empieza en** y baja con cada muerte. **Poner a cero** lo reinicia. El contador se puede mostrar en OBS con el [overlay Contador](/guia/overlays/#contador).
- **Rescatar** (por ejemplo «Rescatar a Link»): saca al personaje de un atasco. Útil si un efecto te dejó en un sitio imposible.
- **Borrar partida**: borra la partida **dentro del juego**. No se puede deshacer, por eso pide escribir `BORRAR` para confirmar.

Las herramientas que aparecen dependen de lo que permita cada juego.
