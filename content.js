/* =========================================================
   CONTENU DU SITE
   ========================================================= */

const SITE = {
  prenom: "Blanche",
  insta: "blanche.tde",
  accroche: "Toutes mes astuces de sport et mes bons plans de gros rat : je ne laisse jamais passer une occasion d'économiser.",
  photo: "photos/profil.jpg",
  sports: ["🏃‍♀️ Course", "🔥 Hyrox", "🚲 Vélo", "🏅 Duathlon"],
  palette: "bonbon", // autres choix : lavande, myrtille, pistache, abricot, rose, sunset, matcha, ocean, pop
};

/* ---------- Plans d'entraînement gratuits ---------- */
const PLANS_GRATUITS = [
  {
    nom: "Decathlon Coach", type: "Appli + site", sport: "Course / multi",
    desc: "100 % gratuit : des plans du 5 km au marathon, du débutant à l'expert, et aussi VMA, reprise, tapis ou trail.",
    auteur: "Philippe Propage", auteurBio: "10 ans en équipe de France de trail, de 2009 à 2019.",
    lien: "https://www.decathloncoach.com/fr/home/coaching/programs/sport", avis: "",
  },
  {
    nom: "Time To", type: "Site", sport: "Course",
    desc: "Des plans par objectif de chrono, notamment pour le marathon (de 3h00 à 4h30) et un plan « finisher » de 16 semaines pour un premier marathon.",
    auteur: "Olivier Gaillard", auteurBio: "Entraîneur diplômé de la FFA et coureur à 1h09 au semi et 2h32 au marathon.",
    lien: "https://www.timeto.com/fr/je-me-prepare", avis: "",
  },
];

/* ---------- Les applis de plans d'entraînement ----------
   prix : ce qu'on affiche dans l'étiquette (ex. "Gratuit", "Payant"). avis : ton avis (facultatif). */
const APPLIS_PLANS = [
  { nom: "Kotcha", prix: "1 mois gratuit avec mon code BLANCHOU", texte: "Appli française de coaching, cofondée par Kilian Jornet et Eliud Kipchoge : un plan du 10 km au marathon et au trail, qui se réajuste si tu rates une séance.", url: "https://www.kotcha.com/fr", avis: "" },
  { nom: "Garmin Coach", prix: "Gratuit avec une Garmin", texte: "Des plans du 5 km au semi qui s'ajustent à tes séances, directement dans Garmin Connect et sur ta montre.", url: "https://www.garmin.com/fr-FR/garmin-coach/", avis: "" },
  { nom: "COROS", prix: "Gratuit avec une COROS", texte: "Des plans tout faits à charger dans l'appli COROS, qui envoie chaque séance sur ta montre.", url: "https://www.coros.com/", avis: "" },
  { nom: "Polar", prix: "Gratuit avec une Polar", texte: "Le programme de course de Polar Flow construit un plan selon ton objectif et ta date de course.", url: "https://www.polar.com/fr/", avis: "" },
  { nom: "Campus Coach", prix: "Payant", texte: "Appli française : un plan personnalisé qui s'adapte à tes résultats, avec des séances guidées.", url: "https://www.campus.coach/", avis: "" },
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
];

const ASTUCES_REDUC = [
  { emoji: "🏢", titre: "Ton CE (ou CSE)", texte: "Regarde la plateforme de ton comité d'entreprise : réductions sur les marques de sport, billets, abonnements de salle et parfois même les dossards." },
  { emoji: "🎓", titre: "Si t'es étudiant·e", texte: "Inscris-toi sur Student Beans et UNiDAYS : beaucoup de marques de running y ont des codes étudiants.", liens: [["Student Beans", "https://www.studentbeans.com/fr"], ["UNiDAYS", "https://www.myunidays.com/FR/fr-FR"]] },
  { emoji: "🎟️", titre: "Les cours d'essai", texte: "Presque toutes les salles offrent un premier cours gratuit ou à prix réduit." },
  { emoji: "💳", titre: "Les cartes de fidélité et les newsletters", texte: "Gratuites dans la plupart des enseignes sport : points, offres d'anniversaire, ventes privées. Et en t'inscrivant à la newsletter, tu as souvent une réduction sur ta première commande." },
  { emoji: "👟", titre: "Prendre l'ancien modèle", texte: "Quand une nouvelle version sort, la précédente baisse souvent de 30 à 40 %. Et elle est quasi identique." },
  { emoji: "♻️", titre: "La seconde main", texte: "Vinted et les rayons « seconde vie » des magasins de sport, parfaits pour le textile et le vélo." },
  { emoji: "🔎", titre: "Joko ou Coupert pour les codes promo", texte: "Des applis et extensions gratuites qui cherchent les codes promo pour toi au moment de payer, et te reversent un peu de cashback.", liens: [["Joko", "https://www.joko.com/"], ["Coupert", "https://www.coupert.com/"]] },
];

