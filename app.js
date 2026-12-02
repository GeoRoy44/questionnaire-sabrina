/* Questionnaire Sabrina, version web. Aucune dépendance, aucune donnée envoyée. */

const DATA = [
  { num: "5.1", titre: "Texte d'opinion", mots: "552",
    ouv: "La question est mal posée. En fait, elle vous arrange.",
    fin: "L'IA écrit vite, mais elle ne sait pas ce que vous savez faire, et c'est toute la différence!" },
  { num: "5.2", titre: "Étude de cas client", mots: "196",
    ouv: "C'est l'histoire de Romain. Romain tient une menuiserie à Douai, qui fabrique des fenêtres en bois depuis douze ans. Son site date de 2021: cinq…",
    fin: "Aujourd'hui, les demandes arrivent avec le nom de la machine dans le message. L'équipe gagne un appel sur deux, et le métier est le même: la vitrine…" },
  { num: "5.3", titre: "Post coulisses", mots: "129",
    ouv: "J'ai mis trois ans à l'assumer: je ne veux plus travailler avec tout le monde. (Attention, ce post risque de vous vexer!!)",
    fin: "Si vous me suivez depuis un moment, vous verrez la différence dans les prochaines semaines." },
  { num: "5.4", titre: "Post humour", mots: "122",
    ouv: "Mon plus grand défi de la semaine ? Résister à l'envie d'envoyer promener les messages de prospection automatique.",
    fin: "Alors voilà ma règle. Si vous m'écrivez, citez un chantier, une page, une phrase. Deux lignes précises valent mieux que dix lignes polies... Et je…" },
  { num: "5.5", titre: "Post inspiration visuelle", mots: "140",
    ouv: "Une semaine en Irlande, et je rentre avec trois palettes dans l'appareil photo.",
    fin: "C'est le principe de la série que je lance ce mois-ci: une image, trois couleurs, une idée de marque." },
  { num: "5.6", titre: "Post LinkedIn", mots: "179",
    ouv: "Un couvreur m'a appelée la semaine dernière. Il venait d'apprendre qu'il avait un site internet.",
    fin: "Le reste se traite... mais le temps joue contre vous, et les demandes de devis partent ailleurs!" },
  { num: "5.7", titre: "Post LinkedIn", mots: "204",
    ouv: "Marc est plombier. Il travaille bien, ses clients le rappellent, son carnet est plein. La semaine dernière, il a perdu un chantier de 12 000 euros.…",
    fin: "Marc a commencé par les photos. Il a gagné deux devis le mois suivant, dont un à 9 000 euros. On en parle ?" },
  { num: "5.8", titre: "Réponse à l'objection prix", mots: "168",
    ouv: "« C'est cher. » Non, Régis. C'est que je dois te réexpliquer ce que tu vas gagner.",
    fin: "Quand le devis est clair, la question du prix redevient une question de priorité!" },
  { num: "5.9", titre: "Extrait de page service", mots: "130",
    ouv: "Votre site montre encore l'entreprise d'il y a cinq ans.",
    fin: "Vous n'avez pas besoin de tout refaire chaque fois que votre activité change..." },
  { num: "5.10", titre: "Extrait de page À propos", mots: "160",
    ouv: "Je travaille seule, avec un carnet d'adresses et des spécialistes quand le projet le demande.",
    fin: "Après, il reste une question de rythme... Un site se construit, puis il vit. On en parle ?" }
];

const CRIT = [
  "La voix, on dirait moi",
  "L'accroche, elle me donne envie",
  "Le rythme, je ne décroche pas",
  "Le vocabulaire, c'est le mien",
  "Les preuves, je peux les citer",
  "La clôture, je l'aurais écrite comme ça"
];

const KEY = "sabrina-questionnaire-v1";
const store = (() => {
  try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); return localStorage; }
  catch (e) { return null; }
})();

function blank() {
  const s = { nom: "", date: "", q: {}, libre: "", items: {} };
  DATA.forEach(d => { s.items[d.num] = { crit: [0,0,0,0,0,0], note: 0, verdict: "", juste: "", corriger: "" }; });
  return s;
}

function load() {
  if (!store) return blank();
  try {
    const raw = store.getItem(KEY);
    if (!raw) return blank();
    const s = Object.assign(blank(), JSON.parse(raw));
    s.items = Object.assign(blank().items, s.items || {});
    DATA.forEach(d => {
      const it = s.items[d.num] || {};
      s.items[d.num] = Object.assign({ crit: [0,0,0,0,0,0], note: 0, verdict: "", juste: "", corriger: "" }, it);
      if (!Array.isArray(s.items[d.num].crit) || s.items[d.num].crit.length !== 6) s.items[d.num].crit = [0,0,0,0,0,0];
    });
    return s;
  } catch (e) { return blank(); }
}

