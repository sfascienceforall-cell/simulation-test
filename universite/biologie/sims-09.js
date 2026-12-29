/* Biologie BA1 · chapitre 9 : transmission des caractères */
(function(){
function erfc(x){ var z = Math.abs(x), t = 1 / (1 + 0.5 * z); var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; }
function phi(z){ return 0.5 * erfc(-z / Math.SQRT2); }
function pchi(x, df){ if (x <= 0) return 1; var p = erfc(Math.sqrt(x / 2)); if (df === 1) return p; return p + Math.sqrt(2 * x / Math.PI) * Math.exp(-x / 2); }
function rng(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function pfmt(S, p){ return p < 0.001 ? "&lt; 0,001" : S.fmt(p, 3); }
function axIn(S, c, r, o){ o = o || {}; o.l = r.x + (o.pl == null ? 44 : o.pl); o.r = Math.max(4, c.W - r.x - r.w + (o.pr == null ? 10 : o.pr)); o.t = r.y + (o.pt == null ? 16 : o.pt); o.b = Math.max(4, c.H - r.y - r.h + (o.pb == null ? 32 : o.pb)); return S.draw.axes(c, o); }

/* 1. Croisements et chi² */
SFA.sim({
  id:"ub-c09-croisements-chi2", ch:"c09", tag:"Statistique",
  titre:"Croisements mono et dihybrides : le test du χ²",
  resume:"Des pois de Mendel germent dans un plateau : compte les phénotypes, compare à 3:1 ou 9:3:3:1 et place ton χ² sur sa loi.",
  but:"Choisis le croisement, l'effectif et le vrai rapport ; touche le plateau pour un nouveau tirage. Le χ² observé se place sur la courbe de sa loi : au-delà du seuil (zone rouge), on rejette le rapport mendélien. Défi : la vraie proportion est 70 % (et non 75 %) ; trouve le plus petit effectif N qui détecte l'écart en moyenne.",
  aRetenir:"χ² = Σ (O − E)² / E, avec E calculé sur l'effectif total d'après le rapport attendu. Degrés de liberté = nombre de classes − 1 (1 pour 3:1, 3 pour 9:3:3:1). On rejette l'hypothèse mendélienne si χ² dépasse 3,84 (1 ddl) ou 7,81 (3 ddl) au seuil de 5 %. Un χ² faible ne prouve pas l'hypothèse : il ne la contredit pas. Plus N est grand, plus un petit écart réel est détecté (puissance) : le χ² moyen croît proportionnellement à N.",
  piege:"On compare des effectifs, jamais des pourcentages. Chaque effectif attendu doit être ≥ 5. Un échantillon trop petit ne détecte pas une déviation réelle (faible puissance) ; deux tirages du même croisement donnent des χ² différents (fluctuation d'échantillonnage). Liaison génétique (r &lt; 50 %) : le rapport 9:3:3:1 est rejeté si l'échantillon est assez grand. Au-delà de 200 graines, une graine dessinée représente plusieurs descendants.",
  build:function(k,S){
    var pal = S.draw.palette, c = k.canvas(600), seed = 12345, tpop = 0, key = "", obs = [], geo = null;
    c.cv.style.touchAction = "manipulation";
    var mode = k.seg("Croisement", [["m","Monohybride Aa × Aa (3:1)"],["d","Dihybride AaBb × AaBb (9:3:3:1)"]], "m");
    var N = k.slider("Effectif N", 20, 2000, 20, 160, "");
    var q = k.slider("Vraie proportion du phénotype dominant (mono)", 50, 90, 1, 75, "%");
    var r = k.slider("Vraie fréquence de recombinaison r (di)", 0, 50, 1, 50, "%");
    k.button("Nouveau tirage", function(){ seed += 977; }, true);
    var ro = k.readouts(["χ² observé", "ddl · seuil 5 %", "p", "χ² moyen attendu"]);
    var note = k.note("", "");
    function model(){
      if (mode.value === "m") return {probs:[q.value / 100, 1 - q.value / 100], exp:[0.75, 0.25], names:["jaune", "vert"], df:1, ph:[[1,1],[0,1]]};
      var rr = r.value / 100, rec = Math.pow((1 - rr) / 2, 2);
      return {probs:[0.5 + rec, 0.25 - rec, 0.25 - rec, rec], exp:[9 / 16, 3 / 16, 3 / 16, 1 / 16], names:["jaune lisse", "jaune ridé", "vert lisse", "vert ridé"], df:3, ph:[[1,1],[1,0],[0,1],[0,0]]};
    }
    function meanChi(m, n){ var a = 0, b = 0; for (var j = 0; j < m.probs.length; j++){ a += m.probs[j] * (1 - m.probs[j]) / m.exp[j]; b += Math.pow(m.probs[j] - m.exp[j], 2) / m.exp[j]; } return a + n * b; }
    function dens(x, df){ if (x <= 0) return df === 1 ? 2 : 0; return df === 1 ? Math.exp(-x / 2) / Math.sqrt(2 * Math.PI * x) : Math.sqrt(x) * Math.exp(-x / 2) / Math.sqrt(2 * Math.PI); }
    function pea(x, y, R, yellow, round, alpha){
      var ctx = c.ctx; ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
      var base = yellow ? "#e9c53c" : "#86b443", dark = yellow ? "#b48a12" : "#4f7a22";
      var g = ctx.createRadialGradient(x - R * .35, y - R * .4, R * .1, x, y, R); g.addColorStop(0, yellow ? "#fff3b8" : "#d7f0a8"); g.addColorStop(.6, base); g.addColorStop(1, dark);
      ctx.fillStyle = g; ctx.beginPath();
      if (round) ctx.arc(x, y, R, 0, 6.2832);
      else { for (var i = 0; i <= 28; i++){ var a = i / 28 * 6.2832, rr = R * (0.86 + 0.1 * Math.sin(a * 7)); if (i) ctx.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); else ctx.moveTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } ctx.closePath(); }
      ctx.fill(); ctx.strokeStyle = dark; ctx.lineWidth = 0.8; ctx.stroke();
      if (!round && R > 4){ ctx.strokeStyle = "rgba(0,0,0,.22)"; ctx.beginPath(); ctx.arc(x - R * .1, y + R * .1, R * .45, 3.6, 5.6); ctx.stroke(); }
      ctx.restore();
    }
    function pod(x, y, w, lab){ var ctx = c.ctx; ctx.save(); ctx.fillStyle = "#7fae46"; ctx.strokeStyle = "#4f7a22"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - 18, x + w / 2, y); ctx.quadraticCurveTo(x, y + 12, x - w / 2, y); ctx.fill(); ctx.stroke(); ctx.restore();
      for (var i = 0; i < 4; i++) pea(x - w * 0.3 + i * w * 0.2, y - 2, 4.6, true, true);
      S.draw.text(c, lab, x, y + 18, {size:11.5, math:true}); }
    function sample(m){
      var R = rng(seed + N.value * 31 + (m.df === 1 ? 1 : 2) + q.value * 7 + r.value * 13), o = m.probs.map(function(){ return 0; }), cls = [], i, j;
      for (i = 0; i < N.value; i++){ var u = R(), acc = 0; for (j = 0; j < m.probs.length; j++){ acc += m.probs[j]; if (u < acc || j === m.probs.length - 1){ o[j]++; break; } } }
      var nd = Math.min(200, N.value), rem = [], tot = 0;
      o.forEach(function(v, j){ var e = v * nd / N.value, f = Math.floor(e); rem.push([e - f, j]); for (var t = 0; t < f; t++) cls.push(j); tot += f; });
      rem.sort(function(a, b){ return b[0] - a[0]; }); for (i = 0; tot < nd; i++, tot++) cls.push(rem[i % rem.length][1]);
      for (i = cls.length - 1; i > 0; i--){ j = Math.floor(R() * (i + 1)); var t2 = cls[i]; cls[i] = cls[j]; cls[j] = t2; }
      return {o:o, cls:cls};
    }
    c.pointer(function(t, p){ if (t === "down" && geo && p.y < geo.trayB){ seed += 977; k.redraw(); } });
    var smp = null;
    function render(dt){
      var ctx = c.ctx, W = c.W, H = c.H, m = model(), i, j;
      var kk = [mode.value, N.value, q.value, r.value, seed].join("|"); if (kk !== key){ key = kk; smp = sample(m); tpop = 0; }
      tpop += dt || 0;
      c.clear();
      /* ---- parents et plateau ---- */
      var di = m.df === 3;
      pod(W * 0.25, 26, 64, di ? "AaBb (jaune, lisse)" : "Aa (jaune)"); pod(W * 0.75, 26, 64, di ? "AaBb (jaune, lisse)" : "Aa (jaune)");
      S.draw.text(c, "×", W / 2, 26, {size:18, color:pal.grey});
      var ty = 58, th = 196, tx = 8, tw = W - 16;
      ctx.fillStyle = "#efe6d6"; S.draw.rrect(c, tx, ty, tw, th, 12); ctx.fill(); ctx.strokeStyle = "#cdbb98"; ctx.lineWidth = 1.5; ctx.stroke();
      var nd = smp.cls.length, cols = Math.max(10, Math.ceil(Math.sqrt(nd * (tw - 12) / (th - 26)))), rows = Math.ceil(nd / cols), cw = (tw - 12) / cols, chh = (th - 26) / rows, R = Math.max(2.5, Math.min(9, Math.min(cw, chh) * 0.42));
      var shown = Math.min(nd, Math.floor(tpop * nd / 1.1));
      for (i = 0; i < nd; i++){
        var x = tx + 6 + cw * (i % cols + .5), y = ty + 6 + chh * (Math.floor(i / cols) + .5), ph = m.ph[smp.cls[i]];
        if (i < shown) pea(x, y, R, ph[0] === 1, ph[1] === 1); else { ctx.fillStyle = "rgba(160,140,100,.25)"; ctx.beginPath(); ctx.arc(x, y, R * 0.35, 0, 6.2832); ctx.fill(); }
      }
      S.draw.label(c, N.value + " descendants" + (N.value > nd ? " · 1 graine ≈ " + S.fmt(N.value / nd, 1) : "") + " · touche pour un nouveau tirage", W / 2, ty + th - 10, {size:10, color:"#6b5a3a", fill:"rgba(255,255,255,.85)"});
      geo = {trayB:ty + th};
      /* ---- χ² ---- */
      var E = m.exp.map(function(e){ return e * N.value; }), chi = 0, o = smp.o;
      for (j = 0; j < E.length; j++) chi += Math.pow(o[j] - E[j], 2) / E[j];
      var crit = m.df === 1 ? 3.841 : 7.815, pv = pchi(chi, m.df), done = shown >= nd;
      /* ---- barres observé / attendu ---- */
      var top = ty + th + 12, wide = W >= 500, rB, rC;
      if (wide){ rB = {x:0, y:top, w:W * 0.5, h:H - top}; rC = {x:W * 0.5, y:top, w:W * 0.5, h:H - top}; }
      else { var hh = (H - top) / 2; rB = {x:0, y:top, w:W, h:hh}; rC = {x:0, y:top + hh, w:W, h:hh}; }
      var mx = Math.max.apply(null, o.concat(E)) * 1.18, n2 = m.names.length, bx0 = rB.x + 40, bw = (rB.w - 50) / n2, base = rB.y + rB.h - 30, hmax = rB.h - 52;
      S.draw.text(c, "Effectifs : observé · attendu", rB.x + 8, rB.y + 8, {size:11, align:"left", color:pal.ink});
      S.draw.line(c, bx0 - 4, base, rB.x + rB.w - 6, base, "#a3adba", 1);
      for (j = 0; j < n2; j++){
        var xx = bx0 + j * bw, h1 = (done ? o[j] : 0) / mx * hmax, h2 = E[j] / mx * hmax, ww = Math.min(26, bw / 2 - 6);
        ctx.fillStyle = pal.acc; ctx.fillRect(xx + bw / 2 - ww - 2, base - h1, ww, h1);
        ctx.fillStyle = "#cfd6e0"; ctx.fillRect(xx + bw / 2 + 2, base - h2, ww, h2);
        if (done) S.draw.text(c, o[j] + "", xx + bw / 2 - ww / 2 - 2, base - h1 - 8, {size:10.5, color:pal.acc});
        S.draw.text(c, S.fmt(E[j], 1), xx + bw / 2 + ww / 2 + 2, base - h2 - 8, {size:9.5, color:pal.grey});
        pea(xx + bw / 2, base + 13, 6.5, m.ph[j][0] === 1, m.ph[j][1] === 1);
      }
      /* ---- loi du χ² ---- */
      var xm = Math.max(m.df === 1 ? 10 : 16, Math.min(40, chi * 1.15)), ymax = m.df === 1 ? 1 : 0.3;
      var ax = axIn(S, c, rC, {x0:0, x1:xm, y0:0, y1:ymax, xl:"χ²", yl:"densité (ddl = " + m.df + ")", stepY:m.df === 1 ? 0.25 : 0.1, pt:20});
      S.draw.area(c, ax, function(x){ return Math.min(ymax, dens(x, m.df)); }, crit, xm, pal.red, 0.18);
      S.draw.fn(c, ax, function(x){ return dens(x, m.df); }, pal.ink, 2);
      S.draw.line(c, ax.X(crit), ax.T, ax.X(crit), ax.B, pal.red, 1.4, [4, 3]);
      S.draw.text(c, "seuil " + S.fmt(crit, 2), ax.X(crit) + 4, ax.T + 24, {size:10, align:"left", color:pal.red, halo:"#fff"});
      S.draw.text(c, "rejet (5 %)", ax.X((crit + xm) / 2), ax.Y(ymax * 0.35), {size:10, color:pal.red, halo:"#fff"});
      var mc = meanChi(m, N.value);
      if (mc < xm){ S.draw.line(c, ax.X(mc), ax.B - 12, ax.X(mc), ax.B, pal.violet, 2); S.draw.text(c, "moyen", ax.X(mc), ax.B - 18, {size:9.5, color:pal.violet, halo:"#fff"}); }
      if (done){ var cx = ax.X(Math.min(chi, xm)); S.draw.dot(c, cx, ax.Y(0) - 1, 7, chi > crit ? pal.red : pal.green); S.draw.label(c, "χ² = " + S.fmt(chi, 2) + (chi > xm ? " →" : ""), Math.min(ax.R - 40, Math.max(ax.L + 40, cx)), ax.Y(ymax * 0.62), {size:10.5, color:chi > crit ? pal.red : pal.green}); }
      ro.set(0, done ? S.fmt(chi, 2) : "…"); ro.set(1, m.df + " · " + S.fmt(crit, 2)); ro.set(2, done ? pfmt(S, pv) : "…"); ro.set(3, S.fmt(mc, 2));
      /* ---- défi ---- */
      var dTxt, ok;
      if (m.df === 1){ ok = q.value === 70 && mc > crit && meanChi(m, N.value - 20) <= crit;
        dTxt = ok ? "✓ <b>Défi réussi</b> : avec N = " + N.value + ", le χ² moyen (" + S.fmt(mc, 2) + ") dépasse 3,84 pour la première fois. Un écart réel de 5 points (70 % au lieu de 75 %) passe inaperçu dans un petit échantillon."
          : "◎ <b>Défi</b> : règle la vraie proportion sur 70 % et trouve le plus petit N (pas de 20) pour lequel le χ² moyen attendu dépasse le seuil 3,84 (trait violet au-delà de la zone rouge)."; }
      else { ok = r.value === 40 && mc > crit && meanChi(m, N.value - 20) <= crit;
        dTxt = ok ? "✓ <b>Défi réussi</b> : avec r = 40 % (gènes liés), il faut N ≥ " + N.value + " pour que le χ² moyen dépasse 7,81 et révèle la liaison."
          : "◎ <b>Défi</b> : gènes liés à r = 40 % ; trouve le plus petit N (pas de 20) pour lequel le χ² moyen attendu dépasse 7,81."; }
      var low = Math.min.apply(null, E) < 5, res = !done ? "" : chi > crit ? " Ce tirage : χ² &gt; seuil, on rejette le rapport attendu (p &lt; 0,05)." : " Ce tirage : χ² ≤ seuil, écart compatible avec le hasard.";
      note.set(dTxt + res + (low ? " Attention : un effectif attendu est inférieur à 5 (" + S.fmt(Math.min.apply(null, E), 1) + ") : test peu fiable." : ""), ok ? "ok" : low ? "warn" : "");
    }
    k.draw(function(){ render(0); });
    var lp = k.loop(function(dt){ if (tpop < 1.3) render(dt); }); lp.play();
  }
});

/* 2. Liaison génétique */
/* ---- vague 7 (29/12/2026) : deux simulations refaites ; leurs aides restent dans cette fonction ---- */
(function(){
/* aides de dessin (refonte vague 7, 29/12/2026) : bandeau, textes, cartes, graphes, nuit comprise (mode studio) ; propres à ce bloc, aucune variable globale */
var D = (function(){
  var X = {}, FNT = "Mulish, system-ui, sans-serif";
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e"; X.OTX = "#a85a00";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + FNT; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  X.u = function(t, a, b){ return X.clamp((t - a) / (b - a), 0, 1); };
  X.inBox = function(R, p, m){ m = m || 0; return !!R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  /* cadre logique de hauteur VH : largeur bornée à [335 ; 600]. Sous 335 px on réduit l'ensemble, au-delà de 600 px on centre.
     begin() renvoie la largeur logique, end() referme, pt(p) convertit la position du pointeur */
  X.view = function(c, VH){
    var v = {sc:1, ox:0, W:335, H:VH};
    function dims(w){ v.sc = Math.min(1, w / 335); v.W = Math.min(600, w / v.sc); v.ox = (w / v.sc - v.W) / 2; return Math.round(VH * v.sc); }
    Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return dims(w) / w; }}); c.resize();
    v.begin = function(){ var ctx = c.ctx; dims(c.W); c.clear(); X.bg(ctx, c.W, c.H, 24); ctx.save(); ctx.scale(v.sc, v.sc); ctx.translate(v.ox, 0); return v.W; };
    v.end = function(){ c.ctx.restore(); };
    v.pt = function(p){ return {x:p.x / v.sc - v.ox, y:p.y / v.sc}; };
    return v; };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m) return [+m[1], +m[2], +m[3]]; var n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.rgba = function(h, a){ var q = hex(h); return "rgba(" + q[0] + "," + q[1] + "," + q[2] + "," + a + ")"; };
  X.shade = function(h, f){ return "rgb(" + hex(h).map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  /* mode studio : dk dit si la palette de nuit est active ; raw dessine sans traduction des couleurs ; nt = couleur traduite, à employer dans raw */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.nt = function(ctx, col){ return X.dk(ctx) ? SFA.night(col, "f") : col; };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)"};
  X.bg = function(ctx, W, H, s){ var i, dk = X.dk(ctx); if (dk) ctx.clearRect(0, 0, W, H); else { ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H); }
    X.raw(ctx, function(){ ctx.strokeStyle = dk ? X.N.grid : "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = s; i < W; i += s){ ctx.moveTo(i + 0.5, 0); ctx.lineTo(i + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, i + 0.5); ctx.lineTo(W, i + 0.5); } ctx.stroke(); }); };
  X.card = function(ctx, x, y, w, h, r){ var dk = X.dk(ctx); r = r || 12;
    X.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.12)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; } X.rr(ctx, x, y, w, h, r); ctx.fillStyle = dk ? X.N.card : "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.strokeStyle = dk ? X.N.edge : "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); }); };
  X.halo = function(ctx){ return X.dk(ctx) ? X.N.card : "rgba(255,255,255,.95)"; };
  X.line = function(ctx, P, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  X.disc = function(ctx, x, y, r, col){ if (r <= 0) return; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* point d'une courbe, poignée à glisser : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ X.raw(ctx, function(){ X.disc(ctx, x, y, r || 6.5, "#ffffff"); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  /* textes : indices « p_{12} », exposants « 10^{4} », écrits avec les vrais chiffres de la police, abaissés ou surélevés */
  var KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : [m[2], 2]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
    if (o.halo) X.raw(ctx, function(){ ctx.lineWidth = o.hw || 4; ctx.strokeStyle = o.halo === true ? X.halo(ctx) : o.halo; pass(1); }); ctx.fillStyle = o.c || X.INK; pass(0); ctx.restore(); return tw; };
  /* la plus longue version qui tient dans la largeur mx (de la plus longue à la plus courte) */
  X.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (X.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  /* texte ajusté : version la plus longue possible, puis corps réduit jusqu'à 12,2 */
  X.fit = function(ctx, L, x, y, mx, o){ o = o || {}; var s = o.s || 13, t = X.pick(ctx, L, s, o.w || 700, mx), q = {}, k; for (k in o) q[k] = o[k]; while (s > 12.2 && X.tw(ctx, t, s, o.w || 700) > mx) s -= 0.2; q.s = s; return X.T(ctx, t, x, y, q); };
  X.segW = function(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += X.tw(ctx, p[0], s, w || 800); }); return v; };
  X.seg = function(ctx, P, x, y, s, a, w){ var tw = X.segW(ctx, P, s, w), x0 = a === "right" ? x - tw : a === "center" ? x - tw / 2 : x; P.forEach(function(p){ x0 += X.T(ctx, p[0], x0, y, {s:s, w:w || 800, a:"left", c:p[1]}); }); return tw; };
  /* pastille : fond clair cerclé (ou bg plein) */
  X.tagW = function(ctx, t, s){ return X.tw(ctx, t, s || 12.5, 800) + 16; };
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12.5, w = X.tagW(ctx, t, s), h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, col = o.c || X.INK;
    X.raw(ctx, function(){ X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || (X.dk(ctx) ? X.N.tag : "rgba(255,255,255,.95)"); ctx.fill(); }); if (!o.bg){ ctx.strokeStyle = col; ctx.lineWidth = 1.2; X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke(); }
    if (o.bg) X.raw(ctx, function(){ X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:"#ffffff", a:"left"}); }); else X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:col, a:"left"}); return w; };
  /* bandeau du haut : grande valeur (segments [texte, couleur]), phrase, pastille à droite (chip.t : un texte, ou plusieurs du plus long au plus court) ; al estompe la valeur et la phrase, pas la pastille : si la place manque, c'est alors l'ancienne valeur qui s'efface */
  X.head = function(ctx, W, big, small, chip, al){ var mob = W < 420, s = mob ? 23 : 27, cs = mob ? 12.5 : 13.5, ct = chip ? [].concat(chip.t) : [], cw = 0, ss = mob ? 13.5 : 15; if (typeof big === "string") big = [[big]];
    X.card(ctx, 10, 10, W - 20, 72); var tb = X.segW(ctx, big, 19), t = ct.filter(function(z){ return tb + X.tagW(ctx, z, cs) + 10 <= W - 50; })[0]; if (chip && !t && al < 1){ t = ct[0]; big = []; } if (t) cw = X.tagW(ctx, t, cs) + 10;
    while (s > 15 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5; if (t) X.tag(ctx, t, W - 22, 37.5, {s:cs, a:"right", c:chip.c || X.MUT});
    ctx.save(); if (al != null) ctx.globalAlpha *= al; X.seg(ctx, big, 24, 37.5, s, "left"); X.fit(ctx, small, 24, 65, W - 46, {s:ss, w:700, a:"left"}); ctx.restore(); };
  /* graphe : quadrillage léger, axes, graduations [[valeur, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var L = o.L, R = o.R, T = o.T, B = o.B, dk = X.dk(ctx), a = {L:L, R:R, T:T, B:B}, g = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)";
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    X.raw(ctx, function(){ o.xt.forEach(function(t){ X.line(ctx, [[a.X(t[0]), T], [a.X(t[0]), B]], g, 1); }); o.yt.forEach(function(t){ X.line(ctx, [[L, a.Y(t[0])], [R, a.Y(t[0])]], g, 1); }); });
    o.xt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], a.X(t[0]), B + 11, {s:12.2, w:600, c:X.MUT}); }); o.yt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], L - 9, a.Y(t[0]), {s:o.sy || 12.2, w:600, c:X.MUT, a:"right"}); });
    X.raw(ctx, function(){ X.line(ctx, [[L, T - 4], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); return a; };
  /* nombres : d décimales, milliers séparés par une espace fine */
  X.fx = function(v, d){ var s = Math.abs(v).toFixed(d).split("."), n = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return (v < 0 && +s.join(".") !== 0 ? "−" : "") + n + (s[1] ? "," + s[1] : ""); };
  X.pc = function(v, d){ return X.fx(v * 100, d == null ? 1 : d) + "\u00a0%"; };
  /* pas « rond » (1, 2 ou 5 fois une puissance de dix) */
  X.nice = function(z){ var d = Math.pow(10, Math.floor(Math.log10(z) + 1e-9)), m = z / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, start){ var d = {on:true, t:0, stop:function(){ d.on = false; }}; k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; start(); }); return d; };
  /* ---- volume ---- */
  /* bille ombrée : image préparée une fois par couleur, puis recopiée à la taille voulue */
  var SP = {}; X.sprite = function(col){ if (SP[col]) return SP[col]; var q = document.createElement("canvas"), s = 128, g, x; q.width = q.height = s; x = q.getContext("2d"); g = x.createRadialGradient(s * 0.36, s * 0.32, s * 0.02, s * 0.5, s * 0.5, s * 0.5); g.addColorStop(0, X.shade(col, 0.72)); g.addColorStop(0.32, X.shade(col, 0.22)); g.addColorStop(0.68, col); g.addColorStop(1, X.shade(col, -0.42)); x.fillStyle = g; x.beginPath(); x.arc(s / 2, s / 2, s / 2 - 1, 0, 6.2832); x.fill(); return (SP[col] = q); };
  X.ball = function(ctx, x, y, r, col, al){ if (!(r > 0.3) || al <= 0.01) return; if (al < 1){ ctx.save(); ctx.globalAlpha *= al; } ctx.drawImage(X.sprite(col), x - r, y - r, 2 * r, 2 * r); if (al < 1) ctx.restore(); };
  /* hasard reproductible */
  X.rng = function(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; };
  /* cordon en volume le long d'une ligne : bord sombre, corps, reflet */
  X.tube = function(ctx, P, w, col, o){ o = o || {}; if (P.length < 2) return; X.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = o.cap || "round"; if (o.al != null) ctx.globalAlpha *= o.al; function tr(c, l, dx, dy){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0] + dx, q[1] + dy); else ctx.moveTo(q[0] + dx, q[1] + dy); }); ctx.stroke(); }
      tr(X.shade(col, -0.36), w, 0, 0); tr(col, w * 0.76, -w * 0.03, -w * 0.05); if (w > 3.4) tr(X.shade(col, 0.42), w * 0.26, -w * 0.1, -w * 0.17); ctx.restore(); }); };
  /* rotations : [x, y, z] tourné de a autour de x, de b autour de y */
  X.rx = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]; }; X.ry = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; }; X.rz = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; };
  X.e = function(t, a, b){ return X.ease(X.u(t, a, b)); };
  /* suite d'images clés : K = [[t, valeur], …], adoucie entre deux clés */
  X.keys = function(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return X.lerp(K[i - 1][1], K[i][1], X.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
  /* même chose, sans adoucir : la durée de chaque étape reste maîtrisée */
  X.keys2 = function(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return X.lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; };
  /* titre courant d'une démo : L = [[début, …], …] */
  X.at = function(t, L){ var r = L[0]; L.forEach(function(z){ if (t >= z[0]) r = z; }); return r; };
  /* la première version d'un titre qui tient en grand (corps 20) */
  X.tit = function(ctx, W, L){ L = [].concat(L); for (var i = 0; i < L.length; i++) if (X.tw(ctx, L[i], 20, 800) <= W - 50) return L[i]; return L[L.length - 1]; };
  X.clip = function(ctx, x, y, w, h, r, fn){ ctx.save(); X.rr(ctx, x, y, w, h, r); ctx.clip(); fn(); ctx.restore(); };
  /* pose des étiquettes : première place libre ; O = obstacles [[x0, y0, x1, y1], …], cadre B ; C = [[x, y, alignement], …] de la meilleure à la moins bonne */
  X.poser = function(ctx, B){ var O = [], q = {O:O}; q.line = function(P, r){ r = r || 3; for (var i = 1; i < P.length; i++){ var a = P[i - 1], b = P[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); for (var j = 0; j <= n; j++){ var x = X.lerp(a[0], b[0], j / n), y = X.lerp(a[1], b[1], j / n); O.push([x - r, y - r, x + r, y + r]); } } }; q.dot = function(x, y, r){ O.push([x - r, y - r, x + r, y + r]); };
    q.put = function(t, C, o){ var s = o.s || 13.5, L = X.tw(ctx, t, s, o.w || 800), bc = 1e9, b0 = null; C.forEach(function(c, i){ var x0 = c[2] === "right" ? c[0] - L : c[2] === "center" ? c[0] - L / 2 : c[0], b = [x0 - 3, c[1] - s * 0.55, x0 + L + 3, c[1] + s * 0.5], k = i * 0.2; if (b[0] < B[0] + 2 || b[2] > B[2] - 2 || b[1] < B[1] || b[3] > B[3]) k += 1000; O.forEach(function(z){ if (Math.min(b[2], z[2]) > Math.max(b[0], z[0]) && Math.min(b[3], z[3]) > Math.max(b[1], z[1])) k += z[4] ? 300 : 4; }); var brut = k; if (o.mem && o.mem[o.key] === i) k -= 3.7; if (k < bc){ bc = k; b0 = [c, b, i, brut]; } }); if (o.mem) o.mem[o.key] = b0[2]; if (o.seul && b0[3] >= 4) return null; b0[1].push(1); O.push(b0[1]); X.T(ctx, t, b0[0][0], b0[0][1], {s:s, w:o.w || 800, c:o.c, a:b0[0][2] || "left", halo:o.halo === undefined ? true : o.halo}); return b0[1]; }; return q; };
  /* souris et doigt en coordonnées logiques ; un geste interrompu (défilement de la page) se termine comme un geste fini */
  X.ptr = function(c, V, fn){ var last = {x:0, y:0}, on = false; c.pointer(function(ty, z){ last = V.pt(z); if (ty === "down") on = true; if (ty === "up") on = false; fn(ty, last); }); c.cv.addEventListener("pointercancel", function(){ if (on){ on = false; fn("up", last); } }); };
  /* décimales utiles seulement : 6 ; 0,125 */
  X.tr = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* note mise à jour seulement si elle change */
  X.note = function(k){ var n = k.note("", ""), v = null; return function(h, kd){ if (v !== h + kd){ v = h + kd; n.set(h, kd || ""); } }; };
  /* curseur, bouton : cacher ou montrer sa case */
  X.show = function(o, on){ var e = o && (o.el || o); while (e && !(e.classList && e.classList.contains("ctl"))) e = e.parentNode; if (e){ var v = on ? "" : "none"; if (e.style.display !== v) e.style.display = v; } };
  return X;
})();
/* cellules qui se divisent, chromosomes en volume, fuseau, spermatozoïde. Couleurs : MA et PA = les deux homologues, TR = chromosome apporté par l'autre gamète */
var G = (function(){
  var g = {}, TAU = 6.28319;
  g.MA = "#c4502f"; g.PA = "#2a66b8"; g.TR = "#2f8f63"; g.GR = "#8b97a8";
  g.ST = { cel: {f: ["#fbfdff", "#dde8f5", "#a9bfda"], e: "#7793b8", df: ["#456794", "#2a4467", "#152740"], de: "#8db0df"},
    ovo: {f: ["#fffaf0", "#f6e8c9", "#dcbd80"], e: "#b98f48", df: ["#7d6640", "#574629", "#33290f"], de: "#deb670"},
    glo: {f: ["#fbfaf6", "#e6e2d6", "#bdb59e"], e: "#968b70", df: ["#6b6450", "#4a4536", "#2a2719"], de: "#c9bf9f"},
    off: {f: ["#fafbfc", "#e9edf2", "#ccd4de"], e: "#a5b0bf", df: ["#2c3b52", "#22304a", "#18243a"], de: "#53657f"} };
  /* contour de deux cercles A et B = [x, y, r] reliés par un sillon de rayon rho ; renvoie 0 (un cercle), 1 (reliés), 2 (séparés) */
  g.duo = function(ctx, A, B, rho){ var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ph = Math.atan2(dy, dx), big = A[2] >= B[2] ? A : B; ctx.beginPath();
    if (L <= Math.abs(A[2] - B[2]) + 0.05){ ctx.arc(big[0], big[1], big[2], 0, TAU); return 0; }
    var a = A[2] + rho, b = B[2] + rho, xh = (a * a - b * b + L * L) / (2 * L), h2 = a * a - xh * xh, h = h2 > 0 ? Math.sqrt(h2) : 0;
    if (h <= rho + 0.05 && xh > L){ ctx.arc(big[0], big[1], big[2], 0, TAU); return 0; }
    if (h <= rho + 0.05){ ctx.arc(A[0], A[1], A[2], 0, TAU); ctx.closePath(); ctx.moveTo(B[0] + B[2], B[1]); ctx.arc(B[0], B[1], B[2], 0, TAU); ctx.closePath(); return 2; }
    function P(x, y){ var c = Math.cos(ph), s = Math.sin(ph); return [A[0] + x * c - y * s, A[1] + x * s + y * c]; } var F1 = P(xh, -h), F2 = P(xh, h), t1 = Math.atan2(h, xh), t2 = Math.atan2(h, xh - L);
    ctx.arc(A[0], A[1], A[2], ph + t1, ph + TAU - t1); ctx.arc(F1[0], F1[1], rho, ph + Math.atan2(h, -xh), ph + Math.atan2(h, L - xh), true); ctx.arc(B[0], B[1], B[2], ph - t2, ph + t2); ctx.arc(F2[0], F2[1], rho, ph + Math.atan2(-h, L - xh), ph + Math.atan2(-h, -xh), true); ctx.closePath(); return 1; };
  var GN = []; (function(){ var r = D.rng(41), i; for (i = 0; i < 26; i++) GN.push([Math.sqrt(r()) * 0.9, r() * TAU, r(), r()]); })();
  /* cellule en volume, seule (A) ou en train de se diviser (A, B, rho) ; o = {al, T (temps, pour les granules), gr (nombre de granules), lw, plat} */
  g.cell = function(ctx, st, A, B, rho, o){ o = o || {}; var dk = D.dk(ctx), s = g.ST[st], f = dk ? s.df : s.f, R = B ? [A, B] : [A], L = B ? Math.hypot(B[0] - A[0], B[1] - A[1]) : 0; if (B && L <= Math.abs(A[2] - B[2]) + 0.05){ R = [A[2] >= B[2] ? A : B]; B = null; A = R[0]; }
    function tr(){ if (B) g.duo(ctx, A, B, rho); else { ctx.beginPath(); ctx.arc(A[0], A[1], A[2], 0, TAU); } }
    D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.save(); if (!dk && !o.plat){ ctx.shadowColor = "rgba(40,60,95,.26)"; ctx.shadowBlur = 5 + A[2] * 0.14; ctx.shadowOffsetY = 2 + A[2] * 0.05; } tr(); ctx.fillStyle = f[1]; ctx.fill(); ctx.restore();
      ctx.save(); tr(); ctx.clip(); R.forEach(function(q, i){ ctx.save(); if (B){ var O = R[1 - i], a = q[2] + rho, b = O[2] + rho, x = D.clamp((a * a - b * b + L * L) / (2 * L), -a, a), ph = Math.atan2(O[1] - q[1], O[0] - q[0]); ctx.translate(q[0], q[1]); ctx.rotate(ph); ctx.beginPath(); ctx.rect(-4 * a, -4 * a, 4 * a + x + 0.4, 8 * a); ctx.clip(); ctx.rotate(-ph); ctx.translate(-q[0], -q[1]); }
          var r = q[2]; ctx.fillStyle = D.rad(ctx, q[0] - r * 0.3, q[1] - r * 0.36, r * 0.04, r * 0.95, [[0, D.rgba(f[0], 1)], [1, D.rgba(f[0], 0)]]); ctx.fillRect(q[0] - 1.6 * r, q[1] - 1.6 * r, 3.2 * r, 3.2 * r); ctx.fillStyle = D.rad(ctx, q[0], q[1], r * 0.62, r * 1.01, [[0, D.rgba(f[2], 0)], [0.6, D.rgba(f[2], 0.28)], [1, D.rgba(f[2], 0.95)]]); ctx.fillRect(q[0] - 1.6 * r, q[1] - 1.6 * r, 3.2 * r, 3.2 * r);
          var n = o.gr == null ? Math.round(D.clamp(r / 5, 0, 22)) : o.gr, T = o.T || 0; ctx.fillStyle = dk ? D.rgba(s.de, 0.3) : D.rgba(f[2], 0.55); for (var j = 0; j < n; j++){ var z = GN[j], an = z[1] + 0.25 * Math.sin(T * (0.3 + 0.4 * z[2]) + j), ra = (z[0] + 0.03 * Math.sin(T * 0.9 + j * 2)) * r; ctx.beginPath(); ctx.arc(q[0] + ra * Math.cos(an), q[1] + ra * Math.sin(an), Math.max(0.7, r * (0.012 + 0.014 * z[3])), 0, TAU); ctx.fill(); }
          ctx.restore(); }); ctx.restore();
      tr(); ctx.strokeStyle = dk ? s.de : s.e; ctx.lineWidth = o.lw || Math.max(1.4, Math.min(2.6, A[2] * 0.03)); ctx.stroke(); ctx.restore(); }); };
  /* noyau : enveloppe et volume */
  g.noyau = function(ctx, x, y, r, al, col){ if (!(al > 0.01)) return; var dk = D.dk(ctx); col = col || "#a893d4"; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.3, r * 0.05, r * 1.02, dk ? [[0, "#6f60a0"], [0.7, "#51447f"], [1, "#392f5e"]] : [[0, "#f4f0fb"], [0.7, "#dfd6f0"], [1, "#c2b4e0"]]); D.disc(ctx, x, y, r, ctx.fillStyle); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = dk ? "#b5a3e6" : "#8d74c0"; ctx.lineWidth = Math.max(1, Math.min(2.2, r * 0.05)); ctx.stroke(); ctx.restore(); }); };
  /* ligne moyenne d'une chromatide, du bout p au bout q (2n + 1 points, centromère au milieu de la liste).
     o = {x, y (centromère), a (angle, 0 = bras q vers le bas), lp, lq, v (décalage latéral), b (courbure latérale des bras, rad), b0 (angle au centromère)} */
  var NB = 14; g.mid = function(o){ var a = o.a || 0, ux = -Math.sin(a), uy = Math.cos(a), vx = Math.cos(a), vy = Math.sin(a), b0 = o.b0 || 0, b1 = o.b || 0, v0 = o.v || 0, P = [], sd, i, L, u, v, q; function pt(u, v){ return [o.x + ux * u + vx * (v + v0), o.y + uy * u + vy * (v + v0)]; }
    for (sd = -1; sd <= 1; sd += 2){ L = sd < 0 ? o.lp : o.lq; u = 0; v = 0; q = []; for (i = 1; i <= NB; i++){ var th = b0 + b1 * (i - 0.5) / NB; u += L / NB * Math.cos(th); v += L / NB * Math.sin(th); q.push(pt(sd * u, v)); } if (sd < 0) P = q.reverse().concat([pt(0, 0)]); else P = P.concat(q); } return P; };
  /* chromatine décondensée : pelote de 2n + 1 points autour de (x, y) */
  g.pel = function(x, y, r, sd){ var P = [], n = 2 * NB, i, s, z = D.rng(sd * 977 + 13), a = z() * TAU, b = z() * TAU, c = z() * TAU, d = z() * TAU; for (i = 0; i <= n; i++){ s = i / n; P.push([x + r * (0.62 * Math.sin(TAU * 1.1 * s + a) + 0.42 * Math.sin(TAU * 2.7 * s + b)), y + r * (0.62 * Math.cos(TAU * 0.9 * s + c) + 0.42 * Math.sin(TAU * 3.1 * s + d))]); } return P; };
  g.mix = function(A, B, u){ return u <= 0 ? A : u >= 1 ? B : A.map(function(p, i){ return [D.lerp(p[0], B[i][0], u), D.lerp(p[1], B[i][1], u)]; }); };
  /* tige en volume le long de P ; cols = couleur ou [[fraction de départ, couleur], …] ; o = {ce (fraction du centromère), al, tex (bandes)} */
  g.tig = function(ctx, P, w, cols, o){ o = o || {}; if (!(w > 0.2)) return; var S = [0], i, n = P.length; for (i = 1; i < n; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var T = S[n - 1]; if (T < 0.3) return; if (typeof cols === "string") cols = [[0, cols]]; var dk = D.dk(ctx);
    function at(d){ for (var j = 1; j < n - 1; j++) if (S[j] >= d) break; var f = (d - S[j - 1]) / ((S[j] - S[j - 1]) || 1); return [D.lerp(P[j - 1][0], P[j][0], f), D.lerp(P[j - 1][1], P[j][1], f)]; }
    function sous(a, b){ var q = [at(a)]; for (var j = 1; j < n - 1; j++) if (S[j] > a + 0.01 && S[j] < b - 0.01) q.push(P[j]); q.push(at(b)); return q; }
    function st(q, c, l, dx, cap){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.lineCap = cap; ctx.beginPath(); q.forEach(function(p, j){ if (j) ctx.lineTo(p[0] + dx, p[1] + dx); else ctx.moveTo(p[0] + dx, p[1] + dx); }); ctx.stroke(); }
    function bras(f0, f1){ var L = []; cols.forEach(function(c, j){ var a = Math.max(f0, c[0]), b = Math.min(f1, j + 1 < cols.length ? cols[j + 1][0] : 1); if (b - a > 1e-4) L.push([sous(a * T, b * T), dk ? D.shade(c[1], 0.24) : c[1]]); }); if (!L.length) return; var one = L.length === 1, m = L.length - 1, A = L[0][0][0], Z = L[m][0], B = Z[Z.length - 1];
      [[-0.4, 1, 0], [0, 0.78, -0.035], [0.42, 0.27, -0.14]].forEach(function(z, pass){ if (pass === 2 && w < 3.2) return; L.forEach(function(q){ st(q[0], D.shade(q[1], z[0]), w * z[1], w * z[2], one ? "round" : "butt"); }); if (!one){ D.disc(ctx, A[0] + w * z[2], A[1] + w * z[2], w * z[1] / 2, D.shade(L[0][1], z[0])); D.disc(ctx, B[0] + w * z[2], B[1] + w * z[2], w * z[1] / 2, D.shade(L[m][1], z[0])); } if (pass === 1 && w >= 6 && o.tex !== 0){ ctx.save(); ctx.setLineDash([w * 0.2, w * 0.34]); L.forEach(function(q){ st(q[0], "rgba(10,18,35,.13)", w * 0.76, 0, "butt"); }); ctx.restore(); } }); }
    D.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; if (o.al != null) ctx.globalAlpha *= o.al; if (o.ce == null) bras(0, 1); else { var d = Math.min(0.12, w * 0.52 / T), c0 = null; cols.forEach(function(c){ if (c[0] <= o.ce + 1e-6) c0 = c[1]; }); if (dk) c0 = D.shade(c0, 0.24); var q = sous(Math.max(0, (o.ce - d * 1.2)) * T, Math.min(1, o.ce + d * 1.2) * T); st(q, D.shade(c0, -0.45), w * 0.62, 0, "butt"); st(q, D.shade(c0, -0.12), w * 0.36, 0, "butt"); if (o.ce - d > 0.01) bras(0, o.ce - d); if (o.ce + d < 0.99) bras(o.ce + d, 1); } ctx.restore(); }); };
  /* chromosome complet : une ou deux chromatides. o = mid + {w, c1, c2 (couleurs des chromatides −v et +v ; c2 absent : une seule), sep (écart entre centres des chromatides, 1 = accolées), br (ouverture des bras)} */
  g.chr = function(ctx, o){ var ce = o.lp / (o.lp + o.lq), q, k, w = o.w; function un(c, sg){ q = {}; for (k in o) q[k] = o[k]; if (sg){ q.v = (o.v || 0) + sg * w * 0.56 * (o.sep || 1); q.b = (o.b || 0) + sg * (o.br == null ? 0.22 : o.br); } g.tig(ctx, g.mid(q), w, c, {ce: ce, al: o.al, tex: o.tex}); } if (o.c2 == null) un(o.c1, 0); else { un(o.c1, -1); un(o.c2, 1); } };
  /* kinétochore */
  g.kin = function(ctx, x, y, r, al){ D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; D.disc(ctx, x, y, r, "#6b4a10"); D.disc(ctx, x, y, r * 0.68, "#f0b84a"); ctx.restore(); }); };
  /* fuseau : pôles p et q, demi-hauteur h ; K = fibres [[pôle (0, 1), x, y], …] ; o = {al, cen (centrosomes), n} */
  g.fus = function(ctx, p, q, h, K, o){ o = o || {}; var al = o.al == null ? 1 : o.al; if (al <= 0.01) return; var dk = D.dk(ctx), c = dk ? "#7fc4b4" : "#4f8f82", i, n = o.n || 7, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = "round"; ctx.strokeStyle = c;
      ctx.save(); ctx.globalAlpha *= 0.42; ctx.lineWidth = o.lw || 1.1; for (i = 0; i < n; i++){ var z = (i / (n - 1) * 2 - 1) * h * 2; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(mx + nx * z, my + ny * z, q[0], q[1]); ctx.stroke(); }
      if (o.cen) [p, q].forEach(function(e, s){ var a0 = Math.atan2(my - e[1], mx - e[0]) + Math.PI; for (i = 0; i < 7; i++){ var a = a0 + (i - 3) * 0.36, l = h * 0.34 * (1 - 0.1 * Math.abs(i - 3)); ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[0] + l * Math.cos(a), e[1] + l * Math.sin(a)); ctx.stroke(); } }); ctx.restore();
      ctx.lineWidth = (o.lw || 1.1) * 1.5; ctx.globalAlpha *= 0.95; K.forEach(function(k){ var e = k[0] ? q : p; ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(k[1], k[2]); ctx.stroke(); });
      if (o.cen) [p, q].forEach(function(e){ D.disc(ctx, e[0], e[1], o.rc || 3.4, dk ? "#c9efe6" : "#2f6d61"); }); ctx.restore(); }); };
  /* spermatozoïde à l'échelle : tête 5 × 3 µm, pièce intermédiaire 6 µm, flagelle ≈ 45 µm ; (x, y) = centre de la tête, a = direction, k = px/µm ; o = {q (flagelle sorti, 0 à 1), T, ph, hd (grossissement de la tête), al, amp} */
  g.spz = function(ctx, x, y, a, k, o){ o = o || {}; var q = o.q == null ? 1 : o.q, T = o.T || 0, hd = o.hd || 1, dk = D.dk(ctx), i, n = 34, P = [], M = [], A = 2.5 * k * hd, B = 1.6 * k * hd; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(x, y); ctx.rotate(a);
      function wv(d){ return (o.amp || 1) * 3.4 * k * Math.min(1, d / 26) * Math.sin(d / 30 * TAU - T * 9 + (o.ph || 0)); } var L = 51 * q; for (i = 0; i <= n; i++){ var d = L * i / n; P.push([-A * 0.94 - d * k, wv(d)]); if (d <= 6.5) M.push(P[i]); }
      function tr(Q, c, w){ if (Q.length < 2) return; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); Q.forEach(function(p, j){ if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
      if (q > 0.01){ tr(P, dk ? "#9dbbe6" : "#6c86ad", Math.max(1.1, 0.42 * k)); tr(M, dk ? "#c3d5f0" : "#48658f", Math.max(1.8, 0.95 * k)); }
      ctx.beginPath(); ctx.ellipse(0, 0, A, B, 0, 0, TAU); ctx.fillStyle = D.rad(ctx, A * 0.1, -B * 0.4, B * 0.1, A * 1.15, o.clair ? (dk ? [[0, "#5f7fb0"], [0.7, "#3b5582"], [1, "#2b4066"]] : [[0, "#f6f9fe"], [0.6, "#dbe6f6"], [1, "#b3c7e4"]]) : dk ? [[0, "#b5cdf2"], [0.6, "#6f95cf"], [1, "#3b5b92"]] : [[0, "#c8d8f0"], [0.55, "#6d90c4"], [1, "#34558c"]]); ctx.fill();
      ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "rgba(230,238,252,.42)" : "rgba(255,255,255,.42)"; ctx.fillRect(A * 0.18, -B, A, 2 * B); ctx.restore(); ctx.beginPath(); ctx.ellipse(0, 0, A, B, 0, 0, TAU); ctx.strokeStyle = dk ? "#d4e2f8" : "#2b4a7c"; ctx.lineWidth = Math.max(0.8, Math.min(2, 0.22 * k * hd)); ctx.stroke(); ctx.restore(); }); };
  return g;
})();
/* Croisement-test à trois points : la tétrade échange ses segments aux chiasmas, les gamètes tombent dans huit tubes, un par classe de descendants */
(function(){
var CL = ["ABC", "abc", "Abc", "aBC", "ABc", "abC", "AbC", "aBc"], GRP = [["parentaux", "#5f6b7a"], ["A–B", "#a85a00"], ["B–C", "#1a5fa8"], ["doubles", "#b3261e"]], GR0 = 48741;
SFA.sim({
  id:"ub-c09-liaison-trois-points", ch:"c09", tag:"Cartographie",
  titre:"Liaison génétique : croisement-test à trois points",
  resume:"Deux homologues s'apparient, échangent des segments, et leurs gamètes tombent dans huit tubes : compte les recombinés pour retrouver la carte.",
  but:"Regarde les crossing-over (visibles aux chiasmas) : deux chromatides non sœurs échangent leurs segments, et tout ce qui est au-delà change de côté. Glisse les gènes B et C le long du chromosome pour changer les distances, fais un nouveau tirage, puis tente la « carte mystère » : retrouve les distances à partir des effectifs.",
  aRetenir:"Croisement-test ABC/abc × abc/abc : les classes parentales sont les plus fréquentes, les doubles recombinants (DCO) sont les plus rares et ne diffèrent des parentales que par le gène du milieu : cela donne l'ordre des gènes. Distance (cM) = % de recombinants. Coïncidence = DCO observés / DCO attendus (d₁·d₂) ; interférence = 1 − coïncidence. Distance A–C = d₁ + d₂ ; sans compter les doubles crossing-over on la sous-estime (d₁ + d₂ − 2·DCO).",
  piege:"1 cM ≈ 1 % de recombinants seulement pour les petites distances (≤ 20–30 cM) : la fréquence de recombinaison plafonne à 50 %. Un crossing-over (chiasma) ne concerne que 2 des 4 chromatides, deux chromatides non sœurs : la méiose donne alors 2 gamètes recombinants et 2 parentaux. Modèle simplifié : au plus un crossing-over par intervalle (distances ≤ 25 cM) ; avec deux crossing-over, on obtient 2 doubles recombinants sur 4 si les deux échanges touchent les deux mêmes chromatides, le seul cas montré ici.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {}, st = {T: 0, m: 0, ev: 1, p1: 0.55, p2: 0.5, U: [], n: 0, drag: null, my: null, al: 1, hl: 0, rows: 0}, RD = D.rng(77);
    var d1 = k.slider("Distance A–B", 1, 25, 1, 12, "cM", function(){ stop(); }), d2 = k.slider("Distance B–C", 1, 25, 1, 18, "cM", function(){ stop(); }), co = k.slider("Coïncidence", 0, 1, 0.1, 0.6, "", function(){ stop(); }), N = k.slider("Descendants N", 500, 5000, 500, 2000, "", function(){ stop(); if (!st.my) tirer(); }), cN = k.ctrl.lastElementChild;
    var mei = k.seg("Méiose montrée", [["h", "au hasard"], ["0", "sans chiasma"], ["1", "chiasma A–B"], ["2", "chiasma B–C"], ["3", "les deux"]], "h", function(){ stop(); neuf(); });
    k.button("Nouveau tirage", function(){ stop(); st.my = null; tirer(); }, true); var bM = k.button("Défi : carte mystère", function(){ var d = demo.on; stop(); if (st.my && !d) { st.my = null; tirer(); } else mystere(); });
    var demo = D.demo(k, prep), ro = k.readouts(["A–B mesurée", "B–C mesurée", "Doubles : observés / attendus", "Interférence mesurée"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); voile(0); st.hl = 0; st.rows = 3; st.al = 1; if (st.demo){ st.demo = 0; tirer(); } } }
    /* ---- modèle : au plus un chiasma par intervalle, doubles entre les deux mêmes chromatides ---- */
    function freqs(a, b, q){ var d = q * a * b, p = 1 - a - b + d; return [p / 2, p / 2, (a - d) / 2, (a - d) / 2, (b - d) / 2, (b - d) / 2, d / 2, d / 2]; }
    function compte(n){ var F = freqs(d1.value / 100, d2.value / 100, co.value), C = [], s = 0, R = [0, 0, 0, 0, 0, 0, 0, 0], i, q; F.forEach(function(f){ s += f; C.push(s); }); for (i = 0; i < n; i++){ if (st.demo && i < 8){ R[[0, 1, 2, 3, 0, 1, 6, 7][i]]++; continue; } for (q = 0; q < 7 && st.U[i] >= C[q]; q++); R[q]++; } return R; }
    function tirer(){ st.U = []; for (var i = 0; i < 5000; i++) st.U.push(Math.random()); st.n = 0; st.demo = 0; }
    function neuf(){ var a = d1.value / 100, b = d2.value / 100, d = co.value * a * b, P = [1 - 2 * a - 2 * b + 2 * d, 2 * (a - d), 2 * (b - d), 2 * d], r = demo.on ? RD : Math.random, u = r(), s = 0, i; st.ev = 3; if (mei.value !== "h" && !demo.on) st.ev = +mei.value; else for (i = 0; i < 4; i++){ s += P[i]; if (u < s){ st.ev = i; break; } } st.p1 = 0.25 + 0.5 * r(); st.p2 = 0.25 + 0.5 * r(); st.m = 0; }
    /* 2 000 descendants répartis entre parentaux, A–B, B–C et doubles. Seuls les doubles s'arrondissent : c'est l'arrondi par plus grand reste, et il laisse exactes les deux distances et le total */
    function repartit(a, b, q){ var d = Math.round(Math.round(q * 10) * a * b / 50); return [2000 - 20 * a - 20 * b + d, 20 * a - d, 20 * b - d, d]; }
    function mystere(){ var a, b, q; do { a = 5 + Math.floor(Math.random() * 18); b = 5 + Math.floor(Math.random() * 18); } while (a * b < 90 || a === d1.value || b === d2.value); q = Math.round((0.2 + Math.random() * 0.8) * 10) / 10; if (q === co.value) q = q > 0.5 ? q - 0.3 : q + 0.3; q = Math.round(q * 10) / 10; st.my = {a: a, b: b, q: q, R: []}; repartit(a, b, q).forEach(function(g){ var u = g % 2 && Math.random() < 0.5 ? (g - 1) / 2 : Math.ceil(g / 2); st.my.R.push(u, g - u); }); st.n = 0; st.demo = 0; }
    function prep(){ var r = D.rng(GR0 * 7 + 3), i; r(); st.U = []; for (i = 0; i < 5000; i++) st.U.push(i < 8 ? 0 : r()); st.demo = 1; st.my = null; d1.set(12); d2.set(18); co.set(0.6); N.set(2000); mei.set("h"); RD = D.rng(4711); st.n = 0; st.ev = 1; st.p1 = 0.55; st.p2 = 0.5; st.m = 0; st.cy = 0; drive(0, 0); }
    /* ---- démo ---- */
    var TF = 31.2, DT = [[0, "3 gènes liés : quels gamètes ?", ["méiose d'un hétérozygote ABC/abc"]], [1.6, "Un chiasma entre A et B", ["deux chromatides non sœurs échangent leurs extrémités", "deux chromatides non sœurs échangent"]], [4.6, "2 gamètes recombinés sur 4", ["Abc et aBC ; les deux autres restent parentaux"], 1], [7.4, "Et avec deux chiasmas ?", ["un de chaque côté de B, entre les deux mêmes chromatides", "entre les deux mêmes chromatides"]], [10.6, "Seul B a changé de côté", ["AbC et aBc : 2 doubles recombinés sur 4"], 1], [13, "Un gamète, un descendant", ["croisement-test : 8 classes possibles, 8 tubes"]], [17.2, "Les plus rares : 26 doubles", ["seul B y diffère des parentaux : il est au milieu"], 3], [20.4, "12 % de recombinés : 12 cM", ["entre A et B : (214 + 26) / 2 000"], 2], [23.6, "18 % de recombinés : 18 cM", ["entre B et C : (334 + 26) / 2 000"], 4], [26.8, "Moins de doubles que prévu", ["26 au lieu de 43 (0,12 × 0,18 × 2 000)"], 3], [29, "Un chiasma gêne le voisin", ["26 / 43 ≈ 0,60 : c'est la coïncidence"], 3]];
    /* pendant la démo, les curseurs ne donnent pas la réponse avant le titre */
    function cache(o, on, tx){ var e = o.el.parentNode.querySelector("output"); if (on){ if (e.textContent !== tx) e.textContent = tx; } else if (e.textContent === tx) o.set(o.value); }
    function voile(t){ cache(d1, demo.on && t < 20.4, "? cM"); cache(d2, demo.on && t < 23.6, "? cM"); cache(co, demo.on && t < 29, "?"); }
    function drive(t, dt){ st.al = Math.min(D.u(t, 0, 0.25), 1 - D.u(t, TF - 0.25, TF)); if (t < 0.02) st.al = 0.02;
      if (t < 7.4){ st.ev = 1; st.m = D.keys2(t, [[0, 0.02], [1.6, 0.2], [3.2, 0.45], [4.6, 0.64], [5.6, 0.86], [6.3, 0.88], [7.37, 1]]); st.n = t < 7.05 ? 0 : 4; st.vu = 0; }
      else if (t < 13){ st.ev = 3; st.p1 = 0.5; st.p2 = 0.45; st.m = D.keys2(t, [[7.4, 0], [8.2, 0.2], [9.5, 0.45], [10.5, 0.64], [11.4, 0.86], [12, 0.88], [12.97, 1]]); st.n = t < 12.68 ? 4 : 8; st.vu = 0; }
      else { st.n = t < 16.6 ? Math.round(8 + 1992 * Math.pow(D.u(t, 13, 16.6), 2)) : 2000; if (!st.vu){ st.vu = 1; neuf(); } if (t < 17.2){ st.m += dt / 1.45; if (st.m >= 1) neuf(); } else { var u = t - (t < 20.4 ? 17.2 : t < 23.6 ? 20.4 : t < 26.8 ? 23.6 : 26.8); st.ev = t < 20.4 || t >= 26.8 ? 3 : t < 23.6 ? 1 : 2; st.p1 = 0.5; st.p2 = 0.45; st.m = D.keys2(u, t < 26.8 ? [[0, 0.1], [0.6, 0.45], [0.85, 0.64], [1.3, 0.86], [3.3, 0.875]] : [[0, 0.04], [0.8, 0.44], [1, 0.46], [4.5, 0.59]]); } }
      st.hl = t < 17.2 ? 0 : t < 20.4 ? 3 : t < 23.6 ? 1 : t < 26.8 ? 2 : 3; st.rows = t < 20.4 ? 0 : t < 23.6 ? 1 : t < 26.8 ? 2 : t < 29 ? 3 : 4; return t > TF; }
    /* ---- souris : B et C glissent le long du chromosome ---- */
    D.ptr(c, V, function(ty, p){ var g = GE, h = null; if (g.yB && p.x > g.x0 && p.x < g.x1){ var eb = Math.abs(p.y - g.yB), ec = Math.abs(p.y - g.yC); if (Math.min(eb, ec) < 15) h = eb <= ec ? "B" : "C"; } if (ty === "move"){ c.cv.style.cursor = h ? "ns-resize" : "default"; return; }
      if (ty === "down" && h){ stop(); st.drag = {g: h, y: p.y, v: d1.value + (h === "C" ? d2.value : 0)}; }
      if (ty === "drag" && st.drag){ var cm = st.drag.v + (p.y - st.drag.y) / g.sc; if (st.drag.g === "B"){ var tt = d1.value + d2.value, nb = Math.round(D.clamp(cm, Math.max(1, tt - 25), Math.min(25, tt - 1))); d1.set(nb); d2.set(tt - nb); } else d2.set(Math.round(D.clamp(cm - d1.value, 1, 25))); } if (ty === "up") st.drag = null; });
    /* ---- tubes à essai ---- */
    var SPR = {}; function grains(col, w, h, dk){ var key = [col, w, h, dk].join("|"); if (SPR[key]) return SPR[key]; var q = document.createElement("canvas"), s = 3, x, r = D.rng(9), g = 2.5, i, j; q.width = w * s; q.height = h * s; x = q.getContext("2d"); x.scale(s, s); for (j = 0; j * g * 0.86 < h; j++) for (i = -1; i * g < w + g; i++){ var px = (i + (j % 2) / 2 + (r() - 0.5) * 0.3) * g, py = h - (j + 0.5) * g * 0.86, sh = (r() - 0.5) * 0.34; D.disc(x, px, py, g * 0.56, D.shade(col, sh + (dk ? 0.2 : 0))); } return (SPR[key] = q); }
    function tube(ctx, x, yb, w, h, col, f, nb, att, T, on, gr){ var dk = D.dk(ctx), r = w / 2 - 1; D.raw(ctx, function(){ function forme(){ ctx.beginPath(); ctx.moveTo(x - w / 2, yb - h); ctx.lineTo(x - w / 2, yb - r); ctx.arc(x, yb - r, w / 2, Math.PI, 0, true); ctx.lineTo(x + w / 2, yb - h); ctx.closePath(); } forme(); ctx.fillStyle = dk ? "rgba(160,190,230,.10)" : "rgba(214,228,243,.55)"; ctx.fill();
        if (nb > 0 && nb <= 20){ var col2 = dk ? D.shade(col, 0.2) : col, pos = 0, ry = 0; while (pos < nb && ry < 12){ var yg = yb - 0.95 - gr - ry * 1.74 * gr, hh = Math.sqrt(Math.max(0, Math.pow(w / 2 - 0.95 - gr, 2) - Math.pow(Math.max(0, yg - (yb - r)), 2))), ng = Math.max(1, Math.floor(2 * hh / (2.07 * gr)) + (gr > 2 ? 1 : 0)), m0 = Math.min(ng, nb - pos); for (var u = 0; u < m0; u++) D.disc(ctx, x + (u - (m0 - 1) / 2) * 2.07 * gr + (gr > 2 ? 0 : ry % 2 ? 0.7 : -0.7), yg, gr, D.shade(col2, ((pos + u) % 3 - 1) * 0.12)); pos += m0; ry++; } }
        else if (nb > 0){ ctx.save(); forme(); ctx.clip(); var hf = Math.max(7, f * (h - 4) + 1); ctx.beginPath(); ctx.moveTo(x - w, yb + 2); for (var i = 0; i <= 8; i++) ctx.lineTo(x - w / 2 + w * i / 8, yb - hf + 1.1 * Math.sin(i * 1.9 + x) * Math.min(1, nb / 60)); ctx.lineTo(x + w, yb + 2); ctx.closePath(); ctx.clip(); ctx.drawImage(grains(col, Math.ceil(w), Math.ceil(h), dk), x - w / 2, yb - h, Math.ceil(w), Math.ceil(h)); ctx.restore(); }
        ctx.fillStyle = dk ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.55)"; D.rr(ctx, x - w * 0.36, yb - h + 6, w * 0.14, h - r - 8, w * 0.07); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - w / 2, yb - h); ctx.lineTo(x - w / 2, yb - r); ctx.arc(x, yb - r, w / 2, Math.PI, 0, true); ctx.lineTo(x + w / 2, yb - h); ctx.strokeStyle = on ? (dk ? "#f4c542" : "#c06f10") : dk ? "#7f95b5" : "#8fa3bd"; ctx.lineWidth = on ? 2.4 : 1.4; ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, yb - h, w / 2 + 2, 2.6, 0, 0, 7); ctx.fillStyle = dk ? "#31435f" : "#eef3f9"; ctx.fill(); ctx.stroke();
        if (att != null){ var ya = yb - Math.max(3, att * (h - 4) + 1); D.line(ctx, [[x - w / 2 - 2.5, ya], [x + w / 2 + 2.5, ya]], dk ? "#1b2a42" : "#ffffff", 4.4); D.line(ctx, [[x - w / 2 - 2.5, ya], [x + w / 2 + 2.5, ya]], dk ? "#f4c542" : "#d07a12", 2.4); } }); }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), t = demo.on ? demo.t : -1, X0 = 10, w = W - 20, Y1 = 90, H1 = 300, Y2 = 398, H2 = 212, ha = D.halo(ctx), i, j, my = st.my, NN = my ? 2000 : N.value, big, sm; if (!demo.on && !my) st.n = Math.min(NN, st.n > NN ? NN : st.n + (dt || 0) * NN / 1.8);
      var nn = Math.floor(st.n), R = my ? my.R : compte(nn), el = my ? repartit(d1.value, d2.value, co.value) : null, tot = my ? 2000 : nn, pr = freqs(d1.value / 100, d2.value / 100, co.value), g2 = [0, 1, 2, 3].map(function(q){ return R[2 * q] + R[2 * q + 1]; }), fini = my || nn >= NN, a = tot ? (g2[1] + g2[3]) / tot : 0, b = tot ? (g2[2] + g2[3]) / tot : 0, gagne = my && d1.value === my.a && d2.value === my.b && Math.abs(co.value - my.q) < 0.01, dat = a * b * tot, rg = demo.on ? D.e(t, 17.2, 17.8) : 1; voile(t);
      cN.style.display = my ? "none" : ""; var tb = my ? "Quitter la carte mystère" : "Défi : carte mystère"; if (bM.textContent !== tb) bM.textContent = tb;
      /* ---- bandeau ---- */
      if (demo.on){ var H = D.at(t, DT); big = [[H[1], !H[3] ? D.INK : H[3] === 2 ? GRP[1][1] : H[3] === 4 ? GRP[2][1] : H[3] === 3 ? GRP[3][1] : D.GREEN]]; sm = H[2]; }
      else if (my){ big = gagne ? [["Réussi : " + my.a + " cM et " + my.b + " cM", D.GREEN]] : "Où sont B et C ?"; sm = gagne ? ["A–B = " + my.a + " cM, B–C = " + my.b + " cM, coïncidence " + D.fx(my.q, 1)] : ["amène chaque trait orange au niveau des grains", "mets les traits au niveau des grains"]; }
      else if (!fini){ big = "Tirage en cours"; sm = [D.fx(nn, 0) + " descendants sur " + D.fx(NN, 0)]; }
      else { big = [["Mesuré : " + D.fx(a * 100, 1) + " et " + D.fx(b * 100, 1) + " cM", D.BLUE]]; sm = ["vraie carte : A–B = " + d1.value + " cM, B–C = " + d2.value + " cM ; " + D.fx(NN, 0) + " descendants au hasard", "vraie carte : " + d1.value + " et " + d2.value + " cM ; " + D.fx(NN, 0) + " descendants", "vraie carte : " + d1.value + " et " + d2.value + " cM"]; }
      D.head(ctx, W, big, sm, null); D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2);
      /* ---- tétrade ---- */
      var cw = mob ? 15.5 : 19, cx = D.lerp(mob ? Math.min(W / 2, W - 174) - 6 : W / 2, mob ? 150 : W * 0.46, rg), sc = 4, yT = Y1 + 16, yB = Y1 + H1 - 24, yA = Y1 + 58, yb = yA + d1.value * sc, yc = yb + d2.value * sc, yk = Y1 + 34, m = st.m, ev = st.ev; if (yb - yA < 18) yb = yA + 18; if (yc - yb < 18) yc = yb + 18; if (yc > yB - 12){ yc = yB - 12; }
      GE.yA = yA; GE.yB = yb; GE.yC = yc; GE.sc = sc; GE.x1 = cx + 78; var lx = mob ? 78 : cx - 118; GE.x0 = lx - 26; var L = [yA, yb, yc], ci = cw * 0.5 + 7, ce = cw * 1.5 + 8.2, C0 = [-ce, -ci, ci, ce], sep = D.e(m, 0.64, 0.82), G0 = mob ? [-49, -18, 18, 49] : [-68, -23, 23, 68], x1 = ev === 1 || ev === 3 ? D.lerp(yA + 9, yb - 9, st.p1) : null, x2 = ev === 2 || ev === 3 ? D.lerp(yb + 9, yc - 9, st.p2) : null, bow = D.e(m, 0.2, 0.44), swap = m >= 0.45, XI = [x1, x2].filter(function(v){ return v != null; }), drop = D.u(m, 0.88, 1), app = D.u(m, 0, 0.02), reste = 1 - D.u(m, demo.on ? 0.985 : 0.97, 1), LTR = "ABC", fall = demo.on;
      function strand(s){ var P = [], y, inner = s === 1 || s === 2, sg = s === 1 ? -1 : 1, br = 1.2 * Math.sin(st.T * 1.5 + s) * (1 - bow) * (1 - sep); for (var q = 0; q <= 64; q++){ y = D.lerp(yT, yB, q / 64); var x = C0[s] + br * Math.sin(q / 64 * 3.1), f = 1; if (inner && XI.length){ var side = sg; XI.forEach(function(v){ var e = (y - v) / D.clamp(Math.min.apply(null, L.map(function(z){ return Math.abs(z - v); })) / 1.75, 4, 15); f *= 1 - bow * Math.exp(-e * e); if (swap && y > v) side = -side; }); x = side * ci * f + br * Math.sin(q / 64 * 3.1); } P.push([cx + D.lerp(x, G0[s], sep), y]); } return P; }
      function cols(s, P){ var A = s < 2 ? G.MA : G.PA, B = s < 2 ? G.PA : G.MA; if (!swap || !(s === 1 || s === 2) || !XI.length) return A; var S0 = [0], q; for (q = 1; q < P.length; q++) S0.push(S0[q - 1] + Math.hypot(P[q][0] - P[q - 1][0], P[q][1] - P[q - 1][1])); return [[0, A]].concat(XI.map(function(v, n){ var z = (v - yT) / (yB - yT) * 64, u = Math.floor(z); return [D.lerp(S0[u], S0[u + 1], z - u) / S0[64], n % 2 ? A : B]; })); }
      function alle(s, l){ var maj = s < 2; if (swap && (s === 1 || s === 2)){ var n = XI.filter(function(v){ return L[l] > v; }).length; if (n % 2) maj = !maj; } return maj; }
      ctx.save(); D.rr(ctx, X0 + 1, Y1 + 1, w - 2, H1 - 2, 11); ctx.clip(); ctx.globalAlpha *= st.al * app;
      if (st.hl === 1 || st.hl === 2){ var h0 = st.hl === 1 ? yA : yb, h1 = st.hl === 1 ? yb : yc; D.raw(ctx, function(){ D.rr(ctx, lx - 8, h0, cx + (mob ? 62 : 82) - lx + 8, h1 - h0, 8); ctx.fillStyle = dk ? "rgba(244,197,66,.13)" : "rgba(224,150,40,.15)"; ctx.fill(); }); }
      var order = swap ? [0, 3, 2, 1] : [0, 3, 1, 2], TB = [], sw = (W - 48) / 8; for (i = 0; i < 8; i++) TB.push(24 + sw * (i + 0.5));
      /* là où les deux chromatides se croisent, l'allèle de celle de derrière est caché */
      var P1 = strand(swap ? 1 : 2), XB = L.map(function(y){ var u = (y - yT) / (yB - yT) * 64, q = Math.floor(u); return D.lerp(P1[q][0], P1[Math.min(64, q + 1)][0], u - q); });
      /* d'abord les quatre chromatides, puis les allèles : aucune étiquette sous une chromatide */
      /* les quatre chromatides restent en place ; dans la démo, ce sont des copies qui tombent dans les tubes */
      function trace(ps, vole){ order.forEach(function(s){ var P = strand(s), cc = cols(s, P), code = [0, 1, 2].map(function(l){ return alle(s, l) ? LTR[l] : LTR[l].toLowerCase(); }).join(""), ti = CL.indexOf(code), px = cx + G0[s], py = (yT + yB) / 2, z = 1, ox = 0, oy = 0, al = reste; if (vole){ z = D.lerp(1, 0.2, D.e(drop, 0, 0.36)); ox = (TB[ti] - px) * D.e(drop, 0, 0.4); oy = (Y1 + H1 - 34 - py) * D.e(drop, 0, 0.4); al = 1 - D.u(drop, 0.3, 0.44); }
        ctx.save(); ctx.globalAlpha *= al; ctx.translate(px + ox, py + oy); ctx.scale(z, z); ctx.translate(-px, -py); if (!ps) G.tig(ctx, P, cw, cc, {ce: (yk - yT) / (yB - yT)});
        if (ps) for (var l = 0; l < 3; l++){ var u = (L[l] - yT) / (yB - yT) * 64, q = Math.floor(u), X = D.lerp(P[q][0], P[Math.min(64, q + 1)][0], u - q), mj = alle(s, l), hl = st.hl === 3 && l === 1; if (s === (swap ? 2 : 1) && !(drop > 0) && Math.abs(X - XB[l]) < cw + 3.5) continue; D.raw(ctx, function(){ var k0 = dk ? D.shade(mj ? G.MA : G.PA, 0.24) : mj ? G.MA : G.PA; D.rr(ctx, X - cw / 2 - 1.5, L[l] - 8.5, cw + 3, 17, 4.5); ctx.fillStyle = dk ? "#f1f5fb" : "#ffffff"; ctx.fill(); ctx.strokeStyle = hl ? "#e0941e" : D.shade(k0, -0.3); ctx.lineWidth = hl ? 2.6 : 1.4; ctx.stroke(); if (!vole) D.T(ctx, mj ? LTR[l] : LTR[l].toLowerCase(), X, L[l] + 0.5, {s: 13, w: 800, c: mj ? "#a83c1e" : "#1d519a"}); }); } ctx.restore(); }); }
      if (fall && drop > 0) trace(0, 1); trace(0, 0); trace(1, 0);
      /* cohésion des centromères */
      var cz = (1 - sep) * (1 - drop); if (cz > 0.02) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= cz; [[0, 1], [2, 3]].forEach(function(q){ var xa = cx + C0[q[0]], xb = cx + C0[q[1]]; D.rr(ctx, xa - 3, yk - 5, xb - xa + 6, 10, 5); ctx.fillStyle = q[0] ? "#173f7a" : "#7d2c15"; ctx.fill(); }); ctx.restore(); });
      /* chiasma : anneau au moment de l'échange */
      var fl = Math.min(D.u(m, 0.36, 0.44), 1 - D.u(m, 0.6, 0.66)); if (fl > 0) XI.forEach(function(v){ if (Math.min.apply(null, L.map(function(z){ return Math.abs(z - v); })) < 20) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= fl; ctx.strokeStyle = dk ? "#f4c542" : "#d07a12"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(cx, v, 15 + 1.5 * Math.sin(st.T * 5), 0, 7); ctx.stroke(); ctx.restore(); }); });
      ctx.restore();
      /* règle : distances */
      if (rg > 0.01){ ctx.save(); ctx.globalAlpha *= st.al * rg; D.line(ctx, [[lx, yA], [lx, yc]], D.INK, 2.6); [yA, yb, yc].forEach(function(y, n){ D.line(ctx, [[lx - 6, y], [lx + 6, y]], D.INK, 2.6); if (n && !demo.on) D.dot(ctx, lx, y, "#c06f10", 7); }); var ya1 = (yA + yb) / 2, ya2 = (yb + yc) / 2; [[ya1, demo.on && t < 20.4 ? "?" : d1.value], [ya2, demo.on && t < 23.6 ? "?" : d2.value]].forEach(function(z, n){ D.T(ctx, z[1] + " cM", lx - 11, z[0], {s: mob ? 14 : 15.5, w: 800, a: "right", c: GRP[n + 1][1], halo: ha}); });
      D.T(ctx, "A", lx - 11, yA - 6, {s: 13, w: 800, a: "right", c: D.MUT}); D.T(ctx, "C", lx - 11, yc + 7, {s: 13, w: 800, a: "right", c: D.MUT}); ctx.restore(); }
      /* textes à droite */
      var rx = W - 24, s0 = mob ? 13.5 : 15, sb = mob ? 16 : 19; ctx.save(); ctx.globalAlpha *= st.al; function lig(t, y, o){ D.T(ctx, t, rx, y, {s: o.s || s0, w: o.w || 800, a: "right", c: o.c || D.INK, halo: ha}); }
      var montre = demo.on ? st.rows : 0; if (!demo.on && fini && !my) montre = 3;
      if (montre){ lig("A–B", Y1 + 26, {c: GRP[1][1]}); lig(D.fx(a * 100, 1) + " %", Y1 + 47, {s: sb, c: GRP[1][1]}); if (montre > 1){ lig("B–C", Y1 + 86, {c: GRP[2][1]}); lig(D.fx(b * 100, 1) + " %", Y1 + 107, {s: sb, c: GRP[2][1]}); } if (montre > 2){ lig("doubles", Y1 + 146, {c: GRP[3][1]}); lig("" + g2[3], Y1 + 167, {s: sb, c: GRP[3][1]}); lig((mob ? "pour " : "pour ") + D.sg2(dat) + (mob ? "" : " attendus"), Y1 + 187, {w: 700, c: D.MUT}); if (mob) lig("attendus", Y1 + 203, {w: 700, c: D.MUT}); } }
      else if (my){ var HT = [["A–B", d1.value - my.a, 1], ["B–C", d2.value - my.b, 2]]; HT.forEach(function(z, n){ lig(z[0], Y1 + 26 + n * 56, {c: GRP[z[2]][1]}); lig(z[1] === 0 ? "juste" : z[1] < 0 ? "trop court" : "trop long", Y1 + 46 + n * 56, {c: z[1] === 0 ? D.GREEN : D.INK}); }); var dq = co.value - my.q; lig("coïncidence", Y1 + 138, {c: GRP[3][1]}); lig(Math.abs(dq) < 0.01 ? "juste" : dq < 0 ? "trop faible" : "trop forte", Y1 + 158, {c: Math.abs(dq) < 0.01 ? D.GREEN : D.INK}); }
      if (!my && (demo.on ? t < 13 : true) && !(mob && montre > 2 && m < 0.64)){ var yq = montre ? Y1 + H1 - 58 : Y1 + 26, e2 = ["aucun chiasma", "chiasma A–B", "chiasma B–C", "2 chiasmas"][ev]; if (demo.on && m < 0.2){ lig("homologues", Y1 + 26, {}); lig("appariés", Y1 + 44, {}); } else if (m < 0.64) { if (m > 0.2){ lig(e2, yq, {c: ev ? D.OTX : D.MUT}); if (ev === 3 && !demo.on && co.value === 0) lig("impossible ici", yq + 18, {c: D.MUT}); } } else if (reste > 0.5){ lig(ev ? "2 recombinés" : "0 recombiné", yq, {c: ev ? D.OTX : D.MUT}); lig(ev ? "2 parentaux" : "4 parentaux", yq + 18, {c: D.MUT}); } }
      if (sep > 0.9 && reste > 0.5 && ev){ D.raw(ctx, function(){ D.line(ctx, [[cx + G0[1] - cw / 2, yB + 13], [cx + G0[2] + cw / 2, yB + 13]], dk ? "#f4c542" : "#d07a12", 2.6); }); }
      ctx.restore();
      /* ---- huit tubes ---- */
      var tw = Math.min(30, sw - 10), th = 84, yt = Y2 + 132, cap = 0.5 * NN; ctx.save(); ctx.globalAlpha *= demo.on ? st.al : 1; D.T(ctx, my ? "2 000 descendants" : D.fx(nn, 0) + " descendant" + (nn > 1 ? "s" : ""), 24, Y2 + 17, {s: mob ? 14 : 15, w: 800, a: "left"}); if (demo.on) D.T(ctx, mob ? "tirage choisi" : "tirage choisi pour la démo", W - 24, Y2 + 17, {s: 13, w: 700, a: "right", c: D.MUT}); else { var lt = my ? "ta carte" : "en moyenne", l3 = D.tw(ctx, lt, 13.5, 800); D.T(ctx, lt, W - 24, Y2 + 17, {s: 13.5, w: 800, a: "right", c: D.OTX}); D.raw(ctx, function(){ D.line(ctx, [[W - 24 - l3 - 24, Y2 + 17], [W - 24 - l3 - 7, Y2 + 17]], dk ? "#f4c542" : "#d07a12", 2.6); }); }
      for (i = 0; i < 8; i++){ var gq = i >> 1, on = st.hl === 3 ? gq === 3 : st.hl === 1 ? gq === 1 || gq === 3 : st.hl === 2 ? gq === 2 || gq === 3 : 0; tube(ctx, TB[i], yt, tw, th, ["#7d8ba0", "#d98a2b", "#4a83c9", "#cf4a3c"][gq], R[i] / cap, R[i], demo.on ? null : my ? el[gq] / 2 / cap : pr[i] * NN / cap, st.T, on, tot < 20 ? 4.2 : 1.45); if (!my && nn < NN && nn > 8 && R[i] / nn > 0.02) for (j = 0; j < 3; j++){ var q = (st.T * 2.2 + j / 3 + i * 0.37) % 1; D.disc(ctx, TB[i] + 4 * Math.sin(j * 9 + i), yt - th + q * q * (th - Math.max(4, R[i] / cap * th)), 1.5, ["#7d8ba0", "#d98a2b", "#4a83c9", "#cf4a3c"][gq]); }
        /* démo : la copie s'efface au bas de la carte des chromosomes, puis un grain tombe dans le tube de sa classe */
        if (demo.on && t < 13 && drop > 0.38 && drop < 0.7 && (ev === 1 ? i < 4 : i < 2 || i > 5)) D.disc(ctx, TB[i], D.lerp(yt - th + 7, yt - 5.2, Math.pow(D.u(drop, 0.38, 0.7), 2)), 4.2, ["#7d8ba0", "#d98a2b", "#4a83c9", "#cf4a3c"][gq]);
        D.T(ctx, D.fx(R[i], 0), TB[i], Y2 + 37, {s: mob && R[i] > 999 ? 12.2 : 13.5, w: 800, c: R[i] ? D.INK : D.MUT}); var xx = TB[i] - D.tw(ctx, CL[i], 13.5, 800) / 2; CL[i].split("").forEach(function(z){ xx += D.T(ctx, z, xx, yt + 14, {s: 13.5, w: 800, a: "left", c: z < "a" ? G.MA : G.PA}); }); }
      for (i = 0; i < 4; i++){ var xa = TB[2 * i] - tw / 2, xb = TB[2 * i + 1] + tw / 2, xm = (xa + xb) / 2; D.line(ctx, [[xa, yt + 24], [xa, yt + 28], [xb, yt + 28], [xb, yt + 24]], GRP[i][1], 1.8); D.T(ctx, mob && i === 0 ? "parentaux" : GRP[i][0], xm, yt + (my ? 38 : 41), {s: mob ? 13 : 14, w: 800, c: GRP[i][1]}); var su = D.fx(g2[i], 0); if (my){ D.T(ctx, D.fx(g2[i], 0), xm, yt + 53, {s: 13.5, w: 800}); D.T(ctx, D.fx(el[i], 0), xm, yt + 68, {s: 13.5, w: 800, c: D.OTX}); } else D.T(ctx, su, xm, yt + 60, {s: mob ? 14.5 : 16, w: 800, c: tot ? GRP[i][1] : D.MUT}); }
      ctx.restore(); V.end();
      var pret = my ? 0 : demo.on ? st.rows : fini ? 4 : 0; ro.set(0, pret > 0 ? D.fx(a * 100, 1) + " cM" : "…"); ro.set(1, pret > 1 ? D.fx(b * 100, 1) + " cM" : "…"); ro.set(2, pret > 2 ? g2[3] + " / " + D.sg2(dat) : "…"); var cq = g2[3] / dat, itf = 1 - cq; ro.set(3, pret > 3 ? (dat < 5 ? "trop peu de doubles" : Math.abs(itf) < 0.005 ? "0" : D.fx(itf, 2)) : "…");
      nt(my ? (gagne ? "<b>Carte retrouvée.</b> d₁ = (recombinés A–B + doubles) / N, d₂ = (recombinés B–C + doubles) / N, coïncidence = doubles observés / (d₁·d₂·N), arrondie au dixième." : "Les effectifs du tirage mystère sont en noir, ceux de ta carte en orange. Glisse B et C sur le chromosome (ou les curseurs), puis règle la coïncidence (au dixième) avec les doubles.") : "Un descendant du croisement-test montre directement le gamète de l'hétérozygote : l'autre parent, abc/abc, ne donne que abc. " + (demo.on && t < 23.6 ? "" : "Distance A–C : " + (d1.value + d2.value) + " cM = d₁ + d₂ ; en oubliant les doubles, on trouverait " + D.fx(d1.value + d2.value - 2 * co.value * d1.value * d2.value / 100, 1) + " cM. ") + (demo.on ? "Le tirage de la démo a été choisi pour tomber juste ; « Nouveau tirage » donne un vrai hasard, et les mesures s'écartent un peu de la carte. " : "Le hasard du tirage écarte un peu les mesures de la vraie carte, surtout si N est petit. ") + (demo.on ? "" : "Trait orange : effectif moyen prévu par la carte. ") + "« Attendus » : doubles qu'on aurait sans interférence, d₁·d₂·N avec les distances mesurées. Sous 5 cM, les gènes sont écartés sur le dessin pour rester lisibles.", gagne ? "ok" : ""); }
    D.sg2 = function(v){ return v < 9.95 ? D.fx(v, 1) : D.fx(v, 0); };
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t, dt)){ demo.t = 0; prep(); } } else { st.m += dt / (st.m > 0.64 && st.m < 0.88 ? 9.5 : 6.5); if (st.m >= 1) neuf(); } render(dt); }).play();
  }
});
})();
/* Calcul de risque : l'échiquier de croisement avec de vraies cellules. Chaque parent forme ses gamètes, chaque fécondation remplit une case ; puis les naissances, au hasard, dans l'arbre */
(function(){
var DEF = {
  r1: {t: "A", m: ["A", "a"], p: ["A", "a"], nom: "Aa × Aa"}, r2: {t: "A", m: ["A", "a"], p: ["a", "a"], nom: "Aa × aa"}, r3: {t: "A", m: ["A", "a"], p: ["A", "A"], nom: "Aa × AA"}, d1: {t: "D", m: ["D", "d"], p: ["d", "d"], nom: "Dd × dd"}, d2: {t: "D", m: ["D", "d"], p: ["D", "d"], nom: "Dd × Dd"},
  x1: {t: "X", m: ["A", "a"], p: ["A", "Y"], nom: "X^{A}X^{a} × X^{A}Y"}, x2: {t: "X", m: ["A", "A"], p: ["a", "Y"], nom: "X^{A}X^{A} × X^{a}Y"}, x3: {t: "X", m: ["A", "a"], p: ["a", "Y"], nom: "X^{A}X^{a} × X^{a}Y"} };
var RO = "#c8372d", AM = "#d98a1f", VE = "#2f8f63", TQ = [0, 1, 3, 2, 3, 1, 0, 3];
SFA.sim({
  id:"ub-c09-risque-heredite", ch:"c09", tag:"Génétique médicale",
  titre:"Calcul de risque : autosomique, dominant, lié à l'X",
  resume:"L'échiquier de croisement avec de vraies cellules : les gamètes se forment, se rencontrent, et chaque case devient un zygote. Puis des enfants naissent, au hasard.",
  but:"Choisis le mode de transmission et le couple, puis lis le risque par enfant, par garçon et par fille. Clique sur une case pour revoir sa fécondation, fais naître des enfants dans l'arbre et compare avec la probabilité. Relève les défis.",
  aRetenir:"Récessif autosomique : Aa × Aa → 1/4 atteints, 1/2 porteurs ; un sujet sain issu de ce couple est porteur avec probabilité 2/3. Dominant : un parent hétérozygote atteint transmet avec probabilité 1/2. Récessif lié à l'X : une mère porteuse a 1/2 de garçons atteints et 1/2 de filles porteuses ; un père atteint transmet son X à toutes ses filles (porteuses) et jamais à ses fils.",
  piege:"« 2/3, pas 1/2 » : on sait que l'individu n'est pas aa, il reste 3 génotypes (AA, Aa, Aa) dont 2 porteurs. Chaque grossesse est indépendante : après un enfant atteint, le risque reste 1/4. Lié à l'X : le sexe de l'enfant se lit dans le gamète paternel (Y → garçon).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {}, st = {T: 0, q: 0, z: [0, 0, 0, 0], fam: [], nb: 0, na: 0, vol: null, bar: 0, al: 1, re: -1, g: 0, def: -1};
    var sit = k.select("Situation", [["r1", "Autosomique récessif : Aa × Aa"], ["r2", "Autosomique récessif : Aa × aa"], ["r3", "Autosomique récessif : Aa × AA"], ["r4", "Récessif : frère atteint, partenaire pris au hasard"], ["d1", "Autosomique dominant : Dd × dd"], ["d2", "Autosomique dominant : Dd × Dd"], ["x1", "Récessif lié à l'X : mère porteuse × père sain"], ["x2", "Récessif lié à l'X : mère saine × père atteint"], ["x3", "Récessif lié à l'X : mère porteuse × père atteint"]], "r1", function(){ stop(); change(); });
    var f = k.slider("Partenaire : 1 porteur sur", 10, 500, 5, 25, "", function(){ stop(); st.g = Math.min(st.g, 4.4); });
    var ro = k.readouts(["Enfant atteint", "Garçon atteint", "Fille atteinte", "Enfant porteur (non atteint)"]);
    var b1 = k.button("Faire naître un enfant", function(){ stop(); naitre(); }, true), b100 = k.button("100 naissances", function(){ stop(); if (st.q < QE) st.q = QE; for (var i = 0; i < 100; i++) naitre(1); }), bN = k.button("Nouvelle famille", function(){ stop(); vider(); }), bD = k.button("Défi", function(){ var d = demo.on; stop(); if (d) st.def = -1; st.def = st.def >= DF.length - 1 ? -1 : st.def + 1; if (st.def >= 0){ sit.set(DF[st.def].i); f.set(100); change(); } });
    var demo = D.demo(k, prep), nt = D.note(k), QE = 6.4;
    var DF = [ {i: "r3", t: "un couple de parents non atteints dont les garçons ont 1/4 de risque d'être atteints, et les filles aussi", c: ["parents non atteints ; garçons 1/4, filles 1/4", "garçons : 1/4 ; filles : 1/4"], ok: function(v){ return v === "r1"; }, s: "deux porteurs, Aa × Aa : 1/4 d'enfants aa"},
      {i: "r1", t: "un couple dont les garçons ont 1/2 de risque d'être atteints, et les filles 0", c: "garçons : 1/2 ; filles : 0", ok: function(v){ return v === "x1"; }, s: "mère porteuse × père non atteint"},
      {i: "x1", t: "un couple sans enfant atteint, mais dont toutes les filles sont porteuses", c: "aucun atteint, toutes les filles porteuses", ok: function(v){ return v === "x2"; }, s: "le père atteint donne X^{a} à ses filles, Y à ses fils"},
      {i: "r4", t: "frère atteint : règle la fréquence des porteurs pour un risque de 1/150 par enfant", c: "frère atteint : un risque de 1/150", ok: function(v){ return v === "r4" && f.value === 25; }, s: "2/3 × 1/25 × 1/4 = 1/150"} ];
    function stop(){ if (demo.on){ demo.stop(); st.al = 1; st.grise = 0; if (st.nb && st.dm) vider(); st.dm = 0; } }
    function vider(){ st.re = -1; st.fam = []; st.nb = st.na = 0; st.vol = null; }
    function change(){ vider(); st.q = 0; st.g = 0; st.re = -1; }
    function prep(){ sit.set("r1"); f.set(25); st.def = -1; vider(); st.grise = 0; st.dm = 1; drive(0); }
    /* ---- génétique : quatre cases, i = gamète de la mère, j = gamète du père ---- */
    function cases(v){ var d = DEF[v], L = []; for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++){ var m = d.m[i], p = d.p[j], o = {i: i, j: j, m: m, p: p, sexe: null}; if (d.t === "X"){ o.sexe = p === "Y" ? "G" : "F"; o.aff = o.sexe === "G" ? m === "a" : m === "a" && p === "a"; o.car = o.sexe === "F" && m !== p; o.nom = p === "Y" ? "X^{" + m + "}Y" : m === "A" || p === m ? "X^{" + m + "}X^{" + p + "}" : "X^{A}X^{a}"; } else { var dom = d.t; o.nom = m === dom ? m + p : p === dom ? p + m : m + p; o.aff = d.t === "A" ? m === "a" && p === "a" : m === "D" || p === "D"; o.car = d.t === "A" && m !== p; } L.push(o); } return L; }
    function etatC(o, fem){ return o.aff ? (fem ? "atteinte" : "atteint") : o.car ? (fem ? "porteuse" : "porteur") : DEF[sit.value].t === "D" || o.sexe === "G" ? "non atteint" : fem ? "non porteuse" : "non porteur"; }
    function stat(v){ if (v === "r4"){ var x = 1 / (6 * f.value); return {all: x, g: x, f: x, car: null}; } var L = cases(v), X = DEF[v].t === "X", n = function(F){ return L.filter(F).length; }; return {all: n(function(o){ return o.aff; }) / 4, g: X ? n(function(o){ return o.aff && o.sexe === "G"; }) / 2 : n(function(o){ return o.aff; }) / 4, f: X ? n(function(o){ return o.aff && o.sexe === "F"; }) / 2 : n(function(o){ return o.aff; }) / 4, car: DEF[v].t === "D" ? null : n(function(o){ return o.car; }) / 4, cf: X ? n(function(o){ return o.car; }) / 2 : null}; }
    function fr(x){ return x === 0 ? "0" : x === 1 ? "1" : "1/" + D.fx(1 / x, 0); } function frp(x){ return x === 0.75 ? "3/4" : fr(x); }
    function naitre(vite){ if (sit.value === "r4") return; st.re = -1; if (st.q < QE) st.q = QE; var n = Math.floor(Math.random() * 4); ajoute(n, Math.random() < 0.5 ? "G" : "F", vite); }
    function ajoute(n, sx, vite){ var o = cases(sit.value)[n], e = {n: n, sexe: o.sexe || sx, aff: o.aff, car: o.car, t: vite ? 9 : 0}; st.nb++; if (e.aff) st.na++; st.fam.push(e); if (st.fam.length > 10) st.fam.shift(); st.bar = 0; }
    /* ---- démo ---- */
    var TF = 31.6, DT = [[0, ["Deux parents porteurs : quel risque ?", "2 porteurs : quel risque ?"], ["deux parents non atteints, tous deux porteurs : Aa", "tous deux Aa, non atteints"]], [1.6, "Un gamète, un seul allèle", ["A ou a, une chance sur deux"]], [4, "Quatre rencontres possibles", ["aussi probables l'une que l'autre : 1/4 chacune"]], [8, "1/4 atteint, 1/2 porteur", ["aa : atteint ; Aa : porteur, non atteint"], 1], [10.8, "Chaque naissance : un tirage", ["le hasard n'a pas de mémoire (tirage choisi)"]], [14.6, "Ici, 3 atteints sur 8", ["le risque reste de 1/4 à chaque grossesse"], 1], [16.8, ["Non atteint : est-il porteur ?", "Est-il porteur ?"], ["on sait qu'il n'est pas aa : une case s'efface"]], [18.6, ["Non atteint : porteur 2 fois sur 3", "Non atteint : porteur à 2/3"], ["restent AA, Aa et Aa : 2/3, pas 1/2"], 2], [21.4, "Et si le gène est sur l'X ?", ["mère porteuse, père non atteint : le Y n'a pas ce gène", "mère porteuse, père non atteint"]], [27.6, "1 garçon sur 2 atteint", ["aucune fille atteinte ; une fille sur deux est porteuse", "aucune fille atteinte, une sur deux porteuse"], 1]];
    function drive(t){ var x = t >= 21.4; if (sit.value !== (x ? "x1" : "r1")){ sit.set(x ? "x1" : "r1"); vider(); } st.q = x ? D.keys2(t, [[21.4, 0], [22.2, 0.6], [23.6, 2.4], [27.6, QE], [28.2, 7]]) : D.keys2(t, [[0, 0], [1.6, 0.6], [3.8, 2.4], [8, QE], [8.6, 7]]); st.re = -1;
      if (!x){ var n = t < 11 ? 0 : Math.min(8, 1 + Math.floor((t - 11) / 0.44)); while (st.nb < n){ ajoute(TQ[st.nb], "GFFGGFGF"[st.nb], 0); } if (n < st.nb) vider(); } st.grise = x ? 0 : D.e(t, 17, 17.7) * (1 - D.u(t, 21.1, 21.4)); st.al = Math.min(D.u(t, 0, 0.25), t < 21.4 ? 1 - D.u(t, 21.15, 21.4) : Math.min(D.u(t, 21.4, 21.65), 1 - D.u(t, TF - 0.25, TF))); if (t < 0.02) st.al = 0.02; return t > TF; }
    D.ptr(c, V, function(ty, p){ var h = -1, b = null; if (sit.value !== "r4"){ (GE.cs || []).forEach(function(z, i){ if (Math.hypot(p.x - z[0], p.y - z[1]) < z[2]) h = i; }); b = D.inBox(GE.fam, p); } if (ty === "move") c.cv.style.cursor = h >= 0 || b ? "pointer" : "default"; if (ty === "down"){ if (h >= 0){ stop(); if (st.q < QE) st.q = QE; st.re = h; st.rt = 0; } else if (b){ stop(); naitre(); } } });
    /* ---- chromosome portant l'allèle : al = "A", "a", "D", "d" ou "Y" ---- */
    function chro(ctx, x, y, L, w, al, mere, X, a, op, lab){ var dk = D.dk(ctx), Y = al === "Y", Lc = X ? (Y ? L * 0.4 : L) : L * 0.86, ce = X ? (Y ? 0.18 : 0.39) : 0.32, lp = Lc * ce, dc = lp - Lc / 2, col = mere ? G.MA : G.PA, P; a = a || 0; P = G.mid({x: x - Math.sin(a) * dc, y: y + Math.cos(a) * dc, lp: lp, lq: Lc - lp, a: a}); G.tig(ctx, P, w, col, {ce: ce, al: op}); if (Y) return; var q = 0.74, u = q * (P.length - 1), i = Math.floor(u), X0 = D.lerp(P[i][0], P[i + 1][0], u - i), Y0 = D.lerp(P[i][1], P[i + 1][1], u - i), mal = al === "a" || al === "D", h = Math.max(11, w * 1.15);
      D.raw(ctx, function(){ ctx.save(); if (op != null) ctx.globalAlpha *= op; ctx.translate(X0, Y0); ctx.rotate(a); var bw = Math.max(w + 4, 16); if (lab === 0){ D.rr(ctx, -w / 2 - 0.5, -2.6, w + 1, 5.2, 1.5); ctx.fillStyle = mal ? "#ffd34d" : "#ffffff"; ctx.fill(); ctx.restore(); return; } D.rr(ctx, -bw / 2, -9, bw, 18, 5); ctx.fillStyle = mal ? "#ffe9a8" : "#ffffff"; ctx.fill(); ctx.strokeStyle = mal ? "#a86a00" : "#5f6b7a"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.rotate(-a); D.T(ctx, al, 0, 0.5, {s: 14, w: 800, c: mal ? "#8a3b00" : "#13233a"}); ctx.restore(); }); }
    function symb(ctx, x, y, r, sx, aff, car, op){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); if (op != null) ctx.globalAlpha *= op; function tr(){ ctx.beginPath(); if (sx === "G") ctx.rect(x - r, y - r, 2 * r, 2 * r); else ctx.arc(x, y, r, 0, 7); } tr(); ctx.fillStyle = aff ? (dk ? "#ff7a7a" : RO) : dk ? "#1b2a42" : "#ffffff"; ctx.fill(); if (car && !aff){ ctx.save(); tr(); ctx.clip(); ctx.fillStyle = dk ? "#f4c542" : AM; ctx.fillRect(x, y - r, r + 1, 2 * r); ctx.restore(); } tr(); ctx.strokeStyle = dk ? "#dfe7f4" : "#13233a"; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore(); }); }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, v = sit.value, ha = D.halo(ctx), dk = D.dk(ctx), X0 = 10, w = W - 20, Y1 = 90, t = demo.on ? demo.t : -1, s4 = v === "r4", R = stat(v), big, sm, df = st.def >= 0 ? DF[st.def] : null, ok = df && df.ok(v), q = st.q, pret = s4 ? st.g >= 4.4 : q >= QE;
      D.show(f, s4); [b1, b100, bN].forEach(function(b){ var z = s4 ? "none" : ""; if (b.style.display !== z) b.style.display = z; }); var tb = st.def < 0 ? "Défi" : st.def < DF.length - 1 ? "Défi suivant" : "Quitter les défis"; if (bD.textContent !== tb) bD.textContent = tb;
      if (demo.on){ var H = D.at(t, DT); big = [[D.tit(ctx, W, H[1]), !H[3] ? D.INK : H[3] === 2 ? D.OTX : D.BLUE]]; sm = H[2]; }
      else if (df){ big = ok ? [["Réussi : défi " + (st.def + 1) + " sur 4", D.GREEN]] : "Défi " + (st.def + 1) + " : trouve le couple"; if (!ok && st.def === 3) big = "Défi 4 : règle le curseur"; sm = ok ? [df.s] : [df.t].concat(df.c); }
      else if (s4){ big = pret ? [["Risque : 1 sur " + D.fx(6 * f.value, 0), D.BLUE]] : "Frère atteint : quel risque ?"; sm = pret ? ["2/3 × 1/" + f.value + " × 1/4, soit " + pc(R.all) + " par enfant"] : ["un couple par point ; le partenaire est pris au hasard", "un couple par point"]; }
      else if (!pret){ big = DEF[v].nom; sm = [q < 2.4 ? "chaque gamète reçoit un seul des deux chromosomes" : "quatre rencontres, aussi probables l'une que l'autre", q < 2.4 ? "un seul chromosome par gamète" : "quatre rencontres équiprobables"]; }
      else if (st.re >= 0 && st.rt < 1){ var o0 = cases(v)[st.re], al = function(z){ return DEF[v].t === "X" && z !== "Y" ? "X^{" + z + "}" : z; }; big = "Ovule " + al(o0.m) + ", spermatozoïde " + al(o0.p); sm = ["cette rencontre : 1 chance sur 4 à chaque grossesse", "1 chance sur 4 à chaque grossesse"]; }
      else if (st.re >= 0){ var o = cases(v)[st.re]; big = [[o.nom + " : " + etatC(o, o.sexe === "F") + (o.sexe ? (o.sexe === "G" ? ", garçon" : ", fille") : ""), D.BLUE]]; sm = ["cette case : 1 chance sur 4 à chaque grossesse", "1 chance sur 4 à chaque grossesse"]; }
      else if (st.nb){ big = [[st.na + " atteint" + (st.na > 1 ? "s" : "") + " sur " + D.fx(st.nb, 0), D.BLUE]]; sm = ["au hasard ; probabilité : " + frp(R.all) + (R.all > 0 && R.all < 1 ? " = " + D.fx(R.all * 100, 0) + " %" : "") + " à chaque naissance", "probabilité : " + frp(R.all) + " à chaque naissance"]; }
      else { big = [[DEF[v].t === "X" ? (R.g === 0 && R.f === 0 ? "Aucun enfant atteint" : "Garçons " + frp(R.g) + ", filles " + frp(R.f)) : R.all === 0 ? "Aucun enfant atteint" : "Risque : " + frp(R.all) + " par enfant", D.BLUE]]; sm = [DEF[v].t === "X" ? (R.f === 0 ? (R.cf === 1 ? "toutes les filles sont porteuses" : "une fille sur deux est porteuse") : "atteints ; l'autre moitié des filles est porteuse") : DEF[v].t === "D" ? "l'allèle D suffit : un seul exemplaire rend atteint" : R.car ? "porteurs non atteints : " + frp(R.car) : ""]; }
      D.head(ctx, W, big, sm, null);
      if (s4){ couples(ctx, W, mob, X0, w, Y1, ha, dk, R); V.end(); lire(R, pret); return; }
      var H1 = 342, Y2 = 440, H2 = 170, L = cases(v), X = DEF[v].t === "X", d = DEF[v]; D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2); ctx.save(); D.rr(ctx, X0 + 1, Y1 + 1, w - 2, H1 - 2, 11); ctx.clip(); ctx.globalAlpha *= st.al;
      /* ---- géométrie : en-têtes à gauche (ovules) et en haut (spermatozoïdes), quatre cases ---- */
      var hx = mob ? 78 : 104, hy = 74, cw = Math.min(150, (w - hx - 10) / 2), ch = (H1 - hy - 10) / 2, gx = X0 + hx + (w - hx - 10 - 2 * cw) / 2, gy = Y1 + hy, Rz = Math.min(ch / 2 - 16, cw / 2 - 5), Ro = mob ? 29 : 34, xo = X0 + 6 + Ro + (mob ? 0 : 8), CX = [gx + cw / 2, gx + 1.5 * cw], CY = [gy + ch / 2, gy + 1.5 * ch], sy = Y1 + 34, a1 = D.e(q, 0.6, 1.2), mo = D.e(q, 1.3, 2.4), LZ = Rz * 1.12, wz = mob ? 10 : 11.5, kH = mob ? 2.1 : 2.3;
      GE.cs = L.map(function(o){ return [CX[o.j], CY[o.i] - 6, Rz + 8]; });
      /* cases */
      D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= mo; L.forEach(function(o, n){ var x = gx + o.j * cw, y = gy + o.i * ch, lit = q >= tz(n) + 0.9 && !(st.re === n && st.rt < 1), gr = st.grise && o.aff ? st.grise : 0, col = !lit ? null : o.aff ? RO : o.car ? AM : VE; D.rr(ctx, x + 2, y + 2, cw - 4, ch - 4, 10); ctx.fillStyle = dk ? "rgba(130,160,210,.07)" : "rgba(19,35,58,.035)"; ctx.fill(); if (col && !gr){ ctx.fillStyle = D.rgba(dk ? D.shade(col, 0.2) : col, dk ? 0.15 : 0.11); ctx.fill(); ctx.strokeStyle = D.rgba(dk ? D.shade(col, 0.3) : col, 0.75); ctx.lineWidth = st.re === n ? 3 : 1.5; ctx.stroke(); } else { ctx.strokeStyle = dk ? "rgba(130,160,210,.25)" : "rgba(19,35,58,.13)"; ctx.lineWidth = 1.2; ctx.stroke(); } }); ctx.restore(); });
      function tz(n){ return 2.5 + (3 - n) * 0.95; }   /* la rangée du bas d'abord, de droite à gauche : aucun gamète ne passe sur une case déjà remplie */
      /* parents : une cellule, sa paire de chromosomes ; puis les deux gamètes s'en vont */
      var pm = [X0 + w * 0.27, Y1 + H1 * 0.5], pp = [X0 + w * 0.73, Y1 + H1 * 0.5], Rp = Math.min(88, w * 0.215), pa = 1 - D.u(q, 1.3, 1.75), LP = Rp * 1.12;
      if (pa > 0){ ctx.save(); ctx.globalAlpha *= pa; G.cell(ctx, "ovo", [pm[0], pm[1], Rp], null, 0, {T: st.T}); G.cell(ctx, "cel", [pp[0], pp[1], Rp], null, 0, {T: st.T + 3}); ctx.restore(); ctx.save(); ctx.globalAlpha *= pa; var s0 = mob ? 15 : 17; D.T(ctx, "mère", pm[0], pm[1] - Rp - 37, {s: s0, w: 800}); D.T(ctx, geno(d, 0), pm[0], pm[1] - Rp - 15, {s: s0, w: 800, c: D.OTX}); D.T(ctx, "père", pp[0], pp[1] - Rp - 37, {s: s0, w: 800}); D.T(ctx, geno(d, 1), pp[0], pp[1] - Rp - 15, {s: s0, w: 800, c: D.BLUE}); D.T(ctx, statut(d, 0), pm[0], pm[1] + Rp + 19, {s: mob ? 13.5 : 15, w: 700, c: D.MUT}); D.T(ctx, statut(d, 1), pp[0], pp[1] + Rp + 19, {s: mob ? 13.5 : 15, w: 700, c: D.MUT}); ctx.restore(); }
      /* un gamète qui part vers une case est remplacé par un autre, identique */
      function vol(n){ return st.re === n && st.rt < 1 ? st.rt : D.u(q, tz(n), tz(n) + 0.9); } function reste(F){ var a = 1; L.forEach(function(o, n){ var u = vol(n); if (F(o) && u > 0 && u < 0.9) a = Math.min(a, D.u(u, 0.75, 0.9)); }); return a; }
      var ml = D.u(mo, 0, 0.3), Lp = mob ? 42 : 48;   /* la cellule et son chromosome rétrécissent ensemble */
      /* gamètes : quatre objets, chacun avec un chromosome */
      var Q = []; [0, 1].forEach(function(i){ var x0 = pm[0] + (i ? 1 : -1) * D.lerp(wz * 1.1, Rp * 0.42, a1), xa = D.lerp(x0, xo, mo), ya = D.lerp(pm[1], CY[i], Math.min(1, mo * 1.7)), yb = 2.5 * Math.sin(st.T * 1.5 + i * 2) * mo; var re = reste(function(o){ return o.i === i; }); if (re <= 0.02) return; if (mo > 0) G.cell(ctx, "ovo", [xa, ya + yb, D.lerp(LP / 1.34, Ro, ml)], null, 0, {al: D.u(mo, 0, 0.25) * re, T: st.T + i, gr: 6}); chro(ctx, xa, ya + yb, D.lerp(LP, Ro * 1.34, ml), D.lerp(wz * 1.2, wz * 0.92, mo), d.m[i], 1, X, 0, re); });
      [0, 1].forEach(function(j){ var x0 = pp[0] + (j ? 1 : -1) * D.lerp(wz * 1.1, Rp * 0.42, a1), xa = D.lerp(x0, CX[j], mo), ya = D.lerp(pp[1], sy, mo), n1 = 1.5 * Math.sin(st.T * 1.8 + j * 2) * mo; var re = reste(function(o){ return o.j === j; }); if (re <= 0.02) return; tete(ctx, xa, ya + n1, mo, j, re); chro(ctx, xa, ya + n1, D.lerp(LP, Lp, ml), D.lerp(wz * 1.2, wz * 0.92, mo), d.p[j], 0, X, mo * Math.PI / 2, re); });
      function tete(ctx, x, y, e, j, re){ if (e <= 0) return; G.spz(ctx, x, y, (e - 1) * Math.PI / 2, 1.5, {T: st.T, ph: j * 2, hd: (mob ? 8.2 : 9.2) * D.lerp(LP / Lp, 1, ml), q: D.u(e, 0.4, 1) * 0.36, al: D.u(e, 0, 0.3) * re, clair: 1, amp: 0.8}); }
      if (mo > 0.9){ ctx.save(); ctx.globalAlpha *= D.u(mo, 0.9, 1); D.T(ctx, "père →", X0 + 12, sy, {s: mob ? 14 : 15, w: 800, a: "left", c: D.BLUE, halo: ha}); D.T(ctx, "mère ↓", X0 + 12, gy + 6, {s: mob ? 14 : 15, w: 800, a: "left", c: D.OTX, halo: ha}); ctx.restore(); }
      /* ---- fécondations : une copie de chaque gamète va vers la case ---- */
      var re = st.re >= 0 && st.rt < 1 ? st.re : -1, voi = re < 0 ? 1 : 1 - 0.8 * Math.min(D.u(st.rt, 0, 0.1), 1 - D.u(st.rt, 0.88, 1)); [3, 2, 1, 0].filter(function(n){ return n !== re; }).concat(re < 0 ? [] : [re]).forEach(function(n){ var o = L[n], u = vol(n); if (u <= 0) return; var e = D.ease(D.u(u, 0, 0.75)), fz = D.e(u, 0.7, 1), x = CX[o.j], y = CY[o.i], zx = x, zy = y - ch / 2 + Rz + 6, gr = (st.grise && o.aff ? 1 - 0.8 * st.grise : 1) * (n === re ? 1 : voi); ctx.save(); ctx.globalAlpha *= gr; var ox = D.lerp(xo, zx, e), Rr = D.lerp(Ro, Rz, D.ease(D.u(u, 0.2, 0.85))), sx = x, sy1 = D.lerp(sy, zy - Rr - 6, D.ease(D.u(u, 0, 0.72)));
        G.cell(ctx, "ovo", [ox, D.lerp(CY[o.i], zy, e), Rr], null, 0, {T: st.T + n, gr: 10}); if (fz < 1) G.spz(ctx, sx, sy1, Math.PI / 2, 1.5, {T: st.T, hd: 8.2, q: 0.3, al: 1 - D.u(fz, 0.4, 1), clair: 1, amp: 0.6}); var gap = wz * 1.35, ec = D.e(u, 0.35, 0.65); chro(ctx, D.lerp(ox - gap * ec, zx - gap, fz), D.lerp(D.lerp(CY[o.i], zy, e), zy, fz), D.lerp(Ro * 1.34, LZ, D.ease(D.u(u, 0.2, 1))), wz, o.m, 1, X, 0); var yq = D.lerp(sy1, zy, fz); chro(ctx, D.lerp(sx + gap * ec * 0.6, zx + gap, fz), yq, D.lerp(42, LZ, fz), wz, o.p, 0, X, 0);
        if (u >= 1){ var lab = o.nom, l2 = etatC(o, o.sexe === "F"); if (o.sexe) symb(ctx, x - cw / 2 + 15, y - ch / 2 + 15, 7.5, o.sexe, o.aff, o.car); var yy = y + ch / 2 - 13, c2 = o.aff ? D.RED : o.car ? D.OTX : D.GREEN, tt = (o.sexe ? (o.sexe === "G" ? "garçon " : "fille ") : lab + " : ") + l2; D.fit(ctx, [tt, l2], x, yy, cw - 10, {s: mob ? 13.2 : 15.5, w: 800, c: c2, halo: ha}); } ctx.restore(); });
      ctx.restore();
      /* ---- famille : arbre et comptage ---- */
      GE.fam = [X0, Y2, X0 + w, Y2 + H2]; famille(ctx, W, mob, X0, w, Y2, H2, d, X, R, ha, dk, pret, X ? L.map(function(o, n){ return q >= tz(n) + 0.9 ? D.u(q, tz(n) + 0.9, tz(n) + 1.2) : 0; }) : null, L); V.end(); lire(R, pret); }
    function pc(x){ var z = x * 100; return D.tr(z, z < 1 ? 3 : 2) + " %"; }
    function geno(d, i){ var g = i ? d.p : d.m; return d.t === "X" ? (i ? "X^{" + g[0] + "}Y" : "X^{" + g[0] + "}X^{" + g[1] + "}") : g.join(""); }
    function statut(d, i){ var g = i ? d.p : d.m; if (d.t === "X") return i ? (g[0] === "a" ? "atteint" : "non atteint") : g[1] === "a" ? "porteuse" : "non porteuse"; if (d.t === "D") return g[0] === "D" ? (i ? "atteint" : "atteinte") : (i ? "non atteint" : "non atteinte"); return g[0] === "a" ? (i ? "atteint" : "atteinte") : g[1] === "a" ? (i ? "porteur" : "porteuse") : i ? "non porteur" : "non porteuse"; }
    function famille(ctx, W, mob, X0, w, Y, H, d, X, R, ha, dk, pret, FI, L4){ var s0 = mob ? 14 : 15, x = X0 + 14, r = 11, yp = Y + 44, yk = Y + 92, n = st.fam.length, xm = X0 + w * 0.5; ctx.save(); ctx.globalAlpha *= demo.on ? st.al : 1; var nn = D.fx(st.nb, 0) + " naissance" + (st.nb > 1 ? "s" : ""); if (st.nb > n) nn = D.pick(ctx, [nn + " : voici les 10 dernières", nn + " : les 10 dernières", nn + " (10 dernières)"], s0, 800, w - 40 - D.tw(ctx, "vrai hasard", 13, 700)); D.T(ctx, st.nb ? nn : X && FI.some(Boolean) ? "enfants possibles" : "la famille", x, Y + 18, {s: s0, w: 800, a: "left"}); if (demo.on && st.nb) D.T(ctx, "tirage choisi", W - 24, Y + 18, {s: 13, w: 700, a: "right", c: D.MUT}); else if (!st.nb && pret && !demo.on) D.T(ctx, mob && X ? "clique : une naissance" : "clique ici : un enfant naît", W - 24, Y + 18, {s: 13, w: 700, a: "right", c: D.MUT}); else if (st.nb) D.T(ctx, "vrai hasard", W - 24, Y + 18, {s: 13, w: 700, a: "right", c: D.MUT});
      var af = {m: d.t === "D" ? d.m[0] === "D" : d.m[0] === "a", p: d.t === "D" ? d.p[0] === "D" : d.t === "X" ? d.p[0] === "a" : d.p[0] === "a"}, cr = {m: d.t !== "D" && d.m[0] === "A" && d.m[1] === "a", p: d.t === "A" && d.p[0] === "A" && d.p[1] === "a"}; D.line(ctx, [[xm - 34 + r, yp], [xm + 34 - r, yp]], D.INK, 1.8); symb(ctx, xm - 34, yp, r, "G", af.p, cr.p); symb(ctx, xm + 34, yp, r, "F", af.m, cr.m); D.T(ctx, "père", xm - 34 - r - 8, yp, {s: 13.5, w: 700, a: "right", c: D.MUT}); D.T(ctx, "mère", xm + 34 + r + 8, yp, {s: 13.5, w: 700, a: "left", c: D.MUT});
      if (n){ var sp = Math.min(44, (w - 50) / 9.4), x0 = xm - (n - 1) / 2 * sp; D.line(ctx, [[xm, yp], [xm, yk - 24]], D.INK, 1.8); if (n > 1) D.line(ctx, [[x0, yk - 24], [x0 + (n - 1) * sp, yk - 24]], D.INK, 1.8); st.fam.forEach(function(e, i){ var u = D.ease(D.u(e.t, 0, 0.35)), xx = x0 + i * sp; D.line(ctx, [[xx, yk - 24], [xx, yk - r]], D.INK, 1.8); symb(ctx, xx, yk, r * (1 + 0.35 * Math.sin(Math.PI * D.u(e.t, 0.1, 0.6))), e.sexe, e.aff, e.car, u); }); }
      /* gène sur l'X : les quatre enfants possibles, un par case remplie */
      if (!n && X && FI.some(Boolean)){ var yk2 = Y + 84, s4 = mob ? 58 : 74, x4 = xm - 1.5 * s4, on4 = [0, 1, 2, 3].filter(function(i){ return FI[i]; }), xa4 = Math.min(xm, x4 + on4[0] * s4), xb4 = Math.max(xm, x4 + on4[on4.length - 1] * s4); D.line(ctx, [[xm, yp], [xm, yk2 - 20]], D.INK, 1.8); D.line(ctx, [[xa4, yk2 - 20], [xb4, yk2 - 20]], D.INK, 1.8); on4.forEach(function(i){ var xx = x4 + i * s4; ctx.save(); ctx.globalAlpha *= FI[i]; D.line(ctx, [[xx, yk2 - 20], [xx, yk2 - r]], D.INK, 1.8); ctx.restore(); symb(ctx, xx, yk2, r, L4[i].sexe, L4[i].aff, L4[i].car, FI[i]); }); }
      /* fréquence observée contre probabilité */
      var yb = Y + 133, xb = x, bw = w - 28; if (st.nb){ var fq = st.na / st.nb; D.raw(ctx, function(){ D.rr(ctx, xb, yb - 6, bw, 12, 6); ctx.fillStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)"; ctx.fill(); if (fq > 0){ D.rr(ctx, xb, yb - 6, Math.max(12, bw * fq), 12, 6); ctx.fillStyle = dk ? "#ff7a7a" : RO; ctx.fill(); } }); if (R.all > 0){ var xp = xb + bw * R.all; D.line(ctx, [[xp, yb - 11], [xp, yb + 11]], D.INK, 2.6); } D.T(ctx, "atteints : " + D.fx(fq * 100, fq * 100 % 1 ? 1 : 0) + " %", xb, yb + 21, {s: 13.5, w: 800, a: "left", c: D.RED}); D.T(ctx, "probabilité : " + D.fx(R.all * 100, 0) + " %", W - 24, yb + 21, {s: 13.5, w: 800, a: "right"}); }
      else { var LG = d.t === "D" ? [["atteint", 1, 0], ["non atteint", 0, 0]] : [["atteint", 1, 0], ["porteur", 0, 1], ["non porteur", 0, 0]], tw = 0; LG.forEach(function(z){ tw += D.tw(ctx, z[0], 13.5, 700) + 38; }); var xl = xm - (tw - 16) / 2, yl = Y + (X ? 120 : 98), yg = Y + (X ? 146 : 132); LG.forEach(function(z){ symb(ctx, xl + 7, yl, 7, "F", z[1], z[2]); D.T(ctx, z[0], xl + 20, yl, {s: 13.5, w: 700, a: "left"}); xl += D.tw(ctx, z[0], 13.5, 700) + 38; }); symb(ctx, xm - 72, yg, 7, "G", 0, 0); D.T(ctx, "garçon", xm - 59, yg, {s: 13.5, w: 700, a: "left"}); symb(ctx, xm + 18, yg, 7, "F", 0, 0); D.T(ctx, "fille", xm + 31, yg, {s: 13.5, w: 700, a: "left"}); }
      ctx.restore(); }
    /* ---- frère atteint : autant de couples que le dénominateur du risque ---- */
    function couples(ctx, W, mob, X0, w, Y1, ha, dk, R){ var F = f.value, n = 6 * F, H1 = 330, Y2 = 428, H2 = 182, g = st.g, bw = w - 28, bh = H1 - 74, s = Math.sqrt(bw * bh / n), nc, i, k1 = D.e(g, 0.8, 1.6), k2 = D.e(g, 2.1, 2.9), k3 = D.e(g, 3.4, 4.1); nc = Math.ceil(bw / s); while (Math.ceil(n / nc) * (bw / nc) > bh) nc++; s = bw / nc; var r = Math.min(9, s * 0.36), x0 = X0 + 14, nl = Math.ceil(n / nc), y0 = Y1 + 34 + (bh - nl * s) / 2; D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2);
      D.T(ctx, D.fx(n, 0) + " couples comme celui-ci", X0 + 14, Y1 + 19, {s: mob ? 14 : 15, w: 800, a: "left"}); var B = {}, m = 4 * F, pas = Math.floor(m / 4), q; for (q = 0; q < 4; q++) B[q * pas + Math.floor(pas / 2)] = q;
      /* ordre mélangé, toujours le même : 2 couples sur 3 ont une personne porteuse */
      if (GE.on !== n){ GE.on = n; var z = D.rng(17), O = []; for (i = 0; i < n; i++) O.push(i); for (i = n - 1; i > 0; i--){ var j = Math.floor(z() * (i + 1)), h = O[i]; O[i] = O[j]; O[j] = h; } GE.or = O; }
      D.raw(ctx, function(){ var gris = dk ? "#4a5b76" : "#c3ccd8", am = dk ? "#d9a63c" : "#eebf6a"; for (i = 0; i < n; i++){ var p = GE.or[i], x = x0 + (p % nc + 0.5) * s, y = y0 + (Math.floor(p / nc) + 0.5) * s, por = i < m, pq = por ? B[i] : null; if (por && k1 > 0){ ctx.globalAlpha = 1; D.disc(ctx, x, y, r, k1 >= 1 ? am : gris); if (k1 < 1){ ctx.globalAlpha = k1; D.disc(ctx, x, y, r, am); ctx.globalAlpha = 1; } } else D.disc(ctx, x, y, r, gris); } for (i = 0; i < m; i++){ pq = B[i]; if (pq == null || k2 <= 0) continue; p = GE.or[i]; x = x0 + (p % nc + 0.5) * s; y = y0 + (Math.floor(p / nc) + 0.5) * s; var rg = Math.max(r + 2.5, 6.5) * (1 + 0.1 * Math.sin(st.T * 3)); ctx.globalAlpha = k2; D.disc(ctx, x, y, rg, pq === 0 && k3 > 0.5 ? (dk ? "#ff7a7a" : RO) : dk ? "#ffcf6b" : "#c06f10"); ctx.strokeStyle = dk ? "#ffffff" : "#13233a"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, rg, 0, 7); ctx.stroke(); if (pq === 0 && k3 > 0.5){ ctx.beginPath(); ctx.arc(x, y, rg + 5, 0, 7); ctx.strokeStyle = dk ? "#ff7a7a" : RO; ctx.lineWidth = 2.4; ctx.stroke(); } ctx.globalAlpha = 1; } });
      var et = [[k1, D.fx(4 * F, 0) + " où elle est porteuse", "2/3", D.OTX], [k2, "4 où le partenaire l'est aussi", "1/" + F, D.OTX], [k3, "1 enfant atteint", "1/4", D.RED]], cur = k3 > 0 ? 2 : k2 > 0 ? 1 : k1 > 0 ? 0 : -1; if (cur >= 0) D.T(ctx, et[cur][1], X0 + 14, Y1 + H1 - 19, {s: mob ? 14.5 : 16, w: 800, a: "left", c: et[cur][3]});
      /* arbre */
      var xa = X0 + w * (mob ? 0.27 : 0.29), y1 = Y2 + 40, y2 = Y2 + 100, y3 = Y2 + 156, rr = 12, sp = mob ? 38 : 48, xc = xa + sp, xp = xc + (mob ? 62 : 78); D.T(ctx, "l'arbre", X0 + 14, Y2 + 18, {s: mob ? 14 : 15, w: 800, a: "left"}); D.line(ctx, [[xa - 26, y1], [xa + 26, y1]], D.INK, 1.8); D.line(ctx, [[xa, y1], [xa, y1 + 30], [xa - sp, y1 + 30], [xa - sp, y2]], D.INK, 1.8); D.line(ctx, [[xa, y1 + 30], [xc, y1 + 30], [xc, y2]], D.INK, 1.8); D.line(ctx, [[xc, y2], [xp, y2]], D.INK, 1.8); D.line(ctx, [[(xc + xp) / 2, y2], [(xc + xp) / 2, y3]], D.INK, 1.8); symb(ctx, xa - 26, y1, rr, "G", 0, 1); symb(ctx, xa + 26, y1, rr, "F", 0, 1); symb(ctx, xa - sp, y2, rr, "G", 1, 0); symb(ctx, xc, y2, rr, "F", 0, 0); symb(ctx, xp, y2, rr, "G", 0, 0); D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo((xc + xp) / 2, y3 - 13); ctx.lineTo((xc + xp) / 2 + 13, y3); ctx.lineTo((xc + xp) / 2, y3 + 13); ctx.lineTo((xc + xp) / 2 - 13, y3); ctx.closePath(); ctx.fillStyle = dk ? "#1b2a42" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "#dfe7f4" : "#13233a"; ctx.lineWidth = 1.8; ctx.stroke(); }); D.T(ctx, "?", (xc + xp) / 2, y3 + 0.5, {s: 15, w: 800});
      D.T(ctx, "frère atteint", xa - sp, y2 + 26, {s: 13.5, w: 700, c: D.RED}); D.T(ctx, "elle", xc, y2 + 26, {s: 13.5, w: 700, c: D.MUT}); D.T(ctx, "partenaire", xp + rr + 7, y2 - 20, {s: 13.5, w: 700, c: D.MUT, a: "left"});
      var xr = W - 24, LL = [["elle est porteuse", "elle", "2/3", k1], ["il est porteur", "partenaire", "1/" + F, k2], ["enfant aa", "enfant", "1/4", k3]]; D.T(ctx, "2/3", xc + 4, y2 - rr - 11, {s: 14.5, w: 800, a: "left", c: k1 > 0.5 ? D.OTX : D.MUT}); D.T(ctx, "1/" + F, xp + rr + 7, y2, {s: 14.5, w: 800, a: "left", c: k2 > 0.5 ? D.OTX : D.MUT}); D.T(ctx, "1/4", (xc + xp) / 2 + 20, y3, {s: 14.5, w: 800, a: "left", c: k3 > 0.5 ? D.RED : D.MUT});
      if (k3 >= 1){ D.T(ctx, "2/3 × 1/" + F + " × 1/4", xr, y3 - 20, {s: mob ? 13.5 : 15, w: 700, a: "right"}); D.T(ctx, "= 1/" + D.fx(n, 0), xr, y3 + 2, {s: mob ? 16 : 19, w: 800, a: "right", c: D.BLUE}); } }
    function lire(R, pret){ var v = sit.value, X = v[0] === "x", D2 = v[0] === "d", F = function(x){ return !pret ? "…" : x === 0 ? "0" : x === 1 ? "tous" : v === "r4" ? "1/" + D.fx(1 / x, 0) : frp(x) + " = " + D.fx(x * 100, 0) + " %"; }; ro.set(0, F(R.all)); ro.set(1, F(R.g)); ro.set(2, R.f === 1 && pret ? "toutes" : F(R.f)); ro.set(3, !pret ? "…" : D2 || v === "r4" ? "—" : X ? (R.cf === 1 ? "toutes les filles" : R.cf === 0 ? "0" : "1/2 des filles") : F(R.car));
      var df = st.def >= 0 ? DF[st.def] : null, ok = df && df.ok(v); nt((df ? (ok ? "<b>Défi " + (st.def + 1) + " réussi</b> : " + df.s.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>") + ".<br>" : "<b>Défi " + (st.def + 1) + "</b> : trouve " + df.t.replace("frère atteint : règle", "le bon réglage. Frère atteint : règle") + ".<br>") : "") + (v === "r4" ? "Elle n'est pas atteinte : parmi AA, Aa et Aa, 2 cas sur 3 sont porteurs. Un couple par point ; 1 porteur sur 25 est l'ordre de grandeur pour la mucoviscidose en Europe. " : X ? "Le gène est sur l'X ; le Y du père ne le porte pas. Les risques sont donnés par sexe. " : D2 ? "On suppose que toute personne qui porte D est atteinte (pénétrance complète). " : "Garçons et filles ont le même risque : le gène n'est pas sur un chromosome sexuel. ") + "Rouge : chromosome venu de la mère ; bleu : venu du père. Cellules agrandies, une seule paire dessinée. Ce calcul est un exercice, pas un avis médical : pour une situation réelle, on consulte un service de génétique.", ok ? "ok" : ""); }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; st.fam.forEach(function(e){ e.t += dt; }); if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } else { st.q = Math.min(8, st.q + dt * 1.1); st.g = Math.min(6, st.g + dt * 1.05); if (st.re >= 0){ st.rt = Math.min(1, (st.rt || 0) + dt / 1.3); } } render(dt); }).play();
  }
});
})();
})();

