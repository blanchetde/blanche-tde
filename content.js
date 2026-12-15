/* =========================================================
   CONTENU DU SITE
   ========================================================= */

const SITE = {
  prenom: "Blanche",
  insta: "blanche.tde",
  accroche: "Tous les essentiels de running, mes astuces de sport et mes bons plans de gros rat.",
  photo: "photos/profil.jpg",
  sports: ["🏃‍♀️ Course", "🔥 Hyrox", "🚲 Vélo"],
  palette: "bonbon", // autres choix : lavande, myrtille, pistache, abricot, rose, sunset, matcha, ocean, pop
};

/* ---------- Plans d'entraînement gratuits ---------- */
const PLANS_GRATUITS = [
  {
    nom: "Decathlon Coach", type: "Appli + site", sport: "Course / multi",
    desc: "100 % gratuit : des plans du 5 km au marathon, du débutant à l'expert et aussi VMA, reprise, tapis ou trail.",
    auteur: "Philippe Propage", auteurBio: "10 ans en équipe de France de trail, de 2009 à 2019.",
    lien: "https://www.decathloncoach.com/fr/home/coaching/programs/sport", avis: "Je ne l'ai pas testé moi-même, mais plusieurs amis me l'ont recommandé.",
  },
  {
    nom: "Time To", type: "Site", sport: "Course",
    desc: "Des plans par objectif de chrono, notamment pour le marathon (de 3h00 à 4h30) et un plan « finisher » de 16 semaines pour un premier marathon.",
    auteur: "Olivier Gaillard", auteurBio: "Entraîneur diplômé de la FFA et coureur à 1h09 au semi et 2h32 au marathon.",
    lien: "https://www.timeto.com/fr/je-me-prepare", avis: "Je n'ai pas suivi un plan en entier, mais j'y ai pioché des séances de fractionné.",
  },
  {
    nom: "Les plans de ta montre", type: "Appli de ta montre", sport: "Course",
    desc: "🐭 Tu as une montre ? Regarde d'abord les plans de sa marque : ils sont gratuits et s'envoient direct sur ton poignet.",
    // montres : une ligne par marque (nom, texte, lien)
    montres: [
      { nom: "Garmin Coach", texte: "Des plans du 5 km au semi qui s'ajustent à tes séances, dans Garmin Connect et sur ta montre.", url: "https://www.garmin.com/fr-FR/garmin-coach/" },
      { nom: "COROS", texte: "Des plans tout faits à charger dans l'appli COROS, qui envoie chaque séance sur ta montre.", url: "https://www.coros.com/" },
      { nom: "Polar", texte: "Le programme de course de Polar Flow construit un plan selon ton objectif et ta date de course.", url: "https://www.polar.com/fr/" },
    ],
    lien: "", avis: "",
  },
];

/* ---------- Les applis de plans d'entraînement ----------
   prix : ce qu'on affiche dans l'étiquette (ex. "Gratuit", "Payant"). avis : ton avis (facultatif). */
const APPLIS_PLANS = [
  { nom: "Kotcha", prix: "7-12 €/mois · 1er mois gratuit avec mon code partenaire BLANCHOU", texte: "Appli française de coaching, cofondée par Kilian Jornet et Eliud Kipchoge : un plan du 10 km au marathon et au trail, qui se réajuste si tu rates une séance.", url: "https://www.kotcha.com/fr", avis: "Super appli : le plan s'adapte bien à mon rythme. Et gros bonus pour le côté ludique, avec la carte où tu gagnes des points dès que tu cours dans de nouveaux endroits." },
  { nom: "Campus Coach", prix: "10-15 €/mois", texte: "Appli française : un plan personnalisé qui s'adapte à tes résultats, avec des séances guidées.", url: "https://www.campus.coach/", avis: "Très bonne appli aussi, avec un plan qui s'adapte à toi." },
];

/* ---------- Next step : prendre un coach ---------- */
const COACH_QUAND = [
  { emoji: "📉", titre: "Tu stagnes", texte: "Ça fait des mois que tes chronos ne bougent plus malgré les plans." },
  { emoji: "🎯", titre: "Tu vises un chrono précis", texte: "Un sub 4h au marathon, un sub 50 au 10 km : un coach calibre chaque séance pour y arriver." },
  { emoji: "🤕", titre: "Tu te blesses souvent", texte: "Un coach dose la charge et adapte le plan dès qu'une douleur apparaît." },
  { emoji: "😴", titre: "Tu manques de régularité", texte: "Avoir quelqu'un qui attend tes séances, ça motive à sortir même quand il pleut." },
];
const COACH_OPTIONS = [
  { emoji: "🏟️", titre: "Le club d'athlé", texte: "Le plus Master Ratz : une licence à l'année, des séances encadrées sur piste et des copains pour courir. Cherche un club près de chez toi sur le site de la Fédération.", url: "https://www.athle.fr/" },
  { emoji: "💻", titre: "Le coach en ligne", texte: "Un plan perso ajusté chaque semaine selon tes données de montre et tes retours. Pratique si tes horaires changent tout le temps." },
  { emoji: "🤝", titre: "Le coach en vrai", texte: "Des séances en face à face pour travailler ta technique et tes allures. Le plus cher, mais le plus précis." },
];

/* ---------- Réductions ----------
   Ajoute tes codes partenaires ici, sur le modèle :
   { marque: "Nom de la marque", code: "BLANCHE10", reduc: "-10 %", desc: "Sur toute la boutique", lien: "https://..." },
   Tant que la liste est vide, seules les astuces s'affichent. */
const CODES_PROMO = [
  { marque: "Kotcha", code: "BLANCHOU", reduc: "1 mois", desc: "Ton premier mois offert sur l'appli de coaching running", lien: "https://www.kotcha.com/fr" },
];

/* ---------- Transparence sur les partenariats ----------
   S'affiche sous tes codes promo. Si un jour tu ajoutes des liens affiliés (tu touches une commission sur l'achat),
   change la 2e phrase pour le dire. */
const TRANSPARENCE = "🤝 Transparence : ces codes viennent de partenariats. Je peux recevoir une contrepartie quand tu les utilises, sans que ça te coûte plus cher. Je ne partage que des marques que j'utilise vraiment. Les autres liens du site ne sont pas sponsorisés.";

const ASTUCES_REDUC = [
  { emoji: "🔍", titre: "Un comparateur de matos running", texte: "Compare les chaussures et les équipements de running, avec les promos du moment, avant d'acheter.", liens: [["The Running Collective", "https://app.therunningcollective.fr/"]] },
  { emoji: "🏢", titre: "Ton CE (ou CSE)", texte: "Regarde la plateforme de ton comité d'entreprise : réductions sur les marques de sport, billets, abonnements de salle et parfois même les dossards." },
  { emoji: "🎓", titre: "Si t'es étudiant·e", texte: "Inscris-toi sur Student Beans et UNiDAYS : beaucoup de marques de running y ont des codes étudiants.", liens: [["Student Beans", "https://www.studentbeans.com/fr"], ["UNiDAYS", "https://www.myunidays.com/FR/fr-FR"]] },
  { emoji: "🔎", titre: "Joko ou Coupert pour les codes promo", texte: "Des applis et extensions gratuites qui cherchent les codes promo pour toi au moment de payer et te reversent un peu de cashback.", liens: [["Joko", "https://www.joko.com/"], ["Coupert", "https://www.coupert.com/"]] },
  { emoji: "🎟️", titre: "Les cours d'essai", texte: "Presque toutes les salles offrent un premier cours gratuit ou à prix réduit." },
  { emoji: "💳", titre: "Les cartes de fidélité et les newsletters", texte: "Gratuites dans la plupart des enseignes sport : points, offres d'anniversaire, ventes privées. Et en t'inscrivant à la newsletter, tu as souvent une réduction sur ta première commande." },
  { emoji: "👟", titre: "Prendre l'ancien modèle", texte: "Quand une nouvelle version sort, la précédente baisse souvent de 30 à 40 %. Et elle est quasi identique." },
  { emoji: "♻️", titre: "La seconde main", texte: "Vinted et les rayons « seconde vie » des magasins de sport, parfaits pour le textile et le vélo." },
];

/* ---------- Le glossaire du running ----------
   mot : le terme · def : sa définition en une ou deux phrases. L'ordre alphabétique est automatique. */
const GLOSSAIRE = [
  { mot: "Allure", def: "Le temps que tu mets pour faire 1 km, en min/km (ex. 5'30 /km). C'est l'inverse de la vitesse en km/h." },
  { mot: "Amorti", def: "Ce que fait la semelle d'une chaussure pour absorber les chocs. Plus c'est amorti, plus c'est confortable sur longue distance." },
  { mot: "Cadence", def: "Le nombre de foulées par minute. Autour de 170 à 180 pour beaucoup de coureurs, mais pas besoin de la forcer." },
  { mot: "Côtes", def: "Des répétitions en montée courtes et intenses pour se muscler les jambes et travailler la puissance, avec moins d'impact qu'en plat." },
  { mot: "D+", def: "Le dénivelé positif : le total de mètres que tu grimpes pendant une course. Un 10 km avec 200 m de D+ est plus dur qu'un 10 km plat." },
  { mot: "DNF", def: "« Did Not Finish » : abandon sur une course. Ça arrive à tout le monde, ce n'est pas une honte." },
  { mot: "Dossard", def: "Le numéro que tu épingles sur ton maillot le jour de la course. Il se retire la veille ou le matin même, avec ta puce de chronométrage." },
  { mot: "Échauffement", def: "10 à 20 min de footing facile, parfois avec quelques accélérations, pour préparer le corps avant une séance dure ou une course." },
  { mot: "EF (endurance fondamentale)", def: "L'allure facile où tu peux encore parler : la base de l'entraînement, à environ 65-75 % de ta FC max." },
  { mot: "Éducatifs (ou gammes)", def: "Petits exercices techniques (talons-fesses, montées de genoux...) pour améliorer ta foulée et ta coordination." },
  { mot: "Fartlek", def: "« Jeu de vitesse » en suédois : tu alternes des moments rapides et lents au feeling, sans durée fixe. Parfait pour aimer le fractionné." },
  { mot: "FC max", def: "Ta fréquence cardiaque maximale, le plus haut nombre de battements par minute que ton cœur peut atteindre. Elle sert à définir des zones d'intensité." },
  { mot: "Footing", def: "Une sortie à allure facile, sans objectif de vitesse. Le « petit jogging » du quotidien." },
  { mot: "Fractionné", def: "Une séance qui alterne des efforts rapides et des récupérations, par exemple 8 × 400 m avec 1 min de récup. C'est ce qui fait progresser en vitesse." },
  { mot: "Gel", def: "Un petit sachet d'énergie à base de glucides, qu'on avale pendant une course ou une sortie longue pour ne pas manquer de carburant." },
  { mot: "Lignes droites", def: "Des accélérations de 15 à 20 secondes à allure rapide mais relâchée, souvent faites à la fin d'un footing pour dégourdir les jambes." },
  { mot: "Mur (le « mur du marathon »)", def: "Le moment, souvent vers le 30e km, où les réserves de glucides sont vides et où tu ralentis fort. On l'évite en partant prudemment et en s'alimentant." },
  { mot: "Négatif split", def: "Courir la deuxième moitié plus vite que la première. Une stratégie très efficace pour finir fort." },
  { mot: "Pace", def: "Le mot anglais pour « allure », très utilisé sur les montres et les applis." },
  { mot: "PB / PR / RP", def: "Ton record personnel (Personal Best, Personal Record). « J'ai fait un PR au semi », c'est avoir battu son meilleur chrono." },
  { mot: "Pronation / supination", def: "La façon dont ton pied roule à l'impact. Pronateur : le pied s'écrase vers l'intérieur. Supinateur : il reste vers l'extérieur. Ça aide à choisir ses chaussures." },
  { mot: "Ravito", def: "Le ravitaillement sur une course : eau, fruits, sucre... Souvent tous les 5 km sur un semi ou un marathon." },
  { mot: "Récup (ou récupération)", def: "Le temps de pause entre deux efforts d'un fractionné, ou les jours de repos pour laisser le corps se reconstruire." },
  { mot: "Relance", def: "Une accélération après un moment plus lent, par exemple pour repartir après un ravito ou dans une côte." },
  { mot: "Run / walk", def: "Alterner course et marche (ex. 1 min de course, 1 min de marche). Très utile pour débuter ou pour tenir sur longue distance." },
  { mot: "Sas de départ", def: "La zone de départ regroupée par objectif de chrono. Mieux vaut se placer dans le sas de son vrai niveau." },
  { mot: "Seuil", def: "L'allure « confortablement dure » qu'on pourrait tenir environ 1 heure. On l'entraîne avec des blocs de 8 à 20 min." },
  { mot: "Sortie longue", def: "La plus longue course de la semaine, à allure facile. Elle construit l'endurance et prépare au semi et au marathon." },
  { mot: "Taper (ou affûtage)", def: "La baisse du volume d'entraînement dans les 1 à 2 semaines avant la course, pour arriver bien reposée." },
  { mot: "Tempo", def: "Une allure soutenue mais maîtrisée, proche du seuil, qu'on tient sur 20 à 40 min." },
  { mot: "VMA", def: "La Vitesse Maximale Aérobie : la vitesse la plus rapide que tu peux tenir environ 4 à 7 minutes. Elle sert de base pour calculer tes allures." },
  { mot: "VO2max", def: "La quantité maximale d'oxygène que ton corps peut utiliser en un effort, un indicateur de ta capacité aérobie. Elle correspond à ta VMA." },
  { mot: "Zones", def: "Les niveaux d'intensité (de 1 très facile à 5 très dur), basés sur ta FC max ou ta VMA, pour savoir à quelle allure courir chaque séance." },
];

/* ---------- Encadré « pourquoi des gels ? » (onglet Gels du comparateur) ---------- */
const GELS_INFO = {
  titre: "⚡ Pourquoi un gel pendant la course ?",
  pourquoi: "Ton corps stocke des glucides dans les muscles et le foie (le glycogène), de quoi tenir environ 1 h 30 à 2 h à allure soutenue. Ensuite, sans apport, tu ralentis fortement : c'est le « mur ». Un gel, c'est juste du sucre concentré, facile à avaler en courant.",
  besoin: [
    "Tu cours plus de 1 h 15 à 1 h 30 à allure soutenue",
    "Tu prépares un semi, un marathon, un trail ou une longue sortie",
    "Tu pars avec un petit-déjeuner léger, ou tu enchaînes plusieurs séances",
  ],
  pasBesoin: [
    "Tes sorties durent moins d'1 h : tes réserves suffisent",
    "Tu fais un footing facile et court",
    "Tu préfères une alternative (compote, dattes, pâtes de fruits) : le corps ne fait pas la différence",
  ],
  science: [
    "Les repères habituels : 30 à 60 g de glucides par heure et jusqu'à 90 g par heure dans les efforts très longs, avec un mélange glucose + fructose et un estomac entraîné.",
    "Un gel n'a rien de magique : du sucre en compote ou en bonbon marche aussi. Ce que tu paies, c'est surtout le côté pratique, la texture et le dosage.",
    "Avec un gel classique, bois quelques gorgées d'eau pour mieux le digérer. Et teste toujours tes gels à l'entraînement : l'estomac s'habitue, rien de nouveau le jour J !",
  ],
  note: "Ce sont des repères généraux, pas un avis médical ou diététique personnalisé.",
};

/* ---------- Encadré « pourquoi des électrolytes ? » (onglet Électrolytes du comparateur) ---------- */
const ELECTROLYTES_INFO = {
  titre: "💧 Pourquoi des électrolytes ?",
  pourquoi: "Quand tu transpires, tu perds de l'eau mais aussi des sels minéraux, surtout du sodium (en moyenne 400 à 1 100 mg par litre de sueur, avec de très grandes différences d'une personne à l'autre). Le sodium aide ton corps à garder l'eau que tu bois et à rester bien hydratée.",
  besoin: [
    "Tu cours plus de 2 h, surtout un marathon, un trail ou un ultra",
    "Il fait chaud et humide et tu transpires beaucoup",
    "Tu transpires « salé » : traces blanches sur tes vêtements, yeux qui piquent, goût de sel sur la peau",
    "Tu enchaînes plusieurs séances dans la journée ou sur des jours rapprochés",
  ],
  pasBesoin: [
    "Tes sorties durent moins d'1 h : de l'eau suffit",
    "Il fait frais et tu n'es pas en grosse transpiration",
    "Ton repas d'avant ou d'après contient déjà du sel : l'alimentation moyenne en apporte largement",
  ],
  science: [
    "Le vrai danger n'est pas de manquer de sel, mais de trop boire d'eau pure pendant très longtemps (hyponatrémie). Les recommandations actuelles : boire quand tu as soif, sans te forcer.",
    "Les crampes viennent surtout de la fatigue musculaire, pas d'un manque de magnésium ou de potassium : les preuves scientifiques sont faibles, ne compte pas dessus pour les éviter.",
    "Dans les efforts très longs ou à la chaleur, un repère souvent cité est 300 à 600 mg de sodium par heure. En dessous de 2 h, c'est rarement utile.",
  ],
  note: "Ce sont des repères généraux, pas un avis médical. En cas de maladie du cœur, de problèmes de tension ou de régime sans sel, demande l'avis de ton médecin.",
};