let state = load();
let pendingReset = false;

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

/* ---------- rendu des fiches ---------- */

function cardHTML(d) {
  const rows = CRIT.map((c, i) => `
    <div class="crit-row" data-i="${i}">
      <span class="crit-lab">${esc(c)}</span>
      <span class="scale5">
        ${[1,2,3,4,5].map(v => `<label><input type="radio" name="c-${d.num}-${i}" value="${v}" aria-label="${esc(c)} : ${v} sur 5"><span>${v}</span></label>`).join("")}
      </span>
    </div>`).join("");

  return `
  <article class="card" id="t-${d.num.replace('.','-')}" data-num="${d.num}">
    <header class="card-h">
      <span class="badge">${d.num}</span>
      <h3>${esc(d.titre)}</h3>
      <span class="mots">${d.mots} mots</span>
      <span class="dot-state" data-state aria-hidden="true"></span>
    </header>
    <div class="card-b">
      <div class="col-l">
        <div class="ext">
          <span class="lab">Ouverture</span>
          <q>${esc(d.ouv)}</q>
        </div>
        <div class="ext">
          <span class="lab">Clôture</span>
          <q>${esc(d.fin)}</q>
        </div>
        <p class="ref">Texte complet : fiche auteur, partie ${d.num}.</p>
        <div class="verdict" role="group" aria-label="Verdict pour ${esc(d.titre)}">
          <button type="button" class="pill" data-verdict="keep">À garder</button>
          <button type="button" class="pill" data-verdict="redo">À retravailler</button>
        </div>
      </div>
      <div class="col-r">
        <div class="grid" role="group" aria-label="Notes par critère">
          ${rows}
        </div>
        <div class="note-row">
          <span class="crit-lab">Note globale</span>
          <span class="scale5 global">
            ${[1,2,3,4,5].map(v => `<label><input type="radio" name="n-${d.num}" value="${v}" aria-label="Note globale : ${v} sur 5"><span>${v}</span></label>`).join("")}
          </span>
          <button type="button" class="mini" data-avg hidden></button>
        </div>
        <label class="com"><span>Ce qui sonne juste pour moi</span><textarea rows="2" data-com="juste"></textarea></label>
        <label class="com"><span>Ce que je réécrirais</span><textarea rows="2" data-com="corriger"></textarea></label>
      </div>
    </div>
  </article>`;
}

function build() {
  el("#cartes").innerHTML = DATA.map(cardHTML).join("");
  el("#dots").innerHTML = DATA.map(d => `
    <a href="#t-${d.num.replace('.','-')}" class="chip" data-chip="${d.num}"><b>${d.num}</b><i></i></a>`).join("");
  el("#recap-body").innerHTML = DATA.map(d => `
    <tr id="r-${d.num.replace('.','-')}">
      <td><span class="rn">${d.num}</span> ${esc(d.titre)}</td>
      <td class="c note" data-cell-note>–</td>
      <td class="c" data-cell-v><span class="tag none">–</span></td>
      <td class="c"><a class="see" href="#t-${d.num.replace('.','-')}" aria-label="Revenir au texte ${d.num}">↑</a></td>
    </tr>`).join("");
}

/* ---------- hydratation depuis l'état ---------- */

function hydrate() {
  el("#nom").value = state.nom || "";
  el("#date").value = state.date || "";
  DATA.forEach(d => {
    const it = state.items[d.num];
    const card = el("#t-" + d.num.replace(".", "-"));
    it.crit.forEach((v, i) => {
      if (v) {
        const r = card.querySelector(`input[name="c-${d.num}-${i}"][value="${v}"]`);
        if (r) r.checked = true;
      }
    });
    if (it.note) {
      const r = card.querySelector(`input[name="n-${d.num}"][value="${it.note}"]`);
      if (r) r.checked = true;
    }
    card.querySelector('[data-com="juste"]').value = it.juste || "";
    card.querySelector('[data-com="corriger"]').value = it.corriger || "";
    els(".pill", card).forEach(p => p.classList.toggle("on", p.dataset.verdict === it.verdict));
  });
  els("[data-q]").forEach(t => { t.value = state[t.dataset.q] || ""; });
  els("textarea").forEach(autoGrow);
}

/* ---------- interactions ---------- */

function cardOf(node) { return node.closest(".card"); }

