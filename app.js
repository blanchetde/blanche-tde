// Affiche le contenu de content.js dans la page. Normalement, pas besoin de modifier ce fichier.

const $ = (s) => document.querySelector(s);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const link = (url, label) => url && url !== "#" ? `<a class="card-link" href="${esc(url)}" target="_blank" rel="noopener">${label}</a>` : "";

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ---------- Palette (choisie dans content.js → SITE.palette) ---------- */
if (SITE.palette && SITE.palette !== "bonbon") document.documentElement.dataset.palette = SITE.palette;

/* ---------- Réglages gardés d'une visite à l'autre (sur le téléphone de la personne) ---------- */
let reglages = {};
try { reglages = JSON.parse(localStorage.getItem("reglages") || "{}") || {}; } catch {}
function garder(cle, valeur) {
  reglages[cle] = valeur;
  try { localStorage.setItem("reglages", JSON.stringify(reglages)); } catch {}
}
const marquer = (sel, attr, val) => document.querySelectorAll(`${sel} button`).forEach((b) => b.classList.toggle("on", b.dataset[attr] === String(val)));

/* ---------- Hero ---------- */
const instaUrl = `https://www.instagram.com/${SITE.insta}/`;
$("#insta-top").href = instaUrl;
$("#insta-bottom").href = instaUrl;
$("#insta-bottom").textContent = `📸 @${SITE.insta}`;
$("#hero-name").textContent = SITE.prenom;
if (SITE.photo) $(".photo-placeholder").innerHTML = `<img src="${esc(SITE.photo)}" alt="${esc(SITE.prenom)}" width="180" height="180">`;
$("#hero-text").textContent = SITE.accroche;
$("#hero-chips").innerHTML = SITE.sports.map((s) => `<span class="chip">${esc(s)}</span>`).join("");

/* ---------- Plans gratuits ---------- */
$("#plans-list").innerHTML = PLANS_GRATUITS.map((p) => `
  <article class="card">
    <div class="meta"><span class="t-lime">${esc(p.type)}</span><span>${esc(p.sport)}</span><span class="t-yellow">Gratuit</span></div>
    <h3>${esc(p.nom)}</h3>
    <p>${esc(p.desc)}</p>
    ${p.montres ? `<ul class="class-list">${p.montres.map((m) => `<li><span>${esc(m.nom)}</span>${link(m.url, "Voir")}<small>${esc(m.texte)}</small></li>`).join("")}</ul>` : ""}
    ${p.auteur ? `<p class="author">👤 Plans conçus par <b>${esc(p.auteur)}</b>${p.auteurBio ? ` : ${esc(p.auteurBio)}` : ""}</p>` : ""}
    ${p.avis ? `<p class="quote">${esc(p.avis)}</p>` : ""}
    ${link(p.lien, "Voir le site")}
  </article>`).join("");

/* ---------- Applis de plans & coach ---------- */
$("#applis-plans").innerHTML = APPLIS_PLANS.map((a) => `
  <div class="tip"><span class="em">📲</span><div><b>${esc(a.nom)}</b> <span class="mini-tag">${esc(a.prix)}</span><p>${esc(a.texte)}</p>${a.avis ? `<p class="quote">${esc(a.avis)}</p>` : ""}${link(a.url, "Découvrir")}</div></div>`).join("");
const tipsCoach = (l) => l.map((t) => `<div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p>${t.url ? link(t.url, "Trouver un club") : ""}</div></div>`).join("");
$("#coach-quand").innerHTML = tipsCoach(COACH_QUAND);
$("#coach-options").innerHTML = tipsCoach(COACH_OPTIONS);

/* ---------- Codes promo ---------- */
$("#codes-list").hidden = CODES_PROMO.length === 0;
$("#codes-transparence").hidden = CODES_PROMO.length === 0;
$("#codes-transparence").textContent = TRANSPARENCE;
$("#codes-list").innerHTML = CODES_PROMO.map((c, i) => `
  <button class="code" data-i="${i}" aria-label="Copier le code ${esc(c.code)}">
    <span class="reduc">${esc(c.reduc)}</span>
    <span class="info">
      <b>${esc(c.marque)}</b>
      <small>${esc(c.desc)}</small><br>
      <span class="the-code">${esc(c.code)}</span>
    </span>
    <span aria-hidden="true">📋</span>
  </button>`).join("");

$("#codes-list").addEventListener("click", async (e) => {
  const btn = e.target.closest(".code");
  if (!btn) return;
  const c = CODES_PROMO[btn.dataset.i];
  try { await navigator.clipboard.writeText(c.code); toast(`Code ${c.code} copié ! 🐭`); }
  catch { toast(`Ton code : ${c.code}`); }
  if (c.lien && c.lien !== "#") setTimeout(() => window.open(c.lien, "_blank", "noopener"), 600);
});

$("#tips-list").innerHTML = ASTUCES_REDUC.map((t) => `
  <div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p>${(t.liens || []).map(([nom, url]) => link(url, nom)).join(" ")}</div></div>`).join("");

$("#cours-bons-plans").innerHTML = COURS_BONS_PLANS.map((t) => `
  <div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p>${(t.liens || []).map(([nom, url]) => link(url, nom)).join(" ")}</div></div>`).join("");

/* ---------- Glossaire ---------- */
(() => {
  const norm = (t) => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const mots = [...GLOSSAIRE].sort((a, b) => a.mot.localeCompare(b.mot, "fr"));
  const rendre = () => {
    const q = norm($("#glossaire-search").value.trim());
    const liste = q ? mots.filter((m) => norm(m.mot + " " + m.def).includes(q)) : mots;
    // Repliés par défaut ; ouverts quand on cherche un mot
    $("#glossaire-list").innerHTML = liste.map((m) => `
      <details class="glo"${q ? " open" : ""}><summary>${esc(m.mot)}</summary><p>${esc(m.def)}</p></details>`).join("");
    $("#glossaire-vide").hidden = liste.length > 0;
  };
  $("#glossaire-search").addEventListener("input", rendre);
  rendre();
})();

/* ---------- Cours ---------- */
const stars = (n) => [1, 2, 3, 4, 5].map((i) => `<span class="${i <= n ? "" : "off"}">⭐</span>`).join("");
function renderCours(filtre) {
  const liste = filtre === "Tout" ? COURS_PARIS : COURS_PARIS.filter((c) => c.type === filtre);
  $("#cours-list").innerHTML = liste.map((c) => `
    <article class="card">
      <div class="meta"><span class="t-lilac">${esc(c.type)}</span>${c.quartier ? `<span>📍 ${esc(c.quartier)}</span>` : ""}</div>
      <h3>${esc(c.salle)}</h3>
      ${c.note ? `<div class="stars" aria-label="Note : ${c.note} sur 5">${stars(c.note)}</div>` : ""}
      ${c.prix ? `<p class="price">💶 ${esc(c.prix)}</p>` : ""}
      ${c.cours && c.cours.length ? `<ul class="class-list">${c.cours.map((k) => `<li><span>${esc(k.nom)}</span><span class="stars" aria-label="${k.note} sur 5">${stars(k.note)}</span>${k.avis ? `<small>${esc(k.avis)}</small>` : ""}</li>`).join("")}</ul>` : ""}
      ${c.coachs.length ? `<div class="coachs">Mes coachs préférés : ${c.coachs.map((n) => `<span>${esc(n)}</span>`).join("")}</div>` : ""}
      ${c.monAvis ? `<p class="quote">${esc(c.monAvis)}</p>` : ""}
      ${link(c.lien, "Réserver")}
    </article>`).join("");
}
const types = ["Tout", ...new Set(COURS_PARIS.map((c) => c.type))];
$("#cours-filters").innerHTML = types.map((t, i) => `<button class="${i ? "" : "on"}">${esc(t)}</button>`).join("");
$("#cours-filters").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  $("#cours-filters").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
  renderCours(b.textContent);
});
$("#cours-filters").hidden = COURS_PARIS.length < 4;
renderCours("Tout");

/* ---------- Plannings ---------- */
const JOURS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
// Jours de course selon le nombre de sorties (0 = lundi, 6 = dimanche) : la sortie longue est le dimanche
const JOURS_COURSE = { 2: [1, 6], 3: [1, 3, 6], 4: [1, 2, 4, 6], 5: [0, 1, 3, 4, 6] }; // fractionné le mardi dès 3 sorties
const state = { course: 3, renfo: 1 };
if (reglages.semaine && JOURS_COURSE[reglages.semaine.course] && reglages.semaine.renfo >= 0 && reglages.semaine.renfo <= 3) {
  state.course = reglages.semaine.course; state.renfo = reglages.semaine.renfo;
}

/* Place les renfos : jamais la veille d'un fractionné, de préférence un jour sans course, sinon le même jour qu'un footing (2 séances).
   On garde toujours au moins un jour sans rien. */
function placerRenfo(course, nb) {
  const runs = {};
  JOURS_COURSE[course].forEach((j, i) => { runs[j] = COURSES_SEMAINE[course][i]; });
  const interdit = (j) => runs[j + 1] && runs[j + 1].genre === "intense"; // veille d'un fractionné
  const cout = (j) => {
    let c = !runs[j] ? 0 : runs[j].genre === "facile" ? 2 : runs[j].genre === "intense" ? 3 : 6;
    if (!runs[j + 1] && j === 5) c += 3; // la veille de la sortie longue (samedi), à éviter
    return c + j * 0.01;
  };
  const jours = [0, 1, 2, 3, 4, 5, 6].filter((j) => !interdit(j));
  let meilleur = null;
  const essayer = (debut, choisis) => {
    if (choisis.length === nb) {
      const libres = [0, 1, 2, 3, 4, 5, 6].filter((j) => !runs[j] && !choisis.includes(j)).length;
      if (!libres) return;
      let c = choisis.reduce((t, j) => t + cout(j), 0);
      choisis.forEach((j, i) => { if (i && choisis[i - 1] === j - 1) c += 2; }); // évite deux renfos collés
      if (!meilleur || c < meilleur.c) meilleur = { c, choisis: [...choisis] };
      return;
    }
    for (let i = debut; i < jours.length; i++) essayer(i + 1, [...choisis, jours[i]]);
  };
  essayer(0, []);
  return { runs, renfos: meilleur ? meilleur.choisis : [] };
}

function renderControls() {
  $("#ctrl-course").innerHTML = [2, 3, 4, 5].map((n) => `<button data-v="${n}" class="${n === state.course ? "on" : ""}">${n}</button>`).join("");
  $("#ctrl-renfo").innerHTML = [0, 1, 2, 3].map((n) => `<button data-v="${n}" class="${n === state.renfo ? "on" : ""}">${n}</button>`).join("");
}
function bindSeg(sel, key) {
  $(sel).addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state[key] = Number(b.dataset.v);
    garder("semaine", state);
    renderControls();
    renderWeek();
  });
}
bindSeg("#ctrl-course", "course");
bindSeg("#ctrl-renfo", "renfo");

function renderWeek() {
  $("#nb-course-label").textContent = state.course;
  $("#nb-renfo-label").textContent = state.renfo;
  $("#renfo-tip").innerHTML = (state.renfo === 0
    ? `<b>🛡️ Et le renfo ?</b> ${esc(RENFO_POURQUOI)} Essaie d'en ajouter au moins une par semaine.`
    : `<b>🛡️ Pourquoi le renfo ?</b> ${esc(RENFO_POURQUOI)}`);
  const { runs, renfos } = placerRenfo(state.course, state.renfo);
  const doubles = renfos.filter((j) => runs[j]).length;
  const bloc = (s) => `<div class="session g-${s.genre}"><b>${esc(s.titre)}</b><p>${esc(s.detail)}</p></div>`;
  $("#week").innerHTML = JOURS.map((j, i) => {
    const seances = [];
    if (runs[i]) seances.push(runs[i]);
    const k = renfos.indexOf(i);
    if (k >= 0) seances.push(RENFO_SEMAINE[k]);
    const delay = `style="animation-delay:${i * 40}ms"`;
    if (!seances.length) return `<li class="day rest" ${delay}><span class="dname">${j}</span><div class="session"><b>Repos 😴</b><p>Ou marche, étirements, vélo balade...</p></div></li>`;
    return `<li class="day ${seances.length > 1 ? "double" : ""}" ${delay}><span class="dname">${j}</span><div class="sessions">${seances.length > 1 ? `<small class="x2">2 séances ce jour-là</small>` : ""}${seances.map(bloc).join("")}</div></li>`;
  }).join("");
  $("#week-note").innerHTML = `🔁 ${doubles ? "Les jours à 2 séances : la course d'abord, le renfo ensuite (ou plus tard dans la journée). " : ""}${state.renfo ? "Le renfo n'est jamais placé la veille d'un fractionné, pour que tu arrives avec des jambes fraîches." : ""}`;
  $("#week-note").hidden = !(doubles || state.renfo);
}
renderControls();
renderWeek();

