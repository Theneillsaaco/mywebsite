---
title: KTableTop
summary: Open-source contributions to a KDE tabletop game engine, from Lua game logic and networking to QML UI and C++ bindings.
order: 3
icon: casino
tone: primary
tags: [Lua, C++, Qt, QML, Open Source]
stack: [Lua, Qt 6, QML, Kirigami, C++, CMake]
featured: true
---

KTableTop is an open-source tabletop and board game engine in the KDE ecosystem. The UI is Qt 6, QML and Kirigami, the backend and bindings are C++, and Lua carries the game logic and the server/client business logic. Chess is the first implemented game, and the engine is being designed so other games can plug in.

This is my first open-source contribution. I work on it through merge requests on KDE's GitLab (`invent.kde.org`), coordinating with the maintainer and other contributors over Matrix.

## What I worked on

- **Lua-to-QML bridge:** exposing observable values to QML so the interface updates when script state changes, and wiring Qt events back into Lua.
- **Async GUI interaction:** a `waitGui` flow built on async/await, where the Lua side suspends until the user answers a dialog. Cancellation is handled so GUI teardown always runs cleanly.
- **Multi-game plugin system:** replaced hardcoded `"chess"` references in the core scripts with a game contract (`BoardGameSpec` / `BoardGame`), a `BoardGameManager` registry and a manifest, so a room can choose from the available games.
- **Multiplayer:** a first username-based authentication flow across Lua, C++ and QML, and a design for handling player disconnections that reaches the right game thread's Lua VM.
- **Profile editing:** a Settings > Profile page for changing display name and password, sent to the server as commands.
- **Build and structure:** C++ work on the CMake/ECM build and on splitting `src/` into `network`, `lua`, `core` and `app` libraries.
- **Maintainer patches:** applying and reconciling upstream patches with `git am`.

## How I work

- **Small MRs:** each merge request has a narrow scope, and anything outside it is queued for a follow-up.
- **Review-driven:** designs change a lot after maintainer feedback, and I iterate fast on it.
- **Careful with C++:** changes to the native layer are proposed and scoped separately, since they need the maintainer's approval.
- **Debugging from logs:** I run the app, read the console output and iterate.

## What I learned

- Designing a Lua plugin architecture without globals, so multiple VM instances stay isolated.
- Coroutine cancellation semantics: code after an `await` never runs once the coroutine is closed.
- Crossing the Lua, C++ and QML boundary without leaks or stale state.
- Contributing to a KDE project: review culture, scope discipline and public discussion of design decisions.
