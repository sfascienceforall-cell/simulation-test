/* Génère <cours>/liste-sims.js pour chaque cours du moteur commun : la liste des simulations de chaque chapitre,
   dans l'ordre de la page du cours (fichiers sims-*.js dans l'ordre de <cours>/index.html, puis meta.ext).
   Les pages de simulation (kit/sim-page.js) et les anciennes pages de chimie (chimie/_bandeau.js) s'en servent pour
   le bandeau (traits, « 1 sur n »), la colonne de droite et « Simulation suivante ».
   Usage : node kit/build_sim_lists.js   (depuis la racine du dépôt ; à relancer après tout ajout de simulation) */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = process.cwd();
const strip = t => String(t || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const deep = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => "" : deep(), apply: () => deep() });
function walk(d, acc) { for (const f of fs.readdirSync(d)) { if (f === ".git" || f === "node_modules") continue; const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p, acc); else if (f === "index.html" && /course-engine\.js/.test(fs.readFileSync(p, "utf8"))) acc.push(d); } return acc; }
let total = 0;
for (const dir of walk(ROOT, []).sort()) {
  const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  const files = [...html.matchAll(/<script src="(sims-[^"\/]+\.js)"><\/script>/g)].map(m => m[1]);
  const sims = [];
  const SFA = new Proxy({ meta: {}, sims: [], page(o) { Object.assign(SFA.meta, o); }, sim(o) { sims.push(o); } }, { get: (t, k) => k in t ? t[k] : deep() });
  const ctx = vm.createContext({ SFA, window: {}, document: deep(), console: { log() {}, warn() {}, error() {} }, Math, setTimeout() {}, requestAnimationFrame() {} });
  ctx.window.SFA = SFA;
  for (const f of ["page.js", "course-meta.js"]) { const p = path.join(dir, f); if (fs.existsSync(p)) try { vm.runInContext(fs.readFileSync(p, "utf8"), ctx, { timeout: 2000 }); } catch (e) {} }
  for (const f of files) {
    const n0 = sims.length, t = fs.readFileSync(path.join(dir, f), "utf8");
    try { vm.runInContext(t, ctx, { timeout: 2000 }); } catch (e) {}
    /* complément par lecture du texte si le fichier a planté à mi-chemin */
    const seen = new Set(sims.map(x => x.id)), re = /SFA\.sim\(\{/g; let mm;
    while ((mm = re.exec(t))) {
      const b = t.slice(mm.index, mm.index + 3000), g = k => { const r = new RegExp("\\b" + k + "\\s*:\\s*(\"(?:[^\"\\\\]|\\\\.)*\"|'(?:[^'\\\\]|\\\\.)*')").exec(b); try { return r ? eval(r[1]) : null; } catch (e) { return null; } };
      const id = g("id"); if (!id || seen.has(id)) continue; seen.add(id); sims.push({ id, ch: g("ch"), titre: g("titre") || id });
    }
    void n0;
  }
  const M = SFA.meta, list = {};
  (M.chapitres || []).forEach(c => { list[c.id] = []; });
  const used = new Set();
  sims.forEach(s => { if (!s.id || !list[s.ch] || used.has(s.id)) return; used.add(s.id); list[s.ch].push({ id: s.id, t: strip(s.titre) }); });
  (M.ext || []).forEach(s => { if (!list[s.ch] || used.has(s.id)) return; used.add(s.id); list[s.ch].push({ id: s.id, t: strip(s.titre), h: s.href }); });
  const n = Object.values(list).reduce((a, l) => a + l.length, 0); total += n;
  const cours = { court: strip(M.court || M.titre), matiere: M.matiere || "", chapitres: (M.chapitres || []).map(c => ({ id: c.id, t: strip(c.titre) })) };
  fs.writeFileSync(path.join(dir, "liste-sims.js"), "/* généré par kit/build_sim_lists.js : simulations de chaque chapitre, dans l'ordre de la page du cours */\nwindow.SFA_SIMLIST=" + JSON.stringify(list) + ";\nwindow.SFA_COURS=" + JSON.stringify(cours) + ";\n");
  console.error(path.relative(ROOT, dir), (M.chapitres || []).length, "chapitres,", n, "simulations");
}
console.error("total", total);
