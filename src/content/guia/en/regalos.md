---
title: TikTok gifts
navTitle: Gifts
description: How to assign an effect to each TikTok gift, use combos, show gifts in OBS, add gifts from the catalog and keep the list tidy.
section: configurar
order: 3
---

In **TikTok → Gifts** you decide what happens in the game when each gift arrives. On the left is the list of gifts for this game; on the right, the editor for the selected one.

![TikTok → Gifts with the Rose editor](../../../assets/guia/en/tiktok-regalos.webp "The gift list and the editor. Each row says which effect it triggers.")

## The list

- The number next to **Gifts** is how many there are.
- **+** adds a gift. **···** opens more options:
  - **Pick from catalog…**: add real TikTok gifts with their image.
  - **Blank gift**: an empty one to fill in by hand.
  - **Open images folder**: where the gift images are.
  - **Reload from file**: if you edited the file by hand.
- **Search** (<kbd>Ctrl</kbd>+<kbd>F</kbd>) filters by gift or effect name.
- Select several with <kbd>Ctrl</kbd>+click or <kbd>Shift</kbd>+click; <kbd>Del</kbd> removes them (with **Undo**). Right-click opens each gift's menu.
- At the bottom, **Auto** saves every change instantly. If you untick it, you'll see “Unsaved changes” and save with **Save** or <kbd>Ctrl</kbd>+<kbd>S</kbd>.

## Editing a gift

The editor has three blocks.

### What it does in the game

- **Gift name**: the name exactly as TikTok sends it (for example `Rose`).
- **Effect** and its parameters. See [Effects](/guia/efectos/).
- **Then, more effects**: chained effects with their wait. See [Chained effects](/guia/efectos/#chained-effects).

### When it triggers

On TikTok, one person can send the same gift several times in a row: that's a **combo** (×5, ×10…).

- **Minimum gifts in a row**: how many of the combo are needed to trigger it. With `1`, any gift is enough; with `5`, only combos of 5 or more.
- **Repeat the effect for every gift in the combo**:
  - **Ticked**: a ×10 combo triggers the effect **10 times**.
  - **Unticked**: it triggers **once** when the combo ends.

> [!TIP]
> For cheap gifts that arrive in bursts (Rose, TikTok…), leave **Repeat** unticked or raise the minimum. That way a ×50 doesn't flood the game.

### On screen (OBS)

- The toggle decides whether this gift appears in the [Gifts overlay](/guia/overlays/#gifts), with its image and price.
- **On-screen text**: what the overlay shows. Empty = the gift's name. Useful to explain what it does (“+1 heart”).

### Note and advanced data

- **Note (just for you)**: a reminder only you see in the list.
- **Advanced: gift identification**: the **TikTok ID**, **other names** (comma-separated, in case TikTok sends it with another name or in another language), the **diamonds** and the **image**. Normally filled in automatically when you pick it from the catalog.

### Testing

At the top right, choose how many with **×** and click **Test in the game** (with the session connected). See [Testing an effect](/guia/efectos/#testing-an-effect).

## The gift catalog

**TikTok → Catalog** is the list of every gift that exists on TikTok, with its image and price.

![TikTok gift catalog](../../../assets/guia/en/tiktok-catalogo.webp "From the catalog you choose which gifts to use in this game.")

- At the top you choose to see **All TikTok gifts** or only **the ones that arrived on your streams**.
- Columns: **Name**, **Diamonds** and **Times seen** (how many times you've been sent it).
- **Use in this game** adds it to your gift list so you can assign an effect. You can also **double-click** it or **drag** it to the list.
- **Add a gift manually…** in case TikTok launches one that isn't listed yet.
- **Edit**, **Open folder** and **Reload** to maintain the catalog.

> [!TIP]
> The **Record** session mode receives the gifts from your stream and adds them to the catalog without sending effects to the game. Use it for one stream to discover which gifts people really send you. See [Session](/guia/sesion/#session-modes).
