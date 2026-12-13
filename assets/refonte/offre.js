// Test d'offre : tout se passe dans le navigateur, aucun fichier n'est envoyé.
// Pas de score : on montre ce que l'offre demande et qui a une preuve dans les fiches.

// libellé | motifs cherchés dans l'offre (sans accents, minuscules) | mots-clés des fiches qui le prouvent
const TERMS = [
  ['C', /(?<![\w+#.])C(?![\w+#’'&.-]|\.\w)/, ['c'], true],
  ['C++', /c\+\+|\bcpp\b/, ['c++']],
  ['Python', /\bpython\b/, ['python']],
  ['Rust', /\brust\b/, ['rust']],
  ['Go', /\bGolang\b|\bGo\b(?=\s*(?:[,/);]|$|et |and |ou |or ))/m, ['go'], true],
  ['Java', /\bjava\b(?!\s*script)/, ['java']],
  ['JavaScript', /javascript/, ['javascript']],
  ['TypeScript', /typescript/, ['typescript']],
  ['Haskell', /haskell/, ['haskell']],
  ['Assembleur', /assembleur|\bassembly\b|\bx86\b|\bnasm\b/, ['assembleur', 'assembleur x86-64', 'nasm', 'x86-64']],
  ['SQL', /\bsql\b|postgres/, ['sql', 'postgresql']],
  ['C#', /c#|\.net\b/, []], ['Kotlin', /kotlin/, []], ['Swift', /\bswift\b/, []], ['Scala', /\bscala\b/, []],
  ['Matlab / Simulink', /matlab|simulink/, []], ['Fortran', /fortran/, []], ['Ada', /\bAda\b/, [], true],
  ['Linux / Unix', /\blinux\b|\bunix\b|\bposix\b/, ['linux', 'unix', 'posix']],
  ['Appels système', /appels? systeme|system calls?|syscall|programmation systeme|systems? programming/, ['appels système', 'programmation système', 'ptrace']],
  ['Noyau / pilotes', /\bkernel\b|\bnoyau\b|\bdrivers?\b|pilotes? (?:linux|materiel)/, []],
  ['Multithreading', /multi-?thread|concurren|programmation parallele|parallel programming|pthread/, ['multithreading', 'threading', 'std::thread', 'pthread', 'thread pool']],
  ['Réseau TCP/UDP', /\btcp\b|\budp\b|\bsockets?\b|protocoles? reseau|network protocol/, ['tcp', 'udp', 'tcp/udp', 'sockets', 'sockets posix']],
  ['CUDA / GPU', /\bcuda\b|\bgpu\b|\bhip\b|\brocm\b/, ['cuda', 'hip', 'hip/cuda']],
  ['OpenCL', /opencl/, []],
  ['MPI', /\bmpi\b/, ['mpi']], ['OpenMP', /openmp/, ['openmp']],
  ['Calcul haute performance', /\bhpc\b|haute performance|high.performance/, ['mpi', 'openmp', 'cuda', 'barnes-hut']],
  ['Simulation numérique', /simulation|analyse numerique|numerical/, ['intégration numérique', 'rk4', 'sph', 'n-body', 'simulation astrophysique', 'cfd']],
  ['CFD / mécanique des fluides', /\bcfd\b|mecanique des fluides|fluid dynamics|navier/, ['cfd', 'navier-stokes', 'sph']],
  ['HDF5 / NetCDF', /hdf5|netcdf/, ['hdf5', 'netcdf']],
  ['Machine learning', /machine learning|apprentissage (?:automatique|statistique)|deep learning|reseaux? de neurones|neural network/, ['pytorch', 'réseau de neurones', 'graph neural network', 'fourier neural operator', 'lstm', 'scikit-learn']],
  ['PyTorch', /pytorch/, ['pytorch']], ['TensorFlow', /tensorflow/, []],
  ['LLM', /\bllms?\b|large language|modeles? de langage/, []],
  ['Rendu 3D / graphisme', /rendu 3d|3d rendering|computer graphics|moteur de rendu|raytracing|ray tracing/, ['rendu 3d', 'raytracing', 'géométrie 3d']],
  ['OpenGL', /opengl/, []], ['Vulkan', /vulkan/, []], ['Unreal / Unity', /unreal|\bunity\b/, []],
  ['Qt', /\bQt\b|\bqt ?[56]\b|pyside|pyqt/, ['qt', 'qt 6', 'pyside6'], true],
  ['Embarqué', /embarque|embedded|firmware|microcontr/, ['@cours', 'lora', 'télémétrie']],
  ['FPGA / VHDL / Verilog', /\bfpga\b|\bvhdl\b|verilog|vivado/, ['@cours']],
  ['RTOS / temps réel', /\brtos\b|temps reel|real.time|freertos/, ['@cours']],
  ['UART / SPI / I2C', /\buart\b|\bspi\b|\bi2c\b/, ['@cours']],
  ['CAN', /\bCAN bus\b|bus CAN\b|\bCANopen\b/, [], true],
  ['AUTOSAR', /autosar/, []], ['MISRA', /misra/, []], ['DO-178', /do.?178/, []],
  ['Radio / LoRa', /\blora\b|radiofrequence|\brf\b/, ['lora', 'sx1262', 'sx127']],
  ['Télémétrie / station sol', /telemetr|station sol|ground (?:station|segment)/, ['télémétrie', 'station sol']],
  ['CMake / Make', /cmake|makefile|gnu make/, ['cmake', 'makefile', 'make', 'gnu make']],
  ['CI/CD', /ci ?\/ ?cd|integration continue|continuous integration|github actions|gitlab ci|jenkins/, ['github actions']],
  ['Git', /\bgit\b|github|gitlab/, ['github actions']],
  ['Tests automatisés', /tests? (?:unitaires|automatises|fonctionnels)|unit test|automated test|googletest|appium|\btdd\b/, ['tests unitaires', 'tests fonctionnels', 'googletest', 'criterion']],
  ['Docker', /docker|conteneur|container/, ['docker', 'docker compose']],
  ['Kubernetes', /kubernetes|\bk8s\b/, []], ['Ansible / Terraform', /ansible|terraform/, []],
  ['AWS / Azure / GCP', /\baws\b|\bazure\b|\bgcp\b|google cloud/, []],
  ['Web (HTML/CSS/JS)', /\bhtml\b|\bcss\b|front.?end/, ['html', 'css', 'javascript']],
  ['React / Angular / Vue', /\breact\b|angular|vue\.?js/, ['angularjs', 'nuxt']],
  ['Node.js', /node\.?js/, ['node.js']],
  ['Android', /android/, []],
  ['Débogage', /debogage|debugging|\bgdb\b|valgrind/, ['débogage', 'ptrace']],
  ['Cryptographie / sécurité', /cryptograph|cybersecurite|cybersecurity|securite informatique/, ['cryptographie', 'ed25519']],
  ['Bio-informatique', /bio-?informati/, ['bioinformatique', 'fasta']],
];

// technologies présentes dans un dépôt sans que la fiche dise que je les ai écrites : elles ne prouvent rien
const NOT_MINE = { 'silicium-eip': ['rust', 'go', 'nuxt'], 'cpp-pool': ['haskell'] };

// preuves hors projets : ce que le site dit déjà du parcours
const XP = [
  { fr: 'Long Beach Rocketry (2026)', en: 'Long Beach Rocketry (2026)', has: ['C++', 'Qt', 'Télémétrie / station sol', 'Embarqué'] },
  { fr: 'Stage X’Prochem (2025)', en: 'X’Prochem internship (2025)', has: ['SQL'] },
  { fr: 'Monstock (2023 à 2025)', en: 'Monstock (2023 to 2025)', has: ['Java', 'Android', 'Tests automatisés'] },
  { fr: 'Cours à California State University, Long Beach', en: 'Coursework at California State University, Long Beach', has: ['FPGA / VHDL / Verilog', 'RTOS / temps réel', 'UART / SPI / I2C', 'Embarqué', 'Machine learning'] },
];

const T = {
  fr: { h1: 'tester une offre', lang: 'English', all: 'Tous les projets', cv: 'CV', cvFile: 'assets/cv_fr.pdf',
    lead: 'Déposez votre offre. Je montre ce qu’elle demande et que j’ai déjà fait, avec le projet qui le prouve. Le fichier reste dans votre navigateur.',
    drop: 'Déposez un ou plusieurs fichiers ici', formats: 'PDF, Word, OpenDocument, texte, Markdown ou page web. Ou cliquez pour choisir.',
    paste: 'Ou collez le texte de l’offre', reading: 'lecture…', remove: 'Retirer',
    empty: 'aucun texte trouvé (PDF scanné ?) : collez le texte ci-dessous', failed: 'lecture impossible : collez le texte ci-dessous', type: 'format non pris en charge', big: 'fichier trop lourd (10 Mo maximum)',
    none: 'Je ne trouve pas de correspondance automatique dans ce texte. Écrivez-moi directement, je vous répondrai.',
    verdict: (n) => `${n} technologie${n > 1 ? 's' : ''} de votre offre que j’ai déjà utilisée${n > 1 ? 's' : ''}.`,
    done: 'Ce que j’ai déjà fait', near: 'Les projets les plus proches', limits: 'Limites : ', code: 'Voir le projet', more: (n) => `et ${n} autre${n > 1 ? 's' : ''}`,
    note: 'La reconnaissance repose sur une liste de termes : lisez-la comme un repère, pas comme un jugement. Les missions, le secteur et les qualités humaines ne sont pas analysés.', write: 'M’écrire' },
  en: { h1: 'match a job offer', lang: 'Français', all: 'All projects', cv: 'Resume', cvFile: 'assets/resume_systems.pdf',
    lead: 'Drop your job offer. You will see what it asks for that I have already done, with the project that shows it. The file stays in your browser.',
    drop: 'Drop one or more files here', formats: 'PDF, Word, OpenDocument, text, Markdown or web page. Or click to choose.',
    paste: 'Or paste the job description', reading: 'reading…', remove: 'Remove',
    empty: 'no text found (scanned PDF?): paste the text below', failed: 'could not read it: paste the text below', type: 'unsupported format', big: 'file too large (10 MB maximum)',
    none: 'I find no automatic match in this text. Write to me directly and I will answer.',
    verdict: (n) => `${n} technolog${n > 1 ? 'ies' : 'y'} from your offer that I have already used.`,
    done: 'What I have already done', near: 'Closest projects', limits: 'Limits: ', code: 'View the project', more: (n) => `and ${n} more`,
    note: 'Recognition relies on a list of terms: read it as a pointer, not a judgement. Duties, industry and soft skills are not analysed.', write: 'Write to me' },
};

const $ = (s) => document.querySelector(s);
const norm = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '');
let lang = 'fr', files = [];

// ── lecture des fichiers ──
// docx et odt sont des archives zip : on en extrait le XML du texte, sans bibliothèque
async function unzip(buf, wanted) {
  const v = new DataView(buf);
  let e = buf.byteLength - 22;
  while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('zip');
  let p = v.getUint32(e + 16, true);
  for (let i = v.getUint16(e + 10, true); i > 0; i--) {
    const method = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), nameLen = v.getUint16(p + 28, true), at = v.getUint32(p + 42, true);
    if (new TextDecoder().decode(new Uint8Array(buf, p + 46, nameLen)) === wanted) {
      const data = new Blob([new Uint8Array(buf, at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), size)]);
      return new Response(method ? data.stream().pipeThrough(new DecompressionStream('deflate-raw')) : data.stream()).text();
    }
    p += 46 + nameLen + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
  }
  throw new Error('zip');
}
const fromMarkup = (s, type) => {
  const doc = new DOMParser().parseFromString(s.replace(/<\/(w:p|text:p|text:h|p|li|h[1-6]|div|tr)>|<br[^>]*>/g, '$&\n'), type);
  doc.querySelectorAll && doc.querySelectorAll('script, style').forEach((n) => n.remove());
  return (doc.body || doc.documentElement).textContent;
};
// PDF : pdf.js n'est chargé que si un PDF est déposé ; la lecture reste locale
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
async function fromPdf(buf) {
  const lib = await import(PDFJS + 'pdf.min.mjs');
  lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
  const doc = await lib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false }).promise;
  let out = '';
  for (let i = 1; i <= Math.min(doc.numPages, 30); i++) {
    const c = await (await doc.getPage(i)).getTextContent();
    out += c.items.map((t) => t.str + (t.hasEOL ? '\n' : '')).join('') + '\n';
  }
  return out;
}
async function read(file) {
  const ext = file.name.toLowerCase().split('.').pop();
  if (file.size > 10e6) throw new Error('big');
  if (ext === 'pdf') return fromPdf(await file.arrayBuffer());
  if (ext === 'docx') return fromMarkup(await unzip(await file.arrayBuffer(), 'word/document.xml'), 'application/xml');
  if (ext === 'odt') return fromMarkup(await unzip(await file.arrayBuffer(), 'content.xml'), 'application/xml');
  if (ext === 'html' || ext === 'htm') return fromMarkup(await file.text(), 'text/html');
  if (ext === 'txt' || ext === 'md') return file.text();
  throw new Error('type');
}
async function add(list) {
  for (const file of list) {
    const item = { name: file.name, text: '', state: 'reading' };
    files.push(item); render();
    try { item.text = await read(file); item.state = item.text.trim() ? 'ok' : 'empty'; }
    catch (err) { item.state = err.message === 'big' || err.message === 'type' ? err.message : 'failed'; }
    render();
  }
}

