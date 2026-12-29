---
name: iduo-layout-by-d
description: Référence complète de la structure des apps web et PWA sur l'iPhone Duo (pliable). Nomme et définit chaque structure propre au Duo (positions, fenêtre, colonne de l'heure, zone libre, pli, double page, barres, message), avec les mesures relevées sur le vrai téléphone, ce qui marche ou non en web (écran allumé, stockage, vibration, détection du pli), le code minimal, une page de mesure et une simulation. À utiliser dès qu'on conçoit, corrige, teste ou publie une page, une app web ou une PWA pour l'iPhone Duo, ou qu'il est question d'écran plié ou déplié, de pli, de double page, de zones sûres ou de mise en page sur le Duo, même si ce skill n'est pas cité. À compléter chaque fois qu'une nouvelle structure est définie et validée. Complète iphone-duo-sidebar-by-d (barre latérale). By D.
---

# iDuo Layout by D. : structure des apps web sur l'iPhone Duo

Référence commune à toutes les apps web et PWA sur l'iPhone Duo. Elle nomme chaque structure propre au Duo, la définit, donne ses tailles et son code minimal.

Mesures et constats relevés sur le vrai téléphone les 27 et 28 décembre 2026, app posée sur l'écran d'accueil, Safari 27.3.1, avec la page de mesure (`assets/mesure.html`) et la page d'essais (`assets/essais.html`). Ils décrivent ce que reçoit une page web, pas l'écran physique. Tout ce qui est marqué validé ou constaté tourne dans l'app « Livre de cuisine », bêta 1.1. Ce skill s'appelait « iphone-duo-web-structure-by-d » jusqu'à la version 0.9.0.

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
| Bandeau du haut | 82 points en haut de l'écran que la page ne reçoit pas : toujours en portrait ouvert, par moments ailleurs | mesuré ; cause des moments à confirmer | 4 |
| Pli | Ligne où l'écran ouvert se plie. Non détectable en web, placé par calcul | paysage : mesuré ; portrait : calculé, à vérifier | 5 |
| Marge du pli | Bande laissée vide de part et d'autre du pli | 16 points mesurés en paysage ; valeur de travail 72 points | 5 |
| Double page | Ouvert en paysage : deux pages séparées par la marge du pli | défini | 5 |
| Feuille | Ouvert en portrait, à plat : tout le contenu sur une page, comme un grand iPhone | défini, validé par D. | 7 |
| Haut et bas | Ouvert en portrait, posé comme un ordinateur : on lit en haut, on touche en bas. Se choisit par un bouton | en service | 5 |
| Page seule | Fermé en portrait : un volet à la fois dans la zone libre, ce qui se touche en bas | défini | 7 |
| Petite double page | Fermé en paysage ou en tente : deux volets sans pli dans une fiche, un seul à l'accueil. L'information en très grand est un réglage | défini, validé par D. | 7 |
| Barre d'outils (toolbar) | Boutons d'action, sur la même ligne que l'île dynamique, à l'autre bout | constaté par D. dans les quatre positions | 6 |
| Barre du bas en deux groupes | Abandonnée téléphone ouvert (choix de D.). Ne sert plus qu'en affichage normal | défini | 6 |
| Message | Texte bref qui confirme une action | défini | 6 |
| Affichage normal | Réglage qui coupe la barre d'outils du Duo et l'élargissement de la page | défini | 6 |
| Continuité | Ouvrir, fermer ou tourner ne perd rien | en service | 7 |
| Sommaire en carrousel | Bande de cartes qui sort du bas pour changer d'écran | validé par D. | 7 |
| Gestes de page | La page suit le doigt et tourne. Un coin relevé en bas fait la même chose | validé par D. | 7 |

## 2. Positions, fenêtre, zones

En points CSS (1 px CSS = 1 point, densité 3). Zones réservées dans l'ordre haut / droite / bas / gauche.

