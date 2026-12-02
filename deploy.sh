#!/usr/bin/env bash
# Naya version stamp karke GitHub par bhejta hai.
# Use: ./deploy.sh "kya badla"
set -e
cd "$(dirname "$0")"
BUILD=$(date +%Y%m%d%H%M%S)
sed -i -E "s/<meta name=\"build\" content=\"[^\"]*\">/<meta name=\"build\" content=\"$BUILD\">/" index.html
git add -A
git commit -q -m "${1:-Update site} (build $BUILD)"
git -c push.negotiate=true push
echo "Pushed build $BUILD — site ~1 minute mein update ho jayegi."
