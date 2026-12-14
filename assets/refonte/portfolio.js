const DATA = {"fr": {"ibuild": "Je construis", "words": ["des simulateurs.", "des outils Linux.", "de la télémétrie.", "des serveurs réseau."], "who": "Luis Fernandes, ingénieur logiciel systèmes. Je cherche un stage de fin d’études ou un premier poste,", "now": "disponible dès maintenant", "more": "Diplôme d’Epitech en juin 2027, anglais courant après un an en Californie.", "cv": "Télécharger le CV", "write": "M’écrire", "xp": "Expérience", "ed": "Formation", "path": "Parcours", "pause": "Mettre en pause", "play": "Reprendre", "prev": "Reculer", "next": "Avancer", "all": "Voir les 54 projets", "close": "Fermer", "code": "Lire le code sur GitHub", "n_aero": "Aérospatial", "n_sys": "Systèmes", "n_hpc": "Simulation", "n_gfx": "Rendu 3D", "c_aero": "cd aerospatial", "c_sys": "cd linux-systemes", "c_hpc": "cd simulation-hpc", "c_gfx": "cd rendu-moteurs", "c_end": "echo \"on en parle ?\"", "d_aero": "Du sol jusqu’aux étoiles : télémétrie de fusée, gravité, trafic aérien.", "d_sys": "Shells, binaires, assembleur, threads et réseau : ce qui se passe sous le programme.", "d_hpc": "Modéliser un phénomène, puis le faire calculer : gravité, séries, labyrinthes, ADN.", "d_gfx": "Moteurs de rendu, lancer de rayons et jeux, écrits en C et C++ au plus près du code.", "d_end": "Le plus simple est de m’écrire. Je réponds en français ou en anglais.", "lbr": "Station sol Long Beach Rocketry", "lbrline": "Prototype pour la NASA Student Launch", "lbrpts": ["Courbes, alertes et journal", "Terminal série avec reconnexion", "Modules LoRa virtuels en C++20"], "soon": "Visuel à venir", "xps": [{"y": "2026", "org": "Long Beach Rocketry", "title": "Télémétrie et station sol", "text": "Prototype C++20 et Qt pour la NASA Student Launch, sur données simulées.", "date": "Printemps 2026"}, {"y": "2025", "org": "X’Prochem, Lille", "title": "Stage logiciel et systèmes", "text": "Logiciel de laboratoire pour la synthèse de peptides. Recherche en base 40 % plus rapide.", "date": "Avr. à août 2025"}, {"y": "2023", "org": "Monstock, Reims", "title": "QA et développement Android", "text": "Pipeline de tests Java/Appium : cycles de non-régression réduits de 55 %.", "date": "Oct. 2023 à févr. 2025"}, {"y": "2023", "org": "Indium Solutions, Maraussan", "title": "Stage développement d’application", "text": "ERP sur mesure et import de stock en masse, avec dédoublonnage.", "date": "Juil. à oct. 2023"}], "eds": [{"y": "2027", "org": "Epitech, Paris", "title": "Master systèmes et logiciel", "text": "Cursus en 5 ans. libc en assembleur x86-64, outils Linux, calcul GPU.", "date": "2021 à juin 2027"}, {"y": "2025", "org": "California State University, Long Beach", "title": "Année d’échange", "text": "Conception de puces (SoC), traitement du signal, machine learning.", "date": "Août 2025 à mai 2026"}], "lists": {"aero": [{"id": "lbr", "title": "Station sol Long Beach Rocketry", "line": "Prototype pour la NASA Student Launch", "src": "", "pos": "", "pts": ["Courbes, alertes et journal", "Terminal série avec reconnexion", "Modules LoRa virtuels en C++20"], "soon": "Visuel à venir", "summary": "Projet d’équipe pour la NASA Student Launch : un prototype de station sol en Python et Qt sur données simulées, avec un socle C++20 de télémétrie.", "url": "https://github.com/Long-Beach-Rocketry/LBR-26-Ground-Software", "tag": "LBR"}, {"id": "blitzar", "title": "BLITZAR", "line": "Gravité entre particules, en C++", "summary": "CLI de simulation N-body directe en C++20 : configuration des calculs, résumés humain ou JSON, instantanés binaires et post-traitement CSV des diagnostics de conservation.", "src": "assets/refonte/blitzar.webp", "url": "https://github.com/Luis1454/BLITZAR", "pos": "0% 0%"}, {"id": "myradar", "title": "myRadar", "line": "Trafic aérien et collisions en C", "summary": "Simulation de trafic aérien en CSFML qui rejoue le scénario réaliste fourni : zones de couverture des tours, avions en mouvement, trajectoires, phases/statuts de vol et rapport de fin de simulation.", "src": "assets/refonte/myradar.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/myradar", "pos": "20% 0%"}], "ai": [{"id": "pyrocast", "title": "PyroCast", "line": "Simuler la propagation d’un feu de forêt", "summary": "Simulateur de propagation de feux de forêt couplant modèle de surface Rothermel, CFD du vent local et analyse de risque Monte Carlo.", "src": "assets/refonte/pyrocast.webp", "url": "https://github.com/Luis1454/pyrocast", "pos": "60% 40%"}, {"id": "ssm", "tag": "SSM", "title": "Modèle de séquence récurrent", "line": "Recherche personnelle, en cours", "summary": "Un modèle expérimental à dynamique récurrente complexe et mémoire bornée, entraîné sur du texte. J’ai construit l’outillage d’entraînement reproductible et le chemin CUDA.", "pts": ["268 M de paramètres, entraîné sur RTX 4070 portable", "Famille des modèles à espace d’états", "Gain face aux baselines : pas encore établi"], "soon": "", "url": "", "src": "", "pos": ""}, {"id": "gomoku-ai", "title": "Gomoku AI", "line": "Un joueur automatique de Gomoku", "summary": "Bot Python du protocole Gomocup pour un plateau fixe de 20 × 20. Le point d’entrée actif gère START, BEGIN, TURN, BOARD, ABOUT, INFO et END.", "src": "assets/refonte/gomoku-ai.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/algorithms-ai/gomoku-ai", "pos": "0% 60%"}, {"id": "trade", "title": "Trade", "line": "Indicateurs et décisions sur des cours", "summary": "Bot CLI Python pour le protocole de chandeliers USDT_BTC. Après 26 clôtures, il calcule MA5/MA10, RSI14 et MACD, normalise un vecteur de 11 valeurs puis exécute un pas d’un LSTM sauvegardé à 50 unités.", "src": "assets/refonte/trade.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/algorithms-ai/trade", "pos": "80% 60%"}], "emb": [{"id": "fpga", "tag": "FPGA", "title": "FPGA et conception de SoC", "line": "Cours à CSULB, Californie", "summary": "Systèmes logiques et conception de systèmes sur puce pendant mon année à California State University Long Beach.", "pts": ["VHDL, Verilog, Vivado", "ESP32, UART, SPI, I2C", "RTOS, LoRa"], "soon": "Montages et captures à venir", "url": "", "src": "", "pos": ""}, {"id": "tekspice", "title": "TekSpice", "line": "Simulateur de circuits logiques", "summary": "Simulateur de circuits numériques en C++20. Les médias vérifiés montrent sept portes logiques primitives (AND, OR, XOR, NOT, NAND, NOR, XNOR) et les valeurs à trois états (0, 1, U) sur trois cas d’entrée.", "src": "assets/refonte/tekspice.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/tekspice", "pos": "80% 20%"}, {"id": "asm-minilibc", "title": "ASM MiniLibC", "line": "La libc en assembleur x86-64", "summary": "Primitives mémoire et chaînes de la libc réimplémentées en pur assembleur x86-64 sous la convention System V ABI.", "src": "assets/refonte/asm-minilibc.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/asm-minilibc", "pos": "20% 20%"}, {"id": "club", "tag": "LAB", "title": "Ateliers d’électronique", "line": "Club électronique d’Epitech, 2024", "summary": "Ateliers hebdomadaires de logique pour 15 étudiants : simulations Logisim et prototypage matériel.", "pts": ["Bascules et mémoire au niveau matériel", "Amplificateurs à transistors multi-étages", "Plus de 10 montages modulaires"], "soon": "", "url": "", "src": "", "pos": ""}], "sys": [{"id": "nm-objdump", "title": "nm & objdump", "line": "Lire l’intérieur d’un binaire Linux", "summary": "Outils d'introspection de binaires ELF64 analysant tables des symboles et sections de code machine.", "src": "assets/refonte/nm-objdump.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/nm-objdump", "pos": "40% 0%"}, {"id": "zappy", "title": "Zappy", "line": "Serveur TCP en C et agents autonomes", "summary": "Un serveur TCP en C gère un monde partagé en cases et en ressources. Des agents Python autonomes rejoignent des équipes via le protocole du jeu ; un client SFML affiche les cases, ressources, positions, niveaux et inventaires.", "src": "assets/refonte/zappy.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/network-devops/zappy", "pos": "0% 40%"}, {"id": "strace", "title": "strace", "line": "Suivre les appels système", "summary": "Prototype Linux ptrace qui lance une commande trouvée dans PATH, avance pas à pas dans une table fixe de syscalls et peut lire jusqu'à 32 octets aux adresses d'arguments avec -s. Il nomme trois errno.", "src": "assets/refonte/strace.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/strace", "pos": "60% 0%"}, {"id": "42sh", "title": "42sh", "line": "Un shell Unix en C", "summary": "Shell en C avec les built-ins cd, echo, env, setenv, unsetenv et exit ; recherche des commandes externes via PATH ; arguments entre guillemets et expansion des variables d’environnement ; séquencement par ; ; conditions && / || et expansion de $?", "src": "assets/refonte/42sh.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/42sh", "pos": "100% 0%"}, {"id": "my-printf", "title": "my_printf", "line": "printf réécrit à la main", "summary": "Fonction C de sortie formatée utilisant une liste d’arguments variadiques. Le code répartit les conversions de caractères et chaînes, entiers signés et non signés, octal, hexadécimal et pointeurs, booléens, octets échappés, flottants fixes et e/E/g/G.", "src": "assets/refonte/my-printf.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/my-printf", "pos": "40% 20%"}, {"id": "ftrace", "title": "ftrace", "line": "Tracer un programme avec ptrace", "summary": "Prototype Linux ptrace qui avance pas à pas dans un ELF64 et affiche les noms des appels système, leurs arguments en registres, leurs retours et le statut de sortie normale.", "src": "assets/refonte/ftrace.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/ftrace", "pos": "80% 0%"}, {"id": "the-plazza", "title": "The Plazza", "line": "Processus et threads en C++", "summary": "CLI C++ de réception de commandes séparées par ; : répartit les pizzas en lots plafonnés à 2 × cooks par processus forké et échange chaque lot par tubes anonymes pipe().", "src": "assets/refonte/the-plazza.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/network-devops/the-plazza", "pos": "20% 40%"}, {"id": "minishell2", "title": "Minishell 2", "line": "Commandes, PATH et redirections", "summary": "Shell Unix en C montrant les built-ins env, setenv, unsetenv, echo et exit, les commandes externes via PATH, les commandes séparées par point-virgule et les redirections de sortie en écrasement (>) ou en ajout (>>).", "src": "assets/refonte/minishell2.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/minishell2", "pos": "0% 20%"}, {"id": "corewar", "title": "Corewar", "line": "Un assembleur en deux passes", "summary": "Assembleur en deux passes qui transforme les sources des champions en bytecode .cor. Le cycle_loop de la machine virtuelle n’exécute actuellement aucune instruction ; cette galerie montre donc uniquement l’assembleur.", "src": "assets/refonte/corewar.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/corewar", "pos": "100% 20%"}, {"id": "panoramix", "title": "Panoramix", "line": "Synchroniser des threads POSIX", "summary": "Des threads POSIX partagent un compteur de potions protégé par un mutex. À chaudron vide, un villageois demande une recharge via pot_sem et attend sem2.", "src": "assets/refonte/panoramix.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/network-devops/panoramix", "pos": "40% 40%"}, {"id": "my-ls", "title": "my_ls", "line": "ls réécrit en C", "summary": "Listeur de répertoires en C avec les options présentes dans le code : -a, -l, -r, -t, -R et -d, ainsi que des chemins de fichiers et de répertoires.", "src": "assets/refonte/my-ls.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/my-ls", "pos": "60% 20%"}], "hpc": [{"id": "rel", "tag": "GR", "title": "Raytracer relativiste", "line": "Lentilles gravitationnelles en CUDA", "summary": "Intégration numérique des géodésiques pour étudier les effets de lentille gravitationnelle en relativité générale.", "url": "https://youtu.be/9bp_ABaIFX8", "video": "assets/refonte/relativistic-raytracer.webm", "src": "assets/refonte/relativistic-raytracer.webp?v=29", "pos": "40% 100%"}, {"id": "math-algorithms", "title": "Calcul numérique", "line": "Racines, projections, intersections", "summary": "Archive d’exercices de calcul numérique : projection 3D, sortie de chiffrement matriciel, intersections rayon/sphère-cylindre-cône, trois méthodes de recherche de racines, suite discrète Bombyx, réponse de transfert et fonctions matricielles de Taylor.", "src": "assets/refonte/math-algorithms.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/scientific-computing/math-algorithms", "pos": "80% 40%"}, {"id": "neural-network", "title": "Réseau de neurones", "line": "Générer des réseaux en Python", "summary": "CLI Python qui lit les tailles de couches dans un JSON et écrit des poids/biais sigmoid initialisés aléatoirement dans des fichiers .nn JSON.", "src": "assets/refonte/neural-network.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/algorithms-ai/neural-network", "pos": "100% 40%"}, {"id": "groundhog", "title": "Groundhog", "line": "Détecter les retournements d’une série", "summary": "Analyse statistique de données boursières et environnementales détectant les inversions de tendance en temps réel.", "src": "assets/refonte/groundhog.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/scientific-computing/groundhog", "pos": "20% 60%"}, {"id": "dante-star", "title": "Dante’s Star", "line": "Générer et résoudre des labyrinthes", "summary": "Générateur de labyrinthes en C et solveur distinct qui marque un chemin dans une carte d’entrée valide.", "src": "assets/refonte/dante-star.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/algorithms-ai/dante-star", "pos": "60% 60%"}, {"id": "fastatools", "title": "FASTAtools", "line": "Manipuler des séquences ADN", "summary": "Outil C en ligne de commande pour fichiers FASTA : normalisation de l’ADN en majuscules, transcription ADN vers ARN, complément inverse et liste des k-mers distincts pour une valeur de k donnée.", "src": "assets/refonte/fastatools.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/algorithms-ai/fastatools", "pos": "40% 60%"}, {"id": "sbmlparser", "title": "SBML Parser", "line": "Lire des modèles biochimiques", "summary": "Analyseur syntaxique de balises SBML pour réseaux biochimiques et modélisation de systèmes biologiques.", "src": "assets/refonte/sbmlparser.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/scientific-computing/sbmlparser", "pos": "100% 60%"}], "gfx": [{"id": "raytracer", "title": "Raytracer 3D", "line": "Un moteur de rendu écrit de zéro", "summary": "Raytracer C++ affichant la scène fournie conf4.cfg dans son aperçu SFML : trois sphères colorées au-dessus d’un plan réfléchissant, avec ombres, réflexions et bloom.", "src": "assets/refonte/raytracer.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/raytracer", "pos": "0% 80%"}, {"id": "myhunter", "title": "myHunter", "line": "Jeu d’arcade en C", "summary": "Jeu d’arcade en CSFML avec avions animés, visée à la souris et score qui évolue selon les avions touchés ou manqués.", "src": "assets/refonte/myhunter.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/myhunter", "pos": "80% 80%"}, {"id": "mypaint", "title": "myPaint", "line": "Logiciel de dessin en C", "summary": "Logiciel de dessin interactif en CSFML avec canevas transparent 800×600, tracés interpolés à la souris, sélecteur de couleur, réglages de taille, opacité et lissage, et gomme carrée distincte.", "src": "assets/refonte/mypaint.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/mypaint", "pos": "100% 80%"}, {"id": "tetris", "title": "Tetris", "line": "Lecture des options et des pièces", "summary": "Outil C qui analyse les options et les fichiers .tetrimino ; le mode debug affiche les dimensions, couleurs et grilles des pièces valides. Le point d’entrée actuel ne lance pas de partie.", "src": "assets/refonte/tetris.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/tetris", "pos": "0% 100%"}, {"id": "rtype", "title": "R-Type", "line": "Jeu en réseau en C++", "summary": "Moteur de jeu multijoueur réseau en C++20 sur architecture Entity-Component-System (ECS) et protocole UDP/TCP.", "src": "assets/refonte/rtype.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/rtype", "pos": "20% 80%"}, {"id": "myworld", "title": "myWorld", "line": "Éditeur de terrain filaire", "summary": "Éditeur CSFML d’un terrain filaire isométrique de 100 × 100 avec dix modes GUI : click, select, brush, smooth, eraser, dome, wave, polarized wave, pattern et random.", "src": "assets/refonte/myworld.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/myworld", "pos": "40% 80%"}, {"id": "myrpg", "title": "myRPG", "line": "Prototype de jeu isométrique", "summary": "Prototype interactif CSFML de carte isométrique avec déplacement au clavier, zoom, réglages de volume et écran d’aide, barre d’objets rapides et inventaire de 60 cases avec détail des caractéristiques.", "src": "assets/refonte/myrpg.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/myrpg", "pos": "60% 80%"}, {"id": "arcade", "title": "Arcade", "line": "Des jeux et des moteurs interchangeables", "summary": "Plateforme de jeux modulaire en C++ découplant moteur et moteurs de rendu via chargement dynamique (dlopen/dlsym).", "src": "assets/refonte/arcade.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/arcade", "pos": "20% 100%"}]}, "n_ai": "IA", "n_emb": "Embarqué", "c_ai": "cd intelligence-artificielle", "c_emb": "cd fpga-embarque", "d_ai": "Modèle de séquence, prévision de feux et jeux : de la recherche personnelle aux projets d’école.", "d_emb": "Logique numérique, électronique et assembleur, au plus près du matériel.", "sil": {"nom": "Silicium", "line": "Notre projet de fin d’études à Epitech, mené à trois. J’en suis le chef de projet.", "what": "Une plateforme de calcul distribué : un programme est découpé en fragments, confiés aux machines d’un réseau, dont les résultats sont vérifiés puis rémunérés sur Solana.", "etat": "Prototype : le découpage et l’exécution des fragments sont écrits, le réseau et le règlement sont en cours d’intégration.", "parcours": "Le parcours d’un calcul", "etapes": ["Découpage du binaire", "Délégation aux nœuds", "Exécution des fragments", "Vérification", "Rémunération"], "moi": "Qui fait quoi", "parts": ["Moi : l’architecture, le calcul distribué et la logique économique du réseau", "Un coéquipier : le site", "Un coéquipier : les smart contracts"], "equipe": "", "alt": "Catalogue des calculs de Silicium, en ligne de commande"}}, "en": {"ibuild": "I build", "words": ["simulators.", "Linux tools.", "telemetry software.", "network servers."], "who": "Luis Fernandes, systems software engineer. I am looking for a final-year internship or a first role,", "now": "available right now", "more": "Graduating from Epitech in June 2027, fluent English after a year in California.", "cv": "Download resume", "write": "Email me", "xp": "Experience", "ed": "Education", "path": "Background", "pause": "Pause", "play": "Play", "prev": "Back", "next": "Forward", "all": "See all 54 projects", "close": "Close", "code": "Read the code on GitHub", "n_aero": "Aerospace", "n_sys": "Systems", "n_hpc": "Simulation", "n_gfx": "3D rendering", "c_aero": "cd aerospace", "c_sys": "cd linux-systems", "c_hpc": "cd simulation-hpc", "c_gfx": "cd rendering-engines", "c_end": "echo \"shall we talk?\"", "d_aero": "From the ground to the stars: rocket telemetry, gravity, air traffic.", "d_sys": "Shells, binaries, assembly, threads and networking: what happens under the program.", "d_hpc": "Model a phenomenon, then make a machine compute it: gravity, series, mazes, DNA.", "d_gfx": "Renderers, ray tracing and games, written in C and C++ close to the code.", "d_end": "The easiest way is to email me. I answer in French or English.", "lbr": "Long Beach Rocketry ground station", "lbrline": "Prototype for NASA Student Launch", "lbrpts": ["Plots, alerts and event log", "Serial terminal with reconnection", "Virtual LoRa modules in C++20"], "soon": "Visual coming soon", "xps": [{"y": "2026", "org": "Long Beach Rocketry", "title": "Telemetry and ground station", "text": "C++20 and Qt prototype for NASA Student Launch, on simulated data.", "date": "Spring 2026"}, {"y": "2025", "org": "X’Prochem, Lille", "title": "Software and systems intern", "text": "Lab software for peptide synthesis. 40% faster database search.", "date": "Apr. to Aug. 2025"}, {"y": "2023", "org": "Monstock, Reims", "title": "QA and Android development", "text": "Java/Appium test pipeline: regression cycles cut by 55%.", "date": "Oct. 2023 to Feb. 2025"}, {"y": "2023", "org": "Indium Solutions, Maraussan", "title": "Application development intern", "text": "Custom ERP and bulk stock import with deduplication.", "date": "Jul. to Oct. 2023"}], "eds": [{"y": "2027", "org": "Epitech, Paris", "title": "Master’s in systems and software", "text": "Five-year programme. libc in x86-64 assembly, Linux tooling, GPU computing.", "date": "2021 to June 2027"}, {"y": "2025", "org": "California State University, Long Beach", "title": "Exchange year", "text": "System-on-chip design, signal processing, machine learning.", "date": "Aug. 2025 to May 2026"}], "lists": {"aero": [{"id": "lbr", "title": "Long Beach Rocketry ground station", "line": "Prototype for NASA Student Launch", "src": "", "pos": "", "pts": ["Plots, alerts and event log", "Serial terminal with reconnection", "Virtual LoRa modules in C++20"], "soon": "Visual coming soon", "summary": "Team project for NASA Student Launch: a ground station prototype in Python and Qt running on simulated data, with a C++20 telemetry core.", "url": "https://github.com/Long-Beach-Rocketry/LBR-26-Ground-Software", "tag": "LBR"}, {"id": "blitzar", "title": "BLITZAR", "line": "Particle gravity, in C++", "summary": "C++20 direct N-body simulation CLI with configurable runs, human or JSON summaries, binary state snapshots, and conservation-diagnostic CSV post-processing.", "src": "assets/refonte/blitzar.webp", "url": "https://github.com/Luis1454/BLITZAR", "pos": "0% 0%"}, {"id": "myradar", "title": "myRadar", "line": "Air traffic and collisions in C", "summary": "CSFML air-traffic simulation replaying the repository’s supplied realistic scenario: tower coverage, moving aircraft, flight trails, phase/status labels and end-of-simulation report.", "src": "assets/refonte/myradar.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/myradar", "pos": "20% 0%"}], "ai": [{"id": "pyrocast", "title": "PyroCast", "line": "Simulating wildfire spread", "summary": "AI wildfire front propagation simulator coupling Rothermel surface spread models, local wind CFD, and Monte Carlo risk assessment.", "src": "assets/refonte/pyrocast.webp", "url": "https://github.com/Luis1454/pyrocast", "pos": "60% 40%"}, {"id": "ssm", "tag": "SSM", "title": "Recurrent sequence model", "line": "Personal research, ongoing", "summary": "An experimental model with complex recurrent dynamics and bounded memory, trained on text. I built the reproducible training tooling and the CUDA path.", "pts": ["268M parameters, trained on a laptop RTX 4070", "State-space model family", "Gain over baselines: not established yet"], "soon": "", "url": "", "src": "", "pos": ""}, {"id": "gomoku-ai", "title": "Gomoku AI", "line": "A Gomoku-playing bot", "summary": "Python Gomocup-protocol bot for a fixed 20 × 20 board. The active entrypoint handles START, BEGIN, TURN, BOARD, ABOUT, INFO and END.", "src": "assets/refonte/gomoku-ai.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/algorithms-ai/gomoku-ai", "pos": "0% 60%"}, {"id": "trade", "title": "Trade", "line": "Indicators and decisions on prices", "summary": "Python CLI bot for the USDT_BTC candle protocol. After 26 closes, it computes MA5/MA10, RSI14 and MACD, scales an 11-value feature vector, and runs one step of a saved 50-unit LSTM.", "src": "assets/refonte/trade.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/algorithms-ai/trade", "pos": "80% 60%"}], "emb": [{"id": "fpga", "tag": "FPGA", "title": "FPGA and SoC design", "line": "Coursework at CSULB, California", "summary": "Logic systems and system-on-chip design during my year at California State University Long Beach.", "pts": ["VHDL, Verilog, Vivado", "ESP32, UART, SPI, I2C", "RTOS, LoRa"], "soon": "Boards and captures coming soon", "url": "", "src": "", "pos": ""}, {"id": "tekspice", "title": "TekSpice", "line": "Logic circuit simulator", "summary": "C++20 digital circuit simulator. The verified media demonstrate seven primitive logic gates (AND, OR, XOR, NOT, NAND, NOR, XNOR) and three-state values (0, 1, U) across three input cases.", "src": "assets/refonte/tekspice.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/tekspice", "pos": "80% 20%"}, {"id": "asm-minilibc", "title": "ASM MiniLibC", "line": "libc in x86-64 assembly", "summary": "Clean-room implementation of standard C library memory and string primitives written entirely in pure x86-64 assembly, strictly adhering to the System V AMD64 ABI specification.", "src": "assets/refonte/asm-minilibc.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/asm-minilibc", "pos": "20% 20%"}, {"id": "club", "tag": "LAB", "title": "Electronics workshops", "line": "Epitech electronics club, 2024", "summary": "Weekly logic workshops for 15 students: Logisim simulations and hardware prototyping.", "pts": ["Flip-flops and hardware-level memory", "Multi-stage transistor amplifiers", "Over 10 modular builds"], "soon": "", "url": "", "src": "", "pos": ""}], "sys": [{"id": "nm-objdump", "title": "nm & objdump", "line": "Reading inside a Linux binary", "summary": "Binary inspection toolchain analyzing Executable and Linkable Format (ELF64) files. Decodes section headers, symbol tables (`.symtab`), string tables (`.strtab`), and memory segment layouts.", "src": "assets/refonte/nm-objdump.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/nm-objdump", "pos": "40% 0%"}, {"id": "zappy", "title": "Zappy", "line": "C TCP server with autonomous agents", "summary": "A C TCP server owns a shared resource grid. Autonomous Python agents join named teams and act through the game protocol; a separate SFML client renders tiles, resources, player positions, levels, and inventories.", "src": "assets/refonte/zappy.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/network-devops/zappy", "pos": "0% 40%"}, {"id": "strace", "title": "strace", "line": "Tracing system calls", "summary": "Linux ptrace prototype that launches a PATH-resolved command, single-steps a fixed syscall table, and can read up to 32 bytes at argument addresses with -s. It names three errno values.", "src": "assets/refonte/strace.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/strace", "pos": "60% 0%"}, {"id": "42sh", "title": "42sh", "line": "A Unix shell in C", "summary": "C shell with cd, echo, env, setenv, unsetenv and exit built-ins; PATH-based external command lookup; quoted arguments and environment-variable expansion; ; sequencing; status-based && / || with $?", "src": "assets/refonte/42sh.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/42sh", "pos": "100% 0%"}, {"id": "my-printf", "title": "my_printf", "line": "printf, rewritten by hand", "summary": "Custom C formatted-output function using a variadic argument list. The implementation dispatches character and string, signed and unsigned integer, octal, hexadecimal and pointer, boolean, escaped-byte, fixed-float, and e/E/g/G conversions.", "src": "assets/refonte/my-printf.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/my-printf", "pos": "40% 20%"}, {"id": "ftrace", "title": "ftrace", "line": "Tracing a program with ptrace", "summary": "Linux ptrace prototype that single-steps an ELF64 target and prints syscall names, register arguments, return values, and normal exit status. Its function-label branch currently returns the mapped pathname, not an ELF symbol.", "src": "assets/refonte/ftrace.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/ftrace", "pos": "80% 0%"}, {"id": "the-plazza", "title": "The Plazza", "line": "Processes and threads in C++", "summary": "C++ order-reception CLI that parses semicolon-separated pizza batches, allocates at most 2 × cooks pizzas per forked child, and exchanges one batch over anonymous pipe() channels.", "src": "assets/refonte/the-plazza.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/network-devops/the-plazza", "pos": "20% 40%"}, {"id": "minishell2", "title": "Minishell 2", "line": "Commands, PATH and redirections", "summary": "C Unix shell demonstrating env, setenv, unsetenv, echo and exit built-ins, PATH-based external commands, semicolon-separated commands, and output overwrite (>) and append (>>).", "src": "assets/refonte/minishell2.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/minishell2", "pos": "0% 20%"}, {"id": "corewar", "title": "Corewar", "line": "A two-pass assembler", "summary": "Two-pass assembler that turns champion source files into .cor bytecode. The current VM cycle_loop contains no instruction execution; this gallery therefore shows assembler output only.", "src": "assets/refonte/corewar.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/corewar", "pos": "100% 20%"}, {"id": "panoramix", "title": "Panoramix", "line": "Synchronising POSIX threads", "summary": "POSIX threads share a potion counter protected by one mutex. When the pot is empty, a villager requests a refill through pot_sem and waits on sem2.", "src": "assets/refonte/panoramix.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/network-devops/panoramix", "pos": "40% 40%"}, {"id": "my-ls", "title": "my_ls", "line": "ls, rewritten in C", "summary": "C directory lister implementing the source-supported -a, -l, -r, -t, -R and -d options, plus file and directory operands.", "src": "assets/refonte/my-ls.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/systems-kernel/my-ls", "pos": "60% 20%"}], "hpc": [{"id": "rel", "tag": "GR", "title": "Relativistic raytracer", "line": "Gravitational lensing in CUDA", "summary": "Numerical integration of geodesics to study gravitational lensing in general relativity.", "url": "https://youtu.be/9bp_ABaIFX8", "video": "assets/refonte/relativistic-raytracer.webm", "src": "assets/refonte/relativistic-raytracer.webp?v=29", "pos": "40% 100%"}, {"id": "math-algorithms", "title": "Calcul numérique", "line": "Roots, projections, intersections", "summary": "Archive of numerical-computing exercises covering a 3D projection, matrix-based cipher output, ray intersections with sphere/cylinder/cone, three root-finding methods, a discrete Bombyx sequence, a transfer-function sweep, and matrix Taylor functions.", "src": "assets/refonte/math-algorithms.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/scientific-computing/math-algorithms", "pos": "80% 40%"}, {"id": "neural-network", "title": "Réseau de neurones", "line": "Generating networks in Python", "summary": "Python CLI reads layer sizes from JSON and writes randomly initialized sigmoid weights and biases as .nn JSON files. It uses the first layer size as input width, ignores layer type labels, and hardcodes sigmoid for generated layers.", "src": "assets/refonte/neural-network.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/algorithms-ai/neural-network", "pos": "100% 40%"}, {"id": "groundhog", "title": "Groundhog", "line": "Detecting trend switches", "summary": "Real-time rolling telemetry stream processor detecting trend switches, standard deviations, and temperature switches across temporal data feeds.", "src": "assets/refonte/groundhog.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/scientific-computing/groundhog", "pos": "20% 60%"}, {"id": "dante-star", "title": "Dante’s Star", "line": "Generating and solving mazes", "summary": "C command-line maze generator plus a separate solver that marks a route in a valid input map. The generator and solver are shown as separate real runs; the solver example uses a hand-built valid fixture, not generator output.", "src": "assets/refonte/dante-star.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/algorithms-ai/dante-star", "pos": "60% 60%"}, {"id": "fastatools", "title": "FASTAtools", "line": "Working with DNA sequences", "summary": "C command-line tool for FASTA records: uppercase DNA normalization, DNA-to-RNA transcription, reverse-complement output, and distinct k-mer listing for a chosen k.", "src": "assets/refonte/fastatools.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/algorithms-ai/fastatools", "pos": "40% 60%"}, {"id": "sbmlparser", "title": "SBML Parser", "line": "Reading biochemical models", "summary": "XML lexical parser and analyzer for Systems Biology Markup Language (SBML) files, extracting biochemical species, compartments, and kinetic reactions.", "src": "assets/refonte/sbmlparser.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/scientific-computing/sbmlparser", "pos": "100% 60%"}], "gfx": [{"id": "raytracer", "title": "Raytracer 3D", "line": "A renderer written from scratch", "summary": "C++ raytracer showing the supplied conf4.cfg scene in its SFML viewport: three colored spheres above a reflective plane, with shadows, reflections and bloom.", "src": "assets/refonte/raytracer.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/raytracer", "pos": "0% 80%"}, {"id": "myhunter", "title": "myHunter", "line": "Arcade game in C", "summary": "CSFML arcade game with moving aircraft sprites, mouse targeting, and a live score that changes when aircraft are hit or escape.", "src": "assets/refonte/myhunter.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/myhunter", "pos": "80% 80%"}, {"id": "mypaint", "title": "myPaint", "line": "Drawing program in C", "summary": "Interactive CSFML paint program with a transparent 800×600 canvas, interpolated mouse strokes, color picker, brush size, opacity and smoothing controls, plus a separate square eraser.", "src": "assets/refonte/mypaint.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/mypaint", "pos": "100% 80%"}, {"id": "tetris", "title": "Tetris", "line": "Parsing options and pieces", "summary": "C utility that parses command-line options and .tetrimino files; debug mode prints valid piece dimensions, colours, and grids. The current main entry point does not launch gameplay.", "src": "assets/refonte/tetris.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/tetris", "pos": "0% 100%"}, {"id": "rtype", "title": "R-Type", "line": "Networked game in C++", "summary": "A networked take on the classic side-scrolling shooter, built in C++ around an entity-component system.", "src": "assets/refonte/rtype.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/rtype", "pos": "20% 80%"}, {"id": "myworld", "title": "myWorld", "line": "Wireframe terrain editor", "summary": "CSFML editor for a 100 × 100 isometric wireframe terrain with ten GUI modes: click, select, brush, smooth, eraser, dome, wave, polarized wave, pattern and random.", "src": "assets/refonte/myworld.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/myworld", "pos": "40% 80%"}, {"id": "myrpg", "title": "myRPG", "line": "Isometric game prototype", "summary": "Interactive CSFML isometric-map prototype with keyboard exploration, zoom, volume/settings and help screens, a quick-item bar and a 60-slot inventory with item-stat details.", "src": "assets/refonte/myrpg.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/myrpg", "pos": "60% 80%"}, {"id": "arcade", "title": "Arcade", "line": "Swappable games and renderers", "summary": "A modular game platform in C++ that loads games and graphics libraries at runtime.", "src": "assets/refonte/arcade.webp", "url": "https://github.com/Luis1454/epitech-portfolio/tree/main/projects/simulations-hpc/arcade", "pos": "20% 100%"}]}, "n_ai": "AI", "n_emb": "Embedded", "c_ai": "cd artificial-intelligence", "c_emb": "cd fpga-embedded", "d_ai": "A sequence model, wildfire forecasting and games: from personal research to school projects.", "d_emb": "Digital logic, electronics and assembly, close to the hardware.", "sil": {"nom": "Silicium", "line": "Our Epitech final-year project, built by a team of three. I lead it.", "what": "A distributed computing platform: a program is split into fragments, handed to the machines of a network, and the results are verified then paid for on Solana.", "etat": "Prototype: splitting and fragment execution are written; the network and settlement are being integrated.", "parcours": "How a computation travels", "etapes": ["Binary splitting", "Delegation to nodes", "Fragment execution", "Verification", "Payment"], "moi": "Who does what", "parts": ["Me: architecture, distributed computing and the network's economics", "One teammate: the website", "One teammate: the smart contracts"], "equipe": "", "alt": "Silicium workload catalogue on the command line"}}};