/* ---------- Mes cours préférés à Paris ---------- */
const COURS_PARIS = [
  {
    salle: "Chez Simone", type: "Hyrox, Pilates & Yoga ", quartier: "", prix: "", note: 0,
    cours: [{ nom: "Hyrox", note: 5, avis: "Parfait pour travailler son cardio autrement et ajouter un peu de renfo full body" },
            { nom: "Adrenaline", note: 5, avis: "Intense et complet, avec des profs trop cools." }
           ],
    coachs: ["Pierre", "Vincent"],
    monAvis: "Des cours intenses comme on aime ! Les profs te corrigent, accueillent super bien les nouveaux et sont hyper sympas.",
    lien: "https://chezsimone.fr/",
  },
  {
    salle: "Episod", type: "Cycling, Bootcamp & Reformer", quartier: "", prix: "", note: 0,
    cours: [
      { nom: "Cycling", note: 5, avis: "Super complément pour la course" },
      { nom: "Athletic Hyrox / Training", note: 5, avis: "Super complet, parfait pour préparer un Hyrox." },
      { nom: "Bootcamp", note: 3, avis: "Trop court à mon goût" },
    ],
    coachs: [],
    monAvis: "Super salle ! Le cycling est top pour compléter la course.",
    lien: "https://www.episod.com/",
  },
];

/* ---------- Bons plans pour payer moins cher ses cours ---------- */
const COURS_BONS_PLANS = [
  { emoji: "🎟️", titre: "ClassPass : essaie-le gratuitement", texte: "2 semaines ou 1 mois d'essai gratuit, pour tester plein de salles et de cours différents avant de te décider.", liens: [["ClassPass", "https://classpass.com/fr"]] },
  { emoji: "🏢", titre: "Wellpass avec le taf", texte: "C'est beaucoup moins cher que les abonnements pris directement avec les salles. Si ton entreprise ne le propose pas, demande à des potes de te parrainer !", liens: [["Wellpass", "https://wellpass.fr/"]] },
];

/* ---------- Encadré « rotation de chaussures » (onglet Chaussures de Mes favoris) ---------- */
const ROTATION_INFO = {
  titre: "🔄 La rotation de chaussures : t'en as vraiment besoin ?",
  pourquoi: "Faire une rotation, c'est alterner entre 2 paires ou plus au lieu de courir toujours avec la même. Ce n'est pas obligatoire pour bien courir : si tu cours 2 ou 3 fois par semaine, une bonne paire suffit largement. Ça devient intéressant quand tu cours plus souvent, ou quand tes séances sont très différentes les unes des autres.",
  besoin: [
    "Tu cours 4 fois par semaine ou plus : 2 paires qui alternent, c'est un bon début",
    "Tu fais des séances variées (fractionné, sorties longues, trail) : une paire adaptée à chaque usage",
    "Tu cours souvent deux jours de suite : la mousse a le temps de bien sécher entre deux sorties",
    "Tu prépares une course : ta paire du jour J s'use moins si tu la gardes pour les séances clés",
  ],
  pasBesoin: [
    "Tu cours 1 à 3 fois par semaine : une seule paire polyvalente, c'est parfait",
    "Tu débutes : garde tes sous, tu verras plus tard ce que tu aimes",
    "Tu veux juste « faire comme les autres » : 4 paires, ce n'est pas un passage obligé",
  ],
  science: [
    "Une étude norvégienne (Malisoux, 2015) a trouvé environ 39 % de risque de blessure en moins chez les coureurs qui alternaient plusieurs paires. C'est une seule étude et ceux qui alternent font souvent aussi d'autres sports : à prendre comme une piste, pas une preuve.",
    "L'idée : chaque paire sollicite ton corps un peu différemment, ça varie les contraintes sur tes muscles et tes tendons.",
    "« La mousse doit récupérer 48 h » est souvent exagéré : les mousses modernes reprennent vite leur forme. L'intérêt, c'est surtout de faire durer tes paires et de les laisser sécher.",
    "Bonus : 2 paires qui alternent durent à peu près deux fois plus longtemps. Ça coûte plus cher au départ, pas forcément sur l'année.",
  ],
  note: "Repères généraux : si une paire te fait mal ou te convient parfaitement, écoute ton corps avant les règles.",
};

/* ---------- Mon matos ----------
   budget : le symbole prix de l'article. "€" moins de 30 €, "€€" de 30 à 100 €, "€€€" plus de 100 €.
   budgetNote : le prix approximatif, affiché au survol (facultatif).
   groupe : l'onglet où l'article s'affiche ("Chaussures", "Vêtements" ou "Accessoires"). Un nouveau nom crée un nouvel onglet. */
const MATOS = [
  { cat: "Chaussures", groupe: "Chaussures", nom: "ASICS Superblast 3", usage: "Sorties longues", pourquoi: "Super confortable et elle dure très longtemps. Mon petit coup de cœur : la languette à l'arrière du talon. Seul bémol : le prix.", prix: "", budget: "€€€", budgetNote: "Plus de 100 €", photo: "photos/asicssuperblast3.webp", lien: "https://www.asics.com/fr/fr-fr/superblast--3/p/1013A177-750.html" },
  { cat: "Chaussures", groupe: "Chaussures", nom: "Saucony Endorphin Azura", usage: "Fractionné et seuil", pourquoi: "Mon gros coup de cœur : légère, dynamique et hyper confortable.", prix: "", budget: "€€€", budgetNote: "Environ 160 €", photo: "photos/sauconyazura.jpeg", lien: "https://www.saucony.com/FR/fr_FR/endorphin-azura/60808W.html" },
  { cat: "Chaussures", groupe: "Chaussures", nom: "adidas Adizero Adios Pro 4", usage: "Les jours de course", pourquoi: "Juste incroyable : je me sens tellement bien dedans.", prix: "", budget: "€€€", budgetNote: "Environ 250 € (souvent moins cher en promo)", photo: "photos/adidasadiospro4.jpg", lien: "" },
  { cat: "Mon short préféré", groupe: "Vêtements", nom: "On Performance Tights Shorts", usage: "", pourquoi: "Il ne bouge pas d'un millimètre, il a une poche pour le téléphone et des poches à l'arrière que j'adore. Je le prends en taille M.", prix: "", budget: "€€", budgetNote: "Environ 70 €", photo: "photos/onshorts.avif", lien: "https://www.on.com/fr-fr/products/performance-tights-short-w-1wf3021/womens/black-apparel-1WF30210553" },
  { cat: "Ma brassière préférée", groupe: "Vêtements", nom: "Brassière Hoka Race Day", usage: "", pourquoi: "Elle slay et elle a des poches pour glisser tes gels.", prix: "", budget: "€€", budgetNote: "Entre 30 et 100 €", photo: "photos/hokabrassiere.jpg", lien: "https://www.hoka.com/fr/fr/women-tops/brassi%C3%A8re-race%C2%A0day/1166630.html" },
  { cat: "Mes lunettes préférées", groupe: "Accessoires", nom: "Blazt Vision™ lunettes de vitesse", usage: "", pourquoi: "Légères et bien moins chères que la plupart des lunettes de sport du marché.", prix: "", budget: "€€", budgetNote: "59,99 €", photo: "photos/blaztvision.jpg", lien: "https://www.blazt.fr/products/vision%E2%84%A2-lunettes-de-vitesse?variant=54651426832725" },
  { cat: "Mes lunettes préférées", groupe: "Accessoires", nom: "Oakley EVZero™ Blades", usage: "", pourquoi: "Le prix fait mal, mais je les ai eues en méga promo au Black Friday 🐭", prix: "", budget: "€€€", budgetNote: "Environ 197 €", photo: "photos/oakleyevzeroblades.png", lien: "https://www.oakley.com/fr-fr/product/W0OO9454?variant=888392454805" },
  { cat: "Mes écouteurs préférés", groupe: "Accessoires", nom: "Shokz OpenDots 2", usage: "", pourquoi: "Trop beaux en accessoire, avec un son dingue. Parfaits en ville : tu continues d'entendre ce qui se passe autour de toi.", prix: "", budget: "€€€", budgetNote: "Environ 159 €", photo: "photos/shokzopendots2.png", lien: "https://fr.shokz.com/products/opendots-2" },
  { cat: "Mes écouteurs préférés", groupe: "Accessoires", nom: "Naenka Runner Pro 2", usage: "", pourquoi: "Ils vont dans l'eau et ne sont pas très chers par rapport aux Shokz.", prix: "", budget: "€€", budgetNote: "Environ 70 €", photo: "photos/naenkarunnerpro2.jpg", lien: "https://naenka.com/fr/products/runner-pro2-running-headphones" },
];

/* ---------- Ma nutrition préférée ----------
   pourquoi, photo et lien sont facultatifs (photo : "photos/xxx.jpg"). */
const NUTRITION_FAV = [
  { type: "Électrolytes", emoji: "💧", marque: "60 pourcent", nom: "Électrolytes citron", pourquoi: "Efficaces, avec une vraie bonne dose d'électrolytes. Et c'est une marque française qui sort du lot.", budget: "€", budgetNote: "Environ 1,43 € le stick", photo: "photos/60pourcent.jpg", lien: "https://60pourcent.com/products/electrolytes-hydratation" },
  { type: "Gel", emoji: "⚡", marque: "TA Energy", nom: "Gel Salted Raspberry", pourquoi: "J'adore son goût : framboise avec une pointe de sel.", budget: "€€", budgetNote: "Environ 2,50 € le gel", photo: "photos/geltasaltedrasberry.avif", lien: "https://www.ta-energy.com/products/energie-gels-salted-raspberry" },
  { type: "Gommes", emoji: "🍬", marque: "TA Energy", nom: "Gommes Citron Margarita", pourquoi: "Mon péché mignon : il m'arrive d'en manger en pleine journée, juste parce que j'ai un petit creux 🙈", budget: "€€", budgetNote: "Environ 2,50 € le paquet", photo: "photos/tagommes.jpg", lien: "https://www.ta-energy.com/products/energie-gommes-margarita-citron-vert" },
];

/* ---------- Compètes & chronos ----------
   Elles alimentent le graphique de progression (allure au km).
   iso : AAAA-MM-JJ · km : distance en km (laisse vide pour le triathlon, qui s'affiche à part)
   chrono : "39'38\"" ou "1h29'49\"" · souvenir : facultatif. */
const COMPETES = [
  { iso: "2026-11-29", date: "29 nov. 2026", nom: "10 km", km: 10, sport: "Course", chrono: "39'38\"", souvenir: "Record sur 10 km !" },
  { iso: "2026-10-18", date: "18 oct. 2026", nom: "Semi de Vincennes", km: 21.0975, sport: "Course", chrono: "1h29'49\"", souvenir: "Record sur semi !" },
  { iso: "2026-09-20", date: "20 sept. 2026", nom: "10 km Mémo Run", km: 10, sport: "Course", chrono: "40'55\"", souvenir: "Sensations atroces, j'ai subi toute la course. Heureusement que mes potes étaient là pour m'encourager !" },
  { iso: "2026-07-05", date: "5 juillet 2026", nom: "10 km France des Îles", km: 10, sport: "Course", chrono: "41'28\"", souvenir: "Super 10 km : malgré la chaleur, j'étais plutôt en forme." },
  { iso: "2026-02-08", date: "8 février 2026", nom: "10 km de Vincennes", km: 10, sport: "Course", chrono: "44'38\"", souvenir: "Mon premier 10 km depuis des années, avec beaucoup d'appréhension. Une crampe au dernier kilomètre, mais une plutôt bonne course quand même : très fière de moi !" },
  { iso: "2025-06-22", date: "22 juin 2025", nom: "Triathlon M", km: 0, sport: "Triathlon", chrono: "3h00'03\"", souvenir: "À Deauville : super ambiance, l'endroit parfait pour un premier triathlon. Par contre, j'ai détesté la nage, c'était affreux 😅" },
];

// Du plus ancien au plus récent : ils s'affichent sur une ligne du temps.
const RECORDS = [
  // mois : "janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov." ou "déc."
  { dist: "Triathlon M", temps: "3h00'03\"", mois: "juin", annee: "2025" },
  { dist: "Semi", temps: "1h29'49\"", mois: "oct.", annee: "2026" },
  { dist: "10 km", temps: "39'38\"", mois: "nov.", annee: "2026" },
];

/* ---------- Mes prochains objectifs ----------
   date : AAAA-MM-JJ (sert au compte à rebours). Laisse "" si tu ne la connais pas encore.
   debutPrepa : AAAA-MM-JJ, la barre de prépa avance toute seule jusqu'au jour J.
   objectif : le chrono visé (facultatif). avec : club ou partenaire (facultatif).
   aConfirmer : true si ta participation n'est pas encore sûre. */
const OBJECTIFS = [
  { nom: "Hyrox Double Women", date: "2026-12-13", sport: "Hyrox", avec: "", objectif: "" },
  { nom: "10 km de Montmartre", date: "2027-01-24", sport: "Course", avec: "Kotcha", objectif: "", debutPrepa: "2026-12-07" },
  { nom: "10 km du Bois de Vincennes", date: "2027-01-31", sport: "Course", avec: "", objectif: "39'20\"", debutPrepa: "2026-12-07" },
  { nom: "Semi de la RATP", date: "2027-03-14", sport: "Course", avec: "", objectif: "1h28", debutPrepa: "2026-12-07" },
  { nom: "Marathon de Paris", date: "2027-04-04", sport: "Course", avec: "", objectif: "3h15-3h20", debutPrepa: "2026-12-07", aConfirmer: true },
];

/* ---------- Allures selon la VMA ----------
   min / max : pourcentage de la VMA. Tu peux ajuster les fourchettes. */
const ALLURES_VMA = [
  { nom: "VMA", emoji: "🚀", min: 100, max: 100, couleur: "coral", usage: "Fractionné court : 30/30, 200 m, 400 m" },
  { nom: "5 km", emoji: "🔥", min: 92, max: 95, couleur: "orange", usage: "Fractionné long : 800 m, 1 000 m" },
  { nom: "10 km", emoji: "⚡", min: 88, max: 92, couleur: "yellow", usage: "1 000 à 2 000 m, allure course 10 km" },
  { nom: "SV2 · seuil", emoji: "🎯", min: 85, max: 90, couleur: "pink", usage: "Blocs de 5 à 15 min « difficile mais tenable »" },
  { nom: "Semi", emoji: "🏅", min: 83, max: 88, couleur: "lilac", usage: "Blocs de 15 à 30 min, allure course semi" },
  { nom: "Marathon", emoji: "🏃‍♀️", min: 75, max: 80, couleur: "sky", usage: "Blocs longs dans les sorties longues" },
  { nom: "SV1 · endurance", emoji: "🌿", min: 65, max: 75, couleur: "mint", usage: "Footings et sorties longues, tu peux parler" },
];

/* ---------- Les grands principes de l'entraînement ----------
   Les règles de base, valables du 5 km au marathon.
   PRINCIPES : les cartes. ZONES : les 3 intensités (pct = % de VMA, juste pour info). */
const PRINCIPES = [
  { emoji: "📈", titre: "La surcompensation", texte: "L'entraînement fatigue et c'est pendant le repos que ton corps se reconstruit un peu plus fort qu'avant. Sans récup, pas de progrès : juste de la fatigue." },
  { emoji: "🐢", titre: "La progressivité", texte: "On augmente petit à petit : le volume d'abord, l'intensité ensuite, jamais les deux en même temps. Le repère : pas plus de 10 % de kilomètres en plus par semaine.", lien: ["progression", "Voir le calculateur de la règle des 10 %"] },
  { emoji: "⚖️", titre: "Le 80/20", texte: "Environ 80 % de ton temps de course en endurance facile, 20 % en séances dures. Les coureurs élites font comme ça. Le piège classique : courir tout le temps « moyen »." },
  { emoji: "🔁", titre: "La régularité", texte: "3 sorties par semaine toute l'année valent mieux que 6 pendant un mois puis plus rien. Ce qui paie, ce sont les mois et les années d'entraînement." },
  { emoji: "🛌", titre: "La semaine allégée", texte: "Toutes les 3 ou 4 semaines, on baisse le volume de 20 à 30 %. C'est là que ton corps encaisse le travail des semaines d'avant." },
  { emoji: "📉", titre: "La réversibilité", texte: "Ce qui ne s'entretient pas se perd : après 2 à 3 semaines d'arrêt, la forme commence à baisser. Mais pas de panique, elle revient plus vite la deuxième fois." },
];
const ZONES = [
  { emoji: "🌿", nom: "Facile", couleur: "mint", pct: "65-75 % VMA", parole: "Tu peux parler en phrases complètes", usage: "Footings, sorties longues, récup. 80 % de ton entraînement." },
  { emoji: "🎯", nom: "Soutenu", couleur: "yellow", pct: "80-90 % VMA", parole: "Tu peux dire quelques mots", usage: "Seuil, tempo, allures semi et 10 km." },
  { emoji: "🚀", nom: "Dur", couleur: "coral", pct: "90-100 % VMA", parole: "Impossible de parler", usage: "Fractionné, VMA, côtes. Court et intense." },
];