/* ---------- Matos ---------- */
const budgetTag = (x) => x.budget ? `<span class="budget" title="${esc(x.budgetNote || "")}">${esc(x.budget)}</span>` : "";
const matosEmoji = (cat) => { const c = cat.toLowerCase(); return c.includes("short") ? "🩳" : c.includes("brassi") ? "🎽" : c.includes("lunette") ? "🕶️" : c.includes("écouteur") ? "🎧" : "👟"; };
const matosCarte = (m) => {
  const fav = /short|préféré/i.test(m.cat);
  return `
  <article class="card ${fav ? "fav" : ""}">
    <div class="matos-photo">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.nom)}" loading="lazy">` : matosEmoji(m.cat)}</div>
    <div class="meta"><span class="${fav ? "t-pink" : "t-sky"}">${fav ? "💖 " : ""}${esc(m.cat)}</span>${budgetTag(m)}</div>
    <h3>${esc(m.nom)}</h3>
    ${m.usage ? `<p><b>Pour :</b> ${esc(m.usage)}</p>` : ""}
    ${m.pourquoi ? `<p class="quote">${esc(m.pourquoi)}</p>` : ""}
    ${m.prix ? `<p class="price">💶 ${esc(m.prix)}</p>` : ""}
    ${link(m.lien, "Voir le produit")}
  </article>`;
};

/* ---------- Encadrés « pourquoi ? » (gels, électrolytes, rotation de chaussures) : repliés, on les lit avec le + ---------- */
const encadre = (sel, info) => {
  const ul = (l) => `<ul>${l.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  $(sel).innerHTML = `
    <summary>${esc(info.titre)}</summary>
    <div class="elec-body">
      <p>${esc(info.pourquoi)}</p>
      <div class="elec-cols">
        <div class="elec-yes"><b>✅ Ça vaut le coup si…</b>${ul(info.besoin)}</div>
        <div class="elec-no"><b>🙅‍♀️ Pas besoin si…</b>${ul(info.pasBesoin)}</div>
      </div>
      <b>🔬 Ce que dit la science</b>${ul(info.science)}
      <p class="elec-note">${esc(info.note)}</p>
    </div>`;
};

/* ---------- Mes favoris : des onglets (chaussures, vêtements, accessoires, nutrition) ---------- */
(() => {
  const groupes = [...new Set(MATOS.map((m) => m.groupe || "Autres")), "Nutrition"];
  let actif = groupes[0];
  const afficher = () => {
    $("#matos-filters").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.textContent === actif));
    const nutri = actif === "Nutrition";
    $("#matos-panel").hidden = nutri;
    $("#nutri-panel").hidden = !nutri;
    $("#rotation-info").hidden = actif !== "Chaussures";
    if (!nutri) $("#matos-list").innerHTML = MATOS.filter((m) => (m.groupe || "Autres") === actif).map(matosCarte).join("");
  };
  encadre("#rotation-info", ROTATION_INFO);
  // Un lien vers #rotation-info (ex. depuis la page débutant) ouvre l'onglet Chaussures et déplie l'encadré
  const ouvrirRotation = () => {
    if (location.hash !== "#rotation-info") return;
    actif = "Chaussures";
    afficher();
    $("#rotation-info").open = true;
  };
  window.addEventListener("hashchange", ouvrirRotation);
  $("#matos-filters").innerHTML = groupes.map((g) => `<button>${esc(g)}</button>`).join("");
  $("#matos-filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    actif = b.textContent;
    afficher();
  });
  afficher();
  ouvrirRotation();
})();

/* ---------- Ma nutrition préférée ---------- */
$("#nutri-fav").innerHTML = NUTRITION_FAV.map((n) => `
  <article class="card fav">
    <div class="matos-photo">${n.photo ? `<img src="${esc(n.photo)}" alt="${esc(n.nom)}" loading="lazy">` : n.emoji}</div>
    <div class="meta"><span class="t-pink">💖 ${esc(n.type)}</span>${budgetTag(n)}</div>
    <h3>${esc(n.nom)}</h3>
    <p><b>${esc(n.marque)}</b></p>
    ${n.pourquoi ? `<p class="quote">${esc(n.pourquoi)}</p>` : ""}
    ${link(n.lien, "Voir le produit")}
  </article>`).join("");