/* ---------- Mes cours préférés à Paris ---------- */
const COURS_PARIS = [
  {
    salle: "Chez Simone", type: "Hyrox, Pilates & Yoga ", quartier: "", prix: "", note: 0,
    cours: [{ nom: "Hyrox", note: 5, avis: "" },
            { nom: "Adrenaline", note: 5, avis: "" }
           ],
    coachs: ["Pierre", "Vincent"],
    monAvis: "Des cours intenses comme on aime ! Les profs te corrigent, accueillent super bien les nouveaux et sont hyper sympas.",
    lien: "https://chezsimone.fr/",
  },
  {
    salle: "Episod", type: "Cycling, Bootcamp & Reformer", quartier: "", prix: "", note: 0,
    cours: [
      { nom: "Cycling", note: 5, avis: "" },
      { nom: "Athletic Hyrox / Training", note: 5, avis: "" },
      { nom: "Bootcamp", note: 3, avis: "Trop court à mon goût" },
    ],
    coachs: [],
    monAvis: "",
    lien: "https://www.episod.com/",
  },
];

/* ---------- Mon matos ----------*/
const MATOS = [
  { cat: "Chaussures", nom: "ASICS Superblast 3", usage: "Sorties longues", pourquoi: "", prix: "", photo: "photos/asicssuperblast3.webp", lien: "#" },
  { cat: "Chaussures", nom: "Saucony Endorphin Azura", usage: "Fractionné et seuil", pourquoi: "", prix: "", photo: "photos/sauconyazura.jpeg", lien: "#" },
  { cat: "Chaussures", nom: "adidas Adizero Adios Pro 4", usage: "Les jours de course", pourquoi: "", prix: "", photo: "photos/adidasadiospro4.jpg", lien: "#" },
  { cat: "Mon short préféré", nom: "On Performance Tights Shorts", usage: "", pourquoi: "", prix: "", photo: "photos/onshorts.avif", lien: "#" },
  { cat: "Ma brassière préférée", nom: "Brassière Hoka Race Day", usage: "", pourquoi: "", prix: "", photo: "photos/hokabrassiere.webp", lien: "#" },
];

/* ---------- Ma nutrition préférée ----------
   pourquoi, photo et lien sont facultatifs (photo : "photos/xxx.jpg"). */
const NUTRITION_FAV = [
  { type: "Électrolytes", emoji: "💧", marque: "60 pourcent", nom: "Électrolytes citron", pourquoi: "", photo: "photos/60pourcent.webp", lien: "#" },
  { type: "Gel", emoji: "⚡", marque: "TA Energy", nom: "Gel Salted Raspberry", pourquoi: "", photo: "photos/geltasaltedrasberry.avif", lien: "#" },
  { type: "Gommes", emoji: "🍬", marque: "TA Energy", nom: "Gommes Citron Margarita", pourquoi: "", photo: "photos/tagommes.avif", lien: "#" },
];

/* ---------- Compètes & chronos ----------
   Elles alimentent le graphique de progression (allure au km).
   iso : AAAA-MM-JJ · km : distance en km (laisse vide pour le triathlon, qui s'affiche à part)
   chrono : "39'38\"" ou "1h29'49\"" · souvenir : facultatif. */
