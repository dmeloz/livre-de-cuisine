#!/bin/sh
# Tous les contrôles longs, découpés en morceaux indépendants lancés en même temps. Usage : sh tests/tout.sh <dossier des journaux>
O=${1:-/tmp}; cd "$(dirname "$0")/.." || exit 1
mkdir -p "$O"
P="fp fl fl-etape op ov-feuille ov-pose divers"
for c in $P; do node tests/app.js "$O" $c > "$O/app-$c.log" 2>&1 & done; wait
echo "== parcours"; for c in $P; do echo "$c : $(grep -v "^—" "$O/app-$c.log" | head -12)"; done
for c in fp fl fl-etape op ov ov-pose; do node tests/texte.js $c > "$O/texte-$c.log" 2>&1 & done; wait
echo "== textes"; for c in fp fl fl-etape op ov ov-pose; do echo "$c : $(tail -1 "$O/texte-$c.log")"; done
for g in 1 21 41 61 81; do node tests/cent.js 20 45 $g 5 > "$O/cent-$g.log" 2>&1 & done; wait
echo "== cent utilisateurs"; for g in 1 21 41 61 81; do grep -v "utilisateurs passés" "$O/cent-$g.log" | grep . | head -40; done
