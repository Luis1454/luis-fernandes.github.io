const DOMS = [["sys", "Systèmes et embarqué"], ["calc", "Calcul et simulation"], ["net", "Réseau et concurrence"], ["gfx", "Rendu 3D et jeux"], ["algo", "Algorithmes et IA"]];
const VIDES = new Set(['de','le','la','les','et','un','une','pour','des','en','sous','du','a','à','d','l']);
// domaines de l'accueil -> mots-clés des fiches qui s'y rattachent
const DOMAINES = {
  aero: ['Aérospatial', ['télémétrie', 'station sol', 'lora', 'n-body', 'simulation astrophysique', 'relativité générale', 'phases de vol', 'simulation de trafic aérien']],
  ia: ['IA', ['pytorch', 'réseau de neurones', 'lstm', 'graph neural network', 'fourier neural operator', 'scikit-learn', 'minimax', 'intelligence artificielle']],
  embarque: ['Embarqué', ['lora', 'sx1262', 'assembleur x86-64', 'nasm', 'logique numérique', 'netlist', 'simulation de circuits', 'portes logiques']],
  systemes: ['Systèmes', ['appels système', 'ptrace', 'fork', 'elf64', 'programmation système', 'signaux', 'sockets', 'pipe']],
  simulation: ['Simulation', ['cuda', 'mpi', 'openmp', 'n-body', 'sph', 'analyse numérique', 'intégration numérique', 'rk4', 'calcul numérique', 'séries temporelles', 'bioinformatique']],
  rendu: ['Rendu 3D', ['raytracing', 'rendu 3d', 'csfml', 'sfml', 'développement de jeux', 'boucle de jeu', 'rendu 2d', 'jeu 2d']],
};
const URL_ = new URLSearchParams(location.search);
class Component extends DCLogic {
  componentDidMount() { projetsDeLaBase.then((ok) => ok && this.setState({})); }
  state = { vue: 'projets', q: '', dom: 'tous', lang: 'Tous', offre: '', offreOuverte: false, id: null, mot: URL_.get('k') || '', domaine: DOMAINES[URL_.get('domaine')] ? URL_.get('domaine') : '' };
  renderVals() {
    const s = this.state, q = s.q.trim().toLowerCase();
    const mots = new Set(s.offre.toLowerCase().split(/[^a-zà-ÿ0-9+#-]+/).filter(w => w && !VIDES.has(w)));
    const trie = mots.size > 0;
    const cles = s.domaine ? DOMAINES[s.domaine][1] : s.mot ? [s.mot] : null;
    const filtre = s.domaine ? DOMAINES[s.domaine][0] : s.mot;
    let base = D.filter(p => (!cles || p.k.some(k => cles.includes(k))) && (s.lang === 'Tous' || p.l.includes(s.lang)) && (!q || (p.t+' '+p.s+' '+p.k.join(' ')).toLowerCase().includes(q)));
    let communs = {};
    if (trie) { base.forEach(p => communs[p.id] = p.k.filter(k => mots.has(k))); base = base.filter(p => communs[p.id].length).sort((a,b) => communs[b.id].length - communs[a.id].length); }
    if (cles && !trie) base.sort((a, b) => b.k.filter(k => cles.includes(k)).length - a.k.filter(k => cles.includes(k)).length);
    const liste = base.filter(p => s.dom === 'tous' || p.d === s.dom);
    const groupe = s.dom === 'tous' && !trie && !q && s.lang === 'Tous' && !cles;
    const tuile = p => ({ ...p, img: !!p.pos, noimg: !p.pos, langs: p.l.join(', '), mots: trie ? communs[p.id].join(', ') : '', open: () => this.setState({ id: p.id }) });
    const groupes = groupe ? DOMS.map(([k,n]) => ({ titre: n, items: liste.filter(p => p.d === k).map(tuile) })) : liste.length ? [{ titre: '', items: liste.map(tuile) }] : [];
    const f = D.find(p => p.id === s.id);
    return {
      vues: [['projets','Projets'],['parcours','Parcours']].map(([k,label]) => ({ label, on: s.vue === k, bar: s.vue === k ? '#D63A1C' : 'transparent', pick: () => this.setState({ vue: k }) })),
      vueProjets: s.vue === 'projets', vueParcours: s.vue === 'parcours',
      domaines: [['tous','Tous les projets'], ...DOMS].map(([k,label]) => ({ label, n: base.filter(p => k === 'tous' || p.d === k).length, on: s.dom === k, fond: s.dom === k ? '#2A1B4A' : 'transparent', texte: s.dom === k ? '#fff' : '#2A1B4A', pick: () => this.setState({ dom: k }) })),
      langs: ['Tous','C','C++','Python','Haskell','CUDA'], lang: s.lang, choisirLang: e => this.setState({ lang: e.target.value }),
      q: s.q, saisir: e => this.setState({ q: e.target.value }), offreOuverte: s.offreOuverte, basculerOffre: () => this.setState({ offreOuverte: !s.offreOuverte, offre: s.offreOuverte ? '' : s.offre }), offre: s.offre, ecrire: e => this.setState({ offre: e.target.value }),
      compte: liste.length + (liste.length > 1 ? ' projets' : ' projet') + (trie ? ', classés selon votre offre' : ''),
      filtre, filtreActif: !!filtre, effacer: () => { history.replaceState(null, '', location.pathname); this.setState({ mot: '', domaine: '' }); },
      groupes, vide: liste.length === 0, reset: () => this.setState({ q: '', dom: 'tous', lang: 'Tous', offre: '', mot: '', domaine: '' }),
      ouvert: !!f, fermer: () => this.setState({ id: null }),
      f: f ? { ...f, img: !!f.pos, meta: [DOMS.find(x => x[0] === f.d)[1], f.l.join(', '), f.a].filter(Boolean).join(', '), aOk: f.ok.length > 0, aNon: f.non.length > 0, titreOk: f.h && f.non.length ? 'Ce qui marche' : 'Ce que j’ai réalisé', lien: f.u.includes('youtu') ? 'Voir la vidéo' : 'Lire le code sur GitHub' } : {}
    };
  }
}
