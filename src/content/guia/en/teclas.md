---
title: Keyboard macros
navTitle: Keys
description: How to create macros that press keys in the game window when something happens on stream, for games without a HiveShock mod. Windows only.
section: directo
order: 4
---

**Keyboard macros** press keys in the game window when something happens on stream. They're for games without a HiveShock mod: a `!jump` in chat can press the space bar, a gift can open the inventory…

Each macro appears as **one more effect** in Gifts, Chat, Events, Bits, Rewards and Goals.

![Keys page with a macro](../../../assets/guia/en/teclas.webp "Macro list, its steps and the game window.")

> [!IMPORTANT]
> Macros only work on **Windows**. On macOS and Linux the page warns: “This system can't send keys to another window”.

## 1. Point to the game window

Under **Game window**, tell HiveShock where to send the keys:

- **Pick an open window** (with the game open, click **Refresh**), or
- type the **Process** (the `.exe` name without `.exe`, for example `soh`), and if needed
- **Title contains** or **Title by regular expression** to narrow it down.

The indicator shows the status: 🟢 ready, 🟡 minimized (it will be restored when sending keys) or 🔴 not found.

Before pressing, HiveShock brings the game to the front and, when done, **returns you to the window you were using**.

> [!WARNING]
> If the game runs **as administrator**, HiveShock must also run as administrator; otherwise Windows won't let it send keys.

## 2. Create the macro

Click **+** (<kbd>Ctrl</kbd>+<kbd>N</kbd>). <kbd>Ctrl</kbd>+<kbd>D</kbd> duplicates the selected one.

- **Name** and **ID**: the ID is what you pick when assigning it as an effect (for example `jump`).
- **If triggered again while running**: **Queue it**, **Ignore if already running** or **Restart it**.
- **Maximum duration**: cuts the macro off if it runs too long.
- **Global shortcut** (optional): triggers the macro by hand from any window. It needs <kbd>Ctrl</kbd>, <kbd>Alt</kbd>, <kbd>Shift</kbd> or <kbd>Win</kbd> plus a key (for example <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F5</kbd>).
- **Allow blocked combinations** (Win, Alt+F4, Alt+Tab, Ctrl+Alt+Del): off for safety.

## 3. Add the steps

Each step is an action on a key:

| Action | What it does |
| --- | --- |
| **Tap** | Presses and releases. |
| **Hold** | Holds it down for the time you set. |
| **Keep pressed** | Leaves it pressed until a **Release** step. |
| **Release** | Releases a key you left pressed. |

For each step: the **key** (or **Capture** and press it), **times it repeats** (×), the **wait after** in milliseconds and a **random variation** (±%) so it doesn't look robotic.

## 4. Test it and assign it

- **Test macro** runs it now in the game window.
- Then pick it as the effect in any rule: for example, a `jump` chat command in [TikTok → Chat](/guia/tiktok/#chat-commands).

> [!TIP]
> A profile created **With an example** from [New profile](/guia/juegos-y-perfiles/#creating-your-own-profile) already has `!jump` linked to a macro, so you can see how it's built.
