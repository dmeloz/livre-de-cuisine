---
name: iphone-duo-web-structure-by-d
description: Référence complète de la structure des apps web et PWA sur l'iPhone Duo (pliable). Nomme et définit chaque structure propre au Duo (positions, fenêtre, colonne de l'heure, zone libre, pli, double page, barres, message), avec les mesures relevées sur le vrai téléphone, ce qui marche ou non en web (écran allumé, stockage, vibration, détection du pli), le code minimal, une page de mesure et une simulation. À utiliser dès qu'on conçoit, corrige, teste ou publie une page, une app web ou une PWA pour l'iPhone Duo, ou qu'il est question d'écran plié ou déplié, de pli, de double page, de zones sûres ou de mise en page sur le Duo, même si ce skill n'est pas cité. À compléter chaque fois qu'une nouvelle structure est définie et validée. Complète iphone-duo-sidebar-by-d (barre latérale). By D.
---

# iPhone Duo web : structure des apps (By D.)

Référence commune à toutes les apps web et PWA sur l'iPhone Duo. Elle nomme chaque structure propre au Duo, la définit, donne ses tailles et son code minimal.

Mesures relevées sur le vrai téléphone le 27 décembre 2026, app posée sur l'écran d'accueil, Safari 27.3.1, avec la page de mesure v0.1 puis v0.2 (`assets/mesure.html`). Elles décrivent ce que reçoit une page web, pas l'écran physique.

## Comment lire et tenir ce fichier

- Chaque donnée porte un statut : **mesuré** (lu sur le téléphone), **à confirmer** (lu une fois, douteux ou pas encore testé), **à définir** (structure nommée mais pas encore conçue). Ne présente jamais une donnée « à confirmer » comme sûre.
- Ce fichier grandit avec les apps. Quand une structure est définie et validée sur le téléphone, ajoute-la : son nom dans le tableau de la section 1, sa définition, ses tailles, son code minimal, son statut, et une ligne dans le journal en fin de fichier.
- Utilise les noms de la section 1 tels quels dans le code, les maquettes et les conversations. Un seul nom par structure.

## 1. Les structures

| Structure | Définition courte | Statut | Section |
|---|---|---|---|
| Position | Une des cinq façons de tenir le téléphone, chacune avec sa mise en page | mesuré | 2 |
| Fenêtre | Ce que la page reçoit vraiment (`innerWidth` × `innerHeight`) | mesuré | 2 |
| Écran | La taille de l'écran dans le sens courant (`outerWidth` × `outerHeight`) | mesuré | 2 |
| Zone réservée | Bord de la fenêtre pris par le téléphone (`env(safe-area-inset-*)`) | mesuré | 2 |
| Colonne de l'heure | Bande de 84 points, téléphone fermé, avec l'heure, la batterie et la caméra | mesuré | 4 |
| Zone libre | La fenêtre moins les zones réservées : là où va le contenu | mesuré | 2 |
| Bande hors fenêtre | 82 points de l'écran ouvert que la page ne reçoit pas, quand l'heure est en haut | mesuré ; place (haut) à confirmer | 4 |
| Pli | Ligne où l'écran ouvert se plie. Non détectable en web | partiel | 5 |
| Marge du pli | Bande laissée vide de part et d'autre du pli | 24 points constatés en paysage ; valeur de travail 72 points | 5 |
| Double page | Ouvert en paysage : deux pages séparées par la marge du pli | défini | 5 |
| Haut et bas | Ouvert en portrait : deux zones séparées par un pli horizontal | à définir | 5 |
| Page seule | Fermé en portrait : une page à la fois dans la zone libre | à définir | 7 |
| Vue de loin | Fermé en paysage : une information en très grand | à définir | 7 |
| Barre latérale | Fermé : boutons d'action dans la colonne de l'heure | défini (skill sidebar) | 6 |
| Barre du bas en deux groupes | Ouvert : un groupe de boutons par page, rien dans le pli | défini | 6 |
| Message | Texte bref qui confirme une action | défini | 6 |
| Affichage normal | Réglage qui coupe la barre latérale et l'élargissement de la page | défini | 6 |
| Continuité | Ouvrir, fermer ou tourner ne perd rien | règle posée, détail à définir | 7 |
| Gestes de page, onglets | Tourner une page en glissant, onglets sur le bord | à définir | 7 |

## 2. Positions, fenêtre, zones