/* ---------- Objectifs : ligne du temps ---------- */
const jour = (d) => new Date(d + "T00:00:00");
const joursAvant = (d) => Math.ceil((jour(d) - new Date()) / 86400000);
const dateFr = (d, mois = "long") => jour(d).toLocaleDateString("fr-FR", { day: "numeric", month: mois, year: mois === "long" ? "numeric" : undefined });
const dateCourte = (d) => jour(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
const tlItem = ({ cls = "", date = "", dot = "", body = "" }) =>
  `<div class="tl-item ${cls}"><span class="tl-date">${date}</span><span class="tl-dot">${dot}</span>${body}</div>`;

const aVenir = [...OBJECTIFS]
  .filter((o) => !o.date || joursAvant(o.date) > 0)
  .sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
const prochain = aVenir.find((o) => o.date);
const debutPrepa = OBJECTIFS.map((o) => o.debutPrepa).filter(Boolean).sort()[0];

const goalItems = [tlItem({ cls: "now mini", date: "Aujourd'hui", body: `<span class="tl-note">${new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}<small>On est là 📍</small></span>` })];
if (debutPrepa && joursAvant(debutPrepa) > 0) {
  goalItems.push(tlItem({ cls: "mini", date: dateCourte(debutPrepa), dot: "🚀", body: `<span class="tl-note">Début de la prépa<small>C'est parti !</small></span>` }));
}
aVenir.forEach((o) => {
  let prepa = "";
  if (o.date && o.debutPrepa) {
    const total = jour(o.date) - jour(o.debutPrepa);
    const p = Math.round(Math.max(0, Math.min(1, (new Date() - jour(o.debutPrepa)) / total)) * 100);
    prepa = `<div class="bar" aria-label="Prépa à ${p} %"><span style="width:${p}%"></span></div><small>${p > 0 ? `Prépa : ${p} %` : "Prépa pas encore lancée"}</small>`;
  }
  goalItems.push(tlItem({
    cls: `${o === prochain ? "next" : "race"} ${o.date ? "" : "tbd"}`,
    date: o.date ? dateCourte(o.date) : "Date à venir",
    dot: o === prochain ? "🎯" : "",
    body: `<div class="tl-card">
      ${o.date ? `<span class="countdown">J-${joursAvant(o.date)}</span>` : ""}
      <b>${esc(o.nom)}</b>
      ${o.avec ? `<span class="target">🤝 Avec ${esc(o.avec)}</span>` : ""}
      ${o.objectif ? `<span class="target">🎯 ${esc(o.objectif)}</span>` : ""}
      ${o.aConfirmer ? `<span class="target">🤞 À confirmer</span>` : ""}
      ${prepa}
    </div>`,
  }));
});
$("#goals").innerHTML = `<div class="tl-track">${goalItems.join("")}</div>`;

/* ---------- Chronos ---------- */
const recItems = RECORDS.map((r) => tlItem({
  cls: "pr", date: esc([r.mois, r.annee].filter(Boolean).join(" ")), dot: "🏆",
  body: `<div class="tl-card"><small>Record ${esc(r.dist)}</small><span class="chrono">${esc(r.temps)}</span></div>`,
}));
if (prochain) {
  recItems.push(tlItem({
    cls: "ghost tbd", date: "Le prochain ?", dot: "✨",
    body: `<div class="tl-card"><b>${esc(prochain.nom)}</b><small>Rendez-vous le ${dateFr(prochain.date)} 🤞</small></div>`,
  }));
}
$("#records").innerHTML = `<div class="tl-track past">${recItems.join("")}</div>`;
/* Courbe de progression : allure au km de chaque course à pied, dans le temps */
const toSec = (c) => { const m = c.match(/(?:(\d+)h)?(\d+)'(\d+)/); return (+(m[1] || 0)) * 3600 + +m[2] * 60 + +m[3]; };
const runs = COMPETES.filter((c) => c.km).map((c) => ({ ...c, t: jour(c.iso).getTime(), pace: toSec(c.chrono) / c.km })).sort((a, b) => a.t - b.t);
if (runs.length) {
  const W = 340, H = 262, L = 40, R = 18, T = 34, B = 62;
  const t0 = runs[0].t, t1 = runs[runs.length - 1].t || t0 + 1;
  const pMin = Math.floor(Math.min(...runs.map((r) => r.pace)) / 15) * 15 - 15;
  const pMax = Math.ceil(Math.max(...runs.map((r) => r.pace)) / 15) * 15 + 15;
  const x = (t) => { const i = runs.findIndex((r) => r.t === t); return L + 22 + (runs.length < 2 ? 0 : (i / (runs.length - 1)) * (W - L - R - 36)); }; // points espacés régulièrement
  const y = (p) => T + ((p - pMin) / (pMax - pMin)) * (H - T - B); // plus rapide = plus haut
  const col = (r) => (r.km > 15 ? "var(--lilac)" : "var(--lime)");
  const trait = (r) => (r.km > 15 ? "var(--accent)" : "var(--ink)");
  const lignes = [[...runs.filter((r) => r.km <= 15)], [...runs.filter((r) => r.km > 15)]];
  const coupe = (nom) => { const l = []; nom.split(" ").forEach((m) => { if (l.length && (l[l.length - 1] + " " + m).length <= 9) l[l.length - 1] += " " + m; else l.push(m); }); return l.slice(0, 3); };
  const grid = [];
  for (let p = Math.ceil(pMin / 15) * 15; p <= pMax; p += 15) grid.push(`<line x1="${L}" x2="${W - R}" y1="${y(p)}" y2="${y(p)}" class="g"/><text x="${L - 6}" y="${y(p) + 4}" text-anchor="end">${Math.floor(p / 60)}'${String(p % 60).padStart(2, "0")}</text>`);
  const mois = (r) => jour(r.iso).toLocaleDateString("fr-FR", { month: "short", year: "2-digit" }).replace(".", "");
  const line = lignes.filter((g) => g.length > 1).map((g) => `<polyline points="${g.map((r) => `${x(r.t).toFixed(1)},${y(r.pace).toFixed(1)}`).join(" ")}" class="ln" style="stroke:${trait(g[0])}"/>`).join("");
  const dots = runs.map((r, i) => {
    const cx = x(r.t), cy = y(r.pace), best = r.souvenir.startsWith("Record");
    const anchor = "middle";
    return `<g><circle cx="${cx}" cy="${cy}" r="${best ? 9 : 7}" fill="${col(r)}" class="dot" style="stroke:${trait(r)}"/>
      ${best ? `<text x="${cx}" y="${cy + 4}" text-anchor="middle" class="em">🏆</text>` : ""}
      <text x="${cx}" y="${i === 0 && runs[1] && runs[1].pace < r.pace ? cy + 24 : cy - 14}" text-anchor="${anchor}" class="v">${esc(r.chrono)}</text>
      <text x="${cx}" y="${H - 38}" text-anchor="${anchor}" class="d">${esc(mois(r))}</text>
      ${coupe(r.nom).map((l, k) => `<text x="${cx}" y="${H - 25 + k * 9}" text-anchor="${anchor}" class="n">${esc(l)}</text>`).join("")}</g>`;
  }).join("");
  const resume = runs.map((r) => `${r.nom} ${r.date} : ${r.chrono}`).join(" ; ");
  const tri = COMPETES.filter((c) => !c.km).map((c) => `<li><span>${c.sport === "Triathlon" ? "🏊‍♀️" : "🏅"} ${esc(c.nom)} · ${esc(c.date)}</span><b>${esc(c.chrono)}</b></li>`).join("");
  $("#progress").innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Progression de l'allure au km. ${esc(resume)}">
      <text x="${L}" y="14" class="ax">min/km</text>
      ${grid.join("")}${line}${dots}
    </svg>
    <div class="legend"><span><i style="background:var(--lime);border-color:var(--ink)"></i>10 km</span><span><i style="background:var(--lilac);border-color:var(--accent)"></i>Semi</span></div>
    ${tri ? `<ul class="other">${tri}</ul>` : ""}`;
}
$("#timeline").remove();

/* ---------- Allures VMA ---------- */
const fmt = (sec) => {
  const s = Math.round(sec);
  return `${Math.floor(s / 60)}'${String(s % 60).padStart(2, "0")}`;
};
const allure = (vitesse) => fmt(3600 / vitesse); // min/km
const tempsSur = (m, vitesse) => fmt(m / (vitesse / 3.6));
let vma = 14;
// depuis10k = true quand la VMA vient du temps au 10 km tapé (on ne réécrit pas ce temps)
function setVma(v, depuis10k = false) {
  vma = Math.max(9, Math.min(22, Math.round(v * 10) / 10));
  $("#vma-value").textContent = String(vma).replace(".", ",");
  $("#vma-range").value = vma;
  garder("vma", vma);
  if (!depuis10k) {
    // Temps au 10 km correspondant à cette VMA (10 km couru à environ pctVma % de la VMA)
    const pct10 = DISTANCES.find((x) => Math.abs(x.d - 10) < 0.01).pctVma;
    const t = Math.round(10 / ((vma * pct10) / 100) * 3600);
    $("#vma10-h").value = Math.floor(t / 3600);
    $("#vma10-m").value = Math.floor((t % 3600) / 60);
    $("#vma10-s").value = t % 60;
  }
  renderPaces();
}
function renderPaces() {
  $("#paces").innerHTML = ALLURES_VMA.map((a) => {
    const vLent = (vma * a.min) / 100;
    const vRapide = (vma * a.max) / 100;
    const vMoy = (vLent + vRapide) / 2;
    const pace = a.min === a.max ? allure(vRapide) : `${allure(vLent)} → ${allure(vRapide)}`;
    const pct = a.min === a.max ? `${a.min} %` : `${a.min}-${a.max} %`;
    return `
    <div class="pace t-${a.couleur}">
      <div class="pace-head"><b>${a.emoji} ${esc(a.nom)}</b><span class="pct">${pct}</span></div>
      <div class="pace-main">${pace}<small> /km</small></div>
      <div class="pace-splits">
        <span>${vMoy.toFixed(1).replace(".", ",")} km/h</span>
        <span>400 m : ${tempsSur(400, vMoy)}</span>
        <span>1 km : ${tempsSur(1000, vMoy)}</span>
      </div>
      <p>${esc(a.usage)}</p>
    </div>`;
  }).join("");
  renderSeances();
}
/* ---------- Bibliothèque de séances (allures calculées avec la VMA) ---------- */
const kmh = (v) => v.toFixed(1).replace(".", ",");
const distArrondie = (m) => (m >= 1000 ? `${(Math.round(m / 50) * 50 / 1000).toFixed(2).replace(".", ",").replace(/0$/, "")} km` : `${Math.round(m / 5) * 5} m`);
const tempsRep = (m, v) => { const t = Math.round(m / (v / 3.6)); return t < 60 ? `${t} s` : tempsSur(m, v); };
function blocAllure(b) {
  if (b.pct == null) return "";
  const [pMin, pMax] = Array.isArray(b.pct) ? b.pct : [b.pct, b.pct];
  const vL = (vma * pMin) / 100, vR = (vma * pMax) / 100;
  const pace = pMin === pMax ? allure(vR) : `${allure(vL)} → ${allure(vR)}`;
  const pct = pMin === pMax ? `${pMin} %` : `${pMin}-${pMax} %`;
  let cible = "";
  if (b.m) cible = pMin === pMax ? `${tempsRep(b.m, vR)} par ${distArrondie(b.m)}` : `${tempsRep(b.m, vL)} → ${tempsRep(b.m, vR)} par ${distArrondie(b.m)}`;
  else if (b.s) {
    const duree = b.s >= 60 ? `${Math.round(b.s / 60)} min` : `${b.s} s`;
    cible = pMin === pMax ? `≈ ${distArrondie((vR / 3.6) * b.s)} en ${duree}` : `≈ ${distArrondie((vL / 3.6) * b.s)} → ${distArrondie((vR / 3.6) * b.s)} en ${duree}`;
  }
  return `<span class="sb-pace">${pace}<small> /km</small></span><span class="sb-pct">${pct} VMA</span>${cible ? `<span class="sb-cible">🎯 ${cible}</span>` : ""}`;
}
var seanceFiltre = "Tout";
var seancesToutes = false; // sur « Tout », on n'affiche que les premières séances tant qu'on n'a pas cliqué sur « Voir plus »
const SEANCES_APERCU = 6;
function renderSeances() {
  const liste = $("#seances-list");
  if (!liste || typeof SEANCES === "undefined") return;
  $("#seance-vma-val").textContent = kmh(vma);
  $("#seance-vma-range").value = vma;
  const ouverts = new Set([...liste.querySelectorAll("details[open]")].map((d) => d.dataset.nom));
  const cotes = $("#seances-cotes");
  if (cotes && typeof SEANCES_COTES_TECHNIQUE !== "undefined") {
    cotes.hidden = seanceFiltre !== "Côtes";
    cotes.innerHTML = `<h3 class="sub">⛰️ Bien courir en côte</h3><div class="tips">${SEANCES_COTES_TECHNIQUE.map((t) => `
    <div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p></div></div>`).join("")}</div>`;
  }
  const filtrees = seanceFiltre === "Tout" ? SEANCES : SEANCES.filter((x) => x.type === seanceFiltre);
  const reduit = seanceFiltre === "Tout" && !seancesToutes && filtrees.length > SEANCES_APERCU;
  const items = reduit ? filtrees.slice(0, SEANCES_APERCU) : filtrees;
  const plus = $("#seances-plus");
  plus.hidden = !reduit;
  plus.innerHTML = reduit ? `<button class="btn" type="button">Voir plus de séances (+${filtrees.length - SEANCES_APERCU}) 👇</button>` : "";
  liste.innerHTML = items.map((x) => `
  <details class="injury seance" data-nom="${esc(x.nom)}"${ouverts.has(x.nom) ? " open" : ""}>
    <summary><span class="em">${x.emoji}</span><span><b>${esc(x.nom)}</b><small>${esc(x.type)} · ${esc(x.niveau)} · ${esc(x.duree)}</small></span></summary>
    <div class="injury-body">
      <p>${esc(x.objectif)}</p>
      <ol class="seance-steps">
        <li><b>🔥 Échauffement</b><p>${esc(SEANCES_ECHAUFFEMENT)}</p></li>
        <li><b>💥 Le corps de séance</b>
          ${x.blocs.map((b) => `<div class="seance-bloc"><p>${esc(b.texte)}</p>${b.pct != null ? `<div class="sb-allure">${blocAllure(b)}</div>` : ""}${b.effort ? `<div class="sb-allure"><span class="sb-cible">💪 ${esc(b.effort)}</span></div>` : ""}</div>`).join("")}
          <p class="seance-recup">⏸️ ${esc(x.recup)}</p>
        </li>
        <li><b>🧊 Retour au calme</b><p>${esc(SEANCES_RETOUR)}</p></li>
      </ol>
      <p class="advice">${esc(x.astuce)}</p>
    </div>
  </details>`).join("");
}
if (typeof SEANCES !== "undefined") {
  $("#seances-regles").innerHTML = SEANCES_REGLES.map((t) => `
  <div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p></div></div>`).join("");
  $("#seance-vma-range").addEventListener("input", (e) => setVma(Number(e.target.value)));
  document.querySelectorAll(".seance-step").forEach((b) => b.addEventListener("click", () => setVma(vma + Number(b.dataset.d))));
  $("#seances-plus").addEventListener("click", (e) => {
    if (!e.target.closest("button")) return;
    seancesToutes = true;
    renderSeances();
  });
  const typesSeance = ["Tout", ...new Set(SEANCES.map((x) => x.type))];
  $("#seances-filters").innerHTML = typesSeance.map((t, i) => `<button class="${i ? "" : "on"}">${esc(t)}</button>`).join("");
  $("#seances-filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $("#seances-filters").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    seanceFiltre = b.textContent;
    seancesToutes = false;
    renderSeances();
  });
}

$("#vma-range").addEventListener("input", (e) => setVma(Number(e.target.value)));
document.querySelectorAll(".vma-step").forEach((b) => b.addEventListener("click", () => setVma(vma + Number(b.dataset.d))));

let vmaTest = null;
$("#cooper-dist").addEventListener("input", (e) => {
  const d = Number(e.target.value);
  if (d >= 500 && d <= 2500) {
    vmaTest = d / 100;
    $("#cooper-result").innerHTML = `Ta VMA est d'environ <b>${String(vmaTest.toFixed(1)).replace(".", ",")} km/h</b> 🎉`;
    $("#cooper-use").hidden = false;
  } else {
    vmaTest = null;
    $("#cooper-result").textContent = "Entre ta distance pour connaître ta VMA.";
    $("#cooper-use").hidden = true;
  }
});
$("#cooper-use").addEventListener("click", () => {
  if (!vmaTest) return;
  setVma(vmaTest);
  $("#vma").scrollIntoView({ behavior: "smooth" });
  toast("Allures mises à jour ⚡");
});

/* ---------- Prédicteur de chrono (formule de Riegel) ---------- */
const DISTANCES = [
  { d: 5, nom: "5 km", pctVma: 93.5 },
  { d: 10, nom: "10 km", pctVma: 90 },
  { d: 21.0975, nom: "Semi", pctVma: 86 },
  { d: 42.195, nom: "Marathon", pctVma: 77.5 },
];
setVma(Number(reglages.vma) || vma); // VMA de départ (après DISTANCES, utilisé pour le temps au 10 km)
const chronoTxt = (sec) => {
  const s = Math.round(sec);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return h ? `${h}h${String(m).padStart(2, "0")}'${String(r).padStart(2, "0")}"` : `${m}'${String(r).padStart(2, "0")}"`;
};
const parseChrono = (t) => {
  const m = String(t).match(/(?:(\d+)h)?\s*(\d+)'\s*(\d+)?/);
  return m ? { h: +(m[1] || 0), m: +m[2], s: +(m[3] || 0) } : null;
};
let predDist = 10;
let vmaEstimee = null;
function renderPredict() {
  const total = (+$("#pred-h").value || 0) * 3600 + (+$("#pred-m").value || 0) * 60 + (+$("#pred-s").value || 0);
  if (total < 600) {
    $("#pred-results").innerHTML = `<p class="disclaimer">Entre ton chrono pour voir les prédictions.</p>`;
    $("#pred-vma").innerHTML = "";
    return;
  }
  $("#pred-results").innerHTML = DISTANCES.map((x) => {
    const t = total * Math.pow(x.d / predDist, 1.06);
    const src = Math.abs(x.d - predDist) < 0.01;
    return `<div class="pred ${src ? "src" : ""}"><small>${x.nom}${src ? " · ton chrono" : ""}</small><b>${chronoTxt(t)}</b><span>${fmt(t / x.d)} /km</span></div>`;
  }).join("");
  const ref = DISTANCES.find((x) => Math.abs(x.d - predDist) < 0.01);
  vmaEstimee = Math.round(((predDist / (total / 3600)) / (ref.pctVma / 100)) * 10) / 10;
  $("#pred-vma").innerHTML = `<span>⚡ Ta VMA estimée : <b>${String(vmaEstimee).replace(".", ",")} km/h</b></span><button class="btn btn-small" id="pred-use">Voir mes allures</button>`;
}
$("#pred-dist").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  $("#pred-dist").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
  const nouvelle = Number(b.dataset.d);
  // Le chrono est converti pour la nouvelle distance (formule de Riegel)
  const total = (+$("#pred-h").value || 0) * 3600 + (+$("#pred-m").value || 0) * 60 + (+$("#pred-s").value || 0);
  if (total >= 600 && nouvelle !== predDist) {
    const t = Math.round(total * Math.pow(nouvelle / predDist, 1.06));
    $("#pred-h").value = Math.floor(t / 3600); $("#pred-m").value = Math.floor((t % 3600) / 60); $("#pred-s").value = t % 60;
  }
  predDist = nouvelle;
  renderPredict();
});
["#pred-h", "#pred-m", "#pred-s"].forEach((id) => $(id).addEventListener("input", renderPredict));
/* VMA estimée depuis un temps au 10 km (même calcul que le prédicteur) */
(() => {
  const pct10 = DISTANCES.find((x) => Math.abs(x.d - 10) < 0.01).pctVma;
  const HINTS = {
    vma: "Tu ne connais pas ta VMA ? Entre ton temps au 10 km juste au-dessus, ou fais le test plus bas 👇",
    "10k": `Estimation : on considère qu'un 10 km se court à environ ${pct10} % de la VMA. Ajuste avec + et − si besoin.`,
  };
  function depuis10k() {
    const t = (+$("#vma10-h").value || 0) * 3600 + (+$("#vma10-m").value || 0) * 60 + (+$("#vma10-s").value || 0);
    if (t < 25 * 60 || t > 120 * 60) return;
    setVma((10 / (t / 3600)) / (pct10 / 100), true);
  }
  $("#vma-mode").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const m = b.dataset.m;
    $("#vma-mode").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    $("#vma-10k").hidden = m !== "10k";
    $("#vma-label").textContent = m === "10k" ? "Ma VMA estimée" : "Ma VMA";
    $("#vma-hint").textContent = HINTS[m];
    if (m === "10k") depuis10k();
  });
  ["#vma10-h", "#vma10-m", "#vma10-s"].forEach((id) => $(id).addEventListener("input", depuis10k));
})();
$("#pred-vma").addEventListener("click", (e) => {
  if (!e.target.closest("#pred-use") || !vmaEstimee) return;
  setVma(vmaEstimee);
  $("#vma").scrollIntoView({ behavior: "smooth" });
  toast("Allures mises à jour ⚡");
});
// Raccourcis : remplir avec mes records
const recRaccourcis = RECORDS.map((r) => {
  const dist = DISTANCES.find((x) => x.nom.toLowerCase() === r.dist.toLowerCase());
  const t = parseChrono(r.temps);
  return dist && t ? { ...t, d: dist.d, label: `${r.dist} ${r.temps}` } : null;
}).filter(Boolean);
if (recRaccourcis.length) {
  $("#pred-records").innerHTML = `Mes records : ${recRaccourcis.map((r, i) => `<button data-i="${i}">${esc(r.label)}</button>`).join("")}`;
  $("#pred-records").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const r = recRaccourcis[b.dataset.i];
    $("#pred-h").value = r.h; $("#pred-m").value = r.m; $("#pred-s").value = r.s;
    predDist = r.d;
    $("#pred-dist").querySelectorAll("button").forEach((x) => x.classList.toggle("on", Number(x.dataset.d) === r.d));
    renderPredict();
  });
}
renderPredict();

