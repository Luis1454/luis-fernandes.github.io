// node --test tests/ : les cartes de l'accueil suivent la base, sans réseau.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');

const source = fs.readFileSync(`${__dirname}/../assets/refonte/projects-api.js`, 'utf8');
const charger = () => new Function('D', 'fetch', `${source}; return { reporterSurAccueil, reporterLiens, COPIE, projetsDeLaBase };`);
const depart = () => [{ id: 'blitzar', t: 'BLITZAR', s: 'ancien' }, { id: 'lbr-telemetry', t: 'LBR', s: 'ancien' }];
const cartes = () => ({ aero: [{ id: 'blitzar', title: 'BLITZAR', summary: 'texte choisi' },
  { id: 'lbr', title: 'Station sol', summary: 'texte choisi' }, { id: 'club', title: 'Club', summary: 'hors base' }] });
const { reporterSurAccueil } = charger()([], () => Promise.reject());
const copie = new Map(depart().map((p) => [p.id, p]));

test('rien ne change tant que la base est celle du départ', () => {
  const l = cartes();
  assert.equal(reporterSurAccueil(l, depart(), copie), false);
  assert.deepEqual(l, cartes());
});

test('un résumé publié remplace celui de la carte, le reste est gardé', () => {
  const l = cartes(), base = depart();
  base[0] = { ...base[0], s: 'nouveau' };
  base[1] = { ...base[1], t: 'Station sol LBR' };
  assert.equal(reporterSurAccueil(l, base, copie), true);
  assert.deepEqual(l.aero.map((c) => [c.title, c.summary]),
    [['BLITZAR', 'nouveau'], ['Station sol LBR', 'texte choisi'], ['Club', 'hors base']]);
});

test('la copie de départ est prise avant le remplacement par la base', async () => {
  const D = depart();
  const nouveaux = [{ id: 'blitzar', t: 'BLITZAR', s: 'nouveau' }];
  const api = charger()(D, async () => ({ ok: true, json: async () => ({ projets: nouveaux }) }));
  assert.equal(await api.projetsDeLaBase, true);
  assert.equal(api.COPIE.get('blitzar').s, 'ancien');
  assert.equal(D[0].s, 'nouveau');
});

test('base injoignable : la copie reste', async () => {
  const D = depart();
  const api = charger()(D, async () => { throw new Error('hors ligne'); });
  assert.equal(await api.projetsDeLaBase, false);
  assert.deepEqual(D, depart());
});

test('le lien d’une carte est celui de la base, dans les deux langues', () => {
  const { reporterLiens } = charger()([], () => Promise.reject());
  const langues = { fr: { code: 'Code', lists: cartes() }, en: { code: 'Code', lists: cartes() } };
  for (const d of Object.values(langues)) d.lists.aero[1].url = 'https://ancien.example';
  reporterLiens(langues, [{ id: 'lbr-telemetry', u: 'https://base.example' }]);
  for (const d of Object.values(langues)) {
    assert.equal(d.lists.aero[1].url, 'https://base.example');
    assert.equal(d.lists.aero[2].url, undefined); // hors base : laissé tel quel
  }
});
