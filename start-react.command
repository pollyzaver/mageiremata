#!/bin/bash
cd "$(dirname "$0")"
if [ ! -d node_modules ]; then
  echo "Устанавливаю зависимости (только в первый раз)…"
  npm install || { echo "Не получилось установить зависимости — проверьте интернет."; read -n 1; exit 1; }
fi
(sleep 5; open "http://localhost:4322") &
npm run dev
