---
title: Install HiveShock
navTitle: Install
description: How to download, install and open HiveShock on Windows, macOS, Linux and Android, and how to check the download is complete.
section: empezar
order: 2
---

HiveShock is free and needs no installer on Windows or Linux: you unzip it and open it. Every version is in [Downloads](/descargas/).

## Windows

<div class="steps">

1. Download the **full zip** for Windows from [Downloads](/descargas/).
2. Unzip it into a folder of yours, for example `Documents\HiveShock`. Avoid `Program Files`, which needs administrator rights to write.
3. Open `HiveShock.exe`.

</div>

> [!NOTE]
> If Windows shows “Windows protected your PC” or “unrecognized app”, click **More info** and then **Run anyway**. It happens with new programs that don't have a paid signature yet.

> [!IMPORTANT]
> If your game runs **as administrator**, HiveShock must also be opened as administrator to [send it keys](/guia/teclas/). Regular effects don't need it.

## macOS

<div class="steps">

1. Download the macOS **DMG**.
2. Open it and drag HiveShock to **Applications**.
3. The first time, **right-click → Open** on the app and confirm.

</div>

On macOS Tahoe, if the open option doesn't appear: **System Settings → Privacy & Security**, scroll down to the HiveShock notice and click **Open Anyway**.

## Linux

Unzip the Linux zip and, from a terminal in that folder:

```bash
chmod +x HiveShock
./HiveShock
```

> [!NOTE]
> Everything stream-related works on Linux (TikTok, Twitch, effects, goals and overlays). What depends on Windows isn't available: [keyboard macros](/guia/teclas/) and the “Restart computer” effect in [Moderation](/guia/moderacion/#restart-computer).

## Android

<div class="steps">

1. Download the **APK** on your phone.
2. Open it. Android will ask you to allow installing apps from **unknown sources** for your browser or file manager: accept.
3. Install and open HiveShock.

</div>

The Android app has its own page: [HiveShock on Android](/guia/android/).

## The first time you open it

The first thing you'll see is the language picker: **Español**, **English** or **Português (Brasil)**. You can change it later in [Preferences](/guia/preferencias-y-datos/#preferences).

![Language picker when opening HiveShock for the first time](../../../assets/guia/en/dialogo-idioma.webp "The language is chosen on first launch and can be changed anytime.")

Then a **20-step guided tutorial** walks you through the whole window. You can skip it and watch it whenever you want. We cover it in [The window](/guia/la-ventana/#the-tutorial).

## Updating to a new version

The easiest way is to let HiveShock update itself from the [Updates](/guia/actualizaciones/) page. If you'd rather do it by hand on Windows or Linux:

- Download the file ending in **`-update.zip`** and unzip it **over** your HiveShock folder.
- **Don't** unzip the full zip over an installation you're already using: it brings stock profiles that would overwrite yours.

On Android, install the new APK over the previous one; no need to uninstall.

Your profiles, gifts, commands, goals and credentials are kept when updating. More in [Your data](/guia/preferencias-y-datos/#your-data).

## Checking the download (optional)

Each version publishes a `SHA256SUMS.txt` file with the fingerprint of every file. It confirms the download arrived complete and unchanged:

```bash
# Windows (PowerShell)
Get-FileHash .\HiveShock-*.zip -Algorithm SHA256

# macOS / Linux
shasum -a 256 HiveShock-*
```

Compare the result with that file's line in `SHA256SUMS.txt`: they must match.
