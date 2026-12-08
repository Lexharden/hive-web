---
title: Efectos y efectos en cadena
navTitle: Efectos
description: Qué es un efecto, cómo se eligen y ajustan sus parámetros, cómo encadenar varios efectos con esperas y cómo probarlos sin estar en directo.
section: configurar
order: 2
---

Un **efecto** es lo que pasa dentro del juego: curar, quitar vida, congelar, invertir los controles, soltar un enemigo… Cada juego trae su propia lista, y en todas las reglas de HiveShock (regalos, comandos, eventos, bits, recompensas y metas) eliges un efecto de la misma forma.

## Elegir un efecto

En cualquier regla, abre el desplegable **Efecto** y elige uno. Algunos efectos tienen **parámetros** que aparecen justo debajo, por ejemplo cuántos **Corazones** cura «Curar corazones»:

![Editor de un regalo con el parámetro Corazones](../../../assets/guia/es/tiktok-regalo-parametros.webp "«Curar corazones» pide cuántos. Cada efecto muestra solo los parámetros que tiene.")

Además de los efectos del juego, en la lista aparecen:

- **Tus macros de teclado**, cada una como un efecto más. Ver [Teclas](/guia/teclas/).
- **Efectos de sistema** como «Reiniciar el equipo» (solo Windows, con salvaguardas). Ver [Moderación](/guia/moderacion/#reiniciar-el-equipo).
- **Ninguno**, para que esa regla no haga nada.

> [!WARNING]
> Si cambias de juego o actualizas un perfil, alguna regla puede apuntar a un efecto que ese juego ya no tiene. Se marca en amarillo: ábrela y elige otro.

## Efectos en cadena

Una sola regla puede lanzar **varios efectos seguidos**. Debajo del efecto principal, en **Después, más efectos**, pulsa **Añadir efecto**:

![Regalo Rose con un segundo efecto en cadena](../../../assets/guia/es/tiktok-regalos.webp "Rose lanza «Saltito / impulso» y después otro efecto. En la lista se marca con «2 efectos».")

- Los efectos salen **en orden**, de arriba abajo.
- La **espera** (reloj, en segundos, de 0 a 30) cuenta desde el efecto anterior. `0` = enseguida.
- Puedes encadenar hasta **8 efectos** por regla.
- Arrastra desde el asa de la izquierda, o usa <kbd>Alt</kbd>+<kbd>↑</kbd>/<kbd>↓</kbd>, para cambiar el orden. La papelera quita un paso.

En las listas, las reglas con varios efectos llevan la etiqueta dorada **N efectos**.

## Probar un efecto

Sin necesidad de estar en directo:

1. **Conecta** la sesión en cualquier modo (lo más cómodo es **Sin conexión**, ver [Sesión](/guia/sesion/)).
2. En el editor de la regla, elige cuántas veces con **×** y pulsa **Probar en el juego**.

El panel **Qué está pasando** te dirá «Mandamos una prueba al juego» y, si llegó, «El juego recibió la prueba».

## Cuando el juego no puede aplicarlo

Si llega un efecto mientras no controlas al personaje (en un menú, una cinemática, cargando…), el juego lo **guarda en cola** y lo aplica en cuanto vuelves a jugar. No se pierde.