const COMPETES = [
  { iso: "2026-11-29", date: "29 nov. 2026", nom: "10 km", km: 10, sport: "Course", chrono: "39'38\"", souvenir: "Record sur 10 km !" },
  { iso: "2026-10-18", date: "18 oct. 2026", nom: "Semi de Vincennes", km: 21.0975, sport: "Course", chrono: "1h29'49\"", souvenir: "Record sur semi !" },
  { iso: "2026-09-20", date: "20 sept. 2026", nom: "10 km Mémo Run", km: 10, sport: "Course", chrono: "40'55\"", souvenir: "" },
  { iso: "2026-07-05", date: "5 juillet 2026", nom: "10 km France des Îles", km: 10, sport: "Course", chrono: "41'28\"", souvenir: "" },
  { iso: "2026-02-08", date: "8 février 2026", nom: "10 km de Vincennes", km: 10, sport: "Course", chrono: "44'38\"", souvenir: "" },
  { iso: "2025-06-22", date: "22 juin 2025", nom: "Triathlon M", km: 0, sport: "Triathlon", chrono: "3h00'03\"", souvenir: "" },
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
  { nom: "10 km de Montmartre", date: "2027-01-24", sport: "Course", avec: "Kotcha", objectif: "", debutPrepa: "2026-12-07" },
  { nom: "10 km du Bois de Vincennes", date: "2027-01-31", sport: "Course", avec: "", objectif: "", debutPrepa: "2026-12-07" },
  { nom: "Semi de la RATP", date: "2027-03-14", sport: "Course", avec: "", objectif: "", debutPrepa: "2026-12-07" },
  { nom: "Marathon de Paris", date: "2027-04-04", sport: "Course", avec: "", objectif: "", debutPrepa: "2026-12-07", aConfirmer: true },
];

/* ---------- Allures selon la VMA ----------
   min / max : pourcentage de la VMA. Tu peux ajuster les fourchettes. */
const ALLURES_VMA = [
  { nom: "VMA", emoji: "🚀", min: 100, max: 100, couleur: "coral", usage: "Fractionné court : 30/30, 200 m, 400 m" },
  { nom: "5 km", emoji: "🔥", min: 92, max: 95, couleur: "orange", usage: "Fractionné long : 800 m, 1 000 m" },
  { nom: "10 km", emoji: "⚡", min: 88, max: 92, couleur: "yellow", usage: "1 000 à 2 000 m, allure course 10 km" },
  { nom: "SV2 · seuil", emoji: "🎯", min: 85, max: 90, couleur: "pink", usage: "Blocs de 5 à 15 min « difficile mais tenable »" },
  { nom: "Semi", emoji: "🏅", min: 80, max: 85, couleur: "lilac", usage: "Blocs de 15 à 30 min, allure course semi" },
  { nom: "Marathon", emoji: "🏃‍♀️", min: 75, max: 80, couleur: "sky", usage: "Blocs longs dans les sorties longues" },
  { nom: "SV1 · endurance", emoji: "🌿", min: 65, max: 75, couleur: "mint", usage: "Footings et sorties longues, tu peux parler" },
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
    video: "#",
  },
  {
    nom: "Syndrome de l'essuie-glace", aka: "bandelette ilio-tibiale", emoji: "🦿",
    symptomes: "Douleur sur l'extérieur du genou, qui arrive souvent après un certain nombre de kilomètres et empire en descente.",
    quoiFaire: ["Réduire les sorties longues et les descentes", "Raccourcir un peu ta foulée", "Le rouleau peut soulager, mais il ne « détend » pas la bandelette"],
    renfo: ["Abductions de hanche couchée sur le côté", "Pont fessier sur une jambe", "Marche latérale avec élastique (monster walk)"],
    attention: "",
    video: "#",
  },
  {
    nom: "Tendinite d'Achille", aka: "tendinopathie achilléenne", emoji: "🦶",
    symptomes: "Douleur et raideur du tendon à l'arrière de la cheville, surtout le matin au réveil ou au début de l'effort.",
    quoiFaire: ["Diminuer le fractionné, les côtes et la vitesse", "Éviter les chaussures trop plates pendant la phase douloureuse", "Ne pas tout arrêter : le tendon a besoin d'être chargé progressivement"],
    renfo: ["Montées sur pointes lentes (3 secondes en montée, 3 en descente)", "Descentes sur une marche, talon dans le vide", "Progressivement avec du poids"],
    attention: "Douleur brutale avec un « clac » dans le mollet ou le tendon : consulte rapidement.",
    video: "#",
  },
  {
    nom: "Aponévrosite plantaire", aka: "douleur sous le talon", emoji: "👣",
    symptomes: "Douleur sous le talon, typique aux premiers pas du matin, qui s'atténue en marchant.",
    quoiFaire: ["Limiter la marche pieds nus sur sol dur", "Rouler une balle sous la voûte plantaire", "Vérifier tes chaussures"],
    renfo: ["Montées sur pointes avec les orteils relevés sur une serviette roulée", "Renfo des muscles du pied", "Étirements des mollets"],
    attention: "",
    video: "#",
  },
  {
    nom: "Syndrome rotulien", aka: "douleur devant le genou", emoji: "🔩",
    symptomes: "Douleur autour ou derrière la rotule, en descente, dans les escaliers ou après être resté assise longtemps.",
    quoiFaire: ["Éviter temporairement les descentes et les squats profonds", "Réduire le volume plutôt que tout arrêter"],
    renfo: ["Chaise contre le mur (isométrie)", "Renfo des fessiers (pont, abductions)", "Squats partiels, de plus en plus profonds"],
    attention: "",
    video: "#",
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
    conseil: "Fais une prise de sang avant de te supplémenter, et parles-en à ton médecin.",
    etudes: [{ titre: "IOC consensus statement: dietary supplements and the high-performance athlete", ref: "Maughan et al., 2018, BJSM" }],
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
    resume: "Le meilleur outil de récup, et il est gratuit ! Mal dormir diminue la performance et augmente le risque de blessure.",
    conseil: "On entend souvent 7 à 9 h, mais le bon chiffre dépend de chacun. Garde des horaires réguliers, et une sieste courte peut aider les jours chargés.",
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
  { dist: "10 km", texte: "Rien à manger pendant. Un petit-déjeuner léger 2 à 3 h avant, et c'est parti." },
  { dist: "Semi", texte: "Un gel ou une compote vers la mi-course si tu cours plus d'1 h 30, plus quelques gorgées aux ravitos." },
  { dist: "Marathon", texte: "Une prise toutes les 30 à 40 min dès la 30e-45e minute, avec de l'eau à chaque ravito." },
];

