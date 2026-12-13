// La base commune des projets (API) remplace la copie de projects-data.js, qui reste en secours si elle ne répond pas.
const projetsDeLaBase = fetch('https://portfolio-api.luisfernandestech.workers.dev/projets', { signal: AbortSignal.timeout(4000) })
  .then((r) => (r.ok ? r.json() : Promise.reject()))
  .then(({ projets }) => {
    if (!Array.isArray(projets) || !projets.length) return false;
    D.splice(0, D.length, ...projets);
    return true;
  })
  .catch(() => false);
