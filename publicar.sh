#!/bin/sh
# Gera o site e publica em https://pamisabreu.github.io/site-isabel-abreu/
set -e
cd "$(dirname "$0")"
rm -rf out
PAGES_BASE_PATH=/site-isabel-abreu npx next build
cd out && touch .nojekyll && git init -q -b gh-pages && git add -A
git -c user.name="Isabel Abreu" -c user.email="pamisabreu@users.noreply.github.com" commit -q -m "publica site"
git push -f -q https://github.com/pamisabreu/site-isabel-abreu.git gh-pages
rm -rf .git
echo "Publicado: https://pamisabreu.github.io/site-isabel-abreu/"
