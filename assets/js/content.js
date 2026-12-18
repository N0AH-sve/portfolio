/* Contenu du portfolio, en français et en anglais : [fr, en]. */
const GH = 'https://github.com/N0AH-sve/';
const CVS = {
  fr: { url: 'assets/cv/CV-Noah-Savoye-FR.pdf', dl: 'CV-Noah-Savoye-FR.pdf', label: ['Télécharger le CV', 'CV in French'], short: ['CV', 'CV (FR)'] },
  en: { url: 'assets/cv/CV-Noah-Savoye-EN.pdf', dl: 'CV-Noah-Savoye-EN.pdf', label: ['CV en anglais', 'Download CV'], short: ['CV (EN)', 'CV'] }
};
const T = {
  langLabel: ['Français · changer de langue', 'English · change language'],
  intentQ: ['Qu’est-ce qui vous amène ?', 'What brings you here?'],
  intentSub: ['Je vous montre ce qui compte pour vous, et rien d’autre.', 'I’ll show you what matters to you, and nothing else.'],
  fTitle: ['Freelance et missions', 'Freelance and projects'],
  fDesc: ['Vous avez un besoin en IA, en solution web ou en développement C/C++, et cherchez quelqu’un pour l’analyser et le livrer.', 'You need AI, a web solution or C/C++ development, and want someone to analyse and deliver it.'],
  jTitle: ['Stage, CDD, CDI, événement', 'Internship, contract, full-time, event'],
  jDesc: ['Vous recrutez, vous cherchez un stagiaire, ou vous organisez un événement.', 'You are hiring, looking for an intern, or organising an event.'],
  switchLabel: ['Changer de parcours', 'Switch path'],
  where: ['Paris, Nantes ou à distance', 'Paris, Nantes or remote'],
  fKicker: ['Freelance · IA, web, C et C++', 'Freelance · AI, web, C and C++'],
  fH1a: ['Votre besoin.', 'Your need.'], fH1b: ['La bonne solution.', 'The right solution.'],
  fLead: ['J’analyse votre problème, je choisis la solution sur des mesures, je la déploie et je forme votre équipe. IA générative, applications web et dashboards, logiciel C et C++.', 'I analyse your problem, choose the solution on measurements, deploy it and train your team. Generative AI, web apps and dashboards, C and C++ software.'],
  fidioLabel: ['Mon entreprise :', 'My company:'],
  fCta: ['Parler de votre besoin', 'Discuss your need'],
  fOfferTitle: ['Ce que je fais.', 'What I do.'],
  fMissionsTitle: ['Missions en entreprise.', 'Work with companies.'],
  fMissionsLead: ['Des besoins réels, des utilisateurs réels, des résultats mesurés.', 'Real needs, real users, measured results.'],
  fMethodTitle: ['Comment je travaille.', 'How I work.'],
  fContactTitle: ['Parlons de votre besoin.', 'Let’s talk about your need.'],
  fContactLead: ['Décrivez-moi le problème. Je reviens vers vous avec une analyse et une proposition.', 'Tell me about the problem. I’ll come back with an analysis and a proposal.'],
  jKicker: ['Disponible dès avril 2027', 'Available from April 2027'],
  jH1a: ['Stage de 6 mois', '6-month internship'], jH1b: ['en IA générative appliquée.', 'in applied generative AI.'],
  jLead: ['Étudiant à Epitech et Lead Developer chez Green Musicians, où je crée les outils d’IA avec lesquels travaille l’équipe. Je cherche à apprendre au contact des clients, aux côtés d’ingénieurs expérimentés.', 'Epitech student and Lead Developer at Green Musicians, where I build the AI tools the team works with. I want to learn close to clients, alongside experienced engineers.'],
  jAlso: ['Ouvert aussi aux CDD, CDI et invitations à des événements.', 'Also open to fixed-term and permanent roles, and to event invitations.'],
  seeProjects: ['Voir les projets', 'See the projects'],
  catTitle: ['Tous les projets.', 'Every project.'],
  ctxLabel: ['Filtrer par contexte', 'Filter by context'], techLabel: ['Filtrer par technologie', 'Filter by technology'],
  all: ['Tous', 'All'], shown: ['projets', 'projects'],
  skillsTitle: ['Compétences.', 'Skills.'], pathTitle: ['Parcours.', 'Background.'],
  jContactTitle: ['Travaillons ensemble.', 'Let’s work together.'],
  jContactLead: ['Le CV est disponible en français et en anglais. Pour un stage, un poste ou un événement, écrivez-moi.', 'My CV is available in French and English. For an internship, a role or an event, drop me a line.'],
  repo: ['Code sur GitHub', 'Code on GitHub'],
  privateCode: ['Code privé · projet d’entreprise', 'Private code · company project'],
  allRepos: ['Tous mes dépôts sur GitHub', 'All my repositories on GitHub'],
  site: ['Site du projet', 'Project site'],
  projects: ['Projets', 'Projects'], skillsNav: ['Compétences', 'Skills'], pathNav: ['Parcours', 'Background'],
  offerNav: ['Offre', 'Services'], missionsNav: ['Missions', 'Work'], methodNav: ['Méthode', 'Method'],
  step: ['Étape', 'Step'],
  copy: ['Copier', 'Copy'], copied: ['Copié ✓', 'Copied ✓'], selected: ['Sélectionné : Ctrl+C', 'Selected: Ctrl+C'],
  mailKind: ['E-mail', 'Email'], telKind: ['Téléphone', 'Phone'],
  fInter1: ['Comprendre le métier. Mesurer avant de choisir. Former, puis livrer.', 'Understand the business. Measure before choosing. Train, then ship.'],
  fInter2: ['Un logiciel qui marche, que votre équipe sait utiliser, et qui reste chez vous.', 'Software that works, that your team knows how to use, and that stays with you.'],
  cppTitle: ['Projets C et C++.', 'C and C++ projects.'],
  cppLead: ['Réseau, concurrence et rendu : du code bas niveau, ouvert et consultable.', 'Networking, concurrency and rendering: low-level code, open for you to read.'],
  jInter1: ['Partir d’un besoin réel, et inventer la solution qui y répond.', 'Start from a real need, and invent the solution that answers it.'],
  jInter2: ['Du C bas niveau aux agents LLM.', 'From low-level C to LLM agents.']
};
const SERVICES = [
  { title: ['Agents et assistants IA', 'AI agents and assistants'], desc: ['Assistants sur LLM local ou par API, RAG sur vos documents avec sources citées, garde-fous et supervision.', 'Assistants on a local LLM or an API, RAG over your documents with cited sources, guardrails and monitoring.'], proof: ['Références : Sensai, Stetho & Nurse', 'Examples: Sensai, Stetho & Nurse'] },
  { title: ['Outillage IA d’équipe', 'Team AI tooling'], desc: ['Serveurs MCP, agents rendus fiables, et formation de l’équipe aux bonnes pratiques.', 'MCP servers, agents made reliable, and team training in good practices.'], proof: ['Référence : GreenKnowledge, Green Musicians', 'Example: GreenKnowledge, Green Musicians'] },
  { title: ['Solutions web et dashboards', 'Web solutions and dashboards'], desc: ['Applications web, tableaux de bord et outils internes sur mesure, auto-hébergés si besoin, livrés avec installation et sauvegarde.', 'Custom web apps, dashboards and internal tools, self-hosted when needed, delivered with install and backup.'], proof: ['Références : Garage, outil national DGFiP', 'Examples: Garage, DGFiP national tool'] },
  { title: ['Développement C et C++', 'C and C++ development'], desc: ['Logiciel performant et bas niveau : réseau, multi-threading, multi-processus, rendu.', 'Fast, low-level software: networking, multi-threading, multi-process, rendering.'], proof: ['Références : zappy, plazza, teams, raytracer', 'Examples: zappy, plazza, teams, raytracer'] }
];
const MISSIONS = [
  { client: 'Fid.io', featured: true, role: ['Fondateur · mon entreprise', 'Founder · my company'], period: ['Nantes · accompagné par Pépite Loire-Atlantique', 'Nantes · supported by Pépite Loire-Atlantique'],
    context: ['Un assistant IA sur mesure pour les dirigeants de PME de 10 à 250 salariés, installé chez eux, sur leur matériel.', 'A custom AI assistant for leaders of 10 to 250-person companies, installed on their premises, on their own hardware.'],
    points: [['Il prend en charge les relances, les comptes-rendus, la recherche de documents et le reporting.', 'It handles follow-ups, meeting notes, document search and reporting.'],
      ['Il travaille sur les documents et les outils de l’entreprise, avec des règles strictes : aucun envoi sans validation, aucune suppression.', 'It works on the company’s own documents and tools, under strict rules: nothing sent without approval, nothing deleted.'],
      ['Un modèle européen par défaut (Mistral), un paiement unique, sans abonnement.', 'A European model by default (Mistral), a one-off payment, no subscription.']],
    tags: [['Assistant IA', 'AI assistant'], 'Mistral', ['Installé sur site', 'On-premise'], 'PME'], url: 'https://fidio.fr', urlLabel: ['Découvrir fidio.fr', 'Visit fidio.fr'] },
  { client: 'Green Musicians', role: ['Lead Developer', 'Lead Developer'], period: ['Sept. 2026 – févr. 2027 · Nantes', 'Sep 2026 – Feb 2027 · Nantes'],
    context: ['Deux fondateurs non techniques, une équipe qui travaille avec un agent IA.', 'Two non-technical founders, a team working with an AI agent.'],
    points: [['Conception de GreenKnowledge, un serveur MCP qui sélectionne les bons skills parmi 500 avant chaque tour de l’agent Hermes.', 'Designed GreenKnowledge, an MCP server that picks the right skills among 500 before each turn of the Hermes agent.'],
      ['Fiabilisation et sécurisation de l’outil principal.', 'Made the main tool reliable and secure.'],
      ['Formation de l’équipe : prompting, gestion du contexte, vérification des résultats.', 'Trained the team: prompting, context management, checking results.']],
    mv: '÷8', ml: ['coûts de stockage, après la migration d’environ 11 millions d’images en stockage objet', 'storage costs, after moving about 11 million images to object storage'], tags: ['Python', 'FastMCP', 'Docker', 'Hermes'] },
  { client: 'DGFiP · ESI de Nantes', role: ['Stage développeur logiciel', 'Software developer intern'], period: ['Juil. – déc. 2025 · Nantes', 'Jul – Dec 2025 · Nantes'],
    context: ['Une administration nationale, des normes professionnelles strictes.', 'A national administration, strict professional standards.'],
    points: [['Développement de bout en bout et en autonomie d’un outil national.', 'Built a national tool end to end, autonomously.'],
      ['Travail en équipe Agile, initiation au métier de business analyst.', 'Worked in an Agile team; introduction to the business analyst role.']],
    mv: '~700', ml: ['utilisateurs par mois', 'users per month'], tags: ['PHP', 'Symfony', 'Agile'] },
  { client: ['Garagiste indépendant', 'Independent garage'], role: ['Application de gestion livrée', 'Delivered management app'], period: ['Livraison client', 'Client delivery'],
    context: ['Un garagiste suit des véhicules plus que des clients, et ne veut pas de cloud.', 'A mechanic tracks vehicles more than customers, and wants no cloud.'],
    points: [['Clients, véhicules, historique d’interventions et archives PDF.', 'Customers, vehicles, repair history and PDF archive.'],
      ['Auto-hébergée sur un seul Mac, n’écoute que sur 127.0.0.1.', 'Self-hosted on a single Mac, listening on 127.0.0.1 only.'],
      ['Recherche par immatriculation qui ignore accents et tirets.', 'Plate search that ignores accents and dashes.']],
    mv: '0', ml: ['donnée envoyée hors de la machine', 'data sent off the machine'], tags: ['Elixir', 'Phoenix LiveView', 'SQLite'], url: GH + 'project-basic-dashboard-garage' }
];
const METHOD = [
  { title: ['Analyser', 'Analyse'], desc: ['Comprendre le métier et le vrai problème avant de choisir l’outil.', 'Understand the business and the real problem before choosing a tool.'] },
  { title: ['Mesurer', 'Measure'], desc: ['Choisir modèles et architecture sur des benchmarks, pas sur une intuition.', 'Pick models and architecture on benchmarks, not on gut feeling.'] },
  { title: ['Déployer et former', 'Deploy and train'], desc: ['Livrer une solution fiable, puis former l’équipe à s’en servir.', 'Ship a reliable solution, then train the team to use it.'] }
];
const CTX = { pro: { l: ['Entreprise', 'Company'], c: '#BF4800' }, school: { l: ['Epitech', 'Epitech'], c: '#0066CC' }, perso: { l: ['Personnel', 'Personal'], c: '#248A3D' }, asso: { l: ['Associatif', 'Student org'], c: '#8944AB' } };
const PROJECTS = [
  { id: 'greenknowledge', ctx: 'pro', year: '2026', title: 'GreenKnowledge', org: 'Green Musicians', desc: ['Serveur MCP qui sélectionne les bons skills parmi 500 avant chaque tour de l’agent Hermes et maintient son index synchronisé.', 'MCP server that picks the right skills among 500 before each turn of the Hermes agent and keeps its index in sync.'], mv: '500', ml: ['skills indexés', 'indexed skills'], tags: ['Python', 'FastMCP', 'MCP', 'Docker'] },
  { id: 'storage', ctx: 'pro', year: '2026', title: ['Migration en stockage objet', 'Object storage migration'], org: 'Green Musicians', desc: ['Passage d’environ 11 millions d’images en stockage objet.', 'Moved about 11 million images to object storage.'], mv: '÷8', ml: ['coûts de stockage', 'storage costs'], tags: ['Infra'] },
  { id: 'hermes', ctx: 'pro', year: '2026', title: ['Fiabilisation de l’agent Hermes', 'Hardening the Hermes agent'], org: 'Green Musicians', desc: ['Fiabilisation et sécurisation de l’outil principal ; formation de l’équipe au prompting, au contexte et à la vérification des résultats.', 'Made the main tool reliable and secure; trained the team in prompting, context and checking results.'], mv: '2', ml: ['fondateurs formés', 'founders trained'], tags: ['Hermes', 'LLM'] },
  { id: 'dgfip', ctx: 'pro', year: '2025', title: ['Outil national DGFiP', 'DGFiP national tool'], org: 'DGFiP · ESI Nantes', desc: ['Développement de bout en bout et en autonomie d’un outil national, en équipe Agile, avec des normes strictes.', 'Built a national tool end to end and autonomously, in an Agile team, under strict standards.'], mv: '~700', ml: ['utilisateurs par mois', 'users per month'], tags: ['PHP', 'Symfony', 'Agile'] },
  { id: 'garage', ctx: 'pro', year: '', title: 'Garage', org: ['Garagiste indépendant', 'Independent garage'], desc: ['Application de gestion livrée à un garagiste : clients, véhicules, interventions, archives PDF. Auto-hébergée, n’écoute que sur 127.0.0.1.', 'Management app delivered to a mechanic: customers, vehicles, repairs, PDF archive. Self-hosted, listens on 127.0.0.1 only.'], tags: ['Elixir', 'Phoenix LiveView', 'SQLite'], url: GH + 'project-basic-dashboard-garage' },
  { id: 'fidio', ctx: 'pro', year: '2026', title: 'Fid.io', org: ['Mon entreprise · Pépite Loire-Atlantique', 'My company · Pépite Loire-Atlantique'], desc: ['Assistant IA sur mesure installé chez les PME : relances, comptes-rendus, recherche de documents, reporting. Aucun envoi sans validation.', 'Custom AI assistant installed at SMEs: follow-ups, meeting notes, document search, reporting. Nothing sent without approval.'], tags: [['Assistant IA', 'AI assistant'], 'Mistral', ['Installé sur site', 'On-premise']], url: 'https://fidio.fr', urlLabel: 'fidio.fr' },
  { id: 'bde', ctx: 'asso', year: '2025 – 2027', title: ['Présidence du BDE', 'Student union president'], org: 'Epitech Nantes', desc: ['Direction d’une association de 15 membres : budget, partenariats et projets événementiels.', 'Led a 15-member association: budget, partnerships and events.'], mv: '15', ml: ['membres', 'members'], tags: ['Leadership', ['Événementiel', 'Events']] },
  { id: 'sensai', ctx: 'perso', year: '2026', title: 'Sensai', org: ['Assistant LLM local', 'Local LLM assistant'], desc: ['Assistant CLI pour analystes sur Ollama : agent ReAct, outils MCP, recherche web, RAG avec sources citées, cache sémantique, garde-fous, tableau de bord.', 'CLI assistant for analysts on Ollama: ReAct agent, MCP tools, web search, RAG with cited sources, semantic cache, guardrails, dashboard.'], mv: '161 tok/s', ml: ['qwen3:1.7b, choisi par benchmark', 'qwen3:1.7b, chosen by benchmark'], tags: ['Python', 'Ollama', 'Qdrant', 'Redis', 'MCP', 'RAG'], url: GH + 'chatbot-sensai' },
  { id: 'stetho', ctx: 'perso', year: '2026', title: 'Stetho & Nurse', org: ['Surveillance d’agents IA', 'AI agent monitoring'], desc: ['Surveillance et réparation encadrée d’une passerelle d’agents. Actions re-vérifiées, Docker derrière un proxy filtrant, aucun LLM dans la boucle.', 'Monitoring and guarded repair for an agent gateway. Re-checked actions, Docker behind a filtering proxy, no LLM in the loop.'], mv: '0', ml: ['LLM dans la boucle', 'LLMs in the loop'], tags: ['Python', 'Docker'], url: GH + 'stetho-nurse' },
  { id: 'startrek', ctx: 'perso', year: '2026', title: 'StarTrek', org: ['Apprentissage par renforcement', 'Reinforcement learning'], desc: ['Agent Double DQN en PyTorch qui apprend à faire atterrir un module lunaire (LunarLander-v3).', 'Double DQN agent in PyTorch that learns to land a lunar module (LunarLander-v3).'], mv: '257', ml: ['récompense moyenne, seuil 200', 'mean reward, threshold 200'], tags: ['Python', 'PyTorch', 'Gymnasium'], url: GH + 'startrek' },
  { id: 'neural', ctx: 'perso', year: '2026', title: ['Réseau de neurones from scratch', 'Neural network from scratch'], org: 'Machine learning', desc: ['Sans PyTorch ni TensorFlow : rétropropagation, mini-batchs, arrêt anticipé. Prédit échec, mat ou aucun des deux.', 'No PyTorch or TensorFlow: backpropagation, mini-batches, early stopping. Predicts check, checkmate or neither.'], mv: '79,2 %', ml: ['sur 143 111 positions inédites', 'on 143,111 unseen positions'], tags: ['Python', 'ML'], url: GH + 'neural-network-without-pytorch' },
  { id: 'persona', ctx: 'perso', year: '', title: 'Persona', org: ['Automatisation', 'Automation'], desc: ['Newsletter IA personnalisée : onboarding par chatbot, filtrage par intérêts, envoi conforme RGPD.', 'Personalised AI newsletter: chatbot onboarding, interest filtering, GDPR-compliant sending.'], tags: ['n8n', 'LLM'], url: GH + 'persona' },
  { id: 'zappy', ctx: 'school', year: '', title: 'zappy', org: ['Jeu réseau multi-agents', 'Multi-agent network game'], desc: ['Équipes d’IA autonomes sur une carte torique. Serveur C++ sur poll, clients IA en Python, interface Raylib.', 'Autonomous AI teams on a toroidal map. C++ server on poll, Python AI clients, Raylib GUI.'], tags: ['C++', 'Python', 'Raylib', 'TCP'], url: GH + 'zappy', url2: 'https://n0ah-sve.github.io/zappy/' },
  { id: 'raytracer', ctx: 'school', year: '', title: 'raytracer', org: ['Rendu 3D', '3D rendering'], desc: ['Rendu de scènes avec objets et lumières configurables.', 'Renders scenes with configurable objects and lights.'], tags: ['C++'], url: GH + 'raytracer' },
  { id: 'plazza', ctx: 'school', year: '', title: 'plazza', org: ['Concurrence', 'Concurrency'], desc: ['Pizzeria simulée en multi-processus et multi-threads.', 'Pizzeria simulation with multiple processes and threads.'], tags: ['C++'], url: GH + 'plazza' },
  { id: 'teams', ctx: 'school', year: '', title: 'teams', org: ['Réseau', 'Networking'], desc: ['Messagerie client-serveur : équipes, canaux, fils et messages privés.', 'Client-server chat: teams, channels, threads and direct messages.'], tags: ['C', 'C++', 'TCP'], url: GH + 'teams' },
  { id: 'panoramix', ctx: 'school', year: '', title: 'panoramix', org: ['Concurrence', 'Concurrency'], desc: ['Simulation multi-thread synchronisée par mutex et sémaphores.', 'Multi-threaded simulation synchronised with mutexes and semaphores.'], tags: ['C'], url: GH + 'panoramix' },
  { id: 'cvrie', ctx: 'school', year: '', title: 'cvrie', org: ['Vision par ordinateur', 'Computer vision'], desc: ['Projet de vision par ordinateur, volets supervisé et non supervisé.', 'Computer vision project with supervised and unsupervised parts.'], tags: ['Python', 'ML'], url: GH + 'cvrie' }
];
const SKILLS = [
  { k: ['IA & LLM', 'AI & LLMs'], v: ['RAG (embeddings, Qdrant), agents ReAct, serveurs MCP (FastMCP), NLP, IA locale (Ollama), benchmark et sélection de modèles.', 'RAG (embeddings, Qdrant), ReAct agents, MCP servers (FastMCP), NLP, local AI (Ollama), model benchmarking and selection.'] },
  { k: ['Machine learning', 'Machine learning'], v: ['PyTorch, apprentissage par renforcement (Deep Q-Learning), réseau from scratch (rétropropagation, mini-batchs, arrêt anticipé).', 'PyTorch, reinforcement learning (Deep Q-Learning), network from scratch (backpropagation, mini-batches, early stopping).'] },
  { k: ['Programmation', 'Programming'], v: ['Python, C, C++, PHP (Symfony), Haskell, HTML, CSS, Shell.', 'Python, C, C++, PHP (Symfony), Haskell, HTML, CSS, Shell.'] },
  { k: ['Fondamentaux', 'Fundamentals'], v: ['POO, algorithmique avancée, programmation réseau et concurrente.', 'OOP, advanced algorithms, network and concurrent programming.'] },
  { k: ['MLOps & DevOps', 'MLOps & DevOps'], v: ['Docker, Docker Compose, CI/CD (GitHub Actions, GitLab, Jenkins), Ansible, n8n, Git, Linux, Linear, Hermes.', 'Docker, Docker Compose, CI/CD (GitHub Actions, GitLab, Jenkins), Ansible, n8n, Git, Linux, Linear, Hermes.'] },
  { k: ['Dév. assisté par IA', 'AI-assisted dev'], v: ['Claude Code, Kiro, GitHub Copilot, Continue.', 'Claude Code, Kiro, GitHub Copilot, Continue.'] },
  { k: ['Savoir-être', 'People'], v: ['Pédagogie et vulgarisation, gestion de projet, rigueur et résilience, apprentissage rapide.', 'Teaching and explaining, project management, rigour and resilience, fast learning.'] },
  { k: ['Langues', 'Languages'], v: ['Français (natif), anglais (B2).', 'French (native), English (B2).'] }
];
const TIMELINE = [
  { when: ['2026 – 2027', '2026 – 2027'], org: 'Green Musicians', role: ['Lead Developer', 'Lead Developer'], desc: ['Tous les outils IA de l’entreprise (agent Hermes + LLM), GreenKnowledge, formation de l’équipe.', 'All the company’s AI tools (Hermes agent + LLMs), GreenKnowledge, team training.'] },
  { when: ['Depuis 2026', 'Since 2026'], org: 'Fid.io', role: ['Fondateur', 'Founder'], desc: ['Assistant IA sur mesure installé chez les PME, accompagné par Pépite Loire-Atlantique.', 'Custom AI assistant installed at SMEs, supported by Pépite Loire-Atlantique.'] },
  { when: ['2025 – 2027', '2025 – 2027'], org: ['BDE Epitech Nantes', 'Epitech Nantes student union'], role: ['Président', 'President'], desc: ['15 membres, budget, partenariats, événements.', '15 members, budget, partnerships, events.'] },
  { when: ['2025', '2025'], org: 'DGFiP · ESI Nantes', role: ['Stage développeur', 'Developer intern'], desc: ['Outil national PHP/Symfony, ~700 utilisateurs par mois, équipe Agile.', 'National PHP/Symfony tool, ~700 users a month, Agile team.'] },
  { when: ['2024 – 2029', '2024 – 2029'], org: 'Epitech', role: ['Master (RNCP niveau 7)', 'Master’s level (RNCP 7)'], desc: ['Ingénierie logicielle, Nantes.', 'Software engineering, Nantes.'] }
];
function L(v, li) { return Array.isArray(v) ? v[li] : v; }
