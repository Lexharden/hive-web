---
title: TikTok - cuenta, chat y eventos
navTitle: TikTok
description: Conectar tu usuario de TikTok, crear comandos de chat con esperas anti-spam, dar efectos a seguidores, likes y compartidos, y editar los archivos del perfil.
section: configurar
order: 4
---

La página **TikTok** reúne todo lo de este canal. Los regalos y las metas tienen su propia página: [Regalos](/guia/regalos/) y [Metas](/guia/metas/).

## Tu cuenta

Arriba a la derecha de la página:

1. Escribe tu **usuario de TikTok sin @** (por ejemplo `tu_usuario`).
2. Pulsa **Guardar**.
3. Deja encendido **Activo en este directo**. Apágalo si hoy solo quieres usar Twitch.

TikTok no pide contraseña: HiveShock lee tu directo público con tu usuario. Por eso solo funciona **mientras estás en vivo**: conecta después de empezar el directo (o antes: HiveShock reintenta solo).

## Comandos de chat

En **Chat**, cada comando es una palabra que tus espectadores escriben para lanzar un efecto.

![Comandos de chat de TikTok](../../../assets/guia/es/tiktok-chat.webp "Con el prefijo «!», escribir «!curar» en el chat lanza el efecto Curar.")

- **Comandos activados**: el interruptor general. Apagado, el chat no lanza nada.
- **Prefijo**: el símbolo delante de la palabra. Con `!`, el comando `saltar` se escribe `!saltar`.
- **Espera por espectador** (segundos): cuánto tiene que esperar **la misma persona** entre dos comandos. `0` = sin espera.
- **Espera entre todos** (segundos): pausa mínima entre comandos de **cualquiera**, para que el chat no inunde el juego.
- Para cada comando: la **Palabra** (sin el prefijo), su **Efecto** y, si quieres, más efectos en cadena.

> [!TIP]
> Empieza con esperas generosas (30 s por espectador, 2–5 s entre todos) y bájalas si ves que el chat se queda corto.

Los comandos de Twitch se configuran aparte, en [Twitch → Chat](/guia/twitch/#chat).

## Eventos

**Eventos** es lo que pasa en TikTok que no es un regalo:

![Eventos de TikTok](../../../assets/guia/es/tiktok-eventos.webp "Nuevo seguidor, likes y compartir. Elige «Ninguno» para que un evento no haga nada.")

- **Nuevo seguidor**: el efecto al recibir un follow.
  - **Solo la primera vez que sigue**: si alguien deja de seguir y vuelve, no repite. **Olvidar seguidores** borra esa memoria.
- **Likes**: un efecto **cada N likes** de todo el chat (por ejemplo, cada 500). `0` = desactivado.
- **Compartir el directo**: el efecto cuando alguien comparte tu directo.

## Avanzado

**Avanzado** muestra los archivos del perfil (`profile.json` y `effects.json`) para quien quiera editarlos a mano o compartir su configuración.

![Pestaña Avanzado](../../../assets/guia/es/tiktok-avanzado.webp "Cada sección empieza bloqueada para no cambiar nada sin querer.")

- Cada sección empieza **bloqueada**: pulsa **Desbloquear para editar**.
- Desde aquí puedes **importar** y **exportar** la configuración.

> [!CAUTION]
> Un error en estos archivos puede dejar el perfil sin efectos. Antes de tocarlos, crea una **Copia del perfil actual** desde [Nuevo perfil](/guia/juegos-y-perfiles/#crear-un-perfil-propio).
