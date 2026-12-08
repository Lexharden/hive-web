---
title: Twitch - chat, bits, rewards and followers
navTitle: Twitch
description: How to sign in with your Twitch account, create chat commands, give effects for bits, create channel point rewards and react to new followers.
section: configurar
order: 6
---

The **Twitch** page works like the TikTok one, with its own rules: one channel's effects don't mix with the other's.

## Sign in with Twitch

1. Click **Sign in with Twitch**.
2. The browser opens `twitch.tv/activate` with a code. Check it's the same one HiveShock shows and click **Authorize**.
3. Go back to HiveShock: you'll see your channel connected.

HiveShock never sees your password: Twitch gives it a permission you can revoke from your Twitch account (**Settings → Connections**).

> [!IMPORTANT]
> If you signed in with an older version and now want to use **bits**, sign out and back in to grant that permission.

## Chat

Same as on [TikTok](/guia/tiktok/#chat-commands): prefix, per-viewer cooldown, global cooldown and one word + effect per command.

![Twitch chat commands](../../../assets/guia/en/twitch-chat.webp "Twitch commands are independent from TikTok's.")

## Bits

Each rule says **from how many bits** its effect is triggered.

![Bits rules](../../../assets/guia/en/twitch-bits.webp "100 bits heal; 500 bits freeze.")

- **From (bits)**: the cheer's minimum amount.
- If a cheer reaches several rules, **the highest one it reaches wins**. With rules at 100 and 500, a 300 cheer triggers the 100 one and a 1000 cheer the 500 one.
- **Name in the overlay** and **show in the table**: how it appears in the [Twitch panel](/guia/overlays/#twitch) so chat knows what each amount does.

## Channel point rewards

![Channel point rewards](../../../assets/guia/en/twitch-recompensas.webp "Each redeemed reward triggers its effect.")

For each rule, pick an **existing reward** from your channel or type its **exact name**, and assign it an effect.

You can also create it from HiveShock with **Create on Twitch**:

![Dialog to create a reward on Twitch](../../../assets/guia/en/dialogo-recompensa.webp "Name, cost, description, cooldown between redemptions and limits.")

- **Name**, **Cost** in points and **Description**.
- **Cooldown between redemptions** (for the whole channel), **Max per stream** and **Max per viewer**.

An important difference:

| Reward created… | What HiveShock does |
| --- | --- |
| **From HiveShock** | Triggers the effect; if the effect fails, it **refunds the points** to the viewer. It **pauses itself** while HiveShock is disconnected, so nobody wastes points. |
| **From the Twitch dashboard** | Only reacts to the redemption and triggers the effect. It can't refund points or pause it. |

> [!NOTE]
> Channel points and bits only exist on Twitch **Affiliate** or **Partner** channels.

## Followers

**Followers** assigns an effect to each new follow, like the [TikTok event](/guia/tiktok/#events).

![Twitch followers](../../../assets/guia/en/twitch-seguidores.webp "Effect for each new Twitch follower.")
