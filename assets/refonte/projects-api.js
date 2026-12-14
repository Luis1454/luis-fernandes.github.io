// La base commune des projets (API) remplace la copie de projects-data.js, qui reste en secours si elle ne répond pas.
// La copie de départ, gardée avant que la base ne la remplace : elle dit quels textes ont changé depuis.
const COPIE = new Map(D.map((p) => [p.id, p]));
// Les cartes de l'accueil gardent leur texte choisi ; seul un titre ou un résumé modifié dans la base les remplace.
// L'accueil désigne deux projets autrement que la base.
const ALIAS_ACCUEIL = { lbr: 'lbr-telemetry', rel: 'relativistic-raytracer' };
function reporterSurAccueil(listes, base, copie) {
  const parId = new Map(base.map((p) => [p.id, p]));
  let change = false;
  for (const carte of Object.values(listes).flat()) {
    const id = ALIAS_ACCUEIL[carte.id] || carte.id, p = parId.get(id), avant = copie.get(id);
    if (!p || !avant) continue;
    if (p.t && p.t !== avant.t) { carte.title = p.t; change = true; }
    if (p.s && p.s !== avant.s) { carte.summary = p.s; change = true; }
  }
  return change;
}
// Les liens viennent toujours de la base, dans les deux langues : ceux écrits dans la page ne servent que si elle ne répond pas.
function reporterLiens(langues, base) {
  const parId = new Map(base.map((p) => [p.id, p]));
  for (const [langue, d] of Object.entries(langues)) {
    for (const carte of Object.values(d.lists).flat()) {
      const p = parId.get(ALIAS_ACCUEIL[carte.id] || carte.id);
      if (!p || (p.u || '') === (carte.url || '')) continue;
      carte.url = p.u || '';
      carte.linkLabel = carte.url.includes('youtu') ? (langue === 'fr' ? 'Voir la vidéo' : 'Watch the video') : d.code;
    }
  }
}
const projetsDeLaBase = fetch('https://portfolio-api.luisfernandestech.workers.dev/projets', { signal: AbortSignal.timeout(4000) })
  .then((r) => (r.ok ? r.json() : Promise.reject()))
  .then(({ projets }) => {
    if (!Array.isArray(projets) || !projets.length) return false;
    D.splice(0, D.length, ...projets);
    return true;
  })
  .catch(() => false);
