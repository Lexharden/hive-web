---
title: Solución de problemas
description: Qué revisar cuando un regalo, comando o recompensa no lanza su efecto, cuando HiveShock no se conecta a TikTok o Twitch, o cuando el overlay no aparece en OBS.
section: mas
order: 4
---

Lo primero, siempre: abre el panel **Qué está pasando** (icono arriba a la derecha). Te dice en qué punto se queda cada cosa: si el regalo llega, si se mandó el efecto y si el juego lo recibió.

## No pasa nada en el juego

Revisa en este orden:

<div class="steps">

1. **¿El canal está en vivo y HiveShock conectado?** La tarjeta de abajo a la izquierda debe decir que estás conectado, con el modo **En vivo**.
2. **¿Perfil correcto y partida cargada?** El juego marcado en Inicio debe ser el que estás jugando, y tienes que estar **dentro de una partida**, no en el menú.
3. **¿Ese evento tiene un efecto guardado en su canal?** Un regalo de TikTok se configura en TikTok; unos bits, en Twitch. Si hay «Cambios sin guardar», pulsa **Guardar**.
4. **¿Está activo el Modo ensayo o la Pausa de emergencia?** Con cualquiera de los dos no se manda nada al juego.
5. **¿El espectador está bloqueado?** Mira en [Moderación](/guia/moderacion/#bloquear-espectadores).

</div>

## El juego no recibe los efectos

Si en la actividad ves «Mandamos una prueba al juego» pero nunca «El juego recibió la prueba»:

- Comprueba que el juego está abierto **con su mod de HiveShock activado**. Cada port lo activa de una forma: mira [Juegos](/juegos/).
- En **Inicio → Conexión con el juego**, pulsa **Probar conexión**. La IP debe ser `127.0.0.1` si el juego está en este equipo, y el puerto 43000.
- Si el juego está en otro PC, revisa el firewall de ese PC: ver [Juego en otro PC](/guia/juegos-y-perfiles/#juego-en-otro-pc-de-la-red).
- Si llega pero no se aplica, puede que no estés controlando al personaje: los efectos se guardan en cola y salen al volver a jugar.

## TikTok no conecta

- El usuario va **sin @** y debe ser el de la cuenta que está **en vivo ahora**.
- TikTok solo acepta la conexión con el directo empezado. Si conectas antes, HiveShock reintenta solo.
- Comprueba que **Activo en este directo** está encendido en la página TikTok.

## Twitch no conecta o faltan permisos

- Pulsa **Entrar con Twitch** y termina la autorización en el navegador (`twitch.tv/activate`).
- **Bits o recompensas no funcionan**: necesitan un canal **Afiliado** o **Partner**. Si entraste con una versión antigua, sal y entra de nuevo para dar el permiso de bits.
- Una recompensa creada **desde el panel de Twitch** debe tener en HiveShock **exactamente el mismo nombre**.

## Las macros no pulsan teclas

- Solo funcionan en **Windows**.
- La **Ventana del juego** debe estar en verde (🟢). Si está en rojo, abre el juego y pulsa **Actualizar**.
- Si el juego se ejecuta como administrador, abre HiveShock también como administrador.

## El overlay no aparece en OBS

- HiveShock debe estar abierto (los overlays los sirve él).
- Pulsa **Probar alerta**: si en la vista previa sale pero en OBS no, revisa la URL de la fuente.
- Si `hiveshock.yafel.dev` no funciona en tu red, usa `http://127.0.0.1:7878/overlay/…`.
- En la fuente de OBS, desmarca **Apagar la fuente cuando no esté visible** y, si cambiaste el puerto, actualiza la dirección.
- Si OBS está en otro PC, activa **Permitir verlos desde otro PC de la red local** y usa la dirección con clave.

## La app de Android se desconecta

- Permite la **notificación del directo** y activa **Sin límite de batería** en Ajustes.
- Android 15 corta el segundo plano tras unas 6 horas: pulsa **Conectar** otra vez.

## Pedir ayuda

Si nada de esto lo resuelve, pregunta en [Discord](https://discord.gg/QTdQffuZF3). Ayuda mucho que incluyas:

- Tu sistema y la versión de HiveShock (en **Acerca de**).
- El juego y el port que usas.
- Lo que sale en **Qué está pasando → Registro técnico** (en Android: **Copiar para enviar**).