/* ---------- Temps de passage ---------- */
(() => {
  const FIN = (d) => (Math.abs(d - 21.0975) < 0.01 ? "Arrivée (21,1 km)" : Math.abs(d - 42.195) < 0.01 ? "Arrivée (42,2 km)" : `Arrivée (${d} km)`);
  let dist = 10, strat = 0;
  const km = (x) => String(Math.round(x * 10) / 10).replace(".", ",");
  function render() {
    const total = (+$("#pas-h").value || 0) * 3600 + (+$("#pas-m").value || 0) * 60 + (+$("#pas-s").value || 0);
    if (total < 600) { $("#pas-summary").innerHTML = ""; $("#pas-table").innerHTML = ""; return; }
    const moy = total / dist;
    const e = strat ? 0.02 : 0; // départ prudent : 1re moitié 2 % plus lente, 2e moitié 2 % plus rapide
    const paceAt = (x) => moy * (x < dist / 2 ? 1 + e : 1 - e);
    const temps = (x) => { // temps cumulé à la distance x
      const demi = dist / 2;
      return x <= demi ? x * moy * (1 + e) : demi * moy * (1 + e) + (x - demi) * moy * (1 - e);
    };
    const pas = dist <= 10 ? 1 : 5;
    const reperes = [];
    for (let x = pas; x < dist - 0.01; x += pas) reperes.push({ x, nom: `${x} km` });
    if (dist > 10) reperes.push({ x: dist / 2, nom: "Mi-course", demi: true });
    reperes.sort((a, b) => a.x - b.x);
    reperes.push({ x: dist, nom: FIN(dist), fin: true });
    $("#pas-summary").innerHTML = `<div class="pred src"><small>Allure moyenne</small><b>${fmt(moy)} /km</b><span>${(3600 / moy).toFixed(1).replace(".", ",")} km/h</span></div>` +
      (strat ? `<div class="pred"><small>1re moitié · 2e moitié</small><b>${fmt(paceAt(0))} · ${fmt(paceAt(dist))}</b><span>/km</span></div>` : `<div class="pred"><small>Objectif</small><b>${chronoTxt(total)}</b><span>${km(dist)} km</span></div>`);
    $("#pas-table").innerHTML = `<thead><tr><th>Repère</th><th>Passage</th><th>Allure</th></tr></thead><tbody>${reperes.map((r) => `
      <tr class="${r.fin ? "fin" : r.demi ? "demi" : ""}"><td>${esc(r.nom)}</td><td><b>${chronoTxt(temps(r.x))}</b></td><td>${fmt(paceAt(r.x - 0.001))} /km</td></tr>`).join("")}</tbody>`;
    $("#pas-note").innerHTML = strat
      ? "💡 Départ prudent : tu pars 2 % plus lentement et tu accélères en 2e moitié. Souvent le meilleur moyen de finir fort sans exploser."
      : "💡 Allure régulière : la même allure du début à la fin. Les temps sont des repères, adapte-les au dénivelé et aux sensations du jour.";
  }
  $("#pas-dist").addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) return;
    $("#pas-dist").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    const nouvelle = Number(b.dataset.d);
    // L'objectif est converti pour la nouvelle distance (formule de Riegel)
    const total = (+$("#pas-h").value || 0) * 3600 + (+$("#pas-m").value || 0) * 60 + (+$("#pas-s").value || 0);
    if (total >= 600 && nouvelle !== dist) {
      const t = Math.round(total * Math.pow(nouvelle / dist, 1.06));
      $("#pas-h").value = Math.floor(t / 3600); $("#pas-m").value = Math.floor((t % 3600) / 60); $("#pas-s").value = t % 60;
    }
    dist = nouvelle; render();
  });
  $("#pas-strat").addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) return;
    $("#pas-strat").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    strat = Number(b.dataset.s); render();
  });
  ["#pas-h", "#pas-m", "#pas-s"].forEach((id) => $(id).addEventListener("input", render));
  render();
})();

/* ---------- Règle des 10 % ---------- */
(() => {
  const depart = $("#prog-depart"), but = $("#prog-but"), allege = $("#prog-allege");
  const kmTxt = (k) => String(Math.round(k * 10) / 10).replace(".", ",");
  if (reglages.km) { depart.value = reglages.km.depart; but.value = reglages.km.but; allege.checked = reglages.km.allege !== false; }
  function render() {
    const d = Math.max(5, Number(depart.value) || 0), b = Math.max(5, Number(but.value) || 0);
    garder("km", { depart: depart.value, but: but.value, allege: allege.checked });
    // Semaine 0 = cette semaine, puis +10 % par semaine (ou semaine allégée à -25 %)
    const semaines = [{ km: d, type: "now0" }];
    let pic = d;
    for (let i = 1; pic < b && i <= 40; i++) {
      if (allege.checked && i % 4 === 0) semaines.push({ km: pic * 0.75, type: "light" });
      else { pic = Math.min(b, pic * 1.1); semaines.push({ km: pic, type: pic >= b ? "goal" : "up" }); }
    }
    const nb = semaines.length - 1;
    const maxKm = Math.max(...semaines.map((s) => s.km));
    $("#prog-stats").innerHTML = [
      ["Max la semaine pro", `${kmTxt(Math.min(Math.max(b, d), d * 1.1))} km`],
      [b <= d ? "Objectif" : "Objectif atteint en", b <= d ? "Atteint 🎉" : `${nb} sem.`],
    ].map(([l, v]) => `<div class="pstat"><small>${l}</small><b>${v}</b></div>`).join("");
    $("#prog-chart").innerHTML = semaines.map((s, i) => {
      const cls = s.type === "light" ? "light" : s.type === "goal" ? "now" : "done";
      const h = Math.max(8, Math.round((s.km / maxKm) * 120));
      return `<div class="pw ${cls}" title="${i === 0 ? "Cette semaine" : `Semaine ${i}`} : ${kmTxt(s.km)} km"><span class="km">${Math.round(s.km)}</span><span class="bar" style="height:${h}px"></span><span class="lbl">${i === 0 ? "auj." : i}</span></div>`;
    }).join("");
    $("#prog-chart").setAttribute("aria-label", `De ${kmTxt(d)} à ${kmTxt(b)} km par semaine en ${nb} semaines.`);
  }
  [depart, but, allege].forEach((el) => el.addEventListener("input", render));
  render();
  $("#prog-tips").innerHTML = PROGRESSION_TIPS.map((t) => `
    <div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p></div></div>`).join("");
})();

/* ---------- Jour J : nutrition ---------- */
$("#nutri-regles").innerHTML = NUTRITION_REGLES.map((t) => `
  <div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p></div></div>`).join("");
$("#nutri-dist").innerHTML = NUTRITION_DISTANCES.map((d) => `<div class="dist-tab"><b>${esc(d.dist)}</b><p>${esc(d.texte)}</p></div>`).join("");
const ratzHtml = NUTRITION_RATZ.map((f) => `
  <div class="food"><span class="em">${f.emoji}</span><div><b>${esc(f.nom)}</b><span class="carb">${esc(f.glucides)}</span><p>${esc(f.astuce)}</p></div></div>`).join("");
$("#nutri-ratz").innerHTML = ratzHtml;

/* ---------- Jour J : sac (les cases cochées restent en mémoire dans le navigateur) ---------- */
(() => {
  let coches = {};
  try { coches = JSON.parse(localStorage.getItem("sac-course") || "{}"); } catch {}
  const total = SAC_COURSE.reduce((t, g) => t + g.items.length, 0);
  $("#bag-list").innerHTML = SAC_COURSE.map((g, gi) => `
    <div class="bag-group"><h4>${esc(g.groupe)}</h4>
      ${g.items.map((it, ii) => `<label><input type="checkbox" data-k="${gi}-${ii}" ${coches[`${gi}-${ii}`] ? "checked" : ""}><span>${esc(it)}</span></label>`).join("")}
    </div>`).join("") + `<p class="bag-done" id="bag-done" hidden>🎉 Sac prêt, plus qu'à dormir !</p>`;
  const maj = () => {
    const n = Object.values(coches).filter(Boolean).length;
    $("#bag-bar").style.width = `${(n / total) * 100}%`;
    $("#bag-count").textContent = `${n}/${total}`;
    $("#bag-done").hidden = n < total;
    try { localStorage.setItem("sac-course", JSON.stringify(coches)); } catch {}
  };
  $("#bag-list").addEventListener("change", (e) => {
    if (!e.target.dataset.k) return;
    coches[e.target.dataset.k] = e.target.checked;
    maj();
  });
  $("#bag-reset").addEventListener("click", () => {
    coches = {};
    $("#bag-list").querySelectorAll("input").forEach((i) => (i.checked = false));
    maj();
  });
  maj();
})();

