---
title: NixOS and Hyprland setup
summary: A flake-based NixOS configuration with a Lua-configured Hyprland, CI and hardware tuning.
order: 6
icon: deployed-code
tone: tertiary
tags: [Linux, Nix, DevOps]
stack: [NixOS, Nix flakes, Hyprland, GitHub Actions]
featured: true
---

My whole machine, declared in a flake.

## Highlights

- Migrated the Hyprland configuration from hyprlang to the new **Lua-based config**, validating each change with `Hyprland --verify-config`.
- A **GitHub Actions** workflow that builds the flake, with caching tuned for speed. Fixing it meant fetching the Hyprland input with submodules enabled.
- Hardware tuning for an Intel i5-7200U laptop: TLP, i915 parameters and zram.
- The **CachyOS kernel**, pulled in through the `nix-cachyos-kernel` flake.