En points CSS (1 px CSS = 1 point, densité 3). Zones réservées dans l'ordre haut / droite / bas / gauche.

| Position | Fenêtre | Zones réservées | Zone libre | Statut |
|---|---|---|---|---|
| Fermé, portrait | 461 × 678 | 0 / 84 / 34 / 0 | 377 × 644 | mesuré |
| Fermé, paysage, colonne de l'heure à gauche (angle 90) | 678 × 461 | 0 / 0 / 34 / 84 | 594 × 427 | mesuré |
| Fermé, paysage, colonne de l'heure à droite (angle 270) | 678 × 461 | 0 / 84 / 34 / 0 | 594 × 427 | mesuré |
| Ouvert, paysage, heure sur le côté | 951 × 669 | 0 / 84 / 34 / 0 | 867 × 635 | mesuré |
| Ouvert, paysage, heure en haut | 951 × 587 | 0 / 84 / 34 / 0 annoncé | 867 × 553 au plus juste | mesuré ; zone de droite à confirmer |
| Ouvert, portrait (pli horizontal) | 669 × 869 | 0 / 0 / 34 / 0 | 669 × 835 | mesuré |

À savoir :

- **Fermé, portrait, dans Safari** (pas depuis l'icône) : la page reçoit 377 points de large. Depuis l'icône, elle en reçoit 461 et doit elle-même rester hors de la colonne de l'heure.
- **Ouvert, paysage : deux états.** L'heure et la batterie sont tantôt sur le côté (fenêtre de 669 points de haut), tantôt en haut (fenêtre de 587 points, la bande du haut est hors fenêtre). Les deux ont été vus sur le téléphone. Ce qui fait passer de l'un à l'autre (sens du téléphone, délai) : à confirmer. Règle : la mise en page tient dans 587 points de haut et s'étend à 669, et elle tient avec 84 points réservés à droite comme avec 0.
- **Écran.** `outerWidth` × `outerHeight` donne la taille de l'écran dans le sens courant : 461 × 678, 678 × 461, 951 × 669, 669 × 951. L'écart avec la fenêtre donne la bande hors fenêtre.
- **Piège de `100vh`.** Ouvert en portrait, `100vh` et `100lvh` valent 951 alors que la fenêtre fait 869 : un élément en `100vh` déborde de 82 points. Utilise `100dvh` (869) ou `innerHeight`.
- **Écart avec un autre relevé** : le skill de la barre latérale (iOS 27.0) donne 466 × 678 et 382 points de contenu. Cause de l'écart de 5 points inconnue. Conclusion : n'écris jamais ces nombres en dur, lis la fenêtre.
- Chaque position a sa propre mise en page. Une position n'est pas une version étirée d'une autre.

## 3. Reconnaître la position

Ce qui ne marche pas, mesuré :

- `screen.width` et `screen.height` restent à 461 × 678 dans toutes les positions, téléphone ouvert compris.
- Aucune détection du pli : `navigator.devicePosture` absent, `(device-posture: folded)` faux, pas de segments de fenêtre, `env(viewport-segment-*)` à 0.
- L'identifiant du navigateur est figé (« iPhone OS 18_7 ») : il ne dit rien de la version.

Ce qui marche : la taille de la fenêtre et les zones réservées.

```css
/* Fermé, portrait */            @media (max-width:599.98px) and (orientation:portrait) { }
/* Fermé, paysage */             @media (orientation:landscape) and (max-height:480px) { }
/* Ouvert, paysage (2 pages) */  @media (min-width:800px) and (orientation:landscape) { }
/* Ouvert, portrait */           @media (min-width:600px) and (orientation:portrait) { }
```

En JavaScript : fermé si `Math.min(innerWidth, innerHeight) < 520`. En paysage fermé, la colonne de l'heure est du côté où la zone réservée (gauche ou droite) est la plus grande.

Les zones réservées arrivent parfois en retard après une rotation ou une ouverture : relis-les plusieurs fois (0,5 s, 1,5 s, 2,5 s) avant de conclure.

## 4. Colonne de l'heure et bande hors fenêtre

**Colonne de l'heure** (fermé). 84 points de large. En portrait elle est à droite, de x = 377 à 461. En paysage elle est du côté de la caméra, à gauche ou à droite selon le sens. Le contenu s'arrête avant, des boutons d'action peuvent y flotter (section 6). La caméra est une pièce physique : une capture d'écran ne la montre pas.

**Bande hors fenêtre** (ouvert). Quand l'heure et la batterie sont en haut, la fenêtre a 82 points de moins que l'écran en hauteur : 869 au lieu de 951 en portrait (toujours), 587 au lieu de 669 en paysage (dans un des deux états). D. voit bien une bande que la page n'occupe pas. Relevé avec `apple-mobile-web-app-status-bar-style` à `default`. Elle se calcule : `outerHeight - innerHeight`. Qu'elle soit en haut plutôt qu'en bas : très probable (c'est là qu'est l'heure), à confirmer.

