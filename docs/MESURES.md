# Mesures de l'iPhone Duo

Rapport brut de la page de mesure. La lecture et les règles qui en découlent sont dans `skills/iphone-duo-web-structure-by-d/SKILL.md`.

## 27 décembre 2026, page v0.1, app ouverte depuis l'icône (Safari 27.3.1)

| Position | Fenêtre | Zones réservées haut / droite / bas / gauche | Orientation |
|---|---|---|---|
| Fermé, portrait | 461 × 678 | 0 / 84 / 34 / 0 | portrait-primary 0 |
| Fermé, paysage, colonne à gauche | 678 × 461 | 0 / 0 / 34 / 84 | landscape-primary 90 |
| Fermé, paysage, colonne à droite | 678 × 461 | 0 / 84 / 34 / 0 | landscape-secondary 270 |
| Ouvert, paysage | 951 × 587 | 0 / 84 / 34 / 0 | landscape-primary 90 |
| Ouvert, portrait | 669 × 869 | 0 / 0 / 34 / 0 | portrait-primary 0 |

- Dans toutes les positions : écran annoncé 461 × 678, densité 3, visualViewport égal à la fenêtre, échelle 1.
- Réglage Duo en portrait fermé : mode « shrink », largeur forcée 461, colonne 84.
- Pli : posture absente, segments absents, variables d'environnement à 0.
- Tailles vues en passant : 377 × 678 (Safari, avant installation), 951 × 669 (juste après l'ouverture).
- Écran allumé : accepté. Stockage durable : accordé, 39 322 Mo annoncés. Vibration : absente. Sonneries A et B : lancées.
- Pli en paysage ouvert : la bande de départ (24 points, au milieu, sans décalage) couvre le pli, d'après D.
- Non fait ce jour-là : bande du pli en portrait ouvert, calibrage de la taille réelle, constats à la main.

## 27 décembre 2026, page v0.2, app ouverte depuis l'icône

| Position | Fenêtre | Écran (extérieur) | Zones réservées | Angle |
|---|---|---|---|---|
| Fermé, portrait | 461 × 678 | 461 × 678 | 0 / 84 / 34 / 0 | 0 |
| Fermé, paysage, colonne à droite | 678 × 461 | 678 × 461 | 0 / 84 / 34 / 0 | 270 |
| Ouvert, paysage | 951 × 669 | 951 × 669 | 0 / 84 / 34 / 0 | 270 |
| Ouvert, portrait | 669 × 869 | 669 × 951 | 0 / 0 / 34 / 0 | 0 |

- Ouvert, paysage : le journal montre la fenêtre à 951 × 669, puis 951 × 587, puis de nouveau 951 × 669, toujours avec 84 réservés à droite.
- Ouvert, portrait : vh et lvh à 951, svh et dvh à 869.
- Fermé, portrait, vu une fois en passant : 461 × 596, zones 0 / 0 / 34 / 0.
- Constats de D. : en paysage ouvert, l'heure et la batterie ont été vues en haut et sur le côté ; le cadre laisse une bande vide ; boutons de la colonne alignés sous la caméra et réactifs ; pincer ne zoome pas ; pas de loupe ni de menu à l'appui long ; saisie normale ; la page rebondit encore ; sonneries A et B entendues avec le son, pas en mode silencieux ; usage à moitié ouvert, posé debout, prévu.
- Sonnerie A : contexte audio à l'état « suspended » au moment du lancement.
- Non fait : bande du pli en portrait, calibrage, tenue de l'écran allumé sur 2 minutes.

## 27 décembre 2026, page v0.3, app ouverte depuis l'icône

- Ouvert, paysage : 951 × 669, écran 951 × 669, zones 0 / 84 / 34 / 0, angles 90 et 270.
- Ouvert, portrait : 669 × 869, écran 669 × 951, zones 0 / 0 / 34 / 0.
- Journal, angle 90 constant : 951 × 669 à 00:08:55, 587 à 00:09:04, 669 à 00:09:55, 587 à 00:10:04, 669 à 00:10:32, 587 à 00:11:16, 669 à 00:11:28, 587 à 00:11:51, 669 à 00:12:11, 587 à 00:13:54, 669 à 00:14:48. Zones 0 / 84 / 34 / 0 dans les deux cas.
- Fermé, portrait, dernier relevé : 461 × 596, écran 461 × 678, zones 0 / 0 / 34 / 0, visualViewport décalé de 73 vers le bas, svh 596, dvh 669.
- Pli, paysage ouvert : largeur 24, décalage 2, modifié à la main et validé. D. indique qu'il est bon dans les deux sens. Portrait ouvert : mire non ouverte.
- Sonneries A, B et C lancées ; C avec la session audio « playback ».
- Constats de D. : la page ne rebondit plus ; sonneries A, B et C entendues en mode silencieux ; l'écran est resté allumé 2 minutes ; tous les constats précédents confirmés.

## 27 décembre 2026, page v0.4, app ouverte depuis l'icône

- Ouvert, paysage : 951 × 669, zones 0 / 84 / 34 / 0, angle 270, heure dans la colonne de droite.
- Ouvert, portrait : pas de nouveau relevé depuis la page v0.3 (29 relevés, inchangé).
- Journal : 951 × 587 aussi à l'angle 270 (00:15:38 à 00:16:16, 00:24:43, 00:25:44 à 00:25:53). Vu en passant : 867 × 669 sans zone réservée, 461 × 596.
- Pli, paysage ouvert : largeur 16, décalage 2, modifié à la main et validé. Portrait ouvert : mire non ouverte.
- Constats de D. : le pli ne se voit pas sur l'image ; les boutons de la colonne de droite répondent téléphone ouvert ; ils touchent l'heure, la batterie ou l'île dynamique.

## Essais de faisabilité v1, 28 décembre 2026 (Safari, non installée)

```
1 Capteur : granted
  À plat, ouvert : avant-arrière 3°, gauche-droite -2° · fenêtre 951×537 (écran 951×669)
  Posé comme un ordinateur : avant-arrière 0°, gauche-droite -64° · fenêtre 669×819 (écran 669×951)
  En tente : avant-arrière 180°, gauche-droite -65° · fenêtre 594×363 (écran 678×461)
  En main, ouvert : avant-arrière -6°, gauche-droite -56° · fenêtre 669×819 (écran 669×951)
  En main, fermé : avant-arrière 50°, gauche-droite 6° · fenêtre 461×709 (écran 461×678)
2 Page qui suit le doigt : 60, 63, 61, 63, 62, 60, 61, 63 images par seconde · gestes annulés 2 · fluide : oui
3 Bord : 304→189 | 47→326 | 50→414 | 46→421 sur 461 · resté en place : oui
4 Coin 5 touches, répond : oui · Bande 2 / 3 / 1, répond : oui
5 Clavier : 951×537 visible 951×191 · 461×569 visible 461×329 décalé de 140 (champ non actif)
6 Posture annoncée : absent · écran allumé : disponible · vibration : absente
```

## Essais de faisabilité v3, 28 décembre 2026 (app installée)

```
1 Capteur : granted
  À plat, ouvert, paysage : 2°, -2° · 951×669
  Posé comme un ordinateur, portrait : 0°, -71° · 669×869 (écran 669×951)
  En tente, paysage : -4°, 53° · 678×461
  En main, ouvert, portrait : -3°, -53° · 669×869
  En main, fermé, portrait : 46°, 2° · 461×678
  À plat, bascule au toucher : non
2 Page qui suit le doigt : 64, 63, 63, 60 · gestes annulés 2 · fluide : oui
3 Bord : 41→403 | 315→352 | 325→364 | 51→372 | 308→85 sur 461 · resté en place : oui
4 Coin 1 touche, répond : oui · Bande 3 / 2 / 2, répond : oui
5 Clavier : 461×469 visible 461×306 décalé de 209 · 951×669 visible 951×323 · 669×869 visible 669×435
6 Posture annoncée : absent · écran allumé : disponible · vibration : absente
```