// Les alternatives pas chères aux gels. Valeurs approximatives.
const NUTRITION_RATZ = [
  { emoji: "🍎", nom: "Pompote", glucides: "environ 12 à 15 g la gourde", astuce: "🐭 Le classique Master Ratz : se trouve partout, se boit facilement, et coûte bien moins cher qu'un gel." },
  { emoji: "🌴", nom: "Dattes", glucides: "environ 15 à 18 g la grosse datte", astuce: "Parfaites pour les sorties longues à allure tranquille, moins pratiques à fond." },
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
  { marque: "Decathlon", pays: "🇫🇷", paysNom: "France", nom: "Energy Gel+ citron", ratioGF: "2:1", sources: "sirop de glucose, miel", potassium: 300, magnesium: 56, type: "gel", format: "gel 46 g", glucides: 30, sodium: 70, cafeine: 0, kcal: 118, prix: 1.40,
    prixNote: "lot de 50 à 69,99 € chez Decathlon Pro, déc. 2026 (prix unitaire calculé ; environ 2 € à l'unité par 6)",
    url: "https://www.decathlonpro.fr/nrj-gel-ld-50-id-8882839.html",
    note: "Pensé pour les efforts de plus de 3 h, avec un mélange glucose-fructose." },
  { marque: "Isostar", pays: "🇨🇭", paysNom: "Suisse", nom: "Energy Gel Neutral", cache: true, type: "gel", format: "gel 35 g", glucides: 24.5, sodium: 3.5, cafeine: 0, kcal: 98, prix: 2.25,
    prixNote: "2,25 € l'unité chez i-run (indisponible lors du relevé), déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/Isostar_m170/Isostar-Energy-Gel-Neutral-35g_Isostar_fiche_72220.html",
    note: "Goût neutre, valeurs calculées à partir de la fiche pour 100 g." },
  { marque: "Overstims", pays: "🇫🇷", paysNom: "France", nom: "Gel Antioxydant fruits rouges", melange: true, sources: "sirop de glucose, fructose, un peu de maltodextrine", potassium: null, magnesium: 61, type: "gel", format: "gel 34 g", glucides: 26, sodium: 68, cafeine: 0, kcal: 102, prix: 2.50,
    prixNote: "2,50 € l'unité chez i-run, déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/OVERSTIMS_m287/OVERSTIMS-Gel-Antioxydant-Fruits-Rouges_OVERSTIMS_fiche_137356.html",
    note: "Marque française, enrichi en vitamines et magnésium." },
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
    melange: true, sources: "maltodextrine, sirop de glucose, saccharose (surtout du glucose)", potassium: 25, magnesium: 25,
    prixNote: "2,50 € l'unité chez i-run (2,90 € chez Hardloop), déc. 2026",
    url: "https://www.i-run.fr/dietetique/Gels_c1079/Ta-Energy_m372/Ta-Energy-Energie-Gel-Citron-Citron-Vert_Ta-Energy_fiche_129606.html",
    note: "Gel liquide avec BCAA et électrolytes. Existe en version cola avec 50 mg de caféine." },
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
    prixNote: "tube de 20 à 6,99 € chez Decathlon Pro, déc. 2026",
    url: "https://www.decathlonpro.fr/boisson-electrolytes-sans-sucre-tablettes-effervescentes-citron-20x4gr-id-965988.html",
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
];

