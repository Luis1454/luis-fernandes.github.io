const DOMS = [["sys", "Systèmes et embarqué"], ["calc", "Calcul et simulation"], ["net", "Réseau et concurrence"], ["gfx", "Rendu 3D et jeux"], ["algo", "Algorithmes et IA"]];
const VIDES = new Set(['de','le','la','les','et','un','une','pour','des','en','sous','du','a','à','d','l']);
class Component extends DCLogic {
  state = { vue: 'projets', q: '', dom: 'tous', lang: 'Tous', offre: '', offreOuverte: false, id: null };
  renderVals() {
    const s = this.state, q = s.q.trim().toLowerCase();
    const mots = new Set(s.offre.toLowerCase().split(/[^a-zà-ÿ0-9+#-]+/).filter(w => w && !VIDES.has(w)));
    const trie = mots.size > 0;
    let base = D.filter(p => (s.lang === 'Tous' || p.l.includes(s.lang)) && (!q || (p.t+' '+p.s+' '+p.k.join(' ')).toLowerCase().includes(q)));
    let communs = {};
    if (trie) { base.forEach(p => communs[p.id] = p.k.filter(k => mots.has(k))); base = base.filter(p => communs[p.id].length).sort((a,b) => communs[b.id].length - communs[a.id].length); }
    const liste = base.filter(p => s.dom === 'tous' || p.d === s.dom);
    const groupe = s.dom === 'tous' && !trie && !q && s.lang === 'Tous';
    const tuile = p => ({ ...p, img: !!p.pos, noimg: !p.pos, langs: p.l.join(', '), mots: trie ? communs[p.id].join(', ') : '', open: () => this.setState({ id: p.id }) });
    const groupes = groupe ? DOMS.map(([k,n]) => ({ titre: n, items: liste.filter(p => p.d === k).map(tuile) })) : liste.length ? [{ titre: '', items: liste.map(tuile) }] : [];
    const f = D.find(p => p.id === s.id);
    return {
      vues: [['projets','Projets'],['parcours','Parcours']].map(([k,label]) => ({ label, on: s.vue === k, bar: s.vue === k ? '#2440D8' : 'transparent', pick: () => this.setState({ vue: k }) })),
      vueProjets: s.vue === 'projets', vueParcours: s.vue === 'parcours',
      domaines: [['tous','Tous les projets'], ...DOMS].map(([k,label]) => ({ label, n: base.filter(p => k === 'tous' || p.d === k).length, on: s.dom === k, fond: s.dom === k ? '#0E1A2B' : 'transparent', texte: s.dom === k ? '#fff' : '#0E1A2B', pick: () => this.setState({ dom: k }) })),
      langs: ['Tous','C','C++','Python','Haskell','CUDA'], lang: s.lang, choisirLang: e => this.setState({ lang: e.target.value }),
      q: s.q, saisir: e => this.setState({ q: e.target.value }), offreOuverte: s.offreOuverte, basculerOffre: () => this.setState({ offreOuverte: !s.offreOuverte, offre: s.offreOuverte ? '' : s.offre }), offre: s.offre, ecrire: e => this.setState({ offre: e.target.value }),
      compte: liste.length + (liste.length > 1 ? ' projets' : ' projet') + (trie ? ', classés selon votre offre' : ''),
      groupes, vide: liste.length === 0, reset: () => this.setState({ q: '', dom: 'tous', lang: 'Tous', offre: '' }),
      ouvert: !!f, fermer: () => this.setState({ id: null }),
      f: f ? { ...f, img: !!f.pos, meta: [DOMS.find(x => x[0] === f.d)[1], f.l.join(', '), f.a].filter(Boolean).join(', '), aOk: f.ok.length > 0, aNon: f.non.length > 0, titreOk: f.h && f.non.length ? 'Ce qui marche' : 'Ce que j’ai réalisé', lien: f.u.includes('youtu') ? 'Voir la vidéo' : 'Lire le code sur GitHub' } : {}
    };
  }
}