/* ---------- Les échauffements ---------- */
const ECHAUFFEMENT_ETAPES = [
  { titre: "Footing très facile", duree: "10 à 20 min", texte: "Plus lent que ton endurance habituelle. Le cœur monte doucement, les muscles se réchauffent." },
  { titre: "Mobilité dynamique", duree: "3 à 5 min", texte: "Balancés de jambes avant-arrière et sur le côté, cercles de hanches, fentes marchées. On bouge, on ne s'étire pas en statique." },
  { titre: "Les gammes", duree: "5 min", texte: "2 fois chaque exercice sur 20 à 30 m, retour en marchant. Voir le détail juste en dessous 👇" },
  { titre: "Les lignes droites", duree: "3 à 5 min", texte: "3 ou 4 accélérations de 80 m en allant progressivement jusqu'à ton allure de séance. Retour en marchant." },
];
const GAMMES = [
  { emoji: "🦵", titre: "Montées de genoux", texte: "Genoux à hauteur de hanches, petits pas rapides, sur l'avant du pied. Les bras suivent." },
  { emoji: "🍑", titre: "Talons-fesses", texte: "Les talons viennent taper les fesses, genoux vers le sol, rythme rapide." },
  { emoji: "↔️", titre: "Pas chassés", texte: "De côté, un aller sur chaque profil. Ça réveille les hanches et les fessiers." },
  { emoji: "✖️", titre: "Pas croisés", texte: "De côté, le pied arrière passe devant puis derrière. Le bassin tourne, les épaules restent face." },
  { emoji: "📏", titre: "Jambes tendues", texte: "Tu avances jambes quasi tendues en griffant le sol sous toi. Travaille l'appui et l'arrière des cuisses." },
  { emoji: "🐾", titre: "Le skipping", texte: "Petites montées de genoux très rapides, presque sur place. Pied actif, contact au sol le plus court possible." },
];
const ECHAUFFEMENT_SITUATIONS = [
  { emoji: "🌿", titre: "Avant un footing", texte: "Pas besoin d'échauffement : pars juste plus lentement les 5 à 10 premières minutes." },
  { emoji: "💥", titre: "Avant un fractionné", texte: "L'échauffement complet : footing, mobilité, gammes et lignes droites. Plus la séance est rapide, plus il doit être soigné." },
  { emoji: "⚡", titre: "Avant un 5 ou 10 km", texte: "L'échauffement complet, terminé 10 min avant le départ. Plus la course est courte, plus il compte : tu pars vite dès le premier mètre." },
  { emoji: "🏅", titre: "Avant un semi", texte: "10 min de footing, quelques gammes et 2 lignes droites suffisent. Tu peux utiliser le 1er km comme fin d'échauffement." },
  { emoji: "🏃‍♀️", titre: "Avant un marathon", texte: "5 min de trottinement et un peu de mobilité, c'est tout. On garde son énergie : les premiers kilomètres serviront d'échauffement." },
  { emoji: "🧊", titre: "Et après ?", texte: "10 min de footing très facile ou de marche pour faire redescendre le cardio. Les étirements, si tu aimes ça, plutôt plus tard dans la journée et tout en douceur." },
];

/* ---------- La technique de course ---------- */
const TECHNIQUE = [
  { emoji: "🧍‍♀️", titre: "La posture", texte: "Grande, comme si un fil te tirait le haut de la tête. Légère inclinaison vers l'avant depuis les chevilles, pas en cassant la taille. Bassin sous toi, pas en arrière." },
  { emoji: "👣", titre: "La pose du pied", texte: "Le plus important : poser le pied sous toi, pas loin devant. Talon, médio-pied ou avant-pied : les études ne montrent pas de « meilleure » attaque, ne change pas la tienne sans raison." },
  { emoji: "🥁", titre: "La cadence", texte: "Le nombre de pas par minute (ta montre te la donne). Pas de chiffre magique, mais si tu fais de grandes enjambées, l'augmenter de 5 à 10 % réduit les chocs sur les genoux." },
  { emoji: "💪", titre: "Les bras", texte: "Coudes à environ 90°, les bras vont d'avant en arrière, pas en travers du corps. Mains relâchées, comme si tu tenais une chips sans la casser." },
  { emoji: "😌", titre: "Le relâchement", texte: "Épaules basses, mâchoire et visage détendus. Toute tension inutile, c'est de l'énergie perdue. Quand ça devient dur, pense « relâche les épaules »." },
  { emoji: "👀", titre: "Le regard", texte: "Loin devant, à 10-20 m, pas sur tes pieds ni sur ta montre. La tête reste dans l'axe du dos." },
];

/* ---------- Cardio & sensations ----------
   ZONES_CARDIO : les 5 zones de fréquence cardiaque, calculées avec la méthode de Karvonen.
   min / max : pourcentage de la FC de réserve (FC max − FC repos). Tu peux ajuster les fourchettes.
   rpe : l'effort ressenti sur 10. vma : l'équivalent en % de VMA, juste pour info. */
const ZONES_CARDIO = [
  { nom: "Z1 · Récup", emoji: "😴", min: 50, max: 60, couleur: "sky", rpe: "2-3/10", vma: "< 65 % VMA", usage: "Footing de récup, retour au calme, échauffement. Ça paraît presque trop lent : c'est normal." },
  { nom: "Z2 · Endurance", emoji: "🌿", min: 60, max: 70, couleur: "mint", rpe: "3-4/10", vma: "65-75 % VMA", usage: "Le cœur de ton entraînement : footings et sorties longues. Tu peux parler en phrases complètes." },
  { nom: "Z3 · Tempo", emoji: "🏃‍♀️", min: 70, max: 80, couleur: "yellow", rpe: "5-6/10", vma: "75-85 % VMA", usage: "Allure marathon, blocs longs. La zone « ni facile ni dure » où l'on traîne trop souvent sans le vouloir." },
  { nom: "Z4 · Seuil", emoji: "🎯", min: 80, max: 90, couleur: "orange", rpe: "7-8/10", vma: "85-92 % VMA", usage: "Seuil, allures semi et 10 km. Tu peux dire quelques mots, pas plus." },
  { nom: "Z5 · VMA", emoji: "🚀", min: 90, max: 100, couleur: "coral", rpe: "9-10/10", vma: "92-100 % VMA", usage: "Fractionné court, côtes, fin de 5 km. Impossible de parler. Le cardio met du temps à monter : en 30/30, il n'atteint jamais vraiment cette zone." },
];

/* ---------- Ce que te dit ta montre ----------
   fiable : 3 = tu peux t'y fier, 2 = à regarder en tendance, 1 = juste indicatif. */
const MONTRE = [
  { emoji: "🛰️", titre: "Le GPS et l'allure", fiable: 2, texte: "Plutôt juste en terrain dégagé. Entre les immeubles parisiens, sous les arbres ou sur une piste, il peut se tromper de 5 à 10 %. L'allure instantanée saute dans tous les sens : regarde plutôt l'allure moyenne du tour." },
  { emoji: "❤️", titre: "Le cardio au poignet", fiable: 2, texte: "Correct en footing régulier. Il se trompe plus en fractionné, quand il fait froid ou si le bracelet est lâche. Si tu t'entraînes vraiment au cardio, une ceinture pectorale est bien plus précise." },
  { emoji: "🛏️", titre: "La FC au repos", fiable: 3, texte: "Un des meilleurs indicateurs de forme. Si elle est 5 à 7 battements plus haute que d'habitude plusieurs jours de suite, c'est souvent de la fatigue ou un virus qui arrive.", lien: ["recup", "Voir les signes de fatigue"] },
  { emoji: "📊", titre: "La VFC (variabilité cardiaque)", fiable: 3, texte: "Mesurée la nuit, elle reflète ta récup. Ne regarde pas le chiffre du jour mais la tendance sur 7 jours par rapport à ta normale. Et ne la compare jamais à celle des autres : elle est très personnelle." },
  { emoji: "🫁", titre: "La VO2max estimée", fiable: 2, texte: "Une estimation à partir de ton allure et de ton cardio, pas une vraie mesure. Utile pour suivre ta progression, pas pour te comparer. Elle chute souvent quand il fait chaud, en trail ou quand tu es fatiguée, sans que tu aies perdu ta forme." },
  { emoji: "🔮", titre: "Les prédictions de course", fiable: 1, texte: "Souvent optimistes sur semi et marathon : la montre ne sait pas si tu as l'endurance pour tenir la distance. Un vrai chrono récent reste la meilleure base.", lien: ["predict", "Essayer le prédicteur"] },
  { emoji: "⚖️", titre: "La charge d'entraînement", fiable: 2, texte: "Utile pour voir si tu montes trop vite d'une semaine à l'autre, comme la règle des 10 %. Mais les seuils « optimal » ou « trop élevé » sont des repères approximatifs, pas une règle scientifique.", lien: ["progression", "Voir la règle des 10 %"] },
  { emoji: "🚦", titre: "Le statut « improductif » ou « surmenage »", fiable: 1, texte: "L'algorithme se trompe souvent : chaleur, nouvelle montre, séances sur tapis ou en côte… Si tu te sens bien et que tu progresses, ignore-le sans culpabiliser." },
  { emoji: "⏱️", titre: "Le temps de récup conseillé", fiable: 1, texte: "Purement indicatif. « 72 h de récup » ne veut pas dire 3 jours sans courir : un footing très facile reste possible, c'est même souvent bénéfique." },
  { emoji: "🔋", titre: "Le score de forme du matin", fiable: 2, texte: "Body Battery, Readiness… Un mélange de ton sommeil et de ta VFC. Un bon rappel pour lever le pied, mais tes sensations ont le dernier mot." },
  { emoji: "😴", titre: "Le sommeil", fiable: 2, texte: "La durée est assez fiable. Les phases (profond, paradoxal, léger) le sont beaucoup moins : ne stresse pas pour un « mauvais » score de sommeil profond." },
  { emoji: "🔥", titre: "Les calories", fiable: 1, texte: "Les montres se trompent souvent de 20 à 40 %. Ne mange jamais « selon ta montre » : écoute ta faim, surtout en grosse période d'entraînement." },
];

/* ---------- Le mental & la stratégie de course ----------
   MENTAL_TIERS : la course découpée en 3 parties. MENTAL_DISTANCES : la stratégie d'allure selon la distance.
   MENTAL_OUTILS : les techniques mentales. MENTAL_DUR : quand ça devient dur. */
const MENTAL_TIERS = [
  { titre: "Le 1er tiers : la tête", duree: "Retenir", texte: "L'adrénaline te fait croire que c'est facile. Retiens-toi ! Chaque seconde gagnée en partant trop vite se paie au centuple à la fin. Ton seul travail : être pile à ton allure, voire un poil en dessous." },
  { titre: "Le 2e tiers : les jambes", duree: "Tenir", texte: "Tu trouves ton rythme. Reste concentrée sur ta foulée, ton relâchement et tes ravitos. C'est souvent ici que ça commence à piquer : c'est normal et prévu." },
  { titre: "Le dernier tiers : le cœur", duree: "Aller chercher", texte: "C'est là que la course se joue. Si tu as été sage avant, tu as de quoi accélérer. Découpe, va chercher la personne devant toi, puis la suivante." },
];
const MENTAL_DISTANCES = [
  { emoji: "🔥", nom: "5 km", couleur: "coral", plan: "Départ contrôlé", texte: "Le 1er km 2 à 3 secondes plus lent que ton objectif (tout le monde part trop vite). Le 3e et le 4e km sont les plus durs : accroche-toi. Le dernier km, tu vides tout." },
  { emoji: "⚡", nom: "10 km", couleur: "yellow", plan: "Régulière puis on accélère", texte: "Ton allure objectif dès le 1er km, sans essayer de gagner du temps. Du 6e au 8e km, le moment dur : concentre-toi sur ta foulée. À partir du 8e, si ça va, tu accélères." },
  { emoji: "🏅", nom: "Semi", couleur: "lilac", plan: "Prudente au début", texte: "Les 5 premiers km environ 5 secondes plus lent que ton allure. Du 5e au 15e, tu es pile à ton allure. Les 6 derniers km, tu accélères si tu en as encore sous le pied." },
  { emoji: "🏃‍♀️", nom: "Marathon", couleur: "mint", plan: "La course commence au 30e", texte: "Jusqu'au 30e km, tu dois avoir l'impression que c'est trop facile. Vise un 2e semi aussi rapide (ou un peu plus) que le 1er. Mange tôt et régulièrement, avant d'avoir faim." },
];
const MENTAL_OUTILS = [
  { emoji: "🗣️", titre: "Le dialogue interne", tag: "💖 Mon astuce préférée", texte: "Parle-toi de façon encourageante, en te disant « tu » : « Allez, tu gères, tu l'as fait à l'entraînement. » Des études montrent que le dialogue positif aide à tenir plus longtemps un effort." },
  { emoji: "🍕", titre: "Découper la course", texte: "Ne pense jamais aux 15 km qui restent. Pense au prochain ravito, au prochain km, au prochain lampadaire. Un petit objectif à la fois." },
  { emoji: "😊", titre: "Sourire", texte: "Ça a l'air bête, mais une étude a montré que sourire en courant rend l'effort un peu plus facile à ressentir. Et ça relâche le visage et les épaules au passage." },
  { emoji: "🎯", titre: "Le focus", texte: "Quand tu cours vite, concentre-toi sur toi (posture, bras, respiration). Quand c'est long et facile, laisse ton esprit partir : paysage, public, musique." },
];
const MENTAL_DUR = [
  { emoji: "🔥", titre: "Ça brûle, c'est normal", texte: "Jambes lourdes, souffle court, envie d'arrêter : c'est l'effort, pas une blessure. Par contre, une douleur vive à un endroit précis qui te fait boiter, c'est stop." },
  { emoji: "🫁", titre: "Le point de côté", texte: "Ralentis, souffle fort par la bouche (expiration longue) et appuie avec tes doigts sur le point douloureux. Ça passe en général en 1 ou 2 minutes." },
  { emoji: "🚀", titre: "Je suis partie trop vite", texte: "Ce n'est pas fini ! Ralentis franchement pendant 1 km pour laisser redescendre, puis reprends ton allure. Mieux vaut perdre 20 secondes maintenant que 5 minutes à la fin." },
  { emoji: "🧱", titre: "Le mur du marathon", texte: "Vers le 30e km, tes réserves d'énergie se vident d'un coup. On l'évite en partant prudente et en mangeant dès le début. S'il arrive quand même : ralentis, prends un gel, marche au ravito et repars.", lien: ["nutrition", "Combien manger pendant la course ?"] },
  { emoji: "🌧️", titre: "Ce n'est pas mon jour", texte: "Chaleur, mauvaise nuit, jambes vides : ça arrive à tout le monde. Passe au plan B ou C sans culpabiliser. Une course gérée intelligemment, c'est aussi une réussite." },
];
/* ---------- La bibliothèque de séances ----------
   Les séances classiques du running, inspirées des grands entraîneurs
   (Véronique Billat pour le 30/30, Georges Gacon pour le 45/15, Jack Daniels pour le seuil et les allures).
   Les allures se calculent toutes seules avec la VMA du calculateur.
   type : sert pour les filtres. niveau : "Débutante", "Intermédiaire" ou "Confirmée".
   blocs : le corps de séance. pct = % de VMA (un nombre, ou [min, max]).
     m = distance d'une répétition en mètres (affiche le temps à viser)
     s = durée d'une répétition en secondes (affiche la distance à viser)
   Pour ajouter une séance, copie un bloc { ... } et change le texte. */
