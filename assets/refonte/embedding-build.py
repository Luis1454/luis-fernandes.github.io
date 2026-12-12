# embedding réel des mots-clés : cooccurrences dans les fiches -> PPMI -> cosinus -> MDS 3D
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
J = np.eye(len(V)) - 1 / len(V)
val, vec = np.linalg.eigh(J @ sim @ J)
X = vec[:, -3:][:, ::-1] * np.sqrt(val[-3:][::-1])
# on garde les directions, on répartit les rayons pour que les mots ne s'entassent pas au centre
X -= X.mean(0); r = np.linalg.norm(X, axis=1); rank = r.argsort().argsort()
X = X / r[:, None] * (0.25 + 0.75 * ((rank + .5) / len(r)) ** .5)[:, None]
out = []
for i, w in enumerate(W):
    nb = [int(j) for j in np.argsort(-sim[i]) if j != i][:3]
    fr = (w[1] if len(w) > 1 else w[0]).replace('_', ' '); en = (w[2] if len(w) > 2 else fr).replace('_', ' ')
    nice = {'c': 'C', 'c++': 'C++', 'python': 'Python', 'cuda': 'CUDA', 'openmp': 'OpenMP', 'mpi': 'MPI', 'n-body': 'N-body', 'cfd': 'CFD', 'sph': 'SPH', 'pytorch': 'PyTorch', 'lstm': 'LSTM', 'linux': 'Linux', 'unix': 'Unix', 'lora': 'LoRa', 'zeromq': 'ZeroMQ', 'cmake': 'CMake', 'docker': 'Docker', 'postgresql': 'PostgreSQL', 'redis': 'Redis', 'udp': 'UDP', 'tcp': 'TCP', 'html': 'HTML', 'javascript': 'JavaScript', 'rk4': 'RK4', 'navier-stokes': 'Navier-Stokes', 'huffman': 'Huffman'}
    out.append([nice.get(fr, fr), nice.get(en, en), *[round(float(v), 3) for v in X[i]], nb])
    print(f"{out[-1][0]:18} -> {', '.join(keys[j] for j in nb)}")
Path('assets/refonte/embedding.js').write_text("// embedding des mots-clés des 54 fiches projet (cooccurrences -> PPMI -> SVD), réduit en 3D ; [fr, en, x, y, z, 3 plus proches voisins]\nconst EMB = " + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ";\n")