function average(num) {
  const it = state.items[num];
  const vals = it.crit.filter(v => v > 0);
  if (vals.length < 6) return null;
  return vals.reduce((a, b) => a + b, 0) / 6;
}

function refresh() {
  let done = 0, keep = 0, redo = 0, sum = 0, n = 0;

  DATA.forEach(d => {
    const it = state.items[d.num];
    const card = el("#t-" + d.num.replace(".", "-"));
    const avg = average(d.num);
    const mini = card.querySelector("[data-avg]");
    if (avg !== null) {
      mini.hidden = false;
      mini.textContent = "Reprendre la moyenne : " + nf(avg.toFixed(1)) + " / 5";
      mini.classList.toggle("used", it.note === Math.round(avg));
    } else {
      mini.hidden = it.note ? true : true;
    }

    const rated = it.note > 0;
    if (rated) done++;
    card.classList.toggle("is-done", rated);
    card.classList.toggle("is-keep", it.verdict === "keep");
    card.classList.toggle("is-redo", it.verdict === "redo");
    card.querySelector("[data-state]").classList.toggle("on", rated);

    const chip = el(`[data-chip="${d.num}"]`, document);
    if (chip) { chip.classList.toggle("done", rated); chip.classList.toggle("keep", it.verdict === "keep"); chip.classList.toggle("redo", it.verdict === "redo"); }

    const row = el("#r-" + d.num.replace(".", "-"));
    if (row) {
      row.querySelector("[data-cell-note]").textContent = rated ? it.note + " / 5" : "–";
      const v = row.querySelector("[data-cell-v]");
      if (it.verdict === "keep") v.innerHTML = '<span class="tag keep">À garder</span>';
      else if (it.verdict === "redo") v.innerHTML = '<span class="tag redo">À revoir</span>';
      else v.innerHTML = '<span class="tag none">–</span>';
    }

    if (rated) { sum += it.note; n++; }
    if (it.verdict === "keep") keep++;
    if (it.verdict === "redo") redo++;
  });

  el("#pbar").style.width = (done / DATA.length * 100) + "%";
  el("#pnum").textContent = done + " / " + DATA.length;
  el("#moy").textContent = n ? nf((sum / n).toFixed(1)) + " / 5" : "–";
  el("#cnt-keep").textContent = keep;
  el("#cnt-redo").textContent = redo;
  save();
}

function autoGrow(t) {
  t.style.height = "auto";
  t.style.height = Math.max(t.scrollHeight, 46) + "px";
}

document.addEventListener("input", e => {
  const t = e.target;

  if (t.id === "nom") { state.nom = t.value; refresh(); return; }
  if (t.id === "date") { state.date = t.value; refresh(); return; }
  if (t.matches("[data-q]")) { state[t.dataset.q] = t.value; refresh(); return; }
  if (t.matches("[data-com]")) {
    const it = state.items[cardOf(t).dataset.num];
    it[t.dataset.com] = t.value;
    refresh();
    autoGrow(t);
    return;
  }
  if (t.type === "radio") {
    const num = cardOf(t).dataset.num;
    const m = t.name.match(/^c-(.+)-(\d)$/);
    if (m) {
      state.items[num].crit[Number(m[2])] = Number(t.value);
    } else {
      state.items[num].note = Number(t.value);
    }
    refresh();
  }
});

document.addEventListener("click", e => {
  const pill = e.target.closest(".pill");
  if (pill) {
    const card = cardOf(pill);
    const it = state.items[card.dataset.num];
    it.verdict = it.verdict === pill.dataset.verdict ? "" : pill.dataset.verdict;
    els(".pill", card).forEach(p => p.classList.toggle("on", p.dataset.verdict === it.verdict));
    refresh();
    return;
  }

  const avg = e.target.closest("[data-avg]");
  if (avg) {
    const card = cardOf(avg);
    const a = average(card.dataset.num);
    if (a !== null) {
      const v = Math.max(1, Math.min(5, Math.round(a)));
      state.items[card.dataset.num].note = v;
      const r = card.querySelector(`input[name="n-${card.dataset.num}"][value="${v}"]`);
      if (r) r.checked = true;
      refresh();
    }
    return;
  }
});

/* ---------- récapitulatif ---------- */

