#!/usr/bin/env python3
"""Reconstruit ce qui dérive du skill iphone-duo-web-structure-by-d.
Usage, depuis la racine du dépôt : python3 skills/build.py [version du plugin]
- assets/mesure.html : copie générique de la page de mesure (index.html pour l'instant)
- assets/essais.html : copie générique de la page d'essais de faisabilité (proto/essais.html)
- skills/<nom>.md : copie autonome pour les autres modèles
- skills/<nom>.skill et skills/<nom>.plugin : paquets à enregistrer sur le compte
La source de vérité est skills/<nom>/SKILL.md."""
import json, pathlib, re, sys, zipfile
N = 'iphone-duo-web-structure-by-d'
ROOT = pathlib.Path(__file__).resolve().parent.parent
SK = ROOT / 'skills' / N
VERSION = sys.argv[1] if len(sys.argv) > 1 else '0.1.0'

# 1. Page de mesure générique
s = (ROOT / 'index.html').read_text()
for a, b in [
    ("<title>Livre de cuisine · Mesures</title>", "<title>Mesures du Duo</title>"),
    ('<meta name="apple-mobile-web-app-title" content="Recettes">', '<meta name="apple-mobile-web-app-title" content="Mesures Duo">'),
    ("pour l'app Livre de cuisine.\">", "pour les apps web.\">"),
    ('<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icons/icon-180.png">\n<link rel="icon" href="icons/icon-192.png">\n', ''),
    ('Livre de cuisine · page de mesure <span id="ver">', 'Page de mesure <span id="ver">'),
    ('href="proto/essais.html"', 'href="essais.html"'),
    (' <a id="lk-proto" href="proto/" style="display:inline-flex;align-items:center;min-height:48px;padding:0 16px;border-radius:12px;border:1px solid currentColor;color:inherit;text-decoration:none">Ouvrir la maquette</a>', ''),
    ("'ldc-normal'", "'duo-normal'"),
    ("KEY='ldc-mesure-v1'", "KEY='duo-mesure-v1'"),
    ("'LIVRE DE CUISINE · MESURES v'", "'IPHONE DUO · MESURES v'"),
    ("if('serviceWorker' in navigator&&location.protocol==='https:'){try{navigator.serviceWorker.register('sw.js').then(null,function(){})}catch(e){}}\n", ""),
]:
    assert a in s, a[:50]
    s = s.replace(a, b)
assert 'ldc' not in s and 'Livre de cuisine' not in s
(SK / 'assets').mkdir(exist_ok=True)
(SK / 'assets' / 'mesure.html').write_text(s)

# 1 bis. Page d'essais de faisabilité générique
e = (ROOT / 'proto' / 'essais.html').read_text()
for a, b in [
    ("<title>Livre de cuisine · Essais de faisabilité</title>", "<title>Essais de faisabilité du Duo</title>"),
    ("K='ldc-essais-v1'", "K='duo-essais-v1'"),
    ('<p><a href="../" style="color:inherit">‹ Retour à la page de mesure</a></p>', '<p><a href="mesure.html" style="color:inherit">‹ Retour à la page de mesure</a></p>'),
]:
    assert a in e, a[:50]
    e = e.replace(a, b)
assert 'ldc' not in e and 'Livre de cuisine' not in e
(SK / 'assets' / 'essais.html').write_text(e)

# 2. Copie autonome
src = (SK / 'SKILL.md').read_text()
fm = re.match(r'^---\n(.*?)\n---\n\n', src, flags=re.S)
desc = re.search(r'^description: (.*)$', fm.group(1), flags=re.M).group(1)
head = """<!-- Copie autonome du skill iphone-duo-web-structure-by-d, pour tout modèle ou toute conversation.
     À donner au début d'un travail sur une page, une app web ou une PWA pour l'iPhone Duo.
     Les fichiers cités (assets/mesure.html, assets/essais.html, scripts/sim_duo.js) sont dans le dossier du skill :
     https://github.com/dmeloz/livre-de-cuisine/tree/main/skills/iphone-duo-web-structure-by-d
     Source : SKILL.md du même dossier. Ne modifie pas cette copie à la main, régénère-la avec skills/build.py. -->

"""
(ROOT / 'skills' / (N + '.md')).write_text(head + src[fm.end():])

# 3. Paquets
files = sorted(p for p in SK.rglob('*') if p.is_file() and '__pycache__' not in p.parts and p.name != '.DS_Store')
with zipfile.ZipFile(ROOT / 'skills' / (N + '.skill'), 'w', zipfile.ZIP_DEFLATED) as z:
    for p in files:
        z.write(p, N + '/' + p.relative_to(SK).as_posix())
short = "Référence de la structure des apps web et PWA sur l'iPhone Duo : positions, fenêtre, colonne de l'heure, pli, double page, barres, avec les mesures du vrai téléphone, une page de mesure et une simulation. À utiliser pour toute page ou app web destinée au Duo. By D."
with zipfile.ZipFile(ROOT / 'skills' / (N + '.plugin'), 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('.claude-plugin/plugin.json', json.dumps({"name": N, "version": VERSION, "description": short}, ensure_ascii=False))
    for p in files:
        z.write(p, 'skills/' + N + '/' + p.relative_to(SK).as_posix())
print('ok', N, VERSION, len(files), 'fichiers ; description', len(desc), 'caractères')
