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
echo "[*] Installing policies.json..."
sudo mkdir -p /etc/firefox-esr/policies/
sudo cp "$SCRIPT_DIR/policies.json" /etc/firefox-esr/policies/policies.json
sudo chmod 644 /etc/firefox-esr/policies/policies.json

# --- 3. Profilverzeichnis finden (erzwingt Erstellung, falls nicht vorhanden) ---
PROFILE_DIR=""
for d in "$HOME"/.mozilla/firefox/*.default-esr; do
    if [ -d "$d" ]; then
        PROFILE_DIR="$d"
        break
    fi
done

if [ -z "$PROFILE_DIR" ]; then
    echo "[*] No profile found. Creating one via headless launch..."
    firefox-esr --headless --screenshot /tmp/snowfox-profile-init.png about:blank 2>/dev/null || true
    sleep 1
    for d in "$HOME"/.mozilla/firefox/*.default-esr; do
        if [ -d "$d" ]; then
            PROFILE_DIR="$d"
            break
        fi
    done
fi

if [ -z "$PROFILE_DIR" ]; then
    echo "[!] Still no profile found. Please launch firefox-esr manually once, then re-run."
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

# --- 6. .desktop-Eintrag für SnowFox Browser erstellen ---
echo "[*] Creating desktop entry..."
mkdir -p "$HOME/.local/share/applications"

cat > "$HOME/.local/share/applications/snowfox-browser.desktop" << 'EOF'
[Desktop Entry]
Name=SnowFox Browser
Comment=Privacy-focused Firefox ESR for SnowFoxOS
Exec=firefox-esr %u
Terminal=false
Type=Application
Icon=firefox-esr
Categories=Network;WebBrowser;
MimeType=text/html;text/xml;application/xhtml+xml;application/xml;application/vnd.mozilla.xul+xml;application/rss+xml;application/rdf+xml;image/gif;image/jpeg;image/png;x-scheme-handler/http;x-scheme-handler/https;
StartupNotify=true
Actions=Private;

[Desktop Action Private]
Exec=firefox-esr --private-window %u
Name=Open in private mode
EOF

# Optional: Icon aus dem SnowFoxOS-Assets-Ordner verwenden, falls vorhanden
if [ -f "$SCRIPT_DIR/assets/snowfoxos-fox-symmetric-head.png" ]; then
    cp "$SCRIPT_DIR/assets/snowfoxos-fox-symmetric-head.png" "$HOME/.local/share/icons/snowfox-browser.png"
    sed -i "s|Icon=firefox-esr|Icon=$HOME/.local/share/icons/snowfox-browser.png|" \
        "$HOME/.local/share/applications/snowfox-browser.desktop"
fi

echo ""
echo "[✓] Done. Restart firefox-esr."
echo ""
echo "Verify policies:  open about:policies in Firefox"
echo "Verify uBlock:    open about:addons"
echo "Verify search:    open about:preferences#search"
echo "Verify tabs:      sidebar should show vertical tabs on the left"
echo "Desktop entry:    SnowFox Browser should appear in your application menu"
