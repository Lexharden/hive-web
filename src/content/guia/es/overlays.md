---
title: Overlays para OBS
navTitle: Overlays para OBS
description: Cómo añadir a OBS las alertas, el panel de regalos, las metas, el contador y las alertas de Twitch de HiveShock, y cómo personalizar su diseño.
section: directo
order: 2
---

HiveShock trae **overlays** listos para mostrar en el directo: alertas de regalos y seguidores, el panel con lo que hace cada regalo, las metas, el contador de muertes y las alertas de Twitch. Se ven en OBS (o TikTok LIVE Studio) como **Fuente de navegador**, con fondo transparente.

Todo se hace en **Inicio → Overlays para OBS**.

![Inicio → Overlays para OBS, sección General](../../../assets/guia/es/overlays-general.webp "General: las direcciones para OBS, el puerto y el aspecto común de todos los overlays.")

> [!TIP]
> Los overlays ya llevan el crédito «HiveShock by Yafel»: si los usas, déjalo visible y listo. ¿No usas ninguno? Mira [Dar crédito en tu directo](/guia/credito/).

## Añadir un overlay a OBS

<div class="steps">

1. En **General**, copia la dirección del overlay que quieras, por ejemplo `http://hiveshock.yafel.dev:7878/overlay/alertas`.
2. En OBS: **Fuentes → + → Navegador**. Pega la dirección en **URL**.
3. Pon de tamaño **1920 × 1080** y deja **«Apagar la fuente cuando no esté visible» sin marcar**.
4. Pulsa **Probar alerta** en HiveShock para verla en OBS.

</div>

> [!NOTE]
> `hiveshock.yafel.dev` apunta a tu propio equipo (`127.0.0.1`): los overlays **no salen a internet**, solo es más fácil de leer que la IP. Con **Comprobar** ves si tu red lo resuelve; si no, usa `http://127.0.0.1:7878/…`.

### Las direcciones

| Overlay | Dirección |
| --- | --- |
| Alertas | `http://hiveshock.yafel.dev:7878/overlay/alertas` |
| Regalos | `http://hiveshock.yafel.dev:7878/overlay/regalos` |
| Metas | `http://hiveshock.yafel.dev:7878/overlay/metas` |
| Contador | `http://hiveshock.yafel.dev:7878/overlay/contador` |
| Alertas de Twitch | `http://hiveshock.yafel.dev:7878/overlay/twitch` |
| Panel de Twitch | `http://hiveshock.yafel.dev:7878/overlay/twitch-panel` |

El puerto es **7878**. Si otro programa lo usa, cámbialo en **Fuente de navegador** y pulsa **Aplicar** (y actualiza las direcciones en OBS).

### OBS en otro PC

Marca **Permitir verlos desde otro PC de la red local**. Las direcciones pasarán a llevar la IP de este equipo y una **clave privada** (`?k=…`). No las compartas: quien tenga la dirección puede ver el overlay.

### Sin navegador: ventanas en pantalla

Si tu programa de streaming no tiene fuente de navegador, en **Ventanas en pantalla** abre cada overlay como una ventana aparte y captúrala con «Captura de ventana». El deslizador ajusta su tamaño.

## Diseñar cada overlay

Cada sección (**Regalos**, **Metas**, **Alertas**, **Contador**, **Twitch**) tiene su diseñador:

- **Vista previa en vivo** a la derecha: cada cambio se ve al momento, también en OBS, y se guarda solo.
- **Plantillas rápidas** para empezar con un estilo hecho.
- Su dirección de OBS y la opción de abrirlo **En directo** como ventana.

En **General → Aspecto** eliges lo común a todos: textos, tamaños, colores, posición, fondo y opacidad. Con **Exportar/Importar diseños** te llevas tus diseños a otro equipo o a la app de Android.

### Regalos

![Diseñador del overlay Regalos](../../../assets/guia/es/overlays-gifts.webp "El panel de regalos enseña qué hace cada regalo. Si no caben, van rotando.")

Muestra los regalos marcados **En pantalla (OBS)** en [Regalos](/guia/regalos/#en-pantalla-obs), con su imagen, precio y texto. Puedes elegir cuadrícula o lista, cuántas columnas y filas, cómo rota (por página o tarjeta a tarjeta), la animación y el orden (baratos o caros primero).

### Metas

![Diseñador del overlay Metas](../../../assets/guia/es/overlays-goals.webp "Las metas como tarjeta, barra o anillo.")

Muestra tus [metas](/guia/metas/) con su progreso. Estilo **tarjeta**, **barra** o **anillo**, cuántas se ven a la vez, rotación y **confeti** al completarse.

### Alertas

![Diseñador del overlay Alertas](../../../assets/guia/es/overlays-alerts.webp "Avisos de regalos y seguidores. Los regalos caros salen más grandes.")

Avisos de regalos y seguidores de TikTok: estilo, posición, animación de entrada y textos. En los textos, `{gift}` es el nombre del regalo y `{count}` la cantidad. Puedes poner un **valor mínimo** para no avisar de regalos pequeños y desde cuántos diamantes un regalo es **grande** (más grande y con confeti).

### Contador

![Diseñador del overlay Contador](../../../assets/guia/es/overlays-counter.webp "Muertes o vidas en pantalla.")

El [contador de muertes o vidas](/guia/juegos-y-perfiles/#este-juego-contador-y-herramientas). Estilo tarjeta, insignia o mínimo, icono, animación al cambiar y **aviso en rojo** cuando quedan pocas vidas (`0` = nunca).

### Twitch

![Diseñador de los overlays de Twitch](../../../assets/guia/es/overlays-twitch.webp "Alertas de bits y canjes, y el panel con la tabla de efectos.")

- **Alertas de Twitch**: cheers y canjes, diciendo qué efecto lanzan. Textos con `{bits}`, `{reward}`, `{cost}` y `{effect}`. Los bits toman el color de su nivel.
- **Panel de Twitch**: la tabla de bits y recompensas con su efecto; se ilumina la fila que se acaba de activar.

## Opciones en la dirección

Puedes ajustar un overlay añadiendo opciones al final de su dirección, sin tocar el diseño general. Se empieza con `?` y se separan con `&`:

```text
http://hiveshock.yafel.dev:7878/overlay/alertas?sonido=1&duracion=8&escala=1.2
```

| Opción | Overlays | Qué hace |
| --- | --- | --- |
| `escala=1.2` | Todos | Tamaño (1 = normal). |
| `fondo=0` | Todos | Sin tarjeta de fondo. |
| `opacidad=0.8` | Todos | Transparencia (0 a 1). |
| `sonido=1` | Alertas | Aviso sonoro. |
| `duracion=8` | Alertas | Segundos en pantalla. |
| `tipos=gift` / `tipos=follow` | Alertas | Solo regalos o solo seguidores. |
| `posicion=…`, `estilo=…` | Alertas | Posición y estilo de la alerta. |
| `columnas`, `filas`, `rotar`, `modo=pagina\|tarjeta`, `transicion`, `estilo` | Regalos | Cuadrícula, rotación y animación. |
| `columnas`, `visibles`, `rotar`, `estilo=card\|bar\|ring` | Metas | Distribución y estilo. |
| `estilo=card\|badge\|minimal` | Contador | Estilo. |
| `tipos=bits` / `tipos=redeem` | Alertas de Twitch | Solo bits o solo canjes. |

> [!TIP]
> Con dos fuentes del mismo overlay y opciones distintas (por ejemplo `?tipos=gift` y `?tipos=follow`) puedes poner los regalos y los seguidores en sitios diferentes de la pantalla.
