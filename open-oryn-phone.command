#!/bin/zsh

PROJECT_DIR="/Users/polinapakhomova/Documents/Codex/2026-06-29/files-mentioned-by-the-user-build"
RUNTIME_BIN="/Users/polinapakhomova/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin"
RUNTIME_NODE="/Users/polinapakhomova/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin"
PORT="3000"

export PATH="$RUNTIME_NODE:$RUNTIME_BIN:$PATH"
cd "$PROJECT_DIR" || exit 1

IP="$(ifconfig en0 2>/dev/null | awk '/inet / {print $2; exit}')"
if [ -z "$IP" ]; then
  IP="$(ipconfig getifaddr en0 2>/dev/null)"
fi

clear
echo "Oryn phone preview"
echo "------------------"
echo ""

if [ -n "$IP" ]; then
  echo "Open this on your phone:"
  echo ""
  echo "  http://$IP:$PORT"
  echo ""
else
  echo "Could not detect Wi-Fi IP automatically."
  echo "Run: ifconfig en0 | grep 'inet '"
  echo "Then open: http://YOUR-IP:$PORT"
  echo ""
fi

echo "Keep this Terminal window open while testing."
echo "To stop the server later, press Control+C."
echo ""

(sleep 3 && open "http://127.0.0.1:$PORT" >/dev/null 2>&1) &
pnpm exec next dev --hostname 0.0.0.0 --port "$PORT"