/* 4. Groupes sanguins */
SFA.sim({
  id:"ub-c09-groupes-sanguins", ch:"c09", tag:"Codominance",
  titre:"Groupes ABO et Rhésus : hérédité, transfusion, incompatibilité fœto-maternelle",
  resume:"Probabilités des groupes de l'enfant ; compatibilité donneur/receveur ; risque Rh.",
  but:"Choisis les génotypes des parents pour obtenir les groupes possibles de l'enfant, puis teste une transfusion : si le receveur possède des anticorps contre les antigènes du donneur, les globules s'agglutinent.",
  aRetenir:"ABO : allèles A et B codominants, O récessif. Un parent AB × O ne donne jamais d'enfant AB ni O. Rhésus : D (Rh+) dominant sur d (Rh−). Transfusion : les globules du donneur ne doivent porter aucun antigène (A, B, D) absent chez le receveur. Mère Rh− (dd) et père D_ : enfant Rh+ possible ; la mère peut s'immuniser (anticorps anti-D) à l'accouchement et menacer une grossesse ultérieure d'un fœtus Rh+.",
  piege:"Le groupe O n'a ni A ni B sur les globules rouges : donneur O universel pour les globules, mais son plasma contient des anticorps anti-A et anti-B. Un receveur Rh− n'a des anticorps anti-D qu'après immunisation (pas naturels). Génotype A ≠ groupe A : AO et AA donnent tous deux le groupe A.",
  build:function(k,S){
    var c = k.canvas(430), pal = S.draw.palette, B = S.bio, tt = 0, rnd = Math.random;
    var G = [["AA","AA (groupe A)"],["AO","AO (groupe A)"],["BB","BB (groupe B)"],["BO","BO (groupe B)"],["AB","AB (groupe AB)"],["OO","OO (groupe O)"]];
    var m = k.select("Génotype ABO de la mère", G, "AO"), p = k.select("Génotype ABO du père", G, "BO");
    var rm = k.select("Rhésus de la mère", [["DD","DD (Rh+)"],["Dd","Dd (Rh+)"],["dd","dd (Rh−)"]], "dd");
    var rp = k.select("Rhésus du père", [["DD","DD (Rh+)"],["Dd","Dd (Rh+)"],["dd","dd (Rh−)"]], "Dd");
    var don = k.select("Donneur (globules)", ["O−","O+","A−","A+","B−","B+","AB−","AB+"], "O−");
    var rec = k.select("Receveur", ["O−","O+","A−","A+","B−","B+","AB−","AB+"], "A+");
    var ro = k.readouts(["Transfusion","Enfant Rh+ ", "Enfant Rh−"]);
    var note = k.note("", "ok");
    function ph(g){ var s = g.indexOf("A") >= 0 && g.indexOf("B") >= 0 ? "AB" : g.indexOf("A") >= 0 ? "A" : g.indexOf("B") >= 0 ? "B" : "O"; return s; }
    function ant(grp){ var g = grp.replace(/[+−]/g, ""), r = grp.indexOf("+") >= 0; return {A:g.indexOf("A") >= 0, B:g.indexOf("B") >= 0, D:r}; }
    function antigens(x, y, r, grp, alpha){ var a = ant(grp), ctx = c.ctx, list = [];
      if (a.A) list.push(pal.red); if (a.B) list.push(pal.acc); if (a.D) list.push(pal.green);
      var n = 9; for (var q = 0; q < n; q++){ var col = list[q % Math.max(1, list.length)]; if (!list.length) break; var an = q * 6.2832 / n + .3; var ax = x + (r + 3) * Math.cos(an), ay = y + (r + 3) * Math.sin(an);
        ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + r * Math.cos(an), y + r * Math.sin(an)); ctx.lineTo(ax, ay); ctx.stroke(); ctx.beginPath(); ctx.arc(ax + 2.4 * Math.cos(an), ay + 2.4 * Math.sin(an), 3, 0, 7); ctx.fill(); ctx.restore(); } }
    function yab(x, y, col, s){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y + 8 * s); ctx.lineTo(x, y); ctx.lineTo(x - 6 * s, y - 8 * s); ctx.moveTo(x, y); ctx.lineTo(x + 6 * s, y - 8 * s); ctx.stroke(); ctx.restore(); }
    function frame(dt){
      var ctx = c.ctx, W = c.W, H = c.H; c.clear(); B.bg(c, "#fbfdff", "#eef3f9"); tt += dt;
      var res = {A:0, B:0, AB:0, O:0}, i, j;
      for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) res[ph(m.value[i] + p.value[j])] += 0.25;
      var gm = rm.value === "DD" ? 0 : rm.value === "Dd" ? 0.5 : 1, gp = rp.value === "DD" ? 0 : rp.value === "Dd" ? 0.5 : 1, pneg = gm * gp;
      var names = ["A","B","AB","O"], cols = [pal.red, pal.acc, pal.violet, pal.green], bw = (W - 40) / 4;
      S.draw.text(c, "Groupes ABO possibles de l'enfant", 20, 18, {align:"left", size:12, color:pal.ink});
      names.forEach(function(nm, q){ var cx = 20 + bw * (q + .5), cy = 76, r = Math.min(24, bw * .26), pr = res[nm];
        ctx.save(); ctx.globalAlpha = pr > 0 ? 1 : .3; B.rbc(c, cx, cy, r, {mode:"disque"}); antigens(cx, cy, r, nm + "−"); ctx.restore();
        S.draw.text(c, nm, cx, cy + r + 18, {size:13, color:cols[q]});
        ctx.fillStyle = "#e3e7ed"; S.draw.rrect(c, cx - bw * .36, cy + r + 30, bw * .72, 10, 5); ctx.fill(); if (pr > 0){ ctx.fillStyle = cols[q]; S.draw.rrect(c, cx - bw * .36, cy + r + 30, Math.max(8, bw * .72 * pr), 10, 5); ctx.fill(); }
        S.draw.text(c, S.fmt(pr * 100, 0) + " %", cx, cy + r + 52, {size:12, color:pal.ink}); });
      /* transfusion */
      var ad = ant(don.value), ar = ant(rec.value), ok = (!ad.A || ar.A) && (!ad.B || ar.B) && (!ad.D || ar.D);
      var why = [];
      if (ad.A && !ar.A) why.push("antigène A du donneur reconnu par les anti-A du receveur");
      if (ad.B && !ar.B) why.push("antigène B du donneur reconnu par les anti-B du receveur");
      if (ad.D && !ar.D) why.push("antigène D (Rh+) : risque d'immunisation anti-D chez un receveur Rh−");
      var ty = 208, th = H - ty - 52;
      S.draw.panel(c, 10, ty, W - 20, th, {shadow:false});
      S.draw.text(c, "Transfusion de globules : " + don.value + " → " + rec.value, 22, ty + 16, {align:"left", size:12, color:pal.ink});
      var dx = W * .16, px0 = W * .38, px1 = W - 26, cy0 = ty + th * .6;
      B.rbc(c, dx, cy0, 22, {mode:"disque"}); antigens(dx, cy0, 22, don.value); S.draw.text(c, "donneur " + don.value, dx, cy0 + 40, {size:10.5, color:pal.grey});
      S.draw.arrow(c, dx + 40, cy0, px0 - 8, cy0, pal.grey, 2);
      ctx.fillStyle = "rgba(255,240,200,.55)"; S.draw.rrect(c, px0, ty + 28, px1 - px0, th - 38, 12); ctx.fill(); ctx.strokeStyle = "#e5cf93"; ctx.lineWidth = 1.5; ctx.stroke();
      S.draw.text(c, "plasma du receveur " + rec.value, (px0 + px1) / 2, ty + 42, {size:10.5, color:"#8a6d1c"});
      /* anticorps du receveur */
      var abs = []; if (!ar.A) abs.push([pal.red, "anti-A"]); if (!ar.B) abs.push([pal.acc, "anti-B"]);
      for (var q = 0; q < 8; q++){ var ab = abs[q % Math.max(1, abs.length)]; if (!ab) break; yab(px0 + 22 + ((q * 53) % Math.max(60, px1 - px0 - 50)), ty + 62 + (q % 3) * 12, ab[0], 1); }
      if (abs.length) S.draw.text(c, abs.map(function(a){ return a[1]; }).join(" + "), px0 + 8, ty + th - 22, {align:"left", size:10, color:pal.grey});
      /* globules donneurs dans le plasma */
      var n = 5, spread = ok ? 1 : .35;
      for (q = 0; q < n; q++){ var home = [px0 + 36 + q * ((px1 - px0 - 72) / (n - 1)), cy0 + 4 * Math.sin(tt * 1.5 + q)], clump = [(px0 + px1) / 2 + (q % 3 - 1) * 22 + (q > 2 ? 11 : 0), cy0 + (q > 2 ? 22 : -4)];
        var u = ok ? 0 : Math.min(1, tt * .5 % 3), x = home[0] + (clump[0] - home[0]) * (ok ? 0 : Math.min(1, (tt % 4) / 1.5)), y = home[1] + (clump[1] - home[1]) * (ok ? 0 : Math.min(1, (tt % 4) / 1.5));
        B.rbc(c, x, y, 13, {mode:"disque"}); antigens(x, y, 13, don.value); }
      if (!ok){ S.draw.label(c, "agglutination !", px1 - 70, ty + th - 22, {color:pal.red, size:12}); } else S.draw.label(c, "pas d'agglutination", px1 - 78, ty + th - 22, {color:pal.green, size:11.5});
      S.draw.text(c, ok ? "Compatible : aucun antigène étranger pour le receveur" : "Incompatible : " + why[0], 20, H - 22, {align:"left", size:11.5, weight:700, color:ok ? pal.green : pal.red});
      ro.set(0, ok ? "compatible" : "incompatible"); ro.set(1, S.fmt((1 - pneg) * 100, 0) + " %"); ro.set(2, S.fmt(pneg * 100, 0) + " %");
      note.set(rm.value === "dd" && pneg < 1 ? "Mère Rh− : un enfant Rh+ (probabilité " + S.fmt((1 - pneg) * 100, 0) + " %) peut immuniser la mère ; prévention par immunoglobulines anti-D." : "Pas d'incompatibilité Rh fœto-maternelle dans ce couple (mère Rh+ ou enfant forcément Rh−).", rm.value === "dd" && pneg < 1 ? "warn" : "ok");
    }
    k.draw(function(){ frame(0); });
    var lp = k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* 5. Caractère polygénique */
