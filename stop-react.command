#!/bin/bash
PID=$(lsof -ti tcp:4322)
if [ -n "$PID" ]; then kill $PID && echo "Сайт на React остановлен."; else echo "Сайт на React не запущен."; fi
sleep 1