function recapText() {
  const lines = [];
  lines.push("QUESTIONNAIRE · FICHE AUTEUR SABRINA DOS SANTOS");
  const who = state.nom || "Sabrina Dos Santos";
  const when = state.date ? new Date(state.date + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "";
  lines.push(who + (when ? " · " + when : ""));
  lines.push("");

  DATA.forEach(d => {
    const it = state.items[d.num];
    lines.push(d.num + " " + d.titre + " (" + d.mots + " mots)");
    lines.push("Note : " + (it.note || "non noté") + (it.note ? " / 5" : "") + (it.verdict === "keep" ? " · à garder" : it.verdict === "redo" ? " · à retravailler" : ""));
    const filled = it.crit.map((v, i) => [CRIT[i].split(",")[0].toLowerCase(), v]).filter(x => x[1] > 0);
    const c = filled.length ? filled.map(x => x[0] + " " + x[1]).join(" · ") : "aucun critère noté";
    lines.push("Critères : " + c);
    if (it.juste.trim()) lines.push("Ce qui sonne juste pour moi : " + it.juste.trim());
    if (it.corriger.trim()) lines.push("Ce que je réécrirais : " + it.corriger.trim());
    lines.push("");
  });

  const rated = DATA.filter(d => state.items[d.num].note > 0);
  if (rated.length) {
    const moy = rated.reduce((a, d) => a + state.items[d.num].note, 0) / rated.length;
    lines.push("Moyenne générale : " + nf(moy.toFixed(1)) + " / 5 sur " + rated.length + (rated.length > 1 ? " textes" : " texte"));
  }
  const keep = DATA.filter(d => state.items[d.num].verdict === "keep").map(d => d.num);
  const redo = DATA.filter(d => state.items[d.num].verdict === "redo").map(d => d.num);
  if (keep.length) lines.push("À garder : " + keep.join(", "));
  if (redo.length) lines.push("À retravailler : " + redo.join(", "));
  lines.push("");

  const qs = [
    "Quel texte me ressemble le plus, et pourquoi ?",
    "Quelle phrase ne sortirait jamais de ma bouche ?",
    "Quel mot ou quelle tournure m'agace, même quand il est bien utilisé ?",
    "Un exemple, un chantier ou une anecdote que je pourrais ajouter ?"
  ];
  let hasQ = false;
  qs.forEach((q, i) => {
    const v = (state["q" + (i + 1)] || "").trim();
    if (v) { hasQ = true; lines.push((i + 1) + ". " + q); lines.push(v); lines.push(""); }
  });
  if (state.libre.trim()) { hasQ = true; lines.push("Autre chose :"); lines.push(state.libre.trim()); lines.push(""); }
  if (!hasQ) lines.push("(Questions ouvertes non renseignées.)");

  return lines.join("\n");
}

function toast(msg) {
  const t = el("#toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("on"), 2600);
}

el("#btnPrint").addEventListener("click", () => window.print());

el("#btnCopy").addEventListener("click", async () => {
  const txt = recapText();
  try {
    await navigator.clipboard.writeText(txt);
    toast("Récapitulatif copié.");
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("Récapitulatif copié."); }
    catch (err) { toast("Copie bloquée. Utilisez le téléchargement .txt."); }
    ta.remove();
  }
});

function download(name, text, type) {
  const blob = new Blob([text], { type: type + ";charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

el("#btnTxt").addEventListener("click", () => {
  download("questionnaire-sabrina-reponses.txt", recapText(), "text/plain");
  toast("Fichier texte préparé.");
});

el("#btnJson").addEventListener("click", () => {
  download("questionnaire-sabrina-reponses.json", JSON.stringify(state, null, 2), "application/json");
  toast("Sauvegarde JSON préparée.");
});

el("#btnReset").addEventListener("click", () => {
  const b = el("#btnReset");
  if (!pendingReset) {
    pendingReset = true;
    b.textContent = "Confirmer la remise à zéro";
    b.classList.add("confirm");
    setTimeout(() => {
      if (!pendingReset) return;
      pendingReset = false;
      b.textContent = "Réinitialiser";
      b.classList.remove("confirm");
    }, 5000);
    return;
  }
  pendingReset = false;
  b.textContent = "Réinitialiser";
  b.classList.remove("confirm");
  state = blank();
  if (store) store.removeItem(KEY);
  els("input[type=radio]").forEach(r => { r.checked = false; });
  els("textarea").forEach(t => { t.value = ""; autoGrow(t); });
  el("#nom").value = "";
  el("#date").value = "";
  els(".pill").forEach(p => p.classList.remove("on"));
  refresh();
  toast("Questionnaire remis à zéro.");
});

/* ---------- init ---------- */

build();
hydrate();
if (!state.date) {
  const d = new Date();
  const iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  state.date = iso;
  el("#date").value = iso;
}
if (state.nom) el("#nom").value = state.nom;
refresh();
if (!store) el("#saveState").textContent = "Aperçu sans sauvegarde";