/* ---------- À propos ---------- */
/* Idées pour plus tard : comment tu as commencé à courir, pourquoi l'Hyrox et le cycling,
   ce que le sport t'apporte, ton prochain objectif, et pourquoi « Master Ratz ».
   Un paragraphe par ligne entre guillemets. */
const A_PROPOS = [
  "TODO",
];

/* ---------- Plannings d'entraînement ----------
   Pour chaque spé et chaque niveau : séances classées de la PLUS à la MOINS importante.
   Avec 3 séances par semaine, ce sont les 3 premières qui sont utilisées.
   ordre : place dans la semaine (petit = début de semaine, grand = week-end).
   genre : facile | intense | long | renfo | cross | repos */
const PLANNINGS = {
  course: {
    label: "Course", emoji: "🏃‍♀️",
    debutant: [
      { titre: "Footing facile", detail: "30 min en aisance respiratoire, tu dois pouvoir parler.", genre: "facile", ordre: 2 },
      { titre: "Sortie longue", detail: "45 à 60 min tout doux. Marcher un peu, c'est autorisé !", genre: "long", ordre: 9 },
      { titre: "Fractionné court", detail: "15 min d'échauffement, 8 × (1 min vite / 1 min trot), 10 min retour au calme.", genre: "intense", ordre: 4 },
      { titre: "Renfo", detail: "30 min de gainage, squats, fentes et mollets.", genre: "renfo", ordre: 5 },
      { titre: "Cours de cycling", detail: "45 min pour le cardio sans les chocs.", genre: "cross", ordre: 7 },
      { titre: "Footing + lignes droites", detail: "30 min facile puis 5 accélérations de 80 m.", genre: "facile", ordre: 1 },
    ],
    confirme: [
      { titre: "Seuil", detail: "20 min d'échauffement, 3 × 10 min au seuil (récup 2 min), 10 min retour au calme.", genre: "intense", ordre: 2 },
      { titre: "Sortie longue", detail: "1h20 à 1h40 en endurance, avec les 20 dernières minutes à allure course.", genre: "long", ordre: 9 },
      { titre: "VMA", detail: "20 min d'échauffement, 10 × 400 m (récup 1 min 15), retour au calme.", genre: "intense", ordre: 4 },
      { titre: "Footing endurance", detail: "45 à 50 min facile.", genre: "facile", ordre: 3 },
      { titre: "Renfo / PPG", detail: "40 min : pliométrie, gainage, chaîne postérieure.", genre: "renfo", ordre: 5 },
      { titre: "Footing récup", detail: "35 min très lent, tu dois pouvoir parler.", genre: "facile", ordre: 7 },
    ],
  },
  hyrox: {
    label: "Hyrox", emoji: "🔥",
    debutant: [
      { titre: "Cours d'Hyrox", detail: "Découvrir les stations : SkiErg, sled, burpees, rameur, wall balls...", genre: "intense", ordre: 2 },
      { titre: "Footing facile", detail: "30 à 40 min pour construire la base cardio.", genre: "facile", ordre: 4 },
      { titre: "Muscu full body", detail: "Squats, soulevé de terre, fentes, développé épaules, tirages.", genre: "renfo", ordre: 5 },
      { titre: "Run + stations", detail: "4 tours : 500 m de course, puis 15 wall balls et 20 fentes.", genre: "intense", ordre: 8 },
      { titre: "Cycling / rameur", detail: "40 min d'endurance sans chocs.", genre: "cross", ordre: 9 },
      { titre: "Mobilité", detail: "30 min d'étirements et de mobilité hanches et épaules.", genre: "repos", ordre: 6 },
    ],
    confirme: [
      { titre: "Compromised running", detail: "8 × (1 km de course + 1 station à allure course).", genre: "intense", ordre: 2 },
      { titre: "Cours d'Hyrox", detail: "Séance de groupe à fond !", genre: "intense", ordre: 4 },
      { titre: "Sortie longue", detail: "1h à 1h15 en endurance.", genre: "long", ordre: 9 },
      { titre: "Force", detail: "Squat, soulevé de terre, sled push/pull lourd : 5 × 5.", genre: "renfo", ordre: 1 },
      { titre: "Fractionné", detail: "6 × 1 km allure 10 km, récup 1 min 30.", genre: "intense", ordre: 6 },
      { titre: "Cycling récup", detail: "45 min tranquille.", genre: "cross", ordre: 7 },
    ],
  },
  muscu: {
    label: "Muscu", emoji: "💪",
    debutant: [
      { titre: "Full body A", detail: "Squat, développé couché, rowing, gainage : 3 × 10.", genre: "renfo", ordre: 1 },
      { titre: "Full body B", detail: "Soulevé de terre roumain, développé épaules, tirage vertical, fentes : 3 × 10.", genre: "renfo", ordre: 4 },
      { titre: "Full body C", detail: "Hip thrust, pompes, tirage horizontal, gainage latéral.", genre: "renfo", ordre: 7 },
      { titre: "Cardio léger", detail: "30 min de vélo, marche inclinée ou footing.", genre: "cross", ordre: 9 },
      { titre: "Mobilité", detail: "20 à 30 min d'étirements.", genre: "repos", ordre: 6 },
      { titre: "Cours collectif", detail: "Body pump, circuit training...", genre: "intense", ordre: 2 },
    ],
    confirme: [
      { titre: "Bas du corps (force)", detail: "Squat 5 × 5, soulevé de terre roumain, fentes bulgares.", genre: "renfo", ordre: 1 },
      { titre: "Haut du corps (force)", detail: "Développé couché 5 × 5, tractions, rowing.", genre: "renfo", ordre: 2 },
      { titre: "Bas du corps (volume)", detail: "Hip thrust, presse, leg curl : 4 × 10-12.", genre: "renfo", ordre: 4 },
      { titre: "Haut du corps (volume)", detail: "Développé incliné, élévations latérales, biceps, triceps.", genre: "renfo", ordre: 5 },
      { titre: "Conditioning", detail: "EMOM de 20 min : rameur, kettlebell swings, burpees.", genre: "intense", ordre: 7 },
      { titre: "Cardio zone 2", detail: "40 min facile.", genre: "cross", ordre: 9 },
    ],
  },
  triathlon: {
    label: "Triathlon", emoji: "🏊‍♀️",
    debutant: [
      { titre: "Natation technique", detail: "40 min : éducatifs, puis 8 × 50 m souples.", genre: "facile", ordre: 1 },
      { titre: "Vélo endurance", detail: "1h à 1h30 à allure conversation.", genre: "long", ordre: 8 },
      { titre: "Footing", detail: "30 à 40 min facile.", genre: "facile", ordre: 3 },
      { titre: "Enchaînement vélo + course", detail: "45 min de vélo puis 15 min de course juste après.", genre: "intense", ordre: 9 },
      { titre: "Natation endurance", detail: "1 000 à 1 500 m en continu ou fractionné.", genre: "facile", ordre: 5 },
      { titre: "Renfo", detail: "30 min : gainage et épaules.", genre: "renfo", ordre: 6 },
    ],
    confirme: [
      { titre: "Natation seuil", detail: "10 × 100 m allure course, récup 15 s.", genre: "intense", ordre: 1 },
      { titre: "Vélo sortie longue", detail: "2h30 à 3h avec 3 × 15 min allure course.", genre: "long", ordre: 8 },
      { titre: "Course fractionnée", detail: "5 × 1 km allure 10 km.", genre: "intense", ordre: 3 },
      { titre: "Enchaînement vélo + course", detail: "1h30 de vélo puis 30 min de course.", genre: "intense", ordre: 9 },
      { titre: "Vélo intervalles", detail: "Home trainer : 4 × 8 min au seuil.", genre: "intense", ordre: 5 },
      { titre: "Natation + footing", detail: "2 km de nage le matin, 40 min de course facile le soir.", genre: "facile", ordre: 6 },
    ],
  },
};

