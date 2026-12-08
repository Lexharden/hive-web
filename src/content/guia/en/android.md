---
title: HiveShock on Android
navTitle: Android
description: How to use HiveShock from your phone - installing the APK, its four tabs, keeping the stream running in the background and serving overlays to OBS from the phone.
section: mas
order: 1
---

The Android app does the same as the desktop one, designed for the phone: you connect your stream, assign effects and send everything to the game, which can be on the same phone or on a PC on your network.

Installation is covered in [Install → Android](/guia/instalar/#android).

## The tabs

| Tab | What's in it |
| --- | --- |
| **Stream** | Connect, this stream's summary (gifts, diamonds, followers, effects), the activity, **Test an effect** and the pause. |
| **Rules** | Gifts, catalog, chat commands, events and goals. They work the same as on desktop. |
| **Game** | Choose the game, **where the game is** (this phone or another computer on the network), counter, rescue, delete save and advanced options. |
| **Settings** | TikTok and Twitch accounts, stream in the background, OBS overlays, moderation, language, updates and more. |

Changes save on their own.

## Where the game is

In **Game → Where the game is**:

- **This phone**: the game runs on the same phone.
- **Another computer on your network**: type its IP. That computer must accept connections from the network (listen on `0.0.0.0`), not just from itself, and have port 43000 open. See [Game on another PC](/guia/juegos-y-perfiles/#game-on-another-pc-on-the-network).

## Stream in the background

For the stream to keep going with the screen off, while you use the game or another app, Android needs two things. They're in **Settings → Stream in the background**:

1. **Stream notification**: allow it. While you're connected you'll see “HiveShock · live” with **Pause** and **Stop** buttons. With it, Android doesn't close HiveShock.
2. **No battery limit**: remove battery optimization for HiveShock, so power saving doesn't cut the connection.

> [!WARNING]
> Android 15 stops background services after about **6 hours**. If that happens, HiveShock tells you and you just tap **Connect** again.

## Overlays from the phone

The phone also serves the overlays. In **Settings → Stream in OBS**:

- **OBS on a PC (same wifi)**: copy the address and add it in OBS as a **Browser source** (1920 × 1080). The addresses carry the phone's IP and a **private key**: don't share them.
- **Streaming apps on the same phone** that support web overlays: use the address with `127.0.0.1`.
- **Design**: the same designer as on desktop. **Export** and **Import** move your designs between phone and PC.

More about each overlay in [OBS overlays](/guia/overlays/).

## Updating

In **Settings → Check for a new version**, or download the new APK from [Downloads](/descargas/) and install it **over** the previous one. No need to uninstall; your rules are kept.
