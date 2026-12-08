---
title: Troubleshooting
description: What to check when a gift, command or reward doesn't trigger its effect, when HiveShock won't connect to TikTok or Twitch, or when the overlay doesn't show in OBS.
section: mas
order: 4
---

First, always: open the **What's happening** panel (icon at the top right). It tells you where each thing stops: whether the gift arrives, whether the effect was sent and whether the game received it.

## Nothing happens in the game

Check in this order:

<div class="steps">

1. **Is the channel live and HiveShock connected?** The card at the bottom left must say you're connected, with the **Live** mode.
2. **Right profile and save loaded?** The game selected in Home must be the one you're playing, and you must be **inside a save**, not in the menu.
3. **Does that event have an effect saved on its channel?** A TikTok gift is set up in TikTok; bits, in Twitch. If there are “Unsaved changes”, click **Save**.
4. **Is Rehearsal mode or the Emergency pause on?** With either one, nothing is sent to the game.
5. **Is the viewer blocked?** Check [Moderation](/guia/moderacion/#blocking-viewers).

</div>

## The game doesn't receive the effects

If the activity shows “Sent a test to the game” but never “The game received the test”:

- Check the game is open **with its HiveShock mod enabled**. Each port enables it differently: see [Games](/juegos/).
- In **Home → Connection to the game**, click **Test connection**. The IP must be `127.0.0.1` if the game is on this computer, and the port 43000.
- If the game is on another PC, check that PC's firewall: see [Game on another PC](/guia/juegos-y-perfiles/#game-on-another-pc-on-the-network).
- If it arrives but isn't applied, you may not be controlling the character: effects are queued and come out when you're back in play.

## TikTok won't connect

- The username goes **without @** and must be the account that's **live right now**.
- TikTok only accepts the connection once the stream has started. If you connect earlier, HiveShock retries on its own.
- Check that **Active in this stream** is on in the TikTok page.

## Twitch won't connect or permissions are missing

- Click **Sign in with Twitch** and finish authorizing in the browser (`twitch.tv/activate`).
- **Bits or rewards don't work**: they need an **Affiliate** or **Partner** channel. If you signed in with an older version, sign out and back in to grant the bits permission.
- A reward created **from the Twitch dashboard** must have **exactly the same name** in HiveShock.

## Macros don't press keys

- They only work on **Windows**.
- The **Game window** must be green (🟢). If it's red, open the game and click **Refresh**.
- If the game runs as administrator, open HiveShock as administrator too.

## The overlay doesn't show in OBS

- HiveShock must be open (it serves the overlays).
- Click **Test alert**: if it shows in the preview but not in OBS, check the source's URL.
- If `hiveshock.yafel.dev` doesn't work on your network, use `http://127.0.0.1:7878/overlay/…`.
- In the OBS source, untick **Shutdown source when not visible** and, if you changed the port, update the address.
- If OBS is on another PC, turn on **Allow viewing them from another PC on the local network** and use the address with the key.

## The Android app disconnects

- Allow the **stream notification** and turn on **No battery limit** in Settings.
- Android 15 stops the background after about 6 hours: tap **Connect** again.

## Asking for help

If none of this solves it, ask on [Discord](https://discord.gg/QTdQffuZF3). It helps a lot to include:

- Your system and HiveShock version (in **About**).
- The game and port you use.
- What **What's happening → Technical log** shows (on Android: **Copy to send**).
