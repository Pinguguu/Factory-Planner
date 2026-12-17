# Factory Planner

Planificateur d'usines pour **Satisfactory 1.0**, inspiré de Satisfactory Modeler : un éditeur de nœuds avec calcul automatique des chaînes de production et bilan d'usine en direct. Interface en français et en anglais.

## Lancer

Ouvre `index.html` dans un navigateur. Il n'y a rien à installer ni à compiler.

Tu peux aussi le servir en local :

```bash
python3 -m http.server 8765
```

Puis ouvre <http://localhost:8765>.

## Installer comme une application

Depuis le site en ligne, dans Chrome ou Edge (Mac et Windows), clique sur le bouton **Installer** de la barre du haut, ou sur l'icône d'installation dans la barre d'adresse. Dans Safari sur Mac (macOS 14 et plus) : menu Fichier, puis « Ajouter au Dock ».

L'application s'ouvre alors dans sa propre fenêtre et fonctionne hors ligne. Les mises à jour du site arrivent toutes seules quand tu es connecté. Avec Chrome ou Edge, l’application installée partage les usines du site. Avec Safari, elle a ses propres sauvegardes : passe par Exporter puis Importer.

## Fonctionnalités

- **Planificateur automatique** : objectifs multiples, recettes alternatives débloquées, entrées déjà disponibles. Il optimise selon les ressources, le nombre de machines ou l'énergie (programmation linéaire), place des extracteurs et arrondit le nombre de machines.
- **Éditeur** :
  - Un fil lâché dans le vide propose les recettes compatibles, déjà connectées et dimensionnées.
  - Sélection rectangulaire, copier-coller, annuler/rétablir, magnétisme de grille.
  - Cadencement, Somersloops, modèle de foreuse et pureté du gisement.
  - Tape la quantité voulue d'un produit (sortie d'une machine ou objectif d'une sortie) : toute la ligne de production, en amont et en aval, se recalcule.
- **Bilan en direct** :
  - Énergie, ressources brutes, production finale, points de sink, machines et coût de construction.
  - Pénuries propagées le long de la chaîne, surplus bloqués, palier de convoyeur ou de tuyau conseillé.
- **Carte des ressources** :
  - Les 625 filons, puits et geysers sur la carte du jeu, avec la pureté en couleur (rouge, jaune, vert).
  - Filtres par ressource, par pureté et par état (libres ou déjà utilisés).
  - Un clic ajoute la foreuse ou l'extracteur à l'usine avec la bonne pureté. Les filons utilisés sont entourés d'orange.
  - Maj + clic ou Maj + glisser pour sélectionner plusieurs filons et les ajouter d'un coup. Les filons identiques (même ressource, même pureté) peuvent être regroupés sur une seule machine.
  - Une machine liée à des filons garde un extracteur par filon : son nombre est verrouillé et les recalculs de la ligne ajustent le cadencement (250 % maximum, avec un avertissement).
  - Les filons utilisés par tes autres usines enregistrées apparaissent en bleu (« AUTRE USINE ») : ils ne peuvent pas être ajoutés une seconde fois, et « Ouvrir cette usine » bascule directement sur l’usine qui les exploite.
  - Bouton « Voir sur la carte » sur chaque extracteur relié à un filon.
- Plusieurs usines sauvegardées automatiquement dans le navigateur (menu « Mes usines » : créer, basculer, renommer, dupliquer, supprimer), export et import `.json`.

## Raccourcis

| Touche | Action |
| --- | --- |
| Double-clic / Tab | Ajouter une machine |
| Suppr | Supprimer la sélection |
| Ctrl Z / Ctrl Maj Z | Annuler / Rétablir |
| Ctrl C / X / V / D | Copier / Couper / Coller / Dupliquer |
| F | Ajuster la vue |
| R | Arrondir la sélection |
| P | Planificateur |
| G | Magnétisme de grille |
| M | Basculer Usine / Carte |
| N | Calculette |

## Structure

- `index.html`, `style.css`, `app.js` : l'application.
- `data.js` : recettes, machines et objets du jeu (noms en français et en anglais) et position des filons.
- `icons/`, `ui/` : icônes du jeu et de l'interface.
- `map/` : image de la carte.
- `manifest.webmanifest`, `sw.js`, `pwa/` : installation comme application et fonctionnement hors ligne. Si tu ajoutes des fichiers dans `icons/` ou `ui/`, ajoute-les aussi à la liste `PRECACHE` de `sw.js` et change `CACHE`.

## Crédits

Satisfactory, ses données de jeu et ses icônes sont la propriété de Coffee Stain Studios. Ils sont utilisés ici avec autorisation.

L'image de la carte et la position des filons proviennent de [Satisfactory Map Renderer](https://github.com/Tunefish92/SatisfactoryMapRenderer) (Tunefish, licence MIT, voir `map/LICENSE-map-data.txt`).