**Barre latérale sous la caméra** (fermé). À 461 points de large, les boutons sont alignés sous la caméra et répondent au toucher : constaté par D.

## 5. Pli, double page, haut et bas

- Le pli n'est pas détectable. On le place par calcul et on n'y met rien : ni texte, ni bouton, ni dessin coupé.
- **Ouvert, paysage** : pli vertical au milieu de la largeur de la fenêtre (x = 475,5), constaté sur le téléphone. La fenêtre prend toute la largeur de l'écran.
- **Ouvert, portrait** : pli horizontal au milieu de l'écran, pas au milieu de la fenêtre, puisque 82 points sont hors fenêtre. Si la bande est en haut, le pli est à `innerHeight - outerHeight / 2` du haut de la fenêtre, soit 393,5 points (41 points au-dessus du milieu). Calculé, à confirmer sur le téléphone : d'ici là, ne fixe rien d'important entre 350 et 480 points du haut de la fenêtre.
- **Marge du pli** : en paysage ouvert, une bande de 24 points centrée sur le milieu de la fenêtre, sans décalage, couvre le pli (constaté par D. sur le téléphone le 27 décembre 2026). En portrait ouvert : pas encore réglé. Valeur de travail pour la mise en page : 72 points, soit 36 de chaque côté, ce qui laisse de l'air autour des 24 points du pli.

**Double page.** Centre-la sur le milieu de la fenêtre, pas sur le milieu de la zone libre. Si une zone est réservée d'un seul côté, les deux pages n'ont pas la même largeur, et c'est voulu.

```css
@media (min-width:800px) and (orientation:landscape){
  .pages{display:grid;column-gap:72px;
    grid-template-columns:calc(50vw - 36px - max(28px,env(safe-area-inset-left))) minmax(0,1fr)}
  .app{padding-left:max(28px,env(safe-area-inset-left));padding-right:max(28px,env(safe-area-inset-right))}
}
```

Avec la fenêtre mesurée : page de gauche 412 points de large, page de droite 412 points sans zone à droite, 356 points si 84 points sont réservés à droite.

**Haut et bas.** À définir, une fois la position du pli confirmée en portrait.

## 6. Barres, message, affichage normal

**Barre latérale** (fermé). Boutons d'action dans la colonne de l'heure, sous la caméra, pas de barre du bas. Tout est dans le skill `iphone-duo-sidebar-by-d`. Son script s'adapte déjà à 461 points (il accepte 460 à 472).

**Barre du bas en deux groupes** (ouvert). Une barre du bas, coupée en deux groupes : un par page, séparés par la marge du pli. En portrait ouvert, le pli est horizontal et la barre peut rester d'un seul tenant.

```css
.bar-b{position:fixed;left:0;right:0;bottom:0;display:flex;justify-content:space-between;gap:12px;
  padding:10px max(16px,env(safe-area-inset-right)) calc(10px + env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}
.bar-b .g{display:flex;gap:8px;flex:1}
.bar-b .g:last-child{justify-content:flex-end}
@media (min-width:800px) and (orientation:landscape){
  .bar-b{gap:72px}
  .bar-b .g:first-child{flex:none;width:calc(50vw - 36px - max(16px,env(safe-area-inset-left)))}
}
```

**Message.** En haut de la fenêtre, loin des barres. Fermé : dans la zone libre, jamais sous la colonne de l'heure. Ouvert en paysage : sur la page de gauche seulement, jamais à cheval sur le pli. Il disparaît seul et ne recouvre aucun bouton d'action.

**Affichage normal.** Un réglage qui coupe la barre latérale et l'élargissement de la page, pour revenir au comportement d'un iPhone ordinaire. Il s'enregistre sur l'appareil et s'applique avant le premier affichage.

**Cibles.** 44 points au moins. 56 points pour une action faite les mains occupées ou mouillées.

## 7. Structures à définir

