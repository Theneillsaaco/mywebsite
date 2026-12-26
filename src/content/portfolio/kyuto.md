---
title: Kyuto
summary: A native YouTube Music desktop player with a custom Material 3 interface, built with .NET 11, F# and Qt Bridge for C#.
order: 2
icon: library-music
tone: secondary
logo: ../../assets/images/kyuto.svg
tags: [C#, F#, .NET, Qt, QML, Desktop]
stack: [.NET 11, C# 15, F# 11, Qt 6, QML, Qt Bridge for C#, libmpv, SQLite, NixOS]
featured: true
---

Kyuto is a desktop player for YouTube Music that I built because I liked Pear Desktop but found it slow, since it is Electron. The goal was a native app with the same feature set: library, lyrics, music videos, queue and scrobbling. The interface is fully custom Material 3 in QML, with no Kirigami, so it looks the same under any system style. I use it every day on NixOS, launched from Hyprland with a keybind.

## What I built

- **Hybrid architecture:** a UI-agnostic `Player.Core` in F#, the application layer in C#, and the interface in QML connected through Qt Bridge for C#. The bridge is still young, so I started with a small spike (a Material 3 button plus libmpv playback) before committing to the design.
- **Playback:** libmpv for audio and video, YouTube Music search and playback, next-track prefetch, a startup option to begin at zero instead of resuming, and a fix so a failed track no longer plays the cached next one.
- **Library and Google account:** sign-in through browser cookie import, the full library, Liked Music and a like button.
- **Last.fm scrobbling:** listen tracking stored in SQLite and a scrobbler based on the MIT design of Sung, a Qt/C++ player I used as a reference.
- **System integration:** MPRIS through `Tmds.DBus.Protocol`, session restore (queue, position and volume), a tray icon and a `--mini` start option.
- **Material 3 theme:** light, dark and system modes, several palettes from a ported color solver, dynamic color from the cover art, and motion and type tokens.
- **Lyrics and video:** lyrics with fallback providers, and a music video view that works like the YouTube Music player page. It sits in the main area, minimizes into the bottom bar, and leaves the right side for lyrics and the queue.
- **Navigation and queue:** home, album, artist and playlist pages, typed search, and a queue with drag-to-reorder, "play next" and "add to queue".
- **Internationalization:** the whole interface in Spanish and English.
- **Nix packaging:** installed as the `kyuto` command from my flake, with the Wayland class set so Hyprland rules place it in a special workspace.

## How I work

- **Phases with a checkpoint:** each phase (scrobbling, library, theme, lyrics, video, pages and queue) ends in something I can run and test before the next one starts.
- **Spike before design:** I proved the riskiest part, Qt Bridge on my own machine, before writing anything around it.
- **References, not copies:** Sung, Pear Desktop and Meiro shaped the scrobbler design, the video layout and the motion, but the code is my own.
- **Core stays UI-free:** logic lives in F# and is tested without the interface, and the bridge layer stays thin.

## What I learned

- Qt 6.12 reads QML properties named `on<Uppercase>` (like `onSurface`) as signal handlers, so their value is black. This was the real reason dark mode looked wrong, and I renamed the theme roles to `ink*`.
- Qt Bridge maps C# properties to QML setters, so methods named `SetX` collide with them and have to be renamed.
- `QT_QPA_PLATFORMTHEME=kde` crashed the tray icon on my system, so the flake sets it to `generic`.
- A QML singleton can break in a Nix package when the generated `qmldir` is missing, which made me revert the Theme singleton for packaged builds.
- Switching Qt's renderer from OpenGL to Vulkan exposed a memory leak, so a renderer choice has to be checked for leaks and not only for speed.
- Mixing F# and C# works well when the F# core exposes plain types and the C# layer owns everything the bridge touches.
