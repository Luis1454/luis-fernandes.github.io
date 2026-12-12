// Mini moteur de gabarit : {{…}}, <sc-if>, <sc-for> ; les nœuds restent en place entre deux rendus.
window.DCLogic = class { constructor() { this.props = {}; } setState(s) { Object.assign(this.state, s); this.__r && this.__r(); } };
addEventListener('DOMContentLoaded', () => {
  const tpl = document.querySelector('template#app'), src = tpl.content, c = new Component();
  const host = document.createElement('div'); tpl.replaceWith(host);
  const get = (p, s) => p.trim().split('.').reduce((o, k) => (o == null ? o : o[k]), s);
  const fill = (t, s) => t.replace(/\{\{([^}]+)\}\}/g, (_, p) => get(p, s) ?? '');
  const build = (n, s, out) => {
    if (n.nodeType === 3) { out.push({ text: fill(n.nodeValue, s) }); return; }
    if (n.nodeType !== 1) return;
    const hole = (a) => n.getAttribute(a).replace(/[{}]/g, '');
    if (n.localName === 'sc-if') { if (get(hole('value'), s)) n.childNodes.forEach((k) => build(k, s, out)); return; }
    if (n.localName === 'sc-for') { (get(hole('list'), s) || []).forEach((it) => n.childNodes.forEach((k) => build(k, { ...s, [n.getAttribute('as')]: it }, out))); return; }
    const v = { tag: n.localName, ns: n.namespaceURI, attrs: {}, on: {}, kids: [] };
    for (const a of n.attributes) {
      const whole = a.value.match(/^\{\{([^}]+)\}\}$/);
      if (a.name === 'ref') v.ref = get(whole[1], s);
      else if (a.name.startsWith('on')) v.on[a.name.slice(2)] = get(whole[1], s);
      else v.attrs[a.name] = fill(a.value, s);
    }
    n.childNodes.forEach((k) => build(k, s, v.kids));
    out.push(v);
  };
  const patch = (parent, list) => {
    list.forEach((v, i) => {
      let e = parent.childNodes[i];
      const same = e && ('text' in v ? e.nodeType === 3 : e.localName === v.tag);
      if (!same) {
        const fresh = 'text' in v ? document.createTextNode(v.text) : document.createElementNS(v.ns, v.tag);
        e ? parent.replaceChild(fresh, e) : parent.append(fresh); e = fresh;
      }
      if ('text' in v) { if (e.nodeValue !== v.text) e.nodeValue = v.text; return; }
      // un élément réutilisé à une autre place perd les attributs et les gestes de son ancien rôle
      const old = e.__a || {}; for (const k of Object.keys(old)) if (!(k in v.attrs)) e.removeAttribute(k);
      for (const [k, val] of Object.entries(v.attrs)) if (old[k] !== val) e.setAttribute(k, val); e.__a = v.attrs;
      for (const k of Object.keys(e.__on || {})) if (!(k in v.on)) e['on' + k] = null;
      for (const [k, f] of Object.entries(v.on)) e['on' + k] = f; e.__on = v.on;
      if (v.kids.length || e.__k) patch(e, v.kids); e.__k = v.kids.length;
      if ('value' in v.attrs && e.value !== v.attrs.value) e.value = v.attrs.value;   // champs et listes
      if (v.ref) v.ref(e);
    });
    while (parent.childNodes.length > list.length) parent.lastChild.remove();
  };
  let ready = false;
  c.__r = () => { if (!ready) return; const vals = c.renderVals(), out = []; src.childNodes.forEach((k) => build(k, vals, out)); patch(host, out); };
  ready = true; c.__r(); c.componentDidMount && c.componentDidMount();
});