/* ---------- Comparateur gels & électrolytes ---------- */
const GELS_AFFICHES = GELS.filter((g) => !g.cache);
// Note « intérêt nutritionnel » sur 5. Les critères sont expliqués sous le comparateur.
function noteNutri(g) {
  const raisons = [];
  let n = 0;
  if (g.type === "electrolyte") {
    // Le sodium compte le plus ; le magnésium est affiché mais ne compte pas (très peu perdu dans la sueur).
    const na = g.sodium ?? 0, k = g.potassium ?? 0;
    const pNa = na >= 500 ? 4 : na >= 400 ? 3.5 : na >= 300 ? 3 : na >= 200 ? 2 : na >= 100 ? 1 : 0;
    const pK = k >= 100 ? 1 : k >= 50 ? 0.5 : 0;
    n = pNa + pK;
    raisons.push([`${na} mg de sodium`, pNa >= 3]);
    if (k) raisons.push([`Potassium ${k} mg`, pK >= 1]);
  } else {
    let pMix = 0.5, mix = "Une seule sorte de sucre";
    if (g.ratioGF) {
      const [x, y] = g.ratioGF.split(":").map(Number);
      const f = y / x;
      pMix = f >= 0.5 && f <= 1 ? 2 : 1.5;
      mix = `Glucose + fructose ${g.ratioGF}`;
    } else if (g.melange) { pMix = 1.5; mix = "Glucose + fructose"; }
    const c = g.glucides ?? 0;
    const pC = c >= 25 ? 2 : c >= 20 ? 1.5 : c >= 15 ? 1 : 0;
    const na = g.sodium ?? 0;
    const pNa = na >= 100 ? 1 : na >= 50 ? 0.5 : 0;
    n = pMix + pC + pNa;
    raisons.push([mix, pMix >= 1.5], [`${String(c).replace(".", ",")} g par prise`, pC >= 1.5]);
    if (na) raisons.push([`${na} mg de sodium`, pNa >= 0.5]);
  }
  return { note: Math.round(n * 2) / 2, raisons };
}
/* Nuage de points : quantité utile par dose (x) contre prix par dose (y).
   Ligne pointillée = 1 € pour 10 g de glucides (gels) ou pour 500 mg de sodium (électrolytes) :
   les produits sous la ligne sont de bonnes affaires. */
function nuagePrix(el, liste, filtre) {
  const elec = filtre === "electrolytes";
  const cle = elec ? "sodium" : "glucides", unite = elec ? "mg" : "g", base = elec ? 500 : 10;
  const pts = liste.filter((g) => g.prix != null && g[cle]);
  const mixte = (g) => !!(g.ratioGF || g.melange); // glucose + fructose, même règle que la note
  if (pts.length < 3) { el.hidden = true; return; }
  el.hidden = false;
  const W = 340, H = elec ? 250 : 290, m = { l: 34, r: 14, t: 10, b: 34 };
  const pw = W - m.l - m.r, ph = H - m.t - m.b;
  // Électrolytes : axes depuis 0. Gels : tout est entre 15 et 40 g, on zoome pour écarter les points.
  const pasX = elec ? 200 : 5, pasY = 0.5;
  // Petite marge pour qu'aucun point ne tombe pile sur un bord du cadre.
  const minX = elec ? 0 : Math.floor((Math.min(...pts.map((g) => g[cle])) - 1) / pasX) * pasX;
  const minY = elec ? 0 : Math.floor((Math.min(...pts.map((g) => g.prix)) - 0.2) / pasY) * pasY;
  const maxX = Math.ceil((Math.max(...pts.map((g) => g[cle])) * 1.03) / pasX) * pasX;
  const maxY = Math.ceil((Math.max(...pts.map((g) => g.prix)) + 0.05) / pasY) * pasY;
  const sx = (v) => m.l + ((v - minX) / (maxX - minX)) * pw, sy = (v) => m.t + ph - ((v - minY) / (maxY - minY)) * ph;
  const f = (n) => String(n).replace(".", ",");
  const euro = (n) => `${n.toFixed(2).replace(".", ",")} €`;
  // Ligne de référence y = x / base (1 € par « base » unités), coupée au cadre
  const xDeb = Math.max(minX, minY * base), xFin = Math.min(maxX, maxY * base);
  const zone = [[xDeb, minY], [xDeb, xDeb / base], [xFin, xFin / base], [maxX, Math.min(maxY, maxX / base)], [maxX, minY]];
  const ticksX = Array.from({ length: Math.round((maxX - minX) / pasX) + 1 }, (_, i) => minX + i * pasX);
  const ticksY = Array.from({ length: Math.round((maxY - minY) / pasY) + 1 }, (_, i) => minY + i * pasY);
  // Les points presque superposés forment un groupe : un seul nom, et le détail les liste tous.
  const groupes = [];
  pts.forEach((g) => {
    const x = sx(g[cle]), y = sy(g.prix);
    const gr = groupes.find((o) => Math.abs(o.x - x) < 7 && Math.abs(o.y - y) < 7);
    if (gr) gr.items.push(g); else groupes.push({ x, y, items: [g] });
  });
  // Étiquettes : 8 positions autour du point, puis 8 plus loin avec un petit trait ; sinon, le détail au toucher suffit.
  const boites = pts.map((g) => ({ x: sx(g[cle]) - 6, y: sy(g.prix) - 6, w: 12, h: 12 }));
  boites.push({ x: sx(xFin) - 4 - 80, y: sy(xFin / base) + 2, w: 80, h: 12 }); // étiquette de la ligne pointillée
  boites.push({ x: sx(maxX) - 4 - 95, y: sy(minY) - 17, w: 95, h: 13 }); // « bonnes affaires »
  const chevauche = (b) => b.x < 2 || b.x + b.w > W || b.y < 0 || b.y + b.h > m.t + ph || boites.some((o) => b.x < o.x + o.w && o.x < b.x + b.w && b.y < o.y + o.h && o.y < b.y + b.h);
  const court = (g) => (g.marque.length > 14 ? g.marque.split(" ")[0] : g.marque); // « Precision Fuel & Hydration » → « Precision »
  const ordre = [...groupes].sort((a, b) => (b.items.some((g) => g.favori) ? 1 : 0) - (a.items.some((g) => g.favori) ? 1 : 0) || a.x - b.x);
  ordre.forEach((gr) => {
    const t = [...new Set(gr.items.map(court))].join(" · ") + (gr.items.some((g) => g.favori) ? " 💖" : "");
    const w = t.length * 5.6, h = 12, { x, y } = gr;
    for (const d of [8, 18]) {
      const essais = [[d, 0], [-d, 0], [0, -d], [0, d], [d * .7, -d * .7], [d * .7, d * .7], [-d * .7, -d * .7], [-d * .7, d * .7]];
      for (const [dx, dy] of essais) {
        const ancre = dx > 0 ? "start" : dx < 0 ? "end" : "middle";
        const bx = ancre === "start" ? x + dx : ancre === "end" ? x + dx - w : x - w / 2;
        const by = dy < 0 ? y + dy - h : dy > 0 ? y + dy : y - h / 2;
        const b = { x: bx, y: by, w, h };
        if (chevauche(b)) continue;
        boites.push(b);
        gr.label = { x: ancre === "start" ? bx : ancre === "end" ? bx + w : bx + w / 2, y: by + h - 2, ancre, t, trait: d > 8 ? [x + Math.sign(dx) * 6, y + Math.sign(dy) * 6, x + dx * .8, y + (dy < 0 ? dy * .8 : dy > 0 ? dy * .8 : 0)] : null };
        return;
      }
    }
  });
  el.innerHTML = `
    <h3>📈 ${elec ? "Sodium" : "Glucides"} contre prix</h3>
    <p class="chart-sub">Chaque point est un produit. Plus il est <b>à droite</b>, plus il apporte de ${elec ? "sodium" : "glucides"} par dose ; plus il est <b>bas</b>, moins il coûte.</p>
    ${elec ? "" : `<div class="chart-legend"><span><i class="lg-dot"></i>Glucose + fructose</span><span><i class="lg-dot solo"></i>Un seul sucre</span></div>`}
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Nuage de points : ${elec ? "sodium" : "glucides"} par dose en abscisse, prix par dose en ordonnée">
      <polygon class="good" points="${zone.map(([a, b]) => `${sx(a)},${sy(b)}`).join(" ")}"/>
      <g class="grid">${ticksY.map((v) => `<line x1="${m.l}" x2="${m.l + pw}" y1="${sy(v)}" y2="${sy(v)}"/>`).join("")}${ticksX.map((v) => `<line y1="${m.t}" y2="${m.t + ph}" x1="${sx(v)}" x2="${sx(v)}"/>`).join("")}</g>
      <g class="axis">${ticksX.map((v) => `<text x="${sx(v)}" y="${m.t + ph + 13}" text-anchor="middle">${f(v)}</text>`).join("")}${ticksY.map((v) => `<text x="${m.l - 5}" y="${sy(v) + 3}" text-anchor="end">${f(v.toFixed(1))} €</text>`).join("")}</g>
      <text class="axis-title" x="${m.l + pw / 2}" y="${H - 4}" text-anchor="middle">${elec ? "Sodium" : "Glucides"} par dose (${unite})</text>
      <text class="good-label" x="${sx(maxX) - 4}" y="${sy(minY) - 6}" text-anchor="end">🐭 bonnes affaires</text>
      <line class="ref" x1="${sx(xDeb)}" y1="${sy(xDeb / base)}" x2="${sx(xFin)}" y2="${sy(xFin / base)}"/>
      <text class="ref-label" x="${sx(xFin) - 4}" y="${sy(xFin / base) + 12}" text-anchor="end">1 € pour ${base} ${unite}</text>
      ${groupes.map((gr, i) => { const l = gr.label, solo = !elec && gr.items.every((g) => !mixte(g)); return `<g class="pt${solo ? " solo" : ""}" data-i="${i}" tabindex="0" role="button" aria-label="${gr.items.map((g) => `${esc(g.marque)} ${esc(g.nom)} : ${f(g[cle])} ${unite}, ${euro(g.prix)}`).join(" ; ")}">
        <circle class="hit" cx="${gr.x}" cy="${gr.y}" r="13"/>${gr.items.map((g) => `<circle class="dot${!elec && !mixte(g) ? " solo" : ""}" cx="${sx(g[cle])}" cy="${sy(g.prix)}" r="5"/>`).join("")}
        ${l && l.trait ? `<line class="trait" x1="${l.trait[0]}" y1="${l.trait[1]}" x2="${l.trait[2]}" y2="${l.trait[3]}"/>` : ""}
        ${l ? `<text x="${l.x}" y="${l.y}" text-anchor="${l.ancre}">${esc(l.t)}</text>` : ""}</g>`; }).join("")}
    </svg>
    <p class="chart-note">Prix par dose · ligne pointillée : 1 € pour ${base} ${unite} de ${elec ? "sodium" : "glucides"}. Touche un point pour le détail.</p>
    <div class="tip-box" hidden></div>`;
  const tip = el.querySelector(".tip-box"), svg = el.querySelector("svg");
  const fiche = (g) => `<b>${esc(g.marque)}</b>${esc(g.nom)}<br>${f(g[cle])} ${unite} de ${cle} · ${euro(g.prix)} la dose<br>${euro((g.prix / g[cle]) * base)} pour ${base} ${unite}${elec ? "" : `<br>${mixte(g) ? `Glucose + fructose${g.ratioGF ? ` ${g.ratioGF}` : ""}` : "Un seul sucre"}`}`;
  const montre = (gEl) => {
    el.querySelectorAll(".pt.on").forEach((p) => p.classList.remove("on"));
    if (!gEl) { tip.hidden = true; return; }
    gEl.classList.add("on");
    tip.innerHTML = groupes[gEl.dataset.i].items.map(fiche).join("<hr>");
    tip.hidden = false;
    const c = gEl.querySelector(".dot").getBoundingClientRect(), box = el.getBoundingClientRect();
    const x = c.left - box.left + c.width / 2, y = c.top - box.top;
    tip.style.left = `${Math.max(6, Math.min(x - tip.offsetWidth / 2, box.width - tip.offsetWidth - 6))}px`;
    tip.style.top = `${y - tip.offsetHeight - 8 < 0 ? y + 20 : y - tip.offsetHeight - 8}px`;
  };
  svg.addEventListener("pointerover", (e) => montre(e.target.closest(".pt")));
  svg.addEventListener("pointerleave", () => montre(null));
  svg.addEventListener("click", (e) => montre(e.target.closest(".pt")));
  svg.addEventListener("focusin", (e) => montre(e.target.closest(".pt")));
  svg.addEventListener("focusout", () => montre(null));
}
(() => {
  const GROUPES = { gels: GELS_AFFICHES.some((g) => g.type === "alternative") ? "Gels & alternatives" : "Gels", electrolytes: "Électrolytes" };
  const groupe = (g) => (g.type === "electrolyte" ? "electrolytes" : "gels");
  const ratio = (g) => {
    if (!g.prix) return null;
    if (g.type === "electrolyte") return g.sodium ? (g.prix / g.sodium) * 500 : null;
    return g.glucides ? (g.prix / g.glucides) * 10 : null;
  };
  const euro = (n) => `${n.toFixed(2).replace(".", ",")} €`;
  const fmt = (n) => String(n).replace(".", ",");
  let filtre = "gels", tri = "nutri", tous = false;
  const APERCU = 3; // le podium, puis « Voir les autres »

  encadre("#gel-info", GELS_INFO);
  encadre("#elec-info", ELECTROLYTES_INFO);
  const render = () => {
    const liste = GELS_AFFICHES.filter((g) => groupe(g) === filtre);
    const notes = new Map(liste.map((g) => [g, noteNutri(g)]));
    const parPrix = (a, b) => (ratio(a) ?? Infinity) - (ratio(b) ?? Infinity);
    liste.sort(tri === "nutri" ? (a, b) => notes.get(b).note - notes.get(a).note || parPrix(a, b) : parPrix);
    const topNutri = Math.max(...liste.map((g) => notes.get(g).note));
    const topPrix = [...liste].sort(parPrix)[0];
    $("#gel-info").hidden = filtre !== "gels";
    $("#elec-info").hidden = filtre !== "electrolytes";
    $("#gel-unite").textContent = filtre === "gels" ? "Prix pour 10 g de glucides" : "Prix pour 500 mg de sodium";

    nuagePrix($("#gel-chart"), liste, filtre);
    const reduit = !tous && liste.length > APERCU + 1;
    $("#gel-plus").hidden = !reduit;
    $("#gel-plus").innerHTML = reduit ? `<button class="btn" type="button">Voir les ${liste.length - APERCU} autres 👇</button>` : "";
    $("#gel-list").innerHTML = (reduit ? liste.slice(0, APERCU) : liste).map((g, i) => {
      const r = ratio(g), { note, raisons } = notes.get(g);
      const stat = (l, v, u, cls = "") => `<div${cls ? ` class="${cls}"` : ""}><small>${l}</small><b>${v != null ? `${fmt(v)}${u}` : "–"}</b></div>`;
      const badges = [note === topNutri ? `<span class="best b-nutri">💪 Top nutrition</span>` : "", g === topPrix ? `<span class="best">🐭 Meilleur prix</span>` : "", g.favori ? `<span class="best b-fav">💖 Mon choix</span>` : ""].join("");
      const stats = g.type === "electrolyte"
        ? stat("Prix", g.prix != null ? euro(g.prix) : null, "") + stat("Sodium", g.sodium, " mg", "key") + stat("Potassium", g.potassium, " mg") + stat("Magnésium", g.magnesium, " mg")
        : stat("Prix", g.prix != null ? euro(g.prix) : null, "") + stat("Glucides", g.glucides, " g", "key") + stat("Sodium", g.sodium, " mg") + stat("Kcal", g.kcal, "");
      return `
      <article class="card gel">
        <div class="gel-badges"><span class="rang">${i + 1}</span>${badges}</div>
        <span class="brand">${g.pays ? `<span class="flag" title="Marque : ${esc(g.paysNom || "")}">${g.pays}</span> ` : ""}${esc(g.marque)}${g.type === "alternative" ? " · Alternative" : ""}</span>
        <h3>${esc(g.nom)}</h3>
        <div class="meta">${g.format ? `<span>${esc(g.format)}</span>` : ""}${g.cafeine ? `<span class="t-orange">☕ ${g.cafeine} mg caféine</span>` : ""}</div>
        <div class="gel-stats">${stats}</div>
        <div class="gel-scores">
          <div class="gel-ratio nutri"><span>Intérêt nutritionnel</span><b>${fmt(note)}/5</b></div>
          ${r != null ? `<div class="gel-ratio"><span>${filtre === "gels" ? "Pour 10 g de glucides" : "Pour 500 mg de sodium"}</span><b>${euro(r)}</b></div>` : ""}
        </div>
        ${g.type === "electrolyte" && g.sucres > 0 ? `<p class="gel-sugar">⚠️ <b>Attention : contient du sucre</b> (${fmt(g.sucres)} g par dose)</p>` : ""}
        ${g.type === "electrolyte" && g.sucres === 0 ? `<p class="gel-nosugar">✓ Sans sucre</p>` : ""}
        <div class="gel-why">${raisons.map(([t, ok]) => `<span class="${ok ? "ok" : ""}">${ok ? "✓" : "·"} ${esc(t)}</span>`).join("")}</div>
        ${g.sources ? `<p class="gel-src"><b>Sucres :</b> ${esc(g.sources)}</p>` : ""}
        ${g.note ? `<p class="quote">${esc(g.note)}</p>` : ""}
        ${g.prixNote ? `<p class="prix-note">💶 ${esc(g.prixNote)}</p>` : ""}
        ${link(g.url, "Voir le produit")}
      </article>`;
    }).join("");
  };

  $("#gel-filters").innerHTML = Object.entries(GROUPES).map(([k, t]) => `<button data-k="${k}" class="${k === filtre ? "on" : ""}">${t}</button>`).join("");
  $("#gel-filters").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    filtre = b.dataset.k; tous = false;
    $("#gel-filters").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  });
  $("#gel-sort").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    tri = b.dataset.t; tous = false;
    $("#gel-sort").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  });
  $("#gel-plus").addEventListener("click", (e) => {
    if (!e.target.closest("button")) return;
    tous = true;
    render();
  });
  render();
})();

