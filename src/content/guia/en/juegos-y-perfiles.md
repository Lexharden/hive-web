---
title: Games and profiles
description: How to pick the active game, create your own profiles, hide the ones you don't use and set up the connection to the game, the death counter and save tools.
section: configurar
order: 1
---

Everything in HiveShock depends on the active **profile**: the game the effects go to. Each profile keeps its own gifts, commands, events, goals and macros, so you can have a Majora's Mask and a Super Mario 64 set up differently and switch between them with one click.

This is done in **Home → Stream**.

![Home with the game list, the session and the connection](../../../assets/guia/en/inicio.webp "Home → Stream. Games on the left; session and connection to the game on the right.")

## Choosing the game

In the **Game** list, click your game's card. The active card has a **gold border** and its name also shows in the top bar.

Each card has a line with what that game needs (for example, “2 Ship 2 Harkinian: enter a save and enable…”). The full guide for each port is in [Games](/juegos/).

> [!NOTE]
> To switch games, **disconnect** the session first.

## Creating your own profile

The profiles that come with HiveShock are the **catalog**. If you want your own version (another setup for the same game, or a new game made with the [SDK](/docs/)), click **New profile**:

![New profile dialog](../../../assets/guia/en/dialogo-nuevo-perfil.webp "A new profile can start blank, with an example or as a copy of the current one.")

- **Blank**: no rules; you set everything up.
- **With an example**: brings a sample chat command (`!jump`) linked to a macro, to see how it's put together.
- **Copy of the current profile**: duplicates everything you have now. It's the safest way to experiment without breaking what already works.

Your profiles are saved in your [user folder](/guia/preferencias-y-datos/#your-data) and are tagged **CUSTOM**. HiveShock updates don't touch them.

## Deleting or hiding profiles

**Right-click** a card:

- **Delete**: only for your own profiles. Asks for confirmation.
- **Hide**: for catalog profiles, to remove them from view without deleting them. **Show hidden** brings them back.

## Connection to the game

Tells HiveShock which computer to send effects to:

- **IP or computer name**: `127.0.0.1` if the game is on **this same PC** (the usual case). The port is **43000**.
- **Test connection** checks that the game is listening. It must be open, with its mod enabled.

### Game on another PC on the network

If you play on one PC and use HiveShock on another (or on your phone):

1. Type the **local IP** of the game's PC (for example `192.168.1.40`).
2. On that PC, **open port 43000** in the firewall and make the game accept connections from the network, not just from itself.
3. Click **Test connection**.

## This game: counter and tools

Below the connection, the **This game** block gathers what affects your save:

- **Deaths / Lives counter.** *Deaths* adds one with each death. *Lives* starts at the number you set in **Starts at** and goes down with each death. **Reset to zero** restarts it. The counter can be shown in OBS with the [Counter overlay](/guia/overlays/#counter).
- **Rescue** (for example “Rescue Link”): gets the character out of a stuck spot. Handy if an effect left you somewhere impossible.
- **Delete save**: deletes the save **inside the game**. It can't be undone, so it asks you to type `DELETE` to confirm.

The tools shown depend on what each game allows.
