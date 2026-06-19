#!/bin/zsh
cd "$(dirname "$0")"

PORT=5173
PIDS=$(lsof -ti tcp:${PORT})
if [ -n "$PIDS" ]; then
  echo "Stopping Cat Cash Clicker server: $PIDS"
  kill $PIDS 2>/dev/null
else
  echo "No Cat Cash Clicker server is running on port ${PORT}."
fi