/* ---------- SOS blessure ---------- */
$("#sos-reflexes").innerHTML = SOS_REFLEXES.map((t) => `
  <div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p></div></div>`).join("");
$("#sos-consulter").innerHTML = SOS_CONSULTER.map((s) => `<li>${esc(s)}</li>`).join("");
const liste = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
$("#blessures").innerHTML = BLESSURES.map((b) => `
  <details class="injury">
    <summary><span class="em">${b.emoji}</span><span><b>${esc(b.nom)}</b><small>${esc(b.aka)}</small></span></summary>
    <div class="injury-body">
      <div><h4>🔎 Ça ressemble à quoi ?</h4><p>${esc(b.symptomes)}</p></div>
      <div><h4>🛟 Ce que je fais</h4>${liste(b.quoiFaire)}</div>
      <div><h4>💪 Le renfo du kiné</h4>${liste(b.renfo)}</div>
      ${b.attention ? `<p class="alert">⚠️ ${esc(b.attention)}</p>` : ""}
      ${b.video && b.video !== "#"
        ? `<a class="btn" href="${esc(b.video)}" target="_blank" rel="noopener">▶️ Voir la vidéo renfo</a>`
        : `<p class="novideo">▶️ Vidéo renfo bientôt disponible</p>`}
    </div>
  </details>`).join("");
if (typeof MON_KINE !== "undefined" && MON_KINE.nom && !MON_KINE.nom.includes("À REMPLIR")) {
  $("#mon-kine").innerHTML = `
  <span class="em">🩺</span>
  <div><b>${esc(MON_KINE.nom)}</b><p>${esc(MON_KINE.texte)}</p>${link(MON_KINE.lien, "Prendre rendez-vous")}</div>`;
} else {
  $("#mon-kine").remove();
}

/* ---------- La science ---------- */
const VERDICTS = { oui: "✅ Ça marche", bof: "🤷 Ça dépend", non: "❌ Inutile" };
const pubmed = (titre) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(titre)}`;
function sciCard(s) {
  return `
    <details class="card sci">
      <summary><span class="verdict v-${s.verdict}">${VERDICTS[s.verdict]}</span><h3><span>${s.emoji}</span>${esc(s.nom)}</h3></summary>
      <div class="sci-body">
        <p>${esc(s.resume)}</p>
        <p class="advice">${esc(s.conseil)}</p>
        <div class="studies">📚 ${s.etudes.map((e) => `<a href="${pubmed(e.titre)}" target="_blank" rel="noopener">${esc(e.ref)}</a>`).join(" · ")}</div>
      </div>
    </details>`;
}
// Les compléments (rubrique à part), puis la récup (dans « Récup & fatigue »)
[["science-list", "Compléments"], ["recup-list", "Récup"]].forEach(([id, categorie]) => {
  $("#" + id).classList.add("sci-list");
  $("#" + id).innerHTML = SCIENCE.filter((s) => s.categorie === categorie).map(sciCard).join("");
});

/* ---------- Mentions légales ---------- */
$("#mentions-texte").innerHTML = MENTIONS_LEGALES.map((p) => `<p>${p}</p>`).join("");

/* ---------- À propos ---------- */
$("#about-text").innerHTML = A_PROPOS.map((p) => `<p>${esc(p)}</p>`).join("");

/* ---------- Tous les liens vers d'autres sites s'ouvrent dans un nouvel onglet ---------- */
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || a.target === "_blank") return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) {
    e.preventDefault();
    window.open(url.href, "_blank", "noopener");
  }
});
document.querySelectorAll("a[href^='http']").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });

/* ---------- Starter pack coureur débutant ---------- */
(() => {
  const euros = (a, b) => (b === 0 ? "gratuit" : a === b ? `${a} €` : `${a} à ${b} €`);
  $("#starter-kit").innerHTML = STARTER_KIT.map((k) => `
    <div class="food${k.indispensable ? "" : " bonus"}"><span class="em">${k.emoji}</span><div>
      <b>${esc(k.nom)}</b><span class="carb">${euros(k.prixMin, k.prixMax)}</span>${k.indispensable ? "" : `<span class="carb bonus-tag">bonus</span>`}
      <p>${esc(k.astuce)}</p></div></div>`).join("");
  const ess = STARTER_KIT.filter((k) => k.indispensable);
  const min = ess.reduce((t, k) => t + k.prixMin, 0), max = ess.reduce((t, k) => t + k.prixMax, 0);
  $("#starter-budget").innerHTML = `<span>🐭 Budget pour démarrer</span><b>${min} à ${max} €</b><small>(seulement l'indispensable)</small>`;
  const progTabs = $("#starter-prog-tabs");
  const showProg = (id) => {
    const p = STARTER_PROGRAMMES.find((x) => x.id === id) || STARTER_PROGRAMMES[0];
    progTabs.innerHTML = STARTER_PROGRAMMES.map((x) => `<button role="tab" data-id="${x.id}" aria-selected="${x === p}" class="${x === p ? "on" : ""}">${x.emoji} ${esc(x.onglet)}</button>`).join("");
    $("#starter-prog-titre").textContent = `🗓️ ${p.titre}`;
    $("#starter-prog-intro").textContent = p.intro;
    $("#starter-prog").innerHTML = p.seances.map((s, i) => `<div class="dist-tab"><b>Sem. ${i + 1}</b><div>${s.map((x, k) => `<p><b class="seance-l">${"ABC"[k]}</b> ${esc(x)}</p>`).join("")}</div></div>`).join("");
  };
  progTabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) showProg(b.dataset.id); });
  showProg(STARTER_PROGRAMMES[0].id);
  const tips = (l) => l.map((t) => `<div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p>${t.lien ? `<a class="card-link" href="#${t.lien[0]}">${esc(t.lien[1])}</a>` : ""}</div></div>`).join("");
  $("#starter-regles").innerHTML = tips(STARTER_REGLES);
  $("#starter-erreurs").innerHTML = tips(STARTER_ERREURS).replace("la rubrique SOS", `la rubrique <a href="#sos">SOS</a>`);
  $("#starter-stress").innerHTML = STARTER_STRESS.map((t) => `<div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p>${t.lien ? `<a class="card-link" href="#${t.lien[0]}">${esc(t.lien[1])}</a>` : ""}</div></div>`).join("");
  $("#starter-applis").innerHTML = STARTER_APPLIS.map((a) => `
    <div class="tip"><span class="em">📲</span><div><b>${esc(a.nom)}</b><p>${esc(a.texte)}</p>${link(a.url, "Découvrir")}</div></div>`).join("");
})();

