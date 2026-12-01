#!/bin/bash
# Загружает папку mageiremata-react в репозиторий github.com/pollyzaver/mageiremata
cd "$(dirname "$0")"
REPO="https://github.com/pollyzaver/mageiremata.git"
[ -d .git ] || git init -q
git config user.name >/dev/null || git config user.name "Polina"
git config user.email >/dev/null || git config user.email "pollyzaver@users.noreply.github.com"
git add -A
git commit -q -m "Сайт Mageiremata на React (Next.js)" && echo "Изменения сохранены в коммит." || echo "Новых изменений нет."
git branch -M main
git remote remove origin 2>/dev/null
git remote add origin "$REPO"
echo "Отправляю на GitHub…"
if git push -u origin main; then echo; echo "Готово: https://github.com/pollyzaver/mageiremata"; else echo; echo "Не получилось отправить — см. сообщение выше."; fi
read -n 1 -s -r -p "Нажмите любую клавишу, чтобы закрыть окно"