// ── analyse ──
function analyse(text) {
  const flat = norm(text), low = flat.toLowerCase();
  return TERMS.filter(([, re, , exact]) => re.test(exact ? flat : low)).map(([label, , keys]) => ({
    label,
    projects: D.filter((p) => keys.some((k) => p.k.includes(k) && !(NOT_MINE[p.id] || []).includes(k))),
    xp: XP.filter((x) => x.has.includes(label)),
  }));
}

// ── affichage ── (textContent partout : le contenu d'un fichier n'est jamais interprété comme du HTML)
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter((k) => k != null)); return n; };
const link = (p) => p.u ? el('a', { href: p.u, textContent: p.t }) : el('span', { textContent: p.t });

function render() {
  const t = T[lang];
  $('#files').replaceChildren(...files.map((f, i) => el('li', { className: f.state === 'ok' || f.state === 'reading' ? '' : 'bad' },
    f.state === 'ok' ? f.name : `${f.name} : ${t[f.state]}`,
    el('button', { type: 'button', innerHTML: '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"/></svg>', ariaLabel: `${t.remove} ${f.name}`, onclick: () => { files.splice(i, 1); render(); } }))));
  const text = [...files.map((f) => f.text), $('#text').value].join('\n').trim();
  const out = $('#result');
  if (!text) return out.replaceChildren();
  const yes = analyse(text).filter((f) => f.projects.length || f.xp.length);
  const contact = el('div', { className: 'row' }, el('a', { className: 'btn full', href: 'mailto:luis.fernandes.contact@gmail.com', textContent: t.write }), el('a', { className: 'btn', href: t.cvFile, textContent: t.cv }));
  if (!yes.length) return out.replaceChildren(el('p', { className: 'verdict', textContent: t.none }), contact);

  const rows = yes.map((f) => {
    const cell = el('td');
    f.xp.forEach((x) => cell.append(el('div', { textContent: x[lang] })));
    if (f.projects.length) {
      const line = el('div');
      f.projects.slice(0, 3).forEach((p, i) => line.append(i ? ', ' : '', link(p)));
      if (f.projects.length > 3) line.append(' ' + t.more(f.projects.length - 3));
      cell.append(line);
    }
    return el('tr', {}, el('td', { textContent: f.label }), cell);
  });
  const score = new Map();
  yes.forEach((f) => f.projects.forEach((p) => score.set(p, [...(score.get(p) || []), f.label])));
  const near = [...score].sort((a, b) => b[1].length - a[1].length).slice(0, 4);

  out.replaceChildren(
    el('p', { className: 'verdict', textContent: t.verdict(yes.length) }),
    el('h2', { textContent: t.done }), el('table', {}, el('tbody', {}, ...rows)),
    near.length ? el('h2', { textContent: t.near }) : null,
    ...near.map(([p, terms]) => el('article', {},
      el('h3', { textContent: p.t }),
      el('p', { className: 'muted', textContent: terms.join(' · ') }),
      lang === 'fr' ? el('p', { textContent: p.s }) : null,
      lang === 'fr' && p.non.length ? el('p', { className: 'muted', textContent: t.limits + p.non.join(' ; ') }) : null,
      p.u ? el('p', {}, el('a', { href: p.u, textContent: t.code })) : null)),
    el('p', { className: 'muted', textContent: t.note }), contact);
}

function translate() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = T[lang][n.dataset.t]; });
  $('#lang').textContent = T[lang].lang;
  $('#cv').href = T[lang].cvFile;
  render();
}
$('#lang').onclick = () => { lang = lang === 'fr' ? 'en' : 'fr'; translate(); };
$('#pick').onchange = (e) => { add([...e.target.files]); e.target.value = ''; };
let typing = 0;
$('#text').oninput = () => { clearTimeout(typing); typing = setTimeout(render, 250); };
// dépôt accepté n'importe où sur la page ; sans preventDefault le navigateur ouvrirait le fichier
const hasFiles = (e) => [...(e.dataTransfer?.types || [])].includes('Files');
window.addEventListener('dragover', (e) => { if (hasFiles(e)) { e.preventDefault(); document.body.classList.add('over'); } });
window.addEventListener('dragleave', (e) => { if (!e.relatedTarget) document.body.classList.remove('over'); });
window.addEventListener('drop', (e) => { document.body.classList.remove('over'); if (hasFiles(e)) { e.preventDefault(); add([...e.dataTransfer.files]); } });
translate();
projetsDeLaBase.then((ok) => ok && render());
