---
title: NixOS
summary: A flake-based NixOS configuration with a Lua-configured Hyprland, CI and hardware tuning.
order: 4
icon: deployed-code
tone: tertiary
tags: [Linux, Nix, DevOps]
stack: [NixOS, Nix flakes, Hyprland, GitHub Actions]
featured: true
---

My personal NixOS configuration, kept as a multi-host flake that rebuilds two laptops from the same repository. The goals are modularity, cleanliness and full reproducibility: everything from the bootloader to the desktop is declared in code. The desktop is Hyprland (launched through UWSM) configured in Lua, with KDE Plasma 6 installed as a fallback session.

## What I built

- **Multi-host flake:** a `mkHost` function that builds each machine from shared modules, with host files kept minimal and limited to real differences. Shell aliases such as `rebuild`, `boot` and `upgrade` are host-aware through `specialArgs`.
- **Modular layout:** `system/`, `desktop/`, `services/`, `programs/` and `hosts/` loaded with a custom `importDir` helper, with a clear boundary between module options and plain package lists.
- **Hyprland in Lua:** migrated from hyprlang to the new Lua config system (`configType = "lua"`). Complex parts live in real `.lua` files loaded with `extraLuaFiles` instead of going through Nix's Lua generator. I generated API stubs from the pinned Hyprland commit and checked every change with `Hyprland --verify-config`.
- **Secure Boot and disk encryption:** Lanzaboote with `sbctl`, TPM2-backed LUKS auto-unlock through `systemd-cryptenroll`, and hibernation on a btrfs swapfile.
- **Hardware tuning:** a CachyOS kernel through `nix-cachyos-kernel`, `amd_pstate=guided` on the Ryzen 7 5825U, and TLP, i915 parameters and zram on the i5-7200U.
- **CI:** a GitHub Actions workflow that evaluates and builds the flake, with tuned caching. A persistent evaluation error turned out to be the Hyprland input not fetching git submodules, fixed with `git+https://github.com/hyprwm/Hyprland?submodules=1`.
- **KDE integration on a tiling desktop:** Plasma's `ksecretd`, `kwallet-pam` and the `kded6` NetworkManager module wired in so Wi-Fi credentials and the file chooser portal work outside a full Plasma session.

## How I work

- **Semantic placement:** host-specific settings go in host files and shared settings in common modules, so each line lives where it belongs.
- **Root cause first:** I look at logs, `dmesg` and D-Bus introspection before accepting a surface-level explanation.
- **Only what fits my setup:** I read other people's dotfiles for ideas but implement only what makes sense for my machines.
- **Deliberate keeps:** deprecated modules stay in a holding folder for possible reuse, and every exception is intentional and documented.

## What I learned

- UWSM never reads `~/.profile`, so session variables must be declared in Hyprland's own `env` to reach the compositor.
- Hyprland's Lua API silently ignores unknown keys, which makes wrong parameters fail without any error.
- In Plasma 6 the Secret Service backend is `ksecretd`, and NetworkManager credentials live in KWallet's native format, not in libsecret.
- Changing Secure Boot keys changes PCR7, which triggers BitLocker recovery on a dual-boot Windows, so firmware changes need a plan.
- Kernel hardening has real trade-offs: `module.sig_enforce` and `lockdown=integrity` broke boot or hibernation on one of my laptops, so I measured before enabling them.
- Reproducibility is mostly discipline: pinned inputs, a CI that fails loudly, and documenting the gaps that remain.
- And nix in general cause that the fist time I touch Nix/NixOS/Nixpkgs
