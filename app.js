/* Questionnaire Sabrina, version 2 allégée. Aucune dépendance, aucune donnée envoyée. */

const DATA = [
  { n: 1, titre: "Post d'opinion", mots: 278, page: 4,
    ouv: "Utiliser l'IA pour faire son site de BTP ? « la façade est aux normes. Les fondations, je sais pas »",
    fin: "La première vous fait gagner une semaine, la seconde vous fait gagner des clients. Alors, l'IA, oui ou non ?" },
  { n: 2, titre: "Post pédagogique", mots: 250, page: 5,
    ouv: "Entrepreneur du BTP, pour créer votre site vous-même avec l'IA, voici la check-list à suivre pour que ça marche (c'est assez simple) :",
    fin: "30 minutes, un regard extérieur sans filtre, et 3 points concrets. On en parle ?" },
  { n: 3, titre: "Étude de cas", mots: 218, page: 6,
    ouv: "C'est l'histoire de Romain. Il tient une menuiserie à Douai, qui fabrique des fenêtres en bois depuis douze ans.",
    fin: "Le métier de Romain est resté le même, c'est sa vitrine qui a changé." },
  { n: 4, titre: "Post liste", mots: 193, page: 7,
    ouv: "Mon top 5 des correctifs que j'applique quand je pilote la refonte du site d'une entreprise du bâtiment (le 3e va vous étonner !) :",
    fin: "J'ai une question pour vous : si vous pouviez changer UN point de votre site aujourd'hui, ce serait lequel ?" },
  { n: 5, titre: "Post d'appel à l'action", mots: 46, page: 8,
    ouv: "Analyse de site 5 minutes chrono Flash",
    fin: "Comme ça, à brut. Go 👇" },
  { n: 6, titre: "Post coulisses", mots: 190, page: 9,
    ouv: "J'ai mis trois ans à l'assumer : je ne veux plus travailler avec tout le monde. (Attention, ce post risque de vous vexer !)",
    fin: "Si vous me suivez depuis un moment, vous verrez la différence dans les prochaines semaines." },
  { n: 7, titre: "Post débat entre pairs", mots: 160, page: 10,
    ouv: "« Ouais, WordPress, c'est le top pour faire un site web. » « N'importe quoi, c'est fini WordPress, Webflow c'est mieux »",
    fin: "Et vous, quand un client vous répond « je m'en fous, tant que ça tourne », vous partez de ses critères ou de votre outil fétiche ?" },
  { n: 8, titre: "Post d'alerte", mots: 242, page: 11,
    ouv: "Je code et fabrique mes propres outils, mais je veux signaler un point important : les outils codés avec l'IA que l'on met à disposition peuvent contenir les données de nos clients.",
    fin: "Et vous, savez-vous où vont vos documents ? Un partage peut éviter une mauvaise surprise à un confrère." },
  { n: 9, titre: "Post humour", mots: 157, page: 12,
    ouv: "Mon plus grand défi de la semaine ? Résister à l'envie d'envoyer promener les messages de prospection automatique !",
    fin: "Et je réponds toujours à celles et ceux qui me parlent vraiment !" }
];

const KEY = "sabrina-questionnaire-v2";
const store = (() => {
  try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); return localStorage; }
  catch (e) { return null; }
})();

function blank() {
  const s = { q1: "", q2: "", items: {} };
  DATA.forEach(d => { s.items[d.n] = { note: 0, com: "" }; });
  return s;
}

function load() {
  if (!store) return blank();
  try {
    const raw = store.getItem(KEY);
    if (!raw) return blank();
    const p = JSON.parse(raw);
    const s = blank();
    s.q1 = p.q1 || "";
    s.q2 = p.q2 || "";
    DATA.forEach(d => {
      const it = (p.items && p.items[d.n]) || {};
      s.items[d.n] = { note: Number(it.note) || 0, com: it.com || "" };
    });
    return s;
  } catch (e) { return blank(); }
}

let state = load();

const el = (s, r = document) => r.querySelector(s);
const els = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nf = n => String(n).replace(".", ",");

function save() {
  if (!store) { el("#saveState").textContent = "Aperçu sans sauvegarde"; return; }
  try {
    store.setItem(KEY, JSON.stringify(state));
    const d = new Date();
    el("#saveState").textContent = "Sauvegardé à " + String(d.getHours()).padStart(2, "0") + " h " + String(d.getMinutes()).padStart(2, "0");
  } catch (e) { el("#saveState").textContent = "Sauvegarde indisponible"; }
}