// le lien d'une carte dit ce qu'il ouvre : une vidéo ou du code
for (const [l, d] of Object.entries(DATA))
  (function label(o) {
    if (!o || typeof o !== 'object') return;
    if (o.url && o.title) o.linkLabel = o.url.includes('youtu') ? (l === 'fr' ? 'Voir la vidéo' : 'Watch the video') : d.code;
    Object.values(o).forEach(label);
  })(d);

class Component extends DCLogic {
  state = { lang: 'fr', paused: false, n: 0, i: 0, back: false, feat: { aero: 0, ai: 0, emb: 0, sys: 0, hpc: 0, gfx: 0 }, prev: {} };
  layers = {}; stages = {}; titles = new Set(); fns = {};
  still() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
  ref(key, fn) { return this.fns[key] || (this.fns[key] = fn); }
  typeRef = (el) => { if (el) this.titles.add(el); };

  initStage(kind, el) {
    this.stages[kind] = el;
    if (el._ready) return;
    el._ready = true; el._e = 0; el._hold = false;
    const hold = (e, v) => { const h = e.target.closest && e.target.closest('[data-hold]'); if (h) el._hold = v; };
    el.addEventListener('pointerover', (e) => hold(e, true));
    el.addEventListener('pointerout', (e) => { const h = e.target.closest && e.target.closest('[data-hold]'); if (h && !h.contains(e.relatedTarget)) el._hold = false; });
    el.addEventListener('focusin', () => { el._focus = true; });
    el.addEventListener('focusout', () => { el._focus = false; });
  }
  go(kind, idx) {
    const el = this.stages[kind], cur = this.state.feat[kind], list = DATA[this.state.lang].lists[kind];
    idx = (idx + list.length) % list.length;
    if (!el || idx === cur) return;
    el._e = 0;
    this.setState({ feat: { ...this.state.feat, [kind]: idx }, prev: { ...this.state.prev, [kind]: list[cur].src } });
    if (this.still()) return;
    requestAnimationFrame(() => {
      const f = el.querySelector('[data-frame]');
      if (!f || !f.animate) return;
      const side = idx > cur ? 'inset(0 0 0 100% round 20px)' : 'inset(0 100% 0 0 round 20px)';
      const ease = { duration: 750, easing: 'cubic-bezier(.65,0,.25,1)' };
      f.animate([{ clipPath: side }, { clipPath: 'inset(0 0 0 0 round 20px)' }], ease);
      const img = f.querySelector('img');
      if (img) img.animate([{ transform: `translateX(${idx > cur ? 40 : -40}px) scale(1.08)` }, { transform: 'none' }], ease);
    });
  }

