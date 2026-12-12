#!/bin/bash
set -eu

echo "=> Starting IPFS Pastebin"
exec node /app/code/app.js
