---
title: OBS overlays
navTitle: OBS overlays
description: How to add HiveShock's alerts, gift panel, goals, counter and Twitch alerts to OBS, and how to customize their design.
section: directo
order: 2
---

HiveShock comes with **overlays** ready to show on stream: gift and follower alerts, the panel with what each gift does, goals, the death counter and Twitch alerts. They show up in OBS (or TikTok LIVE Studio) as a **Browser source**, with a transparent background.

It's all done in **Home → OBS overlays**.

![Home → OBS overlays, General section](../../../assets/guia/en/overlays-general.webp "General: the OBS addresses, the port and the look shared by all overlays.")

> [!TIP]
> The overlays already include the “HiveShock by Yafel” credit: if you use them, leave it visible and that’s it. Not using any? See [Giving credit on your stream](/guia/credito/).

## Adding an overlay to OBS

<div class="steps">

1. In **General**, copy the address of the overlay you want, for example `http://hiveshock.yafel.dev:7878/overlay/alertas`.
2. In OBS: **Sources → + → Browser**. Paste the address in **URL**.
3. Set the size to **1920 × 1080** and leave **“Shutdown source when not visible” unticked**.
4. Click **Test alert** in HiveShock to see it in OBS.

</div>

> [!NOTE]
> `hiveshock.yafel.dev` points to your own computer (`127.0.0.1`): the overlays **don't go out to the internet**, it's just easier to read than the IP. **Check** tells you whether your network resolves it; if not, use `http://127.0.0.1:7878/…`.

### The addresses

| Overlay | Address |
| --- | --- |
| Alerts | `http://hiveshock.yafel.dev:7878/overlay/alertas` |
| Gifts | `http://hiveshock.yafel.dev:7878/overlay/regalos` |
| Goals | `http://hiveshock.yafel.dev:7878/overlay/metas` |
| Counter | `http://hiveshock.yafel.dev:7878/overlay/contador` |
| Twitch alerts | `http://hiveshock.yafel.dev:7878/overlay/twitch` |
| Twitch panel | `http://hiveshock.yafel.dev:7878/overlay/twitch-panel` |

The addresses are the same in every language. The port is **7878**. If another program uses it, change it in **Browser source** and click **Apply** (and update the addresses in OBS).

### OBS on another PC

Tick **Allow viewing them from another PC on the local network**. The addresses will carry this computer's IP and a **private key** (`?k=…`). Don't share them: anyone with the address can see the overlay.

### No browser source: on-screen windows

If your streaming app has no browser source, under **On-screen windows** open each overlay as a separate window and capture it with “Window capture”. The slider sets its size.

## Designing each overlay

Each section (**Gifts**, **Goals**, **Alerts**, **Counter**, **Twitch**) has its designer:

- **Live preview** on the right: every change shows instantly, in OBS too, and saves on its own.
- **Quick presets** to start from a ready-made style.
- Its OBS address and the option to open it **Live** as a window.

In **General → Appearance** you choose what all of them share: texts, sizes, colors, position, background and opacity. **Export/Import designs** takes your designs to another computer or to the Android app.

### Gifts

![Gifts overlay designer](../../../assets/guia/en/overlays-gifts.webp "The gift panel shows what each gift does. If they don't fit, they rotate.")

Shows the gifts marked **On screen (OBS)** in [Gifts](/guia/regalos/#on-screen-obs), with their image, price and text. You can choose grid or list, how many columns and rows, how it rotates (by page or card by card), the animation and the order (cheapest or most expensive first).

### Goals

![Goals overlay designer](../../../assets/guia/en/overlays-goals.webp "Goals as a card, bar or ring.")

Shows your [goals](/guia/metas/) with their progress. **Card**, **bar** or **ring** style, how many are visible at once, rotation and **confetti** when completed.

### Alerts

![Alerts overlay designer](../../../assets/guia/en/overlays-alerts.webp "TikTok gift and follower alerts. Expensive gifts show bigger.")

TikTok gift and follower alerts: style, position, entry animation and texts. In the texts, `{gift}` is the gift's name and `{count}` the amount. You can set a **minimum value** to skip small gifts and from how many diamonds a gift is **big** (bigger and with confetti).

### Counter

![Counter overlay designer](../../../assets/guia/en/overlays-counter.webp "Deaths or lives on screen.")

The [deaths or lives counter](/guia/juegos-y-perfiles/#this-game-counter-and-tools). Card, badge or minimal style, icon, change animation and a **red warning** when few lives are left (`0` = never).

### Twitch

![Twitch overlays designer](../../../assets/guia/en/overlays-twitch.webp "Bits and redemption alerts, and the panel with the effects table.")

- **Twitch alerts**: cheers and redemptions, saying which effect they trigger. Texts with `{bits}`, `{reward}`, `{cost}` and `{effect}`. Bits take their tier's color.
- **Twitch panel**: the bits and rewards table with their effect; the row just triggered lights up.

## Options in the address

You can tweak an overlay by adding options to the end of its address, without touching the general design. Start with `?` and separate them with `&`:

```text
http://hiveshock.yafel.dev:7878/overlay/alertas?sonido=1&duracion=8&escala=1.2
```

| Option | Overlays | What it does |
| --- | --- | --- |
| `escala=1.2` | All | Size (1 = normal). |
| `fondo=0` | All | No background card. |
| `opacidad=0.8` | All | Transparency (0 to 1). |
| `sonido=1` | Alerts | Sound cue. |
| `duracion=8` | Alerts | Seconds on screen. |
| `tipos=gift` / `tipos=follow` | Alerts | Only gifts or only followers. |
| `posicion=…`, `estilo=…` | Alerts | Alert position and style. |
| `columnas`, `filas`, `rotar`, `modo=pagina\|tarjeta`, `transicion`, `estilo` | Gifts | Grid, rotation and animation. |
| `columnas`, `visibles`, `rotar`, `estilo=card\|bar\|ring` | Goals | Layout and style. |
| `estilo=card\|badge\|minimal` | Counter | Style. |
| `tipos=bits` / `tipos=redeem` | Twitch alerts | Only bits or only redemptions. |

The option names are in Spanish and work the same in every language.

> [!TIP]
> With two sources of the same overlay and different options (for example `?tipos=gift` and `?tipos=follow`) you can put gifts and followers in different spots on screen.