  BG = { grid: '#FFF6F1', grid2: '#FFF6F1', grid3: '#FFF6F1', cfd: '#0A0F1C', net: '#F1ECFF', pcb: '#08141A', matrix: '#1A1410', nbody: '#070A16', terrain: '#FFEDE0' };
  visible(el) { const s = el.closest('section'); if (!s || !s.classList.contains('live')) return false; const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; }
  signalling() { return !!(((this._sim && this._sim.live) || this._charge > 0) && performance.now() - this._last < 100); }
  frame() {
    const still = this.still(), t = this.t += this.signalling() ? 1 : 2;
    for (const [kind, el] of Object.entries(this.layers)) {
      if (!this.visible(el) || (el.parentElement.dataset.frozen && el._w)) continue;   // section recouverte : décor figé
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) continue;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (el._w !== w || el._h !== h || el._dpr !== dpr) { el._w = w; el._h = h; el._dpr = dpr; el.width = Math.round(w * dpr); el.height = Math.round(h * dpr); el._s = null; el._base = null; }
      el.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = el.getBoundingClientRect(), ctx = el.getContext('2d'), v0 = Math.max(0, -r.top - 220), v1 = Math.min(h, window.innerHeight - r.top + 220);
      // seule la bande visible est redessinée
      ctx.save(); ctx.beginPath(); ctx.rect(0, v0, w, v1 - v0); ctx.clip();
      // parallaxe : le fond défile plus lentement que le contenu
      const off = kind === 'grid' ? 0 : Math.round(-.09 * (r.top + h / 2 - window.innerHeight / 2));
      ctx.fillStyle = this.BG[kind]; ctx.fillRect(0, v0, w, v1 - v0);
      ctx.save(); ctx.translate(0, off);
      this.draw(kind, el, ctx, w, h, still ? 0 : t, { x: this.mx - r.left, y: this.my - r.top - off }, [v0 - off, v1 - off]);
      ctx.restore();
      this.calm(kind, el, ctx, w, h, r);
      ctx.restore();
    }
    for (const el of this.titles) {
      const cmd = el.dataset.cmd || '';
      if (still) el._n = cmd.length;
      else if (!this.visible(el)) el._n = 0;
      else el._n = Math.min(cmd.length, (el._n || 0) + .65);
      const txt = cmd.slice(0, Math.floor(el._n));
      if (el.textContent !== txt) el.textContent = txt;
    }
    if (this.rail && this.railLang !== this.state.lang) this.mark();
    const now = performance.now(), dt = Math.min(80, now - (this.last || now)); this.last = now;
    for (const [kind, el] of Object.entries(this.stages)) {
      // vidéo de la carte : joue seulement à l'écran, figée en pause ou si les animations sont coupées
      const seen = this.visible(el), v = el.querySelector('video');
      if (v) { v.muted = true; if (seen && !still && !this.state.paused) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); }
      if (!seen) continue;
      if (!still && !this.state.paused && !el._hold && !el._focus) el._e += dt;
      // une carte avec vidéo reste affichée le temps du montage
      const hold = v && v.duration ? v.duration * 1000 : 6000;
      if (el._e >= hold) this.go(kind, this.state.feat[kind] + 1);
      const ring = el.querySelector('[data-thumb="' + this.state.feat[kind] + '"] [data-ring]');
      if (ring) ring.style.strokeDasharray = Math.min(100, el._e / hold * 100) + ' 100';
    }
  }

  // ── rendus GPU ──
  gl(key, vs, fs) {
    this._gl = this._gl || {};
    if (key in this._gl) return this._gl[key];
    const c = document.createElement('canvas'), g = c.getContext('webgl2', { premultipliedAlpha: true, antialias: false });
    if (!g) return (this._gl[key] = null);
    const sh = (type, src) => { const s = g.createShader(type); g.shaderSource(s, '#version 300 es\nprecision highp float;\n' + src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) console.error(key, g.getShaderInfoLog(s)); return s; };
    const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, vs)); g.attachShader(p, sh(g.FRAGMENT_SHADER, fs)); g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) console.error(key, g.getProgramInfoLog(p));
    g.useProgram(p);
    const u = {}; return (this._gl[key] = { c, g, p, u: (n) => u[n] || (u[n] = g.getUniformLocation(p, n)) });
  }
  size(r, w, h) { if (r.c.width !== w || r.c.height !== h) { r.c.width = w; r.c.height = h; r.g.viewport(0, 0, w, h); } }
  quad() { return 'void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.0-1.0,0.0,1.0);}'; }

  // moteur : tuyère en cloche → aerospike → détonation rotative
  engineShader() {
    return `
uniform vec2 res, center; uniform float unit, time, yaw, pitch; uniform vec3 W;
out vec4 frag;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);float n=i.x+i.y*57.0+i.z*113.0;
  float a=fract(sin(n)*43758.5),b=fract(sin(n+1.0)*43758.5),c=fract(sin(n+57.0)*43758.5),d=fract(sin(n+58.0)*43758.5);
  float e=fract(sin(n+113.0)*43758.5),g=fract(sin(n+114.0)*43758.5),h=fract(sin(n+170.0)*43758.5),k=fract(sin(n+171.0)*43758.5);
  return mix(mix(mix(a,b,f.x),mix(c,d,f.x),f.y),mix(mix(e,g,f.x),mix(h,k,f.x),f.y),f.z);}
float Rbell(float x){ if(x<-1.2) return 0.52; if(x<-0.7) return mix(0.52,0.2,smoothstep(-1.2,-0.7,x)); return 0.2+0.68*pow(clamp((x+0.7)/1.7,0.0,1.0),0.62); }
float Rcowl(float x){ return mix(0.66,0.55,smoothstep(-1.2,-0.35,x)); }
float Sp(float x){ if(x<-0.75) return 0.36; if(x<-0.45) return mix(0.36,0.47,smoothstep(-0.75,-0.45,x)); return 0.47*pow(clamp(1.0-(x+0.45)/1.75,0.0,1.0),1.5); }
float slab(float x,float a,float b){return max(a-x,x-b);}
float torus(float x,float r,float x0,float R,float t){return length(vec2(x-x0,r-R))-t;}
// m: 1 enveloppe (coupée), 2 corps central, 3 bride
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
float mx3(float a,float b,float c){return a*W.x+b*W.y+c*W.z;}
float Rw(float x){ return mx3(Rbell(x),Rcowl(x),0.74); }
float Ri(float x){ return x<0.15?0.48:mix(0.48,0.2,clamp((x-0.15)/0.6,0.0,1.0)); }
float Body(float x){ return mx3(-0.1,Sp(x),Ri(x)); }
vec2 engineSdf(float x,float r){
  float xe=mx3(1.0,-0.35,0.15), xb=mx3(-1.9,1.3,0.75);
  float d=(abs(r-Rw(x)-0.03)-0.035)*0.72; d=max(d,slab(x,-2.0,xe));
  vec2 s=vec2(d,1.0);
  s=U(s,vec2(max(r-mx3(0.56,0.68,0.8),abs(x+2.08)-0.09),1.0));
  s=U(s,vec2(max(r-0.2,abs(x+2.27)-0.11),3.0));
  s=U(s,vec2(torus(x,r,-1.95,mx3(0.6,0.71,0.82),0.05),3.0));
  float x2=mx3(-1.2,-0.8,-0.8), x3=mx3(-0.7,-1.4,-1.35);
  s=U(s,vec2(torus(x,r,x2,Rw(x2)+0.07,0.045),3.0));
  s=U(s,vec2(torus(x,r,x3,Rw(x3)+0.06,0.04),3.0));
  s=U(s,vec2(torus(x,r,xe,Rw(xe)+0.04,0.03),3.0));
  s=U(s,vec2(max((r-Body(x))*0.75,slab(x,-1.95,xb)),2.0));
  return s; }
float gmat;
float map(vec3 p){
  vec2 a=engineSdf(p.x,length(p.yz)); gmat=a.y;
  return (a.y<1.5||a.y>2.5)?max(a.x,min(p.y,p.z)):a.x; }
vec3 nrm(vec3 p){vec2 e=vec2(0.0035,0.0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float diamonds(float s,float r,float L,float R){ float k=r/R+abs(fract(s/L)-0.5)*2.0; return smoothstep(1.05,0.25,k)*0.8+exp(-pow((k-1.02)*8.0,2.0))*0.4; }
// émission du jet et des gaz chauds
vec3 gas(vec3 p){
  float x=p.x, r=length(p.yz), th=atan(p.z,p.y); vec3 col=vec3(0.0);
  float n=noise(vec3(x*6.5-time*14.0,p.y*12.0,p.z*12.0));
  vec3 hot=vec3(0.72,0.82,1.0), mid=vec3(0.36,0.42,1.0), tail=vec3(1.0,0.45,0.22);
  if(W.x>0.001){ float s=x-0.55;
    if(s>0.0){ float rj=0.66+0.12*sin(s*3.6)*exp(-s*0.6)+s*0.07; float q=r/rj; float fade=exp(-s*0.42)*smoothstep(0.0,0.5,s);
      float core=diamonds(s-0.62,r,1.8,0.46)*exp(-s*0.24)*smoothstep(0.1,0.6,s);
      float sheet=exp(-pow((q-0.92)*7.0,2.0));
      float body=smoothstep(1.1,0.3,q)*(0.35+0.9*n);
      col+=W.x*(hot*core*4.2+mid*(body*0.75+sheet*0.8*n)*fade+tail*smoothstep(1.2,3.6,s)*body*0.45*exp(-s*0.25)); }
    if(x>-1.9&&x<0.55){ float q=r/max(Rbell(x),0.05); if(q<0.95){ float heat=exp(-abs(x+0.75)*1.4); col+=W.x*mix(vec3(1.0,0.38,0.12),hot,heat)*(0.25+heat*1.5)*(0.6+0.7*n)*smoothstep(0.95,0.2,q)*smoothstep(-1.9,-1.4,x); } } }
  if(W.y>0.001){ float s=x+0.35;
    if(s>0.0){ float rc=x<1.3?Sp(x)+0.1:max(0.0,0.14-(x-1.3)*0.1); float wid=0.07+s*0.075; float fade=exp(-s*0.45);
      float sheet=exp(-pow((r-rc)/wid,2.0));
      float core=diamonds(x-1.42,r,1.55,0.33)*smoothstep(1.2,1.55,x)*exp(-(x-1.3)*0.27);
      float outer=exp(-pow((r-mix(0.55,0.36+s*0.06,smoothstep(0.0,1.6,s)))/0.1,2.0));
      col+=W.y*(hot*core*4.2+mid*sheet*(0.5+1.2*n)*fade*1.5+mix(mid,tail,smoothstep(0.8,3.0,s))*outer*n*fade*0.9); }
    if(x>-1.9&&x<-0.35&&r>Sp(x)&&r<Rcowl(x)) col+=W.y*vec3(1.0,0.45,0.16)*0.9*(0.5+n)*smoothstep(-1.9,-1.2,x); }
  if(W.z>0.001){
    if(x>-1.75&&x<0.15&&r>0.49&&r<0.73){ float a=mod(th-time*7.5,6.2832); float wave=exp(-(6.2832-a)*1.5)+exp(-a*22.0);
      float ax=exp(-pow((x+1.45-0.16*(6.2832-a))/0.22,2.0));
      col+=W.z*(vec3(1.0,0.82,0.55)*wave*ax*13.0+vec3(1.0,0.36,0.12)*(0.04+wave*1.15)*smoothstep(0.15,-1.6,x)*(0.6+0.8*n)); }
    float s=x-0.15;
    if(s>0.0){ float rc=mix(0.6,0.12,smoothstep(0.0,1.7,s)); float wid=0.11+s*0.09; float fade=exp(-s*0.45);
      float sheet=exp(-pow((r-rc)/wid,2.0)); float spin=0.35+1.3*pow(0.5+0.5*cos(th-time*7.5+s*4.2),3.0);
      float core=diamonds(x-1.4,r,1.45,0.3)*smoothstep(1.3,1.7,x)*exp(-(x-1.4)*0.29);
      col+=W.z*(hot*core*3.6+mix(mid,tail,smoothstep(0.7,2.8,s))*sheet*spin*(0.5+n)*fade*1.6); } }
  return col; }
void main(){
  vec2 q=(gl_FragCoord.xy-center)/unit;
  float cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch);
  vec3 fw=vec3(-sy*cp,-sp,-cy*cp), rt=normalize(cross(fw,vec3(0,1,0))), up=cross(rt,fw);
  float D=9.0;
  vec3 ro=-fw*D, rd=normalize(fw*D+rt*q.x+up*q.y);
  // volume utile : cylindre englobant
  float A=dot(rd.yz,rd.yz), B=dot(ro.yz,rd.yz), C=dot(ro.yz,ro.yz)-1.45*1.45, h=B*B-A*C;
  float t0=(-B-sqrt(max(h,0.0)))/A, t1=(-B+sqrt(max(h,0.0)))/A;
  vec3 col=vec3(0.0); float alpha=0.0;
  if(h>0.0){
    float t=max(t0,0.0), tm=min(t1,D+7.0), hit=-1.0, mind=1e3, tmin=0.0;
    for(int i=0;i<110;i++){ vec3 p=ro+rd*t; if(p.x<-2.6||p.x>1.5){ t+=max(0.08,p.x<-2.6?(-2.6-p.x)*0.5:0.08); if(t>tm)break; continue; }
      float d=map(p); if(d<mind){mind=d;tmin=t;} if(d<0.0012){hit=t;break;} t+=d*0.8; if(t>tm)break; }
    float px=1.3/unit;
    float cover= hit>0.0?1.0:clamp(1.0-mind/px,0.0,1.0);
    if(cover>0.0){
      float th=hit>0.0?hit:tmin; vec3 p=ro+rd*th; map(p); float m=gmat; vec3 n=nrm(p), v=-rd;
      float r=length(p.yz), ang=atan(p.z,p.y);
      float cutface=step(abs(min(p.y,p.z)),0.006)*step(m,1.5);
      float outer=step(0.0,dot(n.yz,p.yz/max(r,1e-3)));
      vec3 base=m>2.5?vec3(0.36,0.30,0.24):(m>1.5?vec3(0.30,0.27,0.26):vec3(0.17,0.21,0.29));
      float ribs=m<1.5?mix(1.0,0.74+0.26*smoothstep(-0.2,0.6,sin(ang*56.0)),outer*(1.0-cutface)):1.0;
      vec3 l1=normalize(vec3(-0.35,0.8,0.5)), l2=normalize(vec3(0.7,-0.25,-0.65));
      float dif=max(dot(n,l1),0.0), spe=pow(max(dot(reflect(-l1,n),v),0.0),38.0);
      float fres=pow(1.0-max(dot(n,v),0.0),3.0);
      vec3 rf=reflect(rd,n); float env=smoothstep(0.55,0.95,rf.y)*0.45+smoothstep(0.1,0.0,abs(rf.y+0.15))*0.18;
      col=base*(0.22+0.95*dif)*ribs+vec3(0.75,0.85,1.0)*(spe*0.65+env)*ribs+vec3(0.28,0.45,1.0)*fres*0.55+vec3(0.2,0.3,0.55)*max(dot(n,l2),0.0)*0.5;
      // lueur renvoyée par les gaz sur les parois intérieures
      float inner=(1.0-outer)*step(m,1.5)*(1.0-cutface);
      col+=vec3(1.0,0.45,0.18)*(inner*1.1*exp(-abs(p.x+0.7)*0.9)+(m>1.5&&m<2.5?0.35*exp(-abs(p.x)*1.1):0.0));
      col+=vec3(0.45,0.5,1.0)*max(dot(n,vec3(1,0,0)),0.0)*0.35;
      // l'onde de détonation éclaire les parois de la chambre annulaire en tournant
      { float a=mod(ang-time*7.5,6.2832); float wave=exp(-(6.2832-a)*1.3)+exp(-a*14.0); float ax=exp(-pow((p.x+1.35-0.16*(6.2832-a))/0.38,2.0));
        col+=W.z*vec3(1.0,0.74,0.38)*wave*ax*2.6*step(r,0.75)*(1.0-cutface); }
      if(cutface>0.5){ float hatch=smoothstep(0.35,0.65,abs(fract((p.x+p.y+p.z)*16.0)-0.5)*2.0); col=mix(vec3(0.55,0.36,0.22),vec3(0.83,0.6,0.38),hatch)*(0.7+0.3*dif); }
      // arêtes soulignées, façon modèle CAO
      col+=vec3(0.45,0.65,1.0)*smoothstep(0.55,0.95,fres)*0.25;
      col*=cover; alpha=cover;
    }
    // jet : intégration volumétrique jusqu'à la surface
    float g0=max((-B-sqrt(max(h,0.0)))/A,D-4.0), g1=min(t1,D+10.0); if(hit>0.0) g1=min(g1,hit);
    float dt=0.15, tt=g0+dt*hash(gl_FragCoord.xy+fract(time)); vec3 acc=vec3(0.0);
    for(int i=0;i<68;i++){ if(tt>g1)break; vec3 p=ro+rd*tt; if(p.x>-1.9&&p.x<8.6) acc+=gas(p)*dt*smoothstep(8.6,4.6,p.x); tt+=dt; }
    col+=1.0-exp(-acc*1.35);
  }
  col=min(col,vec3(1.0)); alpha=max(alpha,max(col.r,max(col.g,col.b)));
  col=mix(vec3(dot(col,vec3(0.2126,0.7152,0.0722))),col,0.72);   // désaturé dans le shader : pas de filtre 2D coûteux
  col+=(hash(gl_FragCoord.xy*1.7)-0.5)/255.0*alpha;
  frag=vec4(col,alpha);
}`;
  }
  engine(ctx, w, h, m, fr) {
    const r = this.gl('engine', this.quad(), this.engineShader());
    if (!r) return;
    const bh = Math.min(350, Math.max(230, w * .3), Math.max(230, h * .3)), y0 = h - bh - 10, res = .74 * (this.quality || 1);
    const time = this.still() ? 2 : performance.now() / 1000;
    // rendu 3D une image sur deux, conservé dans un cache 2D (le mouvement est lent, l'œil ne le voit pas)
    const f = this._ef || (this._ef = document.createElement('canvas')), fx = f.getContext('2d');
    const fresh = !f.width || (this._en = (this._en || 0) + 1) % 2 === 0 || f._w !== Math.round(w * res);
    // 6 s par moteur, 2,4 s de métamorphose
    const T = 8.4, k = Math.floor(time / T), u = Math.max(0, (time - k * T - 6) / 2.4), e = u * u * u * (u * (u * 6 - 15) + 10);
    const W = [0, 0, 0]; W[k % 3] = 1 - e; W[(k + 1) % 3] = e;
    const near = m.x > -999 ? 1 : 0, g = r.g;
    this._yaw = (this._yaw ?? -.42) + ((-.42 + near * (m.x / w - .5) * .28) - (this._yaw ?? -.42)) * .06;
    const unit = Math.min(bh / 2.7, w / 7.6);
    if (fresh) {
    this.size(r, Math.round(w * res), Math.round(bh * res));
    g.uniform2f(r.u('res'), r.c.width, r.c.height);
    g.uniform2f(r.u('center'), w * .34 * res, bh * .5 * res);
    g.uniform1f(r.u('unit'), unit * res); g.uniform1f(r.u('time'), time % 600);
    g.uniform1f(r.u('yaw'), this._yaw); g.uniform1f(r.u('pitch'), .2);
    g.uniform3f(r.u('W'), W[0], W[1], W[2]);
    g.drawArrays(g.TRIANGLES, 0, 3);
    if (f.width !== r.c.width || f.height !== r.c.height) { f.width = r.c.width; f.height = r.c.height; } f._w = Math.round(w * res);
    fx.globalCompositeOperation = 'source-over'; fx.clearRect(0, 0, f.width, f.height);
    fx.drawImage(r.c, 0, 0);
    // les bords de l'image se fondent : aucune limite de cadre visible
    fx.globalCompositeOperation = 'destination-in';
    const fv = fx.createLinearGradient(0, 0, 0, f.height); fv.addColorStop(0, 'rgba(0,0,0,0)'); fv.addColorStop(.2, '#000'); fv.addColorStop(.8, '#000'); fv.addColorStop(1, 'rgba(0,0,0,0)');
    fx.fillStyle = fv; fx.fillRect(0, 0, f.width, f.height);
    const fh = fx.createLinearGradient(0, 0, f.width, 0); fh.addColorStop(0, 'rgba(0,0,0,0)'); fh.addColorStop(.1, '#000'); fh.addColorStop(.88, '#000'); fh.addColorStop(1, 'rgba(0,0,0,0)');
    fx.fillStyle = fh; fx.fillRect(0, 0, f.width, f.height); fx.globalCompositeOperation = 'source-over';
    }
    // écran bas : le moteur passe à droite, sous les miniatures, pour ne pas glisser derrière le texte
    const dx = window.innerHeight < 900 && w > 900 ? Math.round(w * .36) : 0;
    ctx.globalAlpha = .5; ctx.drawImage(f, dx, y0, w, bh);
    // voile d’atmosphère et poussières floues au premier plan du fond
    const haze = ctx.createRadialGradient(dx + w * .34, y0 + bh * .5, bh * .15, dx + w * .34, y0 + bh * .5, w * .62);
    haze.addColorStop(0, 'rgba(40,66,130,.10)'); haze.addColorStop(1, 'rgba(40,66,130,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = haze; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const x = (i * 197.3 + time * (6 + i % 5 * 3)) % (w + 60) - 30, y = y0 + (i * 89.7) % bh, rr = 1.5 + (i % 4) * 1.6; ctx.globalAlpha = .05 + (i % 3) * .025; ctx.fillStyle = '#AFC4FF'; ctx.beginPath(); ctx.arc(x, y + Math.sin(time * .4 + i) * 8, rr, 0, 6.29); ctx.fill(); }
    const names = fr ? ['tuyère en cloche', 'aerospike', 'détonation rotative'] : ['bell nozzle', 'aerospike', 'rotating detonation'];
    ctx.font = '13px "IBM Plex Mono", monospace'; ctx.fillStyle = '#9FB2D6'; ctx.textAlign = 'left';
    const lx = dx + Math.max(24, w * .34 - unit * 2.2), ly = y0 + bh - 46;
    ctx.globalAlpha = .45 * (e < .5 ? 1 - e * 2 : e * 2 - 1); ctx.fillText(names[(k + (e < .5 ? 0 : 1)) % 3], lx, ly);
    ctx.globalAlpha = .2; for (let i = 0; i < 3; i++) ctx.fillRect(lx + i * 26, ly + 10, 20, 2);
    ctx.globalAlpha = .5; ctx.fillRect(lx + (k % 3) * 26 + e * 26 * (k % 3 === 2 ? -2 : 1), ly + 10, 20, 2);
  }

  // galaxie spirale : orbites elliptiques et onde de densité, bras traînants
  galaxy(ctx, w, h, m, view, el) {
    const vs = `layout(location=0) in vec4 s; layout(location=1) in float seed;
uniform float time, scale, tilt, incl; uniform vec2 res, center; out vec4 v;
void main(){
  float a=s.x, type=s.z;
  bool arm=type>3.5; float kind=arm?type-4.0:type;
  float th=s.y;
  float ex=a*cos(th), ey=a*(kind>2.5?1.0:0.74)*sin(th);
  float rot=kind>2.5?0.0:a*6.2;
  vec2 p=vec2(ex*cos(rot)-ey*sin(rot), ex*sin(rot)+ey*cos(rot));
  if(type>3.5){ p=a*vec2(cos(s.y),sin(s.y)); type=type-4.0; }
  p+=(vec2(fract(seed*91.7),fract(seed*47.3))-0.5)*(0.035*(1.0+a)+0.09*(1.0-smoothstep(0.0,0.35,a)));
  float turn=-time*0.028;          // rotation d’ensemble, horaire : les bras traînent
  p=vec2(p.x*cos(turn)-p.y*sin(turn), p.x*sin(turn)+p.y*cos(turn));
  float z=(fract(seed*13.1)-0.5)*(type>2.5&&type<3.5?0.22:0.03);
  p.y=p.y*cos(incl)+z*sin(incl);
  p=vec2(p.x*cos(tilt)-p.y*sin(tilt), p.x*sin(tilt)+p.y*cos(tilt));
  vec2 px=center+p*scale;
  gl_Position=vec4(px/res*2.0-1.0,0,1);
  float tw=0.82+0.18*sin(time*1.7+seed*40.0);
  vec3 core=vec3(1.0,0.80,0.55), disk=vec3(0.66,0.77,1.0), outer=vec3(0.35,0.48,1.0);
  vec3 c=mix(core,disk,smoothstep(0.06,0.42,a)); c=mix(c,outer,smoothstep(0.55,1.0,a));
  float al=0.85*tw*(1.0-smoothstep(0.82,1.08,a)); float size=s.w;
  if(type>0.5&&type<1.5){ c=vec3(1.0); al=0.09*(1.0-smoothstep(0.6,1.0,a))*smoothstep(0.24,0.36,a); }
  if(type>1.5&&type<2.5){ c=vec3(1.0,0.45,0.62); al=0.5*tw; }
  if(type>2.5){ c=core; al=0.16; }
  gl_PointSize=size*scale/430.0; v=vec4(c,al); }`;
    const fs = `in vec4 v; out vec4 frag; void main(){ vec2 d=gl_PointCoord*2.0-1.0; float r2=dot(d,d); if(r2>1.0) discard; float a=v.a*exp(-r2*3.2)*(1.0-r2); frag=vec4(v.rgb*a,a); }`;
    const r = this.gl('galaxy', vs, fs);
    if (!r) return;
    const g = r.g;
    if (!r.n) {
      const data = [], rnd = Math.random, gauss = () => (rnd() + rnd() + rnd() - 1.5) * 1.15, add = (a, type, size) => data.push(a, rnd() * 6.2832, type, size, rnd());
      const arm = (a, type, size, spread) => data.push(a, (rnd() < .5 ? 0 : Math.PI) + 3.1 * Math.log(a) + gauss() * spread, type + 4, size, rnd());
      for (let i = 0; i < 22000; i++) add(.04 + rnd() ** 1.25, 0, .9 + rnd() ** 8 * 3);
      for (let i = 0; i < 42000; i++) arm(.1 + rnd() ** 1.2 * .92, 0, .9 + rnd() ** 8 * 3.4, .3);
      for (let i = 0; i < 520; i++) arm(.24 + rnd() * .6, 2, 2 + rnd() * 3, .14);
      for (let i = 0; i < 9000; i++) add(rnd() ** 2.2 * .2, 3, 2.4 + rnd() * 5);
      r.dust = data.length / 5;
      for (let i = 0; i < 3600; i++) { const a = .26 + rnd() ** 1.1 * .66; data.push(a, (rnd() < .5 ? 0 : Math.PI) + 3.1 * Math.log(a) - .32 + gauss() * .12, 5, 10 + rnd() * 22, rnd()); }
      const buf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, new Float32Array(data), g.STATIC_DRAW);
      g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 4, g.FLOAT, false, 20, 0);
      g.enableVertexAttribArray(1); g.vertexAttribPointer(1, 1, g.FLOAT, false, 20, 16);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE);
      r.n = data.length / 5;
    }
    const grid = el.parentElement.querySelectorAll('[data-hold]')[1], cr = el.getBoundingClientRect();
    const sb = grid ? grid.parentElement.getBoundingClientRect() : null;
    const scale = Math.min(860, w * .62), cx = (sb ? sb.left - cr.left + sb.width / 2 : w * .5) + w * .16, cy = sb ? sb.top - cr.top + sb.height * .45 : h * .6;
    const top = Math.max(0, Math.floor(cy - scale * .9)), bh = Math.min(h, Math.ceil(cy + scale * .9)) - top;
    if (view[0] > top + bh || view[1] < top) return;
    const res = Math.min(window.devicePixelRatio || 1, 1.5);
    this.size(r, Math.round(w * res), Math.round(bh * res));
    const px = m.x > -999 ? (m.x / w - .5) : 0, py = m.y > -999 ? Math.max(-.6, Math.min(.6, m.y / 800 - .5)) : 0;
    this._gx = (this._gx || 0) + (px - (this._gx || 0)) * .04; this._gy = (this._gy || 0) + (py - (this._gy || 0)) * .04;
    g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
    g.uniform2f(r.u('res'), r.c.width, r.c.height);
    g.uniform2f(r.u('center'), cx * res, (bh - (cy - top)) * res);
    g.uniform1f(r.u('scale'), scale * res); g.uniform1f(r.u('time'), this.still() ? 4 : performance.now() / 1000 % 3600);
    g.uniform1f(r.u('tilt'), .34 + this._gx * .12); g.uniform1f(r.u('incl'), 1.02 + this._gy * .2);
    g.blendFunc(g.ONE, g.ONE); g.drawArrays(g.POINTS, 0, r.dust);
    // la poussière assombrit le bord intérieur des bras
    g.blendFunc(g.ZERO, g.ONE_MINUS_SRC_ALPHA); g.drawArrays(g.POINTS, r.dust, r.n - r.dust);
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .5;
    const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * .34);
    halo.addColorStop(0, 'rgba(255,214,160,.32)'); halo.addColorStop(.25, 'rgba(210,150,120,.16)'); halo.addColorStop(1, 'rgba(80,90,200,0)');
    ctx.fillStyle = halo; ctx.fillRect(cx - scale * .4, cy - scale * .4, scale * .8, scale * .8);
    ctx.drawImage(r.c, 0, top, w, bh);
    ctx.globalCompositeOperation = 'source-over';
  }

  // trou noir : ombre, anneau de photons, disque d'accrétion vu presque par la tranche et son image courbée
  hole(ctx, w, h, view, m) {
    const R = Math.min(100, Math.max(44, Math.min(w * .06, h * .09))), W = R * 11, H = R * 6.5;
    // parallaxe : c'est la caméra qui tourne autour du trou noir quand la souris bouge
    const on = m && m.x > -999, ux = on ? Math.max(-1, Math.min(1, m.x / w * 2 - 1)) : 0, uy = on ? Math.max(-1, Math.min(1, (m.y - view[0]) / Math.max(1, view[1] - view[0]) * 2 - 1)) : 0;
    this._hu = (this._hu || 0) + (ux - (this._hu || 0)) * .05; this._hv = (this._hv || 0) + (uy - (this._hv || 0)) * .05;
    const cx = w * .73 - this._hu * 26, cy = h * .19 - this._hv * 14;
    if (view[0] > cy + H) return;
    const r = this.gl('hole', this.quad(), `uniform vec2 res; uniform float R, time, roll, az, elv; out vec4 frag;
float h21(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<5;i++){ s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(3.1,7.7); a*=0.5; } return s; }
// Schwarzschild, M = 1 : chaque rayon est suivi en arrière depuis la caméra (a = −1,5 h² r / |r|⁵)
void main(){
  vec2 q0=(gl_FragCoord.xy-res*0.5)/R*5.2;
  vec2 q=vec2(q0.x*cos(roll)-q0.y*sin(roll), q0.x*sin(roll)+q0.y*cos(roll));
  // caméra en orbite : azimut et élévation suivent la souris
  vec3 cam=34.0*vec3(sin(az)*cos(elv), sin(elv), -cos(az)*cos(elv));
  vec3 fw=-normalize(cam), rt=normalize(cross(vec3(0.0,1.0,0.0),fw)), up=cross(fw,rt);
  vec3 p=cam+rt*q.x+up*q.y, v=fw;
  float h2=dot(cross(p,v),cross(p,v));
  vec3 col=vec3(0.0); float a=0.0;
  for(int i=0;i<260;i++){
    float r=length(p);
    if(r<2.02){ a+=(1.0-a)*0.94; break; }
    if(r>40.0&&dot(p,v)>0.0) break;
    float dt=clamp(0.06*(r-1.6),0.015,1.6);
    vec3 acc=-1.5*h2*p/pow(r,5.0);
    vec3 np=p+v*dt+0.5*acc*dt*dt; vec3 nv=v+acc*dt;
    if(p.y*np.y<0.0){
      float f=p.y/(p.y-np.y); vec3 c=mix(p,np,f); float rr=length(c.xz);
      if(rr>5.6&&rr<20.0){
        float I=pow(6.0/max(rr,6.0),3.0)*(1.0-sqrt(6.0/max(rr,6.05)))*13.0+0.04*smoothstep(7.0,5.8,rr);
        // texture : coordonnées cartésiennes tournant à la vitesse képlérienne (aucune couture angulaire)
        float om=time*2.2*pow(6.0/rr,1.5); vec2 pr=mat2(cos(om),sin(om),-sin(om),cos(om))*c.xz;
        float rings=0.55+0.45*n2(vec2(rr*5.5,1.3))*n2(vec2(rr*13.0,4.1));
        float fil=fbm(pr*0.55+vec2(rr*0.9,-rr*0.9));
        float tex=pow(clamp(0.25+fil*1.1,0.0,1.6),1.7)*rings;
        vec3 vel=sqrt(1.0/rr)*normalize(vec3(-c.z,0.0,c.x));
        vec3 k=-normalize(nv);
        float g=sqrt(1.0-3.0/rr)/(1.0-dot(vel,k));
        float L=I*tex*pow(g,6.0)*1.3;
        vec3 tint=mix(vec3(0.12,0.22,0.85),vec3(0.55,0.78,1.0),smoothstep(0.55,1.0,g)); tint=mix(tint,vec3(0.92,0.97,1.0),smoothstep(1.05,1.5,g));
        float msk=smoothstep(20.0,14.0,rr)*smoothstep(5.6,7.2,rr), al=(1.0-exp(-L*2.2))*msk;
        col+=(1.0-a)*tint*(1.0-exp(-L*1.5))*1.15*msk; a+=(1.0-a)*al;
        if(a>0.98) break;
      }
    }
    p=np; v=nv;
  }
  float edge=smoothstep(1.0,0.75,length(vec2(q0.x/22.0,q0.y/13.0)));
  frag=vec4(min(col,vec3(1.0))*edge, a*edge);
}
`);
    if (!r) return;
    const res = .62, c = this._hc || (this._hc = document.createElement('canvas'));
    if (!c.width || (this._hn = (this._hn || 0) + 1) % 2 === 0 || c._R !== R) {
      this.size(r, Math.round(W * res), Math.round(H * res));
      r.g.uniform2f(r.u('res'), r.c.width, r.c.height); r.g.uniform1f(r.u('R'), R * res); r.g.uniform1f(r.u('roll'), -.2 + this._hu * .05); r.g.uniform1f(r.u('az'), this._hu * .55); r.g.uniform1f(r.u('elv'), .3 - this._hv * .14);
      r.g.uniform1f(r.u('time'), this.still() ? 3 : performance.now() / 1000 % 3600);
      r.g.drawArrays(r.g.TRIANGLES, 0, 3);
      // cache 2D : image + halo, recomposés une fois par rendu
      c._R = R; if (c.width !== r.c.width || c.height !== r.c.height) { c.width = r.c.width; c.height = r.c.height; }
      const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); x.globalAlpha = .9; x.drawImage(r.c, 0, 0);
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = .45; x.filter = 'blur(' + Math.round(R * res * .3) + 'px)'; x.drawImage(r.c, 0, 0);
      x.filter = 'none'; x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    }
    ctx.globalAlpha = 1; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, cx - W / 2, cy - H / 2, W, H);
  }

  // IA : paysage de perte en courbes de niveau, parcouru par une descente de gradient
  landscape(ctx, w, h, m, view) {
    const time = this.still() ? 3 : performance.now() / 1000;
    const vw = window.innerHeight, y0 = Math.max(0, Math.floor(view[0])), bh = Math.min(Math.ceil(view[1] - y0), h - y0);
    if (bh <= 0) return;
    // puits et bosses, fixés en coordonnées de section
    const G = [[.12, .2, -1], [.36, .62, .85], [.66, .24, -.7], [.86, .66, -1.1], [.5, .95, -.6], [.9, .1, .8], [.14, .82, .7], [.6, .55, .45]]
      .map(([x, y, a], i) => [x * w + Math.sin(time * .11 + i * 2) * 40, y * h + Math.cos(time * .09 + i) * 36, a, 150 + (i % 3) * 55]);
    G.push(m.x > -999 && m.y > 0 && m.y < h ? [m.x, m.y, -.85, 130] : [0, -9999, 0, 100]);
    const f = (x, y) => G.reduce((s, [gx, gy, a, sg]) => s + a * Math.exp(-((x - gx) ** 2 + (y - gy) ** 2) / (2 * sg * sg)), 0);
    const r = this.gl('land', this.quad(), `uniform vec4 G[9]; uniform vec2 size; uniform float res, y0; out vec4 frag;
void main(){
  vec2 p=vec2(gl_FragCoord.x/res, size.y-gl_FragCoord.y/res + y0);
  float f=0.0; for(int i=0;i<9;i++){ vec2 d=p-G[i].xy; f+=G[i].z*exp(-dot(d,d)/(2.0*G[i].w*G[i].w)); }
  float v=f*11.0; float fw=max(fwidth(v),1e-4);
  float line=1.0-smoothstep(0.0,1.2*fw,abs(fract(v+0.5)-0.5));
  float major=step(abs(mod(floor(v+0.5),5.0)),0.5);
  float a=line*(0.11+0.13*major);
  vec3 c=mix(vec3(0.16,0.11,0.29),vec3(0.42,0.21,0.79),clamp(-f,0.0,1.0));
  float fill=clamp(-f,0.0,1.0)*0.09;
  float ao=a+fill*(1.0-a);
  frag=vec4((c*a+vec3(0.42,0.21,0.79)*fill*(1.0-a)),ao); }`);
    if (!r) return;
    const res = Math.min(window.devicePixelRatio || 1, 1.5), g = r.g;
    this.size(r, Math.round(w * res), Math.round(bh * res));
    g.uniform4fv(r.u('G'), new Float32Array(G.flat()));
    g.uniform2f(r.u('size'), w, bh); g.uniform1f(r.u('res'), res); g.uniform1f(r.u('y0'), y0);
    g.drawArrays(g.TRIANGLES, 0, 3);
    ctx.globalAlpha = 1; ctx.drawImage(r.c, 0, y0, w, bh);
    // optimiseurs avec inertie
    const spawn = (o) => { const x = Math.random() * w, y = 80 + Math.random() * Math.max(1, h - 160); Object.assign(o, { x, y, vx: 0, vy: 0, age: 0, tr: [], life: 260 + Math.random() * 200 }); return o; };
    if (!this._opt || this._optW !== w) { this._optW = w; this._opt = Array.from({ length: 6 }, () => spawn({})); }
    for (const o of this._opt) {
      if (!this.still()) {
        const e = 4, gx = f(o.x + e, o.y) - f(o.x - e, o.y), gy = f(o.x, o.y + e) - f(o.x, o.y - e);
        o.vx = o.vx * .92 - gx * 6; o.vy = o.vy * .92 - gy * 6;
        const s = Math.hypot(o.vx, o.vy); if (s > 3.2) { o.vx *= 3.2 / s; o.vy *= 3.2 / s; }
        o.x += o.vx; o.y += o.vy; o.age++; o.tr.push([o.x, o.y]); if (o.tr.length > 110) o.tr.shift();
        if (o.age > o.life) spawn(o);
      }
      const fade = Math.min(1, o.age / 20, (o.life - o.age) / 40);
      ctx.strokeStyle = '#D63A1C'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (let i = 6; i < o.tr.length; i += 6) { ctx.globalAlpha = fade * .55 * i / o.tr.length; ctx.beginPath(); ctx.moveTo(o.tr[i - 6][0], o.tr[i - 6][1]); for (let k = i - 5; k <= i; k++) ctx.lineTo(o.tr[k][0], o.tr[k][1]); ctx.stroke(); }
      if (o.tr.length) { const [x, y] = o.tr[o.tr.length - 1]; ctx.globalAlpha = fade * .85; ctx.fillStyle = '#D63A1C'; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 6.29); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }

  // FPGA / embarqué : chronogramme d'un simulateur logique (signaux, bus, curseur)
  waves(el, ctx, w, h, m, view) {
    const RH = 30, SH = 11, NX = 18, X0 = 150, now = this.still() ? 30 : performance.now() / 1000;
    const SIG = [['clk', 0, 9], ['rst_n', 0, 900], ['en', 0, 140], ['state[2:0]', 1, 160, ['IDLE', 'FETCH', 'EXEC', 'WB']], ['addr[31:0]', 1, 120], ['rdata[31:0]', 1, 96],
      ['valid', 0, 72], ['ready', 0, 54], ['irq', 0, 380], ['uart_tx', 0, 26], ['spi_sclk', 0, 6], ['spi_mosi', 0, 12], ['cs_n', 0, 230], ['fifo_cnt[4:0]', 1, 110]];
    const hash = (a, b) => { let x = Math.imul(a ^ 0x9E3779B9, 0x85EBCA6B) ^ Math.imul(b + 0x27D4EB2F, 0xC2B2AE35); x ^= x >>> 15; x = Math.imul(x, 0x2C1B3C6D); return (x ^ x >>> 12) >>> 0; };
    const off = now * 38, gw = Math.max(0, w - X0 - 30);
    const r0 = Math.max(0, Math.floor((view[0] - 20) / RH)), r1 = Math.ceil((view[1] + 20) / RH);
    ctx.lineWidth = 1.2; ctx.lineJoin = 'miter'; ctx.font = '11px "IBM Plex Mono", monospace'; ctx.textBaseline = 'middle';
    // grille temporelle, comme les graduations du simulateur
    ctx.strokeStyle = '#3E6B5C'; ctx.globalAlpha = .06;
    for (let x = X0 - (off % 120); x < X0 + gw; x += 120) if (x > X0) { ctx.beginPath(); ctx.moveTo(x, view[0]); ctx.lineTo(x, view[1]); ctx.stroke(); }
    const at = (s, k) => { const [, bus, , names] = s; const hv = hash(s[0].length * 131 + s[0].charCodeAt(0), k);
      return bus ? (names ? names[hv % names.length] : (s[0].startsWith('fifo') ? (hv % 24).toString(16).toUpperCase() : (0x20000000 + (hv & 0xFFFC)).toString(16).toUpperCase().padStart(8, '0'))) : (s[0] === 'clk' || s[0] === 'spi_sclk' ? k & 1 : (s[0] === 'rst_n' ? (k > 0 ? 1 : 0) : (hv >> 7) & 1)); };
    let cur = null;
    if (m.x > X0 && m.x < X0 + gw && m.y > view[0] && m.y < view[1]) cur = m.x;
    for (let row = r0; row <= r1; row++) {
      const s = SIG[row % SIG.length], y = row * RH + 22, [name, bus, per] = s;
      if (row % (SIG.length + 2) >= SIG.length) continue;
      ctx.globalAlpha = .13; ctx.fillStyle = '#8FB8A8'; ctx.textAlign = 'right'; ctx.fillText(name, X0 - 14, y);
      ctx.strokeStyle = '#3FE07A'; ctx.globalAlpha = bus ? .1 : .13;
      const k0 = Math.floor(off / per) + row * 7, sh = off % per;
      if (!bus) {
        ctx.beginPath(); let prev = null;
        for (let k = k0, x = X0 - sh; x < X0 + gw; k++, x += per) {
          const v = at(s, k), yy = y + (v ? -SH / 2 : SH / 2), xa = Math.max(X0, x), xb = Math.min(X0 + gw, x + per);
          if (prev === null) ctx.moveTo(xa, yy); else if (prev !== v) ctx.lineTo(xa, yy);
          ctx.lineTo(xb, yy); prev = v;
        }
        ctx.stroke();
      } else {
        ctx.textAlign = 'left';
        for (let k = k0, x = X0 - sh; x < X0 + gw; k++, x += per) {
          const xa = Math.max(X0, x), xb = Math.min(X0 + gw, x + per), e1 = x > X0 ? 4 : 0, e2 = x + per < X0 + gw ? 4 : 0;
          ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(xa + e1, y - SH / 2); ctx.lineTo(xb - e2, y - SH / 2); ctx.lineTo(xb, y); ctx.lineTo(xb - e2, y + SH / 2); ctx.lineTo(xa + e1, y + SH / 2); ctx.closePath(); ctx.stroke();
          if (xb - xa > 64) { ctx.globalAlpha = .09; ctx.fillStyle = '#3FE07A'; ctx.fillText(at(s, k), xa + 9, y + .5); ctx.globalAlpha = .1; }
        }
      }
      if (cur !== null) { const k = Math.floor((cur - X0 + sh) / per) + k0, v = at(s, k);
        ctx.globalAlpha = .2; ctx.fillStyle = '#F2D14B'; ctx.textAlign = 'left'; ctx.fillText(bus ? String(v) : String(v), cur + 8, y - 9); }
    }
    if (cur !== null) { ctx.strokeStyle = '#F2D14B'; ctx.globalAlpha = .16; ctx.beginPath(); ctx.moveTo(cur + .5, view[0]); ctx.lineTo(cur + .5, view[1]); ctx.stroke();
      ctx.globalAlpha = .24; ctx.fillStyle = '#F2D14B'; ctx.textAlign = 'center'; ctx.fillText(((cur - X0 + off) * 2.5).toFixed(0) + ' ns', cur, Math.max(view[0] + 14, m.y - 18)); }
    ctx.globalAlpha = 1; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  }

  // écoulement potentiel autour d'un profil de Joukowski (condition de Kutta) : lignes de courant ψ, Cp, traceurs
  joukowski() {
    if (this._jk) return this._jk;
    const C = (x, y) => [x, y], mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], div = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
    const sqrtc = (z) => { const r = Math.hypot(z[0], z[1]); return [Math.sqrt(Math.max(0, (r + z[0]) / 2)), (z[1] < 0 ? -1 : 1) * Math.sqrt(Math.max(0, (r - z[0]) / 2))]; };
    const al = 7 * Math.PI / 180, ea = C(Math.cos(al), Math.sin(al)), em = C(ea[0], -ea[1]), mu = C(-.1, .1), R2 = 1.22, d = C(1.1, -.1);
    const A = [em[0] - R2 * div(ea, mul(d, d))[0], em[1] - R2 * div(ea, mul(d, d))[1]], dA = mul(d, A), gam = -2 * Math.PI * dA[1];  // Γ réel : vitesse nulle au bord de fuite
    const vel = (zx, zy) => {                       // vitesse (repère monde, y vers le haut) ; null à l'intérieur du profil
      const z = mul([zx, zy], ea), s = sqrtc([z[0] * z[0] - z[1] * z[1] - 4, 2 * z[0] * z[1]]);
      const z1 = [(z[0] + s[0]) / 2, (z[1] + s[1]) / 2], z2 = [(z[0] - s[0]) / 2, (z[1] - s[1]) / 2];
      const zeta = Math.hypot(z1[0] - mu[0], z1[1] - mu[1]) > Math.hypot(z2[0] - mu[0], z2[1] - mu[1]) ? z1 : z2, q = [zeta[0] - mu[0], zeta[1] - mu[1]];
      if (q[0] * q[0] + q[1] * q[1] < R2 * 1.002) return null;
      const t1 = div(ea, mul(q, q)), t2 = div([0, gam / (2 * Math.PI)], q), dF = [em[0] - R2 * t1[0] + t2[0], em[1] - R2 * t1[1] + t2[1]];
      const dz = [1 - div([1, 0], mul(zeta, zeta))[0], -div([1, 0], mul(zeta, zeta))[1]], wc = div(dF, dz);   // w = u − iv dans le repère du profil
      const v = mul([wc[0], -wc[1]], em);          // retour au repère monde
      return v;
    };
    return (this._jk = { al, gam, vel });
  }
  flow(ctx, w, h, m, view) {
    const jk = this.joukowski(), now = this.still() ? 0 : performance.now() / 1000;
    const y0 = Math.floor(view[0]), vh = Math.ceil(view[1] - view[0]); if (vh < 4) return;
    const sc = Math.min(62, Math.max(40, w * .045)), on = m.x > -999 && m.y > view[0] && m.y < view[1];
    const ax = w * .82, ay = Math.min(370, h * .13);
    const r = this.gl('flow', this.quad(), `uniform vec2 res, pos; uniform float sc, al, gam; out vec4 frag;
vec2 cm(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}
vec2 cd(vec2 a,vec2 b){return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/dot(b,b);}
vec2 cs(vec2 z){float r=length(z);return vec2(sqrt(max(0.0,0.5*(r+z.x))),(z.y<0.0?-1.0:1.0)*sqrt(max(0.0,0.5*(r-z.x))));}
void main(){
  vec2 zw=(gl_FragCoord.xy-pos)/sc, ea=vec2(cos(al),sin(al)), em=vec2(ea.x,-ea.y), mu=vec2(-0.1,0.1); float R2=1.22;
  vec2 z=cm(zw,ea), s=cs(cm(z,z)-vec2(4.0,0.0)), z1=0.5*(z+s), z2=0.5*(z-s);
  vec2 zeta=length(z1-mu)>length(z2-mu)?z1:z2, q=zeta-mu; float rq=length(q), R=sqrt(R2);
  // potentiel complexe F = U[(ζ−μ)e^{−iα} + R²e^{iα}/(ζ−μ)] + iΓ/2π·log(ζ−μ)
  vec2 F=cm(q,em)+R2*cd(ea,q)+gam/6.2832*vec2(-atan(q.y,q.x),log(rq));
  vec2 dF=em-R2*cd(ea,cm(q,q))+cd(vec2(0.0,gam/6.2832),q), dz=vec2(1.0,0.0)-cd(vec2(1.0,0.0),cm(zeta,zeta));
  float V=length(cd(dF,dz)), Cp=1.0-V*V;
  float psi=F.y, fw=max(fwidth(psi),1e-4), D=0.34, dl=abs(fract(psi/D+0.5)-0.5)*D/fw, line=1.0-smoothstep(0.35,1.25,dl);
  float focus=0.25+0.75*exp(-length(zw)/7.5);
  vec3 slow=vec3(0.55,0.62,0.78), fast=vec3(0.62,0.86,1.0), stag=vec3(1.0,0.72,0.42);
  vec3 c=mix(slow,fast,smoothstep(1.0,1.7,V)); c=mix(c,stag,smoothstep(0.55,1.0,Cp));
  float a=line*(0.05+0.16*focus*smoothstep(0.2,1.6,V+0.3));
  vec3 col=c*a;
  // champ de pression, très doux : dépression en froid, point d'arrêt en chaud
  float fill=exp(-length(zw)/4.0); col+=(Cp<0.0?fast*min(-Cp,1.5)*0.05:stag*Cp*0.07)*fill; a+=(Cp<0.0?min(-Cp,1.5)*0.05:Cp*0.07)*fill;
  // profil : corps sombre et liseré
  float inside=1.0-smoothstep(R-0.006,R+0.004,rq), rim=exp(-pow((rq-R)/0.012,2.0));
  col=mix(col,vec3(0.05,0.08,0.14),inside); a=mix(a,0.92,inside);
  col+=vec3(0.65,0.78,1.0)*rim*0.55; a=max(a,rim*0.55);
  frag=vec4(col,a);
}`);
    if (!r) return;
    // le champ est statique (profil fixe) : calculé une fois pour toute la section, puis seulement recopié
    const res = Math.min(window.devicePixelRatio || 1, 1.25), Hc = Math.min(h, 2600), key = w + 'x' + Hc + ':' + sc + ':' + res;
    const fc = this._fc || (this._fc = document.createElement('canvas'));
    if (fc._key !== key) {
      fc._key = key; this.size(r, Math.round(w * res), Math.round(Hc * res));
      r.g.uniform2f(r.u('res'), r.c.width, r.c.height); r.g.uniform2f(r.u('pos'), ax * res, (Hc - ay) * res);
      r.g.uniform1f(r.u('sc'), sc * res); r.g.uniform1f(r.u('al'), jk.al); r.g.uniform1f(r.u('gam'), jk.gam);
      r.g.drawArrays(r.g.TRIANGLES, 0, 3);
      fc.width = r.c.width; fc.height = r.c.height; fc.getContext('2d').drawImage(r.c, 0, 0);
    }
    const s0 = Math.max(0, y0), s1 = Math.min(Hc, y0 + vh);
    if (s1 > s0) { ctx.globalAlpha = .9; ctx.drawImage(fc, 0, s0 * res, fc.width, (s1 - s0) * res, 0, s0, w, s1 - s0); }
    // traceurs transportés par le champ de vitesse exact
    const P = this._tr || (this._tr = []), U = 95, dt = Math.min(.05, (now - (this._tt || now)) || .033); this._tt = now;
    const spawn = (x) => ({ x, y: y0 + Math.random() * vh, tr: [] });
    while (P.length < 170) P.push(spawn(Math.random() * w));
    ctx.lineWidth = 1.1; ctx.lineCap = 'round';
    const NB = 6, paths = Array.from({ length: NB }, () => new Path2D());   // traits regroupés par niveau d'opacité : 6 tracés par image
    for (let k = 0; k < P.length; k++) {
      let p = P[k];
      if (p.y < view[0] - 40 || p.y > view[1] + 40) p = P[k] = spawn(-20 - Math.random() * 200);
      if (!this.still()) for (let sub = 0; sub < 2; sub++) {
        const v = jk.vel((p.x - ax) / sc, -(p.y - ay) / sc);
        if (!v || p.x > w + 20) { p = P[k] = spawn(-20 - Math.random() * 120); break; }
        p.x += v[0] * U * dt / 2; p.y -= v[1] * U * dt / 2;
      }
      p.tr.push(p.x, p.y); if (p.tr.length > 28) p.tr.splice(0, 2);
      if (p.tr.length < 6) continue;
      const near = Math.exp(-Math.hypot(p.x - ax, p.y - ay) / (sc * 7));
      for (let s = 2; s < p.tr.length; s += 2) { const b = Math.min(NB - 1, Math.floor((s / p.tr.length) * (.2 + .8 * near) * NB)); paths[b].moveTo(p.tr[s - 2], p.tr[s - 1]); paths[b].lineTo(p.tr[s], p.tr[s + 1]); }
    }
    ctx.strokeStyle = '#D6E6FF';
    for (let b = 0; b < NB; b++) { ctx.globalAlpha = .03 + .21 * (b + .5) / NB; ctx.stroke(paths[b]); }
    if (on) {
      const v = jk.vel((m.x - ax) / sc, -(m.y - ay) / sc);
      if (v) {
        const V = Math.hypot(v[0], v[1]), cp = 1 - V * V, L = 26;
        ctx.strokeStyle = '#D6E6FF'; ctx.globalAlpha = .55; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(m.x, m.y, 4, 0, 6.29); ctx.stroke();
        const ux = v[0] / V, uy = -v[1] / V; ctx.beginPath(); ctx.moveTo(m.x + ux * 7, m.y + uy * 7); ctx.lineTo(m.x + ux * (7 + L * V), m.y + uy * (7 + L * V)); ctx.stroke();
        ctx.font = '11px "IBM Plex Mono", monospace'; ctx.fillStyle = '#D6E6FF'; ctx.globalAlpha = .6;
        ctx.fillText('V/V\u221e ' + V.toFixed(2), m.x + 12, m.y + 18); ctx.fillText('Cp ' + (cp >= 0 ? '+' : '') + cp.toFixed(2), m.x + 12, m.y + 32);
      }
    }
    ctx.globalAlpha = 1;
  }

  // raccords : en haut, la couleur de la section précédente se fond dans celle-ci ; en bas, l'animation s'éteint sur le fond uni
  // zones calmes : sous les titres et les textes, le fond perd son relief (il ne disparaît pas)
  // carte des mots-clés de l'accueil : un embedding à plat (embedding.js), fixe, qu'on découvre autour de la souris
  map(ctx, w, h) {
    const lang = this.state.lang === 'fr' ? 0 : 1, key = w + 'x' + h + lang;
    if (this._mapKey === key) return this._map;
    ctx.font = "600 15px 'IBM Plex Mono', monospace";
    const pts = EMB.map((e) => ({ word: e[lang], nb: e[4], x: w * (.5 + e[2] * .45), y: h * (.53 + e[3] * .42), bw: ctx.measureText(e[lang]).width / 2 + 12, bh: 14 }));
    // on écarte les mots qui se chevauchent, en les déplaçant le moins possible
    for (let pass = 0; pass < 80; pass++) for (let i = 0; i < pts.length; i++) for (let k = i + 1; k < pts.length; k++) {
      const p = pts[i], q = pts[k], ox = p.bw + q.bw - Math.abs(p.x - q.x), oy = p.bh + q.bh - Math.abs(p.y - q.y);
      if (ox <= 0 || oy <= 0) continue;
      if (ox < oy) { const s = (p.x < q.x ? -1 : 1) * ox / 2; p.x += s; q.x -= s; } else { const s = (p.y < q.y ? -1 : 1) * oy / 2; p.y += s; q.y -= s; }
      for (const o of [p, q]) { o.x = Math.max(o.bw, Math.min(w - o.bw, o.x)); o.y = Math.max(o.bh, Math.min(h - o.bh, o.y)); }
    }
    // tant que la police n'est pas chargée, les largeurs sont fausses : on ne garde pas le résultat
    if (!document.fonts || document.fonts.check("600 15px 'IBM Plex Mono'")) this._mapKey = key;
    return (this._map = pts);
  }

  cloud(ctx, w, h, m) {
    const pts = this.map(ctx, w, h), R = Math.min(330, w * .5), still = this.still();
    const wa = this._wa || (this._wa = new Float32Array(EMB.length));
    pts.forEach((p, i) => {
      // pleine intensité près du curseur, fondu jusqu'au bord du cercle
      const goal = Math.max(0, Math.min(1, (R - Math.hypot(p.x - m.x, p.y - m.y)) / (R * .55)));
      wa[i] = still ? goal : wa[i] + (goal - wa[i]) * .16;
    });
    const { glow, links, charge, at } = this.signals(pts, m, still);
    const now = this._last, shown = (i) => Math.max(wa[i] * .6, Math.min(1, glow[i]), i === at ? charge : 0);
    // la grille laisse la place aux mots visibles (lu à l'image suivante)
    this._holes = pts.map((p, i) => [p.x, p.y, p.bw, p.bh, Math.max(wa[i], glow[i])]).filter((b) => b[4] > .03);
    // liens courbes : le même arc dans les deux sens
    const arc = (i, k) => {
      const a = pts[i], b = pts[k], s = i < k ? .13 : -.13;
      ctx.beginPath(); ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo((a.x + b.x) / 2 - (b.y - a.y) * s, (a.y + b.y) / 2 + (b.x - a.x) * s, b.x, b.y); ctx.stroke();
    };
    ctx.lineWidth = 1; ctx.strokeStyle = '#2A1B4A';
    pts.forEach((p, i) => { for (const n of p.nb.slice(0, 2)) {
      const k = Math.min(wa[i], wa[n]);
      if (k < .05) continue;
      ctx.globalAlpha = k * .055; arc(i, n);
    } });
    // le lien vers un voisin s'éclaire brièvement quand l'onde l'atteint
    ctx.strokeStyle = '#D63A1C';
    for (const l of links) { ctx.globalAlpha = l.power === 1 ? .34 * (l.hold || 0) : .2 * l.power * Math.exp(-(now - l.lit) / 420); arc(l.from, l.to); }
    if (at >= 0 && charge > 0) this.charging(ctx, pts[at], charge);
    this.discharge(ctx, now);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    pts.forEach((p, i) => {
      if (shown(i) < .03) return;
      // à l'arrivée de l'onde le mot bondit comme un ressort, rougit, puis se pose ; il flotte sur la surface
      const age = now - this._hit[i].at, spring = age < 900 ? Math.exp(-age / 190) * Math.sin(age / 62) * this._hit[i].power : 0;
      const loading = i === at ? charge : 0, k = Math.min(1, Math.max(glow[i] * 1.25, loading)), mix = (a, b) => Math.round(a + (b - a) * k);
      const [ox, oy] = this.swell(p.x, p.y);
      ctx.fillStyle = `rgb(${mix(42, 214)},${mix(27, 58)},${mix(74, 28)})`;
      ctx.font = `600 ${(15 * (1 + .25 * spring + .08 * loading)).toFixed(1)}px 'IBM Plex Mono', monospace`;
      ctx.globalAlpha = shown(i); ctx.fillText(p.word, p.x + ox * .3, p.y + oy * .3);
    });
    ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic'; ctx.globalAlpha = 1;
  }

  // montée en charge : lueur qui enfle, étincelles aspirées de plus en plus vite, couronne qui se remplit cran par cran,
  // deux arcs qui tournent en accélérant. c va de 0 à 1.
  charging(ctx, p, c) {
    const still = this.still(), rx = p.bw + 10, ry = p.bh + 14, t = this._spin || 0, TAU = 6.2832;
    const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rx + 16 + 34 * c);
    glow.addColorStop(0, `rgba(255,244,214,${.95 * c})`); glow.addColorStop(.4, `rgba(255,184,62,${.6 * c * c})`); glow.addColorStop(1, 'rgba(214,58,28,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(p.x, p.y, rx + 16 + 34 * c, 0, TAU); ctx.fill();
    ctx.lineCap = 'round';
    if (!still) for (let i = 0; i < 14; i++) {
      // chaque étincelle tombe vers le mot en accélérant, puis repart du bord
      const q = (t * .34 + i * .618) % 1, a = i * 2.39996, fall = q * q, far = 2.6 - 1.6 * fall;
      const tail = far + (.1 + .5 * c) * q;
      ctx.strokeStyle = i % 3 ? '#F0701F' : '#FFB03A'; ctx.lineWidth = .8 + 1.6 * q * c; ctx.globalAlpha = Math.min(1, c * 1.6) * q;
      ctx.beginPath(); ctx.moveTo(p.x + Math.cos(a) * rx * far, p.y + Math.sin(a) * ry * far * 1.25);
      ctx.lineTo(p.x + Math.cos(a) * rx * tail, p.y + Math.sin(a) * ry * tail * 1.25); ctx.stroke();
    }
    const N = 28, lit = Math.floor(c * N);
    for (let i = 0; i < N; i++) {
      const a = -Math.PI / 2 + i / N * TAU, on = i < lit;
      ctx.strokeStyle = on ? (i > N * .72 ? '#D63A1C' : '#F0701F') : '#2A1B4A'; ctx.lineWidth = on ? 2.6 : 1; ctx.globalAlpha = on ? .95 : .16 * Math.min(1, c * 5);
      ctx.beginPath(); ctx.moveTo(p.x + Math.cos(a) * rx, p.y + Math.sin(a) * ry); ctx.lineTo(p.x + Math.cos(a) * (rx + (on ? 8 : 4)), p.y + Math.sin(a) * (ry + (on ? 8 : 4))); ctx.stroke();
    }
    ctx.strokeStyle = '#D63A1C'; ctx.lineWidth = 1.2 + 1.2 * c; ctx.globalAlpha = .75 * c;
    for (const [dir, gap] of [[1, 14], [-1.4, 21]]) for (let k = 0; k < 3; k++) {
      const a = t * dir + k * TAU / 3;
      ctx.beginPath(); ctx.ellipse(p.x, p.y, rx + gap, ry + gap, 0, a, a + .35 + .8 * c); ctx.stroke();
    }
    ctx.lineCap = 'butt'; ctx.globalAlpha = 1;
  }
  // la décharge : un éclair bref et un anneau qui s'ouvre, puis l'onde prend le relais dans la grille
  discharge(ctx, now) {
    const b = this._burst, age = b ? (now - b.at) / 420 : 1;
    if (age >= 1) return;
    const e = 1 - (1 - age) ** 3, r = 24 + 76 * e, fade = (1 - age) ** 2;
    const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r);
    g.addColorStop(0, `rgba(255,255,255,${fade})`); g.addColorStop(.35, `rgba(255,190,70,${.8 * fade})`); g.addColorStop(1, 'rgba(214,58,28,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, 6.29); ctx.fill();
    ctx.globalAlpha = fade; ctx.strokeStyle = '#F0701F'; ctx.lineWidth = 3 * (1 - age) + .5; ctx.beginPath(); ctx.arc(b.x, b.y, r * 1.15, 0, 6.29); ctx.stroke(); ctx.globalAlpha = 1;
  }

  // une seconde sur un mot : ses liens et ses voisins s'allument. Clic droit : 1,3 s de charge, puis l'onde. : le mot se charge (la grille se tend vers lui), puis lâche une onde dans la grille.
  // Ses voisins s'allument quand l'onde les atteint et la relaient, plus faible. Un simple passage ne déclenche rien.
  signals(pts, m, still) {
    const now = performance.now(), dt = Math.min(100, now - (this._last || now)); this._last = now;
    const n = EMB.length, glow = this._glow || (this._glow = new Float32Array(n));
    this._hit || (this._hit = EMB.map(() => ({ at: -1e9, power: 0 })));
    for (let i = 0; i < n; i++) glow[i] *= Math.exp(-dt / 620);
    const light = (i, power) => { glow[i] = Math.max(glow[i], power); this._hit[i] = { at: now, power: still ? 0 : power }; };
    const over = pts.findIndex((p) => Math.abs(p.x - m.x) < p.bw + 4 && Math.abs(p.y - m.y) < p.bh + 4);
    let c = this._charge || 0, at = this._at ?? -1, links = this._links || [];
    // une seconde sur le mot : les liens et les voisins apparaissent
    if (over !== this._dwell) { this._dwell = over; this._since = now; this._shown = -1; }
    if (over >= 0 && this._shown !== over && now - this._since >= 1000) {
      this._shown = over;
      links = links.filter((l) => !(l.lit && l.from === over && l.power === 1));
      for (const to of pts[over].nb) links.push({ from: over, to, power: 1, lit: now, kept: now });
    }
    // clic droit : la charge démarre et va jusqu'au bout
    if (this._blast >= 0) { at = this._blast; c = .001; this._blast = -1; }
    if (c > 0) c += dt / 1300;
    this._spin = (this._spin || 0) + dt / 1000 * (.5 + 2.6 * c * c);
    const reach = (from, power, seen) => {
      for (const to of pts[from].nb) if (!seen.has(to)) {
        seen.add(to);
        // l'onde parcourt 300 px/s : c'est la distance qui fixe l'heure d'arrivée
        links.push({ from, to, power, seen, due: now + (still ? 0 : Math.hypot(pts[to].x - pts[from].x, pts[to].y - pts[from].y) / .3), lit: 0 });
      }
    };
    if (c >= 1) {
      c = 0; light(at, 1);
      if (!still) { this.kick(pts[at].x, pts[at].y, 1); this._burst = { x: pts[at].x, y: pts[at].y, at: now }; }
      reach(at, 1, new Set([at]));
    }
    for (const l of [...links]) if (!l.lit && now >= l.due) {
      l.lit = l.kept = now; light(l.to, l.power);
      if (l.power === 1) { if (!still) this.kick(pts[l.to].x, pts[l.to].y, .3); reach(l.to, .5, l.seen); }
    }
    if (over >= 0 && over === this._shown) glow[over] = 1;
    for (const l of links) if (l.lit && l.power === 1) {
      if (l.from === over) l.kept = now;
      l.hold = Math.min(1, .15 + (now - l.lit) / 350) * Math.max(0, 1 - (now - l.kept) / 2500);
      glow[l.to] = Math.max(glow[l.to], l.hold);
    }
    this._charge = c; this._at = at;
    this._links = links = links.filter((l) => !l.lit || now - l.lit < 1400 || l.hold > 0);
    this._tension = { x: at >= 0 ? pts[at].x : 0, y: at >= 0 ? pts[at].y : 0, k: c };
    return { glow, links: links.filter((l) => l.lit), charge: this._tension.k, at };
  }

  // la structure sous les mots : la grille de points est une membrane, résolue par l'équation des ondes (pas de 50 ms, 300 px/s, interpolé à l'affichage)
  sim(w, h) {
    const cols = Math.ceil(w / 30) + 1, rows = Math.ceil(h / 30) + 1, now = performance.now();
    let s = this._sim;
    if (!s || s.cols !== cols || s.rows !== rows) s = this._sim = { cols, rows, u: new Float32Array(cols * rows), v: new Float32Array(cols * rows), p: new Float32Array(cols * rows), d: new Float32Array(cols * rows), acc: 0, last: now, live: 0 };
    s.acc += Math.min(100, now - s.last); s.last = now;
    const { u, v } = s;
    for (; s.acc >= 50; s.acc -= 50) {
      if (!s.live) continue;
      s.p.set(u);
      for (let y = 1; y < rows - 1; y++) for (let k = y * cols + 1, end = k + cols - 2; k < end; k++) v[k] = (v[k] + .25 * (u[k - 1] + u[k + 1] + u[k - cols] + u[k + cols] - 4 * u[k])) * .985;
      for (let k = 0; k < u.length; k++) u[k] = (u[k] + v[k]) * .995;
      if (!--s.live) { u.fill(0); v.fill(0); s.p.fill(0); }
    }
    for (let k = 0, f = s.acc / 50; k < u.length; k++) s.d[k] = s.p[k] + (u[k] - s.p[k]) * f;
  }
  kick(x, y, a) {
    const s = this._sim;
    if (!s) return;
    const i = (x - 16) / 30, j = (y - 16) / 30;
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const cx = Math.round(i) + dx, cy = Math.round(j) + dy;
      if (cx > 0 && cy > 0 && cx < s.cols - 1 && cy < s.rows - 1) { const k = cy * s.cols + cx, g = a * Math.exp(-((cx - i) ** 2 + (cy - j) ** 2) / 2.5); s.u[k] += g; s.p[k] += g; }
    }
    s.live = 170;
  }
  // pente de la surface à un point : déplacement apparent, en pixels
  swell(x, y) {
    const s = this._sim;
    if (!s || !s.live) return [0, 0, 0];
    const i = Math.round((x - 16) / 30), j = Math.round((y - 16) / 30);
    if (i < 1 || j < 1 || i >= s.cols - 1 || j >= s.rows - 1) return [0, 0, 0];
    const k = j * s.cols + i, cap = (v) => Math.max(-5, Math.min(5, v * 40));
    return [cap(s.d[k + 1] - s.d[k - 1]), cap(s.d[k + s.cols] - s.d[k - s.cols]), s.d[k]];
  }

  // mot-clé visible sous le pointeur (-1 sinon) ; le texte, les boutons et la photo gardent la priorité
  wordAt(e) {
    const el = this.layers.grid;
    if (!el || !this._map || !this._wa || (e.target.closest && e.target.closest('a, button, h1, h1 + p, header, .portrait, .rail'))) return -1;
    const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    return this._map.findIndex((p, i) => this._wa[i] > .3 && Math.abs(p.x - x) < p.bw && Math.abs(p.y - y) < p.bh);
  }

  calm(kind, el, ctx, w, h, r) {
    const k = { grid: .8, grid3: .9, grid2: .9, cfd: .78, net: .8, pcb: .9, matrix: .88, nbody: .5, terrain: .8 }[kind];
    if (!k) return;
    const bg = { grid: '255,246,241', grid3: '255,246,241', grid2: '255,246,241', cfd: '10,15,28', net: '241,236,255', pcb: '8,20,26', matrix: '26,20,16', nbody: '7,10,22', terrain: '255,237,224' }[kind];
    const sec = el.parentElement, boxes = [];
    for (const e of sec.querySelectorAll('header > *, h1, h1 + p, [data-cv] > div, h2, h2 + p, [data-hold]')) {
      let b = e.getBoundingClientRect(); if (/^(H2|P)$/.test(e.tagName)) { const rg = document.createRange(); rg.selectNodeContents(e); b = rg.getBoundingClientRect(); } if (!b.width) continue;
      boxes.push([b.left - r.left, b.top - r.top, b.width, b.height].map((v) => Math.round(v / 32) * 32));   // pas de 32 px : le masque ne se recalcule pas à chaque lettre tapée
    }
    el._text = boxes;
    const key = w + 'x' + h + ':' + boxes.join('|');
    if (el._calmKey !== key) {
      el._calmKey = key;
      const s = .25, c = el._calm || (el._calm = document.createElement('canvas'));
      c.width = Math.ceil(w * s); c.height = Math.ceil(h * s);
      const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height);
      g.filter = 'blur(9px)'; g.fillStyle = `rgba(${bg},${k})`;
      for (const [x, y, bw, bh] of boxes) { g.beginPath(); g.roundRect ? g.roundRect((x - 22) * s, (y - 18) * s, (bw + 44) * s, (bh + 36) * s, 30 * s) : g.rect((x - 22) * s, (y - 18) * s, (bw + 44) * s, (bh + 36) * s); g.fill(); }
      g.filter = 'none';
    }
    ctx.globalAlpha = 1; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(el._calm, 0, 0, w, h);
  }

  draw(kind, el, ctx, w, h, t, m, view) {
    const bg = { grid: '#FFF6F1', grid2: '#FFF6F1', grid3: '#FFF6F1', cfd: '#0A0F1C', net: '#F1ECFF', pcb: '#08141A', matrix: '#1A1410', nbody: '#070A16', terrain: '#FFEDE0' }[kind];
    ctx.globalAlpha = 1; ctx.fillStyle = bg; ctx.fillRect(0, view[0], w, view[1] - view[0]);
    if (kind.startsWith('grid')) {
      if (kind === 'grid') this.sim(w, h);
      for (let y = 16 + Math.floor(view[0] / 30) * 30; y < view[1]; y += 30) for (let x = 16; x < w; x += 30) {
        const dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy), near = Math.max(0, 1 - d / 210);
        const wave = Math.sin(x * .011 + y * .017 - t * .03);
        const tn = kind === 'grid' && this._tension, load = tn ? tn.k : 0;
        const soft = kind === 'grid' ? .45 * (1 - load) : 1, push = near * near * 9 * soft;
        let px = x + (d ? dx / d * push : 0), py = y + (d ? dy / d * push : 0) + wave * 3, hit = 0;
        if (kind === 'grid') {
          const [ox, oy, u] = this.swell(x, y);
          px += ox; py += oy; hit = Math.min(1, Math.abs(u) * 7);
          // pendant la charge, les points voisins sont attirés vers le mot
          if (load) {
            const tx = tn.x - x, ty = tn.y - y, td = Math.hypot(tx, ty), f = Math.max(0, 1 - td / 150);
            if (f && td) { const pull = Math.min(td * .5, f * load * load * 12); px += tx / td * pull; py += ty / td * pull; hit = Math.max(hit, f * load); }
          }
        }
        ctx.fillStyle = hit > .08 ? '#F0701F' : near > .05 ? (near > .55 ? '#D63A1C' : '#FF9A62') : '#2A1B4A';
        ctx.globalAlpha = Math.max(near > .05 ? (.3 + near * .5) * soft : .09 + (wave + 1) * .045, hit * .65);
        if (kind === 'grid') for (const [hx, hy, hw, hh, a] of this._holes || []) if (Math.abs(px - hx) < hw && Math.abs(py - hy) < hh) { ctx.globalAlpha *= 1 - .95 * a; break; }
        ctx.beginPath(); ctx.arc(px, py, 1.6 + near * 2 * soft + hit * 1.6, 0, 6.29); ctx.fill();
      }
      if (kind === 'grid') this.cloud(ctx, w, h, m);
    } else if (kind === 'cfd') {
      this.flow(ctx, w, h, m, view);
      // l'écoulement s'efface avant le moteur : le moteur n'est jamais traversé
      const ebh = Math.min(350, Math.max(230, w * .3), Math.max(230, h * .3)), ey = h - ebh - 10, fg = ctx.createLinearGradient(0, ey - 220, 0, ey + ebh * .2);
      fg.addColorStop(0, 'rgba(10,15,28,0)'); fg.addColorStop(1, 'rgba(10,15,28,1)'); ctx.globalAlpha = 1;
      ctx.fillStyle = fg; ctx.fillRect(0, ey - 220, w, ebh * .2 + 220); ctx.fillStyle = '#0A0F1C'; ctx.fillRect(0, ey + ebh * .2, w, h);
      this.engine(ctx, w, h, m, this.state.lang === 'fr');
    } else if (kind === 'matrix') {
      const set = '01{}<>/;*=+&#$';
      if (!el._s) {
        el._s = []; for (let y = 14; y < h; y += 26) for (let x = 8; x < w; x += 20) el._s.push({ x, y, c: set[Math.random() * 14 | 0], o: Math.random() * 6.28 });
        const base = el._base = document.createElement('canvas'); base.width = el.width; base.height = el.height;
        const b = base.getContext('2d'); b.scale(el._dpr, el._dpr); b.font = '14px monospace'; b.fillStyle = '#9BD18B'; b.globalAlpha = .045;
        for (const c of el._s) b.fillText(c.c, c.x, c.y);
      }
      ctx.drawImage(el._base, 0, 0, w, h);
      ctx.font = '14px monospace';
      for (const c of el._s) {
        if (c.y < view[0] || c.y > view[1]) continue;
        const near = Math.max(0, 1 - Math.hypot(c.x - m.x, c.y - m.y) / 190);
        const rain = 1 - (((t * 1.6 + c.o * 400 + Math.floor(c.x / 20) * 137) % 1400) - c.y % 1400) / 160;
        const wave = rain > 0 && rain <= 1 ? rain : 0;
        if (near < .05 && wave < .25) continue;
        if (near > .4 && t % 6 === 0) c.c = set[Math.random() * 14 | 0];
        ctx.fillStyle = near > .5 ? '#FFB000' : '#9BD18B'; ctx.globalAlpha = wave * .1 + near * .42; ctx.fillText(c.c, c.x, c.y);
      }
    } else if (kind === 'nbody') {
      this.hole(ctx, w, h, view, m);
      this.galaxy(ctx, w, h, m, view, el);
      // voile de la couleur du fond : la galaxie et le trou noir restent derrière le texte
      ctx.globalAlpha = .5; ctx.fillStyle = this.BG.nbody; ctx.fillRect(0, view[0], w, view[1] - view[0]); ctx.globalAlpha = 1;
    } else if (kind === 'net') {
      this.landscape(ctx, w, h, m, view);
    } else if (kind === 'pcb') {
      this.waves(el, ctx, w, h, m, view);
    } else if (kind === 'terrain') {
      const top = h - 660, N = 17, M = 68, sp = w / 52;
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const q = i / N, row = [];
        for (let j = 0; j <= M; j++) {
          const x = w / 2 + (j - M / 2) * sp * (.45 + q * .85);
          let y = top + (.45 * q + .55 * q * q) * 330 + (Math.sin(j * .27 + t * .018) + Math.cos(i * .62 - t * .024)) * (4 + q * 17);
          const near = Math.max(0, 1 - Math.hypot(x - m.x, (y - m.y) * 1.4) / 260), lift = near * near * (3 - 2 * near);
          y -= lift * 62 * (.35 + .65 * q);
          row.push([x, y, lift]);
        }
        pts.push(row);
      }
      ctx.strokeStyle = '#D63A1C'; ctx.lineWidth = 1.2; ctx.lineJoin = 'round';
      for (let i = 0; i <= N; i++) { ctx.globalAlpha = .04 + .38 * i / N; ctx.beginPath(); pts[i].forEach(([x, y], j) => j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
      ctx.globalAlpha = .14; for (let j = 0; j <= M; j++) { ctx.beginPath(); for (let i = 0; i <= N; i++) i ? ctx.lineTo(pts[i][j][0], pts[i][j][1]) : ctx.moveTo(pts[i][j][0], pts[i][j][1]); ctx.stroke(); }
      for (const row of pts) for (const [x, y, lift] of row) if (lift > .12) { ctx.globalAlpha = lift * .7; ctx.fillStyle = '#2A1B4A'; ctx.beginPath(); ctx.arc(x, y, 1.6, 0, 6.29); ctx.fill(); }
      // un tore filaire, comme un premier moteur de rendu
      const cx = w * .84, cz = 260, a = t * .008 + (m.x > 0 ? (m.x / w - .5) * 1.6 : 0), b = 1.0 + .35 * Math.sin(t * .006);
      const proj = (u, v) => { let x = (86 + 32 * Math.cos(v)) * Math.cos(u), y = (86 + 32 * Math.cos(v)) * Math.sin(u), z = 32 * Math.sin(v);
        [y, z] = [y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; [x, z] = [x * Math.cos(a) + z * Math.sin(a), -x * Math.sin(a) + z * Math.cos(a)];
        const s = 420 / (420 + z); return [cx + x * s, cz + y * s]; };
      ctx.strokeStyle = '#2A1B4A'; ctx.globalAlpha = .16;
      for (let u = 0; u < 28; u++) { ctx.beginPath(); for (let v = 0; v <= 14; v++) ctx.lineTo(...proj(u / 28 * 6.2832, v / 14 * 6.2832)); ctx.stroke(); }
      for (let v = 0; v < 14; v++) { ctx.beginPath(); for (let u = 0; u <= 28; u++) ctx.lineTo(...proj(u / 28 * 6.2832, v / 14 * 6.2832)); ctx.stroke(); }
    }
    ctx.globalAlpha = 1;
  }

  type() {
    const step = () => {
      // le mot n'est tapé que sur l'accueil : ailleurs, aucun rendu inutile
      if (this.slides && !this.slides[0].classList.contains('live')) { this.timer = setTimeout(step, 250); return; }
      const s = this.state, list = DATA[s.lang].words, word = list[s.i % list.length];
      let wait = 65;
      if (!s.back) { if (s.n < word.length) this.setState({ n: s.n + 1 }); else { this.setState({ back: true }); wait = 1800; } }
      else if (s.n > 0) { this.setState({ n: s.n - 1 }); wait = 30; }
      else this.setState({ back: false, i: s.i + 1 });
      this.timer = setTimeout(step, wait);
    };
    if (!this.still()) step();
  }
  componentDidMount() {
    // la base commune ne porte que le français : l'anglais de l'accueil reste celui du fichier
    projetsDeLaBase.then((ok) => ok && (reporterSurAccueil(DATA.fr.lists, D, COPIE), reporterLiens(DATA, D), this.setState({})));
    this.t = 1; this.mx = -9999; this.my = -9999;
    this.onMove = (e) => {
      this.mx = e.clientX; this.my = e.clientY;
      document.documentElement.style.cursor = this.wordAt(e) >= 0 ? 'pointer' : '';
    };
    window.addEventListener('pointermove', this.onMove);
    let last = 0, prev = 0, slow = 0; const loop = (now) => {
      const fast = this.layers.cfd && this.visible(this.layers.cfd);
      if (fast && prev) { slow = now - prev > 30 ? slow + 1 : Math.max(0, slow - 1); if (slow > 25 && (this.quality || 1) > .5) { this.quality = (this.quality || 1) * .8; slow = 0; } }
      prev = now;
      if (now - last > (fast || this.signalling() ? 14 : 30)) { last = now; this.frame(); } this.raf = requestAnimationFrame(loop); };
    loop(100);
    this.type();
    // réserve la hauteur du mot le plus long à la largeur courante
    this.fitWord = () => {
      const el = document.querySelector('.word'); if (!el) return;
      const probe = el.cloneNode(false); probe.style.cssText += ';position:absolute;visibility:hidden;left:0;top:0;min-height:0;width:' + el.getBoundingClientRect().width + 'px';
      el.parentNode.appendChild(probe); let hmax = 0;
      for (const wd of DATA[this.state.lang].words) { probe.textContent = wd + '\u2588'; hmax = Math.max(hmax, probe.offsetHeight); }
      probe.remove(); el.style.minHeight = (hmax + 4) + 'px';
    };
    requestAnimationFrame(this.fitWord); window.addEventListener('resize', this.fitWord);
    this.initDeck();
  }

  // défilement normal partout ; les sections « cd », bâties pareil, se remplacent par un fondu sur place
  initDeck() {
    const slides = this.slides = [...document.querySelectorAll('#deck section')];
    this.wrap = document.querySelector('#cd'); this.cds = [...this.wrap.querySelectorAll('section')];
    const rail = this.rail = document.createElement('div'); rail.className = 'rail'; rail.setAttribute('role', 'navigation'); rail.setAttribute('aria-label', 'Sections');
    slides.forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<span></span><i></i>'; b.onclick = () => this.show(i); rail.append(b); });
    const all = this.all = document.createElement('a'); all.href = 'projets.html'; rail.append(all);
    const offer = this.offer = document.createElement('a'); offer.href = 'offre.html'; rail.append(offer);
    const lang = this.langBtn = document.createElement('button'); lang.type = 'button'; lang.className = 'lang'; lang.onclick = () => this.swapLang(); rail.append(lang);
    document.body.append(rail);
    this.cur = 0; this.on = 0;

    let queued = false;
    this.onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; this.update(); }); } };
    this.onClick = (e) => {
      const word = this.wordAt(e);
      if (word >= 0) { location.href = 'projets.html?k=' + encodeURIComponent(EMB[word][5]); return; }
      const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
      const i = slides.findIndex((s) => '#' + s.id === a.getAttribute('href')); if (i < 0) return;
      e.preventDefault(); this.show(i);
    };
    this.onHash = () => this.show(Math.max(0, slides.findIndex((s) => '#' + s.id === location.hash)));
    this.onResize = () => { this.fit(); this.update(); };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onResize);
    window.addEventListener('click', this.onClick);
    // ailleurs que sur un mot, le clic droit garde le menu du navigateur
    this.onMenu = (e) => { const i = this.wordAt(e); if (i >= 0) { e.preventDefault(); this._blast = i; } };
    window.addEventListener('contextmenu', this.onMenu);
    window.addEventListener('hashchange', this.onHash);
    this.sizes = new ResizeObserver(this.onResize); this.cds.forEach((s) => this.sizes.observe(s.querySelector('.scroll > div')));
    document.fonts.ready.then(() => this.onResize());   // les polices changent les hauteurs mesurées
    this.fit();
    const start = slides.findIndex((s) => '#' + s.id === location.hash);
    if (start > 0) scrollTo(0, this.top(start));
    this.update(); this.mark();
  }
  // fondu seulement si chaque section cd tient dans l'écran ; sinon (mobile, fenêtre basse) elles défilent
  fit() {
    // clientHeight ne bouge pas quand la barre d'adresse du téléphone apparaît ou disparaît.
    // Mise en page normale d'abord, puis compacte si une section dépasse ; si rien ne tient, on défile.
    const fits = () => this.cds.every((s) => s.querySelector('.scroll > div').offsetHeight <= document.documentElement.clientHeight + 4);
    this.wrap.classList.remove('compact');
    let fade = fits();
    if (!fade) {
      this.wrap.classList.add('compact');
      fade = fits();
      if (!fade && innerWidth > 760) this.wrap.classList.remove('compact');
    }
    const changed = fade !== this.wrap.classList.contains('fade');
    this.wrap.classList.toggle('fade', fade);
    if (!fade) this.cds.forEach((s) => { s.classList.remove('on', 'was'); delete s.dataset.frozen; });
    this.snap(fade);
    // le passage d'une mise en page à l'autre déplace les sections : on reste sur celle qu'on lisait
    // (au chargement, sans cela, un lien direct arrivait sur la section d'avant)
    if (changed && this.cur > 0) scrollTo({ top: this.top(this.cur), behavior: 'instant' });
  }
  // accroche native : un élan de défilement s'arrête à la section suivante au lieu d'en passer plusieurs
  snap(fade) {
    const root = document.documentElement;
    root.classList.toggle('snap-all', fade);
    // l'accueil et le parcours ne retiennent pas : une seule zone d'accroche les couvre, on y défile librement
    const before = (s) => this.slides.indexOf(s) < this.slides.indexOf(this.cds[0]);
    this.slides.forEach((s) => s.classList.toggle('snapto', !before(s) && !(fade && this.cds.includes(s))));
    if (!this.free) { this.free = document.createElement('i'); this.free.className = 'free'; this.free.setAttribute('aria-hidden', 'true'); document.body.append(this.free); }
    this.free.style.height = Math.round(this.wrap.getBoundingClientRect().top + scrollY) + 'px';
    // en fondu, les sections sont empilées au même endroit : des repères marquent où chacune s'affiche
    this.marks = [...this.wrap.querySelectorAll(':scope > .mark')];
    const seg = this.seg();
    this.marks.forEach((m, k) => { m.hidden = !fade; m.style.top = (k ? (k + .3) * seg : 0) + 'px'; });
  }
  // longueur de défilement attribuée à chaque section cd
  seg() { return (this.wrap.offsetHeight - innerHeight) / this.cds.length; }
  top(i) {
    const s = this.slides[i], k = this.cds.indexOf(s);
    if (k >= 0 && this.wrap.classList.contains('fade')) return this.wrap.getBoundingClientRect().top + scrollY + (k ? (k + .3) * this.seg() : 0);
    return s.getBoundingClientRect().top + scrollY;
  }
  update() {
    const slides = this.slides, vh = innerHeight, fade = this.wrap.classList.contains('fade');
    const wr = this.wrap.getBoundingClientRect(), inStage = wr.top < vh && wr.bottom > 0;
    let k = 0;
    if (fade) {
      k = Math.max(0, Math.min(this.cds.length - 1, Math.floor(-wr.top / this.seg())));
      const next = this.cds[k];
      if (!next.classList.contains('on')) {
        const prev = this.cds.find((s) => s.classList.contains('on'));
        this.cds.forEach((s) => s.classList.remove('was'));
        if (prev) { prev.classList.remove('on'); prev.classList.add('was'); prev.dataset.frozen = '1'; }
        next.classList.add('on'); delete next.dataset.frozen;
        clearTimeout(this.fading);
        this.fading = setTimeout(() => { if (prev) prev.classList.remove('was'); this.fading = 0; this.update(); }, 560);
      }
    }
    let cur = 0;
    slides.forEach((s, i) => {
      const r = s.getBoundingClientRect(), inCd = this.cds.includes(s);
      const seen = r.top < vh && r.bottom > 0;
      s.classList.toggle('live', fade && inCd ? inStage && (s.classList.contains('on') || s.classList.contains('was')) : seen);
      if (!(fade && inCd) && r.top <= vh / 2) cur = i;
    });
    if (fade && wr.top <= vh / 2 && wr.bottom > vh / 2) cur = slides.indexOf(this.cds[k]);
    // les sections éloignées rendent leur mémoire ; les voisines restent prêtes
    slides.forEach((s, i) => { if (Math.abs(i - cur) > 1 && !s.classList.contains('live') && s.querySelector(':scope > canvas')._w) this.unload(s); });
    if (cur !== this.cur) {
      this.cur = cur; this.mark();
      history.replaceState(null, '', cur ? '#' + slides[cur].id : location.pathname + location.search);
    }
  }
  swapLang() { this.setState({ lang: this.state.lang === 'fr' ? 'en' : 'fr', n: 0, i: 0, back: false, prev: {} }); }
  mark() {
    const t = DATA[this.state.lang], fr = this.state.lang === 'fr';
    const names = [fr ? 'Accueil' : 'Home', t.path, t.sil.nom, t.n_aero, t.n_ai, t.n_emb, t.n_sys, t.n_hpc, t.n_gfx, 'Contact'];
    this.slides.forEach((s, i) => {
      const b = this.rail.children[i];
      b.firstChild.textContent = names[i] || ''; b.setAttribute('aria-label', names[i] || '');
      i === this.cur ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
    });
    this.all.textContent = fr ? 'Tous les projets' : 'All projects';
    this.offer.textContent = fr ? 'Tester une offre' : 'Match an offer';
    this.langBtn.textContent = fr ? 'EN' : 'FR'; this.langBtn.setAttribute('aria-label', fr ? 'Switch to English' : 'Passer en français');
    this.rail.style.color = getComputedStyle(this.slides[this.cur]).color;
    this.railLang = this.state.lang;
  }
  show(i) {
    if (i < 0 || i >= this.slides.length) return;
    const smooth = !this.still();
    // saut lointain : on arrive juste à côté, puis on glisse sur la fin
    if (smooth && Math.abs(i - this.cur) > 1) scrollTo(0, this.top(i > this.cur ? i - 1 : i + 1));
    scrollTo({ top: this.top(i), behavior: smooth ? 'smooth' : 'auto' });
  }
  unload(section) {
    const c = section.querySelector(':scope > canvas');
    c.width = c.height = 0; c._w = c._h = 0; c._s = c._base = c._calm = c._calmKey = null;
    if (section.id === 'aero') this._fc = this._ef = this._tr = null;
    if (section.id === 'simulation') this._hc = null;
    for (const r of Object.values(this._gl || {})) if (r) this.size(r, 1, 1);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf); clearTimeout(this.timer);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('resize', this.fitWord); window.removeEventListener('scroll', this.onScroll); window.removeEventListener('resize', this.onResize); clearTimeout(this.fading);
    window.removeEventListener('click', this.onClick); window.removeEventListener('contextmenu', this.onMenu); window.removeEventListener('hashchange', this.onHash); this.sizes && this.sizes.disconnect();
  }
  renderVals() {
    const s = this.state, t = DATA[s.lang];
    const word = t.words[s.i % t.words.length];
    const v = {
      t, word: this.still() ? word : word.slice(0, s.n), typeRef: this.typeRef,
      langLabel: s.lang === 'fr' ? 'English' : 'Français', offerLabel: s.lang === 'fr' ? 'Tester une offre' : 'Match an offer', relatedLabel: s.lang === 'fr' ? 'Voir les projets' : 'See projects', cvHref: s.lang === 'fr' ? 'assets/cv_fr.pdf' : 'assets/resume_systems.pdf',
      swap: () => this.swapLang(),
      pauseLabel: s.paused ? t.play : t.pause, togglePause: () => this.setState({ paused: !s.paused }),
    };
    for (const k of ['grid', 'grid3', 'cfd', 'net', 'pcb', 'matrix', 'nbody', 'terrain', 'grid2']) v['l_' + k] = this.ref('l' + k, (el) => { if (el) this.layers[k] = el; });
    for (const kind of ['aero', 'ai', 'emb', 'sys', 'hpc', 'gfx']) {
      const list = t.lists[kind], at = s.feat[kind];
      v['ref_' + kind] = this.ref('s' + kind, (el) => { if (el) this.initStage(kind, el); });
      v['back_' + kind] = () => this.go(kind, this.state.feat[kind] - 1);
      v['fwd_' + kind] = () => this.go(kind, this.state.feat[kind] + 1);
      v['st_' + kind] = {
        cur: list[at], prev: s.prev[kind] || '', cols: 'repeat(' + (list.length < 5 ? 2 : 3) + ', minmax(0, 1fr))',
        thumbs: list.map((p, idx) => ({ ...p, idx, pick: () => { this.go(kind, idx); }, on: idx === at, ring: idx === at ? 1 : 0, dim: idx === at ? 1 : .86 })),
      };
    }
    return v;
  }
}