const SEANCES_ECHAUFFEMENT = "20 min de footing facile, quelques gammes (montées de genoux, talons-fesses, pas chassés), puis 3 ou 4 lignes droites de 80 m en accélérant.";
const SEANCES_RETOUR = "10 min de footing très facile pour faire redescendre le cardio.";
const SEANCES_REGLES = [
  { emoji: "⚖️", titre: "80 % facile, 20 % dur", texte: "La grande majorité de tes kilomètres se fait en endurance. Les séances dures, c'est 1 à 2 par semaine maximum." },
  { emoji: "🔥", titre: "Toujours s'échauffer", texte: "Avant une séance rapide : 20 min de footing + gammes + lignes droites. Ça évite les blessures et tu cours mieux." },
  { emoji: "🎯", titre: "Régulière, pas héroïque", texte: "La dernière répétition doit être aussi rapide que la première. Si tu craques avant la fin, tu es partie trop vite." },
  { emoji: "😴", titre: "Jamais deux jours durs d'affilée", texte: "Après une séance intense, footing facile ou repos le lendemain. C'est pendant la récup que tu progresses." },
];
/* Les conseils qui s'affichent quand on choisit le filtre « Côtes » */
const SEANCES_COTES_TECHNIQUE = [
  { emoji: "⬆️", titre: "En montée", texte: "Petits pas rapides, genoux qui montent, bras qui poussent vers l'arrière. Penche-toi un peu vers l'avant depuis les chevilles (pas depuis la taille), regard 10 m devant." },
  { emoji: "⬇️", titre: "En descente", texte: "Laisse-toi rouler avec des pas courts et rapides, pose le pied sous toi et pas loin devant (sinon tu freines et tu tapes dans les genoux). Bras un peu écartés pour l'équilibre." },
  { emoji: "📏", titre: "La bonne pente", texte: "Douce (4-6 %) pour les côtes longues, moyenne (5-8 %) pour les courtes, raide (8-10 %) pour les sprints. Un repère : si tu dois marcher tout de suite, c'est trop raide." },
  { emoji: "📍", titre: "Où en trouver à Paris ?", texte: "Montmartre, les Buttes-Chaumont, le parc de Belleville, les pentes du parc de Saint-Cloud ou de Meudon. Pas de côte ? Le tapis incliné à 6-8 % fait très bien l'affaire." },
  { emoji: "🗓️", titre: "Quand en faire ?", texte: "Une séance de côtes par semaine en début de prépa ou l'hiver : c'est du renfo déguisé, qui prépare le terrain pour le fractionné sur le plat." },
];
const SEANCES = [
  { emoji: "⏱️", nom: "Le 30/30", type: "VMA courte", niveau: "Débutante", duree: "≈ 50 min",
    objectif: "La séance idéale pour découvrir le fractionné et développer ta VMA, sans te mettre dans le rouge trop longtemps.",
    blocs: [{ texte: "2 séries de 8 à 10 × (30 s vite / 30 s trot)", s: 30, pct: 100 }],
    recup: "30 s en trottinant entre chaque répétition, 3 min de marche ou trot entre les 2 séries.",
    astuce: "Débute avec 2 × 6 répétitions et ajoute-en une par semaine. Sur une piste, repère la distance faite en 30 s et vise la même à chaque fois." },
  { emoji: "⚡", nom: "Le 45/15", type: "VMA courte", niveau: "Intermédiaire", duree: "≈ 50 min",
    objectif: "Plus exigeant que le 30/30 : la récup très courte garde le cardio tout en haut. Excellent pour la VO2max.",
    blocs: [{ texte: "2 séries de 8 × (45 s vite / 15 s trot)", s: 45, pct: 100 }],
    recup: "15 s en trottinant (ou même en marchant) entre chaque répétition, 3 à 4 min entre les séries.",
    astuce: "Si tu n'arrives plus à tenir l'allure au bout de 5 ou 6 répétitions, ralentis un peu : mieux vaut 97 % sur toute la séance que 100 % sur la moitié." },
  { emoji: "🏟️", nom: "10 × 400 m", type: "VMA courte", niveau: "Intermédiaire", duree: "≈ 55 min",
    objectif: "Le grand classique de la piste. Tu travailles ta VMA et ta capacité à courir vite en restant relâchée.",
    blocs: [{ texte: "10 × 400 m", m: 400, pct: 100 }],
    recup: "1 min 15 de trot (ou 200 m en trottinant) entre chaque 400 m.",
    astuce: "Un tour de piste = 400 m. Regarde ton temps à chaque tour : l'écart entre le plus rapide et le plus lent ne doit pas dépasser 3 secondes." },
  { emoji: "🔺", nom: "La pyramide", type: "VMA longue", niveau: "Intermédiaire", duree: "≈ 60 min",
    objectif: "On monte puis on redescend en distance : la séance passe vite et travaille VMA et résistance.",
    blocs: [
      { texte: "200 m", m: 200, pct: 100 }, { texte: "400 m", m: 400, pct: 97 },
      { texte: "600 m", m: 600, pct: 95 }, { texte: "800 m", m: 800, pct: 93 },
      { texte: "600 m", m: 600, pct: 95 }, { texte: "400 m", m: 400, pct: 97 }, { texte: "200 m", m: 200, pct: 100 },
    ],
    recup: "Autant de temps de trot que la répétition que tu viens de faire (ex. 800 m en 3 min 30 → 3 min 30 de trot).",
    astuce: "Le piège, c'est de partir trop vite sur le 200 m du début. Garde de la marge pour la redescente." },
  { emoji: "🔥", nom: "5 × 1 000 m", type: "VMA longue", niveau: "Confirmée", duree: "≈ 60 min",
    objectif: "Le fractionné long de référence pour le 5 et le 10 km : tu apprends à tenir une allure rapide plus longtemps.",
    blocs: [{ texte: "5 × 1 000 m", m: 1000, pct: [92, 95] }],
    recup: "2 min de trot entre chaque 1 000 m.",
    astuce: "Débute avec 4 répétitions. Quand tu les fais toutes dans la même seconde, passe à 5, puis à 6." },
  { emoji: "🎯", nom: "3 × 10 min au seuil", type: "Seuil", niveau: "Intermédiaire", duree: "≈ 65 min",
    objectif: "Le seuil, c'est l'allure « confortablement dure ». Le travailler repousse le moment où tu te mets dans le rouge. Indispensable du 10 km au marathon.",
    blocs: [{ texte: "3 × 10 min", s: 600, pct: [85, 88] }],
    recup: "2 min de trot entre chaque bloc.",
    astuce: "Tu dois pouvoir dire quelques mots, pas une phrase. Si tu es à fond à la fin, c'était trop vite." },
  { emoji: "🚂", nom: "Le tempo", type: "Seuil", niveau: "Intermédiaire", duree: "≈ 55 min",
    objectif: "Un bloc continu un peu plus lent que le seuil : tu apprends à tenir un effort soutenu et à gérer ta tête.",
    blocs: [{ texte: "20 à 30 min en continu", pct: [83, 86] }],
    recup: "Pas de récup : c'est un seul bloc.",
    astuce: "Choisis un parcours plat sans feux rouges. Commence par 20 min et ajoute 5 min toutes les deux semaines." },
  { emoji: "💥", nom: "Les sprints en côte", type: "Côtes", niveau: "Débutante", duree: "≈ 45 min",
    objectif: "Des efforts très courts à fond sur une pente raide : ça développe la force et la puissance de tes jambes et ça renforce tendons et mollets. Presque aucune fatigue le lendemain.",
    blocs: [{ texte: "6 à 10 sprints de 8 à 10 s en côte raide (8 à 10 %)", effort: "À fond, 10/10" }],
    recup: "Récup complète : tu redescends en marchant et tu repars au bout de 1 min 30 à 2 min. Le but, c'est d'être fraîche à chaque sprint.",
    astuce: "À placer à la fin d'un footing facile, une fois par semaine. Commence par 4 sprints et ajoute-en un par semaine." },
  { emoji: "⛰️", nom: "Les côtes courtes", type: "Côtes", niveau: "Débutante", duree: "≈ 50 min",
    objectif: "Du renfo en courant : la côte muscle tes mollets et tes fessiers et travaille la VMA sans trop taper sur les articulations.",
    blocs: [{ texte: "8 à 12 × 30 s de montée (pente de 5 à 8 %)", effort: "Fort, 8-9/10 (comme sur 5 km)" }],
    recup: "Tu redescends en trottinant tranquillement, c'est ta récup.",
    astuce: "On court à l'effort, pas au chrono : en côte, ton allure est forcément plus lente, c'est normal. Ce qui compte, c'est d'arriver en haut aussi vite à la dernière qu'à la première." },
  { emoji: "🏔️", nom: "Les côtes longues", type: "Côtes", niveau: "Intermédiaire", duree: "≈ 60 min",
    objectif: "Des montées plus longues sur une pente douce : tu travailles ta résistance et ta capacité à tenir un effort soutenu. Top en prépa semi, marathon ou trail.",
    blocs: [{ texte: "5 à 6 × 2 à 3 min de montée (pente de 4 à 6 %)", effort: "Soutenu, 7-8/10 (comme au seuil)" }],
    recup: "Tu redescends en trottinant, puis 30 s à 1 min de marche en bas si besoin.",
    astuce: "Garde la même foulée du bas jusqu'en haut. Si tu dois marcher sur la fin, la pente est trop raide ou tu es partie trop vite." },
  { emoji: "🔁", nom: "Le circuit vallonné", type: "Côtes", niveau: "Confirmée", duree: "≈ 55 min",
    objectif: "La séance des Kényans : on tourne sur une boucle avec une montée, sans jamais s'arrêter. Tu apprends à relancer après la côte, comme en course.",
    blocs: [{ texte: "20 à 30 min en continu sur une boucle de 400 à 800 m avec une côte", effort: "Montée 8/10, descente et plat en trot actif 5/10" }],
    recup: "Pas d'arrêt : la descente et le plat servent de récup, mais en continuant à courir.",
    astuce: "Appuie surtout dans les 50 derniers mètres de la côte et au sommet : c'est là qu'en course on perd du temps (ou qu'on double tout le monde 😎)." },
  { emoji: "⚡", nom: "Allure 10 km", type: "Allure course", niveau: "Intermédiaire", duree: "≈ 60 min",
    objectif: "Habituer ton corps et ta tête à l'allure que tu veux tenir le jour J.",
    blocs: [{ texte: "3 × 2 000 m", m: 2000, pct: [88, 92] }],
    recup: "2 min de trot entre chaque 2 000 m.",
    astuce: "À faire dans les 6 dernières semaines avant ton 10 km. Le but : que l'allure course te paraisse « normale »." },
  { emoji: "🏅", nom: "Allure semi", type: "Allure course", niveau: "Intermédiaire", duree: "≈ 70 min",
    objectif: "Caler ton allure semi-marathon et apprendre à la tenir sans regarder ta montre toutes les 30 secondes.",
    blocs: [{ texte: "3 × 3 km", m: 3000, pct: [83, 88] }],
    recup: "2 min de trot entre chaque bloc.",
    astuce: "Quand c'est facile, passe à 2 × 5 km. Teste ton gel et ta boisson pendant cette séance." },
  { emoji: "🏃‍♀️", nom: "Sortie longue avec allure marathon", type: "Allure course", niveau: "Confirmée", duree: "1 h 45 à 2 h",
    objectif: "LA séance clé de la prépa marathon : courir à allure course avec de la fatigue dans les jambes.",
    blocs: [
      { texte: "45 min en endurance", pct: [65, 75] },
      { texte: "2 × 20 min à allure marathon (5 min facile entre les deux)", s: 1200, pct: [75, 80] },
      { texte: "15 min en endurance pour finir", pct: [65, 75] },
    ],
    recup: "5 min de footing facile entre les deux blocs.",
    astuce: "C'est la répétition générale : même petit-déj, mêmes gels, même tenue que le jour J." },
  { emoji: "🌿", nom: "Le footing en endurance", type: "Endurance", niveau: "Débutante", duree: "40 à 60 min",
    objectif: "La base de tout. Le footing facile développe ton cœur, tes muscles et ton endurance, sans fatigue.",
    blocs: [{ texte: "40 à 60 min en endurance fondamentale", pct: [65, 75] }],
    recup: "Pas de récup : c'est un seul bloc tout doux.",
    astuce: "Test de la parole : si tu ne peux plus parler en phrases complètes, ralentis. Oui, même si ça te paraît lent !" },
  { emoji: "🚀", nom: "Footing + lignes droites", type: "Endurance", niveau: "Débutante", duree: "≈ 45 min",
    objectif: "Un footing facile avec quelques accélérations à la fin : ça réveille les jambes et améliore la foulée sans fatiguer.",
    blocs: [
      { texte: "35 min en endurance", pct: [65, 75] },
      { texte: "6 à 8 lignes droites de 80 à 100 m en accélérant progressivement" },
    ],
    recup: "Retour en marchant entre chaque ligne droite.",
    astuce: "Parfait la veille d'une course ou d'une séance de fractionné. Ce n'est pas un sprint : tu restes relâchée." },
  { emoji: "🗺️", nom: "La sortie longue", type: "Endurance", niveau: "Intermédiaire", duree: "1 h 15 à 2 h",
    objectif: "Apprendre à ton corps à durer : il brûle mieux les graisses, tes muscles et tendons s'habituent aux longues distances.",
    blocs: [{ texte: "1 h 15 à 2 h en endurance", pct: [65, 75] }],
    recup: "Pas de récup : c'est un seul bloc.",
    astuce: "Elle ne doit pas dépasser environ 30 % de tes kilomètres de la semaine. Emporte à boire au-delà d'1 h et à manger au-delà d'1 h 30." },
  { emoji: "📈", nom: "Le progressif", type: "Endurance", niveau: "Intermédiaire", duree: "≈ 45 min",
    objectif: "On démarre doucement et on finit vite : tu apprends à accélérer quand la fatigue arrive. Super pour le mental.",
    blocs: [
      { texte: "15 min en endurance", pct: [65, 75] },
      { texte: "15 min à allure marathon", pct: [75, 80] },
      { texte: "15 min à allure semi", pct: [83, 88] },
    ],
    recup: "Pas de récup : on enchaîne les 3 blocs sans s'arrêter.",
    astuce: "Pas besoin d'échauffement en plus : les 15 premières minutes en font office." },
];

/* ---------- SOS je crois que je suis blessée ----------
   Conseils généraux, à faire relire par ton kiné avant de publier.
   video : colle ici le lien YouTube ou Insta des exercices de renfo de ton kiné. */
const SOS_REFLEXES = [
  { emoji: "✋", titre: "Stop, on ne force pas", texte: "Si la douleur change ta foulée ou augmente pendant la séance, tu arrêtes. Courir en boitant, c'est le meilleur moyen de se blesser ailleurs." },
  { emoji: "📉", titre: "Baisser, pas forcément arrêter", texte: "Souvent, on garde une activité qui ne fait pas mal : vélo, natation, renfo. Le repos complet est rarement la solution." },
  { emoji: "🌡️", titre: "La règle de la douleur", texte: "Une douleur jusqu'à 3/10 pendant l'effort, qui ne s'aggrave pas le lendemain, est souvent acceptable. Au-delà, on lève le pied." },
  { emoji: "📈", titre: "Reprendre en douceur", texte: "On augmente progressivement le volume, d'environ 10 % par semaine, en commençant par du plat et du terrain souple." },
];

const SOS_CONSULTER = [
  "Tu ne peux plus marcher ou poser le pied normalement",
  "La douleur est très localisée sur un os (risque de fracture de fatigue)",
  "Gros gonflement, hématome, ou douleur qui te réveille la nuit",
  "Une douleur brutale avec un « clac » (tendon, mollet)",
  "Pas d'amélioration après 1 à 2 semaines d'adaptation",
];

const BLESSURES = [
  {
    nom: "Périostite tibiale", aka: "syndrome de stress tibial", emoji: "🦵",
    symptomes: "Douleur diffuse sur la face interne du tibia, souvent au début du footing, qui peut disparaître à l'échauffement puis revenir.",
    quoiFaire: ["Réduire le volume et l'intensité", "Privilégier les terrains souples, éviter le bitume et les descentes", "Vérifier l'usure de tes chaussures", "Garder le cardio en vélo ou en natation"],
    renfo: ["Montées sur pointes de pieds, lentes", "Renfo du pied (serrer une serviette avec les orteils)", "Marche sur la pointe des pieds et sur les talons"],
    attention: "Si la douleur est sur un point très précis de l'os, consulte : il faut écarter une fracture de fatigue.",
    video: "https://www.youtube.com/watch?v=TwZzbkO6fuA",
  },
  {
    nom: "Syndrome de l'essuie-glace", aka: "bandelette ilio-tibiale", emoji: "🦿",
    symptomes: "Douleur sur l'extérieur du genou, qui arrive souvent après un certain nombre de kilomètres et empire en descente.",
    quoiFaire: ["Réduire les sorties longues et les descentes", "Raccourcir un peu ta foulée", "Le rouleau peut soulager, mais il ne « détend » pas la bandelette"],
    renfo: ["Abductions de hanche couchée sur le côté", "Pont fessier sur une jambe", "Marche latérale avec élastique (monster walk)"],
    attention: "",
    video: "https://www.youtube.com/watch?v=EHD44803gEc",
  },
  {
    nom: "Tendinite d'Achille", aka: "tendinopathie achilléenne", emoji: "🦶",
    symptomes: "Douleur et raideur du tendon à l'arrière de la cheville, surtout le matin au réveil ou au début de l'effort.",
    quoiFaire: ["Diminuer le fractionné, les côtes et la vitesse", "Éviter les chaussures trop plates pendant la phase douloureuse", "Ne pas tout arrêter : le tendon a besoin d'être chargé progressivement"],
    renfo: ["Montées sur pointes lentes (3 secondes en montée, 3 en descente)", "Descentes sur une marche, talon dans le vide", "Progressivement avec du poids"],
    attention: "Douleur brutale avec un « clac » dans le mollet ou le tendon : consulte rapidement.",
    video: "https://www.youtube.com/watch?v=w55aBmuu5aQ",
  },
  {
    nom: "Aponévrosite plantaire", aka: "douleur sous le talon", emoji: "👣",
    symptomes: "Douleur sous le talon, typique aux premiers pas du matin, qui s'atténue en marchant.",
    quoiFaire: ["Limiter la marche pieds nus sur sol dur", "Rouler une balle sous la voûte plantaire", "Vérifier tes chaussures"],
    renfo: ["Montées sur pointes avec les orteils relevés sur une serviette roulée", "Renfo des muscles du pied", "Étirements des mollets"],
    attention: "",
    video: "https://www.youtube.com/watch?v=0mhGsu3icLg",
  },
  {
    nom: "Syndrome rotulien", aka: "douleur devant le genou", emoji: "🔩",
    symptomes: "Douleur autour ou derrière la rotule, en descente, dans les escaliers ou après être resté assise longtemps.",
    quoiFaire: ["Éviter temporairement les descentes et les squats profonds", "Réduire le volume plutôt que tout arrêter"],
    renfo: ["Chaise contre le mur (isométrie)", "Renfo des fessiers (pont, abductions)", "Squats partiels, de plus en plus profonds"],
    attention: "",
    video: "https://www.youtube.com/watch?v=MMoVUpsAggU",
  },
];

/* ---------- La science de la perf ----------
   verdict : "oui" (ça marche), "bof" (ça dépend), "non" (inutile)
   categorie : "Compléments" ou "Récup"
   etudes : le lien PubMed est fabriqué automatiquement à partir du titre.
   Pense à relire les études avant de publier ! */
