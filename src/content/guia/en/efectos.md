---
title: Effects and chained effects
navTitle: Effects
description: What an effect is, how to pick it and tune its parameters, how to chain several effects with waits and how to test them without going live.
section: configurar
order: 2
---

An **effect** is what happens inside the game: heal, take health, freeze, invert the controls, drop an enemy… Each game brings its own list, and in every HiveShock rule (gifts, commands, events, bits, rewards and goals) you pick an effect the same way.

## Picking an effect

In any rule, open the **Effect** dropdown and choose one. Some effects have **parameters** that appear right below, for example how many **Hearts** “Heal hearts” restores:

![Gift editor with the Hearts parameter](../../../assets/guia/en/tiktok-regalo-parametros.webp "“Heal hearts” asks how many. Each effect shows only the parameters it has.")

Besides the game's effects, the list includes:

- **Your keyboard macros**, each as one more effect. See [Keys](/guia/teclas/).
- **System effects** such as “Restart computer” (Windows only, with safeguards). See [Moderation](/guia/moderacion/#restart-computer).
- **None**, so that rule does nothing.

> [!WARNING]
> If you switch games or update a profile, a rule may point to an effect that game no longer has. It's marked in yellow: open it and pick another.

## Chained effects

A single rule can trigger **several effects in a row**. Below the main effect, under **Then, more effects**, click **Add effect**:

![Rose gift with a second chained effect](../../../assets/guia/en/tiktok-regalos.webp "Rose triggers “Hop / impulse” and then another effect. The list marks it with “2 effects”.")

- Effects run **in order**, top to bottom.
- The **wait** (clock, in seconds, from 0 to 30) counts from the previous effect. `0` = right away.
- You can chain up to **8 effects** per rule.
- Drag from the handle on the left, or use <kbd>Alt</kbd>+<kbd>↑</kbd>/<kbd>↓</kbd>, to reorder. The trash can removes a step.

In lists, rules with several effects carry the gold **N effects** tag.

## Testing an effect

No need to be live:

1. **Connect** the session in any mode (the easiest is **Offline**, see [Session](/guia/sesion/)).
2. In the rule's editor, choose how many times with **×** and click **Test in the game**.

The **What's happening** panel will say “Sent a test to the game” and, if it arrived, “The game received the test”.

## When the game can't apply it

If an effect arrives while you're not controlling the character (in a menu, a cutscene, loading…), the game **queues** it and applies it as soon as you're back in play. It isn't lost.