/* ---------- Courir dans Paris ---------- */
$("#starter-paris").innerHTML = PARIS_PRATIQUE.map((p) => `
  <div class="tip"><span class="em">${p.emoji}</span><div><b>${esc(p.nom)}</b><p>${esc(p.texte)}</p>${link(p.url, "Ouvrir la carte")}</div></div>`).join("");

/* ---------- Calculateur de glucides ---------- */
(() => {
  let entraine = false, parGel = 25;
  const compote = GELS.find((g) => g.type === "alternative");
  const hm = (min) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)}h${String(min % 60).padStart(2, "0")}`);
  const euro = (n) => n.toFixed(2).replace(".", ",") + " €";

  const rg = reglages.glucides;
  if (rg) {
    entraine = !!rg.entraine; parGel = Number(rg.parGel) || 25;
    $("#carb-h").value = rg.h; $("#carb-m").value = rg.m;
    marquer("#carb-preset", "t", Number(rg.h) * 60 + Number(rg.m));
    marquer("#carb-gut", "g", entraine ? 1 : 0);
    marquer("#carb-gel", "q", parGel);
  }
  function calc() {
    garder("glucides", { h: $("#carb-h").value, m: $("#carb-m").value, entraine, parGel });
    const duree = (Number($("#carb-h").value) || 0) * 60 + (Number($("#carb-m").value) || 0);
    let parHeure;
    if (duree < 60) parHeure = 0;
    else if (duree < 90) parHeure = 30;
    else if (duree < 150) parHeure = entraine ? 60 : 45;
    else parHeure = entraine ? 80 : 60;

    if (!parHeure) {
      $("#carb-result").innerHTML = `<div class="carb-zero">💧 <b>Pas besoin de manger pendant la course !</b> Sous 1 h, les réserves suffisent. Un bon repas la veille, un petit-déjeuner 2 à 3 h avant et de l'eau si besoin.</div>`;
      return;
    }
    // Une prise = un gel, la 1re vers 30 min, puis à intervalle régulier
    const ecart = Math.max(15, Math.round((parGel / parHeure) * 60 / 5) * 5);
    const prises = [];
    for (let t = 30; t <= duree - 10; t += ecart) prises.push(t);
    const total = prises.length * parGel;
    const nbGels = prises.length, nbComp = Math.ceil(total / compote.glucides);

    $("#carb-result").innerHTML = `
      <div class="pred-results">
        <div class="pred src"><small>Par heure</small><b>${parHeure} g</b><span>de glucides</span></div>
        <div class="pred"><small>Au total</small><b>${total} g</b><span>en ${prises.length} prise${prises.length > 1 ? "s" : ""} de ${parGel} g</span></div>
      </div>
      <div class="carb-plan"><b>⏱️ Quand manger ?</b><div>${prises.map((t) => `<span>${hm(t)}</span>`).join("")}</div></div>
      <div class="carb-eq">
        <div><b>${nbGels} gel${nbGels > 1 ? "s" : ""}</b> de ${parGel} g de glucides<span>à emporter</span></div>
        <div><b>ou ${nbComp} compote${nbComp > 1 ? "s" : ""}</b> à boire<span>≈ ${euro(nbComp * compote.prix)} 🐭</span></div>
      </div>`;
  }

  $("#carb-preset").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $("#carb-preset").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    $("#carb-h").value = Math.floor(b.dataset.t / 60); $("#carb-m").value = b.dataset.t % 60; calc();
  });
  $("#carb-gut").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    entraine = b.dataset.g === "1";
    $("#carb-gut").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); calc();
  });
  $("#carb-gel").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    parGel = Number(b.dataset.q);
    $("#carb-gel").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); calc();
  });
  ["#carb-h", "#carb-m"].forEach((s) => $(s).addEventListener("input", () => {
    $("#carb-preset").querySelectorAll("button").forEach((x) => x.classList.remove("on")); calc();
  }));
  calc();
})();

/* ---------- Univers : accueil + une page par univers (navigation par #ancre) ---------- */
(() => {
  const main = $("main");
  const hub = $("#themes");
  const titreBase = document.title;

  // Tuiles de l'accueil
  hub.innerHTML = UNIVERS.map((u, i) => `
    <a href="#${u.id}" class="tile ${u.couleur}${i === 0 || (UNIVERS.length % 2 === 0 && i === UNIVERS.length - 1) ? " t-wide" : ""}">
      <b>${u.emoji}</b><span>${esc(u.nom)}<small>${esc(u.texte)}</small></span></a>`).join("");

  // Une page par univers : on y déplace ses rubriques, dans l'ordre
  const pages = {}, ouVa = {}; // ouVa : id d'ancre -> id d'univers
  UNIVERS.forEach((u) => {
    const page = document.createElement("div");
    page.className = "univers"; page.id = `u-${u.id}`;
    const autres = UNIVERS.filter((x) => x !== u);
    page.innerHTML = `
      <div class="u-head">
        <a href="#themes" class="u-back">← Accueil</a>
        <h1 class="u-title"><span class="u-emoji ${u.couleur}">${u.emoji}</span>${esc(u.nom)}</h1>
        <p class="u-text">${esc(u.texte)}</p>
      </div>
      <nav class="u-tabs" aria-label="Rubriques de ${esc(u.nom)}">
        ${u.rubriques.map(([id, nom]) => `<a href="#${id}" data-id="${id}">${esc(nom)}</a>`).join("")}
      </nav>
      <div class="u-body"></div>
      <div class="u-foot">
        <h3 class="sub">Les autres thèmes</h3>
        <div class="tiles u-more">${autres.map((x) => `<a href="#${x.id}" class="tile ${x.couleur}"><b>${x.emoji}</b><span>${esc(x.nom)}</span></a>`).join("")}</div>
      </div>`;
    const body = page.querySelector(".u-body");
    // Une rubrique = un onglet. Si plusieurs rubriques sont dans la même section (ex. Jour J),
    // on la découpe à leurs sous-titres : chaque morceau va dans son propre onglet.
    const morceaux = {}, parSection = new Map();
    u.rubriques.forEach(([id]) => {
      const el = document.getElementById(id);
      if (!el) return;
      const section = el.closest("section.section") || el;
      if (!parSection.has(section)) parSection.set(section, []);
      parSection.get(section).push(id);
    });
    parSection.forEach((ids, section) => {
      const enfants = [...section.children];
      const debut = (id) => {
        let x = document.getElementById(id);
        if (x === section) return 0;
        while (x.parentElement !== section) x = x.parentElement;
        return enfants.indexOf(x);
      };
      const reperes = ids.map((id) => [id, debut(id)]).sort((a, b) => a[1] - b[1]);
      reperes[0][1] = 0;
      reperes.forEach(([id, d], i) => {
        if (i === 0) { morceaux[id] = section; return; }
        const fin = i + 1 < reperes.length ? reperes[i + 1][1] : enfants.length;
        const part = document.createElement("section");
        part.className = section.className;
        enfants.slice(d, fin).forEach((n) => part.appendChild(n));
        morceaux[id] = part;
      });
    });
    const presentes = u.rubriques.filter(([id]) => morceaux[id]);
    presentes.forEach(([id], i) => {
      const panel = document.createElement("div");
      panel.className = "u-panel"; panel.dataset.id = id;
      panel.appendChild(morceaux[id]);
      const suite = presentes[i + 1];
      if (suite) panel.insertAdjacentHTML("beforeend", `<a class="u-next" href="#${suite[0]}"><small>Rubrique suivante</small>${esc(suite[1])} →</a>`);
      body.appendChild(panel);
      ouVa[id] = u.id;
      if (morceaux[id].id) ouVa[morceaux[id].id] = u.id;
    });
    ouVa[u.id] = u.id;
    (u.anciens || []).forEach((a) => { ouVa[a] ??= u.id; });
    pages[u.id] = page;
  });
  // Les pages se suivent juste après les tuiles
  let apres = hub;
  UNIVERS.forEach((u) => { apres.after(pages[u.id]); apres = pages[u.id]; });
  // Tout élément dans une page (ex. #cooper) trouve aussi son univers
  Object.values(pages).forEach((p) => p.querySelectorAll(".u-body [id]").forEach((el) => { ouVa[el.id] ??= p.id.slice(2); }));

  let actuel = null;
  function compterVisite(path, title) {
    const go = () => window.goatcounter?.count?.({ path, title });
    if (window.goatcounter?.count) go();
    else window.addEventListener("load", go, { once: true });
  }
  function afficher() {
    const cible = decodeURIComponent(location.hash.slice(1));
    const u = ouVa[cible] || null;
    const changement = u !== actuel || !afficher.vu;
    actuel = u;
    // Statistiques : chaque thème ouvert compte comme une page (« / » = l'accueil)
    if (changement) compterVisite(u ? `/${u}` : "/", u ? UNIVERS.find((x) => x.id === u).nom : "Accueil");
    afficher.vu = true;
    document.body.classList.toggle("in-u", !!u);
    Object.entries(pages).forEach(([id, p]) => p.classList.toggle("on", id === u));
    document.title = u ? `${UNIVERS.find((x) => x.id === u).nom} · ${titreBase}` : titreBase;

    const el = cible && document.getElementById(cible);
    if (!u) {
      if (el && el.offsetParent !== null) requestAnimationFrame(() => el.scrollIntoView({ behavior: changement ? "instant" : "smooth", block: "start" }));
      else if (changement) window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    // Dans un thème : on n'affiche que l'onglet de la cible (le premier si on arrive par la tuile)
    const page = pages[u];
    const panneaux = [...page.querySelectorAll(".u-panel")];
    const panneau = (cible !== u && el && el.closest(".u-panel")) || panneaux[0];
    const autreOnglet = !panneau.classList.contains("on");
    panneaux.forEach((p) => p.classList.toggle("on", p === panneau));
    const tabs = [...page.querySelectorAll(".u-tabs a")];
    tabs.forEach((t) => t.classList.toggle("on", t.dataset.id === panneau.dataset.id));
    const actif = tabs.find((t) => t.classList.contains("on"));
    requestAnimationFrame(() => {
      if (actif) actif.parentElement.scrollTo({ left: actif.offsetLeft - 16, behavior: "smooth" });
      if (cible === u || !el) { window.scrollTo({ top: 0, behavior: "instant" }); return; }
      if (cible === panneau.dataset.id) {
        // Début de l'onglet : on remonte juste sous la barre d'onglets (sans redescendre si on est déjà au-dessus)
        const haut = page.querySelector(".u-body").getBoundingClientRect().top + window.scrollY - 124;
        if (changement || window.scrollY > haut) window.scrollTo({ top: changement ? 0 : haut, behavior: "instant" });
      } else el.scrollIntoView({ behavior: changement || autreOnglet ? "instant" : "smooth", block: "start" });
    });
  }

  window.addEventListener("hashchange", afficher);
  afficher();
})();

/* ---------- Playlists Spotify ---------- */
(() => {
  const idSpotify = (url) => (url || "").match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album)\/([A-Za-z0-9]+)/);
  $("#playlists-list").innerHTML = PLAYLISTS.map((p) => {
    const m = idSpotify(p.lien);
    return `
    <article class="playlist${m ? "" : " soon"}">
      <div class="pl-head"><span class="em">${p.emoji}</span><div><b>${esc(p.nom)}</b><p>${esc(p.pour)}</p></div>${m ? "" : `<span class="pl-soon">Bientôt</span>`}</div>
      ${m ? `<iframe class="pl-embed" title="Playlist ${esc(p.nom)}" src="https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator" height="152" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
      ${link(p.lien, "Ouvrir dans Spotify")}` : ""}
    </article>`;
  }).join("");
})();