const SCIENCE = [
  {
    nom: "Créatine", emoji: "⚡", categorie: "Compléments", verdict: "oui",
    resume: "Le complément le mieux étudié. Elle aide pour la force et les efforts courts et intenses (muscu, Hyrox), un peu moins pour l'endurance pure.",
    conseil: "3 à 5 g par jour, tous les jours, à n'importe quelle heure. Pas besoin de « phase de charge ».",
    etudes: [{ titre: "International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine", ref: "Kreider et al., 2017, JISSN" }],
  },
  {
    nom: "Caféine", emoji: "☕", categorie: "Compléments", verdict: "oui",
    resume: "Elle améliore la performance dans presque tous les sports, en endurance comme en intensité.",
    conseil: "Environ 3 mg par kg de poids, 30 à 60 min avant. Un ou deux expressos suffisent souvent. Teste à l'entraînement, jamais pour la première fois le jour J.",
    etudes: [{ titre: "International society of sports nutrition position stand: caffeine and exercise performance", ref: "Guest et al., 2021, JISSN" }],
  },
  {
    nom: "Protéines (whey...)", emoji: "🥛", categorie: "Compléments", verdict: "oui",
    resume: "Utile seulement si ton alimentation ne t'apporte pas assez de protéines. C'est un aliment pratique, pas un produit magique.",
    conseil: "Environ 1,4 à 2 g par kg de poids par jour au total, répartis sur les repas. La nourriture d'abord !",
    etudes: [{ titre: "International Society of Sports Nutrition Position Stand: protein and exercise", ref: "Jäger et al., 2017, JISSN" }],
  },
  {
    nom: "Fer et vitamine D", emoji: "🩸", categorie: "Compléments", verdict: "bof",
    resume: "Très utile en cas de carence, fréquente chez les coureuses, mais inutile (voire à éviter pour le fer) si tes taux sont bons.",
    conseil: "Fais une prise de sang avant de te supplémenter et parles-en à ton médecin.",
    etudes: [{ titre: "IOC consensus statement: dietary supplements and the high-performance athlete", ref: "Maughan et al., 2018, BJSM" }],
  },
  {
    nom: "Vitamine B12", emoji: "🥬", categorie: "Compléments", verdict: "bof",
    resume: "Elle se trouve uniquement dans les produits animaux (viande, poisson, œufs, laitages). Si tu manges végétarien ou vegan, c'est un complément vraiment utile, voire indispensable. Si tes taux sont bons, elle n'améliore pas la performance.",
    conseil: "Si tu ne manges pas ou peu de produits animaux, parles-en à ton médecin pour une supplémentation. Sinon, une prise de sang (dosage de la B12) avant d'acheter quoi que ce soit.",
    etudes: [{ titre: "Vegan diets: practical advice for athletes and exercisers", ref: "Rogerson, 2017, JISSN" }],
  },
  {
    nom: "Oméga-3", emoji: "🐟", categorie: "Compléments", verdict: "bof",
    resume: "Les oméga-3 (EPA et DHA, présents dans les poissons gras) sont bons pour la santé en général, mais leur effet sur la performance est limité et les études donnent des résultats mélangés. Ils pourraient aider un peu contre les courbatures après des efforts qui abîment les muscles.",
    conseil: "Mange du poisson gras (saumon, maquereau, sardines) 1 à 2 fois par semaine : c'est la meilleure source. Une capsule n'a de sens que si tu n'en manges jamais et demande l'avis de ton médecin avant, surtout si tu as un traitement.",
    etudes: [{ titre: "Applications of omega-3 polyunsaturated fatty acid supplementation for sport performance", ref: "Philpott et al., 2019, Research in Sports Medicine"}],
  },
  {
    nom: "Bêta-alanine", emoji: "🧪", categorie: "Compléments", verdict: "bof",
    resume: "Un petit effet sur les efforts très intenses de 1 à 4 minutes. Elle donne des picotements sur la peau, sans danger.",
    conseil: "Intéressante pour l'Hyrox ou les courses courtes, peu d'intérêt pour un semi ou un marathon.",
    etudes: [{ titre: "International society of sports nutrition position stand: Beta-Alanine", ref: "Trexler et al., 2015, JISSN" }],
  },
  {
    nom: "Jus de betterave", emoji: "🫐", categorie: "Compléments", verdict: "bof",
    resume: "Les nitrates améliorent un peu l'endurance, surtout chez les sportifs pas encore très entraînés.",
    conseil: "Le plus simple : des légumes riches en nitrates (betterave, épinards, roquette) dans ton alimentation.",
    etudes: [{ titre: "IOC consensus statement: dietary supplements and the high-performance athlete", ref: "Maughan et al., 2018, BJSM" }],
  },
  {
    nom: "Magnésium", emoji: "🔋", categorie: "Compléments", verdict: "bof",
    resume: "Souvent pris contre les crampes, mais les preuves manquent : la revue Cochrane n'a trouvé aucune étude solide sur les crampes liées au sport et le magnésium semble peu efficace chez les personnes âgées. Il ne sert surtout que si ton alimentation en manque.",
    conseil: "Privilégie les aliments riches en magnésium (oléagineux, légumes verts, légumineuses, chocolat noir). Une cure ne fait pas disparaître des crampes d'effort et elle peut donner la diarrhée.",
    etudes: [{ titre: "Magnesium for skeletal muscle cramps", ref: "Garrison et al., 2020, Cochrane" }],
  },
  {
    nom: "Vitamines C et E (antioxydants)", emoji: "🍊", categorie: "Compléments", verdict: "non",
    resume: "À forte dose, ces antioxydants pourraient freiner certains bénéfices de l'entraînement : dans une étude, ils ont supprimé l'amélioration de la sensibilité à l'insuline obtenue grâce au sport. Ton corps a besoin d'un peu de « stress » d'effort pour s'adapter.",
    conseil: "Mange des fruits et des légumes, c'est largement suffisant. Inutile d'acheter des compléments de vitamines C ou E à forte dose pour mieux récupérer.",
    etudes: [{ titre: "Antioxidants prevent health-promoting effects of physical exercise in humans", ref: "Ristow et al., 2009, PNAS" }],
  },
  {
    nom: "BCAA", emoji: "💊", categorie: "Compléments", verdict: "non",
    resume: "Si tu manges assez de protéines, les BCAA n'apportent rien de plus. Ils sont déjà dans la viande, les œufs, les laitages, le tofu...",
    conseil: "Garde ton argent, c'est très Master Ratz !",
    etudes: [{ titre: "International Society of Sports Nutrition Position Stand: protein and exercise", ref: "Jäger et al., 2017, JISSN" }],
  },
  {
    nom: "Bottes de pressothérapie", emoji: "🥾", categorie: "Récup", verdict: "non",
    resume: "C'est agréable et ça peut un peu diminuer la sensation de courbatures, mais rien de solide ne montre que ça améliore la performance. Pour plusieurs centaines d'euros, ça fait cher la sensation.",
    conseil: "🐭 Les études sur la récup trouvent des effets proches avec un massage ou des vêtements de compression, bien moins chers. Et le sommeil reste n°1.",
    etudes: [{ titre: "An Evidence-Based Approach for Choosing Post-exercise Recovery Techniques to Reduce Markers of Muscle Damage, Soreness, Fatigue, and Inflammation: A Systematic Review With Meta-Analysis", ref: "Dupuy et al., 2018, Frontiers in Physiology" }],
  },
  {
    nom: "Bain froid", emoji: "🧊", categorie: "Récup", verdict: "bof",
    resume: "Ça diminue les courbatures, mais fait systématiquement après la muscu, ça peut freiner les gains de force.",
    conseil: "Garde-le pour les compètes ou les semaines très chargées, pas après chaque séance de renfo.",
    etudes: [{ titre: "Post-exercise cold water immersion attenuates acute anabolic signalling and long-term adaptations in muscle to strength training", ref: "Roberts et al., 2015, Journal of Physiology" }],
  },
  {
    nom: "Le sommeil", emoji: "😴", categorie: "Récup", verdict: "oui",
    resume: "Le meilleur outil de récup et il est gratuit ! Mal dormir diminue la performance et augmente le risque de blessure.",
    conseil: "On entend souvent 7 à 9 h, mais le bon chiffre dépend de chacun. Garde des horaires réguliers et une sieste courte peut aider les jours chargés.",
    etudes: [{ titre: "Sleep and the athlete: narrative review and 2021 expert consensus recommendations", ref: "Walsh et al., 2021, BJSM" }],
  },
];

/* ---------- Règle des 10 % : les conseils sous le calculateur ---------- */
const PROGRESSION_TIPS = [
  { emoji: "📊", titre: "Une moyenne, pas une loi", texte: "C'est un repère prudent : l'important est de ne pas faire de gros bond d'une semaine à l'autre." },
  { emoji: "🛋️", titre: "La semaine allégée", texte: "Toutes les 3 ou 4 semaines, baisse d'environ un quart pour laisser ton corps encaisser." },
  { emoji: "🤕", titre: "Après une pause ou une blessure", texte: "Reprends plus bas que ton ancien volume et remonte doucement, même si tu te sens en forme." },
  { emoji: "⚡", titre: "Pas tout en même temps", texte: "Quand tu ajoutes des km, n'ajoute pas en plus du fractionné ou du dénivelé la même semaine." },
];
/* ---------- Nutrition de course ---------- */
const NUTRITION_REGLES = [
  { emoji: "⏱️", titre: "Moins d'1 heure", texte: "Pas besoin de manger pendant la course : un bon repas la veille et de l'eau suffisent." },
  { emoji: "🔋", titre: "De 1 h à 2 h 30", texte: "Vise environ 30 à 60 g de glucides par heure, en petites prises régulières." },
  { emoji: "🚀", titre: "Plus de 2 h 30", texte: "On peut monter jusqu'à 60-90 g par heure, mais seulement si ton ventre est entraîné à ça." },
  { emoji: "🧪", titre: "Rien de nouveau le jour J", texte: "Teste tout à l'entraînement, surtout pendant les sorties longues : produit, quantité et timing." },
];

const NUTRITION_DISTANCES = [
  { dist: "10 km", texte: "Rien à manger pendant. Un petit-déjeuner léger 2 à 3 h avant et c'est parti." },
  { dist: "Semi", texte: "Un gel ou une compote vers la mi-course si tu cours plus d'1 h 30, plus quelques gorgées aux ravitos." },
  { dist: "Marathon", texte: "Une prise toutes les 30 à 40 min dès la 30e-45e minute, avec de l'eau à chaque ravito." },
];

// Les alternatives pas chères aux gels. Valeurs approximatives.
const NUTRITION_RATZ = [
  { emoji: "🍎", nom: "Pompote", glucides: "environ 12 à 15 g la gourde", astuce: "🐭 Le classique Master Ratz : se trouve partout, se boit facilement et coûte bien moins cher qu'un gel." },
  { emoji: "🌴", nom: "Dattes", glucides: "environ 15 à 18 g la grosse datte", astuce: "Parfaites pour les sorties longues à allure tranquille, moins pratiques à fond." },
  { emoji: "🐻", nom: "Haribo (petit sachet d'Ours d'or)", glucides: "environ 31 g le sachet de 40 g", astuce: "🐭 Imbattable sur le prix : moins d'1 € le sachet." },
  { emoji: "🍬", nom: "Pâtes de fruits", glucides: "environ 10 à 15 g le morceau", astuce: "Faciles à mâcher et à doser, à garder dans une poche." },
];

/* ---------- Le sac de la veille de course ---------- */
const SAC_COURSE = [
  { groupe: "📋 Admin", items: ["Dossard", "Épingles à nourrice (ou porte-dossard)"] },
  { groupe: "👟 Tenue", items: ["Chaussures de course", "Chaussettes", "Short", "Brassière et t-shirt", "Montre chargée", "Casquette ou lunettes selon la météo", "Sac poubelle à jeter avant le départ"] },
  { groupe: "🍌 Nutrition", items: ["Petit-déjeuner testé", "Gels ou compotes pour la course", "flasque"] },
  { groupe: "🩹 Confort", items: ["Crème anti-frottements", "Mouchoirs", "Crème solaire"] },
];

/* ---------- Comparateur gels & électrolytes ----------
   type : "gel", "alternative" ou "electrolyte"
   glucides (g), sucres (g), sodium (mg), cafeine (mg), kcal : par portion
   pays : drapeau de la nationalité de la marque · prix : prix d'une portion en euros
   Les prix bougent souvent : pense à les mettre à jour.
   cache: true = le produit reste en réserve mais n'apparaît pas sur le site (enlève-le pour le réafficher). */
