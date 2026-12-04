#!/bin/zsh
set -e
DEMO_LAUNCHER_DIR="${0:A:h}"
if [[ -x /usr/bin/python3 ]]; then
  exec /usr/bin/python3 "$DEMO_LAUNCHER_DIR/sidewalk-local.py" "$@"
fi
open -a "Google Chrome" "$DEMO_LAUNCHER_DIR/sidewalk-demo/Sidewalk-demo.html"
