# embedding réel des mots-clés : cooccurrences dans les fiches -> PPMI -> cosinus -> une grille 2D où les mots proches se touchent
import json, re, numpy as np
from pathlib import Path
D = json.loads(re.search(r'const D = (\[.*\]);', open('assets/refonte/projects-data.js').read(), re.S).group(1))
W = """c c++ python cuda openmp mpi n-body cfd sph navier-stokes pytorch rk4 simulation_astrophysique:simulation:simulation
monte_carlo:Monte_Carlo:Monte_Carlo graph_neural_network:graphe_neuronal:graph_network lstm réseau_de_neurones:réseau_de_neurones:neural_network
raytracing trous_noirs:trous_noirs:black_holes rendu_3d:rendu_3D:3D_rendering ptrace elf64:ELF:ELF assembleur_x86-64:x86-64:x86-64 libc
appels_système:appels_système:syscalls linux unix fork pipe signaux:signaux:signals mutex multithreading sockets udp tcp protocole_binaire:protocole_binaire:binary_protocol
lora télémétrie:télémétrie:telemetry station_sol:station_sol:ground_station zeromq qt_6:Qt:Qt cmake makefile:Makefile:Makefile github_actions:CI/CD:CI/CD googletest:GoogleTest:GoogleTest
docker postgresql redis pointeurs:pointeurs:pointers gestion_mémoire:mémoire:memory machine_virtuelle:machine_virtuelle:virtual_machine huffman minimax parsing html javascript""".split()
W = [w.split(':') for w in W]
keys = [w[0].replace('_', ' ') for w in W]
missing = [k for k in keys if not any(k in p['k'] for p in D)]
assert not missing, missing
vocab = sorted({k for p in D for k in p['k']})
M = np.array([[k in p['k'] for k in vocab] for p in D], float)
C = M.T @ M; np.fill_diagonal(C, M.sum(0))
P = C / C.sum(); px = P.sum(1)
ppmi = np.maximum(0, np.log((P + 1e-12) / np.outer(px, px)))
U, S, _ = np.linalg.svd(ppmi)
V = U[:, :40] * np.sqrt(S[:40])
V = V[[vocab.index(k) for k in keys]]; V /= np.linalg.norm(V, axis=1, keepdims=True)
sim = V @ V.T
# à plat : une case d'une grille par mot, puis des échanges tant qu'ils rapprochent les mots qui se ressemblent.
# La carte est ainsi remplie uniformément (on la découvre à la souris) et les familles restent voisines.
COLS, ROWS = 10, 6
assert len(V) <= COLS * ROWS
rng = np.random.default_rng(7)
cells = np.array([(c / (COLS - 1) * 2 - 1, r / (ROWS - 1) * 2 - 1) for r in range(ROWS) for c in range(COLS)])
dist = ((cells[:, None] - cells[None]) ** 2 * [2.6, 1]).sum(-1)      # écran plus large que haut
A = np.zeros((COLS * ROWS, COLS * ROWS))
A[:len(V), :len(V)] = np.maximum(0, sim - np.median(sim)) ** 3
np.fill_diagonal(A, 0)
at = rng.permutation(COLS * ROWS)                                   # at[mot] = case
cost = lambda i: A[i] @ dist[at[i], at]
T0 = .05
for step in range(300000):
    i, k = rng.integers(len(V)), rng.integers(COLS * ROWS)
    if i == k: continue
    before = cost(i) + cost(k); at[i], at[k] = at[k], at[i]; after = cost(i) + cost(k)
    if after > before and rng.random() > np.exp((before - after) / (T0 * (1 - step / 300000) + 1e-6)):
        at[i], at[k] = at[k], at[i]
X = cells[at[:len(V)]] + rng.uniform(-.35, .35, (len(V), 2)) * [2 / (COLS - 1), 2 / (ROWS - 1)]
X = np.clip(X, -1, 1)
out = []
for i, w in enumerate(W):
    nb = [int(j) for j in np.argsort(-sim[i]) if j != i][:3]
    fr = (w[1] if len(w) > 1 else w[0]).replace('_', ' '); en = (w[2] if len(w) > 2 else fr).replace('_', ' ')
    nice = {'c': 'C', 'c++': 'C++', 'python': 'Python', 'cuda': 'CUDA', 'openmp': 'OpenMP', 'mpi': 'MPI', 'n-body': 'N-body', 'cfd': 'CFD', 'sph': 'SPH', 'pytorch': 'PyTorch', 'lstm': 'LSTM', 'linux': 'Linux', 'unix': 'Unix', 'lora': 'LoRa', 'zeromq': 'ZeroMQ', 'cmake': 'CMake', 'docker': 'Docker', 'postgresql': 'PostgreSQL', 'redis': 'Redis', 'udp': 'UDP', 'tcp': 'TCP', 'html': 'HTML', 'javascript': 'JavaScript', 'rk4': 'RK4', 'navier-stokes': 'Navier-Stokes', 'huffman': 'Huffman'}
    out.append([nice.get(fr, fr), nice.get(en, en), *[round(float(v), 3) for v in X[i]], nb, keys[i]])
    print(f"{out[-1][0]:18} -> {', '.join(keys[j] for j in nb)}")
Path('assets/refonte/embedding.js').write_text("// embedding des mots-clés des 54 fiches projet (cooccurrences -> PPMI -> SVD), réduit en 2D ; [fr, en, x, y, 3 plus proches voisins, mot-clé des fiches]\nconst EMB = " + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ";\n")