/* ---------- Les essentiels coureur débutant ----------
   Le kit : prixMin / prixMax en euros (ordres de grandeur). indispensable: false = bonus.
   Le total du budget est calculé tout seul avec les éléments indispensables. */
const STARTER_KIT = [
  { emoji: "👟", nom: "Une paire de chaussures de running", prixMin: 40, prixMax: 90, indispensable: true,
    astuce: "🐭 Le seul vrai investissement. Prends le modèle de l'an dernier en promo, essaie-les en fin de journée et garde un doigt de marge devant les orteils." },
  { emoji: "🧦", nom: "Des chaussettes de running", prixMin: 5, prixMax: 10, indispensable: true,
    astuce: "Évite le coton, c'est lui qui donne les ampoules." },
  { emoji: "👙", nom: "Une brassière de sport", prixMin: 15, prixMax: 30, indispensable: true,
    astuce: "Choisis un maintien fort : la course secoue beaucoup plus que le yoga." },
  { emoji: "👕", nom: "Un t-shirt technique", prixMin: 5, prixMax: 15, indispensable: true,
    astuce: "🐭 Il sèche vite et ne colle pas. Les t-shirts offerts aux courses font très bien l'affaire." },
  { emoji: "🩳", nom: "Un short ou un legging", prixMin: 10, prixMax: 25, indispensable: true,
    astuce: "Celui dans lequel tu te sens bien. Une poche pour les clés, c'est un gros plus." },
  { emoji: "📱", nom: "Une appli gratuite", prixMin: 0, prixMax: 0, indispensable: true,
    astuce: "🐭 Pas besoin de montre GPS pour commencer : ton téléphone suffit pour mesurer tes sorties." },
  { emoji: "🧥", nom: "Un coupe-vent léger", prixMin: 15, prixMax: 30, indispensable: false,
    astuce: "Pour l'hiver et les jours de pluie. Bonus, pas obligatoire." },
  { emoji: "⌚", nom: "Une montre GPS", prixMin: 80, prixMax: 200, indispensable: false,
    astuce: "🐭 Seulement si tu accroches ! Guette le Black Friday ou les anciens modèles." },
];