const GELS = [
  // ---------- Gels ----------
  { marque: "Maurten", pays: "🇸🇪", paysNom: "Suède", nom: "Gel 100", ratioGF: "1:0.8", sources: "glucose, fructose", potassium: null, magnesium: null, type: "gel", format: "gel 40 g", glucides: 25, sodium: 34, cafeine: 0, kcal: 100, prix: 3.70,
    prixNote: "3,70 € l'unité chez i-run (boîte de 12 à 40,96 € sur maurten.com), déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/Maurten_m321/Maurten-Gel-100_Maurten_fiche_90959.html",
    note: "Texture hydrogel, goût très neutre. Le chouchou des pros… et le plus cher." },
  { marque: "Maurten", pays: "🇸🇪", paysNom: "Suède", nom: "Gel 100 CAF 100", cache: true, type: "gel", format: "gel 40 g", glucides: 25, sodium: 22, cafeine: 100, kcal: 100, prix: 4.30,
    prixNote: "4,30 € l'unité chez i-run (boîte de 12 à 47,50 € sur maurten.com), déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/Maurten_m321/Maurten-Gel-100-CAF-100_Maurten_fiche_90956.html",
    note: "La même chose avec 100 mg de caféine, l'équivalent d'un expresso." },
  { marque: "SiS", pays: "🇬🇧", paysNom: "Royaume-Uni", nom: "GO Isotonic Energy Gel", cache: true, type: "gel", format: "gel 60 ml", glucides: 22, sodium: 4, cafeine: 0, kcal: 87, prix: 1.73,
    prixNote: "1,73 € le gel par lot de 3 (1,31 € par 30) chez Mantel, déc. 2026",
    url: "https://www.mantel.com/fr/gel-energetique-sis-go-orange",
    note: "Très liquide, se prend sans eau. Pratique s'il n'y a pas de ravito à côté." },
  { marque: "Decathlon", pays: "🇫🇷", paysNom: "France", nom: "Energy Gel+ citron", ratioGF: "2:1", sources: "sirop de glucose, miel", potassium: 300, magnesium: 56, type: "gel", format: "gel 46 g", glucides: 30, sodium: 70, cafeine: 0, kcal: 118, prix: 2.49,
    prixNote: "2,49 € l'unité chez Decathlon (6 gels à 10,99 €, soit environ 1,83 € pièce), déc. 2026",
    url: "https://www.decathlon.fr/p/gel-energetique-de-3h-citron-energy-gel-x1/341484/g29m8750812",
    note: "Pensé pour les efforts de plus de 3 h, avec un mélange glucose-fructose." },
  { marque: "Decathlon", pays: "🇫🇷", paysNom: "France", nom: "Energy Gel fruits rouges", melange: false, sources: "sirop de glucose", potassium: null, magnesium: null, type: "gel", format: "gel 46 g", glucides: 30, sodium: 0, cafeine: 0, kcal: 120, prix: 1.50,
    prixNote: "pack de 6 à 8,99 € chez Decathlon, soit environ 1,50 € le gel (1,99 € à l'unité), déc. 2026",
    url: "https://www.decathlon.fr/p/gel-energetique-de-3h-fruits-rouges-energy-gel-x6/341348/g51m8758853",
    note: "La version « moins de 3 h » : 30 g de glucides et des vitamines B1, B6 et B12, mais un seul sucre (glucose) et pas de sodium. Bon rapport qualité-prix pour les courses courtes." },
  { marque: "Impulse Nutrition", pays: "🇫🇷", paysNom: "France", nom: "Gel énergétique cola", ratioGF: "1:0.8", sources: "maltodextrine, fructose", potassium: null, magnesium: null, type: "gel", format: "gel 50 g", glucides: 30, sodium: 157, cafeine: 0, kcal: 121, prix: 3.30,
    prixNote: "3,30 € l'unité sur impulse-nutrition.fr (pack de 10 à 29,90 €, soit 2,99 € le gel), déc. 2026",
    url: "https://impulse-nutrition.fr/products/gel-energetique-cola",
    note: "Marque française. Mélange maltodextrine-fructose avec du sodium et des vitamines B6 et B12." },
  { marque: "Isostar", pays: "🇨🇭", paysNom: "Suisse", nom: "Energy Gel Neutral", cache: true, type: "gel", format: "gel 35 g", glucides: 24.5, sodium: 3.5, cafeine: 0, kcal: 98, prix: 2.25,
    prixNote: "2,25 € l'unité chez i-run (indisponible lors du relevé), déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/Isostar_m170/Isostar-Energy-Gel-Neutral-35g_Isostar_fiche_72220.html",
    note: "Goût neutre, valeurs calculées à partir de la fiche pour 100 g." },
  { marque: "Overstims", pays: "🇫🇷", paysNom: "France", nom: "Gel Coup de Fouet cola", melange: false, sources: "sirop de glucose", potassium: null, magnesium: null, type: "gel", format: "gel 34 g", glucides: 26, sodium: 44, cafeine: 0, kcal: 102, prix: 2.70,
    prixNote: "2,70 € l'unité chez i-run, déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/OVERSTIMS_m287/OVERSTIMS-Gel-Coup-de-Fouet_OVERSTIMS_fiche_137365.html",
    note: "Marque française, avec vitamines B1 et B6, gelée royale et acérola. Pensé pour le coup de boost de fin de course. Un seul sucre (glucose) : plutôt pour des efforts de moins de 2 h." },
  { marque: "Näak", pays: "🇨🇦", paysNom: "Canada", nom: "Ultra Energy Gel érable salé", melange: true, sources: "sirop d'érable, maltodextrine", potassium: 175, magnesium: 21, type: "gel", format: "gel 57 g", glucides: 27, sodium: 187, cafeine: 0, kcal: 200, prix: 3.50,
    prixNote: "3,50 € l'unité chez i-run, déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/Naak_m442/Naak-Gel-Ultra-Energy-sirop-d-erable-sale_Naak_fiche_140834.html",
    note: "Contient aussi des lipides (d'où 200 kcal) : plutôt pour l'ultra et le trail." },
  { marque: "Precision Fuel & Hydration", pays: "🇬🇧", paysNom: "Royaume-Uni", nom: "PF 30 Gel", cache: true, type: "gel", format: "gel 51 g", glucides: 30, sodium: null, cafeine: 0, kcal: 120, prix: 2.90,
    prixNote: "2,90 € l'unité chez Hardloop, déc. 2026",
    url: "https://www.hardloop.fr/produit/72227-precision-fuel-and-hydratation-pf-30-gel-gel-energetique",
    note: "Goût neutre, existe aussi en version caféinée." },
  { marque: "Baouw", pays: "🇫🇷", paysNom: "France", nom: "Gel énergétique bio stick citron-yuzu", type: "gel", format: "stick 44 g", glucides: 30, sodium: 104, cafeine: 0, kcal: 121, prix: 3.25,
    ratioGF: "1:0.8", sources: "sirop d'agave, sirop de manioc, jus de pomme concentré", potassium: null, magnesium: null,
    prixNote: "3,25 € l'unité chez i-run et Glisshop (2,60 € par 24 chez Glisshop), déc. 2026 · sodium calculé à partir du sel",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/Baouw_m356/Baouw-Gel-energetique-sticks_Baouw_fiche_147687.html",
    note: "Marque française, 100 % bio et fabriqué en France, avec du sel de Camargue." },
  { marque: "TA Energy", pays: "🇫🇷", paysNom: "France", nom: "Energie Gel citron-citron vert", type: "gel", format: "gel 40 ml", glucides: 33, sodium: 50, cafeine: 0, kcal: 133, prix: 2.50,
    ratioGF: "5:1", sources: "maltodextrine, sirop de glucose, saccharose (surtout du glucose)", potassium: 25, magnesium: 25,
    prixNote: "2,50 € l'unité chez i-run (2,90 € chez Hardloop), déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/Ta-Energy_m372/Ta-Energy-Energie-Gel-Citron-Citron-Vert_Ta-Energy_fiche_129606.html",
    note: "Gel liquide avec BCAA et électrolytes. Existe en version cola avec 50 mg de caféine." },
  { marque: "TA Energy", pays: "🇫🇷", paysNom: "France", nom: "Jelly Gel neutre", type: "gel", format: "jelly gel 51 g", glucides: 35, sodium: 200, cafeine: 0, kcal: 140, prix: 3.50,
    ratioGF: "2:1", sources: "glucose, saccharose, fructose, maltodextrine", potassium: 58, magnesium: 7,
    prixNote: "3,50 € l'unité chez i-run (même prix chez Alltricks), déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/Ta-Energy_m372/Ta-Energy-Jelly-Gel_Ta-Energy_fiche_147384.html",
    note: "Texture gélifiée à mâcher, entre le gel et la gomme. Bien chargé en glucides et en sodium. Existe aussi en citron-yuzu et en Wildberry (avec 80 mg de caféine)." },
  { marque: "PowerBar", pays: "🇩🇪", paysNom: "Allemagne", nom: "PowerGel Original fraise-banane", type: "gel", format: "gel 41 g", glucides: 26, sodium: 206, cafeine: 0, kcal: 107, prix: 2.41,
    ratioGF: "2:1", sources: "maltodextrine, fructose", potassium: null, magnesium: null,
    prixNote: "2,41 € le gel par lot de 3 chez Mantel (2,10 € par 30), déc. 2026",
    url: "https://www.mantel.com/fr/powergel-powerbar-fraise-banane",
    note: "Un classique des ravitos, bien dosé en sodium. Texture assez épaisse : prévois quelques gorgées d'eau. Certains parfums (cassis, pomme verte) contiennent environ 50 mg de caféine." },
  { marque: "Nutripure", pays: "🇫🇷", paysNom: "France", nom: "Gel énergétique Long Distance neutre", type: "gel", format: "gel 52 g", glucides: 30, sodium: 53, cafeine: 0, kcal: 120, prix: 2.49,
    ratioGF: "2:1", sources: "maltodextrine, dextrose, fructose", potassium: null, magnesium: null,
    prixNote: "étui de 12 gels à 29,90 € sur nutripure.fr, soit 2,49 € le gel, déc. 2026",
    url: "https://www.nutripure.fr/fr/endurance/280-gel-energetique.html",
    note: "Marque française. Goût neutre et texture gélifiée (gomme gellane), un peu comme Maurten mais moins cher. Ingrédients très simples, sans arôme." },
  { marque: "MelTonic", pays: "🇫🇷", paysNom: "France", nom: "Tonic'Gel Salé bio", type: "gel", format: "gel 20 g", glucides: 15.6, sodium: 320, cafeine: 0, kcal: 63, prix: 2.90,
    melange: true, sources: "miel d'acacia (fructose et glucose)", potassium: null, magnesium: null,
    prixNote: "2,90 € l'unité chez i-run (recharge éco à 22,90 €), déc. 2026 · sodium calculé à partir du sel",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/MelTonic_m261/MelTonic-Tonic-Gel-Sale-BIO-Miel-Fleur-de-Sel-Gelee-Royale_MelTonic_fiche_66741.html",
    note: "Marque française, 100 % bio : juste du miel, de la fleur de sel de Guérande et de la gelée royale. Petit format : 2 gels pour l'équivalent d'un gel classique." },
  { marque: "MelTonic", pays: "🇫🇷", paysNom: "France", nom: "Tonic'Gel XL Endurance bio", type: "gel", format: "gel 40 g", glucides: 28.4, sodium: null, cafeine: 0, kcal: 115, prix: 3.90,
    melange: true, sources: "miel d'acacia (fructose et glucose)", potassium: 18, magnesium: null,
    prixNote: "3,90 € l'unité chez i-run, déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/MelTonic_m261/MelTonic-Tonic-Gel-XL-Bio_MelTonic_fiche_148430.html",
    note: "Le grand format du gel Endurance : miel bio, citron, ginseng et gelée royale. Sodium non indiqué (moins de 1 g de sel). Existe aussi en version salée." },
  { marque: "MelTonic", pays: "🇫🇷", paysNom: "France", nom: "Tonic'Gel Endurance bio", cache: true, type: "gel", format: "gel 20 g", glucides: 14.2, sodium: null, cafeine: 0, kcal: 57, prix: 2.90,
    melange: true, sources: "miel d'acacia (fructose et glucose)", potassium: null, magnesium: null,
    prixNote: "2,90 € l'unité chez i-run, déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/MelTonic_m261/MelTonic-Tonic-Gel-Endurance-Bio_MelTonic_fiche_62480.html",
    note: "Miel bio, citron, ginseng et gelée royale en petit format. Sodium non indiqué." },
  { marque: "MelTonic", pays: "🇫🇷", paysNom: "France", nom: "Tonic'Gel Coup de Boost", type: "gel", format: "gel 20 g", glucides: 15.2, sodium: null, cafeine: null, kcal: 61, prix: 2.90,
    melange: true, sources: "miel d'acacia (fructose et glucose)", potassium: null, magnesium: null,
    prixNote: "2,90 € l'unité chez i-run (recharge éco à 22,90 €), déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/MelTonic_m261/MelTonic-Tonic-Gel-Coup-de-Boost_MelTonic_fiche_52776.html",
    note: "Miel bio avec du magnésium et un peu de guarana (caféine naturelle, dose non indiquée). Pour le coup de mou de fin de course." },
  // ---------- Alternatives pas chères ----------
  { marque: "Bio Village (E.Leclerc)", pays: "🇫🇷", paysNom: "France", nom: "Gourde pomme bio", cache: true, melange: false, sources: "purée de pomme (surtout du fructose)", type: "alternative", format: "gourde 90 g", glucides: 11.4, sodium: 0, cafeine: 0, kcal: 55, prix: 0.48,
    prixNote: "pack de 4 à 1,91 € chez E.Leclerc, déc. 2026 (prix unitaire calculé)",
    url: "https://www.e.leclerc/fp/3564707159296",
    note: "🐭 La compote à boire de supermarché : moins de glucides par prise, mais imbattable sur le prix. Très Master Ratz !" },
  // ---------- Électrolytes ----------
  { marque: "Precision Fuel & Hydration", pays: "🇬🇧", paysNom: "Royaume-Uni", nom: "PH 1500 pastilles", sucres: 1, potassium: 125, magnesium: 12, type: "electrolyte", format: "pastille pour 500 ml", glucides: null, sodium: 750, cafeine: 0, kcal: null, prix: 0.99,
    prixNote: "tube de 10 à 9,90 € chez Hardloop (9,99 € sur precisionhydration.com), déc. 2026",
    url: "https://www.hardloop.fr/produit/72233-precision-fuel-and-hydratation-ph-1500-electrolyte-boisson-energetique",
    note: "Très concentré en sodium : pour les gros transpirants et les courses par forte chaleur." },
  { marque: "SiS", pays: "🇬🇧", paysNom: "Royaume-Uni", nom: "GO Hydro citron", sucres: 0, potassium: 65, magnesium: 8, type: "electrolyte", format: "pastille effervescente", glucides: 0.8, sodium: 360, cafeine: null, kcal: 9, prix: 0.41,
    prixNote: "tube de 20 à 8,11 € chez Materiel-velo.com, déc. 2026",
    url: "https://www.materiel-velo.com/1862542-boisson-energetique-20-pastilles-sis-hydro-citron.html",
    note: "Contient de l'extrait de thé vert (dose de caféine non indiquée)." },
  { marque: "Nuun", pays: "🇺🇸", paysNom: "États-Unis", nom: "Sport Citrus Fruit", cache: true, type: "electrolyte", format: "pastille pour 500 ml", glucides: 2, sodium: 300, cafeine: 0, kcal: 15, prix: 0.83,
    prixNote: "tube de 10 à 8,25 € chez 21run, déc. 2026",
    url: "https://21run.com/fr/nuun-sport-citrus-fruit-1160408",
    note: "Léger et peu sucré. Une gamme avec caféine existe à part." },
  { marque: "Decathlon", pays: "🇫🇷", paysNom: "France", nom: "Électrolytes sans sucre citron", sucres: 0, potassium: 100, magnesium: 56, type: "electrolyte", format: "pastille effervescente", glucides: 1.4, sodium: 250, cafeine: 0, kcal: 7, prix: 0.35,
    prixNote: "tube de 20 à 6,99 € chez Decathlon, déc. 2026",
    url: "https://www.decathlon.fr/p/boisson-electrolytes-sans-sucre-en-tablettes-effervescentes-citron-x20/326861/g29m965988",
    note: "Sodium et magnésium, sucré à la stévia. L'option la moins chère." },
  { marque: "Baouw", pays: "🇫🇷", paysNom: "France", nom: "Électrolytes citron vert-menthe", cache: true, type: "electrolyte", format: "pastille effervescente", glucides: 1.4, sodium: 300, cafeine: 0, kcal: 10, prix: 1.00,
    prixNote: "tube de 10 à 9,95 € chez i-run, déc. 2026",
    url: "https://www.i-run.fr/dietetique/Boissons_c1078/Baouw_m356/Baouw-Electrolytes_Baouw_fiche_144521.html",
    note: "Marque française." },
  { marque: "Isostar", pays: "🇨🇭", paysNom: "Suisse", nom: "Hydrate & Perform citron", cache: true, type: "electrolyte", format: "poudre, dose pour 500 ml", glucides: 35, sodium: 320, cafeine: 0, kcal: 148, prix: 0.79,
    prixNote: "pot de 560 g (environ 14 doses) à 10,99 € chez i-run, indisponible lors du relevé, déc. 2026",
    url: "https://www.i-run.fr/dietetique/Boissons_c1078/Isostar_m170/Isostar-Hydrate-Perform-Citron_Isostar_fiche_17631.html",
    note: "Boisson sucrée : apporte aussi 35 g de glucides, comme un gel en version liquide." },
  { marque: "60 pourcent", pays: "🇫🇷", paysNom: "France", nom: "Électrolytes citron", favori: true, sucres: 0, type: "electrolyte", format: "stick pour 500 à 800 ml", glucides: 0, sodium: 550, cafeine: 0, kcal: null, prix: 1.30,
    potassium: 500, magnesium: 80,
    prixNote: "boîte de 30 sticks à 39 € sur 60pourcent.com (1,43 € le stick par 7), déc. 2026",
    url: "https://60pourcent.com/products/electrolytes-hydratation",
    note: "Jeune marque française, minéraux marins, sans sucre ni édulcorant. Goût légèrement salé." },
  { marque: "Hydratis", pays: "🇫🇷", paysNom: "France", nom: "Pastilles d'hydratation", sucres: 3.7, type: "electrolyte", format: "2 pastilles pour 500 ml", glucides: 3.8, sodium: 116, cafeine: 0, kcal: 20, prix: 0.85,
    potassium: 300, magnesium: 65,
    prixNote: "tube de 20 à 8,49 € chez pharma-gdd, soit 2 pastilles pour 0,85 €, déc. 2026",
    url: "https://www.pharma-gdd.com/fr/hydratis-hydratation-acceleree?code=3760304100000",
    note: "Marque française vendue en pharmacie. Riche en potassium mais peu de sodium. Le sodium varie selon les parfums." },
  { marque: "TA Energy", pays: "🇫🇷", paysNom: "France", nom: "Electrolytes Tabs citron", sucres: 0, type: "electrolyte", format: "pastille pour 500 à 750 ml", glucides: 1.2, sodium: 350, cafeine: 0, kcal: 7, prix: 0.83,
    potassium: 80, magnesium: 56,
    prixNote: "tube de 12 à 9,90 € chez i-run, déc. 2026",
    url: "https://www.i-run.fr/dietetique/Boissons_c1078/Ta-Energy_m372/Ta-Energy-Electrolytes-Tabs-Citron_Ta-Energy_fiche_115292.html",
    note: "Pastille effervescente sans sucre (édulcorée)." },
  { marque: "Nutripure", pays: "🇫🇷", paysNom: "France", nom: "Pure Electrolytes citron", sucres: 6.3, type: "electrolyte", format: "sachet de 10 g pour 500 à 800 ml", glucides: 6.4, sodium: 307, cafeine: 0, kcal: 26, prix: 0.99,
    potassium: 403, magnesium: 102,
    prixNote: "étui de 15 sachets à 14,90 € sur nutripure.fr, déc. 2026",
    url: "https://www.nutripure.fr/fr/endurance/78-electrolytes.html",
    note: "Marque française, fabriqué en France. Poudre au sucre de canne avec 5 minéraux (dont calcium et zinc) et des vitamines B1, B2 et C. Existe aussi en fruits rouges." },
  { marque: "Nutripure", pays: "🇫🇷", paysNom: "France", nom: "Hydrapure pastilles citron", sucres: 1.3, type: "electrolyte", format: "2 pastilles pour 500 ml", glucides: 2.7, sodium: 307, cafeine: 0, kcal: 20, prix: 0.93,
    potassium: 403, magnesium: 102,
    prixNote: "étui de 30 pastilles (15 doses de 2) à 13,90 € sur nutripure.fr, déc. 2026",
    url: "https://www.nutripure.fr/fr/sante/340-hydrapure-citron.html",
    note: "La version effervescente de Pure Electrolytes : mêmes minéraux, moins de sucre (un peu de stévia en plus). Existe aussi en fruits rouges et fruits exotiques." },
  { marque: "MelTonic", pays: "🇫🇷", paysNom: "France", nom: "Électrolytes citron", sucres: 0, type: "electrolyte", format: "pastille pour 500 ml", glucides: 1.5, sodium: 360, cafeine: 0, kcal: 8, prix: 0.95,
    potassium: null, magnesium: 56,
    prixNote: "tube de 10 à 9,50 € chez i-run, déc. 2026",
    url: "https://www.i-run.fr/dietetique/Boissons_c1078/MelTonic_m261/MelTonic-Electrolytes_MelTonic_fiche_143890.html?v=02",
    note: "Marque française, fabriqué en France. Pastille quasi sans sucre (0,05 g, édulcorée au sorbitol et au sucralose), avec gelée royale, algues et vitamines B et C. Potassium non indiqué. Existe aussi en fruits rouges." },
];

