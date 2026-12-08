---
title: Twitch - chat, bits, recompensas y seguidores
navTitle: Twitch
description: Cómo entrar con tu cuenta de Twitch, crear comandos de chat, dar efectos por bits, crear recompensas de puntos de canal y reaccionar a nuevos seguidores.
section: configurar
order: 6
---

La página **Twitch** funciona igual que la de TikTok, con sus propias reglas: los efectos de un canal no se mezclan con los del otro.

## Entrar con Twitch

1. Pulsa **Entrar con Twitch**.
2. Se abre el navegador en `twitch.tv/activate` con un código. Comprueba que es el mismo que muestra HiveShock y pulsa **Autorizar**.
3. Vuelve a HiveShock: verás tu canal conectado.

HiveShock nunca ve tu contraseña: Twitch le da un permiso que puedes retirar desde tu cuenta de Twitch (**Configuración → Conexiones**).

> [!IMPORTANT]
> Si entraste con una versión antigua y ahora quieres usar **bits**, sal y vuelve a entrar para conceder ese permiso.

## Chat

Igual que en [TikTok](/guia/tiktok/#comandos-de-chat): prefijo, espera por espectador, espera entre todos y una palabra + efecto por comando.

![Comandos de chat de Twitch](../../../assets/guia/es/twitch-chat.webp "Los comandos de Twitch son independientes de los de TikTok.")

## Bits

Cada regla dice **a partir de cuántos bits** se lanza su efecto.

![Reglas de bits](../../../assets/guia/es/twitch-bits.webp "100 bits curan; 500 bits congelan.")

- **A partir de (bits)**: la cantidad mínima del cheer.
- Si un cheer alcanza varias reglas, **gana la más alta** que alcance. Con reglas de 100 y 500, un cheer de 300 lanza la de 100 y uno de 1000 la de 500.
- **Nombre en el overlay** y **mostrar en la tabla**: cómo aparece en el [panel de Twitch](/guia/overlays/#twitch) para que el chat sepa qué hace cada cantidad.

## Recompensas de puntos de canal

![Recompensas de puntos de canal](../../../assets/guia/es/twitch-recompensas.webp "Cada recompensa canjeada lanza su efecto.")

Para cada regla, elige una **recompensa existente** de tu canal o escribe su **nombre exacto**, y asígnale un efecto.

También puedes crearla desde HiveShock con **Crear en Twitch**:

![Diálogo para crear una recompensa en Twitch](../../../assets/guia/es/dialogo-recompensa.webp "Nombre, coste, descripción, espera entre canjes y límites.")

- **Nombre**, **Coste** en puntos y **Descripción**.
- **Espera entre canjes** (para todo el canal), **Máx. por directo** y **Máx. por espectador**.

Diferencia importante:

| Recompensa creada… | Qué hace HiveShock |
| --- | --- |
| **Desde HiveShock** | Lanza el efecto; si el efecto falla, **devuelve los puntos** al espectador. Se **pausa sola** mientras HiveShock está desconectado, para que nadie gaste puntos en balde. |
| **Desde el panel de Twitch** | Solo reacciona al canje y lanza el efecto. No puede devolver puntos ni pausarla. |

> [!NOTE]
> Los puntos de canal y los bits solo existen en canales **Afiliado** o **Partner** de Twitch.

## Seguidores

**Seguidores** asigna un efecto a cada nuevo follow, igual que el [evento de TikTok](/guia/tiktok/#eventos).

![Seguidores de Twitch](../../../assets/guia/es/twitch-seguidores.webp "Efecto por cada nuevo seguidor de Twitch.")