SFA.sim({
  id:"ub-c09-polygenique", ch:"c09", tag:"Hérédité complexe",
  titre:"Caractères polygéniques : gènes, milieu et pénétrance",
  resume:"Une planche de Galton génétique : chaque allèle « + » dévie la bille, le milieu la disperse, la courbe en cloche se construit ; seuil de maladie et pénétrance.",
  but:"Fais naître des individus : à chaque rangée de clous, la bille reçoit un allèle « + » (à droite) ou « − » (à gauche), puis le milieu la décale au hasard. Glisse le seuil de maladie et le score g d'un individu sur le graphique. Défi : avec 10 locus, règle le milieu pour que l'héritabilité vaille h² = 0,80.",
  aRetenir:"Modèle additif : n locus à 2 allèles de fréquence 1/2, score génétique G = nombre d'allèles « + » parmi 2n (moyenne n, variance V<sub>G</sub> = n/2). Phénotype P = G + E (milieu E d'écart-type σ). Héritabilité au sens large h² = V<sub>G</sub> / V<sub>P</sub> = V<sub>G</sub> / (V<sub>G</sub> + σ²). Plus n est grand, plus la distribution ressemble à une loi normale. Pénétrance = proportion de personnes d'un génotype donné qui expriment la maladie : elle est &lt; 100 % dès que le milieu compte.",
  piege:"L'héritabilité décrit une population, pas un individu : « h² = 0,6 » ne veut pas dire que 60 % de ta taille vient de tes gènes. Un h² élevé n'exclut pas l'effet du milieu (nutrition et taille). Les locus sont supposés indépendants, additifs, sans interaction : modèle d'école. Au-delà de 16 rangées, la planche dessinée est simplifiée (le score, lui, est tiré sur les 2n allèles).",
  build:function(k,S){
    var pal = S.draw.palette, c = k.canvas(580), balls = [], bins = {}, total = 0, aff = 0, acc = 0, rs = rng(21), playing = true, key = "", geo = null, drag = null, bPlay;
    c.cv.style.touchAction = "none";
    var n = k.slider("Nombre de locus n", 1, 20, 1, 6, "");
    var sg = k.slider("Écart-type du milieu σ", 0, 6, 0.1, 2, "");
    var th = k.slider("Seuil de maladie", 0, 40, 0.5, 11, "");
    var gs = k.slider("Score génétique d'un individu g", 0, 40, 1, 8, "");
    bPlay = k.button("⏸ Pause", function(){ playing = !playing; }, true);
    k.button("Vider", function(){ bins = {}; total = 0; aff = 0; balls = []; });
    var ro = k.readouts(["V<sub>G</sub> = n/2", "V<sub>P</sub> = V<sub>G</sub> + σ²", "h²", "Atteints : théorie · observés", "Pénétrance pour g"]);
    var note = k.note("", "");
    function gauss(){ var u = 1 - rs(), v = rs(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); }
    function prefill(M, s){ for (var q = 0; q < 250; q++){ var g = 0; for (var i = 0; i < M; i++) if (rs() < 0.5) g++; var v = g + (s > 0 ? gauss() * s : 0), bi = Math.round(v); bins[bi] = (bins[bi] || 0) + 1; total++; if (v > th.value) aff++; } }
    function binom(M){ var b = [], bc = 1, tot = Math.pow(2, M); for (var g = 0; g <= M; g++){ b.push(bc / tot); bc = bc * (M - g) / (g + 1); } return b; }
    c.pointer(function(t, p){
      if (!geo) return; var ax = geo.ax;
      if (t === "down"){ drag = null; if (p.y > ax.T - 10 && p.y < ax.B + 26){ drag = Math.abs(p.x - ax.X(th.value)) < 14 && p.y < ax.B ? "th" : p.y > ax.B - 6 ? "g" : Math.abs(p.x - ax.X(th.value)) < 30 ? "th" : null; } else if (p.y < geo.boardB){ playing = !playing; } }
      if ((t === "down" || t === "drag") && drag){
        var v = ax.ix(p.x);
        if (drag === "th") th.set(Math.max(0, Math.min(40, Math.round(v * 2) / 2))); else gs.set(Math.max(0, Math.min(40, Math.round(v))));
        k.redraw();
      }
      if (t === "up") drag = null;
    });
    function render(dt){
      var ctx = c.ctx, W = c.W, H = c.H, M = 2 * n.value, s = sg.value, i, g;
      var kk = [n.value, s, th.value].join("|"); if (kk !== key){ var nk = [n.value, s].join("|") !== key.split("|").slice(0, 2).join("|"); key = kk; if (nk){ bins = {}; total = 0; aff = 0; balls = []; prefill(M, s); } else { aff = 0; for (var kb0 in bins) if (+kb0 > th.value) aff += bins[kb0]; } }
      c.clear();
      var bin = binom(M), VG = n.value / 2, VP = VG + s * s;
      function pdf(x){ var t = 0; for (var q = 0; q <= M; q++){ if (bin[q] < 1e-9) continue; t += bin[q] * Math.exp(-0.5 * Math.pow((x - q) / Math.max(s, 0.35), 2)) / (Math.max(s, 0.35) * 2.5066); } return t; }
      var xmin = -4, xmax = Math.max(M + 5, 12), top = 250;
      var ax = axIn(S, c, {x:0, y:top, w:W, h:H - top}, {x0:xmin, x1:xmax, y0:0, y1:1, xl:"score phénotypique", stepX:xmax > 26 ? 10 : 5, stepY:2, grid:false, pl:16, pb:40});
      geo = {ax:ax, boardB:top};
      /* ---- planche de Galton ---- */
      var rows = Math.min(M, 16), y0 = 26, rowH = Math.min(11, 150 / rows), apex = ax.X(M / 2), stepX = (ax.X(M) - ax.X(0)) / (2 * rows), yb = y0 + rows * rowH;
      S.draw.text(c, "1 rangée de clous = 1 allèle : « + » → droite, « − » → gauche" + (rows < M ? " (" + rows + " rangées dessinées sur " + M + ")" : " (2n = " + M + ")"), W / 2, 10, {size:W < 420 ? 9.5 : 10.5, color:pal.ink});
      for (i = 0; i < rows; i++) for (var j = 0; j <= i; j++){ var px = apex + (j - i / 2) * 2 * stepX, py = y0 + i * rowH + rowH / 2; ctx.fillStyle = "#8a95a3"; ctx.beginPath(); ctx.arc(px, py, 1.8, 0, 6.2832); ctx.fill(); }
      /* bande du milieu */
      var ym0 = yb + 8, ym1 = top - 18, gr = ctx.createLinearGradient(0, ym0, 0, ym1); gr.addColorStop(0, "rgba(14,127,150,.06)"); gr.addColorStop(1, "rgba(14,127,150,.16)");
      ctx.fillStyle = gr; ctx.fillRect(ax.L, ym0, ax.R - ax.L, ym1 - ym0);
      S.draw.text(c, s > 0 ? "milieu : décalage aléatoire (σ = " + S.fmt(s, 1) + ")" : "milieu sans effet (σ = 0)", ax.L + 4, ym0 + 9, {size:10, align:"left", color:pal.teal});
      if (s > 0) for (i = 0; i < 4; i++){ var wy = ym0 + 20 + i * (ym1 - ym0 - 24) / 4, wx = ax.L + 30 + ((i * 97 + (total * 3)) % Math.max(40, ax.R - ax.L - 80)); S.draw.arrow(c, wx, wy, wx + (i % 2 ? -1 : 1) * Math.min(30, 6 + s * 6), wy, "rgba(14,127,150,.45)", 1.5); }
      /* billes en vol */
      balls.forEach(function(b){
        b.t += (dt || 0) * 1.6; var t = b.t, x, y;
        if (t < 1){ var f = t * rows, ri = Math.min(rows - 1, Math.floor(f)), fr = f - ri; var xs = b.path[ri], xe = b.path[ri + 1]; x = apex + (xs + (xe - xs) * fr) * stepX; y = y0 + f * rowH; }
        else if (t < 1.6){ var u = (t - 1) / 0.6; x = ax.X(b.g + b.e * u); y = yb + (ym1 - yb) * u; }
        else { var u2 = Math.min(1, (t - 1.6) / 0.3); x = ax.X(b.g + b.e); y = ym1 + (ax.B - ym1) * u2; }
        b.x = x; b.y = y;
        ctx.fillStyle = b.g + b.e > th.value ? pal.red : pal.acc; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 6.2832); ctx.fill();
      });
      balls = balls.filter(function(b){ if (b.t >= 1.9){ var bi = Math.round(b.g + b.e); bins[bi] = (bins[bi] || 0) + 1; total++; if (b.g + b.e > th.value) aff++; return false; } return true; });
      /* ---- histogramme ---- */
      var bmax = 0; for (var kb in bins) bmax = Math.max(bmax, bins[kb]);
      var pmax = 0; for (g = 0; g <= M; g++) pmax = Math.max(pmax, bin[g]); for (var xx = xmin; xx <= xmax; xx += 0.25) pmax = Math.max(pmax, pdf(xx));
      var sc = Math.max(total >= 40 ? bmax / total : 0, pmax) * 1.12, hp = ax.B - ax.T, w1 = Math.max(2, ax.X(1) - ax.X(0) - 1);
      for (g = 0; g <= M; g++){ var hb = bin[g] / sc * hp; ctx.fillStyle = "rgba(142,153,168,.28)"; ctx.fillRect(ax.X(g) - w1 / 2, ax.B - hb, w1, hb); }
      for (kb in bins){ var bv = +kb, h = Math.min(hp, bins[kb] / Math.max(total, 40) / sc * hp); ctx.fillStyle = bv > th.value ? "rgba(192,50,29,.75)" : "rgba(31,75,158,.72)"; ctx.fillRect(ax.X(bv) - w1 * 0.36, ax.B - h, w1 * 0.72, h); }
      if (s > 0.01){ ctx.save(); ctx.beginPath(); for (xx = xmin; xx <= xmax; xx += 0.2){ var yy = ax.B - pdf(xx) / sc * hp; if (xx === xmin) ctx.moveTo(ax.X(xx), yy); else ctx.lineTo(ax.X(xx), yy); } ctx.strokeStyle = pal.ink; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
      var thx = ax.X(Math.min(th.value, xmax));
      S.draw.line(c, thx, ax.T, thx, ax.B, pal.red, 2, [5, 4]); S.draw.label(c, (th.value > xmax ? "seuil → " : "seuil ↔ ") + S.fmt(th.value, 1), Math.min(ax.R - 30, thx), ax.T + 8, {size:10, color:pal.red});
      var gx = ax.X(Math.min(gs.value, xmax)); ctx.fillStyle = pal.violet; ctx.beginPath(); ctx.moveTo(gx, ax.B + 2); ctx.lineTo(gx - 7, ax.B + 14); ctx.lineTo(gx + 7, ax.B + 14); ctx.closePath(); ctx.fill();
      S.draw.text(c, "g", gx + 10, ax.B + 10, {size:10.5, color:pal.violet, align:"left"});
      S.draw.text(c, "gris : génotypes · bleu : phénotypes · rouge : atteints · courbe : théorie", 6, H - 8, {size:9.5, align:"left", color:pal.grey});
      /* ---- lectures ---- */
      var affT = 0; for (g = 0; g <= M; g++) affT += bin[g] * (s < 0.01 ? (g > th.value ? 1 : 0) : 1 - phi((th.value - g) / s));
      var gg = Math.min(gs.value, M), pen = s < 0.01 ? (gg > th.value ? 1 : 0) : 1 - phi((th.value - gg) / s), h2 = VG / VP;
      ro.set(0, S.fmt(VG, 2)); ro.set(1, S.fmt(VP, 2)); ro.set(2, S.fmt(h2, 2)); aff = 0; for (kb in bins) if (+kb > th.value) aff += bins[kb];
      ro.set(3, S.fmt(affT * 100, 1) + " % · " + (total ? S.fmt(aff / total * 100, 1) + " %" : "—")); ro.set(4, S.fmt(pen * 100, 1) + " %" + (gs.value > M ? " (g ramené à 2n = " + M + ")" : ""));
      bPlay.textContent = playing ? "⏸ Pause" : "▶ Faire naître";
      var ok = n.value === 10 && Math.abs(h2 - 0.8) <= 0.02;
      note.set(ok ? "✓ <b>Défi réussi</b> : V<sub>G</sub> = 5, σ² = " + S.fmt(s * s, 2) + ", h² = " + S.fmt(h2, 3) + ". 20 % de la variance des phénotypes vient du milieu ; un individu de score g = " + gg + " est atteint dans " + S.fmt(pen * 100, 0) + " % des cas (pénétrance)."
        : "◎ <b>Défi</b> : avec n = 10 locus, règle l'écart-type du milieu σ pour que h² = 0,80 (± 0,02). Indice : h² = V<sub>G</sub>/(V<sub>G</sub> + σ²). Actuellement h² = " + S.fmt(h2, 3) + (n.value !== 10 ? " avec n = " + n.value : "") + ".", ok ? "ok" : "");
      return {M:M, rows:rows, s:s};
    }
    function spawn(info){
      var M = info.M, g = 0, path = [0], pos = 0, i, al = [];
      for (i = 0; i < M; i++) al.push(rs() < 0.5 ? 1 : 0);
      for (i = 0; i < M; i++) g += al[i];
      /* trajectoire dessinée : rows pas, dont round(g·rows/M) vers la droite (ordre aléatoire) */
      var right = Math.round(g * info.rows / M), steps = [];
      for (i = 0; i < info.rows; i++) steps.push(i < right ? 1 : -1);
      for (i = steps.length - 1; i > 0; i--){ var j = Math.floor(rs() * (i + 1)), t = steps[i]; steps[i] = steps[j]; steps[j] = t; }
      steps.forEach(function(st){ pos += st; path.push(pos); });
      var last = path[path.length - 1], target = (g - M / 2) * 2 * info.rows / M; for (i = 1; i < path.length; i++) path[i] += (target - last) * i / info.rows;
      balls.push({g:g, e:info.s > 0 ? gauss() * info.s : 0, path:path, t:0});
    }
    var info = null;
    k.draw(function(){ info = render(0); });
    var lp = k.loop(function(dt){ if (playing && balls.length < 70){ acc += dt * 14; while (acc > 1){ acc--; spawn(info); } } info = render(dt); }); lp.play();
  }
});
})();