// Programme course-marche : 3 séances par semaine, avec 5 min de marche avant et après
const STARTER_PROGRAMME = [
  { semaine: 1, seance: "8 × (1 min de course + 2 min de marche)" },
  { semaine: 2, seance: "6 × (2 min de course + 2 min de marche)" },
  { semaine: 3, seance: "5 × (3 min de course + 2 min de marche)" },
  { semaine: 4, seance: "4 × (5 min de course + 2 min de marche)" },
  { semaine: 5, seance: "3 × (8 min de course + 2 min de marche)" },
  { semaine: 6, seance: "2 × (12 min de course + 2 min de marche)" },
  { semaine: 7, seance: "2 × (15 min de course + 1 min de marche)" },
  { semaine: 8, seance: "30 min de course sans t'arrêter 🎉" },
];

const STARTER_REGLES = [
  { emoji: "🗣️", titre: "Cours en pouvant parler", texte: "Si tu ne peux plus dire une phrase, ralentis. Au début, presque toutes les sorties se font à cette allure « conversation »." },
  { emoji: "📅", titre: "3 sorties par semaine", texte: "C'est le bon rythme pour progresser. Laisse un jour de repos entre deux sorties au début." },
  { emoji: "🐢", titre: "Augmente tout doucement", texte: "Ton cœur progresse plus vite que tes tendons. Un repère : pas plus de 10 % de temps de course en plus d'une semaine à l'autre." },
  { emoji: "😴", titre: "Le repos compte aussi", texte: "C'est pendant le repos que le corps progresse. Dormir, c'est s'entraîner !" },
  { emoji: "💪", titre: "Un peu de renfo", texte: "10 à 15 min de gainage, squats et mollets une ou deux fois par semaine, ça protège des blessures." },
];

const STARTER_ERREURS = [
  { emoji: "🚀", titre: "Partir trop vite", texte: "L'erreur numéro 1. Tu dois finir la séance en te disant que tu aurais pu en faire un peu plus." },
  { emoji: "🐭", titre: "Acheter des chaussures carbone à 250 €", texte: "Elles sont faites pour les courses rapides, pas pour débuter. Garde tes sous !" },
  { emoji: "🩹", titre: "Courir avec une douleur qui empire", texte: "Une douleur qui augmente pendant la sortie, on s'arrête. Va voir la rubrique SOS." },
  { emoji: "📊", titre: "Se comparer aux autres sur Strava", texte: "Chacun son rythme. La seule personne à battre, c'est toi le mois dernier." },
  { emoji: "🏁", titre: "Viser un semi dans 6 semaines", texte: "Commence par un 5 ou un 10 km : c'est déjà une super fête, et ça laisse le temps au corps de s'habituer." },
];