À remplir pendant la réalisation des apps, avec le même gabarit : définition, tailles, code minimal, statut.

- **Page seule** (fermé, portrait) : une page à la fois dans 377 × 644 points, utilisable d'une main.
- **Vue de loin** (fermé, paysage) : une information en très grand dans 594 × 427 points, lisible posé sur un plan de travail.
- **Haut et bas** (ouvert, portrait) : deux zones de part et d'autre du pli horizontal.
- **Continuité** : ouvrir, fermer ou tourner garde l'écran, la position dans le contenu, les saisies et les minuteurs. La position se retrouve par l'élément en cours, pas par le défilement, puisque la mise en page change.
- **Gestes de page et onglets** : glisser pour tourner une page sans croiser le retour d'iOS par le bord de l'écran ; onglets sur le bord de la page. Chaque geste a un bouton équivalent.
- **Téléphone à moitié ouvert, posé debout** : mêmes mises en page que l'ouvert, puisque rien ne dépend de la détection du pli. D. compte s'en servir en cuisine : c'est une position à part entière, à tester à chaque livraison.

## 8. Ce qu'une app web peut faire

Dans l'app posée sur l'écran d'accueil :

| Sujet | Résultat | Statut |
|---|---|---|
| Écran qui reste allumé (`navigator.wakeLock`) | Accepté | mesuré ; tenue sur 2 minutes à confirmer |
| Stockage durable (`navigator.storage.persist()`) | Accordé, environ 39 Go annoncés | mesuré |
| Son, téléphone avec le son activé | Web Audio et élément audio s'entendent | mesuré |
| Son, mode silencieux | S'entend avec `navigator.audioSession.type = 'playback'` posé avant de jouer | constaté par D. (page v0.3) |
| Son, mode silencieux, sans ce réglage | Incertain : « non » au premier essai, « oui » au second, mais le réglage ci-dessus avait pu être posé entre-temps | à confirmer |
| Vibration | Absente | mesuré |
| Rotation bloquée | Absente (donnée MDN) | non testé |
| Alarme téléphone verrouillé ou app fermée | Impossible en web | connu |
| Position du pli, angle de la charnière | App native seulement | connu |

Conséquence pour un minuteur : enregistre l'heure de fin, pas un compte à rebours. Avant de jouer une sonnerie, pose la session audio en « playback » pour qu'elle passe en mode silencieux, et garde une alarme visuelle plein écran en plus : le son ne joue que si l'app est à l'écran.

```js
try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){}
```

## 9. Réglages de page qui marchent

Dans le `<head>` :

```html
<meta name="viewport" id="vp" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="manifest.webmanifest">   <!-- "display": "standalone" -->
<link rel="apple-touch-icon" href="icon-180.png">
```

Sans `viewport-fit=cover`, toutes les zones réservées valent 0.

Pas de zoom, pas de loupe ni de menu à l'appui long, pas de rebond, saisie de texte normale :

```css
html{touch-action:manipulation;overscroll-behavior:none;-webkit-text-size-adjust:100%}
body{overscroll-behavior:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
input,textarea,select{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
```

```js
['gesturestart','gesturechange','gestureend'].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},{passive:false})});
document.addEventListener('touchmove',function(e){ if(e.touches&&e.touches.length>1)e.preventDefault(); },{passive:false});
document.addEventListener('contextmenu',function(e){ if(!(e.target.closest&&e.target.closest('input,textarea')))e.preventDefault(); });
```

Constaté sur le Duo : pincer ne zoome pas, l'appui long n'ouvre ni loupe ni menu, la saisie de texte reste normale.

**Le rebond, lui, n'est pas coupé** par `overscroll-behavior` sur `html` et `body` : la page rebondit encore en haut et en bas. Parade à confirmer (page v0.3) : la page elle-même ne défile jamais, seule une zone intérieure défile.

```css
html{height:100%;overflow:hidden}
body{position:fixed;top:0;left:0;right:0;bottom:0;overflow:hidden}
.app{position:absolute;top:0;left:0;right:0;bottom:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:none}
```

Une app faite de pages qui ne défilent pas n'a pas ce problème.

## 10. Tester et publier

