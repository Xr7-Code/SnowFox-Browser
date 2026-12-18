#!/usr/bin/env bash
# SnowFoxOS Browser — Installer
# Installiert/konfiguriert Firefox ESR als SnowFox-Browser
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# --- 1. Firefox ESR installieren (falls nicht vorhanden) ---
if ! command -v firefox-esr &>/dev/null; then
    echo "[*] Installing firefox-esr..."
    sudo apt-get update
    sudo apt-get install -y firefox-esr
fi

# --- 2. policies.json systemweit platzieren ---
# Wirksamer Pfad für Debian firefox-esr ist /etc/firefox/policies/
# /etc/firefox-esr/ wird zusätzlich befüllt, falls ältere Versionen ihn nutzen.
# Zusätzlich distribution/policies.json im Installationsverzeichnis.
echo "[*] Installing policies.json..."

sudo mkdir -p /etc/firefox/policies/
sudo cp "$SCRIPT_DIR/policies.json" /etc/firefox/policies/policies.json
sudo chmod 644 /etc/firefox/policies/policies.json

sudo mkdir -p /etc/firefox-esr/policies/
sudo cp "$SCRIPT_DIR/policies.json" /etc/firefox-esr/policies/policies.json
sudo chmod 644 /etc/firefox-esr/policies/policies.json

# Falls Firefox über /usr/lib/firefox-esr läuft, distribution/policies.json setzen
if [ -d /usr/lib/firefox-esr ]; then
    sudo mkdir -p /usr/lib/firefox-esr/distribution/
    sudo cp "$SCRIPT_DIR/policies.json" /usr/lib/firefox-esr/distribution/policies.json
    sudo chmod 644 /usr/lib/firefox-esr/distribution/policies.json
fi

# --- 3. Aktives Profil aus profiles.ini ermitteln (XDG + Legacy) ---
echo "[*] Locating active Firefox profile..."
PROFILE_DIR=""

for base in "$HOME/.config/mozilla/firefox" "$HOME/.mozilla/firefox"; do
    if [ -f "$base/profiles.ini" ]; then
        # profiles.ini auslesen:
        # Sektion [Install...] enthält Default=<relativer Pfad>
        # Sektion [ProfileN] enthält Path=<relativer Pfad> und Default=1
        # Wir prüfen zuerst [Install...] -> Default, dann [ProfileN] -> Default=1
        active_rel=""

        # 1) Bevorzugt: Default= unter [Install...]
        active_rel=$(awk -F= '
            /^\[Install/ { in_install=1; next }
            /^\[/ { in_install=0 }
            in_install && /^Default=/ { print $2; exit }
        ' "$base/profiles.ini" || true)

        # 2) Fallback: [ProfileN] mit Default=1
        if [ -z "$active_rel" ]; then
            active_rel=$(awk -F= '
                /^\[Profile/ { in_profile=1; path=""; def=0; next }
                /^\[/ { if (in_profile && def==1 && path!="") { print path; exit } in_profile=0; next }
                in_profile && /^Path=/ { path=$2 }
                in_profile && /^Default=1/ { def=1 }
                END { if (in_profile && def==1 && path!="") print path }
            ' "$base/profiles.ini" || true)
        fi

        if [ -n "$active_rel" ] && [ -d "$base/$active_rel" ]; then
            PROFILE_DIR="$base/$active_rel"
            break
        fi
    fi
done

# Fallback: falls profiles.ini nicht lesbar/leer, neuestes *.default* nehmen
if [ -z "$PROFILE_DIR" ]; then
    echo "[!] Could not determine active profile from profiles.ini, falling back to newest *.default*..."
    for base in "$HOME/.config/mozilla/firefox" "$HOME/.mozilla/firefox"; do
        if [ -d "$base" ]; then
            candidate=$(ls -td "$base"/*.default* 2>/dev/null | head -1 || true)
            if [ -n "$candidate" ] && [ -d "$candidate" ]; then
                PROFILE_DIR="$candidate"
                break
            fi
        fi
    done
fi

if [ -z "$PROFILE_DIR" ]; then
    echo "[!] No Firefox profile found."
    echo "    Start firefox-esr once manually, close it, then re-run this script."
    exit 1
fi

echo "[*] Active profile: $PROFILE_DIR"

# --- 4. user.js platzieren ---
echo "[*] Installing user.js..."
cp "$SCRIPT_DIR/user.js" "$PROFILE_DIR/user.js"

# --- 5. chrome/userChrome.css platzieren ---
echo "[*] Installing userChrome.css..."
mkdir -p "$PROFILE_DIR/chrome"
cp "$SCRIPT_DIR/chrome/userChrome.css" "$PROFILE_DIR/chrome/userChrome.css"

# --- 6. .desktop-Eintrag für SnowFox Browser ---
echo "[*] Creating desktop entry..."
mkdir -p "$HOME/.local/share/applications"
mkdir -p "$HOME/.local/share/icons"

ICON_PATH="firefox-esr"
if [ -f "$SCRIPT_DIR/assets/snowfoxos-fox-symmetric-head.png" ]; then
    cp "$SCRIPT_DIR/assets/snowfoxos-fox-symmetric-head.png" "$HOME/.local/share/icons/snowfox-browser.png"
    ICON_PATH="$HOME/.local/share/icons/snowfox-browser.png"
fi

cat > "$HOME/.local/share/applications/snowfox-browser.desktop" << EOF
[Desktop Entry]
Name=SnowFox Browser
Comment=Privacy-focused Firefox ESR for SnowFoxOS
Exec=firefox-esr %u
Terminal=false
Type=Application
Icon=$ICON_PATH
Categories=Network;WebBrowser;
MimeType=text/html;text/xml;application/xhtml+xml;application/xml;application/vnd.mozilla.xul+xml;application/rss+xml;application/rdf+xml;image/gif;image/jpeg;image/png;x-scheme-handler/http;x-scheme-handler/https;
StartupNotify=true
Actions=Private;

[Desktop Action Private]
Exec=firefox-esr --private-window %u
Name=Open in private mode
EOF

# Desktop-Datenbank aktualisieren
if command -v update-desktop-database &>/dev/null; then
    update-desktop-database "$HOME/.local/share/applications" || true
fi

echo ""
echo "[✓] Done."
echo ""
echo "Now completely restart Firefox:"
echo "    pkill firefox-esr; sleep 2; firefox-esr &"
echo ""
echo "Verify:"
echo "    about:policies              -> policies active"
echo "    about:addons                -> uBlock Origin installed"
echo "    about:preferences#search    -> Startpage is default"
echo "    Sidebar (left)              -> vertical tabs, violet accent"
echo ""
echo "Desktop entry: SnowFox Browser should appear in the application menu."
