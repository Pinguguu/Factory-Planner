(() => {
'use strict';
const G = window.GAME, TR = window.TR;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const frac = s => { if (s == null || s === '') return null; s = String(s); if (s.includes('/')) { const [a, b] = s.split('/'); return +a / +b; } return +s; };
const EPS = 1e-7;

/* =====================================================================
   I18N
   ===================================================================== */
const UI = {
  fr: {
    planner: 'Planificateur', add: 'Ajouter', addTip: 'Ajouter une machine', undo: 'Annuler', redo: 'Rétablir',
    roundTip: 'Arrondir les machines (horloge ajustée)', fit: 'Ajuster la vue', snap: 'Magnétisme de grille', newTip: 'Nouvelle usine', facTip: 'Mes usines', facDefault: 'Nouvelle usine', facCreated: 'Usine créée', facRename: 'Nom de l’usine', facCopy: 'copie', facDelete: 'Supprimer l’usine', facList: 'Mes usines', facNodes: 'éléments', facRenameTip: 'Renommer', facDupTip: 'Dupliquer', facDelTip: 'Supprimer', facNew: 'Nouvelle usine', saveFull: 'Stockage du navigateur plein : exporte des usines puis supprime-les', 
    install: 'Installer', installTip: 'Installer Factory Planner comme une application (fenêtre à part, fonctionne hors ligne)', installed: 'Factory Planner est installé', export: 'Exporter (.json)', import: 'Importer (.json)', help: 'Aide et raccourcis',
    summary: 'Bilan de l’usine', power: 'Énergie', consumed: 'Consommée', produced: 'Produite', net: 'Bilan net', peak: 'max',
    vFactory: 'Usine', vMap: 'Carte', mapTitle: 'Carte des ressources', mapShow: 'Afficher', mapAll: 'Tous', mapFree: 'Libres', mapUsedOnly: 'Utilisés',
    mapNode: 'Filon', mapGeyser: 'Geyser', mapSat: 'Puits de ressource', mapWell: 'Gisement de puits', mapSats: 'Puits', mapRate: 'Débit',
    mapAdd: 'Ajouter à l’usine', mapAddWell: 'Ajouter les puits', mapGoto: 'Voir dans l’usine', mapUnlink: 'Délier', mapUsed: 'UTILISÉ', mapUsedOther: 'AUTRE USINE', mapUsedBy: 'Utilisé par', mapOpenFac: 'Ouvrir cette usine', mapOpened: 'Usine ouverte :', mapAdded: 'ajouté(s) à l’usine', mapMulti: 'filon(s) sélectionné(s)', mapGroup: 'Regrouper les filons identiques', mapGroupTip: 'Même ressource, même pureté : une seule machine avec le nombre de foreuses correspondant', mapAddSel: 'Ajouter à l’usine', mapClearSel: 'Vider', mapMachines: 'machine(s)', mapUsedSkip: 'déjà utilisé(s), ignoré(s)',
    balLimit: 'Calé sur', balUp: 'élément(s) en amont mis à jour', balLine: 'élément(s) de la ligne mis à jour', lockTip: 'Une machine par filon : nombre verrouillé, seul le cadencement change', lockHelp: 'Lié à des filons : le nombre de machines est verrouillé, les recalculs ajustent le cadencement.', capHit: 'Filons au maximum (250 %)', wantTip: 'Tape la quantité voulue : toute la ligne de production se met à jour', wantHelp: 'Modifie une quantité : les machines en amont et en aval se recalculent.', balDn: 'élément(s) mis à jour jusqu’au produit final', balNothing: 'Aucune connexion pour caler cette machine.', balSrc: 'sources augmentées', split: 'Répartition', splitMax: 'Débit maximum (/min)', splitMaxShort: 'Max', splitAuto: 'Auto', splitAllAuto: 'Tout en auto', splitTo: 'Vers', splitHelp: 'En auto, la sortie est partagée comme un répartiteur : à parts égales, chaque machine prend ce dont elle a besoin et le reste passe aux autres. Fixe un maximum pour réserver ou limiter un débit.', boosts: 'Améliorations', noBoost: 'Aucun fragment ni Somersloop', slugsEq: 'Soit en limaces :', mapShowOn: 'Voir sur la carte', mapNoData: 'Les données des filons n’ont pas pu être chargées. Recharge la page sans cache (Cmd + Maj + R).', mapOcNote: 'à 250 % (plafonné par le convoyeur Mk.6)',
    mapHelp: 'Clique un filon pour l’ajouter à ton usine avec sa pureté. Maj + clic ou Maj + glisser pour en sélectionner plusieurs et les ajouter d’un coup, regroupés par ressource et pureté. Les filons déjà utilisés sont entourés d’orange. Glisser pour déplacer, molette ou pincer pour zoomer, double-clic pour zoomer, M pour changer de vue.',
    problems: 'Problèmes', cascade: 'machine(s) ralentie(s) en aval', noProblem: 'Aucun problème détecté', starved: 'Manque', missing: 'manque', surplusBlocked: 'Surplus bloqué',
    overBelt: 'Débit au-delà du convoyeur Mk.6', overPipe: 'Débit au-delà du tuyau Mk.2',
    resources: 'Ressources brutes', products: 'Production finale', machines: 'Machines', buildCost: 'Coût de construction',
    sinkPts: 'Points de sink', perMin: '/min', none: 'Aucune', noneM: 'Aucun',
    emptyTitle: 'Usine vide', emptyText: 'Lance le planificateur pour générer une chaîne de production complète, ou ajoute des machines à la main.',
    openPlanner: 'Planifier une production', addMachine: 'Ajouter une machine',
    searchRecipe: 'Rechercher une recette, un objet, une machine…', source: 'Source', sink: 'Sortie', surplus: 'Surplus',
    sourceOf: 'Source de', sinkOf: 'Sortie de', alt: 'ALT',
    recipe: 'Recette', machine: 'Machine', count: 'Nombre de machines', clock: 'Cadencement (%)', sloops: 'Somersloops',
    variant: 'Modèle', purity: 'Pureté', rate: 'Débit (/min)', target: 'Objectif (/min, facultatif)', item: 'Objet',
    inputs: 'Entrées', outputs: 'Sorties', round: 'Arrondir', balanceDown: 'Caler sur la demande', balanceUp: 'Caler sur l’apport',
    del: 'Supprimer', dup: 'Dupliquer', selected: 'éléments sélectionnés', efficiency: 'Efficacité', received: 'reçu',
    edge: 'Connexion', flow: 'Débit', belt: 'Convoyeur conseillé', pipe: 'Tuyau conseillé',
    plRecipe: 'Recette', plAuto: 'Auto', plRecipeTip: 'Recette utilisée pour produire cet objectif (Auto = meilleur choix parmi les recettes autorisées)',
    plTitle: 'Planificateur automatique', plTargets: 'Objectifs de production', plAddTarget: 'Ajouter un objectif',
    plAvail: 'Entrées déjà disponibles', plAvailHelp: 'Objets que tu livres déjà à cette usine (gratuits jusqu’au débit indiqué).',
    plAddAvail: 'Ajouter une entrée', plAlts: 'Recettes alternatives débloquées', all: 'Toutes', noneBtn: 'Aucune',
    plOptions: 'Options', plConv: 'Autoriser la conversion de minerais (Convertisseur)', plFicsmas: 'Inclure les recettes FICSMAS',
    plExtract: 'Placer des extracteurs plutôt que des sources', plMiner: 'Foreuse', plRound: 'Arrondir le nombre de machines',
    plGoal: 'Optimiser pour', plGoalRes: 'Moins de ressources', plGoalMach: 'Moins de machines', plGoalPow: 'Moins d’énergie',
    plCompute: 'Calculer', plPlace: 'Placer dans l’éditeur', plReplace: 'Remplacer l’usine actuelle', plAppend: 'Ajouter à côté',
    plNoTarget: 'Ajoute au moins un objectif.', plInfeasible: 'Impossible de produire cet objectif avec les recettes autorisées.',
    plResult: 'Résultat', plImport: 'à importer (recette alternative manquante ?)', itemPh: 'Objet…', searchAlt: 'Filtrer les recettes…', cancel: 'Annuler', close: 'Fermer',
    confirmNew: 'Effacer l’usine actuelle ?', imported: 'Usine importée', badFile: 'Fichier invalide', copied: 'copié(s)',
    helpTitle: 'Aide et raccourcis',
    h: [['Double-clic / Tab', 'Ajouter une machine à la position de la souris'], ['Glisser depuis un port', 'Connecter ; relâcher dans le vide propose les recettes compatibles'],
      ['Glisser sur le fond', 'Sélection rectangulaire (Maj pour ajouter)'], ['Clic droit / molette / Espace + glisser', 'Déplacer la vue'],
      ['Ctrl + molette / pincer', 'Zoom'], ['Suppr', 'Supprimer la sélection'], ['Ctrl Z / Ctrl Maj Z', 'Annuler / Rétablir'],
      ['Ctrl C / X / V / D', 'Copier / Couper / Coller / Dupliquer'], ['Ctrl A', 'Tout sélectionner'], ['F', 'Ajuster la vue'], ['R', 'Arrondir la sélection'],
      ['P', 'Ouvrir le planificateur'], ['G', 'Magnétisme de grille'], ['M', 'Basculer Usine / Carte'], ['N', 'Calculette']],
    calc: 'Calculette', calcPh: 'ex. 2 × (45 + 30) / 60', calcErr: 'Calcul invalide', calcCopied: 'Résultat copié', calcHist: 'Historique', calcClear: 'Effacer', calcHelp: 'Entrée : garder le résultat · ↑ : reprendre le dernier · Échap : fermer',
    helpLegend: 'Port rouge : entrée en manque. Halo jaune : sortie qui bloque (surplus). Pointillés rouges : convoyeur insuffisant. Le pourcentage rouge sur une machine indique son efficacité réelle, propagée le long de la chaîne.',
  },
  en: {
    planner: 'Planner', add: 'Add', addTip: 'Add a machine', undo: 'Undo', redo: 'Redo',
    roundTip: 'Round machine counts (adjust clock)', fit: 'Fit view', snap: 'Snap to grid', newTip: 'New factory', facTip: 'My factories', facDefault: 'New factory', facCreated: 'Factory created', facRename: 'Factory name', facCopy: 'copy', facDelete: 'Delete factory', facList: 'My factories', facNodes: 'items', facRenameTip: 'Rename', facDupTip: 'Duplicate', facDelTip: 'Delete', facNew: 'New factory', saveFull: 'Browser storage full: export some factories, then delete them', 
    install: 'Install', installTip: 'Install Factory Planner as an app (own window, works offline)', installed: 'Factory Planner is installed', export: 'Export (.json)', import: 'Import (.json)', help: 'Help & shortcuts',
    summary: 'Factory summary', power: 'Power', consumed: 'Consumed', produced: 'Produced', net: 'Net balance', peak: 'peak',
    vFactory: 'Factory', vMap: 'Map', mapTitle: 'Resource map', mapShow: 'Show', mapAll: 'All', mapFree: 'Free', mapUsedOnly: 'Used',
    mapNode: 'Node', mapGeyser: 'Geyser', mapSat: 'Resource well', mapWell: 'Well site', mapSats: 'Wells', mapRate: 'Rate',
    mapAdd: 'Add to factory', mapAddWell: 'Add the wells', mapGoto: 'Show in factory', mapUnlink: 'Unlink', mapUsed: 'USED', mapUsedOther: 'OTHER FACTORY', mapUsedBy: 'Used by', mapOpenFac: 'Open this factory', mapOpened: 'Opened factory:', mapAdded: 'added to the factory', mapMulti: 'node(s) selected', mapGroup: 'Group identical nodes', mapGroupTip: 'Same resource, same purity: one machine with the matching number of extractors', mapAddSel: 'Add to factory', mapClearSel: 'Clear', mapMachines: 'machine(s)', mapUsedSkip: 'already in use, skipped',
    balLimit: 'Matched to', balUp: 'upstream item(s) updated', balLine: 'item(s) in the line updated', lockTip: 'One machine per node: count is locked, only the clock changes', lockHelp: 'Linked to resource nodes: the machine count is locked, recalculations adjust the clock.', capHit: 'Nodes maxed out (250%)', wantTip: 'Type the rate you want: the whole production line updates', wantHelp: 'Change a rate: upstream and downstream machines are recalculated.', balDn: 'item(s) updated down to the final product', balNothing: 'No connection to match this machine to.', balSrc: 'sources raised', split: 'Split', splitMax: 'Maximum rate (/min)', splitMaxShort: 'Max', splitAuto: 'Auto', splitAllAuto: 'All auto', splitTo: 'To', splitHelp: 'In auto, the output is shared like a splitter: evenly, each machine takes what it needs and the rest goes to the others. Set a maximum to reserve or cap a flow.', boosts: 'Boosts', noBoost: 'No shards or Somersloops', slugsEq: 'In slugs:', mapShowOn: 'Show on map', mapNoData: 'Node data could not be loaded. Reload the page without cache (Cmd + Shift + R).', mapOcNote: 'at 250% (capped by Mk.6 belt)',
    mapHelp: 'Click a node to add it to your factory with its purity. Shift + click or Shift + drag to select several and add them at once, grouped by resource and purity. Nodes already in use are ringed in orange. Drag to pan, wheel or pinch to zoom, double-click to zoom in, M to switch view.',
    problems: 'Problems', cascade: 'machine(s) slowed down downstream', noProblem: 'No problem detected', starved: 'Shortage', missing: 'missing', surplusBlocked: 'Backed-up surplus',
    overBelt: 'Flow exceeds Mk.6 belt', overPipe: 'Flow exceeds Mk.2 pipe',
    resources: 'Raw resources', products: 'Final output', machines: 'Machines', buildCost: 'Build cost',
    sinkPts: 'Sink points', perMin: '/min', none: 'None', noneM: 'None',
    emptyTitle: 'Empty factory', emptyText: 'Open the planner to generate a full production chain, or add machines by hand.',
    openPlanner: 'Plan a production', addMachine: 'Add a machine',
    searchRecipe: 'Search a recipe, item or machine…', source: 'Source', sink: 'Output', surplus: 'Surplus',
    sourceOf: 'Source of', sinkOf: 'Output of', alt: 'ALT',
    recipe: 'Recipe', machine: 'Machine', count: 'Machine count', clock: 'Clock speed (%)', sloops: 'Somersloops',
    variant: 'Model', purity: 'Purity', rate: 'Rate (/min)', target: 'Target (/min, optional)', item: 'Item',
    inputs: 'Inputs', outputs: 'Outputs', round: 'Round', balanceDown: 'Match demand', balanceUp: 'Match supply',
    del: 'Delete', dup: 'Duplicate', selected: 'items selected', efficiency: 'Efficiency', received: 'received',
    edge: 'Connection', flow: 'Flow', belt: 'Suggested belt', pipe: 'Suggested pipe',
    plRecipe: 'Recipe', plAuto: 'Auto', plRecipeTip: 'Recipe used to make this target (Auto = best choice among allowed recipes)',
    plTitle: 'Automatic planner', plTargets: 'Production targets', plAddTarget: 'Add a target',
    plAvail: 'Inputs already available', plAvailHelp: 'Items you already deliver to this factory (free up to the given rate).',
    plAddAvail: 'Add an input', plAlts: 'Unlocked alternate recipes', all: 'All', noneBtn: 'None',
    plOptions: 'Options', plConv: 'Allow ore conversion (Converter)', plFicsmas: 'Include FICSMAS recipes',
    plExtract: 'Place extractors instead of sources', plMiner: 'Miner', plRound: 'Round machine counts',
    plGoal: 'Optimize for', plGoalRes: 'Fewer resources', plGoalMach: 'Fewer machines', plGoalPow: 'Less power',
    plCompute: 'Compute', plPlace: 'Place in editor', plReplace: 'Replace current factory', plAppend: 'Add alongside',
    plNoTarget: 'Add at least one target.', plInfeasible: 'This target cannot be produced with the allowed recipes.',
    plResult: 'Result', plImport: 'to import (missing alternate recipe?)', itemPh: 'Item…', searchAlt: 'Filter recipes…', cancel: 'Cancel', close: 'Close',
    confirmNew: 'Clear the current factory?', imported: 'Factory imported', badFile: 'Invalid file', copied: 'copied',
    helpTitle: 'Help & shortcuts',
    h: [['Double-click / Tab', 'Add a machine at the mouse position'], ['Drag from a port', 'Connect; drop on empty space to get matching recipes'],
      ['Drag on background', 'Box select (Shift to add)'], ['Right / middle click / Space + drag', 'Pan'],
      ['Ctrl + wheel / pinch', 'Zoom'], ['Delete', 'Delete selection'], ['Ctrl Z / Ctrl Shift Z', 'Undo / Redo'],
      ['Ctrl C / X / V / D', 'Copy / Cut / Paste / Duplicate'], ['Ctrl A', 'Select all'], ['F', 'Fit view'], ['R', 'Round selection'],
      ['P', 'Open the planner'], ['G', 'Snap to grid'], ['M', 'Switch Factory / Map'], ['N', 'Calculator']],
    calc: 'Calculator', calcPh: 'e.g. 2 × (45 + 30) / 60', calcErr: 'Invalid expression', calcCopied: 'Result copied', calcHist: 'History', calcClear: 'Clear', calcHelp: 'Enter: keep the result · ↑: reuse the last one · Esc: close',
    helpLegend: 'Red port: starved input. Yellow halo: output backing up (surplus). Red dashes: undersupplied link. The red percentage on a machine is its real efficiency, propagated down the chain.',
  }
};
let lang = localStorage.getItem('fp.lang') || ((navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en');
const t = k => (UI[lang][k] ?? UI.en[k] ?? k);
const tn = n => (TR[n] && TR[n][lang]) || n;
const icon = n => 'icons/' + String(n).replace(/ /g, '_') + '.png';
const img = (n, cls = '') => `<img src="${icon(n)}" alt="" class="${cls}" onerror="this.style.visibility='hidden'">`;
let NF, NF0;
function setFormatters() {
  NF = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 });
  NF0 = new Intl.NumberFormat(lang, { maximumFractionDigits: 0 });
}
setFormatters();
const fmt = v => { if (!isFinite(v)) return '∞'; const a = Math.abs(v); if (a > 0 && a < 0.01) return NF.format(+v.toPrecision(2)); return a >= 1000 ? NF0.format(v) : NF.format(v); };
const fmtMW = v => { const a = Math.abs(v); return a >= 10000 ? NF.format(v / 1000) + ' GW' : fmt(v) + ' MW'; };

/* =====================================================================
   GAME DATA
   ===================================================================== */
const PARTS = {}; G.Parts.forEach(p => PARTS[p.Name] = p);
const MACH = {}; G.Machines.forEach(m => MACH[m.Name] = m);
const MULTI = {}; G.MultiMachines.forEach(m => MULTI[m.Name] = m);
const RECIPES = {};
const PRODUCERS = {}, CONSUMERS = {};
G.Recipes.forEach(r => {
  r.batch = frac(r.BatchTime) || 0;
  const per = r.batch > 0 ? 60 / r.batch : 0;
  r.ins = r.Parts.filter(p => frac(p.Amount) < 0).map(p => ({ item: p.Part, rate: -frac(p.Amount) * per }));
  r.outs = r.Parts.filter(p => frac(p.Amount) > 0).map(p => ({ item: p.Part, rate: frac(p.Amount) * per }));
  r.main = (r.outs[0] || r.ins[0] || {}).item || r.Machine;
  RECIPES[r.Name] = r;
  r.outs.forEach(o => (PRODUCERS[o.item] ||= []).push(r));
  r.ins.forEach(o => (CONSUMERS[o.item] ||= []).push(r));
});
const RECIPE_LIST = G.Recipes;
const ITEMS = [...new Set([...G.Parts.map(p => p.Name), ...Object.keys(PRODUCERS), ...Object.keys(CONSUMERS)])];
const isFluid = it => !!(PARTS[it] && PARTS[it].Fluid);
const EXTRACT = new Set(['Miner', 'Oil Extractor', 'Water Extractor', 'Resource Well Extractor']);
const RAW = new Set(RECIPE_LIST.filter(r => EXTRACT.has(r.Machine)).flatMap(r => r.outs.map(o => o.item)));
const RAW_LIMIT = { 'Iron Ore': 92100, 'Copper Ore': 36900, 'Limestone': 69900, 'Coal': 42300, 'Caterium Ore': 15000, 'Raw Quartz': 13500,
  'Sulfur': 10800, 'Bauxite': 12300, 'Uranium': 2100, 'Crude Oil': 12600, 'Nitrogen Gas': 12000, 'SAM': 10200 };
const EXTRACT_RECIPE = { 'Water': 'Water', 'Crude Oil': 'Crude Oil', 'Nitrogen Gas': 'Nitrogen Gas' };
const BELTS = [60, 120, 270, 480, 780, 1200], PIPES = [300, 600];
const machPower = m => frac(m && m.AveragePower);
const isGenRecipe = r => { const m = MACH[r.Machine]; return (machPower(m) > 0) || !!(m && m.BasePower) || r.Machine === 'Geothermal Generator'; };

function machineInfo(n) {
  const r = RECIPES[n.recipe]; const mm = MULTI[r.Machine];
  let mach = MACH[r.Machine], pr = 1, pwr = 1, variant = null, cap = null;
  if (mm) {
    if (mm.Machines) { variant = mm.Machines.find(x => x.Name === n.variant) || mm.Machines.find(x => x.Default) || mm.Machines[0]; mach = MACH[variant.Name]; pr *= frac(variant.PartsRatio) || 1; }
    if (mm.Capacities) { cap = mm.Capacities.find(x => x.Name === n.purity) || mm.Capacities.find(x => x.Default) || mm.Capacities[0]; pr *= frac(cap.PartsRatio) || 1; pwr *= frac(cap.PowerRatio) || 1; }
  }
  return { r, mm, mach: mach || {}, machName: mach ? mach.Name : r.Machine, pr, pwr, variant, cap };
}
const purCls = name => ({ Impure: 'imp', Normal: 'norm', Pure: 'pure' }[name] || 'x');
function maxSloops(n) { const mi = machineInfo(n); return mi.mach.MaxProductionShards || 0; }
/* per-machine-at-100% output rate of a recipe node's first output (no sloop) */
function nodeRates(n) {
  if (n.type === 'source') return { ins: [], outs: [{ item: n.item, rate: +n.rate || 0 }] };
  if (n.type === 'sink') return { ins: [{ item: n.item, rate: n.target ? +n.target : 0 }], outs: [] };
  const mi = machineInfo(n);
  const k = n.count * n.clock * mi.pr;
  const sl = 1 + (n.sloops || 0) * (frac(mi.mach.ProductionShardMultiplier) || 0);
  return { ins: mi.r.ins.map(i => ({ item: i.item, rate: i.rate * k })), outs: mi.r.outs.map(o => ({ item: o.item, rate: o.rate * k * sl })) };
}
function nodePower(n) {
  if (n.type !== 'recipe') return 0;
  const mi = machineInfo(n); const m = mi.mach;
  let base = frac(mi.r.AveragePower); if (base == null) base = frac(m.AveragePower); if (base == null) base = frac(m.BasePower) || 0;
  const exp = frac(m.OverclockPowerExponent) ?? 1;
  const sl = 1 + (n.sloops || 0) * (frac(m.ProductionShardMultiplier) || 0);
  const slE = frac(m.ProductionShardPowerExponent) ?? 2;
  return base * n.count * Math.pow(n.clock, exp) * Math.pow(sl, slE) * mi.pwr;
}
const nodeTitle = n => n.type === 'recipe' ? tn(n.recipe) : n.type === 'source' ? tn(n.item) : tn(n.item);
const nodeIcon = n => n.type === 'recipe' ? machineInfo(n).machName : n.item;

/* =====================================================================
   STATE / HISTORY / STORAGE
   ===================================================================== */
/* several saved factories: fp.factories = { cur, list:[{id,name,t}] }, fp.f.<id> = state */
let FAC = (() => { try { const o = JSON.parse(localStorage.getItem('fp.factories')); if (o && Array.isArray(o.list) && o.list.length) return o; } catch (e) {} return null; })();
if (!FAC) {
  const id = 'f' + Date.now().toString(36);
  FAC = { cur: id, list: [{ id, name: (localStorage.getItem('fp.lang') || (navigator.language || 'fr').slice(0, 2)) === 'en' ? 'My factory' : 'Mon usine', t: Date.now() }] };
  const old = localStorage.getItem('fp.state'); if (old) localStorage.setItem('fp.f.' + id, old);
  localStorage.setItem('fp.factories', JSON.stringify(FAC));
}
if (!FAC.list.some(f => f.id === FAC.cur)) FAC.cur = FAC.list[0].id;
let S = load() || blank();
let sel = new Set(), selEdge = null, snap = localStorage.getItem('fp.snap') !== '0';
const hist = [], future = [];
function blank() { return { nodes: [], edges: [], nextId: 1, view: { x: 80, y: 60, z: 1 } }; }
function load(id = FAC.cur) { try { const s = JSON.parse(localStorage.getItem('fp.f.' + id)); if (s && Array.isArray(s.nodes)) return sanitize(s); } catch (e) {} return null; }
function sanitize(s) {
  s.nodes = s.nodes.filter(n => n.type !== 'recipe' || RECIPES[n.recipe]);
  const ids = new Set(s.nodes.map(n => n.id));
  s.edges = (s.edges || []).filter(e => ids.has(e.from) && ids.has(e.to));
  s.view ||= { x: 80, y: 60, z: 1 }; s.nextId ||= 1 + s.nodes.length + s.edges.length;
  return s;
}
let saveT;
function saveNow() {
  clearTimeout(saveT); saveT = null;
  try { localStorage.setItem('fp.f.' + FAC.cur, JSON.stringify(S)); const f = FAC.list.find(f => f.id === FAC.cur); if (f) f.t = Date.now(); saveFac(); }
  catch (e) { toast(t('saveFull')); }
}
function save() { clearTimeout(saveT); saveT = setTimeout(saveNow, 250); }
const saveFac = () => { localStorage.setItem('fp.factories', JSON.stringify(FAC)); if (typeof OTHER !== 'undefined' && OTHER && OTHER.n !== FAC.list.length) OTHER = null; };
addEventListener('beforeunload', () => { if (saveT) saveNow(); });
const snapshot = () => JSON.stringify({ nodes: S.nodes, edges: S.edges, nextId: S.nextId });
function commit() { hist.push(snapshot()); if (hist.length > 150) hist.shift(); future.length = 0; }
function restore(json) { const o = JSON.parse(json); S.nodes = o.nodes; S.edges = o.edges; S.nextId = o.nextId; sel = new Set([...sel].filter(id => S.nodes.some(n => n.id === id))); selEdge = null; render(); }
function undo() { if (!hist.length) return; future.push(snapshot()); restore(hist.pop()); }
function redo() { if (!future.length) return; hist.push(snapshot()); restore(future.pop()); }
const uid = p => p + (S.nextId++);
const byId = id => S.nodes.find(n => n.id === id);

function makeRecipeNode(recipe, x, y, extra = {}) {
  const r = RECIPES[recipe]; const mm = MULTI[r.Machine];
  const n = { id: uid('n'), type: 'recipe', recipe, x, y, count: 1, clock: 1, sloops: 0 };
  if (mm && mm.Machines) n.variant = (mm.Machines.find(m => m.Default) || mm.Machines[0]).Name;
  if (mm && mm.Capacities) n.purity = (mm.Capacities.find(c => c.Default) || mm.Capacities[0]).Name;
  return Object.assign(n, extra);
}

/* =====================================================================
   FLOW SOLVER (editor): propagates shortages through the graph
   ===================================================================== */
let F = { ports: {}, edges: {}, nodes: {} };
function solveFlows() {
  const ports = {}, nodeF = {}, nodeR = {};
  for (const n of S.nodes) {
    const R = nodeRates(n); nodeR[n.id] = R; nodeF[n.id] = 1;
    R.ins.forEach((p, i) => ports[n.id + '<' + p.item] = { n, item: p.item, dir: 'in', base: p.rate, i, sink: n.type === 'sink', conn: false, sat: 1, recv: 0, edges: [] });
    R.outs.forEach((p, i) => ports[n.id + '>' + p.item] = { n, item: p.item, dir: 'out', base: p.rate, i, conn: false, flow: 0, used: 0, surplus: 0, edges: [] });
  }
  const E = [];
  for (const e of S.edges) {
    const a = ports[e.from + '>' + e.item], b = ports[e.to + '<' + e.item];
    if (!a || !b) continue;
    const ed = { e, P: a, C: b, flow: 0, limit: e.limit > 0 ? +e.limit : null };
    a.conn = b.conn = true; a.edges.push(ed); b.edges.push(ed); E.push(ed);
  }
  const outPorts = Object.values(ports).filter(p => p.dir === 'out' && p.edges.length);
  const inPorts = Object.values(ports).filter(p => p.dir === 'in');
  // Split one producer port's output over its connections:
  // 1) connections with a max rate get up to that rate, 2) the rest is shared like a splitter
  // (even split, capped by what each consumer still needs, leftovers passed on), 3) outputs/sinks take what is left.
  const distribute = P => {
    let left = P.flow;
    const need = ed => ed.C.sink ? Infinity : Math.max(0, ed.C.base - (ed.C.recv - ed.flow));
    const set = (ed, v) => { ed.C.recv += v - ed.flow; ed.flow = v; };
    const fixed = P.edges.filter(ed => ed.limit != null), auto = P.edges.filter(ed => ed.limit == null && !ed.C.sink), sinks = P.edges.filter(ed => ed.limit == null && ed.C.sink);
    for (const ed of fixed) { const v = Math.min(ed.limit, ed.C.sink ? Infinity : need(ed), left); set(ed, v); left -= v; }
    let pool = auto.map(ed => ({ ed, n: need(ed) })).sort((a, b) => a.n - b.n);
    pool.forEach(x => set(x.ed, 0));
    while (pool.length) {
      const share = left / pool.length;
      if (pool[0].n <= share + 1e-12) { const x = pool.shift(); set(x.ed, x.n); left -= x.n; }
      else { pool.forEach(x => set(x.ed, share)); left = 0; pool = []; }
    }
    sinks.forEach(ed => { const v = sinks.length ? left / sinks.length : 0; set(ed, v); });
    if (sinks.length) left = 0;
    P.used = P.flow - left; P.surplus = left;
  };
  for (let outer = 0; outer < 120; outer++) {
    for (const P of outPorts) P.flow = P.base * nodeF[P.n.id];
    for (let sweep = 0; sweep < 25; sweep++) {
      let ch = 0;
      for (const P of outPorts) { const before = P.edges.map(ed => ed.flow); distribute(P); P.edges.forEach((ed, i) => ch = Math.max(ch, Math.abs(ed.flow - before[i]))); }
      if (ch < 1e-9) break;
    }
    for (const p of inPorts) p.sat = p.sink || p.base <= 1e-12 ? 1 : Math.min(1, p.recv / p.base);
    let delta = 0;
    for (const n of S.nodes) {
      if (n.type !== 'recipe') continue;
      let f = 1; for (const p of nodeR[n.id].ins) { const pp = ports[n.id + '<' + p.item]; if (pp.base > 1e-12) f = Math.min(f, pp.sat); }
      // damped update so loops settle
      const nf = outer < 60 ? f : (f + nodeF[n.id]) / 2;
      delta = Math.max(delta, Math.abs(nf - nodeF[n.id])); nodeF[n.id] = nf;
    }
    if (delta < 1e-9) break;
  }
  for (const k in ports) { const p = ports[k]; if (p.dir === 'out' && !p.conn) { p.flow = p.base * nodeF[p.n.id]; p.used = 0; p.surplus = 0; p.free = p.flow; } }
  const out = {};
  for (const ed of E) out[ed.e.id] = { flow: ed.flow, starve: !ed.C.sink && ed.C.sat < 0.9999, limit: ed.limit };
  F = { ports, edges: out, nodeF, nodeR };
}

/* =====================================================================
   RENDER
   ===================================================================== */
const W = 250, HEAD = 46, ROW = 26;
const canvas = $('#canvas'), world = $('#world'), nodesEl = $('#nodes'), edgesEl = $('#edges');
const nodeRows = n => { const R = F.nodeR[n.id] || nodeRates(n); return Math.max(R.ins.length, R.outs.length, 1); };
const portPos = (n, dir, i) => ({ x: n.x + (dir === 'in' ? 0 : W), y: n.y + 1 + HEAD + 4 + i * ROW + ROW / 2 });

function applyView() {
  const v = S.view;
  world.style.transform = `translate(${v.x}px,${v.y}px) scale(${v.z})`;
  const g1 = 20 * v.z, g2 = 100 * v.z;
  canvas.style.backgroundSize = `${g2}px ${g2}px,${g2}px ${g2}px,${g1}px ${g1}px,${g1}px ${g1}px`;
  canvas.style.backgroundPosition = `${v.x}px ${v.y}px`;
  $('#zoomInfo').textContent = Math.round(v.z * 100) + ' %';
}

function rateHTML(v, bad) { return `<span class="r${bad ? ' bad' : ''}">${fmt(v)}<small>${t('perMin')}</small></span>`; }

function nodeHTML(n) {
  const R = F.nodeR[n.id]; const f = F.nodeF[n.id] ?? 1; const rows = nodeRows(n);
  let cls = 'node ' + n.type + (sel.has(n.id) ? ' sel' : '');
  let head = '', foot = '';
  if (n.type === 'recipe') {
    const mi = machineInfo(n); const r = mi.r;
    if (f < 0.9999) cls += ' starved';
    const clk = Math.round(n.clock * 10000) / 100;
    let sub = `${fmt(n.count)} × ${tn(mi.machName)}`;
    const purTag = (mi.cap && mi.mm.Capacities.length > 1) ? ` · <span class="pur-txt pur-${purCls(mi.cap.Name)}">${esc(tn(mi.cap.Name))}</span>` : '';
    head = `${img(mi.machName)}<div class="tt"><div class="nm">${r.Alternate ? `<span class="alt">${t('alt')}</span>` : ''}${esc(tn(r.Name))}</div><div class="sb">${esc(sub)}${purTag}</div></div>${f < 0.9999 ? `<span class="eff">${Math.round(f * 100)} %</span>` : ''}`;
    const p = nodePower(n);
    foot = `<div class="nf"><img src="ui/clockspeed.png" class="inv" alt="">${NF.format(clk)} %${n.sloops ? ` <img src="ui/somersloop.png" alt=""> ${n.sloops}` : ''}<span class="pw${p > 0 ? ' gen' : ''}">${p ? (p > 0 ? '+' : '−') + fmtMW(Math.abs(p * (p > 0 ? f : 1))) : ''}</span></div>`;
  } else if (n.type === 'source') {
    head = `${img(n.item)}<div class="tt"><div class="nm">${esc(tn(n.item))}</div><div class="sb">${t('source')}</div></div>`;
  } else {
    if (n.kind === 'surplus') cls += ' surplus';
    head = `${img(n.item)}<div class="tt"><div class="nm">${esc(tn(n.item))}</div><div class="sb">${n.kind === 'surplus' ? t('surplus') : t('sink')}</div></div>`;
  }
  const portsHtml = [], inRows = [], outRows = [];
  R.ins.forEach((p, i) => {
    const P = F.ports[n.id + '<' + p.item];
    const starve = P && !P.sink && P.sat < 0.9999 && P.base > 1e-12;
    let txt;
    if (n.type === 'sink') txt = n.target ? `<span class="r${P.recv < n.target - 1e-6 ? ' bad' : ''}">${fmt(P.recv)}<small> / ${fmt(+n.target)}</small></span>` : rateHTML(P.recv);
    else txt = rateHTML(p.rate, starve);
    inRows.push(`<div class="row">${img(p.item)}${txt}</div>`);
    portsHtml.push(`<div class="port${isFluid(p.item) ? ' fluid' : ''}${P && P.conn ? ' on' : ''}${starve ? ' starve' : ''}" data-port="${n.id}|in|${esc(p.item)}" style="left:-1px;top:${HEAD + 4 + i * ROW + ROW / 2}px"></div>`);
  });
  R.outs.forEach((p, i) => {
    const P = F.ports[n.id + '>' + p.item];
    const sur = P && P.conn && P.surplus > 1e-6;
    outRows.push(`<div class="row">${rateHTML(P ? P.flow : p.rate)}${img(p.item)}</div>`);
    portsHtml.push(`<div class="port${isFluid(p.item) ? ' fluid' : ''}${P && P.conn ? ' on' : ''}${sur ? ' surplus' : ''}" data-port="${n.id}|out|${esc(p.item)}" style="left:${W - 1}px;top:${HEAD + 4 + i * ROW + ROW / 2}px"></div>`);
  });
  if (n.type === 'sink' && n.kind !== 'surplus' && false) {}
  return `<div class="${cls}" data-id="${n.id}" style="left:${n.x}px;top:${n.y}px">
    <div class="nh">${head}</div>
    <div class="rows" style="height:${rows * ROW + 8}px"><div class="col in">${inRows.join('')}</div><div class="col out">${outRows.join('')}</div></div>
    ${foot}${portsHtml.join('')}</div>`;
}

function edgePath(a, b) {
  const dx = Math.max(50, Math.abs(b.x - a.x) * 0.5);
  return `M${a.x},${a.y} C${a.x + dx},${a.y} ${b.x - dx},${b.y} ${b.x},${b.y}`;
}
function beltLabel(item, flow) {
  const tiers = isFluid(item) ? PIPES : BELTS;
  const i = tiers.findIndex(c => flow <= c + 1e-6);
  return i < 0 ? { txt: '>Mk.' + tiers.length, over: true } : { txt: 'Mk.' + (i + 1), over: false };
}
function renderEdges() {
  const parts = [];
  for (const e of S.edges) {
    const a = byId(e.from), b = byId(e.to); if (!a || !b) continue;
    const Pa = F.ports[e.from + '>' + e.item], Pb = F.ports[e.to + '<' + e.item]; if (!Pa || !Pb) continue;
    const p1 = portPos(a, 'out', Pa.i), p2 = portPos(b, 'in', Pb.i);
    const ef = F.edges[e.id] || { flow: 0 };
    const d = edgePath(p1, p2);
    const kind = isFluid(e.item) ? 'fluid' : 'solid';
    parts.push(`<path class="edge ${kind}${ef.starve ? ' starve' : ''}${selEdge === e.id ? ' sel' : ''}" d="${d}"/>`);
    parts.push(`<path class="edge-hit" data-edge="${e.id}" d="${d}"/>`);
    const bl = beltLabel(e.item, ef.flow);
    const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2 - 6;
    parts.push(`<text class="elab" x="${mx}" y="${my}" text-anchor="middle">${fmt(ef.flow)}<tspan class="${bl.over ? 'over' : 'mk'}"> · ${bl.txt}</tspan>${ef.limit ? `<tspan class="lim"> · max ${fmt(ef.limit)}</tspan>` : ''}</text>`);
  }
  if (drag && drag.kind === 'wire') parts.push(`<path class="edge ghost" d="${drag.dir === 'out' ? edgePath(drag.p, drag.m) : edgePath(drag.m, drag.p)}"/>`);
  edgesEl.innerHTML = parts.join('');
}

function render() {
  solveFlows();
  nodesEl.innerHTML = S.nodes.map(nodeHTML).join('');
  renderEdges();
  applyView();
  renderSummary();
  if (!mapMode) renderInspector();
  $('#empty').hidden = S.nodes.length > 0 || mapMode;
  $('[data-act=undo]').disabled = !hist.length;
  $('[data-act=redo]').disabled = !future.length;
  $('[data-act=snap]').classList.toggle('on', snap);
  save();
}
/* cheap update while dragging nodes */
function moveNodesDom(ids) {
  for (const id of ids) { const n = byId(id); const el = nodesEl.querySelector(`[data-id="${id}"]`); if (el) { el.style.left = n.x + 'px'; el.style.top = n.y + 'px'; } }
  renderEdges();
}

/* =====================================================================
   SUMMARY PANEL
   ===================================================================== */
function renderSummary() {
  let use = 0, made = 0;
  const raw = {}, final = {}, mach = {}, cost = {}, problems = []; let cascade = 0;
  const boost = { sloops: 0, shards: 0, sByM: {}, hByM: {} };
  for (const n of S.nodes) {
    const f = F.nodeF[n.id] ?? 1;
    if (n.type === 'recipe') {
      const p = nodePower(n); if (p < 0) use -= p; else made += p * f;
      const mi = machineInfo(n); const cnt = Math.ceil(n.count - 1e-9);
      mach[mi.machName] = (mach[mi.machName] || 0) + n.count;
      if (cnt > 0) {
        const sl = (n.sloops || 0) * cnt, sh = Math.min(3, Math.max(0, Math.ceil(((n.clock ?? 1) - 1) / 0.5 - 1e-9))) * cnt;
        if (sl) { boost.sloops += sl; boost.sByM[mi.machName] = (boost.sByM[mi.machName] || 0) + sl; }
        if (sh) { boost.shards += sh; boost.hByM[mi.machName] = (boost.hByM[mi.machName] || 0) + sh; }
      }
      (mi.mach.Cost || []).forEach(c => cost[c.Part] = (cost[c.Part] || 0) + frac(c.Amount) * cnt);
      if (EXTRACT.has(mi.r.Machine)) mi.r.outs.forEach(o => { const P = F.ports[n.id + '>' + o.item]; raw[o.item] = (raw[o.item] || 0) + P.flow; });
      if (f < 0.9999) {
        let root = false;
        F.nodeR[n.id].ins.forEach(p => { const P = F.ports[n.id + '<' + p.item]; if (!(P.sat < 0.9999 && P.base > 1e-12)) return;
          const ups = S.edges.filter(e => e.to === n.id && e.item === p.item).map(e => F.nodeF[e.from] ?? 1);
          if (ups.every(v => v >= 0.9999)) { root = true; problems.push({ type: 'bad', id: n.id, item: p.item, title: tn(n.recipe), txt: `${t('missing')} ${fmt(P.base - P.base * P.sat)} ${tn(p.item)}${t('perMin')}` }); } });
        if (!root) cascade++;
      }
    } else if (n.type === 'source') { raw[n.item] = (raw[n.item] || 0) + (+n.rate || 0); }
    else if (n.type === 'sink') {
      const P = F.ports[n.id + '<' + n.item]; final[n.item] = (final[n.item] || 0) + P.recv;
      if (n.target && P.recv < n.target - 1e-6) problems.push({ type: 'bad', id: n.id, item: n.item, title: tn(n.item), txt: `${t('missing')} ${fmt(n.target - P.recv)}${t('perMin')}` });
    }
    (F.nodeR[n.id]?.outs || []).forEach(o => {
      const P = F.ports[n.id + '>' + o.item];
      if (!P.conn && n.type !== 'source' && P.flow > 1e-9) final[o.item] = (final[o.item] || 0) + P.flow;
      if (P.conn && P.surplus > 1e-4 && n.type !== 'source') problems.push({ type: 'w', id: n.id, item: o.item, title: nodeTitle(n), txt: `${t('surplusBlocked')} : ${fmt(P.surplus)} ${tn(o.item)}${t('perMin')}` });
    });
  }
  for (const e of S.edges) {
    const ef = F.edges[e.id]; if (!ef) continue;
    if (beltLabel(e.item, ef.flow).over) problems.push({ type: 'w', id: e.to, item: e.item, title: tn(e.item), txt: `${isFluid(e.item) ? t('overPipe') : t('overBelt')} (${fmt(ef.flow)}${t('perMin')})` });
  }
  const pts = Object.entries(final).reduce((a, [k, v]) => a + v * ((PARTS[k] && PARTS[k].SinkPoints) || 0), 0);
  const list = (o, empty, cls = '') => {
    const e = Object.entries(o).filter(([, v]) => v > 1e-9).sort((a, b) => b[1] - a[1]);
    return e.length ? e.map(([k, v]) => `<div class="kv ${cls}">${img(k)}<span class="k">${esc(tn(k))}</span><span class="v">${fmt(v)}<small>${t('perMin')}</small></span></div>`).join('') : `<div class="empty-note">${empty}</div>`;
  };
  const machHtml = Object.entries(mach).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="kv">${img(k)}<span class="k">${esc(tn(k))}</span><span class="v">${fmt(v)} <small>(${Math.ceil(v - 1e-9)})</small></span></div>`).join('') || `<div class="empty-note">${t('noneM')}</div>`;
  const costHtml = Object.entries(cost).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="kv">${img(k)}<span class="k">${esc(tn(k))}</span><span class="v">${fmt(v)}</span></div>`).join('') || `<div class="empty-note">${t('none')}</div>`;
  const probHtml = problems.length ? problems.slice(0, 40).map((p, i) => `<div class="alert ${p.type === 'w' ? 'w' : ''}" data-focus="${p.id}">${img(p.item)}<span class="k">${esc(p.title)}<small>${esc(p.txt)}</small></span></div>`).join('') + (cascade ? `<div class="empty-note">+ ${cascade} ${t('cascade')}</div>` : '') : `<div class="empty-note ok">${t('noProblem')}</div>`;
  const byM = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="kv sub">${img(k)}<span class="k">${esc(tn(k))}</span><span class="v">${v}</span></div>`).join('');
  const boostHtml = boost.sloops || boost.shards ? `
    ${boost.shards ? `<div class="kv">${img('Power Shard')}<span class="k">${esc(tn('Power Shard'))}</span><span class="v">${boost.shards}</span></div>${byM(boost.hByM)}
      <div class="slugs">${t('slugsEq')}<span>${img('Blue Power Slug')}${boost.shards}</span><span>${img('Yellow Power Slug')}${Math.ceil(boost.shards / 2)}</span><span>${img('Purple Power Slug')}${Math.ceil(boost.shards / 5)}</span></div>` : ''}
    ${boost.sloops ? `<div class="kv">${img('Somersloop')}<span class="k">${esc(tn('Somersloop'))}</span><span class="v">${boost.sloops}</span></div>${byM(boost.sByM)}` : ''}` : `<div class="empty-note">${t('noBoost')}</div>`;
  const net = made - use;
  $('#summary').innerHTML = `
    <div class="ptitle">${t('summary')}</div>
    <div class="sec"><h3>${t('power')}</h3><div class="power">
      <div class="cell"><div class="lab">${t('consumed')}</div><div class="num">${fmtMW(use).replace(/ (MW|GW)/, '<small>$1</small>')}</div></div>
      <div class="cell"><div class="lab">${t('produced')}</div><div class="num ok">${fmtMW(made).replace(/ (MW|GW)/, '<small>$1</small>')}</div></div>
      ${made > 0 ? `<div class="cell wide"><span class="lab">${t('net')}</span><span class="num ${net < 0 ? 'bad' : 'ok'}">${net >= 0 ? '+' : '−'}${fmtMW(Math.abs(net))}</span></div>` : ''}
    </div></div>
    <div class="sec"><h3>${t('problems')}<span class="count">${problems.length || ''}</span></h3>${probHtml}</div>
    <div class="sec"><h3>${t('resources')}</h3>${list(raw, t('none'))}</div>
    <div class="sec"><h3>${t('products')}${pts ? `<span class="count">${fmt(pts)} pts${t('perMin')}</span>` : ''}</h3>${list(final, t('noneM'))}</div>
    <div class="sec"><h3>${t('machines')}<span class="count">${Object.values(mach).reduce((a, v) => a + Math.ceil(v - 1e-9), 0) || ''}</span></h3>${machHtml}</div>
    <div class="sec"><h3>${t('boosts')}</h3>${boostHtml}</div>
    <div class="sec"><h3>${t('buildCost')}</h3>${costHtml}</div>`;
}
$('#summary').addEventListener('click', e => {
  const a = e.target.closest('[data-focus]'); if (!a) return;
  const n = byId(a.dataset.focus); if (!n) return;
  sel = new Set([n.id]); selEdge = null;
  const r = canvas.getBoundingClientRect();
  S.view.x = r.width / 2 - (n.x + W / 2) * S.view.z; S.view.y = r.height / 2 - (n.y + 60) * S.view.z;
  render();
});

/* =====================================================================
   INSPECTOR
   ===================================================================== */
function renderInspector() {
  const box = $('#inspector');
  if (selEdge) {
    const e = S.edges.find(x => x.id === selEdge); const ef = F.edges[selEdge];
    if (!e || !ef) { box.hidden = true; return; }
    const bl = beltLabel(e.item, ef.flow);
    box.hidden = false;
    box.innerHTML = `<div class="ptitle">${img(e.item)}<div>${esc(tn(e.item))}<small>${t('edge')} · ${esc(nodeTitle(byId(e.from)))} → ${esc(nodeTitle(byId(e.to)))}</small></div></div>
      <div class="sec"><div class="kv"><span class="k">${t('flow')}</span><span class="v">${fmt(ef.flow)}<small>${t('perMin')}</small></span></div>
      <div class="kv"><span class="k">${isFluid(e.item) ? t('pipe') : t('belt')}</span><span class="v ${bl.over ? 'bad' : ''}">${bl.txt}</span></div></div>
      <div class="sec"><h3>${t('split')}</h3>
        <div class="field"><label>${t('splitMax')}</label><div style="display:flex;gap:6px"><input class="inp" type="number" min="0" step="any" placeholder="${t('splitAuto')}" data-lim="${e.id}" value="${e.limit || ''}"><button class="btn" data-autoe="${e.id}">${t('splitAuto')}</button></div></div>
        <p class="muted" style="margin:0;font-size:12px">${t('splitHelp')}</p></div>
      <div class="sec"><button class="btn danger" data-i="delEdge"><img src="ui/disconnect.png" alt="">${t('del')}</button></div>`;
    return;
  }
  if (sel.size === 0) { box.hidden = true; return; }
  box.hidden = false;
  if (sel.size > 1) {
    box.innerHTML = `<div class="ptitle">${sel.size} ${t('selected')}</div>
      <div class="sec btns"><button class="btn" data-i="round"><img src="ui/clockspeed.png" alt="">${t('round')}</button><button class="btn" data-i="dup"><img src="ui/copy.png" alt="">${t('dup')}</button><button class="btn danger" data-i="del"><img src="ui/delete.png" alt="">${t('del')}</button></div>`;
    return;
  }
  const n = byId([...sel][0]); if (!n) { box.hidden = true; return; }
  const f = F.nodeF[n.id] ?? 1;
  const R = F.nodeR[n.id];
  const io = (arr, dir) => arr.map(p => { const P = F.ports[n.id + (dir === 'in' ? '<' : '>') + p.item]; const v = dir === 'in' ? p.rate : P.flow; const bad = dir === 'in' && P.sat < 0.9999 && P.base > 1e-12;
    return `<div class="kv">${img(p.item)}<span class="k">${esc(tn(p.item))}</span><span class="v ${bad ? 'bad' : ''}">${dir === 'in' && bad ? fmt(P.recv) + ' / ' : ''}${fmt(v)}<small>${t('perMin')}</small></span></div>`; }).join('');
  if (n.type === 'recipe') {
    const mi = machineInfo(n); const r = mi.r;
    const sibl = [...new Set([...(PRODUCERS[r.main] || []), ...(r.outs.length ? [] : CONSUMERS[r.main] || []), r])].filter(x => x.Machine === r.Machine || !r.Ficsmas);
    const ms = maxSloops(n);
    let extra = '';
    if (mi.mm && mi.mm.Machines) extra += `<div class="field"><label>${t('variant')}</label><div class="chips">${mi.mm.Machines.map(m => `<button class="chip${m.Name === mi.variant.Name ? ' on' : ''}" data-variant="${esc(m.Name)}">${esc(tn(m.Name))}</button>`).join('')}</div></div>`;
    if (mi.mm && mi.mm.Capacities && mi.mm.Capacities.length > 1) extra += `<div class="field"><label>${t('purity')}</label><div class="chips">${mi.mm.Capacities.map(c => `<button class="chip pur-${purCls(c.Name)}${c.Name === mi.cap.Name ? ' on' : ''}" data-purity="${esc(c.Name)}">${esc(tn(c.Name))}</button>`).join('')}</div></div>`;
    const p = nodePower(n);
    box.innerHTML = `<div class="ptitle">${img(mi.machName)}<div>${esc(tn(r.Name))}<small>${esc(tn(mi.machName))}${r.Alternate ? ' · ' + t('alt') : ''}</small></div></div>
      <div class="sec">
        <div class="field"><label>${t('recipe')}</label><select class="fsel" data-f="recipe">${sibl.map(x => `<option value="${esc(x.Name)}"${x.Name === r.Name ? ' selected' : ''}>${x.Alternate ? '★ ' : ''}${esc(tn(x.Name))} — ${esc(tn(x.Machine))}</option>`).join('')}</select></div>
        <div class="row2"><div class="field"><label>${t('count')}</label><input class="inp${isLocked(n) ? ' locked' : ''}" type="number" min="0" step="any" data-f="count" value="${+n.count.toFixed(4)}"${isLocked(n) ? ` readonly title="${esc(t('lockTip'))}"` : ''}></div>
        <div class="field"><label>${t('clock')}</label><input class="inp" type="number" min="1" max="250" step="any" data-f="clock" value="${+(n.clock * 100).toFixed(4)}"></div></div>
        <div class="field"><input class="rng" type="range" min="1" max="250" step="1" data-f="clockR" value="${n.clock * 100}"></div>${isLocked(n) ? `<div class="hint lockh"><img src="ui/waypoints.png" alt="">${t('lockHelp')}</div>` : ''}
        ${extra}
        ${ms ? `<div class="field"><label>${t('sloops')}</label><div class="sloops">${Array.from({ length: ms }, (_, i) => `<button class="sloop${i < n.sloops ? ' on' : ''}" data-sloop="${i + 1}"><img src="ui/somersloop.png" alt=""></button>`).join('')}</div></div>` : ''}
        <div class="btns tri"><button class="btn" data-i="round" title="R">${t('round')}</button><button class="btn" data-i="balDown">${t('balanceDown')}</button><button class="btn" data-i="balUp">${t('balanceUp')}</button></div>
      </div>
      ${R.ins.length ? `<div class="sec"><h3>${t('inputs')}</h3>${io(R.ins, 'in')}</div>` : ''}
      ${R.outs.length ? `<div class="sec"><h3>${t('outputs')}</h3>${R.outs.map(p => { const P = F.ports[n.id + '>' + p.item]; const low = P && P.flow < p.rate - 1e-6;
        return `<div class="kv want">${img(p.item)}<span class="k">${esc(tn(p.item))}${low ? `<small class="bad"> · ${fmt(P.flow)}${t('perMin')}</small>` : ''}</span><input class="inp sm" type="number" min="0" step="any" data-want="${esc(p.item)}" value="${+p.rate.toFixed(4)}" title="${t('wantTip')}"><small>${t('perMin')}</small></div>`; }).join('')}<p class="muted" style="margin:6px 0 0;font-size:11px">${t('wantHelp')}</p></div>` : ''}
      ${splitHTML(n)}
      <div class="sec"><div class="kv"><span class="k">${t('power')}</span><span class="v ${p > 0 ? 'ok' : ''}">${p > 0 ? '+' : p < 0 ? '−' : ''}${fmtMW(Math.abs(p))}</span></div>
      <div class="kv"><span class="k">${t('efficiency')}</span><span class="v ${f < 0.9999 ? 'bad' : 'ok'}">${Math.round(f * 1000) / 10} %</span></div></div>
      ${mapIds(n).some(id => MAP_BY_ID[id]) ? `<div class="sec"><button class="btn" data-i="onMap" style="width:100%"><img src="ui/waypoints.png" alt="">${t('mapShowOn')}</button></div>` : ''}
      <div class="sec btns"><button class="btn" data-i="dup"><img src="ui/copy.png" alt="">${t('dup')}</button><button class="btn danger" data-i="del"><img src="ui/delete.png" alt="">${t('del')}</button></div>`;
  } else {
    const isSrc = n.type === 'source';
    box.innerHTML = `<div class="ptitle">${img(n.item)}<div>${esc(tn(n.item))}<small>${isSrc ? t('source') : n.kind === 'surplus' ? t('surplus') : t('sink')}</small></div></div>
      <div class="sec">
        <div class="field"><label>${t('item')}</label><input class="inp" data-ac="item" autocomplete="off" data-f="item" value="${esc(tn(n.item))}"></div>
        <div class="field"><label>${isSrc ? t('rate') : t('target')}</label><input class="inp" type="number" min="0" step="any" data-f="${isSrc ? 'rate' : 'target'}" value="${isSrc ? n.rate : (n.target || '')}"></div>
        ${!isSrc ? `<div class="kv">${img(n.item)}<span class="k">${t('received')}</span><span class="v">${fmt(F.ports[n.id + '<' + n.item].recv)}<small>${t('perMin')}</small></span></div>` : ''}
      </div>
      <div class="sec btns"><button class="btn" data-i="dup"><img src="ui/copy.png" alt="">${t('dup')}</button><button class="btn danger" data-i="del"><img src="ui/delete.png" alt="">${t('del')}</button></div>`;
  }
}
function splitHTML(n) {
  return (F.nodeR[n.id]?.outs || []).map(o => {
    const es = S.edges.filter(e => e.from === n.id && e.item === o.item && F.edges[e.id]);
    if (es.length < 2) return '';
    const P = F.ports[n.id + '>' + o.item];
    const rows = es.map(e => { const ef = F.edges[e.id]; const pct = P.flow > 1e-9 ? ef.flow / P.flow * 100 : 0;
      return `<div class="split-row"><span class="k">${esc(nodeTitle(byId(e.to)))}</span><span class="bar"><i style="width:${Math.min(100, pct)}%"></i></span><span class="v">${fmt(ef.flow)}</span><input class="inp sm" type="number" min="0" step="any" placeholder="${t('splitAuto')}" data-lim="${e.id}" value="${e.limit || ''}" title="${t('splitMax')}"></div>`; }).join('');
    const anyFixed = es.some(e => e.limit > 0);
    return `<div class="sec"><h3>${img(o.item)} ${t('split')}${anyFixed ? `<span class="count"><button class="chip" data-autoall="${n.id}|${esc(o.item)}" style="height:22px">${t('splitAllAuto')}</button></span>` : ''}</h3>
      <div class="split-head"><span>${t('splitTo')}</span><span>${t('flow')}</span><span>${t('splitMaxShort')}</span></div>${rows}
      ${P.surplus > 1e-4 ? `<div class="kv"><span class="k warnc">${t('surplusBlocked')}</span><span class="v warnc">${fmt(P.surplus)}${t('perMin')}</span></div>` : ''}</div>`;
  }).join('');
}
/* item picker with icons, for every input marked data-ac="item" */
const itemDD = document.createElement('div'); itemDD.id = 'itemDD'; itemDD.hidden = true; document.body.appendChild(itemDD);
let ddIn = null, ddItems = [], ddIdx = 0;
function ddFill() {
  const q = norm(ddIn.value.trim());
  const all = ITEMS.map(i => ({ i, n: norm(tn(i)), e: norm(i) }));
  let r = q ? all.filter(x => x.n.includes(q) || x.e.includes(q)) : all;
  r.sort((a, b) => (q ? (a.n.startsWith(q) ? 0 : 1) - (b.n.startsWith(q) ? 0 : 1) : 0) || a.n.localeCompare(b.n));
  ddItems = r.slice(0, 80).map(x => x.i); ddIdx = Math.min(ddIdx, Math.max(0, ddItems.length - 1));
  itemDD.innerHTML = ddItems.length ? ddItems.map((it, k) => `<div class="dd-i${k === ddIdx ? ' act' : ''}" data-k="${k}">${img(it)}<span>${esc(tn(it))}</span></div>`).join('') : `<div class="dd-none">${t('none')}</div>`;
  const a = itemDD.querySelector('.act'); if (a) a.scrollIntoView({ block: 'nearest' });
}
function ddOpen(inp) {
  ddIn = inp; ddIdx = 0; const r = inp.getBoundingClientRect();
  itemDD.style.left = r.left + 'px'; itemDD.style.width = Math.max(r.width, 260) + 'px';
  const below = innerHeight - r.bottom - 12;
  itemDD.style.maxHeight = Math.min(360, Math.max(below, r.top - 12)) + 'px';
  if (below >= 200 || below >= r.top) { itemDD.style.top = (r.bottom + 4) + 'px'; itemDD.style.bottom = ''; }
  else { itemDD.style.top = ''; itemDD.style.bottom = (innerHeight - r.top + 4) + 'px'; }
  itemDD.hidden = false; ddFill();
}
function ddClose() { itemDD.hidden = true; ddIn = null; }
function ddPick(k) {
  const it = ddItems[k]; if (!it || !ddIn) return; const inp = ddIn;
  inp.value = tn(it); ddClose();
  inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true }));
}
document.addEventListener('focusin', e => { if (e.target.matches?.('[data-ac=item]')) { e.target.select(); ddOpen(e.target); } });
document.addEventListener('input', e => { if (e.target === ddIn && e.isTrusted) { ddIdx = 0; ddFill(); } }, true);
document.addEventListener('keydown', e => {
  if (!ddIn || e.target !== ddIn || itemDD.hidden) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); ddIdx = Math.max(0, Math.min(ddItems.length - 1, ddIdx + (e.key === 'ArrowDown' ? 1 : -1))); ddFill(); }
  else if (e.key === 'Enter') { e.preventDefault(); ddPick(ddIdx); }
  else if (e.key === 'Escape') { e.stopPropagation(); ddClose(); }
  else if (e.key === 'Tab') ddClose();
}, true);
itemDD.addEventListener('pointerdown', e => { e.preventDefault(); const el = e.target.closest('.dd-i'); if (el) ddPick(+el.dataset.k); });
document.addEventListener('pointerdown', e => { if (ddIn && e.target !== ddIn && !itemDD.contains(e.target)) ddClose(); });
addEventListener('resize', ddClose);
document.addEventListener('scroll', e => { if (ddIn && !itemDD.contains(e.target)) ddClose(); }, true);
function itemFromLabel(v) { v = v.trim().toLowerCase(); return ITEMS.find(i => tn(i).toLowerCase() === v) || ITEMS.find(i => i.toLowerCase() === v) || null; }
function ensureItemList() {
  let dl = $('#itemList'); if (!dl) { dl = document.createElement('datalist'); dl.id = 'itemList'; document.body.appendChild(dl); }
  dl.innerHTML = ITEMS.map(tn).sort((a, b) => a.localeCompare(b, lang)).map(s => `<option value="${esc(s)}">`).join('');
}
const insp = $('#inspector');
// changing the clock keeps the output constant: more speed -> fewer machines
function setClock(n, c) { if (isLocked(n)) { n.count = mapIds(n).length; n.clock = c; return; } const tot = (n.count || 0) * (n.clock || 1); n.clock = c; if (n.count) n.count = +(tot / c).toFixed(6); }
/* extractors placed on map nodes: one machine per node, only the clock may change */
function isLocked(n) { return n && n.type === 'recipe' && mapIds(n).length > 0; }
let capHit = null;
/* set how many machines (at the current clock) the node should run; a locked node changes its clock instead.
   returns true when something changed */
function setCount(n, cnt) {
  cnt = Math.max(0, cnt);
  if (!isLocked(n)) { if (Math.abs(cnt - n.count) <= 1e-9) return false; n.count = cnt; return true; }
  const k = mapIds(n).length, eff = cnt * (n.clock || 1);
  let c = eff / k;
  if (c > 2.5 + 1e-9) { capHit = n; c = 2.5; }
  c = Math.max(0.01, +c.toFixed(6));
  if (Math.abs(c - n.clock) <= 1e-9 && n.count === k) return false;
  n.count = k; n.clock = c; return true;
}
insp.addEventListener('change', e => {
  if (e.target.dataset.lim) { const ed = S.edges.find(x => x.id === e.target.dataset.lim); if (!ed) return; commit(); const v = +e.target.value; if (v > 0) ed.limit = v; else delete ed.limit; render(); return; }
  if (e.target.dataset.want) { const n = byId([...sel][0]); if (n) setWanted(n, e.target.dataset.want, +e.target.value); return; }
  const fEl = e.target.closest('[data-f]'); if (!fEl) return;
  const n = byId([...sel][0]); if (!n) return;
  const k = fEl.dataset.f, v = fEl.value;
  commit();
  if (k === 'recipe') changeRecipe(n, v);
  else if (k === 'count') { if (!isLocked(n)) n.count = Math.max(0, +v || 0); }
  else if (k === 'clock' || k === 'clockR') { setClock(n, Math.min(2.5, Math.max(0.01, (+v || 100) / 100))); if (isLocked(n)) { let c = propagateUp(n); if (S.edges.some(e => e.from === n.id)) c += propagateDown(n); lineToast(c); } }
  else if (k === 'rate') { n.rate = Math.max(0, +v || 0); lineToast(propagateDown(n)); }
  else if (k === 'target') { n.target = Math.max(0, +v || 0) || null; if (n.target) lineToast(propagateUp(n)); }
  else if (k === 'item') { const it = itemFromLabel(v); if (it && it !== n.item) { S.edges = S.edges.filter(x => x.from !== n.id && x.to !== n.id); n.item = it; } }
  render();
});
insp.addEventListener('input', e => {
  if (e.target.dataset.f !== 'clockR') return;
  const n = byId([...sel][0]); if (!n) return;
  if (!insp._dragging) { commit(); insp._dragging = true; }
  setClock(n, +e.target.value / 100);
  const cn = insp.querySelector('[data-f=count]'); if (cn) cn.value = +n.count.toFixed(4);
  solveFlows(); nodesEl.querySelector(`[data-id="${n.id}"]`).outerHTML = nodeHTML(n); renderEdges(); renderSummary();
  const c = insp.querySelector('[data-f=clock]'); if (c) c.value = e.target.value;
});
insp.addEventListener('pointerup', () => { if (insp._dragging) { insp._dragging = false; render(); } });
insp.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.autoe) { const ed = S.edges.find(x => x.id === b.dataset.autoe); if (ed && ed.limit) { commit(); delete ed.limit; render(); } return; }
  if (b.dataset.autoall) { const [nid, item] = b.dataset.autoall.split('|'); commit(); S.edges.forEach(x => { if (x.from === nid && x.item === item) delete x.limit; }); render(); return; }
  const n = byId([...sel][0]);
  if (b.dataset.variant || b.dataset.purity) {
    commit(); if (b.dataset.variant) n.variant = b.dataset.variant; else n.purity = b.dataset.purity;
    // an extractor's output changed: carry it down to the final products
    const dn = !F.nodeR[n.id].ins.length && S.edges.some(e => e.from === n.id) ? (solveFlows(), propagateDown(n)) : 0;
    render(); if (dn) toast(`${dn} ${t('balDn')}`);
  }
  else if (b.dataset.sloop) { commit(); const v = +b.dataset.sloop; n.sloops = n.sloops === v ? v - 1 : v; render(); }
  else if (b.dataset.i === 'del') deleteSel();
  else if (b.dataset.i === 'delEdge') { commit(); S.edges = S.edges.filter(x => x.id !== selEdge); selEdge = null; render(); }
  else if (b.dataset.i === 'dup') { copySel(); paste(40); }
  else if (b.dataset.i === 'round') roundSel();
  else if (b.dataset.i === 'balDown') balance(n, 'down');
  else if (b.dataset.i === 'balUp') balance(n, 'up');
  else if (b.dataset.i === 'onMap') { const ids = mapIds(n).filter(id => MAP_BY_ID[id]); const o = MAP_BY_ID[ids[0]]; setView('map'); mapFocus = new Set(ids); const r = mapEl.getBoundingClientRect(); const base = Math.min(r.width, r.height) / MAP_PX; if (!MV) mapFit(); MV.z = Math.max(MV.z, base * 6); MV.x = r.width / 2 - o.px * MV.z; MV.y = r.height / 2 - o.py * MV.z; openPop(o); }
});
function changeRecipe(n, name) {
  const old = RECIPES[n.recipe], nr = RECIPES[name]; if (!nr) return;
  if (old.Machine !== nr.Machine) { const fresh = makeRecipeNode(name, 0, 0); n.variant = fresh.variant; n.purity = fresh.purity; n.sloops = 0; }
  // keep the main output rate constant
  const oldRate = (old.outs[0] || {}).rate, newRate = (nr.outs[0] || {}).rate;
  if (oldRate && newRate && old.main === nr.main) setCount(n, n.count * oldRate / newRate);
  n.recipe = name;
  const ins = new Set(nr.ins.map(i => i.item)), outs = new Set(nr.outs.map(i => i.item));
  S.edges = S.edges.filter(e => !((e.to === n.id && !ins.has(e.item)) || (e.from === n.id && !outs.has(e.item))));
}
function roundNode(n) {
  if (n.type !== 'recipe' || isLocked(n)) return;
  const eff = n.count * n.clock; if (eff <= 0) return;
  const k = Math.max(1, Math.ceil(eff / 2.5 - 1e-9));
  const cnt = Math.max(k, Math.ceil(eff - 1e-9));
  n.count = cnt; n.clock = eff / cnt;
}
function roundSel() { const ids = sel.size ? [...sel] : S.nodes.map(n => n.id); commit(); ids.forEach(id => roundNode(byId(id))); render(); }
/* what consumer `tid` would get from producer port P if it took as much as it could,
   following the split rules (max rates first, then even split capped by each machine's need) */
function shareFor(P, tid) {
  let left = P.flow, got = 0;
  const need = ed => ed.C.n.id === tid ? Infinity : ed.C.sink ? Infinity : Math.max(0, ed.C.base - (ed.C.recv - ed.flow));
  for (const ed of P.edges.filter(ed => ed.limit != null)) { const v = Math.min(ed.limit, need(ed), left); left -= v; if (ed.C.n.id === tid) got += v; }
  let pool = P.edges.filter(ed => ed.limit == null && (!ed.C.sink || ed.C.n.id === tid)).map(ed => ({ ed, n: need(ed) })).sort((a, b) => a.n - b.n);
  while (pool.length && left > 1e-12) {
    const share = left / pool.length;
    if (pool[0].n <= share + 1e-12) { const x = pool.shift(); left -= x.n; if (x.ed.C.n.id === tid) got += x.n; }
    else { pool.forEach(x => { if (x.ed.C.n.id === tid) got += share; }); left = 0; }
  }
  return got;
}
/* machines needed so this node's outputs cover what its consumers ask for */
function downCount(n) {
  const unit = nodeRates({ ...n, count: 1 });
  const uniq = arr => [...new Set(arr)];
  let count = null, limit = null;
  for (const o of unit.outs) {
    if (o.rate <= 0) continue;
    const r = demandFor(n.id, o.item); if (!r) continue;
    const c = r / o.rate;
    if (count == null || c > count) { count = c; limit = { item: o.item, v: r }; }
  }
  return count == null ? null : { count, limit };
}
/* demand of the consumers fed by node `id` for `item`, minus what other producers already bring them */
function demandFor(id, item) {
  const uniq = arr => [...new Set(arr)];
  const cons = uniq(S.edges.filter(e => e.from === id && e.item === item).map(e => e.to));
  if (!cons.length) return null;
  let demand = 0;
  cons.forEach(cid => { const c = byId(cid); const C = F.ports[cid + '<' + item]; if (!C) return; if (c.type === 'sink') demand += +c.target || 0; else demand += C.base; });
  const others = uniq(S.edges.filter(e => e.item === item && e.from !== id && cons.includes(e.to)).map(e => e.from))
    .reduce((a, pid) => a + F.ports[pid + '>' + item].flow, 0);
  return Math.max(0, demand - others);
}
/* walk up the production line from n, re-matching every upstream machine (and source) to its new demand */
function propagateUp(n) { return upPass([n.id], new Set([n.id])); }
/* re-match every node above `starts` (not crossing `exclude`) to its demand, consumers first */
function upPass(starts, exclude) {
  const anc = new Set(), q = [...starts];
  while (q.length) { const id = q.shift(); S.edges.forEach(e => { if (e.to === id && !exclude.has(e.from) && !anc.has(e.from)) { anc.add(e.from); q.push(e.from); } }); }
  const done = new Set(); let changed = 0;
  while (done.size < anc.size) {
    const rest = [...anc].filter(id => !done.has(id));
    const ready = rest.find(id => S.edges.every(e => e.from !== id || !anc.has(e.to) || done.has(e.to))) || rest[0];
    done.add(ready);
    const u = byId(ready); solveFlows();
    if (u.type === 'recipe') { const r = downCount(u); if (r && setCount(u, r.count)) changed++; }
    else if (u.type === 'source') { const r = demandFor(u.id, u.item); if (r != null && Math.abs(r - (+u.rate || 0)) > 1e-9) { u.rate = +r.toFixed(4); changed++; } }
  }
  return changed;
}
/* share of producer port P's full output that consumer `tid` gets when every consumer scales in proportion */
function propShare(P, tid, base0 = {}) {
  const bs = ed => base0[ed.C.n.id + '<' + ed.C.item] ?? ed.C.base;
  let rest = P.base, got = 0;
  for (const ed of P.edges.filter(ed => ed.limit != null)) { const v = Math.min(ed.limit, rest); rest -= v; if (ed.C.n.id === tid) got += v; }
  const pool = P.edges.filter(ed => ed.limit == null && !ed.C.sink);
  const B = pool.reduce((a, ed) => a + bs(ed), 0);
  const mine = pool.filter(ed => ed.C.n.id === tid);
  if (!mine.length) return got;
  if (B > 1e-12) return got + rest * mine.reduce((a, ed) => a + bs(ed), 0) / B;
  return got + rest * mine.length / pool.length;
}
/* walk down from n: every downstream machine is scaled to what now reaches it, down to the final products;
   inputs coming from other branches are then re-matched upward so they keep up */
function propagateDown(n) {
  const chain = new Set([n.id]), q = [n.id];
  while (q.length) { const id = q.shift(); S.edges.forEach(e => { if (e.from === id && !chain.has(e.to)) { chain.add(e.to); q.push(e.to); } }); }
  const done = new Set([n.id]); let changed = 0;
  // consumers keep the proportions they had before the change
  solveFlows(); const base0 = {}; for (const k in F.ports) if (F.ports[k].dir === 'in') base0[k] = F.ports[k].base;
  while (done.size < chain.size) {
    const rest = [...chain].filter(id => !done.has(id));
    const ready = rest.find(id => S.edges.every(e => e.to !== id || !chain.has(e.from) || done.has(e.from))) || rest[0];
    done.add(ready);
    const u = byId(ready); if (u.type !== 'recipe') continue;
    solveFlows();
    const unit = nodeRates({ ...u, count: 1 });
    let cnt = null;
    for (const i of unit.ins) {
      if (i.rate <= 0) continue;
      const sups = [...new Set(S.edges.filter(e => e.to === u.id && e.item === i.item).map(e => e.from))];
      if (!sups.some(id => chain.has(id))) continue;
      const avail = sups.reduce((a, id) => { const P = F.ports[id + '>' + i.item]; return a + (chain.has(id) ? propShare(P, u.id, base0) : P.flow); }, 0);
      const c = avail / i.rate; if (cnt == null || c < cnt) cnt = c;
    }
    if (cnt != null && setCount(u, cnt)) changed++;
  }
  // side inputs (water, canisters, …) follow the new demand
  const side = [...chain].filter(id => S.edges.some(e => e.to === id && !chain.has(e.from)));
  changed += upPass(side, chain);
  solveFlows();
  for (const id of chain) { const u = byId(id); if (u.type === 'sink' && u.target) { const v = Math.floor(F.ports[id + '<' + u.item].recv * 1e4 + 1e-6) / 1e4; if (Math.abs(v - u.target) > 1e-6) { u.target = v; changed++; } } }
  return changed;
}
/* "I want X/min of this": set the machine count, then update the line above and below */
function setWanted(n, item, v) {
  if (n.type !== 'recipe' || !(v >= 0)) return;
  const o = nodeRates({ ...n, count: 1 }).outs.find(p => p.item === item); if (!o || o.rate <= 0) return;
  commit();
  setCount(n, +(v / o.rate).toFixed(6));
  let c = propagateUp(n);
  if (S.edges.some(e => e.from === n.id)) c += propagateDown(n);
  render(); lineToast(c, `${tn(item)} · ${fmt(v)}${t('perMin')}`);
}
function lineToast(c, head = '') { const w = capWarn(); if (c || head || w) toast([head, c ? `${c} ${t('balLine')}` : '', w].filter(Boolean).join(' · ')); }
function capWarn() { const n = capHit; capHit = null; if (!n || !S.nodes.includes(n)) return ''; const o = nodeRates(n).outs[0]; return `⚠ ${t('capHit')}${o ? ` (${tn(o.item)} ${fmt(o.rate)}${t('perMin')})` : ''}`; }
function balance(n, mode) {
  if (n.type !== 'recipe') return;
  // per-machine rates, so it also works when the count is 0
  const unit = nodeRates({ ...n, count: 1 });
  const uniq = arr => [...new Set(arr)];
  let count = null, limit = null;
  const srcRaise = [];
  if (mode === 'down') {
    const r = downCount(n); if (r) ({ count, limit } = r);
  } else {
    for (const i of unit.ins) {
      if (i.rate <= 0) continue;
      const sups = uniq(S.edges.filter(e => e.to === n.id && e.item === i.item).map(e => e.from));
      if (!sups.length) continue;
      const supply = sups.reduce((a, id) => a + F.ports[id + '>' + i.item].flow, 0);
      const otherDemand = uniq(S.edges.filter(e => e.item === i.item && sups.includes(e.from) && e.to !== n.id).map(e => e.to))
        .reduce((a, id) => { const C = F.ports[id + '<' + i.item]; return a + (C.sink ? 0 : C.base); }, 0);
      const avail = sups.every(id => byId(id).type === 'source') ? Math.max(0, supply - otherDemand)
        : sups.reduce((a, id) => a + shareFor(F.ports[id + '>' + i.item], n.id), 0);
      // inputs fed only by Source nodes are adjustable: raise the source instead of limiting on it
      if (sups.every(id => byId(id).type === 'source')) { srcRaise.push({ i, sups, avail }); continue; }
      const c = avail / i.rate;
      if (count == null || c < count) { count = c; limit = { item: i.item, v: avail }; }
    }
  }
  if (count == null && mode === 'up' && !unit.ins.length) {
    commit(); const dn = propagateDown(n); render();
    toast(dn ? `${dn} ${t('balDn')}` : t('balNothing')); return;
  }
  if (count == null) { toast(t('balNothing')); return; }
  commit();
  setCount(n, count);
  if (mode === 'down') {
    const up = propagateUp(n);
    render();
    toast(`${t('balLimit')} ${tn(limit.item)} · ${fmt(limit.v)}${t('perMin')}${up ? ` · ${up} ${t('balUp')}` : ''}${(w => w ? ' · ' + w : '')(capWarn())}`);
    return;
  }
  for (const r of srcRaise) {
    const need = r.i.rate * n.count - r.avail;
    if (need > 1e-9) { const s = byId(r.sups[0]); s.rate = +((+s.rate || 0) + need).toFixed(4); }
  }
  const dn = propagateDown(n);
  render();
  toast(`${limit ? `${t('balLimit')} ${tn(limit.item)} · ${fmt(limit.v)}${t('perMin')}` : ''}${srcRaise.some(r => r.i.rate * n.count > r.avail + 1e-9) ? ' · ' + t('balSrc') : ''}${dn ? ` · ${dn} ${t('balDn')}` : ''}${(w => w ? ' · ' + w : '')(capWarn())}`);
}

/* =====================================================================
   PALETTE (add machine / auto-connect)
   ===================================================================== */
const pal = $('#palette'), palIn = $('#paletteSearch'), palList = $('#paletteList');
let palCtx = null, palItems = [], palIdx = 0;
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function openPalette(clientX, clientY, ctx = {}) {
  palCtx = { ...ctx, wx: (clientX - canvas.getBoundingClientRect().left - S.view.x) / S.view.z, wy: (clientY - canvas.getBoundingClientRect().top - S.view.y) / S.view.z };
  pal.hidden = false;
  palIn.placeholder = t('searchRecipe'); palIn.value = ''; palIdx = 0; fillPalette();
  pal.style.left = Math.max(10, Math.min(clientX, innerWidth - 430)) + 'px';
  pal.style.top = Math.max(60, Math.min(clientY, innerHeight - 490)) + 'px';
  palIn.focus();
}
function closePalette() { pal.hidden = true; palCtx = null; if (drag && drag.kind === 'wire') { drag = null; renderEdges(); } }
function fillPalette() {
  const q = norm(palIn.value.trim());
  const c = palCtx || {};
  let entries = [];
  const recipeOk = r => {
    if (c.item) { if (c.dir === 'out' && !r.ins.some(i => i.item === c.item)) return false; if (c.dir === 'in' && !r.outs.some(i => i.item === c.item)) return false; }
    if (!q) return true;
    return norm(tn(r.Name) + ' ' + r.Name + ' ' + tn(r.Machine) + ' ' + r.outs.map(o => tn(o.item) + ' ' + o.item).join(' ')).includes(q);
  };
  if (c.item) {
    entries.push(c.dir === 'out' ? { kind: 'sink', item: c.item } : { kind: 'source', item: c.item });
  }
  let recs = RECIPE_LIST.filter(recipeOk);
  recs.sort((a, b) => (!!a.Alternate - !!b.Alternate) || (!!a.Ficsmas - !!b.Ficsmas) || (q && (norm(tn(a.Name)).startsWith(q) ? 0 : 1) - (norm(tn(b.Name)).startsWith(q) ? 0 : 1)) || a.Tier.localeCompare(b.Tier, undefined, { numeric: true }));
  entries.push(...recs.slice(0, 120).map(r => ({ kind: 'recipe', r })));
  if (!c.item && q) {
    const its = ITEMS.filter(i => norm(tn(i) + ' ' + i).includes(q)).slice(0, 6);
    its.forEach(i => entries.push({ kind: 'source', item: i }, { kind: 'sink', item: i }));
  }
  palItems = entries; palIdx = Math.min(palIdx, entries.length - 1);
  palList.innerHTML = entries.map((e, i) => {
    if (e.kind === 'recipe') {
      const r = e.r;
      const io = `${r.ins.map(x => img(x.item)).join('')}${r.ins.length ? ' → ' : ''}${r.outs.map(x => img(x.item)).join('')}`;
      return `<div class="pi${i === palIdx ? ' act' : ''}" data-i="${i}">${img(r.main, 'main')}<div class="tt"><div class="nm">${esc(tn(r.Name))}</div><div class="sb">${esc(tn(r.Machine))} · ${io}</div></div>${r.Alternate ? `<span class="tag alt">${t('alt')}</span>` : ''}${r.Ficsmas ? '<span class="tag">FICSMAS</span>' : ''}</div>`;
    }
    return `<div class="pi${i === palIdx ? ' act' : ''}" data-i="${i}">${img(e.item, 'main')}<div class="tt"><div class="nm">${esc(tn(e.item))}</div><div class="sb">${e.kind === 'source' ? t('sourceOf') : t('sinkOf')} ${esc(tn(e.item))}</div></div><span class="tag">${e.kind === 'source' ? t('source') : t('sink')}</span></div>`;
  }).join('');
  const a = palList.querySelector('.act'); if (a) a.scrollIntoView({ block: 'nearest' });
}
palIn.addEventListener('input', () => { palIdx = 0; fillPalette(); });
palIn.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { palIdx = Math.min(palItems.length - 1, palIdx + 1); fillPalette(); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { palIdx = Math.max(0, palIdx - 1); fillPalette(); e.preventDefault(); }
  else if (e.key === 'Enter') { pickPalette(palIdx); e.preventDefault(); }
  else if (e.key === 'Escape') { closePalette(); e.preventDefault(); }
  e.stopPropagation();
});
palList.addEventListener('pointerdown', e => { const p = e.target.closest('.pi'); if (p) { e.preventDefault(); pickPalette(+p.dataset.i); } });
palList.addEventListener('pointermove', e => { const p = e.target.closest('.pi'); if (p && +p.dataset.i !== palIdx) { palIdx = +p.dataset.i; $$('.pi', palList).forEach(x => x.classList.toggle('act', +x.dataset.i === palIdx)); } });
function pickPalette(i) {
  const e = palItems[i]; if (!e || !palCtx) return;
  const c = palCtx; commit();
  let x = c.wx, y = c.wy;
  let n;
  if (e.kind === 'recipe') n = makeRecipeNode(e.r.Name, 0, 0);
  else if (e.kind === 'source') n = { id: uid('n'), type: 'source', item: e.item, rate: 60, x: 0, y: 0 };
  else n = { id: uid('n'), type: 'sink', item: e.item, target: null, x: 0, y: 0 };
  if (c.item) {
    // size the new node so it matches the dragged port's rate
    const rate = c.rate || 0;
    const R = nodeRates(n);
    if (c.dir === 'out') { // new node consumes
      if (n.type === 'recipe') { const inn = R.ins.find(p => p.item === c.item); if (inn && rate) n.count = rate / inn.rate; }
      x = c.wx + 10; y = c.wy - HEAD - 4 - ROW / 2;
    } else {
      if (n.type === 'recipe') { const o = R.outs.find(p => p.item === c.item); if (o && rate) n.count = rate / o.rate; }
      else if (n.type === 'source') n.rate = rate || 60;
      x = c.wx - W - 10; y = c.wy - HEAD - 4 - ROW / 2;
    }
  } else { x -= W / 2; y -= 20; }
  if (snap) { x = Math.round(x / 20) * 20; y = Math.round(y / 20) * 20; }
  n.x = x; n.y = y;
  S.nodes.push(n);
  if (c.item) S.edges.push(c.dir === 'out' ? { id: uid('e'), from: c.node, to: n.id, item: c.item } : { id: uid('e'), from: n.id, to: c.node, item: c.item });
  sel = new Set([n.id]); selEdge = null;
  pal.hidden = true; palCtx = null; drag = null;
  render();
}

/* =====================================================================
   CANVAS INTERACTION
   ===================================================================== */
let drag = null, spaceDown = false, mouse = { x: 0, y: 0 };
const toWorld = (cx, cy) => { const r = canvas.getBoundingClientRect(); return { x: (cx - r.left - S.view.x) / S.view.z, y: (cy - r.top - S.view.y) / S.view.z }; };

canvas.addEventListener('contextmenu', e => {
  e.preventDefault();
});
canvas.addEventListener('pointerdown', e => {
  if (e.target.closest('#empty .card')) return;
  if (!e.target.closest('input,textarea,select')) { e.preventDefault(); window.getSelection()?.removeAllRanges(); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); }
  if (!pal.hidden) closePalette();
  const portEl = e.target.closest('.port');
  const nodeEl = e.target.closest('.node');
  const edgeEl = e.target.closest('[data-edge]');
  if (e.button === 1 || e.button === 2 || spaceDown) {
    drag = { kind: 'pan', sx: e.clientX, sy: e.clientY, vx: S.view.x, vy: S.view.y, right: e.button === 2 && !nodeEl && !edgeEl }; canvas.classList.add('panning');
  } else if (portEl) {
    const [id, dir, item] = portEl.dataset.port.split('|');
    const n = byId(id); const P = F.ports[id + (dir === 'in' ? '<' : '>') + item];
    const p = portPos(n, dir, P.i);
    drag = { kind: 'wire', node: id, dir, item, p, m: p, rate: dir === 'out' ? Math.max(P.surplus || 0, P.conn ? 0 : P.flow) || P.flow : Math.max(0, P.base - (P.recv || 0)) || P.base };
    $$('.port').forEach(el => { const [i2, d2, it2] = el.dataset.port.split('|'); if (!(it2 === item && d2 !== dir && i2 !== id)) el.classList.add('dim'); });
  } else if (nodeEl) {
    const id = nodeEl.dataset.id;
    if (e.shiftKey || e.metaKey || e.ctrlKey) { sel.has(id) ? sel.delete(id) : sel.add(id); selEdge = null; render(); return; }
    if (!sel.has(id)) { sel = new Set([id]); selEdge = null; render(); }
    if (e.target.closest('.nh') || true) {
      const w = toWorld(e.clientX, e.clientY);
      drag = { kind: 'move', start: w, orig: [...sel].map(i => { const n = byId(i); return { id: i, x: n.x, y: n.y }; }), moved: false };
    }
  } else if (edgeEl) {
    selEdge = edgeEl.dataset.edge; sel.clear(); render();
  } else {
    const r = canvas.getBoundingClientRect();
    drag = { kind: 'box', sx: e.clientX - r.left, sy: e.clientY - r.top, add: e.shiftKey, base: new Set(sel) };
    if (!e.shiftKey) { sel.clear(); selEdge = null; }
  }
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', e => {
  mouse = { x: e.clientX, y: e.clientY };
  if (!drag) return;
  if (drag.kind === 'pan') { S.view.x = drag.vx + e.clientX - drag.sx; S.view.y = drag.vy + e.clientY - drag.sy; applyView(); }
  else if (drag.kind === 'move') {
    const w = toWorld(e.clientX, e.clientY);
    let dx = w.x - drag.start.x, dy = w.y - drag.start.y;
    if (!drag.moved && Math.hypot(dx, dy) * S.view.z < 3) return;
    if (!drag.moved) { drag.moved = true; commit(); }
    for (const o of drag.orig) { const n = byId(o.id); let x = o.x + dx, y = o.y + dy; if (snap) { x = Math.round(x / 20) * 20; y = Math.round(y / 20) * 20; } n.x = x; n.y = y; }
    moveNodesDom(drag.orig.map(o => o.id));
  } else if (drag.kind === 'wire') {
    drag.m = toWorld(e.clientX, e.clientY);
    $$('.port.hot').forEach(x => x.classList.remove('hot'));
    const tgt = document.elementFromPoint(e.clientX, e.clientY)?.closest('.port:not(.dim)'); if (tgt) tgt.classList.add('hot');
    renderEdges();
  } else if (drag.kind === 'box') {
    const r = canvas.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
    const m = $('#marquee'); m.hidden = false;
    const x0 = Math.min(x, drag.sx), y0 = Math.min(y, drag.sy), x1 = Math.max(x, drag.sx), y1 = Math.max(y, drag.sy);
    Object.assign(m.style, { left: x0 + 'px', top: y0 + 'px', width: x1 - x0 + 'px', height: y1 - y0 + 'px' });
    const a = { x: (x0 - S.view.x) / S.view.z, y: (y0 - S.view.y) / S.view.z }, b = { x: (x1 - S.view.x) / S.view.z, y: (y1 - S.view.y) / S.view.z };
    sel = new Set(drag.add ? drag.base : []);
    for (const n of S.nodes) { const h = HEAD + nodeRows(n) * ROW + 40; if (n.x < b.x && n.x + W > a.x && n.y < b.y && n.y + h > a.y) sel.add(n.id); }
    $$('.node', nodesEl).forEach(el => el.classList.toggle('sel', sel.has(el.dataset.id)));
  }
});
canvas.addEventListener('pointerup', e => {
  if (!drag) return;
  const d = drag;
  canvas.classList.remove('panning');
  if (d.kind === 'pan') { drag = null; save(); if (d.right && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 5) openPalette(e.clientX, e.clientY); }
  else if (d.kind === 'move') { drag = null; if (d.moved) render(); }
  else if (d.kind === 'box') { drag = null; $('#marquee').hidden = true; render(); }
  else if (d.kind === 'wire') {
    $$('.port').forEach(x => x.classList.remove('dim', 'hot'));
    const tgt = document.elementFromPoint(e.clientX, e.clientY)?.closest('.port');
    if (tgt) {
      const [id, dir, item] = tgt.dataset.port.split('|');
      if (item === d.item && dir !== d.dir && id !== d.node) {
        const from = d.dir === 'out' ? d.node : id, to = d.dir === 'out' ? id : d.node;
        if (!S.edges.some(x => x.from === from && x.to === to && x.item === item)) { commit(); S.edges.push({ id: uid('e'), from, to, item }); }
      }
      drag = null; render();
    } else if (Math.hypot(d.m.x - d.p.x, d.m.y - d.p.y) * S.view.z > 20) {
      openPalette(e.clientX, e.clientY, { node: d.node, dir: d.dir, item: d.item, rate: d.rate });
    } else { drag = null; renderEdges(); }
  }
});
canvas.addEventListener('dblclick', e => { if (e.target.closest('.node')) return; openPalette(e.clientX, e.clientY); });
canvas.addEventListener('wheel', e => {
  e.preventDefault();
  const zoomish = e.ctrlKey || (e.deltaMode === 1) || (e.deltaX === 0 && Number.isInteger(e.deltaY) && Math.abs(e.deltaY) >= 50);
  if (zoomish) {
    const r = canvas.getBoundingClientRect(); const cx = e.clientX - r.left, cy = e.clientY - r.top;
    const k = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015));
    const z = Math.min(2.5, Math.max(0.12, S.view.z * k));
    S.view.x = cx - (cx - S.view.x) * z / S.view.z; S.view.y = cy - (cy - S.view.y) * z / S.view.z; S.view.z = z;
  } else { S.view.x -= e.deltaX; S.view.y -= e.deltaY; }
  applyView(); save();
}, { passive: false });

function fitView() {
  if (!S.nodes.length) { S.view = { x: 80, y: 60, z: 1 }; applyView(); return; }
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const n of S.nodes) { x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x + W); y1 = Math.max(y1, n.y + HEAD + nodeRows(n) * ROW + 40); }
  const r = canvas.getBoundingClientRect(); const pad = 60;
  const z = Math.min(1.2, Math.max(0.12, Math.min((r.width - pad * 2) / (x1 - x0), (r.height - pad * 2) / (y1 - y0))));
  S.view = { z, x: (r.width - (x1 - x0) * z) / 2 - x0 * z, y: (r.height - (y1 - y0) * z) / 2 - y0 * z };
  applyView(); save();
}

/* clipboard */
let clip = null;
function copySel() {
  if (!sel.size) return;
  const nodes = S.nodes.filter(n => sel.has(n.id)).map(n => ({ ...n }));
  const edges = S.edges.filter(e => sel.has(e.from) && sel.has(e.to)).map(e => ({ ...e }));
  clip = { nodes, edges }; toast(`${nodes.length} ${t('copied')}`);
}
function paste(offset = 40) {
  if (!clip) return; commit();
  const map = {}; const ns = [];
  for (const n of clip.nodes) { const c = { ...n, id: uid('n'), x: n.x + offset, y: n.y + offset }; delete c.mapNode; delete c.mapNodes; map[n.id] = c.id; ns.push(c); }
  S.nodes.push(...ns);
  for (const e of clip.edges) S.edges.push({ ...e, id: uid('e'), from: map[e.from], to: map[e.to] });
  clip = { nodes: ns.map(n => ({ ...n })), edges: clip.edges.map(e => ({ ...e, from: map[e.from], to: map[e.to] })) };
  sel = new Set(ns.map(n => n.id)); selEdge = null; render();
}
function deleteSel() {
  if (selEdge) { commit(); S.edges = S.edges.filter(x => x.id !== selEdge); selEdge = null; render(); return; }
  if (!sel.size) return; commit();
  S.nodes = S.nodes.filter(n => !sel.has(n.id)); S.edges = S.edges.filter(e => !sel.has(e.from) && !sel.has(e.to)); sel.clear(); render();
}

document.addEventListener('keydown', e => {
  if (e.target.matches('input,select,textarea')) return;
  if (!$('#modal').hidden) { if (e.key === 'Escape') closeModal(); return; }
  const mod = e.metaKey || e.ctrlKey; const k = e.key.toLowerCase();
  if (!mod && k === 'm') { setView(mapMode ? 'factory' : 'map'); return; }
  if (!mod && k === 'n') { toggleCalc(); e.preventDefault(); return; }
  if (mapMode) { if (k === 'escape') { closePop(); mapMulti.clear(); renderMultiBar(); drawMap(); } else if (k === 'f') { mapFit(); drawMap(); } else if (k === 'p') openPlanner(); return; }
  if (k === ' ') { spaceDown = true; e.preventDefault(); return; }
  if (mod && k === 'z') { e.shiftKey ? redo() : undo(); e.preventDefault(); }
  else if (mod && k === 'y') { redo(); e.preventDefault(); }
  else if (mod && k === 'c') { copySel(); e.preventDefault(); }
  else if (mod && k === 'x') { copySel(); deleteSel(); e.preventDefault(); }
  else if (mod && k === 'v') { paste(); e.preventDefault(); }
  else if (mod && k === 'd') { copySel(); paste(40); e.preventDefault(); }
  else if (mod && k === 'a') { sel = new Set(S.nodes.map(n => n.id)); render(); e.preventDefault(); }
  else if (mod) return;
  else if (k === 'delete' || k === 'backspace') { deleteSel(); e.preventDefault(); }
  else if (k === 'escape') { sel.clear(); selEdge = null; render(); }
  else if (k === 'f') fitView();
  else if (k === 'r') roundSel();
  else if (k === 'p') openPlanner();
  else if (k === 'g') toggleSnap();
  else if (k === 'tab' || k === 'a') { openPalette(mouse.x || innerWidth / 2, mouse.y || innerHeight / 2); e.preventDefault(); }
  else if (k === '?') openHelp();
});
document.addEventListener('keyup', e => { if (e.key === ' ') spaceDown = false; });
function toggleSnap() { snap = !snap; localStorage.setItem('fp.snap', snap ? '1' : '0'); $('[data-act=snap]').classList.toggle('on', snap); }

/* =====================================================================
   LP SOLVER (two-phase simplex)
   ===================================================================== */
function simplex(c, rows, n) {
  // rows: {a: Map(col->val), type: '<='|'>='|'=', b}
  const R = rows.map(r => {
    let a = r.a, b = r.b, type = r.type;
    if (b < 0) { const na = new Map(); a.forEach((v, k) => na.set(k, -v)); a = na; b = -b; type = type === '<=' ? '>=' : type === '>=' ? '<=' : '='; }
    if (type === '>=' && b === 0) { const na = new Map(); a.forEach((v, k) => na.set(k, -v)); a = na; type = '<='; }
    return { a, b, type };
  });
  // anti-cycling: perturb degenerate rows by tiny distinct amounts
  R.forEach((r, i) => { if (r.type === '<=' && r.b < 1e-9) r.b += 1e-7 * (1 + ((i * 7919) % 997) / 997); });
  const m = R.length;
  let nSl = 0, nAr = 0;
  R.forEach(r => { if (r.type !== '=') nSl++; if (r.type !== '<=') nAr++; });
  const N = n + nSl + nAr, artStart = n + nSl;
  const T = []; const basis = new Int32Array(m);
  let si = n, ai = artStart;
  R.forEach((r, i) => {
    const row = new Float64Array(N + 1);
    r.a.forEach((v, k) => row[k] = v);
    row[N] = r.b;
    if (r.type === '<=') { row[si] = 1; basis[i] = si++; }
    else if (r.type === '>=') { row[si++] = -1; row[ai] = 1; basis[i] = ai++; }
    else { row[ai] = 1; basis[i] = ai++; }
    T.push(row);
  });
  const pivot = (pr, pc) => {
    const prow = T[pr]; const pv = prow[pc];
    for (let j = 0; j <= N; j++) prow[j] /= pv;
    for (let i = 0; i < m; i++) { if (i === pr) continue; const row = T[i]; const f = row[pc]; if (Math.abs(f) < 1e-14) continue; for (let j = 0; j <= N; j++) row[j] -= f * prow[j]; }
    basis[pr] = pc;
  };
  const run = (obj, allowCol) => {
    for (let it = 0; it < 20000; it++) {
      const bland = it > 3000;
      let pc = -1, best = -1e-9;
      for (let j = 0; j < N; j++) { if (!allowCol(j)) continue; if (obj[j] < best) { pc = j; best = obj[j]; if (bland) break; } }
      if (pc < 0) return true;
      let pr = -1, br = Infinity;
      for (let i = 0; i < m; i++) { const v = T[i][pc]; if (v > 1e-9) { const q = T[i][N] / v; if (q < br - 1e-11 || (bland && Math.abs(q - br) <= 1e-11 && basis[i] < basis[pr])) { br = q; pr = i; } } }
      if (pr < 0) return false; // unbounded
      const f = obj[pc]; const prow = T[pr];
      pivot(pr, pc);
      for (let j = 0; j <= N; j++) obj[j] -= f * prow[j];
    }
    return false;
  };
  // phase 1
  if (nAr) {
    const obj = new Float64Array(N + 1);
    for (let j = artStart; j < N; j++) obj[j] = 1;
    for (let i = 0; i < m; i++) if (basis[i] >= artStart) for (let j = 0; j <= N; j++) obj[j] -= T[i][j];
    run(obj, () => true);
    if (-obj[N] > 1e-6) return null;
    for (let i = 0; i < m; i++) if (basis[i] >= artStart) { for (let j = 0; j < artStart; j++) if (Math.abs(T[i][j]) > 1e-9) { pivot(i, j); break; } }
  }
  const obj = new Float64Array(N + 1);
  for (let j = 0; j < n; j++) obj[j] = c[j];
  for (let i = 0; i < m; i++) { const cb = basis[i] < n ? c[basis[i]] : 0; if (cb) for (let j = 0; j <= N; j++) obj[j] -= cb * T[i][j]; }
  if (!run(obj, j => j < artStart)) return null;
  const x = new Float64Array(n);
  for (let i = 0; i < m; i++) if (basis[i] < n) x[basis[i]] = T[i][N];
  return x;
}

/* =====================================================================
   PLANNER
   ===================================================================== */
let PL = Object.assign({ targets: [{ item: 'Reinforced Iron Plate', rate: 10 }], avail: [], alts: [], conv: false, ficsmas: false, extract: false, miner: 'Miner Mk.2', round: false, goal: 'res', place: 'replace' }, JSON.parse(localStorage.getItem('fp.planner') || '{}'));
const savePL = () => localStorage.setItem('fp.planner', JSON.stringify(PL));
let plResult = null;

function computePlan() {
  const targets = PL.targets.filter(x => x.item && x.rate > 0);
  if (!targets.length) return { error: t('plNoTarget') };
  const alts = new Set(PL.alts);
  const forced = new Set(targets.filter(x => x.recipe && RECIPES[x.recipe]).map(x => x.recipe));
  const recipes = RECIPE_LIST.filter(r => forced.has(r.Name) || (!EXTRACT.has(r.Machine) && r.outs.length && !isGenRecipe(r) && r.Machine !== 'Space Elevator' && r.Machine !== 'FICSMAS Gift Tree'
    && (!r.Ficsmas || PL.ficsmas) && (!r.Alternate || alts.has(r.Name)) && (PL.conv || !(r.Machine === 'Converter' && r.outs.some(o => RAW.has(o.item))))));
  const producible = new Set(recipes.flatMap(r => r.outs.map(o => o.item)));
  const items = new Set([...recipes.flatMap(r => [...r.ins, ...r.outs].map(p => p.item)), ...targets.map(x => x.item)]);
  const cols = []; // {kind, recipe|item, cost}
  const powOf = r => { const m = MACH[r.Machine] || {}; const p = frac(r.AveragePower) ?? frac(m.AveragePower) ?? 0; return Math.max(0, -p); };
  for (const r of recipes) {
    const cost = PL.goal === 'mach' ? 1 : PL.goal === 'pow' ? powOf(r) / 10 + 0.01 : 0.002 + powOf(r) * 1e-5;
    cols.push({ kind: 'recipe', r, cost });
  }
  for (const it of items) {
    if (RAW.has(it)) { const w = it === 'Water' ? 1e-5 : 1000 / (RAW_LIMIT[it] || 10000); cols.push({ kind: 'import', item: it, cost: PL.goal === 'res' ? w : w * 0.05 }); }
    else cols.push({ kind: 'import', item: it, cost: producible.has(it) ? 2000 : 100 });
  }
  const capRows = [];
  for (const a of PL.avail) { if (!a.item || !(a.rate > 0)) continue; items.add(a.item); const ci = cols.length; cols.push({ kind: 'avail', item: a.item, cost: 0 }); capRows.push({ a: new Map([[ci, 1]]), type: '<=', b: +a.rate }); }
  const itemIdx = {}; [...items].forEach((it, i) => itemIdx[it] = i);
  const rows = [...items].map(it => ({ a: new Map(), type: '>=', b: 0, item: it }));
  targets.forEach(x => rows[itemIdx[x.item]].b += +x.rate);
  cols.forEach((c, j) => {
    if (c.kind === 'recipe') { c.r.ins.forEach(p => { const m = rows[itemIdx[p.item]].a; m.set(j, (m.get(j) || 0) - p.rate); }); c.r.outs.forEach(p => { const m = rows[itemIdx[p.item]].a; m.set(j, (m.get(j) || 0) + p.rate); }); }
    else rows[itemIdx[c.item]].a.set(j, 1);
  });
  // forced recipe per target: that recipe must make at least the target amount
  const need = {};
  targets.forEach(x => { if (forced.has(x.recipe)) need[x.recipe + '\n' + x.item] = (need[x.recipe + '\n' + x.item] || 0) + +x.rate; });
  for (const [k, b] of Object.entries(need)) {
    const [rn, item] = k.split('\n'); const j = cols.findIndex(c => c.kind === 'recipe' && c.r.Name === rn);
    const out = j >= 0 && cols[j].r.outs.find(o => o.item === item);
    if (out) capRows.push({ a: new Map([[j, out.rate]]), type: '>=', b });
  }
  const x = simplex(cols.map(c => c.cost), [...rows, ...capRows], cols.length);
  if (!x) return { error: t('plInfeasible') };
  const res = { recipes: [], imports: {}, targets, cols, x };
  cols.forEach((c, j) => { const v = Math.round(x[j] * 1e5) / 1e5; if (v < 1e-5) return; if (c.kind === 'recipe') res.recipes.push({ r: c.r, count: v }); else res.imports[c.item] = (res.imports[c.item] || 0) + v; });
  // stats
  let power = 0, machines = 0;
  res.recipes.forEach(o => { const n = makeRecipeNode(o.r.Name, 0, 0, { count: o.count }); if (PL.round) roundNode(n); power += nodePower(n); machines += Math.ceil(n.count - 1e-9); });
  res.power = power; res.machines = machines;
  return res;
}

function buildFromPlan(res) {
  const newNodes = [], newEdges = [];
  const mk = n => { newNodes.push(n); return n; };
  // recipe nodes
  for (const o of res.recipes) { const n = mk(makeRecipeNode(o.r.Name, 0, 0, { count: o.count })); if (PL.round) roundNode(n); }
  // imports
  for (const [item, amt] of Object.entries(res.imports)) {
    if (PL.extract && RAW.has(item)) {
      const rn = EXTRACT_RECIPE[item] || item; const r = RECIPES[rn];
      if (r) { const n = makeRecipeNode(rn, 0, 0); if (MULTI[r.Machine] && MULTI[r.Machine].Machines) n.variant = PL.miner; const per = nodeRates(n).outs[0].rate; n.count = amt / per; if (PL.round) roundNode(n); mk(n); continue; }
    }
    mk({ id: uid('n'), type: 'source', item, rate: +amt.toFixed(6), x: 0, y: 0 });
  }
  // targets
  for (const tg of res.targets) mk({ id: uid('n'), type: 'sink', item: tg.item, target: +tg.rate, x: 0, y: 0 });
  // match producers/consumers per item
  const prod = {}, cons = {};
  for (const n of newNodes) { const R = nodeRates(n); R.outs.forEach(p => (prod[p.item] ||= []).push({ n, rem: p.rate })); R.ins.forEach(p => { if (p.rate > 0) (cons[p.item] ||= []).push({ n, rem: p.rate }); }); }
  for (const item of Object.keys(prod)) {
    const P = prod[item], C = cons[item] || [];
    let i = 0;
    for (const c of C) {
      while (c.rem > 1e-6 && i < P.length) {
        const q = Math.min(P[i].rem, c.rem);
        if (q > 1e-9 && P[i].n !== c.n) { if (!newEdges.some(e => e.from === P[i].n.id && e.to === c.n.id && e.item === item)) newEdges.push({ id: uid('e'), from: P[i].n.id, to: c.n.id, item }); }
        P[i].rem -= q; c.rem -= q; if (P[i].rem <= 1e-6) i++;
      }
    }
    // leftover producers -> surplus sink
    const left = P.filter(p => p.rem > 1e-4 * Math.max(1, nodeRates(p.n).outs.find(o => o.item === item).rate));
    if (left.length) {
      const sinkExisting = newNodes.find(n => n.type === 'sink' && n.item === item);
      const s = sinkExisting || mk({ id: uid('n'), type: 'sink', item, target: null, kind: 'surplus', x: 0, y: 0 });
      left.forEach(p => { if (!newEdges.some(e => e.from === p.n.id && e.to === s.id)) newEdges.push({ id: uid('e'), from: p.n.id, to: s.id, item }); });
    }
  }
  layout(newNodes, newEdges);
  return { nodes: newNodes, edges: newEdges };
}

function layout(nodes, edges) {
  const ids = new Set(nodes.map(n => n.id));
  const preds = {}, succs = {};
  nodes.forEach(n => { preds[n.id] = new Set(); succs[n.id] = new Set(); });
  edges.forEach(e => { if (ids.has(e.from) && ids.has(e.to)) { preds[e.to].add(e.from); succs[e.from].add(e.to); } });
  // longest path from sources, cycle-safe via DFS ordering
  const depth = {}; nodes.forEach(n => depth[n.id] = 0);
  const order = []; const state = {};
  const visit = id => { if (state[id] === 2) return; if (state[id] === 1) return; state[id] = 1; preds[id].forEach(visit); state[id] = 2; order.push(id); };
  nodes.forEach(n => visit(n.id));
  const pos = {}; order.forEach((id, i) => pos[id] = i);
  for (const id of order) { let d = 0; preds[id].forEach(p => { if (pos[p] < pos[id]) d = Math.max(d, depth[p] + 1); }); depth[id] = d; }
  const maxD = Math.max(0, ...nodes.map(n => depth[n.id]));
  nodes.forEach(n => { if (n.type === 'sink') depth[n.id] = maxD + (nodes.some(m => m.type === 'recipe' && depth[m.id] === maxD) ? 1 : 0); });
  // pull sources right next to their first consumer
  nodes.forEach(n => { if (n.type === 'source' || (n.type === 'recipe' && !preds[n.id].size)) { let d = Infinity; succs[n.id].forEach(s => d = Math.min(d, depth[s] - 1)); if (isFinite(d) && d >= 0) depth[n.id] = d; } });
  const cols = {}; nodes.forEach(n => (cols[depth[n.id]] ||= []).push(n));
  const keys = Object.keys(cols).map(Number).sort((a, b) => a - b);
  const h = n => HEAD + nodeRows(n) * ROW + 8 + (n.type === 'recipe' ? 28 : 2);
  const yc = {};
  const place = col => { let y = 0; col.forEach(n => { yc[n.id] = y + h(n) / 2; y += h(n) + 36; }); const off = y / 2; col.forEach(n => yc[n.id] -= off); };
  keys.forEach(k => place(cols[k]));
  for (let pass = 0; pass < 6; pass++) {
    const dirKeys = pass % 2 ? [...keys].reverse() : keys;
    for (const k of dirKeys) {
      const nb = pass % 2 ? succs : preds;
      cols[k].forEach(n => { const ns = [...nb[n.id]]; n._b = ns.length ? ns.reduce((a, i) => a + yc[i], 0) / ns.length : yc[n.id]; });
      cols[k].sort((a, b) => a._b - b._b);
      place(cols[k]);
    }
  }
  keys.forEach((k, ci) => cols[k].forEach(n => { n.x = ci * (W + 130); n.y = Math.round((yc[n.id] - h(n) / 2) / 20) * 20; delete n._b; }));
}

/* ---------- modal plumbing ---------- */
const modal = $('#modal'), mbox = $('#modalBox');
function closeModal() { modal.hidden = true; mbox.innerHTML = ''; }
modal.addEventListener('pointerdown', e => { if (e.target === modal) closeModal(); });

function itemRow(list, i, kind) {
  const x = list[i];
  return `<div class="tgt" data-kind="${kind}" data-i="${i}">${x.item ? img(x.item) : '<span></span>'}<input class="inp" data-ac="item" autocomplete="off" placeholder="${t('itemPh')}" data-pf="item" value="${x.item ? esc(tn(x.item)) : ''}"><input class="inp" type="number" min="0" step="any" data-pf="rate" value="${x.rate ?? ''}"><button class="xbtn" data-pa="rm" aria-label="${t('del')}">✕</button></div>`;
}
function recipesFor(item) {
  return RECIPE_LIST.filter(r => r.outs.some(o => o.item === item) && !EXTRACT.has(r.Machine) && !isGenRecipe(r) && r.Machine !== 'Space Elevator' && r.Machine !== 'FICSMAS Gift Tree')
    .sort((a, b) => (a.Alternate ? 1 : 0) - (b.Alternate ? 1 : 0) || tn(a.Name).localeCompare(tn(b.Name), lang));
}
function recipeChips(x, i) {
  const rs = x.item ? recipesFor(x.item) : [];
  if (rs.length < 2 && !(x.recipe && rs.length)) return '';
  const chip = (name, label, on) => `<button class="chip rc${on ? ' on' : ''}" data-rcp="${i}" data-r="${esc(name)}">${label}</button>`;
  return `<div class="rcps" data-tip="plRecipeTip"><span class="rl">${t('plRecipe')}</span>${chip('', t('plAuto'), !x.recipe)}${rs.map(r => chip(r.Name, `${r.Alternate ? `<span class="alt">${t('alt')}</span>` : ''}<span class="rn">${esc(tn(r.Name))}</span><span class="io">${r.ins.map(p => img(p.item)).join('')}</span>`, x.recipe === r.Name)).join('')}</div>`;
}
function altListHTML(filter = '') {
  const q = norm(filter);
  const alts = RECIPE_LIST.filter(r => r.Alternate && (!q || norm(tn(r.Name) + ' ' + r.Name + ' ' + r.outs.map(o => tn(o.item)).join(' ')).includes(q)));
  alts.sort((a, b) => tn(a.main).localeCompare(tn(b.main), lang) || tn(a.Name).localeCompare(tn(b.Name), lang));
  const on = new Set(PL.alts);
  return alts.map(r => `<label class="alti"><input type="checkbox" data-alt="${esc(r.Name)}"${on.has(r.Name) ? ' checked' : ''}>${img(r.main)}<span class="rec">${esc(tn(r.Name))}</span><span class="io">${r.ins.map(i => img(i.item)).join('')}→${r.outs.map(i => img(i.item)).join('')}</span></label>`).join('');
}
function openPlanner() {
  ensureItemList(); closePalette(); plResult = null;
  modal.hidden = false;
  mbox.innerHTML = `<div class="mh"><img src="ui/numbers.png" class="inv" width="22" alt=""><h2>${t('plTitle')}</h2><button class="btn x" data-pa="close">${t('close')}</button></div>
  <div class="mb"><div>
    <div class="sec" style="padding:0 0 12px;border:0"><h3>${t('plTargets')}</h3><div id="plT"></div><button class="btn" data-pa="addT"><img src="ui/add.png" alt="">${t('plAddTarget')}</button></div>
    <div class="sec" style="padding:12px 0;border-top:1px solid var(--line);border-bottom:0"><h3>${t('plAvail')}</h3><p class="muted" style="margin:0 0 8px;font-size:12px">${t('plAvailHelp')}</p><div id="plA"></div><button class="btn" data-pa="addA"><img src="ui/add.png" alt="">${t('plAddAvail')}</button></div>
    <div class="sec checks" style="padding:12px 0;border-top:1px solid var(--line);border-bottom:0"><h3>${t('plOptions')}</h3>
      <div class="field"><label>${t('plGoal')}</label><div class="chips">${['res', 'mach', 'pow'].map(g => `<button class="chip${PL.goal === g ? ' on' : ''}" data-goal="${g}">${t(g === 'res' ? 'plGoalRes' : g === 'mach' ? 'plGoalMach' : 'plGoalPow')}</button>`).join('')}</div></div>
      <label><input type="checkbox" data-opt="round"${PL.round ? ' checked' : ''}>${t('plRound')}</label>
      <label><input type="checkbox" data-opt="extract"${PL.extract ? ' checked' : ''}>${t('plExtract')}</label>
      <div class="chips" style="margin:2px 0 6px 24px">${MULTI.Miner.Machines.map(m => `<button class="chip${PL.miner === m.Name ? ' on' : ''}" data-miner="${esc(m.Name)}">${esc(tn(m.Name))}</button>`).join('')}</div>
      <label><input type="checkbox" data-opt="conv"${PL.conv ? ' checked' : ''}>${t('plConv')}</label>
      <label><input type="checkbox" data-opt="ficsmas"${PL.ficsmas ? ' checked' : ''}>${t('plFicsmas')}</label>
    </div>
  </div><div>
    <h3 style="margin:0 0 8px;font:600 13px var(--head);letter-spacing:.12em;text-transform:uppercase;color:var(--orange);display:flex;align-items:center;gap:8px">${t('plAlts')}<span class="muted" id="altCount" style="margin-left:auto"></span></h3>
    <div style="display:flex;gap:6px;margin-bottom:6px"><input class="inp" id="altQ" placeholder="${t('searchAlt')}"><button class="btn" data-pa="altAll">${t('all')}</button><button class="btn" data-pa="altNone">${t('noneBtn')}</button></div>
    <div class="altlist" id="altList">${altListHTML()}</div>
    <div id="plRes"></div>
  </div></div>
  <div class="mf"><div class="chips">${['replace', 'append'].map(p => `<button class="chip${PL.place === p ? ' on' : ''}" data-place="${p}">${t(p === 'replace' ? 'plReplace' : 'plAppend')}</button>`).join('')}</div><span class="grow"></span>
    <button class="btn" data-pa="compute">${t('plCompute')}</button><button class="btn primary" data-pa="place">${t('plPlace')}</button></div>`;
  drawPlRows(); updAltCount();
  if (PL.targets.some(x => x.item)) showPlanResult();
}
function drawPlRows() {
  $('#plT').innerHTML = PL.targets.map((x, i) => itemRow(PL.targets, i, 'targets') + recipeChips(x, i)).join('');
  $('#plA').innerHTML = PL.avail.map((_, i) => itemRow(PL.avail, i, 'avail')).join('');
}
function updAltCount() { const c = $('#altCount'); if (c) c.textContent = `${PL.alts.length} / ${RECIPE_LIST.filter(r => r.Alternate).length}`; }
function showPlanResult() {
  plResult = computePlan(); const box = $('#plRes'); if (!box) return;
  if (plResult.error) { box.innerHTML = `<div class="result bad">${esc(plResult.error)}</div>`; return; }
  const raw = Object.entries(plResult.imports).sort((a, b) => b[1] - a[1]);
  box.innerHTML = `<div class="result"><h3 style="margin:0 0 6px;font:600 13px var(--head);letter-spacing:.12em;text-transform:uppercase;color:var(--orange)">${t('plResult')}</h3>
    <div class="kv"><span class="k">${t('machines')}</span><span class="v">${plResult.machines}</span></div>
    <div class="kv"><span class="k">${t('power')}</span><span class="v">${fmtMW(-plResult.power)}</span></div>
    ${raw.map(([k, v]) => `<div class="kv">${img(k)}<span class="k ${RAW.has(k) ? '' : 'warnc'}">${esc(tn(k))}${RAW.has(k) ? '' : ' · ' + t('plImport')}</span><span class="v">${fmt(v)}<small>${t('perMin')}</small></span></div>`).join('')}</div>`;
}
let plTimer;
const plLive = () => { clearTimeout(plTimer); plTimer = setTimeout(() => { savePL(); showPlanResult(); }, 250); };
mbox.addEventListener('input', e => {
  if (e.target.id === 'altQ') { $('#altList').innerHTML = altListHTML(e.target.value); return; }
  const row = e.target.closest('.tgt'); if (!row) return;
  const list = PL[row.dataset.kind], i = +row.dataset.i;
  if (e.target.dataset.pf === 'rate') { list[i].rate = +e.target.value || 0; plLive(); }
  else if (e.target.dataset.pf === 'item') {
    const it = itemFromLabel(e.target.value);
    if (it && it !== list[i].item) {
      list[i].item = it; row.firstElementChild.outerHTML = img(it);
      if (row.dataset.kind === 'targets') { delete list[i].recipe; const nx = row.nextElementSibling; if (nx && nx.classList.contains('rcps')) nx.outerHTML = ''; row.insertAdjacentHTML('afterend', recipeChips(list[i], i)); }
      plLive();
    }
  }
});
mbox.addEventListener('change', e => {
  if (e.target.dataset.alt) { const n = e.target.dataset.alt; PL.alts = e.target.checked ? [...new Set([...PL.alts, n])] : PL.alts.filter(x => x !== n); updAltCount(); plLive(); }
  else if (e.target.dataset.opt) { PL[e.target.dataset.opt] = e.target.checked; plLive(); }
});
mbox.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const a = b.dataset.pa;
  if (a === 'close') closeModal();
  else if (a === 'addT') { PL.targets.push({ item: '', rate: 10 }); drawPlRows(); $$('#plT .tgt:last-child input')[0].focus(); }
  else if (a === 'addA') { PL.avail.push({ item: '', rate: 60 }); drawPlRows(); $$('#plA .tgt:last-child input')[0].focus(); }
  else if (a === 'rm') { const row = b.closest('.tgt'); PL[row.dataset.kind].splice(+row.dataset.i, 1); drawPlRows(); plLive(); }
  else if (a === 'altAll' || a === 'altNone') { const q = norm($('#altQ').value); const vis = RECIPE_LIST.filter(r => r.Alternate && (!q || norm(tn(r.Name) + ' ' + r.Name + ' ' + r.outs.map(o => tn(o.item)).join(' ')).includes(q))).map(r => r.Name); PL.alts = a === 'altAll' ? [...new Set([...PL.alts, ...vis])] : PL.alts.filter(x => !vis.includes(x)); $('#altList').innerHTML = altListHTML($('#altQ').value); updAltCount(); plLive(); }
  else if (b.dataset.rcp != null) { const x = PL.targets[+b.dataset.rcp]; if (b.dataset.r) x.recipe = b.dataset.r; else delete x.recipe; $$('.chip', b.parentElement).forEach(c => c.classList.toggle('on', c === b)); plLive(); }
  else if (b.dataset.goal) { PL.goal = b.dataset.goal; $$('[data-goal]', mbox).forEach(x => x.classList.toggle('on', x === b)); plLive(); }
  else if (b.dataset.miner) { PL.miner = b.dataset.miner; $$('[data-miner]', mbox).forEach(x => x.classList.toggle('on', x === b)); plLive(); }
  else if (b.dataset.place) { PL.place = b.dataset.place; $$('[data-place]', mbox).forEach(x => x.classList.toggle('on', x === b)); savePL(); }
  else if (a === 'compute') { savePL(); showPlanResult(); }
  else if (a === 'place') {
    savePL(); showPlanResult(); if (!plResult || plResult.error) return;
    commit();
    const g = buildFromPlan(plResult);
    if (PL.place === 'replace') { S.nodes = []; S.edges = []; }
    else if (S.nodes.length) { const maxX = Math.max(...S.nodes.map(n => n.x + W)); const minY = Math.min(...S.nodes.map(n => n.y)); const gy = Math.min(...g.nodes.map(n => n.y)); g.nodes.forEach(n => { n.x += maxX + 200; n.y += minY - gy; }); }
    S.nodes.push(...g.nodes); S.edges.push(...g.edges);
    sel = new Set(g.nodes.map(n => n.id)); selEdge = null;
    closeModal(); render(); fitView();
  }
});

function openHelp() {
  modal.hidden = false;
  mbox.innerHTML = `<div class="mh"><img src="ui/help.png" class="inv" width="22" alt=""><h2>${t('helpTitle')}</h2><button class="btn x" data-pa="close">${t('close')}</button></div>
  <div style="padding:18px;overflow:auto"><div class="help-grid">${t('h').map(([k, v]) => `<div>${k.split(' / ').map(s => `<kbd>${esc(s)}</kbd>`).join(' / ')}</div><div>${esc(v)}</div>`).join('')}</div>
  <p class="muted" style="margin:18px 0 0">${esc(t('helpLegend'))}</p></div>`;
}

/* =====================================================================
   MAP VIEW
   ===================================================================== */
const MAPN = window.MAP_NODES || [];
const MAP_PX = 4096, MAP_MIN_X = -324698.832031, MAP_MIN_Y = -375000, MAP_SIZE = 750000;
const mapEl = $('#mapView'), mcv = $('#mapCv'), mctx = mcv.getContext('2d'), mpop = $('#mapPop');
const mapImg = new Image(); let mapReady = false;
const PUR_COL = { Impure: '#ef4b4b', Normal: '#f2c037', Pure: '#6cc04a' };
const PUR_F = { Impure: 0.5, Normal: 1, Pure: 2 };
const mapIconName = it => it === 'Geyser' ? 'Geothermal Generator' : it;
const iconCache = {};
const iconImg = it => { const k = mapIconName(it); if (!iconCache[k]) { const im = new Image(); im.onload = () => mapMode && drawMap(); im.src = icon(k); iconCache[k] = im; } return iconCache[k]; };
MAPN.forEach(o => { o.px = (o.x - MAP_MIN_X) / MAP_SIZE * MAP_PX; o.py = (o.y - MAP_MIN_Y) / MAP_SIZE * MAP_PX; });
const MAP_BY_ID = {}; MAPN.forEach(o => MAP_BY_ID[o.id] = o);
const SATS = {}; MAPN.forEach(o => { if (o.k === 'sat') (SATS[o.core] ||= []).push(o); });
const MAP_ITEMS = [...new Set(MAPN.filter(o => o.k !== 'core').map(o => o.item))];
let MF = Object.assign({ items: MAP_ITEMS.filter(i => i !== 'Water'), pur: ['Impure', 'Normal', 'Pure'], used: 'all' }, JSON.parse(localStorage.getItem('fp.mapf') || '{}'));
const saveMF = () => localStorage.setItem('fp.mapf', JSON.stringify(MF));
let MV = JSON.parse(localStorage.getItem('fp.mapv') || 'null');
let mapMode = false, mapSel = null, mapHover = null, mdrag = null, mapMulti = new Set(), mapFocus = new Set(), mapBox = null, mapGroup = localStorage.getItem('fp.mapgroup') !== '0';

const mapIds = n => n.mapNodes || (n.mapNode ? [n.mapNode] : []);
var OTHER = null;
window.addEventListener('storage', e => { if (e.key && e.key.startsWith('fp.f')) { OTHER = null; if (mapMode) { drawMap(); renderMapFilters(); } } }); // map node id -> '@facId:nodeId' for the other saved factories (cached)
function otherUsed() {
  if (OTHER && OTHER.cur === FAC.cur) return OTHER.m;
  const m = {};
  FAC.list.forEach(f => { if (f.id === FAC.cur) return; try { const st = JSON.parse(localStorage.getItem('fp.f.' + f.id)); (st && st.nodes || []).forEach(n => mapIds(n).forEach(id => { if (!m[id]) m[id] = '@' + f.id + ':' + n.id; })); } catch (e) {} });
  OTHER = { cur: FAC.cur, n: FAC.list.length, m }; return m;
}
function usedMap() { const m = { ...otherUsed() }; S.nodes.forEach(n => mapIds(n).forEach(id => m[id] = n.id)); return m; }
const isOther = v => typeof v === 'string' && v[0] === '@';
const otherFac = v => { const fid = v.slice(1, v.indexOf(':')); return FAC.list.find(f => f.id === fid); };
function mapVisible(o, used) {
  if (o.k === 'core') { const sats = SATS[o.id] || []; return MF.items.includes(o.item) && sats.some(s => mapVisible(s, used)); }
  if (!MF.items.includes(o.item) || !MF.pur.includes(o.p)) return false;
  if (MF.used === 'free' && used[o.id]) return false;
  if (MF.used === 'used' && !used[o.id]) return false;
  return true;
}
function mapFit() {
  const r = mapEl.getBoundingClientRect();
  const z = Math.min(r.width, r.height) / MAP_PX * 1.05;
  MV = { z, x: (r.width - MAP_PX * z) / 2, y: (r.height - MAP_PX * z) / 2 };
}
function drawMap() {
  if (!mapMode) return;
  const r = mapEl.getBoundingClientRect(); const dpr = devicePixelRatio || 1;
  if (mcv.width !== Math.round(r.width * dpr) || mcv.height !== Math.round(r.height * dpr)) { mcv.width = Math.round(r.width * dpr); mcv.height = Math.round(r.height * dpr); }
  if (!MV) mapFit();
  const c = mctx; c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.fillStyle = '#3b5a66'; c.fillRect(0, 0, r.width, r.height);
  c.imageSmoothingQuality = 'high';
  if (mapReady) c.drawImage(mapImg, MV.x, MV.y, MAP_PX * MV.z, MAP_PX * MV.z);
  const used = usedMap();
  const rad = Math.max(7, Math.min(15, 5 + MV.z * 14));
  const list = MAPN.filter(o => mapVisible(o, used));
  // well cores: dashed rings joining satellites
  for (const o of list) if (o.k === 'core') {
    const sx = MV.x + o.px * MV.z, sy = MV.y + o.py * MV.z;
    let R = 0; (SATS[o.id] || []).forEach(s => R = Math.max(R, Math.hypot(s.px - o.px, s.py - o.py) * MV.z));
    c.save(); c.setLineDash([4, 4]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(sx, sy, R + rad + 2, 0, Math.PI * 2); c.stroke(); c.restore();
    c.fillStyle = 'rgba(20,20,20,.85)'; c.beginPath(); c.arc(sx, sy, rad * 0.55, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke();
  }
  for (const o of list) {
    if (o.k === 'core') continue;
    const sx = MV.x + o.px * MV.z, sy = MV.y + o.py * MV.z;
    if (sx < -30 || sy < -30 || sx > r.width + 30 || sy > r.height + 30) continue;
    const rr = o.k === 'sat' ? rad * 0.8 : rad;
    const isUsed = !!used[o.id], isOth = isOther(used[o.id]), isSel = mapMulti.has(o.id) || mapFocus.has(o.id) || mapSel === o.id || (mapSel && MAP_BY_ID[mapSel]?.k === 'core' && o.core === mapSel), isHov = mapHover === o.id;
    c.beginPath(); c.arc(sx, sy, rr + 3, 0, Math.PI * 2);
    c.fillStyle = PUR_COL[o.p]; c.fill();
    c.beginPath(); c.arc(sx, sy, rr, 0, Math.PI * 2);
    c.fillStyle = isOth ? '#c9dbe6' : isUsed ? '#ffd2a6' : '#ece7dc'; c.fill();
    const im = iconImg(o.item);
    if (im.complete && im.naturalWidth) c.drawImage(im, sx - rr * 0.8, sy - rr * 0.8, rr * 1.6, rr * 1.6);
    if (isUsed) { c.lineWidth = 2.5; c.strokeStyle = isOth ? '#5fa8d3' : '#fa9549'; if (isOth) c.setLineDash([4, 3]); c.beginPath(); c.arc(sx, sy, rr + 6, 0, Math.PI * 2); c.stroke(); c.setLineDash([]); }
    if (isSel || isHov) { c.lineWidth = 2; c.strokeStyle = '#fff'; c.beginPath(); c.arc(sx, sy, rr + (isUsed ? 9 : 6), 0, Math.PI * 2); c.stroke(); }
  }
  if (mapBox) { const x = Math.min(mapBox.x0, mapBox.x1), y = Math.min(mapBox.y0, mapBox.y1), w = Math.abs(mapBox.x1 - mapBox.x0), h = Math.abs(mapBox.y1 - mapBox.y0);
    c.fillStyle = 'rgba(250,149,73,.12)'; c.fillRect(x, y, w, h); c.setLineDash([5, 4]); c.strokeStyle = '#fa9549'; c.lineWidth = 1.5; c.strokeRect(x + .5, y + .5, w, h); c.setLineDash([]); }
  $('#mapZoom').textContent = Math.round(MV.z / (Math.min(mapEl.clientWidth, mapEl.clientHeight) / MAP_PX) * 100) + ' %';
  if (mapSel) placePop();
}
function mapHit(cx, cy) {
  const r = mcv.getBoundingClientRect(); const x = cx - r.left, y = cy - r.top;
  const used = usedMap(); const rad = Math.max(7, Math.min(15, 5 + MV.z * 14));
  let best = null, bd = Infinity;
  for (const o of MAPN) {
    if (!mapVisible(o, used)) continue;
    const d = Math.hypot(MV.x + o.px * MV.z - x, MV.y + o.py * MV.z - y);
    const lim = (o.k === 'core' ? rad * 0.6 : o.k === 'sat' ? rad * 0.8 : rad) + 4;
    if (d < lim && d < bd) { bd = d; best = o; }
  }
  return best;
}
function extractorRecipe(o) {
  if (o.k === 'geyser') return 'Geothermal Generator';
  if (o.k === 'sat') return { 'Water': 'Well Water', 'Crude Oil': 'Oil Well', 'Nitrogen Gas': 'Nitrogen Gas' }[o.item];
  return o.item === 'Crude Oil' ? 'Crude Oil' : o.item;
}
function capacityHTML(o) {
  const f = PUR_F[o.p];
  if (o.k === 'geyser') return `<div class="kv"><span class="k">${t('power')}</span><span class="v ok">+${fmtMW(200 * f)}</span></div>`;
  if (o.k === 'sat') return `<div class="kv"><span class="k">${t('mapRate')}</span><span class="v">${fmt(60 * f)}<small>${t('perMin')}</small> → ${fmt(150 * f)}<small>${t('perMin')}</small> (250 %)</span></div>`;
  if (o.item === 'Crude Oil') return `<div class="kv"><span class="k">${tn('Oil Extractor')}</span><span class="v">${fmt(120 * f)}<small>${t('perMin')}</small> → ${fmt(300 * f)}<small>${t('perMin')}</small> (250 %)</span></div>`;
  return [['Miner Mk.1', 60], ['Miner Mk.2', 120], ['Miner Mk.3', 240]].map(([m, b]) => { const v = Math.min(b * f * 2.5, 1200); return `<div class="kv"><span class="k">${tn(m)}</span><span class="v">${fmt(b * f)}<small>${t('perMin')}</small> → ${fmt(v)}<small>${t('perMin')}</small></span></div>`; }).join('') + `<div class="kv"><span class="k muted" style="font-size:12px">${t('mapOcNote')}</span></div>`;
}
function openPop(o) {
  mapSel = o.id; const used = usedMap();
  const kind = { node: t('mapNode'), geyser: t('mapGeyser'), sat: t('mapSat'), core: t('mapWell') }[o.k];
  let body, actions;
  if (o.k === 'core') {
    const sats = SATS[o.id] || [];
    const cnt = { Impure: 0, Normal: 0, Pure: 0 }; let tot = 0; sats.forEach(s => { cnt[s.p]++; tot += 60 * PUR_F[s.p]; });
    const free = sats.filter(s => !used[s.id]);
    body = `<div class="kv"><span class="k">${t('mapSats')}</span><span class="v">${sats.length}</span></div>
      <div class="kv"><span class="k">${t('purity')}</span><span class="v pdots">${['Impure', 'Normal', 'Pure'].filter(p => cnt[p]).map(p => `<i style="color:${PUR_COL[p]}">● ${cnt[p]}</i>`).join('')}</span></div>
      <div class="kv"><span class="k">${t('mapRate')}</span><span class="v">${fmt(tot)}<small>${t('perMin')}</small> → ${fmt(tot * 2.5)}<small>${t('perMin')}</small> (250 %)</span></div>`;
    const own = sats.some(s => used[s.id] && !isOther(used[s.id]));
    const facs = [...new Set(sats.map(s => used[s.id]).filter(isOther).map(v => otherFac(v)).filter(Boolean))];
    actions = (free.length ? `<button class="btn primary" data-mp="addAll"><img src="ui/add.png" alt="">${t('mapAddWell')} (${free.length})</button>` : '')
      + (own ? `<button class="btn" data-mp="goto">${t('mapGoto')}</button>` : '')
      + facs.map(f => `<button class="btn" data-mp="openfac" data-fac="${f.id}"><img src="ui/waypoints.png" alt="">${esc(f.name)}</button>`).join('');
  } else {
    body = `<div class="kv"><span class="k">${t('purity')}</span><span class="v" style="color:${PUR_COL[o.p]};font-weight:600">${tn(o.p)}</span></div>${capacityHTML(o)}`;
    const u = used[o.id], of = isOther(u) && otherFac(u);
    if (of) body += `<div class="kv"><span class="k">${t('mapUsedBy')}</span><span class="v" style="color:#5fa8d3;font-weight:600">${esc(of.name)}</span></div>`;
    actions = of ? `<button class="btn" data-mp="openfac" data-fac="${of.id}"><img src="ui/waypoints.png" alt="">${t('mapOpenFac')}</button>`
      : u ? `<button class="btn" data-mp="goto">${t('mapGoto')}</button><button class="btn danger" data-mp="unlink">${t('mapUnlink')}</button>` : `<button class="btn primary" data-mp="add"><img src="ui/add.png" alt="">${t('mapAdd')}</button>`;
  }
  mpop.innerHTML = `<button class="xbtn x" data-mp="close" aria-label="${t('close')}">✕</button>
    <div class="ph">${img(mapIconName(o.item))}<div><div class="nm">${esc(tn(o.item))}${(() => { const vs = o.k === 'core' ? (SATS[o.id] || []).map(s => used[s.id]) : [used[o.id]]; return vs.some(v => v && !isOther(v)) ? `<span class="used-tag">${t('mapUsed')}</span>` : vs.some(isOther) ? `<span class="used-tag oth">${t('mapUsedOther')}</span>` : ''; })()}</div><div class="sb">${kind} · X ${fmt(o.x / 100)} m · Y ${fmt(o.y / 100)} m</div></div></div>
    <div class="pb">${body}<div class="btns">${actions}</div></div>`;
  mpop.hidden = false; drawMap();
}
function placePop() {
  const o = MAP_BY_ID[mapSel]; if (!o || mpop.hidden) return;
  const W2 = mapEl.clientWidth, H2 = mapEl.clientHeight;
  let x = MV.x + o.px * MV.z + 22, y = MV.y + o.py * MV.z - 30;
  const pw = mpop.offsetWidth, ph = mpop.offsetHeight;
  if (x + pw > W2 - 10) x = MV.x + o.px * MV.z - pw - 22;
  x = Math.max(10, x); y = Math.max(10, Math.min(y, H2 - ph - 10));
  mpop.style.left = x + 'px'; mpop.style.top = y + 'px';
}
function closePop() { mapSel = null; mapFocus.clear(); mpop.hidden = true; drawMap(); }
function unlinkMap(n, id) {
  const ids = mapIds(n); if (!ids.includes(id)) return;
  const rest = ids.filter(x => x !== id);
  if (n.type === 'recipe' && rest.length) n.count = rest.length;
  delete n.mapNode; delete n.mapNodes;
  if (rest.length > 1) n.mapNodes = rest; else if (rest.length) n.mapNode = rest[0];
}
/* add map nodes to the factory; with `group`, identical ones (same extractor, same purity) share one machine */
function addFromMap(list, group = false) {
  if (!list.length) return;
  commit();
  const r = canvas.getBoundingClientRect();
  let cx = ((r.width || 800) / 2 - S.view.x) / S.view.z - W / 2, cy = ((r.height || 600) / 2 - S.view.y) / S.view.z - 60;
  const buckets = [];
  for (const o of list) {
    const rn = extractorRecipe(o); if (!RECIPES[rn]) continue;
    const k = rn + '|' + o.p;
    const b = group && buckets.find(x => x.k === k);
    if (b) b.os.push(o); else buckets.push({ k, rn, p: o.p, os: [o] });
  }
  const added = [];
  buckets.forEach((b, i) => {
    const rec = RECIPES[b.rn];
    const ids = b.os.map(o => o.id);
    const n = makeRecipeNode(b.rn, Math.round(cx / 20) * 20, Math.round((cy + i * 140) / 20) * 20, ids.length > 1 ? { mapNodes: ids } : { mapNode: ids[0] });
    if (ids.length > 1) n.count = ids.length;
    const mm = MULTI[rec.Machine];
    if (mm && mm.Capacities && mm.Capacities.some(c => c.Name === b.p)) n.purity = b.p;
    if (mm && mm.Machines) n.variant = PL.miner || n.variant;
    S.nodes.push(n); added.push(n.id);
  });
  sel = new Set(added); selEdge = null; render();
  const items = [...new Set(list.map(o => tn(o.item)))];
  toast(group && added.length < list.length ? `${list.length} → ${added.length} ${t('mapMachines')} · ${items.join(', ')} ${t('mapAdded')}` : `${added.length} × ${items.join(', ')} ${t('mapAdded')}`);
}
/* ---- multi-selection on the map ---- */
const mbar = document.createElement('div'); mbar.id = 'mapMultiBar'; mbar.hidden = true; mapEl.appendChild(mbar);
function selectable(o, used) { return o && o.k !== 'core' && !used[o.id]; }
function toggleMulti(o) {
  const used = usedMap();
  const ids = o.k === 'core' ? (SATS[o.id] || []).filter(s => mapVisible(s, used) && selectable(s, used)).map(s => s.id) : selectable(o, used) ? [o.id] : [];
  if (!ids.length) return;
  const allIn = ids.every(id => mapMulti.has(id));
  ids.forEach(id => allIn ? mapMulti.delete(id) : mapMulti.add(id));
  closePopOnly(); renderMultiBar(); drawMap();
}
function closePopOnly() { mapSel = null; mpop.hidden = true; }
function renderMultiBar() {
  const used = usedMap();
  [...mapMulti].forEach(id => { if (!MAP_BY_ID[id] || used[id]) mapMulti.delete(id); });
  if (!mapMulti.size) { mbar.hidden = true; return; }
  const os = [...mapMulti].map(id => MAP_BY_ID[id]);
  const groups = {}; os.forEach(o => { const k = o.item + '|' + o.p; (groups[k] ||= { item: o.item, p: o.p, n: 0 }).n++; });
  const gl = Object.values(groups).sort((a, b) => a.item.localeCompare(b.item) || ['Impure', 'Normal', 'Pure'].indexOf(a.p) - ['Impure', 'Normal', 'Pure'].indexOf(b.p));
  mbar.innerHTML = `<div class="mm-head"><b>${mapMulti.size}</b> ${t('mapMulti')}<button class="xbtn" data-mm="clear" aria-label="${t('mapClearSel')}">✕</button></div>
    <div class="mm-groups">${gl.map(g => `<span class="mm-g" style="--pc:${PUR_COL[g.p]}" title="${esc(tn(g.item))}">${img(mapIconName(g.item))}<b>${g.n}×</b>${esc(tn(g.item))} · ${esc(tn(g.p))}</span>`).join('')}</div>
    <label class="mm-chk" data-tip="mapGroupTip"><input type="checkbox" data-mm="group"${mapGroup ? ' checked' : ''}>${t('mapGroup')}</label>
    <div class="mm-btns"><button class="btn" data-mm="clear">${t('mapClearSel')}</button><button class="btn primary" data-mm="add"><img src="ui/add.png" alt="">${t('mapAddSel')}${mapGroup ? ` (${gl.length} ${t('mapMachines')})` : ''}</button></div>`;
  mbar.hidden = false;
}
mbar.addEventListener('change', e => { if (e.target.dataset.mm === 'group') { mapGroup = e.target.checked; localStorage.setItem('fp.mapgroup', mapGroup ? '1' : '0'); renderMultiBar(); } });
mbar.addEventListener('click', e => {
  const b = e.target.closest('button[data-mm]'); if (!b) return;
  if (b.dataset.mm === 'clear') { mapMulti.clear(); renderMultiBar(); drawMap(); }
  else if (b.dataset.mm === 'add') {
    const os = [...mapMulti].map(id => MAP_BY_ID[id]).filter(Boolean);
    mapMulti.clear(); addFromMap(os, mapGroup); renderMultiBar(); renderMapFilters(); drawMap();
  }
});
mpop.addEventListener('click', e => {
  const b = e.target.closest('[data-mp]'); if (!b) return;
  const o = MAP_BY_ID[mapSel]; if (!o) return;
  const a = b.dataset.mp; const used = usedMap();
  if (a === 'close') closePop();
  else if (a === 'add') { addFromMap([o]); openPop(o); }
  else if (a === 'addAll') { addFromMap((SATS[o.id] || []).filter(s => !used[s.id]), mapGroup); openPop(o); }
  else if (a === 'openfac') { const fid = b.dataset.fac; switchFactory(fid); const u2 = usedMap(); const ids = (o.k === 'core' ? (SATS[o.id] || []).map(s => u2[s.id]) : [u2[o.id]]).filter(x => x && !isOther(x)); toast(`${t('mapOpened')} ${curFac().name}`); if (ids.length) { mapFocus = new Set(o.k === 'core' ? (SATS[o.id] || []).map(s => s.id) : [o.id]); } openPop(o); }
  else if (a === 'unlink') { const id = used[o.id]; if (isOther(id)) return; commit(); const n = byId(id); if (n) unlinkMap(n, o.id); render(); openPop(o); }
  else if (a === 'goto') {
    const ids = (o.k === 'core' ? (SATS[o.id] || []).map(s => used[s.id]) : [used[o.id]]).filter(x => x && !isOther(x));
    setView('factory'); sel = new Set(ids); selEdge = null;
    const n = byId(ids[0]); if (n) { const r = canvas.getBoundingClientRect(); S.view.x = r.width / 2 - (n.x + W / 2) * S.view.z; S.view.y = r.height / 2 - (n.y + 60) * S.view.z; }
    render();
  }
});
mcv.addEventListener('pointerdown', e => { mdrag = { sx: e.clientX, sy: e.clientY, x: MV.x, y: MV.y, moved: false, box: e.shiftKey, add: e.shiftKey || e.metaKey || e.ctrlKey }; try { mcv.setPointerCapture(e.pointerId); } catch {} });
mcv.addEventListener('pointermove', e => {
  if (mdrag) {
    const dx = e.clientX - mdrag.sx, dy = e.clientY - mdrag.sy;
    if (!mdrag.moved && Math.hypot(dx, dy) < 4) return;
    mdrag.moved = true;
    if (mdrag.box) { const r = mcv.getBoundingClientRect(); mapBox = { x0: mdrag.sx - r.left, y0: mdrag.sy - r.top, x1: e.clientX - r.left, y1: e.clientY - r.top }; drawMap(); return; }
    mcv.classList.add('drag'); MV.x = mdrag.x + dx; MV.y = mdrag.y + dy; drawMap(); return;
  }
  const h = mapHit(e.clientX, e.clientY); const id = h ? h.id : null;
  mcv.classList.toggle('hover', !!h);
  if (id !== mapHover) { mapHover = id; drawMap(); }
});
mcv.addEventListener('pointerup', e => {
  const d = mdrag; mdrag = null; mcv.classList.remove('drag');
  if (d && d.moved && d.box && mapBox) {
    const x0 = Math.min(mapBox.x0, mapBox.x1), x1 = Math.max(mapBox.x0, mapBox.x1), y0 = Math.min(mapBox.y0, mapBox.y1), y1 = Math.max(mapBox.y0, mapBox.y1);
    mapBox = null; const used = usedMap();
    MAPN.forEach(o => { if (!mapVisible(o, used) || !selectable(o, used)) return; const sx = MV.x + o.px * MV.z, sy = MV.y + o.py * MV.z; if (sx >= x0 && sx <= x1 && sy >= y0 && sy <= y1) mapMulti.add(o.id); });
    closePopOnly(); renderMultiBar(); drawMap(); return;
  }
  if (d && d.moved) { localStorage.setItem('fp.mapv', JSON.stringify(MV)); return; }
  const h = mapHit(e.clientX, e.clientY);
  if (d && d.add) { if (h) toggleMulti(h); return; }
  if (h) openPop(h); else { closePop(); if (mapMulti.size) { mapMulti.clear(); renderMultiBar(); drawMap(); } }
});
mcv.addEventListener('wheel', e => {
  e.preventDefault();
  const zoomish = e.ctrlKey || (e.deltaMode === 1) || (e.deltaX === 0 && Number.isInteger(e.deltaY) && Math.abs(e.deltaY) >= 50);
  if (zoomish) {
    const r = mcv.getBoundingClientRect(); const cx = e.clientX - r.left, cy = e.clientY - r.top;
    const base = Math.min(r.width, r.height) / MAP_PX;
    const z = Math.min(base * 24, Math.max(base * 0.6, MV.z * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015))));
    MV.x = cx - (cx - MV.x) * z / MV.z; MV.y = cy - (cy - MV.y) * z / MV.z; MV.z = z;
  } else { MV.x -= e.deltaX; MV.y -= e.deltaY; }
  drawMap(); localStorage.setItem('fp.mapv', JSON.stringify(MV));
}, { passive: false });
mcv.addEventListener('dblclick', e => {
  const r = mcv.getBoundingClientRect(); const cx = e.clientX - r.left, cy = e.clientY - r.top; const z = MV.z * 2;
  MV.x = cx - (cx - MV.x) * 2; MV.y = cy - (cy - MV.y) * 2; MV.z = z; drawMap();
});

function renderMapFilters() {
  const used = usedMap();
  const counts = {}; MAPN.forEach(o => { if (o.k === 'core') return; const c = counts[o.item] ||= { n: 0, u: 0 }; c.n++; if (used[o.id]) c.u++; });
  const order = ['Iron Ore', 'Copper Ore', 'Limestone', 'Coal', 'Caterium Ore', 'Raw Quartz', 'Sulfur', 'Bauxite', 'Uranium', 'SAM', 'Crude Oil', 'Nitrogen Gas', 'Water', 'Geyser'];
  const items = [...MAP_ITEMS].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  $('#mapFilters').innerHTML = `<div class="ptitle">${t('mapTitle')}</div>
    <div class="sec"><h3>${t('purity')}</h3><div class="chips">${['Impure', 'Normal', 'Pure'].map(p => `<button class="chip pur-${purCls(p)}${MF.pur.includes(p) ? ' on' : ''}" data-mf-pur="${p}">${tn(p)}</button>`).join('')}</div></div>
    <div class="sec"><h3>${t('mapShow')}</h3><div class="chips">${[['all', 'mapAll'], ['free', 'mapFree'], ['used', 'mapUsedOnly']].map(([k, l]) => `<button class="chip${MF.used === k ? ' on' : ''}" data-mf-used="${k}">${t(l)}</button>`).join('')}</div></div>
    <div class="sec"><h3>${t('resources')}<span class="count"><button class="chip" data-mf-all="1" style="height:22px">${t('all')}</button> <button class="chip" data-mf-all="0" style="height:22px">${t('noneBtn')}</button></span></h3>
    ${items.map(it => `<label class="fres"><input type="checkbox" data-mf-item="${esc(it)}"${MF.items.includes(it) ? ' checked' : ''}>${img(mapIconName(it))}<span class="k">${esc(tn(it))}</span><span class="v">${counts[it].u ? `<b style="color:var(--orange)">${counts[it].u}</b> / ` : ''}${counts[it].n}</span></label>`).join('')}</div>
    ${MAPN.length ? '' : `<div class="sec"><div class="alert">${esc(t('mapNoData'))}</div></div>`}
    <div class="sec"><p class="muted" style="margin:0;font-size:12px">${t('mapHelp')}</p></div>`;
}
$('#mapFilters').addEventListener('change', e => {
  const it = e.target.dataset.mfItem; if (!it) return;
  MF.items = e.target.checked ? [...new Set([...MF.items, it])] : MF.items.filter(x => x !== it); saveMF(); closePop();
});
$('#mapFilters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.mfPur) { const p = b.dataset.mfPur; MF.pur = MF.pur.includes(p) ? MF.pur.filter(x => x !== p) : [...MF.pur, p]; }
  else if (b.dataset.mfUsed) MF.used = b.dataset.mfUsed;
  else if (b.dataset.mfAll) MF.items = b.dataset.mfAll === '1' ? [...MAP_ITEMS] : [];
  else return;
  saveMF(); renderMapFilters(); closePop();
});
function setView(v) {
  mapMode = v === 'map';
  $$('.tb.view').forEach(b => b.classList.toggle('on', b.dataset.view === v));
  canvas.hidden = mapMode; $('#summary').hidden = mapMode;
  mapEl.hidden = !mapMode; $('#mapFilters').hidden = !mapMode;
  $$('[data-act=add],[data-act=undo],[data-act=redo],[data-act=round],[data-act=fit],[data-act=snap]').forEach(b => b.style.visibility = mapMode ? 'hidden' : '');
  closePalette();
  if (mapMode) {
    $('#inspector').hidden = true;
    if (!mapImg.src) { mapImg.onload = () => { mapReady = true; drawMap(); }; mapImg.src = 'map/map.jpg'; }
    renderMapFilters(); requestAnimationFrame(drawMap);
  } else { mpop.hidden = true; mapSel = null; render(); }
  localStorage.setItem('fp.view', v);
}
window.addEventListener('resize', () => mapMode && drawMap());

/* =====================================================================
   TOOLBAR / MISC
   ===================================================================== */
let toastT;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 1800); }
const tip = $('#tooltip');
document.addEventListener('pointerover', e => {
  const b = e.target.closest('[data-tip]'); if (!b) { tip.hidden = true; return; }
  tip.textContent = t(b.dataset.tip); tip.hidden = false;
  const r = b.getBoundingClientRect(); tip.style.left = Math.min(r.left, innerWidth - 220) + 'px'; tip.style.top = r.bottom + 6 + 'px';
});
$('#topbar').addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'view') setView(b.dataset.view);
  else if (a === 'planner') openPlanner();
  else if (a === 'add') { const r = canvas.getBoundingClientRect(); openPalette(r.left + r.width / 2 - 210, r.top + 80); }
  else if (a === 'undo') undo();
  else if (a === 'redo') redo();
  else if (a === 'round') roundSel();
  else if (a === 'fit') fitView();
  else if (a === 'snap') toggleSnap();
  else if (a === 'install') installApp();
  else if (a === 'new') newFactory();
  else if (a === 'factories') toggleFacMenu();
  else if (a === 'export') {
    const blob = new Blob([JSON.stringify({ app: 'factory-planner', version: 1, nodes: S.nodes, edges: S.edges, nextId: S.nextId }, null, 1)], { type: 'application/json' });
    const u = URL.createObjectURL(blob); const l = document.createElement('a'); l.href = u; l.download = (curFac().name.replace(/[\\/:*?"<>|]+/g, '_').trim() || 'usine') + '.json'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
  }
  else if (a === 'import') $('#fileInput').click();
  else if (a === 'help') openHelp();
  else if (a === 'lang') { lang = lang === 'fr' ? 'en' : 'fr'; localStorage.setItem('fp.lang', lang); setFormatters(); applyLang(); renderFacMenu(); render(); if (mapMode) { renderMapFilters(); if (mapSel) openPop(MAP_BY_ID[mapSel]); } }
});
$('#fileInput').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try { const o = JSON.parse(await f.text()); if (!Array.isArray(o.nodes)) throw 0; const s = sanitize({ nodes: o.nodes, edges: o.edges || [], nextId: o.nextId, view: { ...S.view } }); newFactory(f.name.replace(/\.json$/i, ''), s); fitView(); toast(t('imported')); }
  catch (err) { toast(t('badFile')); }
  e.target.value = '';
});
/* ---------- factories ---------- */
const curFac = () => FAC.list.find(f => f.id === FAC.cur);
function resetSession() { hist.length = 0; future.length = 0; sel = new Set(); selEdge = null; }
function switchFactory(id) {
  if (id === FAC.cur) return;
  saveNow(); FAC.cur = id; saveFac(); OTHER = null;
  S = load(id) || blank(); resetSession(); closeFacMenu(); render(); mapMulti.clear(); mapFocus.clear(); if (mapMode) { renderMultiBar(); renderMapFilters(); if (mapSel && MAP_BY_ID[mapSel]) openPop(MAP_BY_ID[mapSel]); else drawMap(); } renderFacName();
}
function uniqueName(base) { let n = base, i = 2; while (FAC.list.some(f => f.name === n)) n = `${base} ${i++}`; return n; }
function newFactory(name, state) {
  saveNow();
  const id = 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  FAC.list.push({ id, name: uniqueName(name || t('facDefault')), t: Date.now() }); FAC.cur = id;
  S = state || blank(); resetSession(); saveNow(); closeFacMenu(); render(); if (mapMode) drawMap(); renderFacName();
  if (!state) toast(`${t('facCreated')} : ${curFac().name}`);
}
function renameFactory(id) {
  const f = FAC.list.find(f => f.id === id); const v = prompt(t('facRename'), f.name); if (!v || !v.trim()) return;
  f.name = v.trim(); saveFac(); renderFacName(); renderFacMenu();
}
function duplicateFactory(id) {
  saveNow(); const f = FAC.list.find(f => f.id === id);
  const st = JSON.parse(localStorage.getItem('fp.f.' + id) || 'null') || blank();
  newFactory(`${f.name} (${t('facCopy')})`, sanitize(st)); renderFacMenu();
}
function deleteFactory(id) {
  const f = FAC.list.find(f => f.id === id); if (!confirm(`${t('facDelete')} « ${f.name} » ?`)) return;
  localStorage.removeItem('fp.f.' + id); FAC.list = FAC.list.filter(x => x.id !== id);
  if (!FAC.list.length) { FAC.list.push({ id, name: t('facDefault'), t: Date.now() }); FAC.cur = null; }
  if (FAC.cur === id || !FAC.cur) { FAC.cur = FAC.list[0].id; S = load() || blank(); resetSession(); render(); if (mapMode) drawMap(); }
  saveFac(); renderFacName(); renderFacMenu();
}
const facMenu = $('#facMenu');
function renderFacName() { $('#facName').textContent = curFac().name; document.title = `${curFac().name} · Factory Planner`; }
function renderFacMenu() {
  if (facMenu.hidden) return;
  const fmtD = ts => new Date(ts).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  const count = id => { if (id === FAC.cur) return S.nodes.length; try { return (JSON.parse(localStorage.getItem('fp.f.' + id)) || { nodes: [] }).nodes.length; } catch (e) { return 0; } };
  facMenu.innerHTML = `<div class="fm-head">${t('facList')}<span>${FAC.list.length}</span></div>
    <div class="fm-list">${[...FAC.list].sort((a, b) => b.t - a.t).map(f => `<div class="fm-row${f.id === FAC.cur ? ' on' : ''}" data-fsw="${f.id}">
      <div class="fm-txt"><b>${esc(f.name)}</b><small>${count(f.id)} ${t('facNodes')} · ${fmtD(f.t)}</small></div>
      <button class="fm-btn" data-fren="${f.id}" title="${t('facRenameTip')}"><img src="ui/title.png" alt=""></button>
      <button class="fm-btn" data-fdup="${f.id}" title="${t('facDupTip')}"><img src="ui/copy.png" alt=""></button>
      <button class="fm-btn del" data-fdel="${f.id}" title="${t('facDelTip')}"><img src="ui/delete.png" alt=""></button></div>`).join('')}</div>
    <button class="fm-new" data-fnew="1"><img src="ui/add.png" alt="">${t('facNew')}</button>`;
}
function toggleFacMenu() { facMenu.hidden ? openFacMenu() : closeFacMenu(); }
function openFacMenu() { saveNow(); const r = $('[data-act=factories]').getBoundingClientRect(); facMenu.style.left = r.left + 'px'; facMenu.style.top = (r.bottom + 6) + 'px'; facMenu.hidden = false; renderFacMenu(); }
function closeFacMenu() { facMenu.hidden = true; }
facMenu.addEventListener('click', e => {
  const b = e.target.closest('[data-fren],[data-fdup],[data-fdel],[data-fnew],[data-fsw]'); if (!b) return;
  if (b.dataset.fren) renameFactory(b.dataset.fren);
  else if (b.dataset.fdup) duplicateFactory(b.dataset.fdup);
  else if (b.dataset.fdel) deleteFactory(b.dataset.fdel);
  else if (b.dataset.fnew) newFactory();
  else if (b.dataset.fsw) switchFactory(b.dataset.fsw);
});
document.addEventListener('pointerdown', e => { if (!facMenu.hidden && !e.target.closest('#facMenu,[data-act=factories]')) closeFacMenu(); });
function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  $('#langLabel').textContent = lang.toUpperCase();
  $('#empty').innerHTML = `<div class="card"><h2>${t('emptyTitle')}</h2><p>${t('emptyText')}</p><div class="btns"><button class="btn primary" data-e="planner"><img src="ui/numbers.png" alt="">${t('openPlanner')}</button><button class="btn" data-e="add"><img src="ui/add.png" alt="">${t('addMachine')}</button></div></div>`;
  ensureItemList();
}
$('#empty').addEventListener('click', e => { const b = e.target.closest('[data-e]'); if (!b) return; if (b.dataset.e === 'planner') openPlanner(); else { const r = canvas.getBoundingClientRect(); openPalette(r.left + r.width / 2 - 210, r.top + 80); } });
window.addEventListener('resize', applyView);

applyLang();
renderFacName();
render();
if (localStorage.getItem('fp.view') === 'map') setView('map');
window.__fp = { get S() { return S; }, get FAC() { return FAC; }, computePlan, buildFromPlan, PL, simplex, F: () => F, openPop: id => openPop(MAP_BY_ID[id]) };

/* =====================================================================
   INSTALLABLE APP (PWA)
   ===================================================================== */
let installEvt = null;
function installApp() {
  if (!installEvt) return;
  installEvt.prompt();
  installEvt.userChoice.finally(() => { installEvt = null; $('[data-act=install]').hidden = true; });
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; $('[data-act=install]').hidden = false; });
addEventListener('appinstalled', () => { installEvt = null; $('[data-act=install]').hidden = true; toast(t('installed')); });
if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

/* =====================================================================
   CALCULATOR (N)
   ===================================================================== */
// safe expression parser: + - * / ^ % ( ), × ÷, French decimal comma, "ans"
function calcEval(src, ans) {
  const str = src.replace(/×|x(?=\s*[\d(.])/g, '*').replace(/÷|:/g, '/').replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, '').toLowerCase();
  let i = 0;
  const peek = () => str[i];
  const num = () => {
    if (str.startsWith('ans', i)) { i += 3; return ans; }
    if (str.startsWith('pi', i)) { i += 2; return Math.PI; }
    const m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(str.slice(i)); if (!m) throw 0; i += m[0].length; return +m[0];
  };
  const atom = () => {
    if (peek() === '(') { i++; const v = expr(); if (peek() !== ')') throw 0; i++; return v; }
    if (peek() === '-') { i++; return -atom(); }
    if (peek() === '+') { i++; return atom(); }
    if (str.startsWith('sqrt', i)) { i += 4; return Math.sqrt(atom()); }
    return num();
  };
  const post = () => { let v = atom(); while (peek() === '%') { i++; v /= 100; } return v; };
  const pow = () => { const b = post(); if (peek() === '^') { i++; return Math.pow(b, unary()); } return b; };
  const unary = () => { if (peek() === '-') { i++; return -unary(); } return pow(); };
  const term = () => { let v = unary(); for (;;) { const c = peek(); if (c === '*') { i++; v *= unary(); } else if (c === '/') { i++; v /= unary(); } else if (c === '(' || (c && /[\d.ap]/.test(c))) v *= unary(); else return v; } };
  const expr = () => { let v = term(); for (;;) { const c = peek(); if (c === '+') { i++; v += term(); } else if (c === '-') { i++; v -= term(); } else return v; } };
  if (!str) return null;
  const v = expr(); if (i < str.length || !isFinite(v)) throw 0; return v;
}
const calcFmt = v => (Math.abs(v) >= 1e15 || (v !== 0 && Math.abs(v) < 1e-6)) ? v.toExponential(6) : (+v.toFixed(8)).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US', { maximumFractionDigits: 8 });
let CALC = Object.assign({ x: null, y: null, hist: [] }, JSON.parse(localStorage.getItem('fp.calc') || '{}'));
const saveCalc = () => localStorage.setItem('fp.calc', JSON.stringify(CALC));
let calcAns = 0, calcLast = null;
function buildCalc() {
  const el = document.createElement('div'); el.id = 'calc'; el.hidden = true;
  el.innerHTML = `<div class="ch"><img src="ui/numbers.png" class="inv" alt=""><span data-t="calc"></span><button class="cx" data-c="close" aria-label="close">✕</button></div>
    <div class="cb"><input class="inp" id="calcIn" autocomplete="off" spellcheck="false"><div class="cres" id="calcRes" data-c="copy"></div>
    <div class="ckeys">${['(', ')', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', ',', '⌫', '='].map(k => `<button data-k="${k}"${k === '=' ? ' class="eq"' : /[÷×−+%()]/.test(k) ? ' class="op"' : ''}>${k}</button>`).join('')}</div>
    <div class="chh"><span data-t="calcHist"></span><button data-c="clear" data-t="calcClear"></button></div><div class="chist" id="calcHist"></div>
    <div class="chelp" data-t="calcHelp"></div></div>`;
  document.body.appendChild(el);
  const inp = $('#calcIn', el);
  const update = () => {
    const r = $('#calcRes', el);
    try { calcLast = calcEval(inp.value, calcAns); r.textContent = calcLast == null ? '' : '= ' + calcFmt(calcLast); r.classList.remove('bad'); }
    catch { calcLast = null; r.textContent = inp.value.trim() ? t('calcErr') : ''; r.classList.add('bad'); }
  };
  const keep = () => {
    if (calcLast == null) return;
    CALC.hist.unshift({ e: inp.value.trim(), v: calcLast }); CALC.hist = CALC.hist.slice(0, 30); saveCalc();
    calcAns = calcLast; inp.value = calcFmt(calcLast).replace(/\s| /g, ''); drawHist(); update(); inp.select();
  };
  const drawHist = () => { $('#calcHist', el).innerHTML = CALC.hist.map((h, j) => `<div class="hrow" data-h="${j}"><span class="he">${esc(h.e)}</span><span class="hv">${calcFmt(h.v)}</span></div>`).join(''); };
  inp.addEventListener('input', update);
  inp.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Enter') { e.preventDefault(); keep(); }
    else if (e.key === 'Escape') { e.preventDefault(); toggleCalc(false); }
    else if (e.key === 'ArrowUp' && CALC.hist[0]) { e.preventDefault(); inp.value = CALC.hist[0].e; update(); }
  });
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k],[data-c],[data-h]'); if (!b) return;
    if (b.dataset.k) {
      const k = b.dataset.k;
      if (k === '=') keep();
      else if (k === '⌫') inp.value = inp.value.slice(0, -1);
      else inp.value += k;
      update(); inp.focus();
    } else if (b.dataset.c === 'close') toggleCalc(false);
    else if (b.dataset.c === 'clear') { CALC.hist = []; saveCalc(); drawHist(); inp.focus(); }
    else if (b.dataset.c === 'copy' && calcLast != null) { navigator.clipboard?.writeText(String(+calcLast.toFixed(8))).then(() => toast(t('calcCopied')), () => {}); }
    else if (b.dataset.h != null) { const h = CALC.hist[+b.dataset.h]; if (h) { inp.value = h.e; update(); inp.focus(); } }
  });
  // drag by the title bar
  const head = $('.ch', el);
  head.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    const r = el.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    const mv = ev => { CALC.x = Math.max(0, Math.min(innerWidth - r.width, ev.clientX - dx)); CALC.y = Math.max(0, Math.min(innerHeight - 40, ev.clientY - dy)); placeCalc(); };
    const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); saveCalc(); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); e.preventDefault();
  });
  drawHist();
  return el;
}
function placeCalc() {
  const el = $('#calc'); if (!el) return;
  const w = el.offsetWidth || 300, h = el.offsetHeight || 460;
  const x = CALC.x ?? innerWidth - w - 24, y = CALC.y ?? innerHeight - h - 24;
  el.style.left = Math.max(0, Math.min(innerWidth - w, x)) + 'px'; el.style.top = Math.max(0, Math.min(innerHeight - 40, y)) + 'px';
}
function toggleCalc(show) {
  const el = $('#calc') || buildCalc();
  el.hidden = show === undefined ? !el.hidden : !show;
  if (!el.hidden) { $$('[data-t]', el).forEach(x => x.textContent = t(x.dataset.t)); $('#calcIn', el).placeholder = t('calcPh'); placeCalc(); $('#calcIn', el).focus(); $('#calcIn', el).select(); }
}
addEventListener('resize', placeCalc);
})();
