// The b-roll library shown on the site: every Builblox screen the edit can place, and the game trailers.
const B = (id, group, title, text, say) => ({id, group, title, text, say, video: `/lib/${id}.mp4`, poster: `/lib/${id}.jpg`});
const T = (id, file, title, text, tall) => ({id: `t_${file}`, group: 'Trailers de jeux', title, text, say: 'l\'IA construit tout le jeu, un jeu complet, par exemple ce jeu', video: `/lib/trailers/${file}.mp4`, poster: `/lib/t_${file}.jpg`, tall});
export const LIBRARY = [
  B('filter', 'TrackBlox', 'Filtre « 30 derniers jours »', 'On ouvre le filtre Date, on choisit 30 derniers jours, la liste se recharge et on défile dans les jeux récents qui performent.', 'filtre, 30 derniers jours, les jeux qui cartonnent'),
  B('players', 'TrackBlox', 'Joueurs actifs d\'un jeu', 'On ouvre un jeu et on lit ses joueurs en direct, puis sa courbe sur 30 jours.', 'combien de joueurs, joueurs actifs'),
  B('gamepage', 'TrackBlox', 'Toute la fiche d\'un jeu', 'La page d\'analyse défile de haut en bas : joueurs, revenus, prévision, pays, game pass.', 'analyse le jeu, toute la fiche'),
  B('revenue', 'TrackBlox', 'Ce que le jeu génère', 'Gros plan sur le revenu mensuel estimé du jeu.', 'combien il génère, combien il rapporte'),
  B('gamepasses', 'TrackBlox', 'Ses game pass et leurs prix', 'La boutique du jeu en gros plan, pass par pass.', 'game pass, ce qu\'il vend'),
  B('geo', 'TrackBlox', 'Où jouent ses joueurs', 'La carte du monde et la répartition par pays.', 'dans quels pays, d\'où viennent les joueurs'),
  B('forecast', 'TrackBlox', 'Tendance et prévision', 'Le score de tendance et la courbe prévue.', 'tendance, prévision, est-ce que ça monte'),
  B('creategame', 'Créer un jeu', 'Du prompt au jeu', 'Le prompt se tape, le plan s\'écrit, le jeu apparaît, puis clic sur Télécharger pour Roblox Studio.', 'tu décris ton jeu, l\'IA fait le plan, tu télécharges'),
  B('download', 'Créer un jeu', 'Télécharger pour Roblox Studio', 'Zoom et clic sur le bouton de téléchargement.', 'tu télécharges, tu publies'),
  B('ideas', 'Créer un jeu', 'Idées de jeux', 'Une idée se tape dans la recherche d\'idées.', 'trouver une idée de jeu'),
  B('analysis', 'Créer un jeu', 'Analyse de ton idée', 'Une idée se tape dans l\'outil d\'analyse.', 'est-ce que mon idée vaut le coup'),
  B('thumbnail', 'Miniature et 3D', 'Miniature générée', 'Le prompt se tape, envoi, plan, Générer, puis les deux miniatures créées.', 'miniature, créer une image'),
  B('model3d', 'Miniature et 3D', 'Modèle 3D animé', 'Le prompt se tape, puis le gobelin enchaîne ses animations.', 'modèle 3D, personnage animé'),
  B('results', 'Jeux finis', 'Cinq jeux en coupes rapides', 'Cinq jeux créés avec Builblox, enchaînés.', 'des jeux créés avec Builblox'),
  B('result_moto', 'Jeux finis', 'Course en motoneige', 'Un jeu fini dans le studio en ligne.', 'ton jeu est prêt'),
  B('result_school', 'Jeux finis', 'École', 'Un jeu fini dans le studio en ligne.', 'ton jeu est prêt'),
  B('result_neon', 'Jeux finis', 'Plage', 'Un jeu fini dans le studio en ligne.', 'ton jeu est prêt'),
  B('result_jungle', 'Jeux finis', 'Parcours de lave', 'Un jeu fini dans le studio en ligne.', 'ton jeu est prêt'),
  B('result_tower', 'Jeux finis', 'Arène de tours', 'Un jeu fini dans le studio en ligne.', 'ton jeu est prêt'),
  T('anime', 'anime_pc', 'Combat anime · horizontal', 'Trailer d\'un jeu de combat en arène.'),
  T('gta', 'gta_pc', 'Ville ouverte · horizontal', 'Trailer d\'un jeu en ville ouverte : voitures, passants, police.'),
  T('templerun', 'templerun_mobile', 'Course dans un temple · vertical', 'Trailer d\'un jeu de course sans fin.', true),
  T('anime_m', 'anime_mobile', 'Combat anime · vertical', 'Le même trailer au format téléphone.', true),
  T('gta_m', 'gta_mobile', 'Ville ouverte · vertical', 'Le même trailer au format téléphone.', true),
];
