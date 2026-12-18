#!/usr/bin/env bash
# SnowFoxOS Browser — Installer
# Installiert Firefox ESR, entkernt, uBlock Origin, Startpage, vertikale Tabs links
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# --- 1. Firefox ESR installieren (falls nicht vorhanden) ---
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

# --- 3. Standardprofil finden ---
PROFILE_DIR=""
for d in "$HOME"/.mozilla/firefox/*.default-esr; do
    if [ -d "$d" ]; then
        PROFILE_DIR="$d"
        break
    fi
done

if [ -z "$PROFILE_DIR" ]; then
    echo "[!] No default-esr profile found. Launch firefox-esr once, then re-run."
    echo "    Or create one with: firefox-esr --headless --screenshot /tmp/x.png about:blank"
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

# --- 6. Hinweis ---
echo ""
echo "[✓] Done. Restart firefox-esr."
echo ""
echo "Verify policies:  open about:policies in Firefox"
echo "Verify uBlock:    open about:addons"
echo "Verify search:    open about:preferences#search"
echo "Verify tabs:      sidebar should show vertical tabs on the left"
