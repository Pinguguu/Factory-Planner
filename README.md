# Factory Planner

Planificateur d'usines pour **Satisfactory 1.0**, inspiré de Satisfactory Modeler : un éditeur de nœuds avec calcul automatique des chaînes de production et bilan d'usine en direct. Interface en français et en anglais.

## Lancer

Ouvre `index.html` dans un navigateur. Il n'y a rien à installer ni à compiler.

Tu peux aussi le servir en local :

```bash
python3 -m http.server 8765
```

Puis ouvre <http://localhost:8765>.

## Fonctionnalités

- **Planificateur automatique** : objectifs multiples, recettes alternatives débloquées, entrées déjà disponibles. Il optimise selon les ressources, le nombre de machines ou l'énergie (programmation linéaire), place des extracteurs et arrondit le nombre de machines.
- **Éditeur** :
  - Un fil lâché dans le vide propose les recettes compatibles, déjà connectées et dimensionnées.
  - Sélection rectangulaire, copier-coller, annuler/rétablir, magnétisme de grille.
  - Cadencement, Somersloops, modèle de foreuse et pureté du gisement.
- **Bilan en direct** :
  - Énergie, ressources brutes, production finale, points de sink, machines et coût de construction.
  - Pénuries propagées le long de la chaîne, surplus bloqués, palier de convoyeur ou de tuyau conseillé.
- **Carte des ressources** :
  - Les 625 filons, puits et geysers sur la carte du jeu, avec la pureté en couleur (rouge, jaune, vert).
  - Filtres par ressource, par pureté et par état (libres ou déjà utilisés).
  - Un clic ajoute la foreuse ou l'extracteur à l'usine avec la bonne pureté. Les filons utilisés sont entourés d'orange.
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

## Structure

- `index.html`, `style.css`, `app.js` : l'application.
- `data.js` : recettes, machines et objets du jeu (noms en français et en anglais) et position des filons.
- `icons/`, `ui/` : icônes du jeu et de l'interface.
- `map/` : image de la carte.

## Crédits

Satisfactory, ses données de jeu et ses icônes sont la propriété de Coffee Stain Studios. Ils sont utilisés ici avec autorisation.

L'image de la carte et la position des filons proviennent de [Satisfactory Map Renderer](https://github.com/Tunefish92/SatisfactoryMapRenderer) (Tunefish, licence MIT, voir `map/LICENSE-map-data.txt`).
