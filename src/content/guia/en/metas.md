---
title: Gift goals
navTitle: Goals
description: How to create goals where the whole chat collects gifts to unlock an effect, which gifts count, how to repeat them and how to show them in OBS.
section: configurar
order: 5
---

A **goal** pools the gifts of **all** viewers: “10 roses together = one extra life”. No single person needs to do a combo; each gift that counts adds to the bar and, when it fills up, the effect is triggered.

They're set up in **TikTok → Goals**.

![Goal editor](../../../assets/guia/en/tiktok-metas.webp "Goal “Roses for +1 life”: 10 Roses from everyone trigger Heal.")

## Creating a goal

1. Click **+** (or <kbd>Ctrl</kbd>+<kbd>N</kbd>) for a new goal.
2. **Name**: what chat will see in the overlay, for example “Roses for +1 life”.
3. **Gifts needed**: how many are needed from everyone.
4. **Gifts that count**: names or IDs, comma-separated (`Rose, Rosa`). **From catalog** lets you pick them from the list without typing.
5. **Effect when filled**, and more chained effects if you want.

## Options

- **Each gift also triggers its own effect**: ticked, a gift adds to the goal **and also** triggers its normal effect from [Gifts](/guia/regalos/). Unticked, it only adds.
- **Can be filled again in this stream**: when completed it starts over from zero. Unticked, it completes only once per stream.
- **Reset to zero**: resets the progress.
- **Add 1 as a test**: simulates a gift to check the bar and the final effect (with the session connected).

> [!TIP]
> Goals are shown on stream with the [Goals overlay](/guia/overlays/#goals): bar, card or ring, with confetti when completed.

Each goal's progress also appears in the **What's happening** panel (“Goal «Roses for +1 life»: 1/10”).