- Teste depuis l'icône de l'écran d'accueil, à l'adresse définitive. Une page ouverte dans Safari ou dans une app de discussion ne reçoit pas les mêmes tailles.
- Les données sont attachées à l'adresse. Changer d'adresse les fait perdre. Supprimer l'icône les efface. Safari et l'app installée ont des données séparées.
- Sur GitHub Pages, toutes les apps d'un même compte partagent la même adresse de base : donne un préfixe propre à l'app aux clés de `localStorage`.
- Service worker : réseau d'abord avec `fetch(req,{cache:'no-cache'})`, cache en secours, et un nouveau nom de cache à chaque publication. GitHub Pages garde environ 10 minutes en cache : fermer et rouvrir l'app deux fois.
- Affiche un numéro de version dans l'app pour savoir ce qu'on teste.
- Une capture d'écran ne montre ni la caméra ni le pli. Pour ces deux points, demande à la personne ce qu'elle voit.

## 11. Simuler avant de livrer

`scripts/sim_duo.js` ouvre une page dans les sept cas ci-dessous avec Playwright, zones réservées écrites en dur. Il vérifie : pas d'erreur, pas de débordement horizontal, rien sous la colonne de l'heure, rien dans la marge du pli en paysage ouvert, boutons d'au moins 44 points, barre latérale alignée sous la caméra s'il y en a une (`#rail`). Il enregistre une capture par cas.

```
node scripts/sim_duo.js <dossier du site> [page] [dossier des captures] [marge du pli en points]
```

| Cas | Fenêtre | Zones réservées |
|---|---|---|
| Fermé, portrait | 461 × 678 | 0 / 84 / 34 / 0 |
| Fermé, paysage, gauche | 678 × 461 | 0 / 0 / 34 / 84 |
| Fermé, paysage, droite | 678 × 461 | 0 / 84 / 34 / 0 |
| Ouvert, paysage, heure sur le côté | 951 × 669 | 0 / 84 / 34 / 0 |
| Ouvert, paysage, heure en haut | 951 × 587 | 0 / 84 / 34 / 0 |
| Ouvert, paysage, heure en haut, sans zone à droite | 951 × 587 | 0 / 0 / 34 / 0 |
| Ouvert, portrait | 669 × 869 | 0 / 0 / 34 / 0 |

La simulation ne remplace pas le téléphone : Chrome ne connaît ni le pli, ni la caméra, ni les gestes d'iOS.

## 12. Refaire les mesures

À refaire après une mise à jour d'iOS, ou si une app s'affiche de travers.

1. Publie `assets/mesure.html` à côté de l'app, à son adresse définitive.
2. Sur le téléphone : ouvrir dans Safari, Partager, « Sur l'écran d'accueil », puis ouvrir depuis l'icône.
3. Passer par les cinq positions, toucher « Montrer le cadre de la page » téléphone ouvert, régler la bande du pli dans les deux sens, calibrer la taille réelle, lancer les tests, répondre aux constats.
4. Toucher « Copier les mesures » et coller le rapport dans la conversation.
5. Mettre à jour ce fichier : les tableaux, les statuts, la date en tête, le journal, et les cas de `scripts/sim_duo.js`.

## 13. Encore à confirmer

- Ouvert, paysage : ce qui fait passer de l'heure sur le côté (669 de haut) à l'heure en haut (587), et la zone de droite réelle dans ce second état.
- Bande hors fenêtre : en haut ou en bas.
- Ouvert, portrait : position du pli dans la fenêtre (393,5 points calculés) et largeur de sa marge.
- Rebond : efficacité de la page fixe avec zone intérieure défilante.
- Son en mode silencieux sans session audio « playback » (essais contradictoires).
- Écran allumé : tenue sur 2 minutes sans toucher.
- Points par millimètre, pour dessiner à taille réelle (environ 6 attendu, non mesuré).

## Journal

- 27 décembre 2026 : première version. Fenêtre et zones des cinq positions, capacités web, double page centrée sur le pli, barre du bas en deux groupes, message, affichage normal. Mesures faites avec la page v0.1.
- 27 décembre 2026 : pli en paysage ouvert constaté par D. : la bande de départ de la mire (24 points, au milieu, sans décalage) le couvre.
- 27 décembre 2026, page v0.2 : deux états en paysage ouvert (669 ou 587 de haut), `outerWidth` × `outerHeight` donne l'écran, piège de `100vh` en portrait ouvert, barre latérale alignée à 461 points, blocages de zoom et d'appui long constatés, rebond non coupé, son absent en mode silencieux, usage à moitié ouvert confirmé.
- 27 décembre 2026, page v0.3 : la sonnerie avec session audio « playback » s'entend en mode silencieux, d'après D.
