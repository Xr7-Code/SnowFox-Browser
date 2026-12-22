# SnowFox Browser

SnowFox Browser is a standalone Debian package that runs the system Firefox ESR with its own profile, branding, policies, and desktop entry. It does **not** modify the system Firefox profile or install system-wide Firefox policies.

The package targets Debian-based systems with the `firefox-esr` package available and is currently built for `amd64`.

## Features

- Separate profile: `~/.config/snowfox-browser/profile`
- Private Firefox application directory for SnowFox-specific policies
- SnowFox name, logo and desktop entry (`snowfox-browser`)
- Web app mode (`--app URL`) without tab bar and address bar
- Mozilla account and Sync (passwords, bookmarks, history)
- Configurable home page / new tab: built-in SnowFox page, local HTML file or website
- Dark UI with native vertical tabs and a sidebar limited to history, bookmarks, and open tabs
- Telemetry, studies, Pocket, and AI features disabled
- uBlock Origin force-installed from AMO
- Startpage as default search; Google, Bing, Amazon, eBay, and Perplexity removed
- Reduced background activity (no idle content-process preallocation, telemetry/studies disabled) and capped caches
- No changes to the system Firefox profile

## Requirements

- Debian-based Linux with the `firefox-esr` package available
- `firefox-esr` installed (declared as a package dependency)
- Network access on first start so uBlock Origin can be installed

Tested with Firefox ESR `153.9.0esr`.

## Install

Download the `.deb` from the [latest release](https://github.com/Xr7-Code/SnowFox-Browser/releases/latest), then install it:

```bash
wget https://github.com/Xr7-Code/SnowFox-Browser/releases/latest/download/snowfox-browser_1.0.2_amd64.deb
sudo apt install ./snowfox-browser_1.0.2_amd64.deb
```

Launch it from the application menu, rofi, or the terminal:

```bash
snowfox-browser
```

Check the installed package:

```bash
dpkg-query -W -f='${Package} ${Version} ${Status}\n' snowfox-browser
dpkg -V snowfox-browser
```

The release also includes a `SHA256SUMS` file. The SHA-256 of the 1.0.0 package is:

```text
fc8999209995c6b87b0d8490eec8e36adf5f2773bf954a7f315632c0027e376b
```

## Web app mode

```bash
snowfox-browser --app https://web.whatsapp.com
snowfox-browser --web-app=https://mail.example.org --app-name work-mail
```

The window has no tab bar, address bar or sidebar. Each app has its own process, window class (`snowfox-app-<name>`) and profile in `~/.config/snowfox-browser/apps/<name>/`, so logins, cookies and the Mozilla account are **separate** from the browser and from other apps. The name defaults to the host name (including the port). Links that would open a tab open a new app window; login popups keep their address display.

To add an app to the application menu, create `~/.local/share/applications/snowfox-app-mail.desktop`:

```ini
[Desktop Entry]
Type=Application
Name=Work Mail
Exec=snowfox-browser --app https://mail.example.org --app-name work-mail
Icon=snowfox-browser
StartupWMClass=snowfox-app-work-mail
```

## Mozilla account

Sign in under Settings -> Sync. Passwords, bookmarks, history and add-ons are synced by default; open tabs and preferences are not. You can change the selection in the settings.

## Home page and new tab

Settings -> Home -> "SnowFox: home page and new tab". Leave the field empty for the built-in page, or enter a website (`https://example.org`) or an HTML file (`~/start.html`). Press Enter to save.

## Name and branding

On start the launcher writes a rebranded copy of Firefox's `omni.ja` (and installed language packs) into the private runtime directory. It is rebuilt after `firefox-esr` updates; the system files are not changed. Websites still see a Firefox user agent.

## Build

No compilation is required. The Debian package is built from the `deb/` tree with `dpkg-deb` (part of the base `dpkg` package):

```bash
mkdir -p dist
dpkg-deb --build --root-owner-group deb/snowfox-browser \
  dist/snowfox-browser_1.0.2_amd64.deb
```

## Files and configuration

| Path | Purpose |
|---|---|
| `/usr/bin/snowfox-browser` | Launcher wrapper |
| `/usr/share/snowfox-browser/` | Packaged `user.js`, policies, and CSS |
| `~/.config/snowfox-browser/profile/` | User profile |
| `~/.local/share/snowfox-browser/runtime/` | Private Firefox runtime and policies |
| `~/.config/snowfox-browser/profile/user.js` | Active user preferences |
| `~/.config/snowfox-browser/profile/chrome/` | `userChrome.css` and `userContent.css` |

`user.js` and the CSS files are managed by the package: they are rewritten when a package update changes them. A file you edited by hand is backed up first (`*.bak-<date>`). Put your own changes into these files, which are appended and never touched:

- `~/.config/snowfox-browser/profile/user-overrides.js`
- `~/.config/snowfox-browser/profile/chrome/userChrome-overrides.css`
- `~/.config/snowfox-browser/profile/chrome/userContent-overrides.css`

## Measurements

These are real process-tree measurements of version 1.0.1 from 2026-12-18, not benchmark estimates. Test system: AMD Ryzen 5 5600G, 12 threads, 13 GiB usable RAM, Firefox ESR `153.9.0esr`, Xvfb at 1280x800x24 with software rendering (no GPU acceleration). Treat them as a relative comparison; a normal desktop with GPU acceleration can produce different absolute values.

| Scenario | Processes | RSS | PSS | Time to window |
|---|---:|---:|---:|---:|
| Idle, 1 tab, existing profile | 7 | 1243 MB | 690 MB | 0.90 s |
| 5 local tabs, 5 origins | 11 | 1964 MB | 777 MB | 0.94 s |
| First start, fresh profile | 7 | 1350 MB | 792 MB | 0.93 s |

Notes:

- RSS is the sum of per-process resident memory and double-counts shared pages; **PSS is the more useful total**.
- First start includes uBlock Origin installation and initialization; timings depend on network speed.
- uBlock Origin's extension process uses roughly 170–220 MB PSS in these tests and is the largest non-browser component.
- Disabling idle content-process preallocation removed 3 processes and about 0.4 GB of RSS. PSS changed much less (about 30 MB) because shared pages are split across processes. Startup and local page load changed by less than 2% in these runs.

## Uninstall

```bash
sudo apt remove snowfox-browser
```

The package intentionally does not delete user data. To remove the SnowFox profile and runtime as well:

```bash
rm -rf ~/.config/snowfox-browser ~/.local/share/snowfox-browser
```

## Legacy installer

`install.sh` is a manual/legacy installer. Unlike the `.deb`, it writes policies into system Firefox directories and copies files into the default Firefox profile. Use the Debian package if you want an isolated SnowFox installation.

Firefox is a trademark of the Mozilla Foundation. This project is not affiliated with or endorsed by Mozilla.