const STARTER_APPLIS = [
  { nom: "Decathlon Coach", texte: "Des plans gratuits pour débuter, avec un coach audio.", url: "https://www.decathloncoach.com/fr/home/coaching/programs/sport" },
  { nom: "Nike Run Club", texte: "Des courses guidées en audio, parfaites pour les premières sorties.", url: "https://www.nike.com/fr/nrc-app" },
  { nom: "Strava", texte: "Pour garder une trace de tes sorties et suivre les copines.", url: "https://www.strava.com/" },
];

/* ---------- Courir dans Paris : les cartes officielles de la Ville (open data) ---------- */
const PARIS_PRATIQUE = [
  { emoji: "🚰", nom: "Les fontaines à boire", texte: "Plus de 1 300 fontaines sur la carte de la Ville. Certaines sont coupées l'hiver à cause du gel : la carte indique celles qui marchent.", url: "https://opendata.paris.fr/explore/dataset/fontaines-a-boire/map/" },
  { emoji: "🚻", nom: "Les toilettes publiques", texte: "Environ 600 toilettes gratuites, la plupart ouvertes 24 h/24. La carte indique celles qui sont en service.", url: "https://opendata.paris.fr/explore/dataset/sanisettesparis/map/" },
];

/* ---------- Les univers du site ----------
   Chaque univers = une tuile sur l'accueil et une page à part.
   rubriques : [id de la rubrique ou du sous-titre, nom de l'onglet], dans l'ordre d'affichage.
   Les rubriques qui ne sont dans aucun univers restent sur l'accueil (objectifs, chronos, histoire). */
const UNIVERS = [
  { id: "bons-plans", emoji: "🐭", nom: "Matos & bons plans", texte: "Mes favoris, le comparateur de gels et électrolytes, et les réductions", couleur: "t-lilac",
    rubriques: [["matos", "Mes favoris"], ["gels", "Comparateur gels"], ["reducs", "Réductions"]] },
  { id: "entrainement", emoji: "⚡", nom: "Je m'entraîne", texte: "Plans et applis, semaine type, allures VMA, prédicteur, règle des 10 % et coach", couleur: "t-coral",
    rubriques: [["plans", "Plans & applis"], ["plannings", "Semaine type"], ["vma", "Allures VMA"], ["predict", "Prédicteur"], ["progression", "Règle des 10 %"], ["coach", "Prendre un coach"]] },
  { id: "course", emoji: "🏁", nom: "Jour de course", texte: "Calcul des glucides, nutrition et sac de la veille", couleur: "t-lime",
    rubriques: [["glucides", "Calcul glucides"], ["nutrition", "Nutrition"], ["sac", "Sac de la veille"]] },
  { id: "debuter", emoji: "🌱", nom: "Je débute", texte: "Le kit, un programme de 0 à 30 minutes et les règles d'or pour te lancer", couleur: "t-yellow",
    rubriques: [["starter", "Les essentiels"]] },
  { id: "paris", emoji: "📍", nom: "Bouger à Paris", texte: "Mes cours de sport préférés, les fontaines et les toilettes", couleur: "t-sky",
    rubriques: [["cours", "Cours de sport"], ["paris-pratique", "Eau & toilettes"]] },
  { id: "sante", emoji: "🔬", nom: "Santé & science", texte: "SOS blessure et la science de la perf", couleur: "t-mint",
    rubriques: [["sos", "SOS blessure"], ["science", "La science"]] },
];

/* ---------- Liens rapides (en haut de l'accueil) ----------
   Pratique pour tes stories : « le calculateur est sur mon site ».
   ancre : l'endroit où le lien emmène (ex. "glucides", "vma", "sac", "reducs", "gels", "plannings", "progression", "predict", "cooper", "sos", "matos").
   Pour retirer un lien, supprime sa ligne. */
const LIENS_RAPIDES = [
  { emoji: "⚡", nom: "Les allures VMA", ancre: "vma" },
  { emoji: "🧪", nom: "Comparateur de gels et électrolytes", ancre: "gels" },
  { emoji: "👟", nom: "Mes favoris", ancre: "matos" },
  { emoji: "🧮", nom: "Calcul des glucides", ancre: "glucides" },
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
