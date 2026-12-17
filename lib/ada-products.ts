export const CORE_REPO = 'https://github.com/jonathanARMS23/ada-core'
export const CORE_VERSION = '0.2.0-internal.7'
export const CORE_RELEASE = `${CORE_REPO}/releases/tag/v${CORE_VERSION}`
export const CORE_DOCS = `${CORE_REPO}/tree/main/historical`
export const CORE_ARCHIVE = `byarms-ada-core-historical-${CORE_VERSION}.tgz`
export const BYARMS = 'https://byarms.com'

export const coreFeatures = [
  ['Tâches solo et pipelines', 'Planifiez des revues, des tests, des corrections, de la conception d’API ou des migrations. Consultez les phases du catalogue et choisissez des agents et des skills.'],
  ['Contrôle des exécutions', 'Inspectez l’état, annulez un run et reprenez depuis un reçu enregistré. Une tentative au résultat incertain attend une intervention.'],
  ['Fournisseurs', 'Utilisez l’adaptateur texte Codex CLI en lecture seule, un modèle Ollama local ou un adaptateur CommonJS de confiance. Le runtime solo propose aussi un adaptateur texte OpenAI sur consentement explicite.'],
  ['Mémoire et recherche', 'Stockez et retrouvez les trajectoires dans la banque locale. Explorez le graphe, consolidez les entrées et réindexez la mémoire.'],
  ['Skills et extensions', 'Explorez les skills embarqués et installés. Le gestionnaire local valide, signe et installe les plugins selon la politique de confiance du profil.'],
  ['Outils du coordinateur', 'Consultez les runs et les capacités via la CLI ou le socket Unix JSON-RPC local. Prévisualisez des codemods et évaluez des livrables avec les benchmarks synthétiques.'],
] as const

export const saasFeatures = [
  ['ADA Desktop', 'Passez du chat à une tâche orchestrée. Choisissez Claude Code ou Codex selon la configuration et suivez le travail dans vos projets, terminaux et worktrees.'],
  ['ADA Jira', 'Gérez les tickets et leurs critères de recette. Approuvez le plan, lancez le travail et validez le résultat depuis le tableau du projet.'],
  ['ADA Confluence', 'Organisez la documentation de projet et gardez les décisions et informations de travail à portée de l’équipe.'],
  ['ADA Design', 'Travaillez sur les références de design et prévisualisez des systèmes d’interface dans le contexte du projet.'],
  ['ADA Git', 'Consultez l’état du dépôt, les différences et l’historique. Pilotez les opérations Git proposées par votre espace de travail.'],
  ['Automatisations', 'Planifiez des tâches récurrentes et consultez les exécutions et leurs résultats.'],
  ['ADA Remote', 'Retrouvez les conversations et pilotez un poste appairé depuis le navigateur. Accédez aux tâches, décisions, fichiers, terminal et opérations Git selon les droits accordés.'],
  ['Comptes et organisations', 'Gérez les espaces personnels et d’équipe, les invitations, les rôles, les appareils, les délégations et leur révocation.'],
  ['Synchronisation et sauvegardes', 'Poursuivez les conversations entre appareils. Synchronisez configuration et mémoire, résolvez les conflits et restaurez les sauvegardes chiffrées.'],
  ['Notifications et données du compte', 'Configurez les notifications e-mail et Web Push. Consultez l’audit selon vos droits et gérez l’export ou la suppression du compte.'],
  ['Abonnements et usages', 'Gérez l’abonnement et la facturation. Les quotas et les capacités en ligne dépendent de l’offre et du contexte.'],
] as const
