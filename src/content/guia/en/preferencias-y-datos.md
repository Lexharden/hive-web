---
title: Preferences and your data
navTitle: Preferences and data
description: HiveShock's theme, language and window behavior, where your profiles and settings are stored, and how to back them up.
section: mas
order: 3
---

## Preferences

Open them with the **Preferences** button in the top bar.

| Option | What it does |
| --- | --- |
| **Theme** | **Dark**, **Light** or **System** (follows your computer's). |
| **Language** | Español, English or Português (Brasil). |
| **When closing the window (X)** | **Keep in background** (in the system tray, with the stream running) or **Close HiveShock**. See [The window's X](/guia/la-ventana/#the-windows-x). |
| **Watch the tutorial again** | Repeats the guided walkthrough. |

## Your data

Your profiles, gifts, commands, goals, counter, theme and overlays are saved **in your user folder**, with a copy next to the program. That's why they're still there even if you update HiveShock or unzip it into another folder.

| System | User folder |
| --- | --- |
| Windows | `%LOCALAPPDATA%\HiveShock` |
| macOS | `~/Library/Application Support/HiveShock` |
| Linux | `~/.local/share/HiveShock` |

On Windows, paste `%LOCALAPPDATA%\HiveShock` into the File Explorer address bar to open it.

- Your **own profiles** are in the `profiles` subfolder.
- Every save is **atomic** and leaves a `.bak` copy of the previous one: if the computer shuts down mid-save, the settings aren't lost.
- Your **accounts** (TikTok username, Twitch permission) and the connection to the game are saved in the `.env` file, **next to the program**. Updates don't touch it.

## Backup

To take everything to another computer or keep it just in case, with HiveShock closed, copy:

1. The whole **user folder**.
2. The **`.env`** file from the program folder (if you want to keep the accounts; otherwise you sign in again).

To restore, put each one in the same place on the other computer.

To share just one game's setup, use **Export** in [TikTok → Advanced](/guia/tiktok/#advanced); for overlay designs, **Export designs** in [Overlays](/guia/overlays/#designing-each-overlay).

> [!CAUTION]
> Don't share the `.env` file with anyone: it includes your Twitch account's permission.