| Position | Fenêtre | Zones réservées | Zone libre | Statut |
|---|---|---|---|---|
| Fermé, portrait | 461 × 678 | 0 / 84 / 34 / 0 | 377 × 644 | mesuré |
| Fermé, paysage, colonne de l'heure à gauche (angle 90) | 678 × 461 | 0 / 0 / 34 / 84 | 594 × 427 | mesuré |
| Fermé, paysage, colonne de l'heure à droite (angle 270) | 678 × 461 | 0 / 84 / 34 / 0 | 594 × 427 | mesuré |
| Ouvert, paysage (pli vertical) | 951 × 669 | 0 / 84 / 34 / 0 | 867 × 635 | mesuré |
| Ouvert, paysage, avec le bandeau du haut | 951 × 587 | 0 / 84 / 34 / 0 | 867 × 553 | mesuré, état passager |
| Ouvert, portrait (pli horizontal) | 669 × 869 | 0 / 0 / 34 / 0 | 669 × 835 | mesuré |

À savoir :

- **Fermé, portrait, dans Safari** (pas depuis l'icône) : la page reçoit 377 points de large. Depuis l'icône, elle en reçoit 461 et doit elle-même rester hors de la colonne de l'heure.
- **La hauteur peut perdre 82 points à tout moment.** En paysage ouvert, sans tourner le téléphone, la fenêtre est passée cinq fois de 669 à 587 points de haut en six minutes, pour 12 à 54 secondes à chaque fois. Téléphone fermé en portrait, 461 × 596 a aussi été vu, sans zone réservée à droite. Cause probable : un bandeau du téléphone qui s'affiche en haut par moments (retour depuis une autre app, appel en cours). À confirmer. Règle : aucune mise en page ne dépend d'une hauteur fixe, tout se recale quand la fenêtre change de taille.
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

**Bandeau du haut.** 82 points en haut de l'écran que la page ne reçoit pas. En portrait ouvert il est toujours là : fenêtre de 869 points pour un écran de 951. Ailleurs il apparaît par moments (section 2). Il se calcule : `outerHeight - innerHeight`. Relevé avec `apple-mobile-web-app-status-bar-style` à `default`. Ces 82 points valent pour la barre d'état `default`. Avec `black-translucent`, la fenêtre passe dessous : les tailles de fenêtre du tableau de la section 2 sont alors à remesurer téléphone ouvert.

**Barre d'outils sous la caméra** (fermé). À 461 points de large, les boutons sont alignés sous la caméra et répondent au toucher : constaté par D.

## 5. Pli, double page, haut et bas

- Le pli n'est pas détectable. On le place par calcul et on n'y met rien : ni texte, ni bouton, ni dessin coupé.
- **Ouvert, paysage** : pli vertical au milieu de la largeur de la fenêtre, à 2 points près : bande de 16 points centrée sur x = 477,5, réglée et validée par D. sur le téléphone (page v0.4), bonne dans les deux sens du paysage.
- **Ouvert, portrait** : pli horizontal au milieu de l'écran, pas au milieu de la fenêtre, puisque le bandeau du haut prend 82 points. Le pli devrait être à `innerHeight - outerHeight / 2` du haut de la fenêtre, soit 393,5 points (41 points au-dessus du milieu). Calculé, pas encore vérifié : au rapport v0.4, la mire n'avait pas été ouverte en portrait. D'ici là, ne fixe rien d'important entre 350 et 440 points du haut de la fenêtre.
- **Marge du pli** : 16 points couvrent le pli en paysage ouvert (mesuré, page v0.4). Écran à plat, le pli ne se voit pas : l'image est lisse (constaté par D.). La marge sert donc surtout quand le téléphone est à moitié plié. Valeur de travail pour la mise en page : 72 points, soit 36 de chaque côté, à resserrer au moment du design.

**Double page.** Centre-la sur le milieu de la fenêtre, pas sur le milieu de la zone libre. Si une zone est réservée d'un seul côté, les deux pages n'ont pas la même largeur, et c'est voulu.

```css
@media (min-width:800px) and (orientation:landscape){
  .pages{display:grid;column-gap:72px;
    grid-template-columns:calc(50vw - 36px - max(28px,env(safe-area-inset-left))) minmax(0,1fr)}
  .app{padding-left:max(28px,env(safe-area-inset-left));padding-right:max(28px,env(safe-area-inset-right))}
}
```

Avec la fenêtre mesurée : page de gauche 412 points de large, page de droite 412 points sans zone à droite, 356 points si 84 points sont réservés à droite.

Dans une fiche en double page, un côté reste et l'autre tourne : le côté qu'on consulte (les ingrédients) ne bouge pas, le côté qu'on suit (la préparation) change de page. Validé par D.

**Haut et bas.** Ouvert en portrait, posé comme un ordinateur. Deux zones de part et d'autre du pli, chacune arrêtée à 36 points de lui : en haut ce qui se lit, en bas ce qui se touche, pour ne jamais poser les doigts sur la moitié relevée. Défini et en service, pas encore jugé par D. dans cette position. La place du pli vient du calcul ci-dessus.

```css
.split .pane:nth-child(1){position:absolute;top:0;left:0;right:0;height:calc(var(--foldy) - 36px - var(--pt))}   /* --pt : marge haute de la page */
.split .pane:nth-child(2){position:absolute;left:0;right:0;bottom:0;top:calc(var(--foldy) + 36px - var(--pt))}
```

```js
var d=outerHeight-innerHeight;                       /* bandeau hors fenêtre, s'il y en a un */
document.documentElement.style.setProperty('--foldy',(d>0&&d<200?innerHeight-outerHeight/2:innerHeight/2)+'px');
```

## 6. Barres, message, affichage normal

**Barre d'outils (toolbar).** Les boutons d'action. Il n'y a pas de barre du bas, téléphone ouvert compris : choix de D. du 27 décembre 2026. Sa place suit une seule règle, détaillée plus bas : **sur la même ligne que l'île dynamique, à l'autre bout**.

| Position | Île dynamique | Barre d'outils | Statut |
|---|---|---|---|
| Fermé, portrait | Debout, en haut de la colonne de l'heure | Debout dans la colonne, boutons en bas | constaté par D. |
| Fermé, paysage ou en tente | Debout dans la colonne, du côté de la caméra | Debout dans la colonne, boutons à l'opposé de la caméra | constaté par D. |
| Ouvert, paysage | Debout, en haut de la colonne de droite (84 points) | Debout dans cette colonne, boutons en bas à droite | constaté par D. |
| Ouvert, portrait | Couchée, en haut à droite | Couchée en haut, depuis la gauche, à la hauteur de l'île | constaté par D., avec `black-translucent` |

- Fermé : le placement dans la colonne de l'heure vient du skill `iphone-duo-sidebar-by-d`, dont le script s'adapte à 461 points (il accepte 460 à 472).
- Cinq boutons au plus, cibles de 44 points, une seule action en couleur.
- L'ancienne idée (une colonne à droite dans toutes les positions, premier bouton à 164 points du haut) est abandonnée : en portrait ouvert elle mettait la barre loin de l'île, et à 164 points les boutons touchaient l'heure et l'île en paysage ouvert.
- Après une rotation, le téléphone met ses zones à jour avec du retard : la barre peut rester une seconde au mauvais endroit, puis se replace. Revérifie plusieurs fois (60, 300, 700, 1300, 2500 millisecondes).

```css
/* Par défaut : barre debout dans la colonne, boutons au bout opposé à l'île. */
.rail{position:fixed;top:0;right:0;bottom:0;width:max(72px,env(safe-area-inset-right));display:flex;flex-direction:column;justify-content:flex-end;gap:10px;align-items:center;
  padding:max(16px,env(safe-area-inset-top)) clamp(0px,calc(env(safe-area-inset-right) - 72px),12px) max(16px,env(safe-area-inset-bottom)) 0}
/* Île couchée en haut à droite : barre couchée en haut, depuis la gauche, à la hauteur de l'île. */
html.bar-top .rail{top:0;left:0;right:auto;bottom:auto;width:auto;height:max(60px,env(safe-area-inset-top));
  padding:max(0px,calc(env(safe-area-inset-top) - 68px)) 0 0 max(12px,env(safe-area-inset-left));
  flex-direction:row-reverse;justify-content:flex-end;align-items:center;gap:8px}
html.bar-top .rail .g{flex-direction:row-reverse;width:auto}
html.bar-top .app{padding-top:calc(max(60px,env(safe-area-inset-top)) + 4px);padding-right:max(18px,env(safe-area-inset-right))}
```

```js
/* l et r : env(safe-area-inset-left) et -right, lus sur un élément témoin. */
var open=Math.min(innerWidth,innerHeight)>=520, side=open&&innerWidth>innerHeight&&r>=50;   /* ouvert en paysage : l'île est dans la colonne de droite */
document.documentElement.classList.toggle('bar-top', open&&!side);                          /* ouvert en portrait : barre couchée en haut */
```

**Barre du bas en deux groupes.** Abandonnée téléphone ouvert. Elle ne reste que pour l'affichage normal : un groupe par page, séparés par la marge du pli.

**Message.** Loin de la barre d'outils, et jamais sur elle. Barre debout dans la colonne : message en haut à gauche de la fenêtre. Barre couchée en haut : message en bas à gauche. Fermé : dans la zone libre, jamais sous la colonne de l'heure. Ouvert en paysage : sur la page de gauche seulement, jamais à cheval sur le pli. Il disparaît seul.

**Affichage normal.** Un réglage qui coupe la barre d'outils du Duo et l'élargissement de la page, pour revenir au comportement d'un iPhone ordinaire. Il s'enregistre sur l'appareil et s'applique avant le premier affichage. En service dans l'app (bêta 1.2), pas encore jugé par D. : le script d'élargissement s'arrête dès sa première ligne, la barre d'outils devient une barre du bas en deux groupes, un à chaque bout, rien au milieu où passe le pli, et le contenu s'arrête au-dessus d'elle. Changer le réglage recharge la page.

**Cibles.** 44 points au moins. 56 points pour une action faite les mains occupées ou mouillées.

### La règle de la barre d'outils (décision de D., 28 décembre 2026)

La barre d'outils se place **sur la même ligne que l'île dynamique, à l'autre bout**. L'île peut ainsi s'agrandir sans rien recouvrir, et aucune place d'écran n'est perdue.

Le tableau par position est au début de cette section. Ce qu'il faut retenir en plus :

- L'ordre des boutons se lit en s'éloignant de l'île : le plus utilisé est le plus loin d'elle. Garde le même ordre dans les deux sens.
- Une app web ne sait pas dans quel état est l'île. C'est pour cela qu'on s'ancre à l'opposé au lieu de la suivre.
- Pour que la barre couchée soit vraiment sur la ligne de l'île, téléphone ouvert en portrait, mets la barre d'état sur `black-translucent` : la fenêtre passe alors sous le bandeau du haut et la page peut y dessiner. Constaté par D. le 28 décembre 2026 après réinstallation. Avec `default`, le bandeau de 82 points reste hors de la fenêtre et la barre se retrouve une rangée sous l'île. Donne à la barre la hauteur `max(60px, env(safe-area-inset-top))` et fais commencer le contenu dessous.
- Ce réglage se lit quand on pose l'app sur l'écran d'accueil. Le changer demande de supprimer l'icône et de la remettre, ce qui efface les données de l'app : fais exporter avant.
- Ouvert en paysage, reconnais la colonne à sa zone de droite (50 points ou plus), et à rien d'autre. Sur la capture de D. du 28 décembre 2026, la fenêtre faisait 587 de haut avec le bandeau de 82 points au-dessus, et l'île était quand même debout dans la colonne de droite : le bandeau ne dit pas où est l'île.
- Erreur à ne pas refaire : mettre la barre dans une colonne à droite téléphone ouvert en portrait. Constaté sur une capture de D. : l'île était en haut, la barre en bas à droite.

## 7. Mises en page et gestes validés

Une mise en page par position. Ce ne sont pas des versions étirées les unes des autres : chacune répond à une façon de tenir le téléphone.

| Position | Structure | Ce qu'on y voit | Statut |
|---|---|---|---|
| Fermé, portrait | Page seule | Un volet à la fois dans 377 × 644 points. Ce qui se touche est dans la moitié basse, la recherche tout en bas. Dans une fiche : les ingrédients, puis une étape par écran en gros | en service, vu par D. |
| Fermé, paysage, ou en tente | Petite double page | Accueil sur un seul volet. Dans une fiche : deux volets sans pli, ingrédients fixes et préparation qui tourne. L'étape en très grand est un réglage, pas l'affichage de départ. Taille de texte normale | validé par D. |
| Ouvert, portrait, à plat | Feuille | Tout sur une page, comme un grand iPhone : rien n'est coupé en deux. Dans une fiche : ingrédients sur deux colonnes en haut, toute la préparation dessous | validé par D. |
| Ouvert, portrait, posé comme un ordinateur | Haut et bas | Section 5. Se choisit par un bouton | en service |
| Ouvert, paysage | Double page | Section 5 | validé par D. |

- **La tente et le téléphone fermé en paysage sont une seule position** pour une page web : même fenêtre, même mise en page. Décision de D.
- **Le bouton « étape par étape »** passe d'un toucher de la recette entière au suivi d'une étape. Il n'existe que là où il change quelque chose : ouvert en portrait, et fermé en paysage ou en tente. Un bouton qui fait une chose différente selon la position, sans le dire, a été rejeté par D.
- **Posé comme un ordinateur ne se détecte pas** : même fenêtre que tenu en main, et un angle trop proche au capteur (section 13). Un bouton de disposition le choisit, et le choix est retenu par position.
- **Continuité** : ouvrir, fermer ou tourner garde l'écran, la fiche, l'étape, les saisies et les minuteurs. La place se retrouve par l'élément en cours, pas par le défilement, puisque la mise en page change. En service.
- **Saisie** : la position pour écrire est le téléphone ouvert en portrait, où le clavier occupe la moitié du bas (section 13). Arrête la page au-dessus du clavier et garde le champ en cours visible :

```js
if(window.visualViewport){var vv=visualViewport, kb=function(){var k=Math.max(0,innerHeight-vv.height-vv.offsetTop); document.documentElement.style.setProperty('--kb',(k>80?k:0)+'px')};
  vv.addEventListener('resize',kb); vv.addEventListener('scroll',kb);}            /* .app{bottom:var(--kb,0px)} */
document.addEventListener('focusin',function(e){var t=e.target; if(/INPUT|TEXTAREA|SELECT/.test(t.tagName))setTimeout(function(){t.scrollIntoView({block:'center'})},320)});
```

**Gestes de page** (essayés et jugés fluides sur le téléphone, puis **retirés de l'app par D. le 29 décembre 2026** : l'effet de livre le dérange à l'usage. Par défaut, change de page avec deux boutons dans la barre d'outils, sans animation. Ce qui suit ne sert que si une app veut vraiment cet effet).

- La page suit le doigt : pendant le glissement, le volet pivote autour de son bord, s'assombrit et porte une ombre. Relâché après 70 points, il tourne. Relâché avant, ou si le téléphone annule le geste, il revient à sa place.
- La page tourne en un peu plus d'une demi-seconde, de biais et dans l'ombre, puis se pose à plat : D. la voulait lente, avec un vrai effet de page.
- Chaque geste a son bouton : un coin relevé en bas à droite pour tourner, en bas à gauche pour revenir. Les coins ont leur propre bande de 52 points en bas du volet, pour ne recouvrir aucun texte.
- Le glissement démarre dans la page, pas au bord de l'écran, et les volets gardent le défilement vertical (`touch-action:pan-y`).
- Après un glissement, ignore le toucher qui suit pendant 400 millisecondes : sinon le bouton sous le doigt se déclenche.
- Le mouvement a un sens : tourner une page pivote, entrer dans une fiche monte du bas, en sortir redescend.

**Sommaire en carrousel.** Une bande de cartes qui sort du bas et se fait défiler du pouce, ouverte par un bouton de la barre d'outils. Ouvert en paysage, elle reste sur la page de droite, sans toucher le pli. Validé par D.

**Banderole.** Une ligne qui défile seule (les produits de saison), au lieu d'un bloc de pastilles : un tiers de la place. Elle s'arrête et se fait glisser du doigt quand le téléphone demande moins d'animations. Demandée par D.

**Textes dans leur case.** Les lettres sont plus larges sur le téléphone que dans un navigateur de test : un mot qui tient en simulation peut déborder en vrai (constaté sur une tuile, 28 décembre 2026). Contrôle les textes avec un espacement élargi de 6 %, et dans une colonne en `flex`, empêche les blocs de s'écraser (`flex-shrink:0`), sinon un champ peut tomber à quelques points de haut.

## 8. Ce qu'une app web peut faire

Dans l'app posée sur l'écran d'accueil :

| Sujet | Résultat | Statut |
|---|---|---|
| Écran qui reste allumé (`navigator.wakeLock`) | Accepté, tient 2 minutes sans toucher | mesuré |
| Stockage durable (`navigator.storage.persist()`) | Accordé, environ 39 Go annoncés | mesuré |
| Son, téléphone avec le son activé | Web Audio et élément audio s'entendent | mesuré |
| Son, mode silencieux | S'entend avec `navigator.audioSession.type = 'playback'` posé avant de jouer | constaté par D. (page v0.3) |
| Son, mode silencieux, sans ce réglage | « Non » au premier essai, « oui » ensuite, mais le réglage ci-dessus était alors peut-être déjà posé | à confirmer |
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
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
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
['gesturestart','gesturechange','gestureend','dblclick'].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},{passive:false})});
document.addEventListener('touchmove',function(e){ if(e.touches&&e.touches.length>1)e.preventDefault(); },{passive:false});
document.addEventListener('contextmenu',function(e){ if(!(e.target.closest&&e.target.closest('input,textarea')))e.preventDefault(); });
```

Sans `touch-action:manipulation` sur `html`, toucher deux fois de suite zoome sur la page : constaté par D. le 28 décembre 2026 sur une page d'essai où la ligne manquait. Mets ce bloc dans chaque page, y compris les pages de test.

Constaté sur le Duo : pincer ne zoome pas, l'appui long n'ouvre ni loupe ni menu, la saisie de texte reste normale.

**Le rebond, lui, n'est pas coupé** par `overscroll-behavior` sur `html` et `body` : la page rebondit en haut et en bas. Parade validée par D. (page v0.3) : la page elle-même ne défile jamais, seule une zone intérieure défile.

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
| Ouvert, paysage | 951 × 669 | 0 / 84 / 34 / 0 |
| Ouvert, paysage, avec le bandeau du haut | 951 × 587 | 0 / 84 / 34 / 0 |
| Ouvert, paysage, avec le bandeau, sans zone à droite | 951 × 587 | 0 / 0 / 34 / 0 |
| Ouvert, portrait | 669 × 869 | 0 / 0 / 34 / 0 |

La simulation ne remplace pas le téléphone : Chrome ne connaît ni le pli, ni la caméra, ni les gestes d'iOS.

## 12. Refaire les mesures

À refaire après une mise à jour d'iOS, ou si une app s'affiche de travers.

1. Publie `assets/mesure.html` à côté de l'app, à son adresse définitive.
2. Sur le téléphone : ouvrir dans Safari, Partager, « Sur l'écran d'accueil », puis ouvrir depuis l'icône.
3. Passer par les cinq positions, toucher « Montrer le cadre de la page » téléphone ouvert, régler la bande du pli dans les deux sens, calibrer la taille réelle, lancer les tests, répondre aux constats.
4. Toucher « Copier les mesures » et coller le rapport dans la conversation.
5. Mettre à jour ce fichier : les tableaux, les statuts, la date en tête, le journal, et les cas de `scripts/sim_duo.js`.

## 13. Essais de faisabilité, avant de construire une interaction

La page de mesure dit ce que la page reçoit. La page d'essais (`assets/essais.html`) dit si une idée d'interaction tient sur le vrai téléphone. Fais-la passer avant de bâtir une maquette sur un geste, une animation ou une détection de position : une simulation ne répond à aucune de ces questions.

Publie-la à côté de l'app, ouvre-la depuis l'icône de l'écran d'accueil, fais les essais, puis « Copier le rapport ».

| Essai | Question tranchée | Si la réponse est non |
|---|---|---|
| 1 · Capteur de posture | Le capteur de mouvement distingue-t-il à plat, posé comme un ordinateur, en tente, en main ? À noter dans chaque position | La position se choisit par un bouton, retenu par position |
| 2 · Page qui suit le doigt | Une feuille qui tourne en suivant le doigt reste-t-elle fluide (images par seconde relevées) ? | Animation jouée après le geste, sans suivi |
| 3 · Glisser depuis le bord | Le téléphone garde-t-il pour lui le glissement parti du bord ? | Le glissement démarre à l'intérieur de la page |
| 4 · Coin et bande du bas | Une cible dans le coin bas ou sur les 34 points du bas répond-elle sans déclencher le geste d'accueil ? | Remonter la cible au-dessus de la zone du bas |
| 5 · Clavier | Où arrive le clavier dans chaque position (fenêtre visible relevée) ? | Adapter l'écran de saisie à la place restante |
| 6 · Ce que le téléphone annonce | Posture, écran allumé, vibration : relevé automatique | |

Posé à plat et ouvert, le téléphone n'est pas à l'horizontale : le bloc photo le fait pencher un peu, d'après D. Ne prends donc jamais 0° comme repère du « à plat » : relève l'angle réel avec l'essai 1 et garde une marge. Il peut aussi basculer quand on touche l'écran du côté surélevé : l'essai 1 le demande, et si c'est le cas, garde les cibles fréquentes du côté qui repose sur la table.

### Résultats du 28 décembre 2026 (page ouverte dans Safari, pas depuis l'icône)

| Essai | Relevé | Conclusion |
|---|---|---|
| 1 · Capteur | Autorisé après demande. À plat ouvert : 3° et −2°. Posé comme un ordinateur : 0° et −64°. En main ouvert, portrait : −6° et −56°. En tente : 180° et −65°. En main fermé, portrait : 50° et 6° | « À plat » se reconnaît (les deux angles sous 10° environ). « Posé comme un ordinateur » et « en main » donnent presque le même angle : l'angle seul ne les sépare pas. Garde un bouton pour cette position |
| 2 · Page qui suit le doigt | 60 à 63 images par seconde sur huit gestes, jugé fluide, deux gestes annulés par le téléphone | Faisable. Prévois le cas du geste annulé : la feuille revient à sa place |
| 3 · Bord | Gestes reçus, mais aucun n'a démarré à moins de 46 points du bord | Non concluant dans Safari. À refaire depuis l'icône |
| 4 · Coin et bande | Répondent | Valable dans Safari seulement. À refaire depuis l'icône, où ils touchent le bas de l'écran |
| 5 · Clavier | Ouvert en paysage : il reste 191 points de haut sur 537. Fermé en portrait : 329 visibles sur 569 | Ouvert en paysage, la saisie n'a presque pas de place : ne pas en faire la position de saisie. Ouvert en portrait : pas encore relevé |
| 6 · Annoncé | Posture absente, écran allumé disponible, vibration absente | Confirme les mesures précédentes |

### Résultats du 28 décembre 2026, depuis l'icône de l'écran d'accueil (essais v3)

| Essai | Relevé | Conclusion |
|---|---|---|
| 1 · Capteur | À plat ouvert, paysage : 2° et −2°, et le téléphone ne bascule pas au toucher. Posé comme un ordinateur : 0° et −71°. En main ouvert, portrait : −3° et −53°. En tente : −4° et 53°. En main fermé, portrait : 46° et 2° | Confirme : « à plat » se reconnaît. Entre « posé » (−64° puis −71°) et « en main » (−56° puis −53°), l'écart est de 8 à 18° selon la séance : trop peu pour s'y fier. Bouton |
| 2 · Page qui suit le doigt | 60 à 64 images par seconde, fluide, deux gestes annulés | Faisable, confirmé installée |
| 3 · Bord | L'app reste en place. Le geste le plus près du bord a démarré à 41 points | Pas de conflit constaté. Démarre quand même le glissement à l'intérieur de la page |
| 4 · Coin et bande | Répondent, sans déclencher le geste d'accueil | Un coin de page en bas à droite et une bande basse sont utilisables |
| 5 · Clavier | Ouvert en portrait : 435 points visibles sur 869, donc le clavier occupe la moitié du bas, sous le pli. Ouvert en paysage : 323 visibles sur 669. Fermé en portrait : 306 visibles | **Ouvert en portrait est la position de saisie** : le formulaire tient dans la moitié du haut, le clavier dans celle du bas, comme un ordinateur. En paysage ouvert, il reste une demi-hauteur : possible, moins confortable |

Le capteur demande une autorisation, donnée par un toucher. La posture annoncée par le navigateur reste absente : la détection passe par le capteur ou par un bouton.

Dans Safari, téléphone fermé en portrait, la fenêtre relevée ce jour-là est de 461 × 709, et non 377 de large comme aux premières mesures : à revérifier.

Pour ajouter un essai : une section dans `outils/essais.html` du dépôt (question, geste à faire, valeur relevée, constat oui ou non, ligne dans le rapport), puis `python3 skills/build.py <version>`.

## 14. Encore à confirmer

- Séparer « posé comme un ordinateur » de « en main » par l'immobilité du téléphone : idée non testée.
- Haut et bas : jugement de D. dans cette position.
- Cause du bandeau du haut qui apparaît par moments.
- Avec `black-translucent`, tailles de fenêtre et zones téléphone ouvert : à remesurer avec la page de mesure, qui garde encore l'ancien réglage.
- Ouvert, portrait : position du pli dans la fenêtre (393,5 points calculés).
- Son en mode silencieux sans session audio « playback ».
- Points par millimètre, pour dessiner à taille réelle (environ 6 attendu, non mesuré).

## Journal

- 27 décembre 2026 : première version. Fenêtre et zones des cinq positions, capacités web, double page centrée sur le pli, barre du bas en deux groupes, message, affichage normal. Mesures faites avec la page v0.1.
- 27 décembre 2026 : pli en paysage ouvert constaté par D. : la bande de départ de la mire (24 points, au milieu, sans décalage) le couvre.
- 27 décembre 2026, page v0.2 : deux états en paysage ouvert (669 ou 587 de haut), `outerWidth` × `outerHeight` donne l'écran, piège de `100vh` en portrait ouvert, barre latérale alignée à 461 points, blocages de zoom et d'appui long constatés, rebond non coupé, son absent en mode silencieux, usage à moitié ouvert confirmé.
- 27 décembre 2026, page v0.3 : la sonnerie avec session audio « playback » s'entend en mode silencieux, d'après D.
- 27 décembre 2026, page v0.3 : pli en paysage mesuré (24 points, 2 points à droite du milieu), rebond coupé par la page fixe, écran allumé 2 minutes, bandeau du haut passager (669 ou 587 de haut sans tourner le téléphone).
- 27 décembre 2026, décision de D. : pas de barre du bas téléphone ouvert, actions dans une colonne à droite dans toutes les positions.
- 27 décembre 2026, page v0.4 : pli en paysage ouvert ramené à 16 points, 2 points à droite du milieu ; pli en portrait toujours calculé, mire non ouverte ; boutons de la colonne de droite réactifs téléphone ouvert, mais à 164 points ils touchent l'heure, la batterie ou l'île dynamique agrandie.
- 27 décembre 2026, constat de D. : écran à plat, le pli ne se voit pas.
- 28 décembre 2026 : ajout de la page d'essais de faisabilité (`assets/essais.html`), six essais, résultats à venir. Décisions de D. : pas de barre du bas téléphone ouvert, boutons ancrés au bout de la colonne opposé à l'île dynamique, ouvert en portrait en page unique, tente et fermé en paysage traités comme une même position.
- 28 décembre 2026, essais v1 dans Safari : « à plat » reconnaissable au capteur, « posé comme un ordinateur » non séparable de « en main » par l'angle, page qui suit le doigt fluide à 60 images par seconde, clavier en paysage ouvert ne laissant que 191 points. Double toucher qui zoomait sur la page d'essais, corrigé.
- 28 décembre 2026, essais v3 depuis l'icône : coin et bande du bas utilisables, glissement sans conflit, clavier sur la moitié du bas en portrait ouvert (position de saisie), page qui tourne en suivant le doigt validée par D., qui la veut un peu lente avec une ombre.
- 28 décembre 2026 : règle de la barre d'outils écrite (même ligne que l'île, à l'autre bout). Barre couchée en haut à gauche téléphone ouvert. Essai du bandeau lancé.
- 28 décembre 2026 : ouvert en paysage, la barre reste debout en bas de la colonne de droite, même quand le bandeau du haut est présent. Corrigé après une capture de D.
- 28 décembre 2026 : barre d'état `black-translucent` adoptée. La barre d'outils est sur la ligne de l'île en portrait ouvert, constaté par D. Les trois autres positions restent à constater avec ce réglage.
- 28 décembre 2026 : section 6 réécrite autour de la barre d'outils, texte et code de l'ancienne colonne à droite retirés, tableau des structures mis à jour. Nom interne du skill, choisi par D. : « Duo Layout ».
- 28 décembre 2026 : skill aligné sur l'app « Livre de cuisine » bêta 1.1. Section 7 réécrite avec les mises en page et les gestes validés, haut et bas défini, message, saisie et clavier, contrôle des textes.
- 28 décembre 2026 : skill renommé « iDuo Layout by D. » (`iduo-layout-by-d`), à la demande de D. Ancien nom : `iphone-duo-web-structure-by-d`.
- 28 décembre 2026 : affichage normal construit dans l'app (bêta 1.2), à juger par D.
- 29 décembre 2026 : effet de livre, glissement et coins de page retirés de l'app (choix de D.), boutons précédente et suivante, bouton de disposition à choix nommés.
