#!/usr/bin/env bash
# Deploy/run the app locally on port 4173.
# Kills any process already using 4173, then starts the Flask server.

set -e
cd "$(dirname "$0")"

# Free port 4173
if command -v lsof >/dev/null 2>&1; then
  lsof -ti:4173 | xargs kill -9 2>/dev/null || true
fi

# Use venv if present
if [ -d .venv ]; then
  source .venv/bin/activate
  pip install -r requirements.txt -q
elif [ -d venv ]; then
  source venv/bin/activate
  pip install -r requirements.txt -q
fi

echo "Starting Flask app on http://127.0.0.1:4173"
exec python app.py -s