function cardHTML(d) {
  const radios = [1, 2, 3, 4, 5].map(v =>
    `<label><input type="radio" name="n-${d.n}" value="${v}" aria-label="Note : ${v} sur 5"><span>${v}</span></label>`).join("");
  return `
  <article class="card" id="t-${d.n}" data-n="${d.n}">
    <header class="card-h">
      <span class="badge">${d.n}</span>
      <h3>${esc(d.titre)}</h3>
      <span class="mots">${d.mots} mots</span>
      <span class="dot-state" data-state aria-hidden="true"></span>
    </header>
    <div class="card-b">
      <div class="col-l">
        <div class="ext"><span class="lab">Ouverture</span><q>${esc(d.ouv)}</q></div>
        <div class="ext"><span class="lab">Clôture</span><q>${esc(d.fin)}</q></div>
        <p class="ref">Texte complet : fiche auteur, page ${d.page}.</p>
      </div>
      <div class="col-r">
        <div class="note-row">
          <span class="crit-lab">Ma note</span>
          <span class="scale5 global">${radios}</span>
        </div>
        <label class="com"><span>Un commentaire, si besoin</span><textarea rows="2" data-com></textarea></label>
      </div>
    </div>
  </article>`;
}

function build() {
  el("#cartes").innerHTML = DATA.map(cardHTML).join("");
  el("#dots").innerHTML = DATA.map(d =>
    `<a href="#t-${d.n}" class="chip" data-chip="${d.n}"><b>${d.n}</b><i></i></a>`).join("");
}

function autoGrow(t) {
  t.style.height = "auto";
  t.style.height = Math.max(t.scrollHeight, 46) + "px";
}

function hydrate() {
  DATA.forEach(d => {
    const it = state.items[d.n];
    const card = el("#t-" + d.n);
    if (it.note) {
      const r = card.querySelector(`input[name="n-${d.n}"][value="${it.note}"]`);
      if (r) r.checked = true;
    }
    card.querySelector("[data-com]").value = it.com;
  });
  els("[data-q]").forEach(t => { t.value = state[t.dataset.q] || ""; });
  els("textarea").forEach(autoGrow);
}

function refresh() {
  let done = 0, sum = 0;
  DATA.forEach(d => {
    const it = state.items[d.n];
    const rated = it.note > 0;
    const card = el("#t-" + d.n);
    card.classList.toggle("is-done", rated);
    card.querySelector("[data-state]").classList.toggle("on", rated);
    const chip = el(`[data-chip="${d.n}"]`);
    if (chip) chip.classList.toggle("done", rated);
    if (rated) { done++; sum += it.note; }
  });
  el("#pbar").style.width = (done / DATA.length * 100) + "%";
  el("#pnum").textContent = done + " / " + DATA.length;
  el("#moy").textContent = done ? nf((sum / done).toFixed(1)) + " / 5" : "–";
  save();
}

document.addEventListener("input", e => {
  const t = e.target;
  if (t.matches("[data-q]")) { state[t.dataset.q] = t.value; autoGrow(t); refresh(); return; }
  const card = t.closest(".card");
  if (!card) return;
  const it = state.items[card.dataset.n];
  if (t.matches("[data-com]")) { it.com = t.value; autoGrow(t); refresh(); return; }
  if (t.type === "radio") { it.note = Number(t.value); refresh(); }
});

function recapText() {
  const lines = [];
  const when = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  lines.push("QUESTIONNAIRE · FICHE AUTEUR SABRINA DOS SANTOS");
  lines.push(when);
  lines.push("");
  DATA.forEach(d => {
    const it = state.items[d.n];
    lines.push("Texte " + d.n + " · " + d.titre + " : " + (it.note ? it.note + " / 5" : "non noté"));
    if (it.com.trim()) lines.push(it.com.trim());
    lines.push("");
  });
  const rated = DATA.filter(d => state.items[d.n].note > 0);
  if (rated.length) {
    const moy = rated.reduce((a, d) => a + state.items[d.n].note, 0) / rated.length;
    lines.push("Moyenne : " + nf(moy.toFixed(1)) + " / 5 sur " + rated.length + (rated.length > 1 ? " textes" : " texte"));
    lines.push("");
  }
  const qs = [
    "Quelle phrase ne sortirait jamais de ma bouche ?",
    "Un exemple, un chantier ou une anecdote que je pourrais ajouter ?"
  ];
  qs.forEach((q, i) => {
    const v = (state["q" + (i + 1)] || "").trim();
    if (v) { lines.push((i + 1) + ". " + q); lines.push(v); lines.push(""); }
  });
  return lines.join("\n");
}

function toast(msg) {
  const t = el("#toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("on"), 2600);
}

el("#btnCopy").addEventListener("click", async () => {
  const txt = recapText();
  try {
    await navigator.clipboard.writeText(txt);
    toast("Réponses copiées.");
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("Réponses copiées."); }
    catch (err) { toast("Copie bloquée. Utilisez le téléchargement .txt."); }
    ta.remove();
  }
});

el("#btnTxt").addEventListener("click", () => {
  const blob = new Blob([recapText()], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "questionnaire-sabrina-reponses.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast("Fichier texte préparé.");
});

build();
hydrate();
refresh();
if (!store) el("#saveState").textContent = "Aperçu sans sauvegarde";
