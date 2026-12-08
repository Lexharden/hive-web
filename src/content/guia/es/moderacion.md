---
title: Moderación y pausa de emergencia
navTitle: Moderación
description: Cómo frenar todos los efectos de golpe, ver quién lanzó cada efecto, bloquear espectadores que abusan y usar con seguridad el efecto Reiniciar el equipo.
section: directo
order: 3
---

**Moderación** (<kbd>Ctrl</kbd>+<kbd>4</kbd>) frena a los espectadores que abusan de los efectos. No cambia nada de lo que ya tienes configurado.

![Página Moderación](../../../assets/guia/es/moderacion.webp "Pausa de emergencia, quién activó efectos, bloqueados y Reiniciar el equipo.")

## Pausa de emergencia

Con la pausa activa, **regalos, seguidores, likes, compartidos, bits y comandos de chat dejan de activar efectos y metas**, y los efectos que esperaban turno se **descartan**. Los avisos (overlays y actividad) siguen funcionando.

Se activa:

- Aquí, con el interruptor **Pausa de emergencia**.
- Desde la barra superior, con **Pausar efectos**, en cualquier página.
- Con <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.

> [!NOTE]
> La pausa **no se guarda**: al abrir HiveShock siempre empieza reanudada.

## Quién activó efectos hace poco

La lista muestra a los últimos espectadores que lanzaron algo y qué fue. Desde ahí puedes **bloquear** a alguien con un clic.

## Bloquear espectadores

Un espectador bloqueado sigue viendo tu directo, pero **sus regalos, comandos y canjes no hacen nada en el juego**, no cuentan para las metas y sus follows no cuentan como seguidores.

- Se bloquea desde **Quién activó efectos** o con **Bloquear por @usuario**: escribe el usuario (o pega el enlace de su perfil) y elige si es de **TikTok** o de **Twitch**.
- HiveShock los reconoce por su **ID**, así que el bloqueo sigue aunque cambien de @usuario.
- En **Bloqueados** ves la lista y puedes **Desbloquear**.

## Reiniciar el equipo

«Sistema: Reiniciar el equipo» es un efecto especial, **solo para Windows**, para retos extremos. Tiene varias salvaguardas:

1. **Empieza desarmado en cada sesión.** Para armarlo, escribe `REINICIAR` en su casilla.
2. Al armarlo se asigna al regalo **León (Lion)** si tu perfil no lo usa ya. Puedes asignarlo también a un comando, a bits o a una meta.
3. Al dispararse hay una **cuenta atrás** de 10 a 300 segundos (tú eliges). Mientras cuenta, <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>F12</kbd> lo cancela, aunque estés dentro del juego.
4. Solo se ejecuta **una vez por sesión** y **nunca** en modo ensayo ni con la pausa activa.

- **Probar** muestra la cuenta atrás sin reiniciar nada.
- **Forzar: cerrar programas sin preguntar** evita que Windows se detenga esperando a que cierres programas.

> [!CAUTION]
> Al reiniciar se pierde todo lo que no esté guardado, también en el juego. Úsalo solo si sabes lo que haces.
