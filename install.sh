#!/usr/bin/env bash
# SnowFoxOS Browser — Installer
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# --- 1. Firefox ESR installieren ---
if ! command -v firefox-esr &>/dev/null; then
    echo "[*] Installing firefox-esr..."
    sudo apt-get update
    sudo apt-get install -y firefox-esr
fi

# --- 2. policies.json systemweit platzieren ---
# Wirksamer Pfad für Debian firefox-esr ist /etc/firefox/policies/
# /etc/firefox-esr/ wird zusätzlich befüllt, falls ältere Versionen ihn nutzen.
echo "[*] Installing policies.json..."
sudo mkdir -p /etc/firefox/policies/
sudo cp "$SCRIPT_DIR/policies.json" /etc/firefox/policies/policies.json
sudo chmod 644 /etc/firefox/policies/policies.json

sudo mkdir -p /etc/firefox-esr/policies/
sudo cp "$SCRIPT_DIR/policies.json" /etc/firefox-esr/policies/policies.json
sudo chmod 644 /etc/firefox-esr/policies/policies.json

# --- 3. Profilverzeichnis finden (XDG + Legacy) ---
PROFILE_DIR=""
for base in "$HOME/.config/mozilla/firefox" "$HOME/.mozilla/firefox"; do
    for d in "$base"/*.default*; do
        if [ -d "$d" ] && [ -f "$d/prefs.js" -o -f "$d/times.json" ]; then
            PROFILE_DIR="$d"
            break 2
        fi
    done
done

if [ -z "$PROFILE_DIR" ]; then
    echo "[!] No profile found. Launch firefox-esr once manually, then re-run."
    exit 1
fi

echo "[*] Profile: $PROFILE_DIR"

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

# Desktop-Datenbank aktualisieren (optional, aber sauber)
command -v update-desktop-database &>/dev/null && update-desktop-database "$HOME/.local/share/applications" || true

echo ""
echo "[✓] Done. Restart firefox-esr completely (killall firefox-esr)."
echo ""
echo "Verify policies:  open about:policies"
echo "Verify uBlock:    open about:addons"
echo "Verify search:    open about:preferences#search"
echo "Verify tabs:      sidebar should show vertical tabs on the left"
