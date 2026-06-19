#!/bin/zsh
cd "$(dirname "$0")"

PORT=5173
URL="http://127.0.0.1:${PORT}/?v=$(date +%s)"

echo "Restarting Cat Cash Clicker server on port ${PORT}..."

PIDS=$(lsof -ti tcp:${PORT})
if [ -n "$PIDS" ]; then
  echo "Stopping old server: $PIDS"
  kill $PIDS 2>/dev/null
  sleep 1
fi

python3 -m http.server ${PORT} --bind 127.0.0.1 > server.log 2>&1 &
echo $! > server.pid

echo "Server started."
echo "Opening ${URL}"
open "$URL"