/* ---------- Principes, échauffement, technique ---------- */
(() => {
  const tips = (arr) => arr.map((t) => `
  <div class="tip"><span class="em">${t.emoji}</span><div>${t.tag ? `<span class="mini-tag tip-tag">${esc(t.tag)}</span>` : ""}<b>${esc(t.titre)}</b><p>${esc(t.texte)}</p>${t.lien ? `<a class="card-link" href="#${t.lien[0]}">${esc(t.lien[1])}</a>` : ""}</div></div>`).join("");
  const remplir = (id, arr) => { const el = document.getElementById(id); if (el && typeof arr !== "undefined") el.innerHTML = tips(arr); };
  if (typeof PRINCIPES !== "undefined") remplir("principes-list", PRINCIPES);
  if (typeof ZONES !== "undefined") $("#zones").innerHTML = ZONES.map((z) => `
    <div class="zone t-${z.couleur}">
      <div class="pace-head"><b>${z.emoji} ${esc(z.nom)}</b><span class="pct">${esc(z.pct)}</span></div>
      <p class="zone-parole">🗣️ ${esc(z.parole)}</p>
      <p>${esc(z.usage)}</p>
    </div>`).join("");
  if (typeof ECHAUFFEMENT_ETAPES !== "undefined") $("#echauffement-etapes").innerHTML = ECHAUFFEMENT_ETAPES.map((e) => `
    <li><div><b>${esc(e.titre)}</b><span class="warmup-duree">${esc(e.duree)}</span></div><p>${esc(e.texte)}</p></li>`).join("");
  if (typeof GAMMES !== "undefined") remplir("gammes", GAMMES);
  if (typeof ECHAUFFEMENT_SITUATIONS !== "undefined") remplir("echauffement-situations", ECHAUFFEMENT_SITUATIONS);
  if (typeof TECHNIQUE !== "undefined") remplir("technique-list", TECHNIQUE);

  // Construire sa prépa
  if (typeof PREPA_PHASES !== "undefined") $("#prepa-phases").innerHTML = PREPA_PHASES.map((e) => `
    <li><div><b>${esc(e.titre)}</b><span class="warmup-duree">${esc(e.duree)}</span></div><p>${esc(e.texte)}</p></li>`).join("");
  if (typeof PREPA_DUREES !== "undefined") $("#prepa-durees").innerHTML = PREPA_DUREES.map((d) => `
    <div class="zone t-${d.couleur}">
      <div class="pace-head"><b>${d.emoji} ${esc(d.nom)}</b><span class="pct">${esc(d.semaines)}</span></div>
      <p>${esc(d.texte)}</p>
    </div>`).join("");
  remplir("prepa-imprevus", typeof PREPA_IMPREVUS !== "undefined" ? PREPA_IMPREVUS : undefined);

  // Récup & fatigue
  remplir("recup-piliers", typeof RECUP_PILIERS !== "undefined" ? RECUP_PILIERS : undefined);
  remplir("fatigue-signes", typeof FATIGUE_SIGNES !== "undefined" ? FATIGUE_SIGNES : undefined);
  remplir("fatigue-quoi", typeof FATIGUE_QUOI_FAIRE !== "undefined" ? FATIGUE_QUOI_FAIRE : undefined);
  if (typeof RED_S !== "undefined") $("#red-s").textContent = RED_S;

  // La piste
  remplir("piste-infos", typeof PISTE_INFOS !== "undefined" ? PISTE_INFOS : undefined);
  remplir("piste-regles", typeof PISTE_REGLES !== "undefined" ? PISTE_REGLES : undefined);
  if (typeof PISTE_PARIS !== "undefined") $("#piste-paris").textContent = `📍 ${PISTE_PARIS}`;

  // Ce que te dit ta montre (avec un badge de fiabilité)
  const FIAB = { 3: "Fiable", 2: "En tendance", 1: "Juste indicatif" };
  if (typeof MONTRE !== "undefined" && $("#montre-list")) $("#montre-list").innerHTML = MONTRE.map((t) => `
    <div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)} <span class="fiab f${t.fiable}">${FIAB[t.fiable] || ""}</span></b><p>${esc(t.texte)}</p>${t.lien ? `<a class="card-link" href="#${t.lien[0]}">${esc(t.lien[1])}</a>` : ""}</div></div>`).join("");

  // Mental & stratégie de course
  if (typeof MENTAL_TIERS !== "undefined" && $("#mental-tiers")) $("#mental-tiers").innerHTML = MENTAL_TIERS.map((e) => `
    <li><div><b>${esc(e.titre)}</b><span class="warmup-duree">${esc(e.duree)}</span></div><p>${esc(e.texte)}</p></li>`).join("");
  if (typeof MENTAL_DISTANCES !== "undefined" && $("#mental-distances")) $("#mental-distances").innerHTML = MENTAL_DISTANCES.map((d) => `
    <div class="zone t-${d.couleur}">
      <div class="pace-head"><b>${d.emoji} ${esc(d.nom)}</b></div>
      <p class="plan-tag">🎯 ${esc(d.plan)}</p>
      <p>${esc(d.texte)}</p>
    </div>`).join("");
  remplir("mental-outils", typeof MENTAL_OUTILS !== "undefined" ? MENTAL_OUTILS : undefined);
  remplir("mental-dur", typeof MENTAL_DUR !== "undefined" ? MENTAL_DUR : undefined);
})();

/* ---------- Zones cardio (méthode de Karvonen) ---------- */
(() => {
  if (typeof ZONES_CARDIO === "undefined" || !$("#fc-zones")) return;
  const age = $("#fc-age"), repos = $("#fc-repos"), max = $("#fc-max");
  const r = reglages.cardio;
  if (r) { if (r.age) age.value = r.age; if (r.repos) repos.value = r.repos; if (r.max) max.value = r.max; }
  function render() {
    garder("cardio", { age: age.value, repos: repos.value, max: max.value });
    const a = Math.min(90, Math.max(12, Number(age.value) || 30));
    const fcRepos = Math.min(110, Math.max(30, Number(repos.value) || 60));
    const saisie = Number(max.value);
    const connue = saisie >= 120 && saisie <= 230;
    const fcMax = connue ? saisie : Math.round(208 - 0.7 * a);
    const reserve = fcMax - fcRepos;
    $("#fc-stats").innerHTML = [
      [connue ? "Ma FC max" : "FC max estimée", `${fcMax} bpm`],
      ["FC de réserve", reserve > 30 ? `${reserve} bpm` : "—"],
    ].map(([l, v]) => `<div class="pstat"><small>${l}</small><b>${v}</b></div>`).join("");
    if (reserve <= 30) {
      $("#fc-zones").innerHTML = `<p class="disclaimer">🤔 Ta FC max doit être bien plus haute que ta FC au repos : vérifie tes chiffres.</p>`;
      return;
    }
    const bpm = (pct) => Math.round(fcRepos + (reserve * pct) / 100);
    $("#fc-zones").innerHTML = ZONES_CARDIO.map((z) => `
    <div class="pace t-${z.couleur}">
      <div class="pace-head"><b>${z.emoji} ${esc(z.nom)}</b><span class="pct">${z.min}-${z.max} %</span></div>
      <div class="pace-main fc-bpm">${bpm(z.min)} → ${bpm(z.max)}<small> bpm</small></div>
      <div class="pace-splits"><span>Ressenti ${esc(z.rpe)}</span><span>${esc(z.vma)}</span></div>
      <p>${esc(z.usage)}</p>
    </div>`).join("");
  }
  [age, repos, max].forEach((el) => el.addEventListener("input", render));
  render();
})();

/* ---------- Sports complémentaires : liste + calculateur ---------- */
(() => {
  if (typeof ALTERNATIVES === "undefined") return;
  const chiffre = (n) => String(n).replace(".", ",");
  const ratioTxt = (r) => (r[0] === r[1] ? `× ${chiffre(r[0])}` : `× ${chiffre(r[0])} à ${chiffre(r[1])}`);
  $("#alt-list").innerHTML = ALTERNATIVES.map((a) => `
    <div class="tip"><span class="em">${a.emoji}</span><div>
      <b>${esc(a.nom)} <span class="alt-ratio">${ratioTxt(a.ratio)}</span></b>
      <p>${esc(a.texte)}</p>
      <p>🐭 ${esc(a.astuce)}</p>
      <p class="alt-ok">✅ ${esc(a.ok)}</p>
      <p class="alt-warn">⚠️ ${esc(a.attention)}</p>
    </div></div>`).join("");
  if (typeof ALTERNATIVES_REGLES !== "undefined") $("#alt-regles").innerHTML = ALTERNATIVES_REGLES.map((t) => `
    <div class="tip"><span class="em">${t.emoji}</span><div><b>${esc(t.titre)}</b><p>${esc(t.texte)}</p></div></div>`).join("");

  const sport = $("#alt-sport"), min = $("#alt-min");
  sport.innerHTML = ALTERNATIVES.map((a, i) => `<option value="${i}">${a.emoji} ${esc(a.nom)}</option>`).join("");
  const r = reglages.alternatives;
  if (r) { if (ALTERNATIVES[r.sport]) sport.value = r.sport; if (Number(r.min) > 0) min.value = r.min; }
  const arrondi = (n) => Math.max(5, Math.round(n / 5) * 5);
  function render() {
    const a = ALTERNATIVES[sport.value] || ALTERNATIVES[0];
    const m = Math.min(300, Math.max(5, Number(min.value) || 60));
    const lo = arrondi(m / a.ratio[1]), hi = arrondi(m / a.ratio[0]);
    $("#alt-stats").innerHTML = [
      ["Ça remplace environ", lo === hi ? `${lo} min de course` : `${lo} à ${hi} min de course`],
      ["Pour 1 min de course", `${ratioTxt(a.ratio).replace("× ", "")} min`],
    ].map(([l, v]) => `<div class="pstat"><small>${l}</small><b>${v}</b></div>`).join("");
    garder("alternatives", { sport: sport.value, min: min.value });
  }
  [sport, min].forEach((el) => el.addEventListener("input", render));
  render();
})();

/* ---------- Liens rapides (LIENS_RAPIDES dans content.js) ---------- */
if (typeof LIENS_RAPIDES !== "undefined" && LIENS_RAPIDES.length) {
  $("#quick").innerHTML = `<span class="quick-title">⚡ Mes incontournables</span>` +
    LIENS_RAPIDES.map((l) => `<a href="#${esc(l.ancre)}">${esc(l.emoji)} ${esc(l.nom)}</a>`).join("");
} else $("#quick").hidden = true;

/* ---------- Bouton « Partager » sur les calculateurs ---------- */
(() => {
  const OUTILS = [
    ["plannings", "Ta semaine type"],
    ["vma", "Tes allures selon ta VMA"],
    ["predict", "Prédis ton chrono"],
    ["cardio", "Tes zones cardio"],
    ["seances", "Les séances types"],
    ["progression", "Augmenter son kilométrage sans se blesser"],
    ["glucides", "Calcule tes besoins en glucides"],
    ["gels", "Le comparateur de gels"],
  ];
  OUTILS.forEach(([id, titre]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const titreEl = el.matches("h2, h3") ? el : el.querySelector(".section-head h2, h3.sub");
    if (!titreEl) return;
    const btn = document.createElement("button");
    btn.className = "share-btn";
    btn.type = "button";
    btn.innerHTML = "🔗 Partager";
    btn.setAttribute("aria-label", `Partager : ${titre}`);
    btn.addEventListener("click", async () => {
      const url = `${location.origin}${location.pathname}#${id}`;
      const texte = `${titre}, chez ${SITE.prenom} 🐭`;
      if (navigator.share) {
        try { await navigator.share({ title: texte, url }); } catch {}
        return;
      }
      try { await navigator.clipboard.writeText(url); }
      catch {
        const t = Object.assign(document.createElement("textarea"), { value: url });
        document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
      }
      toast("Lien copié 🔗");
    });
    titreEl.after(btn);
  });
})();

/* ---------- Bouton « remonter en haut » ---------- */
(() => {
  const btn = $("#to-top");
  let tic;
  const maj = () => { btn.hidden = window.scrollY < 900; };
  window.addEventListener("scroll", () => { cancelAnimationFrame(tic); tic = requestAnimationFrame(maj); }, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  maj();
})();
