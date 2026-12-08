---
title: TikTok - account, chat and events
navTitle: TikTok
description: Connect your TikTok username, create chat commands with anti-spam cooldowns, give effects to followers, likes and shares, and edit the profile files.
section: configurar
order: 4
---

The **TikTok** page gathers everything for this channel. Gifts and goals have their own pages: [Gifts](/guia/regalos/) and [Goals](/guia/metas/).

## Your account

At the top right of the page:

1. Type your **TikTok username without @** (for example `your_username`).
2. Click **Save**.
3. Leave **Active in this stream** on. Turn it off if today you only want to use Twitch.

TikTok doesn't ask for a password: HiveShock reads your public stream with your username. That's why it only works **while you're live**: connect after the stream starts (or before: HiveShock keeps retrying).

## Chat commands

In **Chat**, each command is a word your viewers type to trigger an effect.

![TikTok chat commands](../../../assets/guia/en/tiktok-chat.webp "With the “!” prefix, typing “!heal” in chat triggers the Heal effect.")

- **Commands on**: the master switch. Off, chat triggers nothing.
- **Prefix**: the symbol before the word. With `!`, the `jump` command is typed `!jump`.
- **Per-viewer cooldown** (seconds): how long **the same person** must wait between two commands. `0` = no wait.
- **Global cooldown** (seconds): minimum pause between commands from **anyone**, so chat doesn't flood the game.
- For each command: the **word** (without the prefix), its **Effect** and, if you want, more chained effects.

> [!TIP]
> Start with generous cooldowns (30 s per viewer, 2–5 s global) and lower them if chat feels too limited.

Twitch commands are set up separately, in [Twitch → Chat](/guia/twitch/#chat).

## Events

**Events** are things that happen on TikTok that aren't gifts:

![TikTok events](../../../assets/guia/en/tiktok-eventos.webp "New follower, likes and share. Choose “None” so an event does nothing.")

- **New follower**: the effect when you get a follow.
  - **Only the first time they follow**: if someone unfollows and comes back, it doesn't repeat. **Forget followers** clears that memory.
- **Likes**: an effect **every N likes** across the whole chat (for example, every 500). `0` = off.
- **Share the stream**: the effect when someone shares your stream.

## Advanced

**Advanced** shows the profile files (`profile.json` and `effects.json`) for anyone who wants to edit them by hand or share their setup.

![Advanced tab](../../../assets/guia/en/tiktok-avanzado.webp "Each section starts locked so nothing changes by accident.")

- Each section starts **locked**: click **Unlock to edit**.
- From here you can **import** and **export** the configuration.

> [!CAUTION]
> A mistake in these files can leave the profile without effects. Before touching them, create a **Copy of the current profile** from [New profile](/guia/juegos-y-perfiles/#creating-your-own-profile).