/* ---------- À propos ---------- */
/* Idées pour plus tard : comment tu as commencé à courir, pourquoi l'Hyrox et le cycling,
   ce que le sport t'apporte, ton prochain objectif et pourquoi « Master Ratz ».
   Un paragraphe par ligne entre guillemets. */
const A_PROPOS = [
  "J’ai commencé à courir au lycée, à raison de deux petites sorties par semaine. Puis j’ai fait une grosse pause, repris un peu le sport à la maison, retenté la course… avant de devoir m’arrêter à nouveau à cause de mes genoux. Bref, les débuts n’ont pas été très linéaires, mais j’ai toujours eu besoin de faire du sport !",
  "Comme la course et mes genoux n’étaient pas franchement les meilleurs amis du monde, je me suis mise à l’Hyrox et au vélo. Et j’ai adoré ! L’Hyrox pour le côté intense et varié, le vélo pour changer un peu. Et petit à petit, j’ai aussi réussi à reprendre la course.",
  "Et ce site, alors ? J’adore organiser, faire des listes, comparer des trucs et tout répertorier (oui, je suis un peu folle). Du coup je me suis dit que j’allais partager tout ça ici plutôt que de garder mes petits tableaux pour moi.",
  "Tu y trouveras mes astuces, mes conseils, mon matériel, des outils pour t’aider à progresser… Bref, tout ce que j’aurais aimé trouver quand j’ai commencé à vouloir courir plus vite.",
  "Parce que je suis convaincue qu’avec les bonnes infos, un peu de patience et de régularité, on peut tous progresser. Et j’espère bien te le prouver 🐭",
];

/* ---------- Ta semaine type ----------
   Deux réglages : combien de fois tu cours, combien de fois tu fais du renfo (6 séances max, pour garder un jour de repos).
   COURSES_SEMAINE : pour chaque nombre de sorties, les séances dans l'ordre de la semaine (fractionné le mardi, sortie longue le dimanche).
   genre : facile | intense | long | renfo */
const COURSES_SEMAINE = {
  2: [
    { titre: "Footing facile", detail: "30 min en aisance respiratoire : tu dois pouvoir parler.", genre: "facile" },
    { titre: "Sortie longue", detail: "45 à 60 min tout doux. Marcher un peu, c'est autorisé !", genre: "long" },
  ],
  3: [
    { titre: "Fractionné court", detail: "15 min d'échauffement, 8 × (1 min vite / 1 min trot), 10 min de retour au calme.", genre: "intense" },
    { titre: "Footing facile", detail: "30 min en aisance respiratoire : tu dois pouvoir parler.", genre: "facile" },
    { titre: "Sortie longue", detail: "45 à 60 min tout doux, la plus longue de ta semaine.", genre: "long" },
  ],
  4: [
    { titre: "Fractionné", detail: "15 min d'échauffement, 6 × 3 min soutenu (récup 1 min 30), retour au calme.", genre: "intense" },
    { titre: "Footing facile", detail: "30 min en aisance respiratoire.", genre: "facile" },
    { titre: "Footing endurance", detail: "40 à 45 min facile.", genre: "facile" },
    { titre: "Sortie longue", detail: "1 h à 1 h 15 en endurance.", genre: "long" },
  ],
  5: [
    { titre: "Footing récup", detail: "30 min très lent, tu dois pouvoir parler.", genre: "facile" },
    { titre: "Fractionné", detail: "15 min d'échauffement, 6 × 3 min soutenu (récup 1 min 30), retour au calme.", genre: "intense" },
    { titre: "Footing endurance", detail: "40 à 50 min facile.", genre: "facile" },
    { titre: "Footing + lignes droites", detail: "30 min facile puis 5 accélérations de 80 m.", genre: "facile" },
    { titre: "Sortie longue", detail: "1 h à 1 h 30 en endurance.", genre: "long" },
  ],
};
const RENFO_SEMAINE = [
  { titre: "Renfo bas du corps + gainage", detail: "30 min : squats, fentes, pont fessier, mollets, gainage.", genre: "renfo" },
  { titre: "Renfo haut du corps + gainage", detail: "30 min : pompes, tirages, planche, gainage latéral.", genre: "renfo" },
  { titre: "Renfo full body", detail: "30 min : squats, fentes, pompes, planche et mobilité de hanches.", genre: "renfo" },
];
const RENFO_POURQUOI = "Le renfo, c'est l'un des meilleurs moyens d'éviter les blessures et ta foulée devient plus efficace. 1 à 2 séances de 20 à 30 min par semaine suffisent déjà !";

/* ---------- Les essentiels coureur débutant ----------
   Le kit : prixMin / prixMax en euros (ordres de grandeur). indispensable: false = bonus.
   Le total du budget est calculé tout seul avec les éléments indispensables. */
const STARTER_KIT = [
  { emoji: "👟", nom: "Une paire de chaussures de running", prixMin: 40, prixMax: 90, indispensable: true,
    astuce: "🐭 Le seul vrai investissement. Prends le modèle de l'an dernier en promo, essaie-les en magasin : souvent tu peux courir sur tapis ou dehors pour voir le ressenti." },
  { emoji: "🧦", nom: "Des chaussettes de running", prixMin: 5, prixMax: 10, indispensable: true,
    astuce: "Évite le coton, c'est lui qui donne les ampoules." },
  { emoji: "👙", nom: "Une brassière de sport", prixMin: 15, prixMax: 30, indispensable: true,
    astuce: "Choisis un maintien fort : la course secoue beaucoup plus que le yoga." },
  { emoji: "👕", nom: "Un t-shirt technique", prixMin: 5, prixMax: 15, indispensable: true,
    astuce: "🐭 Un t-shirt basique Decathlon, c'est parfait." },
  { emoji: "🩳", nom: "Un short ou un legging", prixMin: 10, prixMax: 25, indispensable: true,
    astuce: "Celui dans lequel tu te sens bien. Une poche pour les clés, c'est un gros plus." },
  { emoji: "📱", nom: "Une appli gratuite", prixMin: 0, prixMax: 0, indispensable: true,
    astuce: "🐭 Pas besoin de montre GPS pour commencer : ton téléphone suffit pour mesurer tes sorties." },
  { emoji: "🧥", nom: "Un coupe-vent léger", prixMin: 15, prixMax: 30, indispensable: false,
    astuce: "Pour l'hiver et les jours de pluie. Bonus, pas obligatoire." },
  { emoji: "⌚", nom: "Une montre GPS", prixMin: 80, prixMax: 200, indispensable: false,
    astuce: "🐭 Seulement si tu accroches ! Guette le Black Friday ou les anciens modèles." },
];

// Programme course-marche, en deux profils (onglets). 3 séances par semaine, avec 5 min de marche avant et après.
// titre / intro : s'affichent au-dessus du programme.
// seances : une entrée par semaine, qui contient les 3 séances de la semaine (toutes différentes pour ne pas s'ennuyer).
const STARTER_PROGRAMMES = [
  { id: "debutante", emoji: "🌱", onglet: "Je ne fais pas trop de sport",
    titre: "De 0 à 30 minutes en 8 semaines",
    intro: "3 séances par semaine, toutes différentes pour ne pas t'ennuyer, avec 5 min de marche avant et après. Une semaine trop dure ? Refais-la, ce n'est pas une course 😉",
    seances: [
      ["8 × (1 min de course + 2 min de marche)", "4 × (2 min de course + 3 min de marche)", "Plaisir : 8 min de course au total, comme tu le sens"],
      ["6 × (2 min de course + 2 min de marche)", "4 × (3 min de course + 2 min de marche)", "Plaisir : 12 min de course au total, comme tu le sens"],
      ["5 × (3 min de course + 2 min de marche)", "3 × (5 min de course + 2 min de marche)", "Plaisir : 15 min de course au total, comme tu le sens"],
      ["4 × (5 min de course + 2 min de marche)", "2 × (10 min de course + 3 min de marche)", "Plaisir : 20 min de course au total, comme tu le sens"],
      ["3 × (8 min de course + 2 min de marche)", "2 × (12 min de course + 3 min de marche)", "Plaisir : 24 min de course au total, comme tu le sens"],
      ["2 × (12 min de course + 2 min de marche)", "3 × (8 min de course + 1 min de marche)", "Plaisir : 24 min de course au total, comme tu le sens"],
      ["2 × (15 min de course + 1 min de marche)", "3 × (10 min de course + 1 min de marche)", "Plaisir : 30 min, avec 1 pause de marche maximum de course au total, comme tu le sens"],
      ["20 min de course sans t'arrêter", "25 min de course sans t'arrêter", "30 min de course sans t'arrêter 🎉"],
    ] },
  { id: "sportive", emoji: "💪", onglet: "Je fais déjà un autre sport",
    titre: "De 0 à 40 minutes en 6 semaines",
    intro: "Ton cardio est déjà là, mais tes tendons et tes os, eux, ne sont pas habitués aux impacts : c'est eux qu'il faut ménager. 3 séances différentes par semaine à allure « conversation », avec 5 min de marche avant et après. Garde ton sport habituel, mais évite une grosse séance de jambes la veille d'une sortie. Si tout va bien, tu peux sauter une semaine ; si ça tire, refais-la.",
    seances: [
      ["4 × (5 min de course + 1 min de marche)", "6 × (3 min de course + 1 min de marche)", "Plaisir : 20 min de course au total, comme tu le sens"],
      ["3 × (8 min de course + 1 min de marche)", "4 × (6 min de course + 1 min de marche)", "Plaisir : 24 min de course au total, comme tu le sens"],
      ["2 × (12 min de course + 1 min de marche)", "3 × (8 min de course + 1 min de marche)", "Plaisir : 25 min de course au total, comme tu le sens"],
      ["25 min de course sans t'arrêter", "2 × (15 min de course + 1 min de marche)", "Plaisir : 25 min de course au total, comme tu le sens"],
      ["30 min de course sans t'arrêter", "3 × (10 min de course + 1 min de marche)", "Plaisir : 30 min de course au total, comme tu le sens"],
      ["35 min de course sans t'arrêter", "30 min de course sans t'arrêter", "40 min de course sans t'arrêter 🎉"],
    ] },
];

const STARTER_REGLES = [
  { emoji: "🗣️", titre: "Cours en pouvant parler", texte: "Si tu ne peux plus dire une phrase, ralentis. Au début, presque toutes les sorties se font à cette allure « conversation »." },
  { emoji: "📅", titre: "3 sorties par semaine", texte: "C'est le bon rythme pour progresser. Laisse un jour de repos entre deux sorties au début." },
  { emoji: "🐢", titre: "Augmente tout doucement", texte: "Ton cœur progresse plus vite que tes tendons. Un repère : pas plus de 10 % de temps de course en plus d'une semaine à l'autre." },
  { emoji: "💪", titre: "Un peu de renfo", texte: "10 à 15 min de gainage, squats et mollets une ou deux fois par semaine, ça protège des blessures." },
];

const STARTER_STRESS = [
  { emoji: "🫶", titre: "Un peu de stress, c'est normal", texte: "Tout le monde stresse avant une première course, même les habitués. C'est ton corps qui se prépare : ça veut dire que ça compte pour toi." },
  { emoji: "🎯", titre: "Ton objectif : la finir, pas la gagner", texte: "Pour une première, finir en t'amusant, c'est déjà une énorme victoire. Pas de chrono à tenir, tu pourras t'en occuper à la deuxième." },
  { emoji: "🐢", titre: "Pars à ton rythme", texte: "L'erreur numéro 1, c'est de se laisser embarquer par la foule au départ. Garde ton allure de footing : tu auras de quoi accélérer à la fin." },
  { emoji: "🚶‍♀️", titre: "Marcher n'est pas interdit", texte: "Marcher un peu à un ravito ou dans une côte, ce n'est pas un échec. Beaucoup de gens font des pauses marche et finissent plus frais." },
  { emoji: "🧳", titre: "Prépare tout la veille", texte: "Dossard, tenue, chaussures déjà portées, montre chargée, gel et eau : pose tout sur une chaise. Moins de choses à gérer le matin, moins de stress.", lien: ["sac", "Voir le sac de la veille"] },
  { emoji: "🍝", titre: "Rien de nouveau le jour J", texte: "Pas de nouvelles chaussures, pas de nouveau gel, pas de nouveau petit-déj. Teste tout à l'entraînement avant." },
  { emoji: "⏰", titre: "Arrive en avance", texte: "Prévois 1 h à 1 h 30 avant le départ : retrait du dossard, consigne, toilettes (il y a souvent la queue), échauffement tranquille." },
  { emoji: "🌬️", titre: "Respire et fais redescendre la pression", texte: "Quelques grandes respirations lentes avant le départ, des épaules relâchées, un petit sourire : ça marche vraiment pour calmer le stress." },
  { emoji: "👯‍♀️", titre: "Cours avec une copine", texte: "S'inscrire à deux, c'est motivant, rassurant et ça rend la ligne d'arrivée encore plus belle. Si tu es seule, tu verras : l'ambiance fait tout." },
  { emoji: "🎉", titre: "Profite du moment", texte: "Souris aux supporters, tape dans les mains des enfants, regarde autour de toi. Tu ne feras ta première course qu'une fois !" },
];

const STARTER_ERREURS = [
  { emoji: "🚀", titre: "Partir trop vite", texte: "L'erreur numéro 1. Tu dois finir la séance en te disant que tu aurais pu en faire un peu plus." },
  { emoji: "🐭", titre: "Acheter des chaussures carbone à 250 €", texte: "Elles sont faites pour les courses rapides, pas pour débuter. Garde tes sous !" },
  { emoji: "🔄", titre: "Croire qu'il te faut plusieurs paires", texte: "Tout le monde sur Insta a 4 paires en rotation… mais si tu cours 2 ou 3 fois par semaine, une seule bonne paire suffit largement.", lien: ["rotation-info", "La rotation, à partir de quand ?"] },
  { emoji: "🩹", titre: "Courir avec une douleur qui empire", texte: "Une douleur qui augmente pendant la sortie, on s'arrête. Va voir la rubrique SOS." },
  { emoji: "📊", titre: "Se comparer aux autres sur Strava", texte: "Chacun son rythme. La seule personne à battre, c'est toi le mois dernier." },
  { emoji: "🏁", titre: "Viser un semi dans 6 semaines", texte: "Commence par un 5 ou un 10 km : c'est déjà top et ça laisse le temps au corps de s'habituer." },
];

const STARTER_APPLIS = [
  { nom: "Nike Run Club", texte: "Des courses guidées en audio, parfaites pour les premières sorties.", url: "https://www.nike.com/fr/nrc-app" },
  { nom: "Strava", texte: "Pour garder une trace de tes sorties et suivre les potes.", url: "https://www.strava.com/" },
];

/* ---------- Courir dans Paris : les cartes officielles de la Ville (open data) ---------- */
const PARIS_PRATIQUE = [
  { emoji: "🚰", nom: "Les fontaines à boire", texte: "Plus de 1 300 fontaines sur la carte de la Ville. Certaines sont coupées l'hiver à cause du gel : la carte indique celles qui marchent.", url: "https://opendata.paris.fr/explore/dataset/fontaines-a-boire/map/" },
  { emoji: "🚻", nom: "Les toilettes publiques", texte: "Environ 600 toilettes gratuites, la plupart ouvertes 24 h/24. La carte indique celles qui sont en service.", url: "https://opendata.paris.fr/explore/dataset/sanisettesparis/map/" },
];

/* ---------- Récup & fatigue ----------
   RECUP_PILIERS : ce qui fait vraiment récupérer. FATIGUE_SIGNES : les signaux pour lever le pied.
   FATIGUE_QUOI_FAIRE : la marche à suivre. */
const RECUP_PILIERS = [
  { emoji: "😴", titre: "Le sommeil", texte: "La récup n°1, loin devant tout le reste. Vise 7 à 9 h par nuit et encore un peu plus en grosse période d'entraînement. Une sieste de 20 min compte aussi !" },
  { emoji: "🍝", titre: "Manger assez", texte: "Dans les 1 à 2 h après une séance dure ou une sortie longue : des glucides pour refaire les réserves et des protéines pour réparer les muscles. Un vrai repas suffit, pas besoin de shaker." },
  { emoji: "💧", titre: "Boire", texte: "Recharge en eau après la séance, avec un peu de sel si tu as beaucoup transpiré. Le repère : des urines claires." },
  { emoji: "🛋️", titre: "Le jour off", texte: "Au moins un jour sans course par semaine. Ce n'est pas de la paresse : c'est le jour où tu progresses vraiment." },
  { emoji: "🌿", titre: "Le footing récup", texte: "Après une grosse séance, 30 min vraiment lentes, plus lentes que ton endurance habituelle. Si tu as envie d'accélérer, c'est que tu cours trop vite." },
  { emoji: "🧠", titre: "Le stress compte aussi", texte: "Une semaine chargée au boulot, une mauvaise nuit, un deuil : ton corps fait le total de toutes les fatigues. Les semaines difficiles, allège l'entraînement sans culpabiliser." },
];
const FATIGUE_SIGNES = [
  { emoji: "❤️", titre: "Ta FC au repos monte", texte: "Prends-la au réveil, au lit. Si elle est 5 à 10 battements au-dessus de d'habitude plusieurs jours de suite, ton corps n'a pas fini de récupérer." },
  { emoji: "🦵", titre: "Les jambes lourdes qui durent", texte: "Un lendemain de séance, c'est normal. Plus de 3 ou 4 jours, même en footing facile : c'est un signal." },
  { emoji: "🐌", titre: "Les allures qui baissent", texte: "Tu cours plus lentement pour le même effort, ou ton cœur monte plus haut pour la même allure, plusieurs séances d'affilée." },
  { emoji: "🌙", titre: "Le sommeil qui se dérègle", texte: "Paradoxalement, trop d'entraînement peut t'empêcher de bien dormir : endormissement difficile, réveils la nuit." },
  { emoji: "😶‍🌫️", titre: "Plus envie", texte: "Plus d'envie de courir, de l'irritabilité, de la déprime. La motivation est un vrai indicateur de fatigue, pas un manque de volonté." },
  { emoji: "🤧", titre: "Malade tout le temps", texte: "Les rhumes qui s'enchaînent, les petites blessures qui ne guérissent pas : ton corps est à court de ressources." },
];
const FATIGUE_QUOI_FAIRE = [
  { emoji: "1️⃣", titre: "Un ou deux signes ?", texte: "Remplace la prochaine séance dure par un footing facile ou un jour off et dors plus. Souvent, 2 ou 3 jours suffisent." },
  { emoji: "2️⃣", titre: "Ça dure plus d'une semaine ?", texte: "Fais une vraie semaine allégée : moitié moins de volume, aucune séance intense. Puis reprends doucement." },
  { emoji: "3️⃣", titre: "Plusieurs semaines sans amélioration ?", texte: "Arrête les séances dures et va voir un médecin. Un bilan sanguin (fer, ferritine, vitamine D…) peut expliquer beaucoup de choses." },
];
const RED_S = "Tes règles deviennent irrégulières ou disparaissent ? Ce n'est jamais « normal pour une sportive ». C'est souvent le signe que tu ne manges pas assez pour ce que tu dépenses (on appelle ça le RED-S). Ça fragilise les os (fractures de fatigue) et ça bloque la progression. Parle-en à ton médecin ou à un·e gynéco et pense à manger plus, surtout autour des séances.";

/* ---------- Construire sa prépa ----------
   PREPA_PHASES : les blocs d'une prépa, dans l'ordre. PREPA_DUREES : combien de semaines selon la course.
   PREPA_IMPREVUS : quoi faire quand la vraie vie s'en mêle. */
const PREPA_PHASES = [
  { titre: "Le foncier", duree: "4 à 6 semaines", texte: "On construit le moteur : beaucoup d'endurance facile, une sortie longue qui s'allonge, des côtes et un peu de VMA courte. Le volume monte petit à petit." },
  { titre: "Le spécifique", duree: "4 à 8 semaines", texte: "On travaille l'allure de la course visée : du seuil, des blocs à allure 10 km, semi ou marathon. Le volume se stabilise, les séances deviennent plus précises." },
  { titre: "L'affûtage", duree: "1 à 3 semaines", texte: "On baisse le volume de 30 à 50 % en gardant un peu d'intensité (courtes accélérations à allure course). Tu dois arriver au départ fraîche, avec des jambes qui piaffent." },
  { titre: "La course… puis la récup", duree: "1 à 3 semaines", texte: "Après la course, quelques jours sans courir puis du footing facile. On ne repart pas tout de suite dans une nouvelle prépa." },
];
const PREPA_DUREES = [
  { emoji: "⚡", nom: "5 et 10 km", couleur: "coral", semaines: "8 à 10 semaines", texte: "Avec une base de 3 sorties par semaine et 30 à 40 min de course facile." },
  { emoji: "🏅", nom: "Semi-marathon", couleur: "yellow", semaines: "10 à 12 semaines", texte: "Avec une base de 3 à 4 sorties par semaine et une sortie longue d'au moins 1 h." },
  { emoji: "🏃‍♀️", nom: "Marathon", couleur: "mint", semaines: "12 à 16 semaines", texte: "Avec au moins 6 mois à 1 an de course régulière derrière toi et un semi déjà couru idéalement." },
];
const PREPA_IMPREVUS = [
  { emoji: "🙈", titre: "J'ai raté une séance", texte: "On ne la rattrape pas ! Tu reprends le plan là où il en est. Ne colle jamais deux séances dures l'une après l'autre pour « compenser »." },
  { emoji: "🤒", titre: "Je suis malade", texte: "La règle du cou : un petit rhume au-dessus du cou, un footing léger est possible si tu te sens bien. Fièvre, courbatures, toux grasse ou mal de ventre : repos total, sans discussion." },
  { emoji: "📉", titre: "Le plan est trop dur", texte: "Si tu n'arrives pas à tenir les allures plusieurs séances de suite, ce n'est pas toi le problème, c'est le plan (ou ta VMA de référence). Baisse les allures ou recule d'une semaine." },
  { emoji: "🗓️", titre: "La vie prend toute la place", texte: "Une semaine sans pouvoir courir ? Garde juste la sortie longue et une séance de qualité. C'est mieux que rien et ça suffit à garder la forme." },
];

/* ---------- Les sports complémentaires (quand on est blessée) ----------
   ratio : [min, max] minutes de l'activité pour faire le même « travail cardio » qu'1 minute de course facile.
   C'est un ordre de grandeur pour garder le moteur, pas une vraie équivalence (aucun sport ne remplace les impacts de la course).
   ok : pour quelles blessures c'est souvent possible ; attention : quand se méfier. */
const ALTERNATIVES = [
  { emoji: "🔄", nom: "L'elliptique", ratio: [1, 1.2], texte: "Le geste ressemble beaucoup à la course, sans les chocs. Facile à trouver dans toutes les salles.",
    astuce: "Mets de la résistance : sans résistance, on mouline vite sans vraiment travailler.",
    ok: "Périostite, douleurs de genou légères, reprise après une fracture de fatigue", attention: "Tendinite d'Achille et fasciite plantaire (le pied pousse beaucoup)" },
  { emoji: "🚴‍♀️", nom: "Le vélo (route ou appart)", ratio: [1.5, 2], texte: "Super pour le cardio et les cuisses. Les jambes ne portent pas ton poids, donc il en faut plus pour le même effet.",
    astuce: "Pour une sortie longue de 1 h, prévois 1 h 30 à 2 h de vélo. Pour le fractionné, garde la même structure et cherche le même essoufflement.",
    ok: "Périostite, fracture de fatigue du pied ou du tibia, fasciite plantaire", attention: "Syndrome de l'essuie-glace (TFL) et douleurs à l'avant du genou : règle bien la hauteur de selle" },
  { emoji: "🚣‍♀️", nom: "Le rameur", ratio: [1, 1.3], texte: "Il fait travailler tout le corps et monte bien le cardio. Idéal pour les séances courtes et intenses.",
    astuce: "La poussée vient des jambes, puis le dos, puis les bras. Sans technique, c'est le dos qui trinque.",
    ok: "Blessures du pied et de la cheville", attention: "Douleurs lombaires, genou douloureux en flexion" },
  { emoji: "🏊‍♀️", nom: "La natation", ratio: [1.5, 2], texte: "Zéro impact et un vrai repos pour les jambes. Mais ça dépend beaucoup de ta technique : si tu nages mal, tu t'épuises sans travailler le cardio.",
    astuce: "Le crawl avec un pull-buoy (le flotteur entre les cuisses) laisse les jambes complètement au repos.",
    ok: "Toutes les blessures des jambes", attention: "Évite la brasse si tu as mal au genou ou à la hanche" },
  { emoji: "⛰️", nom: "La marche en côte (ou tapis incliné)", ratio: [1.2, 1.5], texte: "Marcher vite sur un tapis incliné à 10-15 % : ça monte le cardio sans les chocs de la course. Parfait pour une reprise.",
    astuce: "Ne te tiens pas aux barres du tapis, sinon ça ne sert presque à rien.",
    ok: "Reprise après une périostite ou une fracture de fatigue", attention: "Tendinite d'Achille et mollets (la pente les étire beaucoup)" },
];
const ALTERNATIVES_REGLES = [
  { emoji: "🚦", titre: "La règle d'or", texte: "Aucune douleur pendant et rien de pire le lendemain. Si ça fait mal, ce n'est pas le bon sport pour cette blessure, change." },
  { emoji: "🩺", titre: "Demande à ton kiné", texte: "C'est lui ou ton médecin qui sait ce que ta blessure supporte." },
  { emoji: "🎯", titre: "Garde ta semaine", texte: "Remplace séance par séance : ton fractionné devient un fractionné sur vélo, ta sortie longue une longue sortie à vélo. Tu gardes le rythme et le moral." },
  { emoji: "🧘‍♀️", titre: "Et le renfo continue", texte: "Tout ce qui ne fait pas mal reste permis : gainage, haut du corps et souvent même le renfo de la zone blessée (c'est même lui qui la soigne)." },
];

/* ---------- La piste d'athlé (onglet Je débute) ---------- */
const PISTE_INFOS = [
  { emoji: "📏", titre: "Un tour = 400 m", texte: "Mais seulement dans le couloir 1, celui de la corde (à l'intérieur). Chaque couloir vers l'extérieur ajoute environ 7,5 m par tour : au couloir 8, un tour fait presque 453 m !" },
  { emoji: "↩️", titre: "On tourne à gauche", texte: "Sur toutes les pistes du monde, on court dans le sens inverse des aiguilles d'une montre. La corde est toujours à ta gauche." },
  { emoji: "📍", titre: "Les repères", texte: "La ligne d'arrivée sert de départ pour compter tes tours. Les lignes droites font environ 100 m et les virages aussi : parfait pour faire des 200 m ou des 100 m." },
  { emoji: "⌚", titre: "Et ta montre ?", texte: "Le GPS se perd dans les virages et te donne souvent trop de distance. Sur la piste, fais confiance aux tours et utilise le mode « piste » de ta montre si elle en a un." },
];
const PISTE_REGLES = [
  { emoji: "🏎️", titre: "Les couloirs intérieurs, pour aller vite", texte: "Les couloirs 1 et 2 sont pour celles et ceux qui font leurs fractions. Tu t'échauffes ou tu récupères ? Va dans les couloirs extérieurs." },
  { emoji: "🛑", titre: "Ne t'arrête jamais dans le couloir 1", texte: "Fin de ta fraction ? Continue quelques mètres et décale-toi vers l'extérieur avant de ralentir, en regardant derrière toi. Quelqu'un arrive peut-être à fond." },
  { emoji: "👀", titre: "Regarde avant de traverser", texte: "Comme une route : on regarde à gauche (d'où arrivent les coureurs) avant de traverser la piste. Et on ne stationne pas dessus pour discuter." },
  { emoji: "🤝", titre: "Les clubs sont prioritaires", texte: "Pendant leurs créneaux, les clubs ont souvent la priorité sur les couloirs intérieurs. Pour être tranquille, vise les heures creuses (midi, ou tôt le matin)." },
];
const PISTE_PARIS = "À Paris, certains stades municipaux ont des créneaux en accès libre et gratuits pour les particuliers. Cherche le nom du stade le plus proche de chez toi sur paris.fr pour connaître ses horaires.";

/* ---------- Les univers du site ----------
   Chaque univers = une tuile sur l'accueil et une page à part.
   rubriques : [id de la rubrique ou du sous-titre, nom de l'onglet], dans l'ordre d'affichage.
   Les rubriques qui ne sont dans aucun univers restent sur l'accueil (objectifs, chronos, histoire).
   anciens (facultatif) : d'anciennes adresses (#allures…) qui redirigent vers cet univers. */
const UNIVERS = [
  { id: "debuter", emoji: "🌱", nom: "Je débute", texte: "Le kit, un programme de 0 à 30 minutes, les règles de la piste et le glossaire pour te lancer", couleur: "t-yellow",
    rubriques: [["starter", "Les essentiels"], ["piste", "La piste"], ["glossaire", "Le glossaire"]] },
  { id: "entrainement", emoji: "🧭", nom: "Je planifie", texte: "Les grands principes, construire sa prépa, les plans, ta semaine type et la règle des 10 %", couleur: "t-coral",
    rubriques: [["principes", "Les principes"], ["prepa", "Construire sa prépa"], ["plans", "Plans & applis"], ["plannings", "Semaine type"], ["progression", "Règle des 10 %"], ["coach", "Prendre un coach"]] },
  // anciens : d'anciens liens (ex. partagés en story) qui mènent toujours ici
  { id: "mes-seances", anciens: ["allures"], emoji: "⚡", nom: "Allures & séances", texte: "Tes allures VMA, les séances types, l'échauffement, la technique et tes zones cardio", couleur: "t-orange",
    rubriques: [["vma", "Calculateur d'allures"], ["predict", "Prédicteur"], ["seances", "Séances types"], ["echauffement", "Échauffement"], ["technique", "Technique"], ["cardio", "Zones cardio"], ["montre", "Ta montre"]] },
  { id: "course", emoji: "🏁", nom: "Jour de course", texte: "Les temps de passage, la nutrition, le calcul des glucides, le mental et la stratégie et le sac de la veille", couleur: "t-lime",
    rubriques: [["passage", "Temps de passage"], ["nutrition", "Nutrition"], ["glucides", "Calcul glucides"], ["mental", "Mental & stratégie"], ["sac", "Sac de la veille"]] },
  { id: "sante", emoji: "🩹", nom: "Santé & récup", texte: "SOS blessure, la récup et ce qui marche vraiment, les compléments utiles (ou pas) et les sports pour continuer sans courir", couleur: "t-mint",
    rubriques: [["sos", "SOS blessure"], ["recup", "Récup & fatigue"], ["science-recup", "Ce qui marche"], ["science", "Compléments"], ["alternatives", "Sans courir"]] },
  { id: "bons-plans", emoji: "🐭", nom: "Matos & bons plans", texte: "Mes favoris, le comparateur de gels et électrolytes, mes codes et mes astuces pour payer moins", couleur: "t-lilac",
    rubriques: [["matos", "Mes favoris"], ["gels", "Comparateur gels"], ["reducs", "Réductions"]] },
  { id: "paris", emoji: "📍", nom: "Bouger à Paris", texte: "Mes cours de sport préférés, les fontaines et les toilettes", couleur: "t-sky",
    rubriques: [["cours", "Cours de sport"], ["paris-pratique", "Eau & toilettes"]] },
];

/* ---------- Liens rapides (en haut de l'accueil) ----------
   Pratique pour tes stories : « le calculateur est sur mon site ».
   ancre : l'endroit où le lien emmène (ex. "glucides", "vma", "sac", "reducs", "gels", "plannings", "progression", "predict", "cooper", "sos", "matos").
   Pour retirer un lien, supprime sa ligne. */
const LIENS_RAPIDES = [
  { emoji: "⚡", nom: "Calculateur d'allures", ancre: "vma" },
  { emoji: "🧮", nom: "Calcul des glucides", ancre: "glucides" },
  { emoji: "⏱️", nom: "Calcul des temps de passage", ancre: "passage" },
  { emoji: "🧪", nom: "Comparateur de gels et électrolytes", ancre: "gels" },
  { emoji: "👟", nom: "Mes favoris", ancre: "matos" },
  { emoji: "🗓️", nom: "Plans d'entraînement", ancre: "plans" },
];

/* ---------- Mes playlists Spotify ----------
   lien : colle le lien de partage Spotify de la playlist
   (dans Spotify : ⋯ > Partager > Copier le lien, par ex. "https://open.spotify.com/playlist/37i9dQZF1DX...").
   Tant que le lien est vide, la carte affiche « Bientôt ». */
const PLAYLISTS = [
  { emoji: "🔥", nom: "Fractionné", pour: "Pour les séances de VMA et de seuil", lien: "https://open.spotify.com/playlist/7kI6KbnVOe90BRENhZCuQI" },
  { emoji: "💪", nom: "Se motiver", pour: "Quand il faut se bouger pour aller courir", lien: "https://open.spotify.com/playlist/2Qn7058ygXSUc2Cnv0pupC" },
  { emoji: "🏆", nom: "Spécial PR", pour: "Pour aller chercher un record", lien: "https://open.spotify.com/playlist/4r73iu7RXTJjQ8d99oQyUG" },
];

/* ---------- Mentions légales (bas de page) ----------
   Un paragraphe par ligne. Si tu changes d'hébergeur (nom de domaine, autre service), mets à jour la ligne « Hébergement ». */
const MENTIONS_LEGALES = [
  "<b>Éditrice</b> : Blanche (@blanche.tde), site personnel et non professionnel. Pour me contacter : un message sur Instagram.",
  "<b>Hébergement</b> : GitHub Pages, GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.",
  "<b>Partenariats</b> : les codes promo de la rubrique Réductions viennent de collaborations commerciales avec les marques. Les autres liens ne sont pas sponsorisés.",
  "<b>Statistiques</b> : je compte les visites avec GoatCounter, sans cookies et sans collecter de données personnelles.",
  "<b>Droits d'auteur</b> : © 2026 Blanche (@blanche.tde), tous droits réservés. Les textes, la mise en page, le code et la sélection de contenus de ce site sont protégés : toute reproduction sans mon accord écrit est interdite. Les photos de produits et les noms de marques appartiennent à leurs propriétaires.",
  "<b>Santé</b> : les conseils du site sont des repères tirés de mon expérience et de mes lectures, pas un avis médical. En cas de douleur ou de doute, consulte un·e professionnel·le de santé.",
];
