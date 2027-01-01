/* <v8 aides> */
/* aides de dessin des simulations refaites en vague 8 (31/12/2026) : style « schéma 2D » et « labo épuré », nuit comprise (mode cinéma) ; servies par SFA.LX8, une seule fois par page */
(function(){
if (SFA.LX8) return;
var LX = (function(){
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
  var KS = [1, 0.72, 0.74, 1], KY = [0, 0.27, -0.36, 0], RW = 0.62, PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|√\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 2] : [m[3], 3]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width + (p[1] === 3 ? s * (RW + 0.12) : 0); }); ctx.font = f0; return v; };
  /* racine « √{25} » : signe et barre dessinés */
  function radical(ctx, x, y, s, w){ ctx.beginPath(); ctx.moveTo(x + s * 0.06, y + s * 0.06); ctx.lineTo(x + s * 0.17, y - s * 0.02); ctx.lineTo(x + s * 0.32, y + s * 0.4); ctx.lineTo(x + s * 0.5, y - s * 0.52); ctx.lineTo(x + s * (RW + 0.06) + w, y - s * 0.52); ctx.stroke(); }
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (p[1] === 3){ var wr = ctx.measureText(p[0]).width; ctx.save(); if (!st) ctx.strokeStyle = o.c || X.INK; ctx.lineWidth = Math.max(1.3, s * 0.1) + (st ? (o.hw || 4) : 0); radical(ctx, xx, yy, s, wr); ctx.restore(); xx += s * RW; } if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width + (p[1] === 3 ? s * 0.12 : 0); }); }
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
  X.head = function(ctx, W, big, small, chip, al, sc){ var mob = W < 420, s = mob ? 23 : 27, cs = mob ? 12.5 : 13.5, ct = chip ? [].concat(chip.t) : [], cw = 0, ss = mob ? 13.5 : 15; if (typeof big === "string") big = [[big]];
    X.card(ctx, 10, 10, W - 20, 72); var tb = X.segW(ctx, big, 19), t = ct.filter(function(z){ return tb + X.tagW(ctx, z, cs) + 10 <= W - 50; })[0]; if (chip && !t && al < 1){ t = ct[0]; big = []; } if (t) cw = X.tagW(ctx, t, cs) + 10;
    while (s > 15 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5; if (t) X.tag(ctx, t, W - 22, 37.5, {s:cs, a:"right", c:chip.c || X.MUT});
    ctx.save(); if (al != null) ctx.globalAlpha *= al; X.seg(ctx, big, 24, 37.5, s, "left"); X.fit(ctx, small, 24, 65, W - 46, {s:ss, w:700, a:"left", c:sc}); ctx.restore(); };
  /* formule en ligne. Morceaux : "texte" ou ["texte", couleur] ; {f:[haut, bas]} fraction avec barre ; {p:[morceaux], e:"12"} parenthèses et exposant ; {q:[morceaux]} racine carrée ; {l:"n → ∞"} limite. y = axe des barres de fraction */
  function eqGo(ctx, L, x, y, s, col, on){ var x0 = x; (Array.isArray(L) ? L : [L]).forEach(function(q){
      if (typeof q === "string" || Array.isArray(q)){ var t = typeof q === "string" ? q : q[0], c = typeof q === "string" ? col : q[1]; if (on) X.T(ctx, t, x, y, {s:s, w:800, c:c, a:"left"}); x += X.tw(ctx, t, s, 800); return; }
      var cc = q.c || col, w, a, b, g, i0;
      if (q.f){ a = eqGo(ctx, q.f[0], 0, 0, s, cc, 0); b = eqGo(ctx, q.f[1], 0, 0, s, cc, 0); w = Math.max(a, b) + 5; g = s * 0.64;
        if (on){ eqGo(ctx, q.f[0], x + 1 + (w - a) / 2, y - g - 0.5, s, cc, 1); eqGo(ctx, q.f[1], x + 1 + (w - b) / 2, y + g + 1.5, s, cc, 1); X.line(ctx, [[x + 2, y], [x + w, y]], cc, Math.max(1.3, s * 0.1)); } x += w + 2; return; }
      if (q.l){ a = X.tw(ctx, "lim", s, 800); g = Math.max(12.2, s * 0.72); b = X.tw(ctx, q.l, g, 700); w = Math.max(a, b); if (on){ X.T(ctx, "lim", x + w / 2, y, {s:s, w:800, c:cc}); X.T(ctx, q.l, x + w / 2, y + s * 0.98, {s:g, w:700, c:cc}); } x += w + 5; return; }   /* limite : « lim », et dessous « n → ∞ » */
      var tall = q.tall || (q.p || q.q).some(function(z){ return z && z.f; }), h = s * (tall ? 1.28 : 0.66);
      if (q.p){ a = eqGo(ctx, q.p, 0, 0, s, cc, 0); i0 = s * 0.42;
        if (on){ ctx.save(); ctx.strokeStyle = cc; ctx.lineWidth = Math.max(1.4, s * 0.12); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + i0, y - h); ctx.quadraticCurveTo(x - i0 * 0.1, y, x + i0, y + h); ctx.moveTo(x + i0 + a + 3, y - h); ctx.quadraticCurveTo(x + i0 * 2.1 + a + 3, y, x + i0 + a + 3, y + h); ctx.stroke(); ctx.restore(); eqGo(ctx, q.p, x + i0 + 1.5, y, s, cc, 1); }
        x += a + i0 * 2 + 4; if (q.e){ if (on) X.T(ctx, q.e, x, y - h + s * 0.32, {s:s * 0.82, w:800, c:q.ec || cc, a:"left"}); x += X.tw(ctx, q.e, s * 0.82, 800) + 2; } return; }
      a = eqGo(ctx, q.q, 0, 0, s, cc, 0); i0 = s * 0.62; h *= 1.14; x += 2; if (on){ X.line(ctx, [[x + 1, y + h * 0.1], [x + i0 * 0.35, y], [x + i0 * 0.66, y + h * 0.92], [x + i0, y - h], [x + i0 + a + 3, y - h]], cc, Math.max(1.3, s * 0.1)); eqGo(ctx, q.q, x + i0 + 2, y, s, cc, 1); } x += i0 + a + 7; }); return x - x0; }
  X.eqW = function(ctx, L, s){ return eqGo(ctx, L, 0, 0, s, X.INK, 0); };
  /* o = {s, c, a, mx} : corps réduit pour tenir dans mx */
  X.eq = function(ctx, L, x, y, o){ var s = o.s; while (s > 12.2 && o.mx && X.eqW(ctx, L, s) > o.mx) s -= 0.2; var w = X.eqW(ctx, L, s); eqGo(ctx, L, o.a === "right" ? x - w : o.a === "center" ? x - w / 2 : x, y, s, o.c || X.INK, 1); return w; };
  /* graphe : quadrillage léger, axes, graduations [[valeur, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var L = o.L, R = o.R, T = o.T, B = o.B, dk = X.dk(ctx), a = {L:L, R:R, T:T, B:B}, g = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)";
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    X.raw(ctx, function(){ o.xt.forEach(function(t){ X.line(ctx, [[a.X(t[0]), T], [a.X(t[0]), B]], g, 1); }); o.yt.forEach(function(t){ X.line(ctx, [[L, a.Y(t[0])], [R, a.Y(t[0])]], g, 1); }); });
    o.xt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], a.X(t[0]), B + 11, {s:12.2, w:600, c:X.MUT}); }); o.yt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], L - 9, a.Y(t[0]), {s:12.2, w:600, c:X.MUT, a:"right"}); });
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
  return X;
})();
/* aides propres à la statistique : personnes, flèches, titres de démo, accolades, poignées */
(function(X){
  X.VI = "#6236c4";
  /* silhouette sobre : tête et épaules ; (x, y) = centre de la tête, r = rayon de la tête ; hauteur totale 3,5 r, largeur 3,5 r */
  X.perso = function(ctx, x, y, r, col, o){ o = o || {}; var cn = X.nt(ctx, col), cd = X.dk(ctx) ? X.N.card : "#ffffff"; X.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al;
      ctx.beginPath(); ctx.moveTo(x - r * 1.75, y + r * 2.5); ctx.bezierCurveTo(x - r * 1.75, y + r * 0.95, x - r * 0.9, y + r * 0.9, x, y + r * 0.9); ctx.bezierCurveTo(x + r * 0.9, y + r * 0.9, x + r * 1.75, y + r * 0.95, x + r * 1.75, y + r * 2.5); ctx.closePath();
      if (!o.nu){ ctx.lineJoin = "round"; ctx.strokeStyle = o.bord || cd; ctx.lineWidth = Math.min(2.4, r * 0.34); ctx.stroke(); } ctx.fillStyle = X.lin(ctx, 0, y + r * 0.9, 0, y + r * 2.5, [[0, X.shade(cn, 0.12)], [1, X.shade(cn, -0.14)]]); ctx.fill();
      if (!o.nu) X.disc(ctx, x, y, r + Math.min(1.2, r * 0.17), o.bord || cd); X.disc(ctx, x, y, r, X.shade(cn, 0.2)); if (r > 5) X.disc(ctx, x - r * 0.3, y - r * 0.32, r * 0.34, "rgba(255,255,255,.22)"); ctx.restore(); }); };
  X.TONS = ["#5b6f8c", "#7186a3", "#4c6180", "#8497b0"];
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, h){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); h = Math.min(h || 9, L); if (L < 0.5) return; X.line(ctx, [[x0, y0], [x1 - Math.cos(a) * h * 0.8, y1 - Math.sin(a) * h * 0.8]], col, w || 2.4); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  /* barre d'erreur horizontale, avec embouts ; hors du cadre [L ; R], une flèche remplace l'embout */
  X.barre = function(ctx, x0, x1, y, L, R, col, w, e){ var a = Math.max(L, x0), b = Math.min(R, x1); e = e || 7; X.line(ctx, [[a, y], [b, y]], col, w || 5); if (x0 >= L) X.line(ctx, [[a, y - e], [a, y + e]], col, 3); else X.arrow(ctx, a + 14, y, a - 6, y, col, w || 5, 13); if (x1 <= R) X.line(ctx, [[b, y - e], [b, y + e]], col, 3); else X.arrow(ctx, b - 14, y, b + 6, y, col, w || 5, 13); };
  /* accolade horizontale sous une pile : de x0 à x1, pointe vers le bas */
  X.accolade = function(ctx, x0, x1, y, h, col, w){ var m = (x0 + x1) / 2, r = Math.min(h / 2, (x1 - x0) / 4); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo(x0, y + h / 2, x0 + r, y + h / 2); ctx.lineTo(m - r, y + h / 2); ctx.quadraticCurveTo(m, y + h / 2, m, y + h); ctx.quadraticCurveTo(m, y + h / 2, m + r, y + h / 2); ctx.lineTo(x1 - r, y + h / 2); ctx.quadraticCurveTo(x1, y + h / 2, x1, y); ctx.stroke(); ctx.restore(); };
  /* titres d'une démo : [[début, grand, petit, options], …] ; le dernier commencé au temps t */
  X.titre = function(t, L){ var h = L[0]; L.forEach(function(z){ if (t >= z[0]) h = z; }); return h; };
  X.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ kd = kd || ""; if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  X.sg = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9 ? " = " : " ≈ "; };
  /* nombre sans zéro inutile */
  X.nz = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* anneau qui signale un objet à attraper */
  X.appel = function(ctx, x, y, r, col, T){ var u = (T * 0.8) % 1; ctx.save(); ctx.strokeStyle = X.rgba(col, 0.6 * (1 - u)); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r + 6 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); };
  X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); u = X.clamp(u, 0, 1); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
})(LX);
SFA.LX8 = LX;
})();
/* </v8 aides> */
(function(){
/* Outils statistiques locaux (aucune dépendance externe) */
var ST = (function(){
  var T = {};
  T.rng = function(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  T.randn = function(r){ var u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  T.erf = function(x){ var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; };
  T.lgam = function(x){ var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    var y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) s += c[j] / ++y; return -t + Math.log(2.5066282746310005 * s / x); };
  /* loi normale : cdf précise (fraction continue / série de Cody simplifiée via erfc de haute précision) */
  T.erfc = function(x){ var z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; };
  T.ncdf = function(x){ return 0.5 * T.erfc(-x / Math.SQRT2); };
  T.npdf = function(x){ return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); };
  T.nppf = function(p){ var lo = -10, hi = 10; for (var i = 0; i < 80; i++){ var m = (lo + hi) / 2; if (T.ncdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  function betacf(a, b, x){ var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; var h = d;
    for (var m = 1; m <= 300; m++){ var m2 = 2 * m, aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; var del = d * c; h *= del; if (Math.abs(del - 1) < 3e-14) break; } return h; }
  T.betai = function(a, b, x){ if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(T.lgam(a + b) - T.lgam(a) - T.lgam(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; };
  T.tcdf = function(t, df){ var x = df / (df + t * t), p = 0.5 * T.betai(df / 2, 0.5, x); return t > 0 ? 1 - p : p; };
  T.tpdf = function(t, df){ return Math.exp(T.lgam((df + 1) / 2) - T.lgam(df / 2)) / Math.sqrt(df * Math.PI) * Math.pow(1 + t * t / df, -(df + 1) / 2); };
  T.tppf = function(p, df){ var lo = -200, hi = 200; for (var i = 0; i < 100; i++){ var m = (lo + hi) / 2; if (T.tcdf(m, df) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  T.gammp = function(a, x){ if (x <= 0) return 0; if (x < a + 1){ var ap = a, sum = 1 / a, del = sum; for (var n = 0; n < 500; n++){ ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-15) break; } return sum * Math.exp(-x + a * Math.log(x) - T.lgam(a)); }
    var b = x + 1 - a, c = 1 / 1e-30, d = 1 / b, h = d; for (var i = 1; i < 500; i++){ var an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-30) d = 1e-30; c = b + an / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; var dl = d * c; h *= dl; if (Math.abs(dl - 1) < 1e-15) break; }
    return 1 - Math.exp(-x + a * Math.log(x) - T.lgam(a)) * h; };
  T.chi2cdf = function(x, k){ return T.gammp(k / 2, x / 2); };
  T.chi2pdf = function(x, k){ if (x <= 0) return 0; return Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - T.lgam(k / 2)); };
  T.chi2ppf = function(p, k){ var lo = 0, hi = 500; for (var i = 0; i < 100; i++){ var m = (lo + hi) / 2; if (T.chi2cdf(m, k) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  T.fcdf = function(f, d1, d2){ if (f <= 0) return 0; return T.betai(d1 / 2, d2 / 2, d1 * f / (d1 * f + d2)); };
  T.fpdf = function(f, d1, d2){ if (f <= 0) return 0; return Math.exp(T.lgam((d1 + d2) / 2) - T.lgam(d1 / 2) - T.lgam(d2 / 2) + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(f) - ((d1 + d2) / 2) * Math.log(1 + d1 * f / d2)); };
  T.mean = function(a){ var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s / a.length; };
  T.sd = function(a){ var m = T.mean(a), s = 0; for (var i = 0; i < a.length; i++) s += (a[i] - m) * (a[i] - m); return Math.sqrt(s / (a.length - 1)); };
  T.lfact = function(n){ return T.lgam(n + 1); };
  T.pval = function(p){ return p < 0.0001 ? "&lt; 0,0001" : S_fmt(p, 4); };
  function S_fmt(x, d){ return SFA.fmt(x, d); }
  /* remplissage sous une courbe entre xa et xb */
  T.fill = function(c, ax, f, xa, xb, color){ var ctx = c.ctx, n = 120; ctx.save(); ctx.beginPath(); ctx.moveTo(ax.X(xa), ax.Y(0));
    for (var i = 0; i <= n; i++){ var x = xa + (xb - xa) * i / n; ctx.lineTo(ax.X(x), ax.Y(f(x))); } ctx.lineTo(ax.X(xb), ax.Y(0)); ctx.closePath(); ctx.fillStyle = color; ctx.fill(); ctx.restore(); };
  return T;
})();


var UI = SFA.st;
var P = SFA.draw.palette;

/* <v8 us-c06-ic-100-echantillons> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : une étude en grand (ses patients tombent, son intervalle se forme), puis son intervalle rejoint les 100 autres, rangés en deux colonnes de 50 ; clic sur une ligne = on revoit l'étude ; 1 000 études de plus = fréquence cumulée */
var MU = 120, SIG = 15, NE = 100, f1 = function(v){ return D.fx(v, 1); };
SFA.sim({
  id: "us-c06-ic-100-echantillons", ch: "c06", tag: "Classique · P1",
  titre: "100 intervalles de confiance côte à côte",
  resume: "Cent études sur la même population : 94 intervalles contiennent la vraie moyenne, 6 la ratent. À la longue : 95 %.",
  but: "Population de pressions systoliques (μ = 120 mmHg, σ = 15 mmHg). Cent études se rangent une à une : compte celles qui ratent μ. Touche ou survole une ligne en glissant : tu revois ses patients et son intervalle. Puis ajoute 1 000 études, ou change le calcul.",
  aRetenir: "Le niveau de confiance est la proportion d'intervalles qui contiendraient μ si on répétait l'étude : environ 95 % pour un niveau de 95 %. Une fois calculé, un intervalle contient μ ou ne le contient pas.",
  piege: "Avec σ remplacé par s et la loi normale (z) au lieu de Student, les petits échantillons donnent moins de 95 % de réussite : l'intervalle est trop étroit.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 29;
    var n = k.slider("Taille n de chaque étude", 3, 100, 1, 10, "", function(){ stop(); st.sh = NE; cum = null; }), lev = k.seg("Niveau de confiance", [[0.90, "90 %"], [0.95, "95 %"], [0.99, "99 %"]], 0.95, function(){ stop(); cum = null; });
    var meth = k.seg("Calcul de l'intervalle", [["z", "z, σ connu"], ["zs", "z avec s estimé (erreur)"], ["t", "t de Student, s estimé"]], "t", function(){ stop(); cum = null; });
    k.button("Nouveau tirage de 100 études", function(){ stop(); st.seed++; st.sh = 0; st.sel = 0; cum = null; st.vue = "etude"; st.kp = crit(meth.value); }, true);
    k.button("1 000 tirages de plus (cumul)", function(){ stop(); ajoute(); st.vue = "cumul"; st.cp = 0; });
    var demo = D.demo(k, start), ro = k.readouts(["Contiennent la vraie moyenne", "Cumul des tirages", "Largeur moyenne"]), nt = D.note(k);
    var st = {seed: 7, sh: 100, sel: 0, vue: "etude", cp: 1, kp: 0, sp: 1, T: 0, wake: 7, drag: 0, gr: 0}, cum = null, E = {cle: ""};
    function etude(r, nn){ var x = [], i; for (i = 0; i < nn; i++) x.push(MU + SIG * ST.randn(r)); return {x: x, m: ST.mean(x), s: ST.sd(x)}; }
    function data(){ var q = st.seed + "|" + n.value, i, r; if (E.cle !== q){ E = {cle: q, L: []}; r = ST.rng(st.seed * 7919 + n.value); for (i = 0; i < NE; i++) E.L.push(etude(r, n.value)); } return E.L; }
    function crit(m){ var p = (1 + lev.value) / 2; return m === "t" ? ST.tppf(p, n.value - 1) : ST.nppf(p); }
    function dem(e, m, cr){ return cr * (m === "z" ? SIG : e.s) / Math.sqrt(n.value); }
    function bon(e, h){ return e.m - h <= MU && MU <= e.m + h; }
    /* cumul : fréquence de réussite après chaque lot de 1 000 études */
    function ajoute(){ var r, cr = crit(meth.value), i, e; if (!cum) cum = {hit: 0, tot: 0, P: [], de: 0}; cum.de = cum.tot; r = ST.rng((st.seed + 1000 * (cum.tot / 1000)) * 977 + 13); for (i = 0; i < 1000; i++){ e = etude(r, n.value); cum.tot++; if (bon(e, dem(e, meth.value, cr))) cum.hit++; if (cum.tot % (cum.tot <= 100 ? 2 : 10) === 0) cum.P.push([cum.tot, cum.hit / cum.tot]); } }
    function stop(){ if (demo.on){ st.sh = NE; st.sp = 1; st.cp = 1; st.gr = 0; if (meth.value !== "t" && st.vue === "cumul") st.vue = "etude"; } demo.stop(); }
    function start(){ st.seed = 7; n.set(10); lev.set(0.95); meth.set("t"); cum = null; st.sel = 0; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var m = t >= 14.2 && t < 19.6 ? "zs" : "t"; if (meth.value !== m) meth.set(m); st.vue = t >= 20.5 ? "cumul" : "etude"; if (t >= 20.5 && !cum) ajoute(); if (t < 20.5) cum = null; st.cp = D.u(t, 20.8, 23.9);
      /* une étude lente en grand, puis les 99 autres, de plus en plus vite */
      st.gr = 1 - D.ease(D.u(t, 5.8, 6.9));
      if (t < 5.8){ st.sh = t < 3.5 ? 0 : 1; st.sel = 0; st.sp = D.u(t, 0, 3.5); } else { var u = D.u(t, 6.2, 9.9); st.sh = 1 + Math.floor(99 * Math.pow(u, 1.8)); st.sel = Math.min(NE - 1, st.sh); st.sp = 1; if (t >= 9.9) st.sel = MANQ(t); }
      var a = crit("t"), b = crit("zs"); st.kp = t < 14.2 ? a : t < 19.6 ? D.lerp(a, b, D.ease(D.u(t, 14.4, 15.8))) : D.lerp(b, a, D.ease(D.u(t, 19.6, 20.4))); }
    var ms = [], mz = []; function MANQ(t){ if (!ms.length) data().forEach(function(e, i){ if (!bon(e, dem(e, "t", crit("t")))) ms.push(i); else if (!bon(e, dem(e, "zs", crit("zs")))) mz.push(i); }); var L = t < 14.2 ? ms : mz; return L[Math.floor((t < 14.2 ? t - 9.9 : t - 14.2) / 1.5) % L.length]; }
    function compte(m){ var q = 0; data().forEach(function(e){ if (bon(e, dem(e, m, crit(m)))) q++; }); return q; }
    function titre(t){ var ok = compte("t"), oz = compte("zs"), q = [["?", D.RED]]; return D.titre(t, [[0, "Combien d'études trouvent la vraie moyenne ?"],
        [3.5, [["Étude 1 : ", D.INK], ["réussie", D.GREEN]], ["son intervalle passe sur la vraie moyenne, μ = 120", "son intervalle passe sur μ = 120"]],
        [5.8, "On recommence 99 fois"],
        [10, [[ok + " études sur 100", D.GREEN], [" réussissent", D.INK]], [(100 - ok) + " ratent μ, sans aucune erreur de calcul", (100 - ok) + " ratent μ, sans erreur de calcul"]],
        [14.2, [["Avec la loi normale : ", D.INK]].concat(q)],
        [16, [["Avec la loi normale : ", D.INK], [oz + " sur 100", D.RED]], ["1,96 au lieu de 2,26 : trop étroit pour 10 patients", "1,96 au lieu de 2,26 : trop étroit"]],
        [19.6, [["1 000 études de plus : ", D.INK]].concat(q)],
        [24, [["1 000 études de plus : ", D.INK], [cum ? f1(100 * cum.hit / cum.tot) + " %" : "", D.GREEN]], ["niveau de confiance 95 % : la part des études qui réussissent", "niveau de confiance : part des réussites"]]]); }
    /* bandeau : sans sous-titre, le titre est centré en hauteur, sur deux lignes s'il le faut */
    function tete(ctx, W, big, small){ if (small) return D.head(ctx, W, big, small); var L = typeof big === "string" ? [[big]] : big, s = W < 420 ? 23 : 27; D.card(ctx, 10, 10, W - 20, 72); if (L.length === 1 && D.segW(ctx, L, s) > W - 46){ var m = L[0][0].split(" "), Z = ["", ""]; m.forEach(function(w){ Z[Z[1] || Z[0].length + w.length > L[0][0].length * 0.56 ? 1 : 0] += w + " "; }); Z.forEach(function(z, i){ D.fit(ctx, z.trim(), 24, 34 + 26 * i, W - 46, {s: 21.5, w: 800, a: "left"}); }); return; } while (s > 15 && D.segW(ctx, L, s) > W - 46) s -= 0.5; D.seg(ctx, L, 24, 47, s, "left"); }
    /* ---- geste : glisser sur la pile pour passer les études en revue ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = G.y0 && p.y > G.y0 - 6 && p.y < G.y1 + 6 && p.x > 12 && p.x < G.W - 12, i = g || st.drag ? D.clamp(Math.floor((p.y - G.y0) / G.ph), 0, 49) + (p.x > G.W / 2 ? 50 : 0) : -1;
      if (type === "move"){ c.cv.style.cursor = g ? "pointer" : "default"; return; }
      if (type === "down" && g){ stop(); st.sh = NE; st.drag = 1; st.vue = "etude"; } if (st.drag && i >= 0){ st.sel = i; st.sp = 1; } if (type === "up") st.drag = 0; k.redraw(); });
    /* ---- dessin ---- */
    function bo(v){ var d = Math.abs(v - MU); return D.fx(v, d < 0.005 ? 3 : d < 0.05 ? 2 : 1); }   /* 120,04 et non 120,0 quand la borne frôle μ */
    function bille(ctx, x, y, r, col){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, 0, r * 1.5, [[0, D.shade(cn, 0.45)], [0.5, cn], [1, D.shade(cn, -0.25)]])); }); }
    function barre(ctx, x0, x1, y, a, b, col, w){ D.line(ctx, [[Math.max(a, x0), y], [Math.min(b, x1), y]], col, w); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, L = data(), m = meth.value, i, h, nn = n.value, cv = crit(m), sm = m, kr = on ? st.kp : cv, cz = m === "zs" ? 100 * (1 - 2 * (1 - ST.tcdf(cv, nn - 1))) : 100 * lev.value; G.W = W;
      var ok = 0, lg = 0, vus = Math.min(NE, st.sh), e, hh; for (i = 0; i < NE; i++){ hh = dem(L[i], sm, kr); lg += 2 * dem(L[i], m, cv) / NE; if (i < vus && bon(L[i], hh)) ok++; }
      var rt = ok === NE ? "aucun ne la rate" : (NE - ok) + (NE - ok > 1 ? " la ratent" : " la rate");
      /* ---- bandeau ---- */
      if (on){ h = titre(t); tete(ctx, W, h[1], h[2]); }
      else if (st.sh < NE) D.head(ctx, W, "100 nouvelles études", ["vert : l'intervalle contient μ ; rouge : il la rate", "vert : contient μ ; rouge : la rate"]);
      else if (st.vue === "cumul" && cum) D.head(ctx, W, st.cp < 1 ? "1 000 études de plus" : [[f1(100 * cum.hit / cum.tot) + " % de réussite", m === "zs" && nn < 30 ? D.RED : D.GREEN]], [D.fx(cum.tot, 0) + " études en tout ; niveau demandé : " + D.fx(100 * lev.value, 0) + " %", D.fx(cum.tot, 0) + " études ; niveau : " + D.fx(100 * lev.value, 0) + " %"]);
      else D.head(ctx, W, [[ok + " sur 100", m === "zs" && nn < 30 ? D.RED : D.GREEN], [" contiennent μ"]], [rt + " ; glisse sur la pile pour revoir une étude", rt + " ; glisse sur la pile"]);
      /* ---- carte du haut : l'étude en grand, ou la fréquence cumulée ---- */
      var y0 = 90, gr = st.gr, ha = D.lerp(142, 522, gr); D.card(ctx, 10, y0, W - 20, ha); var xl = 30, xr = W - 30;
      if (st.vue === "cumul" && cum){ var lo = Math.min(0.85, Math.floor((Math.min(lev.value, cz / 100) - 0.06) * 20) / 20), nt0 = cum.tot, yt = []; for (i = lo; i <= 1.001; i += 0.05) yt.push([i, D.fx(100 * i, 0) + " %"]); var xs = nt0 / (mob ? 4 : 5), xt = []; xs = D.nice(xs); for (i = 0; i <= nt0; i += xs) xt.push([i, D.fx(i, 0)]);
        var ax = D.plot(ctx, {L: 62, R: W - 32, T: y0 + 34, B: y0 + ha - 24, x0: 0, x1: nt0, y0: lo, y1: 1, xt: xt, yt: yt.filter(function(z, j){ return yt.length < 5 || j % 2 === (yt.length + 1) % 2; })});
        D.fit(ctx, ["part des études qui contiennent μ, au fil des études", "réussites, au fil des études"], 24, y0 + 16, W - 48, {s: 13.5, w: 800, a: "left"}); D.line(ctx, [[ax.L, ax.Y(lev.value)], [ax.R, ax.Y(lev.value)]], D.INK, 1.6, [6, 4]);
        var nf = D.lerp(cum.de, cum.tot, Math.pow(st.cp, 1.6)), P = cum.P.filter(function(z){ return z[0] <= nf; }), cc = m === "zs" && nn < 30 ? D.RED : D.GREEN; if (P.length > 1){ ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T - 4, ax.R - ax.L + 8, ax.B - ax.T + 5); ctx.clip(); D.line(ctx, P.map(function(z){ return [ax.X(z[0]), ax.Y(z[1])]; }), cc, 2.8); ctx.restore(); var z = P[P.length - 1]; D.dot(ctx, ax.X(z[0]), ax.Y(D.clamp(z[1], lo, 1)), cc, 5.5); } }
      else { e = L[st.sel]; var lent = on && t < 3.5, p = lent ? st.sp : 1, X0 = function(v){ return xl + (D.clamp(v, 74, 166) - 74) / 92 * (xr - xl); }, X1 = function(v){ return xl + (v - 74) / 92 * (xr - xl); }, ya = y0 + ha - 24, yb = y0 + D.lerp(62, 352, gr); hh = dem(e, sm, kr); var b0 = bon(e, hh), col = b0 ? D.GREEN : D.RED, pi = D.ease(D.u(p, 0.62, 0.84)), vu = p > 0.84;
        D.raw(ctx, function(){ D.line(ctx, [[xl - 8, ya], [xr + 8, ya]], dk ? "#8a97aa" : "#5f6b7a", 1.6); }); [80, 100, 140, 160].forEach(function(v){ D.raw(ctx, function(){ D.line(ctx, [[X0(v), ya], [X0(v), ya + 4]], dk ? "#8a97aa" : "#5f6b7a", 1.3); }); D.T(ctx, D.fx(v, 0), X0(v), ya + 13, {s: 12.4, w: 700, c: D.MUT}); });
        /* au départ : toute la population, d'où sortent les 10 patients */
        var yp = y0 + D.lerp(96, 292, gr), hp = D.lerp(40, 236, gr), ap = D.u(gr, 0.25, 1), dn = function(v){ var z = (v - MU) / SIG; return Math.exp(-z * z / 2); };
        if (ap > 0){ ctx.save(); ctx.globalAlpha = ap; var CB = [], vb; for (vb = 74; vb <= 166.01; vb += 1) CB.push([X0(vb), yp - hp * dn(vb)]); D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(X0(74), yp); CB.forEach(function(z){ ctx.lineTo(z[0], z[1]); }); ctx.lineTo(X0(166), yp); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, yp - hp, 0, yp, dk ? [[0, "#2f5f9e"], [1, "#1d3558"]] : [[0, "#b9d3ee"], [1, "#e6eff9"]]); ctx.fill(); }); D.line(ctx, CB, D.BLUE, 2.6); D.raw(ctx, function(){ D.line(ctx, [[xl - 8, yp], [xr + 8, yp]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); D.T(ctx, "population", xr + 6, yp - hp + 12, {s: 16, w: 800, c: D.BLUE, a: "right"}); D.T(ctx, mob ? "σ = 15" : "σ = 15 mmHg", xr + 6, yp - hp + 33, {s: 14, w: 700, c: D.BLUE, a: "right"}); ctx.restore(); }
        D.line(ctx, [[X0(MU), y0 + 34], [X0(MU), ya]], D.INK, 2, [6, 4]); D.T(ctx, "μ = 120", X0(MU), ya + 13, {s: 13.2, w: 800});
        D.fit(ctx, ["étude n° " + (st.sel + 1) + " : " + nn + " patients (mmHg)", "étude n° " + (st.sel + 1) + " : " + nn + " patients"], 24, y0 + 17, W * 0.56, {s: 13.5, w: 800, a: "left"});
        if (vu) D.fit(ctx, ["[" + bo(e.m - hh) + " ; " + bo(e.m + hh) + "]"], W - 24, y0 + 17, W * 0.42, {s: 13.5, w: 800, a: "right", c: col});
        /* patients empilés sur l'axe */
        /* chaque bille prend le premier étage où elle ne touche personne */
        var niv = [], rp = nn > 60 ? (mob ? 2 : 2.4) : nn > 30 ? (mob ? 2.5 : 3) : nn > 14 ? (mob ? 3.1 : 3.7) : D.lerp(4.6, mob ? 9.5 : 12, gr); e.x.forEach(function(v, j){ var q = 0, xv = X0(v); while (q < 8 && (niv[q] || []).some(function(z){ return Math.abs(z - xv) < 2 * rp; })) q++; (niv[q] = niv[q] || []).push(xv); var a = lent ? D.u(p, 0.03 + 0.34 * j / nn, 0.2 + 0.34 * j / nn) : 1; bille(ctx, X0(v), D.lerp(yp - hp * dn(v) * (0.18 + 0.64 * ((j * 0.618) % 1)), ya - rp - 1 - q * (2 * rp + 0.5), a * a), rp, D.TONS[j % 4]); });
        if (pi > 0){ D.barre(ctx, X1(e.m - hh * pi), X1(e.m + hh * pi), yb, xl - 8, xr + 8, col, D.lerp(7, 13, gr), D.lerp(9, 18, gr)); D.dot(ctx, X0(e.m), yb, col, D.lerp(6.5, 11, gr)); if (vu){ var lb = b0 ? "contient μ" : "rate μ", sl = D.lerp(14.5, 20, gr), wl = D.tw(ctx, lb, sl, 800), dr = e.m < MU, xe = dr ? X0(e.m + hh) + 12 : X0(e.m - hh) - 12, place = dr ? xe + wl < W - 20 : xe - wl > 20; D.T(ctx, lb, place ? xe : X0(MU) + (dr ? 12 : -12), place ? yb : yb + 20, {s: sl, w: 800, c: col, a: dr ? "left" : "right", halo: true}); } }
        }
      /* ---- la pile : deux colonnes de 50 ---- */
      if (ha < 400){ ctx.save(); ctx.globalAlpha = 1 - D.u(ha, 200, 400); } var yc = y0 + ha + 8, hc = 612 - yc, cw = (W - 20 - 16 - 12) / 2, yA = yc + 34, yB = 612 - 26, ph = (yB - yA) / 50, half = Math.max(3.4, 1.1 + crit("t") * 1.3) * SIG / Math.sqrt(nn), pas = D.nice(half * 0.8 / 2.5); [2, 2.5, 5].forEach(function(f){ var z = D.nice(half * 0.8 / f * 1.0001); if (z <= half * 0.8 && z > pas) pas = z; }); G.y0 = yA; G.y1 = yB; G.ph = ph;
      if (ha < 400){ D.card(ctx, 10, yc, W - 20, hc); D.seg(ctx, [["contiennent μ : ", D.INK], [ok + " sur " + vus, D.GREEN]], 24, yc + 17, mob ? 14.5 : 16, "left"); D.seg(ctx, [[mob ? "ratent : " : "la ratent : ", D.INK], [String(vus - ok), D.RED]], W - 24, yc + 17, mob ? 14.5 : 16, "right");
      for (var q = 0; q < 2; q++){ var a = 18 + q * (cw + 12), b = a + cw, xm = (a + b) / 2, X = function(v){ return xm + (v - MU) / half * cw / 2; };
        D.raw(ctx, function(){ D.rr(ctx, a, yA - 5, cw, yB - yA + 10, 6); ctx.fillStyle = dk ? "#1a2a44" : "#f5f7fa"; ctx.fill(); });
        for (i = 50 * q; i < 50 * q + 50; i++){ if (i >= vus) break; e = L[i]; hh = dem(e, sm, kr); var g = bon(e, hh), y = yA + (i - 50 * q + 0.5) * ph, cl = g ? D.GREEN : D.RED; if (i === st.sel && st.vue === "etude") D.raw(ctx, function(){ ctx.fillStyle = dk ? "#2d4468" : "#dbe5f2"; ctx.fillRect(a, y - ph / 2 - 1, cw, ph + 2); }); ctx.save(); if (g) ctx.globalAlpha = 0.62; barre(ctx, X(e.m - hh), X(e.m + hh), y, a + 3, b - 3, cl, g ? 2 : 4); ctx.restore(); D.disc(ctx, D.clamp(X(e.m), a + 4, b - 4), y, g ? 1.9 : 3.2, cl); }
        D.line(ctx, [[xm, yA - 5], [xm, yB + 5]], D.INK, 1.8); D.T(ctx, "μ", xm, yB + 14, {s: 14, w: 800}); [-1, 1].forEach(function(s){ D.T(ctx, D.nz(MU + s * pas, 1), X(MU + s * pas), yB + 14, {s: 12.4, w: 700, c: D.MUT}); D.raw(ctx, function(){ D.line(ctx, [[X(MU + s * pas), yB + 1], [X(MU + s * pas), yB + 5]], dk ? "#8a97aa" : "#5f6b7a", 1.3); }); });
      } ctx.restore(); }
      V.end();
      /* ---- cases et note ---- */
      var fini = vus >= NE && (!on || t >= 10 && !(t >= 14.2 && t < 16) && !(t >= 19.6 && t < 20.5)), cu = cum && (!on || t >= 24) && (on || st.cp >= 1); ro.set(0, fini ? ok + " / 100" : vus && !(on && t >= 10) ? ok + " / " + vus : "?"); ro.set(1, cu ? f1(100 * cum.hit / cum.tot) + " % (" + D.fx(cum.tot, 0) + " études)" : on ? "?" : "—"); ro.set(2, fini ? f1(lg) + " mmHg" : "?");
      var lv = D.fx(100 * lev.value, 0), sim = " Données simulées.";
      if (on && t < 10) nt("Chaque étude mesure " + nn + " patients tirés au hasard dans la même population, puis calcule son intervalle à " + lv + " %. Dans la réalité, on ne fait qu'une étude et μ est inconnue." + sim);
      else if (on && t >= 14.2 && t < 16) nt("Mêmes études, mêmes patients : seul le calcul change, 1,96 à la place de t = " + D.fx(crit("t"), 2) + "." + sim);
      else if (m === "zs" && nn < 30) nt("z (" + D.fx(ST.nppf((1 + lev.value) / 2), 2) + ") avec s estimé et un petit n : l'intervalle est trop étroit. À la longue, il contient μ " + f1(cz) + " % du temps, pas " + lv + " %." + sim, "warn");
      else if (m === "zs") nt("z avec s estimé : à la longue, " + f1(cz) + " % de réussite au lieu de " + lv + " %. Pour n ≥ 30, la perte est faible (t ≈ z), mais Student reste la méthode correcte." + sim, "ok");
      else nt((m === "t" ? "Avec Student, la fréquence de réussite à la longue est égale au niveau choisi, même pour un petit n. " : "σ connu : la loi normale est exacte, la fréquence de réussite tend vers le niveau choisi. ") + "Sur 100 études seulement, le compte varie d'un tirage à l'autre autour de " + lv + "." + sim, "ok");
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (st.sh < NE){ st.sh = Math.min(NE, st.sh + Math.max(1, Math.round(dt * 40))); st.sel = Math.min(NE - 1, st.sh); st.wake = Math.max(st.wake, 1); } if (st.cp < 1){ st.cp = Math.min(1, st.cp + dt / 2.5); st.wake = Math.max(st.wake, 1); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c06-ic-100-echantillons> */

/* <v8 us-c06-ic-largeur> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : les patients, chacun sur sa tension, et l'intervalle de la moyenne par-dessus ; quand la foule grandit, la foule garde sa largeur et l'intervalle se resserre */
var REF = {n: 25, s: 15, l: 0.95}, XB = 120, DX = 36;
SFA.sim({
  id:"us-c06-ic-largeur", ch:"c06", tag:"Classique",
  titre:"Largeur d'un intervalle : n, niveau et dispersion",
  resume:"Pour une marge 2 fois plus petite, il faut 4 fois plus de patients. Vois la foule grandir et l'intervalle se resserrer.",
  but:"Une pression moyenne observée de 120 mmHg sur n patients, chacun posé sur sa valeur. Glisse un bord rouge de l'intervalle, ou le point de la courbe, pour changer n ; règle aussi le niveau et l'écart-type s : l'intervalle s'élargit ou se resserre.",
  aRetenir:"Marge = t<sub>1−α/2 ; n−1</sub> · s/√n. Pour diviser la marge par 2, il faut multiplier n par 4. Un niveau plus élevé ou une dispersion plus grande élargit l'intervalle.",
  piege:"Un intervalle étroit ne prouve pas que l'échantillon est bien choisi : l'IC ne corrige aucun biais de sélection. Et il encadre la moyenne de la population, pas les patients : dès que n dépasse une dizaine (à 95 %), la plupart d'entre eux sont en dehors.",
  build:function(k,S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 28.8, TB = {}, ZI = [], TON = [];
    var st = {nf: 25, sf: 15, lf: [0.95, 0.95, 1], T: 0, wake: 9, drag: "", ic: 1, cb: 1, es: 1, q: 0, ym: 10, ng: 0};
    var n = k.slider("Taille n", 5, 400, 1, 25, "", stop), s = k.slider("Écart-type s", 5, 40, 1, 15, "mmHg", stop), lev = k.seg("Niveau", [[0.90, "90 %"], [0.95, "95 %"], [0.99, "99 %"]], 0.95, function(v){ stop(); st.lf = [st.lv || 0.95, v, 0]; st.lv = v; });
    k.button("4 fois plus de patients", function(){ stop(); n.set(Math.min(400, 4 * n.value)); }, true); k.button("Réglages de départ", function(){ stop(); n.set(25); s.set(15); lev.set(0.95); st.lf = [0.95, 0.95, 1]; st.lv = 0.95; });
    var demo = D.demo(k, start), ro = k.readouts(["Quantile t", "Marge d'erreur", "Intervalle", "n pour diviser la marge par 2"]), nt = D.note(k);
    /* suite de van der Corput passée dans la loi normale : quel que soit n, les n premiers patients forment un échantillon bien étalé */
    (function(){ var r = ST.rng(8), i, a, f, v; for (i = 1; i <= 400; i++){ a = i; f = 0.5; v = 0; while (a){ v += f * (a & 1); a >>= 1; f /= 2; } ZI.push(ST.nppf(D.clamp(v, 0.004, 0.996)) + 0.22 * (r() - 0.5)); TON.push(D.TONS[Math.floor(4 * r())]); } })();
    function quan(l, N){ var a = TB[l] || (TB[l] = {}); return a[N] || (a[N] = ST.tppf((1 + l) / 2, N - 1)); }
    function marge(N, l, e){ return quan(l, N) * e / Math.sqrt(N); }
    function mf(N){ return D.lerp(marge(N, st.lf[0], st.sf), marge(N, st.lf[1], st.sf), D.ease(st.lf[2])); }
    function moitie(N, l){ var lo = N, hi = 4 * N, b = marge(N, l, 1) / 2, m; while (hi - lo > 1){ m = (lo + hi) >> 1; if (marge(m, l, 1) <= b) hi = m; else lo = m; } return hi; }
    function stop(){ st.wake = 9; if (!demo.on) return; demo.stop(); n.set(Math.round(n.value)); s.set(Math.round(s.value)); st.lv = lev.value; st.lf = [lev.value, lev.value, 1]; st.ic = st.cb = st.es = 1; st.q = 0; st.ng = 0; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function pal(t, L){ var v = L[0][1]; L.forEach(function(z){ v = D.lerp(v, z[2], D.ease(D.u(t, z[0], z[0] + z[3]))); }); return v; }
    function start(){ drive(0); }
    function drive(t){ var N = pal(t, [[4.9, 25, 50, 1.2], [8.2, 0, 100, 1.2], [12.7, 0, 400, 1.6], [17.5, 0, 25, 0.9]]), e = pal(t, [[18.3, 15, 5, 1], [21.9, 0, 15, 0.8]]), u = D.u(t, 22.7, 23.6);
      st.nf = N; st.ng = 1 - D.u(t, 0, 1.2); n.set(Math.round(N)); st.sf = e; s.set(Math.abs(e - Math.round(e)) < 0.01 ? Math.round(e) : e); lev.set(u > 0.5 ? 0.99 : 0.95); st.lf = [0.95, 0.99, u]; st.lv = lev.value;
      st.ic = D.ease(D.u(t, 1.7, 2.5)); st.cb = D.ease(D.u(t, 0.5, 2.2)); st.es = D.u(t, 9.4, 9.8) * (1 - D.u(t, 17.3, 17.7)); st.q = t < 1.7 || t > 4.7 && t < 6.2 || t > 7.9 && t < 9.4 || t > 12.5 && t < 14.4 || t > 17.4 && t < 19.3 || t > 21.7 && t < 23.6 ? 1 : 0; }
    function m1(N, e, l){ return D.fx(marge(N, l || 0.95, e), 1); }
    function titre(t){ return D.titre(t, [[0, "Marge 2 fois plus petite ?", ["combien de patients en plus faut-il ?", "combien de patients en plus ?"]],
        [1.7, [["Moyenne : 120 ± " + m1(25, 15) + " mmHg", D.RED]], ["25 patients, écart-type s = 15 mmHg, niveau 95 %", "25 patients, s = 15, niveau 95 %"]],
        [4.7, "Et avec 50 patients ?", ["2 fois plus de patients : la moitié de 6,2 ?", "2 fois plus : la moitié de 6,2 ?"]],
        [6.2, [["50 patients : ± " + m1(50, 15), D.OTX]], ["loin de la moitié : il faudrait ± 3,1", "pas la moitié : il faudrait ± 3,1"]],
        [7.9, "Et avec 100 patients ?", ["4 fois plus qu'au départ"]],
        [9.4, [["100 patients : ± " + m1(100, 15), D.RED]], ["4 fois plus de patients, marge 2 fois plus petite", "4 fois plus, marge divisée par 2"]],
        [12.5, "Encore 4 fois plus ?", ["de 100 à 400 patients"]],
        [14.4, [["400 patients : ± " + m1(400, 15), D.RED]], ["la marge suit 1/√{n} : la précision coûte cher", "la marge suit 1/√{n}"]],
        [17.4, "25 patients plus semblables ?", ["écart-type s = 5 au lieu de 15 mmHg", "s = 5 au lieu de 15 mmHg"]],
        [19.3, [["s = 5 : ± " + m1(25, 5), D.RED]], ["3 fois moins de dispersion, marge 3 fois plus petite", "marge 3 fois plus petite"]],
        [21.7, "Et pour être sûr à 99 % ?", ["retour à s = 15, toujours 25 patients", "retour à s = 15, 25 patients"]],
        [23.6, [["Niveau 99 % : ± " + m1(25, 15, 0.99), D.RED]], ["plus sûr, donc plus large : t passe de 2,06 à 2,80", "plus large : t passe de 2,06 à 2,80"]],
        [26.2, [["Marge = t × s/√{n}", D.RED]], ["plus de patients, moins de dispersion : plus précis", "n grand, s petit : plus précis"]]]); }
    /* ---- gestes : bord de l'intervalle, point de la courbe ---- */
    c.pointer(function(type, q){ var z = V.pt(q), h = "", ax = G.ax; if (G.h) G.h.forEach(function(p, i){ if (Math.hypot(z.x - p[0], z.y - p[1]) < 22) h = i ? "d" : "g"; }); if (ax && !h && z.y > ax.T - 12 && z.y < ax.B + 14 && z.x > ax.L - 8 && z.x < ax.R + 8) h = "c";
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } st.wake = 9;
      if (type === "down" && h){ stop(); st.drag = h; } if (type === "up"){ st.drag = ""; }
      if (st.drag && type !== "up"){ if (st.drag === "c") n.set(D.clamp(Math.round(ax.ix(z.x)), 5, 400)); else { var m = Math.max(0.1, (st.drag === "d" ? 1 : -1) * (z.x - G.X(XB)) / G.ec), N = 5, hi = 400, mi; if (marge(5, lev.value, s.value) > m){ while (hi - N > 1){ mi = (N + hi) >> 1; if (marge(mi, lev.value, s.value) <= m) hi = mi; else N = mi; } N = hi; } n.set(N); } st.nf = n.value; }
      k.redraw(); });
    /* ---- dessin ---- */
    function rang(N){ var a = ZI.slice(0, N), m = ST.mean(a), e = ST.sd(a); return a.map(function(z){ return (z - m) / e; }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, N = Math.round(st.nf), m = mf(D.clamp(N, 5, 400)), L = 24, R = W - 24, ec = (R - L) / (2 * DX), X = function(v){ return L + (v - XB + DX) * ec; }, i, j, q1 = st.q, ml = lev.value, rf = {m: marge(REF.n, REF.l, REF.s)}, diff = n.value !== REF.n || Math.abs(s.value - REF.s) > 0.01 || ml !== REF.l || on && st.lf[2] > 0; G.X = X; G.ec = ec;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else { var mv = marge(n.value, ml, s.value); D.head(ctx, W, [["120 ± " + D.fx(mv, 1) + " mmHg", D.RED]], ["n = " + n.value + ", s = " + s.value + ", niveau " + Math.round(ml * 100) + " % : de " + D.fx(XB - mv, 1) + " à " + D.fx(XB + mv, 1) + " mmHg", "n = " + n.value + ", s = " + s.value + ", niveau " + Math.round(ml * 100) + " %"]); }
      /* ---- la foule, chacun sur sa tension ---- */
      var ya = 90, ha = 296, B = ya + ha - 42, yi = ya + 56, T = yi + 18, zs = rang(Math.max(5, N)), q = Math.min(30, (R - L) / 11), ht = B - T, cols, mx, sf = st.sf; D.card(ctx, 10, ya, W - 20, ha);
      for (; q > 3; q *= 0.965){ cols = {}; mx = 0; for (i = 0; i < zs.length; i++){ j = Math.round(zs[i] * sf * ec / q); cols[j] = (cols[j] || 0) + 1; mx = Math.max(mx, cols[j]); } if (mx * q * 0.98 <= ht) break; }
      D.T(ctx, D.fx(N, 0) + " patients, chacun sur sa pression", 22, ya + 19, {s: mob ? 13 : 14, w: 800, a: "left"}); D.T(ctx, "s = " + Math.round(s.value) + (mob ? "" : " mmHg"), W - 22, ya + 19, {s: mob ? 13 : 14, w: 800, a: "right", c: D.VI});
      /* bande de l'intervalle */
      var xa = Math.max(L - 6, X(XB - m * st.ic)), xb = Math.min(R + 6, X(XB + m * st.ic)); if (st.ic > 0){ D.raw(ctx, function(){ var cr = D.nt(ctx, D.RED); ctx.fillStyle = D.lin(ctx, 0, yi, 0, B, [[0, D.rgba(cr, dk ? 0.38 : 0.24)], [1, D.rgba(cr, dk ? 0.18 : 0.1)]]); ctx.fillRect(xa, yi, xb - xa, B - yi); }); }
      cols = {}; var horsG = 0, horsD = 0, r = q * 0.262; for (i = 0; i < Math.min(N, zs.length); i++){ j = Math.round(zs[i] * sf * ec / q); var x = X(XB) + j * q, li = cols[j] = (cols[j] || 0) + 1, ar = st.ng > 0 ? D.u((1 - st.ng) * (N + 8) - i, 0, 8) : 1; if (x - q * 0.46 < 12){ horsG++; continue; } if (x + q * 0.46 > W - 12){ horsD++; continue; } if (ar <= 0) continue; var y = B - 1 - 2.5 * r - (li - 1) * q * 0.98 - 60 * (1 - ar) * (1 - ar); D.perso(ctx, x, y, r, TON[i], {al: Math.min(1, ar * 2), nu: r < 2.6}); }
      D.raw(ctx, function(){ D.line(ctx, [[L - 6, B], [R + 6, B]], dk ? "#8a97aa" : "#5f6b7a", 1.8); });
      for (i = 90; i <= 150; i += 10) if (i !== 120 && (!mob || i % 20 === 10)){ D.line(ctx, [[X(i), B], [X(i), B + 4]], D.MUT, 1.4); D.T(ctx, i, X(i), B + 15, {s: 12.5, w: 600, c: D.MUT}); } D.line(ctx, [[X(XB), B - 2], [X(XB), B + 5]], D.INK, 2.4); D.T(ctx, "x̄ = 120", X(XB), B + 15, {s: 13.5, w: 800}); D.T(ctx, mob ? "pression (mmHg)" : "pression systolique (mmHg)", X(XB), B + 31, {s: 12.5, w: 700, c: D.MUT});
      if (horsG) D.T(ctx, "+ " + horsG + (mob && horsG > 9 ? "" : " plus bas"), L - 6, B + 31, {s: 12.5, w: 700, c: D.MUT, a: "left"}); if (horsD) D.T(ctx, "+ " + horsD + (mob && horsD > 9 ? "" : " plus haut"), R + 6, B + 31, {s: 12.5, w: 700, c: D.MUT, a: "right"});
      /* repère de départ, puis pied à coulisse de l'intervalle */
      if (diff && st.ic >= 1){ D.barre(ctx, X(XB - rf.m), X(XB + rf.m), yi - 16, L, R, "#9aa6b6", 3.4, 5); D.T(ctx, mob ? "départ ± " + D.fx(rf.m, 1) : "au départ ± " + D.fx(rf.m, 1), X(XB - rf.m) - 10, yi - 16, {s: 12.5, w: 800, c: D.MUT, a: "right"}); }
      if (st.ic > 0){ D.line(ctx, [[X(XB), yi], [X(XB), B]], D.rgba(D.RED, 0.55), 1.6, [4, 4]); if (xa > L - 6) D.line(ctx, [[xa, yi], [xa, B]], D.RED, 2.4); if (xb < R + 6) D.line(ctx, [[xb, yi], [xb, B]], D.RED, 2.4); D.line(ctx, [[xa, yi], [xb, yi]], D.RED, 4.5); if (xa <= L - 6) D.arrow(ctx, L + 12, yi, L - 7, yi, D.RED, 4.5, 13); if (xb >= R + 6) D.arrow(ctx, R - 12, yi, R + 7, yi, D.RED, 4.5, 13);
        G.h = [[Math.max(L, xa), yi], [Math.min(R, xb), yi]]; if (st.ic >= 1){ if (xa > L - 6) D.dot(ctx, xa, yi, D.RED, xb - xa > 26 ? 7 : 5.5); if (xb < R + 6) D.dot(ctx, xb, yi, D.RED, xb - xa > 26 ? 7 : 5.5); if (!on && !st.drag && st.T % 5 < 2.6) D.appel(ctx, Math.min(R, xb), yi, 9, D.RED, st.T); }
        var tm = q1 ? "± ?" : "± " + D.fx(m, 1), wm = D.tagW(ctx, tm, 16), xm = xb + 16 + wm < W - 14 ? xb + 15 : X(XB) + 6; D.tag(ctx, tm, xm, xm > xb ? yi : yi + 19, {s: 16, c: D.RED, a: "left"}); } else G.h = null;
      /* ---- la courbe marge(n) ---- */
      var yb = ya + ha + 8, hb = 610 - yb, ym = st.ym, yt = []; D.card(ctx, 10, yb, W - 20, hb); var sy = ym > 50 ? 20 : ym > 24 ? 10 : ym > 12 ? 5 : 2.5; for (i = 0; i * sy <= ym + 1e-6; i++) yt.push([i * sy, sy === 2.5 && i % 2 || !i && st.ic > 0 && N < 45 ? null : D.nz(i * sy, 1)]);
      var ax = D.plot(ctx, {L: 46, R: W - 28, T: yb + 34, B: 610 - 30, x0: 0, x1: 400, y0: 0, y1: ym, xt: [0, 100, 200, 300, 400].map(function(v){ var x = 46 + v / 400 * (W - 74), c0 = D.clamp(46 + N / 400 * (W - 74), 46, W - 46); return [v, st.ic > 0 && Math.abs(x - c0) < 44 ? null : String(v)]; }), yt: yt}); G.ax = ax;
      D.seg(ctx, [["marge (mmHg) ", D.BLUE], ["selon l'effectif n", D.MUT]], 22, yb + 18, 13.5);
      function courbe(f, col, w, dash, b){ var P = [], x; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T - 8, ax.R - ax.L + 2, ax.B - ax.T + 8); ctx.clip(); for (x = 5; x <= b; x += x < 60 ? 1 : 4) P.push([ax.X(x), ax.Y(f(x))]); if (P.length > 1) D.line(ctx, P, col, w, dash); ctx.restore(); }
      if (diff && (Math.abs(sf - REF.s) > 0.01 || ml !== REF.l || on && st.lf[2] > 0)) courbe(function(x){ return marge(x, REF.l, REF.s); }, "#9aa6b6", 2, [6, 5], 400);
      courbe(mf, D.BLUE, 3.4, null, 5 + 395 * st.cb);
      /* escalier : n × 4, marge ÷ 2 */
      function marche(a, al){ var b = 4 * a, y0 = ax.Y(mf(a)), y1 = ax.Y(mf(b)), x0 = ax.X(a), x1 = ax.X(b); if (y0 < ax.T - 6) return; ctx.save(); ctx.globalAlpha = al; D.arrow(ctx, x0 + 9, y0, x1, y0, D.ORANGE, 2.6, 9); D.arrow(ctx, x1, y0 + 2, x1, y1 - 7, D.ORANGE, 2.6, Math.min(9, (y1 - y0) * 0.5)); var pet = a < 22, te = pet ? (mob ? "n × 4 : marge ÷ plus de 2" : "n × 4 : marge divisée par plus de 2") : "marge ÷ 2", lt = D.tw(ctx, te, 14, 800), dr = x1 + 8 + lt < ax.R, haut = !dr && y1 - y0 < 40; if (!pet) D.T(ctx, "n × 4", haut ? (x0 + x1 - lt) / 2 : (x0 + x1) / 2 + 4, y0 - 11, {s: 14, w: 800, c: D.OTX, halo: true}); D.T(ctx, te, dr ? x1 + 8 : haut ? x1 : x1 - 8, dr ? y0 + Math.min(14, (y1 - y0) * 0.45) : haut ? y0 - 11 : (y0 + y1) / 2 - 2, {s: 14, w: 800, c: D.OTX, halo: true, a: dr ? "left" : "right"}); D.dot(ctx, x1, y1, D.ORANGE, 5); ctx.restore(); }
      if (on){ if (st.es > 0){ marche(25, st.es); if (t > 14.4) marche(100, st.es * D.u(t, 14.4, 14.8)); } } else if (4 * n.value <= 400) marche(n.value, 1);
      if (st.ic > 0){ var xn = ax.X(N), yn = ax.Y(Math.min(m, ym)); D.line(ctx, [[xn, yn], [xn, ax.B]], D.rgba(D.RED, 0.55), 1.6, [4, 4]); D.dot(ctx, xn, yn, D.RED, 7.5); var tn = "n = " + N, wn = D.tagW(ctx, tn, 13) / 2; D.tag(ctx, tn, D.clamp(xn, 16 + wn, W - 16 - wn), ax.B + 11, {s: 13, c: D.RED}); }
      V.end();
      var qc = on && q1, N0 = n.value, mr = marge(N0, ml, s.value), dedans = 0, zz = rang(N0); zz.forEach(function(z){ if (Math.abs(z * s.value) <= mr) dedans++; }); var n2 = moitie(N0, ml);
      ro.set(0, qc ? "?" : D.fx(quan(ml, N0), 3)); ro.set(1, qc ? "?" : "± " + D.fx(mr, 2) + " mmHg"); ro.set(2, qc ? "?" : "[" + D.fx(XB - mr, 1) + " ; " + D.fx(XB + mr, 1) + "]"); ro.set(3, qc || on && t < 9.4 ? "?" : D.fx(n2, 0));
      if (on && t < 9.4) nt("Valeurs d'exemple. Bande rouge : l'intervalle de confiance de la moyenne. Chaque personnage est un patient, posé sur sa pression.");
      else nt("Ici, " + dedans + " patient" + (dedans > 1 ? "s" : "") + " sur " + N0 + (dedans < N0 / 2 ? " seulement " : " ") + (dedans > 1 ? "sont" : "est") + " dans la bande rouge : l'intervalle encadre la <b>moyenne</b> de la population, pas les patients. " + "Pour une marge 2 fois plus petite : " + D.fx(n2, 0) + " patients" + (n2 < 4 * N0 ? ", un peu moins que 4n = " + D.fx(4 * N0, 0) + " car t diminue aussi" : ", soit 4n") + ". Valeurs d'exemple.", "ok");
    }
    st.lv = 0.95; start(); k.draw(function(){ st.wake = 9; render(); });
    k.loop(function(){ var dt = tick(), e; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); st.ym = Math.max(10, 1.15 * mf(D.clamp(Math.round(st.nf), 5, 400))); }
      else { e = Math.min(1, dt * 7); var dn = n.value - st.nf, ds = s.value - st.sf; st.nf = Math.abs(dn) < 0.6 ? n.value : st.nf + dn * e; st.sf = Math.abs(ds) < 0.05 ? s.value : st.sf + ds * e; st.lf[2] = Math.min(1, st.lf[2] + dt / 0.5); var y1 = Math.max(10, 1.15 * marge(n.value, lev.value, s.value)); st.ym = Math.abs(y1 - st.ym) < 0.02 ? y1 : st.ym + (y1 - st.ym) * e; if (st.nf !== n.value || st.sf !== s.value || st.lf[2] < 1 || st.ym !== y1) st.wake = Math.max(st.wake, 0.5); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c06-ic-largeur> */

/* <v8 us-c06-ic-proportion-sondage> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : les personnes interrogées, rangées de 0 à 100 % ; la frontière des allergiques est la proportion observée, la bande violette ce qu'elle a d'incertain ; en bas, la marge selon n et la marge visée */
SFA.sim({
  id:"us-c06-ic-proportion-sondage", ch:"c06", tag:"Classique · marge d'erreur",
  titre:"Une proportion : marge d'erreur et taille d'enquête",
  resume:"35 % d'allergiques sur 400 personnes : à combien près ? Et combien de personnes pour une marge de 3 points ?",
  but:"Dans un échantillon de n personnes, une proportion p̂ présente le caractère (ici une allergie). Glisse la frontière rouge pour changer p̂, le point violet de la courbe pour changer n, et la ligne de la marge visée. Compare les intervalles de Wald et de Wilson.",
  aRetenir:"Marge de Wald : z·√(p̂(1−p̂)/n), maximale pour p̂ = 0,5. Taille requise pour une marge m : n = z²·p(1−p)/m² ; avec p = 0,5 on est sûr d'être large.",
  piege:"L'intervalle de Wald est peu fiable quand n·p̂ ou n·(1−p̂) est inférieur à 10 : il peut sortir de [0 ; 1]. L'intervalle de Wilson reste cohérent.",
  build:function(k,S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27.5, SP = {}, TN = [];
    var st = {nf: 400, pf: 0.35, pw: 0.35, T: 0, wake: 9, drag: "", ic: 1, cb: 1, ci: 1, pc: 1, wi: 1, ng: 0, q: 0, pl: 1, ym: 8, xm: 1500};
    var p = k.slider("Proportion observée p̂", 0.01, 0.99, 0.01, 0.35, "", function(v){ stop(); st.pw = v; cale(); }), n = k.slider("Taille n", 10, 3000, 10, 400, "", function(){ stop(); cale(); });
    var lev = k.seg("Niveau", [[0.90, "90 %"], [0.95, "95 %"], [0.99, "99 %"]], 0.95, stop), mm = k.slider("Marge visée", 1, 10, 0.5, 3, "points de %", stop);
    k.button("Prendre le n requis", function(){ stop(); var r = requis(p.value, mm.value); n.set(D.clamp(Math.ceil(r / 10 - 1e-9) * 10, 10, 3000)); cale(); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Wald", "Wilson", "Marge de Wald", "n requis (avec la proportion observée)", "n requis (cas le plus défavorable)"]), nt = D.note(k);
    (function(){ var r = ST.rng(5), i; for (i = 0; i < 3000; i++) TN.push(Math.floor(4 * r())); })();
    /* un nombre entier de personnes : p̂ = x/n */
    function cale(){ var N = n.value; p.set(D.clamp(Math.round(st.pw * N), 1, N - 1) / N); }
    function zq(){ return ST.nppf((1 + lev.value) / 2); }
    function wald(q, N, z){ var h = z * Math.sqrt(q * (1 - q) / N); return [q - h, q + h, h]; }
    function wilson(q, N, z){ var d = 1 + z * z / N, a = (q + z * z / (2 * N)) / d, h = z * Math.sqrt(q * (1 - q) / N + z * z / (4 * N * N)) / d; return [a - h, a + h]; }
    function requis(q, m){ var z = zq(); m /= 100; return Math.ceil(z * z * q * (1 - q) / (m * m) - 1e-6); }
    function stop(){ st.wake = 9; if (!demo.on) return; demo.stop(); n.set(Math.max(10, Math.round(n.value / 10) * 10)); st.pw = Math.round(st.pf * 100) / 100; cale(); st.ic = st.cb = st.ci = st.pc = st.wi = st.pl = 1; st.ng = st.q = 0; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function start(){ lev.set(0.95); mm.set(3); drive(0); }
    function pal(t, v, L){ L.forEach(function(z){ v = D.lerp(v, z[1], D.ease(D.u(t, z[0], z[0] + z[2]))); }); return v; }
    function drive(t){ var N = Math.round(pal(t, 400, [[5.9, 972, 2.3], [13.9, 1068, 0.9], [18.7, 20, 1.3]])), q = pal(t, 0.35, [[12.5, 0.5, 1.3], [18.7, 0.05, 1.3]]); n.set(N); st.pf = st.pw = q; cale(); st.nf = N;
      st.ng = 1 - D.u(t, 0, 1.3); st.ic = D.ease(D.u(t, 1.7, 2.5)); st.cb = D.ease(D.u(t, 0.6, 2.2)); st.ci = D.u(t, 5.2, 5.8) * (1 - D.u(t, 18.5, 18.9)); st.pc = D.ease(D.u(t, 12.1, 13.3)) * (1 - D.u(t, 18.5, 18.9)); st.wi = D.ease(D.u(t, 23.4, 24.2)); st.pl = D.ease(D.u(t, 18.7, 19.7)); st.q = t < 1.7 || t > 5.9 && t < 8.3 || t > 12.5 && t < 15 || t > 18.7 && t < 20.6 ? 1 : 0; }
    function pc(v, d){ return D.nz(100 * v, d == null ? 1 : d); }
    var Wd = null;
    function titre(t){ if (!Wd) Wd = {a: wald(0.05, 20, ST.nppf(0.975)), b: wilson(0.05, 20, ST.nppf(0.975)), m: wald(0.35, 400, ST.nppf(0.975))[2]}; return D.titre(t, [[0, "35 % : à combien près ?", ["140 allergiques sur 400 personnes interrogées", "140 allergiques sur 400 personnes"]],
        [1.7, [["35 % ± " + pc(Wd.m) + " points", D.VI]], ["marge à 95 % : 1,96 × √{0,35 × 0,65/400}", "1,96 × √{0,35 × 0,65/400}"]],
        [5.2, "Et pour ± 3 points ?", ["combien de personnes faut-il interroger ?", "combien de personnes interroger ?"]],
        [8.3, [["Il faut 972 personnes", D.VI]], ["1,96² × 0,35 × 0,65/0,03² ≈ 971,1 : on arrondit au-dessus", "1,96² × 0,35 × 0,65/0,03² ≈ 971,1"]],
        [12, "Et si p est inconnu ?", ["avant l'enquête, on prend le pire cas : p = 0,5", "on prend le pire cas : p = 0,5"]],
        [15, [["Pire cas : 1\u202f068 personnes", D.OTX]], ["p = 0,5 donne la plus grande marge : on est sûr d'être large", "p = 0,5 donne la plus grande marge"]],
        [18.5, "20 personnes, 1 allergique ?", ["petit échantillon, caractère rare : p̂ = 5 %", "petit échantillon : p̂ = 5 %"]],
        [20.6, [["Wald : de " + pc(Wd.a[0]) + " à " + pc(Wd.a[1]) + " %", D.VI]], ["une proportion négative, c'est impossible", "une proportion négative : impossible"]],
        [23.4, [["Wilson : de " + pc(Wd.b[0]) + " à " + pc(Wd.b[1]) + " %", D.GREEN]], ["il reste entre 0 et 100 % : à préférer si n·p̂ < 10", "à préférer si n·p̂ < 10"]]]); }
    /* ---- gestes : frontière p̂, point n, marge visée ---- */
    c.pointer(function(type, q){ var z = V.pt(q), h = "", ax = G.ax; if (G.X && z.y > G.T - 24 && z.y < G.B + 22 && Math.abs(z.x - G.X(p.value)) < 20) h = "p"; else if (ax && z.y > ax.T - 12 && z.y < ax.B + 22 && z.x > ax.L - 10 && z.x < ax.R + 14) h = z.x > ax.R - 46 && Math.abs(z.y - ax.Y(mm.value)) < 16 ? "m" : "n";
      if (type === "move"){ c.cv.style.cursor = h === "m" ? "ns-resize" : h ? "ew-resize" : "default"; return; } st.wake = 9;
      if (type === "down" && h){ stop(); st.drag = h; st.sy = [st.xm, st.ym]; } if (type === "up") st.drag = "";
      if (st.drag && type !== "up"){ if (st.drag === "p"){ st.pw = D.clamp(Math.round(100 * (z.x - G.X(0)) / (G.X(1) - G.X(0))) / 100, 0.01, 0.99); cale(); st.pf = p.value; } else if (st.drag === "n"){ n.set(D.clamp(Math.round(ax.ix(z.x) / 10) * 10, 10, 3000)); cale(); st.nf = n.value; } else mm.set(D.clamp(Math.round(ax.iy(z.y) * 2) / 2, 1, 10)); }
      k.redraw(); });
    /* ---- dessin ---- */
    function perso(ctx, x, y, r, col){ var z = ctx.getTransform().a, key = col + r.toFixed(2) + z.toFixed(2) + D.dk(ctx), e = SP[key], q = r * 2.1; if (!e){ if (Object.keys(SP).length > 60) SP = {}; e = SP[key] = document.createElement("canvas"); e._night = ctx.canvas._night; e.width = Math.ceil(2 * q * z); e.height = Math.ceil(r * 4.4 * z); var g = e.getContext("2d"); g.scale(z, z); D.perso(g, q, r * 1.5, r, col, {nu: r < 1.9}); } ctx.drawImage(e, x - q, y - r * 1.5, e.width / z, e.height / z); }
    /* nombre de rangs qui donne les plus grands personnages ; la largeur d'une colonne reste exacte : la frontière tombe juste */
    function rangs(N, w, h){ var b = [1, 0], d, e; for (d = 1; d <= 60; d++){ e = Math.min(1.16 * w * d / N, h / d * 1.06, 62); if (e > b[1] + 0.01) b = [d, e]; } return b; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, N = on ? n.value : Math.max(10, Math.round(st.nf / 10) * 10), x = D.clamp(Math.round(st.pf * N), 1, N - 1), q = x / N, z = zq(), w = wald(q, N, z), wi = wilson(q, N, z), i, j, cible = mm.value, faible = N * Math.min(q, 1 - q) < 10 - 1e-9, out = w[0] < 0 || w[1] > 1;
      var Nv = n.value, pv = p.value, wv = wald(pv, Nv, z), wiv = wilson(pv, Nv, z), fv = Nv * Math.min(pv, 1 - pv) < 10 - 1e-9, xv = Math.round(pv * Nv);
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (fv) D.head(ctx, W, [["Wilson : de " + pc(wiv[0]) + " à " + pc(wiv[1]) + " %", D.GREEN]], [D.fx(Math.min(xv, Nv - xv), 0) + (pv < 0.5 ? " avec" : " sans") + " l'allergie, moins de 10 : ne te fie pas à Wald", "moins de 10 cas : ne te fie pas à Wald"]);
      else D.head(ctx, W, [[pc(pv) + " % ± " + pc(wv[2]) + " points", D.VI]], [D.fx(xv, 0) + " sur " + D.fx(Nv, 0) + ", niveau " + Math.round(lev.value * 100) + " % : entre " + pc(wv[0]) + " et " + pc(wv[1]) + " %", D.fx(xv, 0) + " sur " + D.fx(Nv, 0) + ", niveau " + Math.round(lev.value * 100) + " %"]);
      /* ---- les personnes interrogées, de 0 à 100 % ---- */
      var ya = 90, ha = 298, L = mob ? 36 : 48, R = W - L, T = ya + 54, hc = 134 + 34 * (1 - st.pl), B = T + hc, X = function(v){ return L + v * (R - L); }; G.X = X; G.T = T; G.B = B; D.card(ctx, 10, ya, W - 20, ha);
      D.T(ctx, D.fx(N, 0) + " personnes", 22, ya + 18, {s: mob ? 13 : 14, w: 800, a: "left"}); D.T(ctx, D.fx(x, 0) + (x > 1 ? " allergiques" : " allergique"), W - 22, ya + 18, {s: mob ? 13 : 14, w: 800, a: "right", c: D.RED});
      var rg = rangs(N, R - L, hc), ro2 = rg[0], cw = (R - L) * ro2 / N, ch = Math.min(hc / ro2, rg[1] * 1.15), r = rg[1] * 0.262, nb = st.ng > 0 ? Math.floor(N * (1 - st.ng)) : N, xb0 = X(Math.max(-0.07, q - w[2] * st.ic)), xb1 = X(Math.min(1.07, q + w[2] * st.ic));
      if (st.ic > 0) D.raw(ctx, function(){ var cv = D.nt(ctx, D.VI); ctx.fillStyle = D.rgba(cv, dk ? 0.3 : 0.17); ctx.fillRect(xb0, T - 8, xb1 - xb0, hc + 8); });
      for (i = 0; i < nb; i++){ j = Math.floor(i / ro2); var xx = L + (j + 0.5) * cw, yy = B - (i % ro2 + 0.5) * ch - r * 0.75; perso(ctx, xx, yy, r, i < x ? D.RED : D.TONS[TN[i]]); }
      D.raw(ctx, function(){ D.line(ctx, [[L, B + 3], [R, B + 3]], dk ? "#8a97aa" : "#5f6b7a", 1.8); }); for (i = 0; i <= 10; i++) D.line(ctx, [[X(i / 10), B + 3], [X(i / 10), B + (i % 2 ? 6 : 8)]], D.MUT, 1.3);
      var xp = X(q); for (i = 0; i <= 100; i += 20) D.T(ctx, i + " %", X(i / 100), B + 18, {s: 12.5, w: 600, c: D.MUT});
      /* bande et frontière */
      if (st.ic > 0){ [xb0, xb1].forEach(function(v){ D.line(ctx, [[v, T - 8], [v, B + 3]], D.VI, 2); }); }
      if (nb >= x || !on){ D.line(ctx, [[xp, T - 10], [xp, B + 3]], dk ? "#16243a" : "#ffffff", 5); D.line(ctx, [[xp, T - 10], [xp, B + 3]], D.RED, 3); D.dot(ctx, xp, T - 13, D.RED, 7); if (!on && !st.drag && st.T % 6 < 3) D.appel(ctx, xp, T - 13, 9, D.RED, st.T); var tp = "p̂ = " + pc(q) + " %", wp = D.tagW(ctx, tp, 14), dp = xp + 14 + wp < W - 14; D.tag(ctx, tp, dp ? xp + 13 : xp - 13, T - 15, {s: 14, c: D.RED, a: dp ? "left" : "right"}); }
      /* intervalles, sur la même échelle */
      function rangee(nom, v, y, col, al, mal){ if (al <= 0) return; var a = X(v[0]), b = X(v[1]), tx = nom + " : " + pc(v[0]) + " à " + pc(v[1]) + " %"; if (on && st.q) tx = nom + " : ?"; ctx.save(); ctx.globalAlpha = al; var a1 = X(q + (v[0] - q) * al), b1 = X(q + (v[1] - q) * al); D.barre(ctx, a1, b1, y, 16, W - 16, col, 6, 7); D.disc(ctx, xp, y, 4.6, D.RED); var wt = D.tw(ctx, tx, 14, 800), dr = Math.min(b, W - 16) + 14 + wt < W - 16; D.T(ctx, tx, dr ? Math.min(b, W - 16) + 14 : Math.max(a, 16) - 14 - wt > 14 ? Math.max(a, 16) - 14 : W / 2, dr || Math.max(a, 16) - 14 - wt > 14 ? y : y - 15, {s: 14, w: 800, c: col, a: dr ? "left" : Math.max(a, 16) - 14 - wt > 14 ? "right" : "center", halo: true}); ctx.restore(); }
      var y1 = B + 48, y2 = y1 + 34 * st.pl; D.raw(ctx, function(){ [0, 1].forEach(function(v){ D.line(ctx, [[X(v), B + 28], [X(v), y2 + 14]], dk ? "rgba(150,170,205,.5)" : "rgba(95,107,122,.45)", 1.6, [3, 3]); }); });
      if (out && st.ic >= 1 && !(on && st.q)){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(232,120,110,.22)" : "rgba(200,55,45,.12)"; if (w[0] < 0) ctx.fillRect(12, T - 8, L - 12, y2 + 14 - T + 8); if (w[1] > 1) ctx.fillRect(R, T - 8, W - 12 - R, y2 + 14 - T + 8); }); }
      rangee("Wald", w, y1, D.VI, st.ic); rangee("Wilson", wi, y2, D.GREEN, st.wi); if (on && st.wi <= 0 && st.ic > 0 && out && !st.q) D.T(ctx, "moins de 0 % : impossible", X(0) + 6, y2 - 4, {s: 13, w: 800, c: D.RED, a: "left"});
      /* ---- la marge selon n ---- */
      var yb = ya + ha + 8, hb = 610 - yb, ym = st.ym, xm = st.xm, sx = xm > 2200 ? 1000 : 500, sy = ym > 20 ? 10 : ym > 10 ? 4 : 2, xt = [], yt = []; D.card(ctx, 10, yb, W - 20, hb); for (i = 0; i * sx <= xm + 1; i++) xt.push(i * sx); for (i = 0; i * sy <= ym + 1e-6; i++) yt.push([i * sy, D.nz(i * sy, 0)]);
      var xn0 = 42 + N / xm * (W - 70), ax = D.plot(ctx, {L: 42, R: W - 28, T: yb + 32, B: 610 - 30, x0: 0, x1: xm, y0: 0, y1: ym, xt: xt.map(function(v){ var a = 42 + v / xm * (W - 70); return [v, st.ic > 0 && Math.abs(a - D.clamp(xn0, 50, W - 50)) < 50 ? null : D.fx(v, 0)]; }), yt: yt.map(function(v){ return !v[0] && st.ic > 0 && xn0 < 92 ? [0, null] : v; })}); G.ax = ax;
      D.seg(ctx, mob ? [["marge (points) ", D.VI], ["selon n", D.MUT]] : [["marge de Wald (en points) ", D.VI], ["selon n", D.MUT]], 22, yb + 17, 13.5);
      function courbe(f, col, lw, b, dash){ var P = [], v; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T - 6, ax.R - ax.L + 2, ax.B - ax.T + 6); ctx.clip(); for (v = 10; v <= b; v += v < 200 ? 5 : 20) P.push([ax.X(v), ax.Y(f(v))]); if (P.length > 1) D.line(ctx, P, col, lw, dash); ctx.restore(); }
      if (st.pc > 0){ courbe(function(v){ return 100 * z * Math.sqrt(0.25 / v); }, D.ORANGE, 2.6, 10 + (xm - 10) * st.pc, [8, 5]); ctx.save(); ctx.globalAlpha = st.pc; D.T(ctx, mob ? "pire cas p = 0,5" : "pire cas : p = 0,5", W - 22, yb + 17, {s: 13, w: 800, c: D.OTX, a: "right"}); ctx.restore(); }
      if (on && t > 12.5 && t < 18.7) courbe(function(v){ return 100 * z * Math.sqrt(0.2275 / v); }, "#9aa6b6", 2, xm, [6, 5]);
      courbe(function(v){ return 100 * z * Math.sqrt(q * (1 - q) / v); }, D.VI, 3.4, 10 + (xm - 10) * st.cb);
      if (st.ci > 0 && cible <= ym){ var yc = ax.Y(cible), r1 = requis(on ? 0.35 : q, cible), r2 = requis(0.5, cible); ctx.save(); ctx.globalAlpha = st.ci; D.line(ctx, [[ax.L, yc], [ax.R, yc]], D.GREEN, 2.2, [6, 4]); D.dot(ctx, ax.R - 10, yc, D.GREEN, 6.5); var tv = "visée : " + D.nz(cible, 1), pres = [q * (1 - q), st.pc > 0 ? 0.25 : 0].some(function(v){ return [0.8, 0.95].some(function(e){ var y = ax.Y(100 * z * Math.sqrt(v / (xm * e))); return y < yc + 1 && y > yc - 27; }); }); D.T(ctx, tv, pres ? (ax.X(N) < ax.L + 140 ? Math.max(ax.L + 64, ax.X(N) + 14) : ax.L + 64) : ax.R - 22, yc - 13, {s: 13.5, w: 800, c: D.GREEN, a: pres ? "left" : "right", halo: true});
        [[r1, D.VI, !on || t > 8.3 && t < 12.5], [r2, D.ORANGE, !on || t > 15]].forEach(function(v){ if (v[2] && v[0] <= xm && Math.abs(ax.X(v[0]) - ax.X(N)) > 6){ D.line(ctx, [[ax.X(v[0]), yc], [ax.X(v[0]), ax.B]], D.rgba(v[1], 0.6), 1.6, [4, 4]); D.disc(ctx, ax.X(v[0]), yc, 4.4, v[1]); } }); ctx.restore(); }
      if (st.ic > 0){ var xn = ax.X(N), yn = ax.Y(Math.min(100 * w[2], ym)), tn = "n = " + D.fx(N, 0), wn = D.tagW(ctx, tn, 13) / 2; D.line(ctx, [[xn, yn], [xn, ax.B]], D.rgba(D.VI, 0.6), 1.6, [4, 4]); D.dot(ctx, xn, yn, D.VI, 7.5); D.tag(ctx, tn, D.clamp(xn, 16 + wn, W - 16 - wn), ax.B + 11, {s: 13, c: D.VI}); }
      V.end();
      var qc = on && st.q; ro.set(0, qc ? "?" : "[" + pc(wv[0]) + " % ; " + pc(wv[1]) + " %]"); ro.set(1, qc || on && t < 23.4 ? "?" : "[" + pc(wiv[0]) + " % ; " + pc(wiv[1]) + " %]"); ro.set(2, qc ? "?" : "± " + D.nz(100 * wv[2], 2) + " pts"); ro.set(3, on && (t < 8.3 || t > 12) ? "?" : D.fx(requis(on ? 0.35 : pv, mm.value), 0)); ro.set(4, on && t < 15 ? "?" : D.fx(requis(0.5, mm.value), 0));
      if (on && t < 18.5) nt("Valeurs d'exemple. Chaque personnage est une personne interrogée ; en rouge, celles qui ont l'allergie. La bande violette montre ce que la frontière a d'incertain.");
      else if (fv) nt("n·p̂ = " + D.fx(xv, 0) + " et n·(1−p̂) = " + D.fx(Nv - xv, 0) + " : au moins un des deux est plus petit que 10, l'intervalle de Wald n'est pas fiable" + (wv[0] < 0 || wv[1] > 1 ? " (il dépasse [0 ; 1])" : "") + ". Préfère Wilson. Valeurs d'exemple.", "warn");
      else nt("n·p̂ = " + D.fx(xv, 0) + " et n·(1−p̂) = " + D.fx(Nv - xv, 0) + ", tous deux au moins égaux à 10 : l'approximation normale convient, les deux intervalles sont proches. Valeurs d'exemple.", "ok");
    }
    function cadre(){ var z = zq(), N = n.value, r2 = requis(0.5, mm.value), m = 100 * z * Math.sqrt(p.value * (1 - p.value) / N); return [N > 1400 || r2 > 1450 && mm.value < 2.7 ? 3000 : 1500, D.clamp(Math.max(1.15 * m, 1.25 * mm.value), 8, 40)]; }
    start(); k.draw(function(){ st.wake = 9; render(); });
    k.loop(function(){ var dt = tick(), e, f; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); st.xm = 1500; st.ym = D.clamp(115 * 1.96 * Math.sqrt(st.pf * (1 - st.pf) / st.nf), 8, 40); }
      else { e = Math.min(1, dt * 8); var dn = n.value - st.nf, dp = p.value - st.pf; st.nf = Math.abs(dn) < 5 ? n.value : st.nf + dn * e; st.pf = Math.abs(dp) < 0.002 ? p.value : st.pf + dp * e; if (!st.drag || st.drag === "p"){ f = cadre(); st.xm = Math.abs(f[0] - st.xm) < 2 ? f[0] : st.xm + (f[0] - st.xm) * e; st.ym = Math.abs(f[1] - st.ym) < 0.02 ? f[1] : st.ym + (f[1] - st.ym) * e; if (st.xm !== f[0] || st.ym !== f[1]) st.wake = Math.max(st.wake, 0.5); } if (dn || dp) st.wake = Math.max(st.wake, 0.5); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c06-ic-proportion-sondage> */

/* <v8 us-c06-student-contre-normale> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : la même coupe ± 1,96 laisse plus d'aire dehors avec Student ; on écarte les bornes jusqu'à retrouver 5 % : c'est t ; une loupe suit la queue, les deux intervalles sont alignés sous l'axe */
var TQ = {}, NMX = 101, r2 = function(v){ return D.fx(v, 2); };
function tq(p, v){ var q = p + "|" + Math.round(v * 1e4); return TQ[q] || (TQ[q] = ST.tppf(p, v)); }
SFA.sim({
  id: "us-c06-student-contre-normale", ch: "c06", tag: "Classique",
  titre: "Student contre normale : l'effet des petits effectifs",
  resume: "Six patients : si tu gardes 1,96, l'intervalle rate μ 10,7 % du temps au lieu de 5 %. Écarte les bornes jusqu'à t = 2,57.",
  but: "Glisse la borne bleue : l'aire rouge est ce qui reste dehors. Pour la ramener à 5 %, il faut reculer jusqu'à t, plus loin que z. Glisse la petite loupe sur la queue : c'est là que Student diffère de la normale. Puis change ν = n − 1.",
  aRetenir: "ν = n − 1 pour une moyenne. t<sub>0,975</sub> = 12,71 pour ν = 1, 2,26 pour ν = 9, 2,04 pour ν = 30, tend vers 1,96. Pour n ≥ 30, la différence entre t et z est faible, mais elle existe.",
  piege: "Utiliser z (1,96) avec s estimé sur un petit échantillon sous-estime la marge d'erreur.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 26.5;
    var df = k.slider("Degrés de liberté ν", 1, 100, 1, 5, "", function(){ stop(); st.libre = 0; }), lev = k.seg("Niveau", [[0.90, "90 %"], [0.95, "95 %"], [0.99, "99 %"]], 0.95, function(){ stop(); st.libre = 0; });
    k.button("Bornes à ± z", function(){ stop(); st.libre = 1; st.cut = ST.nppf((1 + lev.value) / 2); }, true); k.button("Bornes à ± t", function(){ stop(); st.libre = 0; });
    var demo = D.demo(k, start), ro = k.readouts(["t critique", "z critique", "t / z", "Largeur supplémentaire"]), nt = D.note(k);
    var st = {nu: 5, cut: 2.57, hx: 6, mix: 1, dz: 1, lp: 1, xs: 3.4, libre: 0, T: 0, wake: 7, drag: "", zn: 1, r1: 1, r2: 1};
    function vals(){ var p = (1 + lev.value) / 2, v = df.value, o = {p: p, v: v, n: v + 1, z: ST.nppf(p)}; o.t = tq(p, v); o.a = 100 * (1 - lev.value); o.err = 200 * (1 - ST.tcdf(o.z, v)); o.pl = 100 * (o.t / o.z - 1); return o; }
    function hx(t){ return D.clamp(1.13 * t, 6, 15); }
    function stop(){ demo.stop(); st.mix = st.dz = st.lp = st.zn = st.r1 = st.r2 = 1; }
    function start(){ lev.set(0.95); st.libre = 0; st.xs = 3.4; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function nut(t){ if (t < 14.6) return 5; if (t < 19.2) return D.lerp(5, 1, D.u(t, 14.6, 16)); return Math.exp(D.lerp(0, Math.log(30), D.u(t, 19.2, 22))); }
    function drive(t){ var v = nut(t), z = ST.nppf(0.975); st.nu = v; df.set(Math.round(v)); st.dz = D.ease(D.u(t, 0.1, 1.5)); st.zn = D.u(t, 1.6, 2.2); st.mix = D.ease(D.u(t, 4.1, 5.4)); st.lp = D.ease(D.u(t, 4.9, 5.5)); st.r1 = D.u(t, 6.7, 7.1); st.r2 = D.u(t, 11.2, 11.6);
      var tt = tq(0.975, v); st.cut = t < 14.6 ? D.lerp(z, tt, D.ease(D.u(t, 9.3, 11.1))) : tt; st.hx = hx(tt); }
    function titre(t, o){ return D.titre(t, [[0, "6 patients : 1,96 suffit ?", ["intervalle à 95 % : z de la loi normale, ou t de Student ?", "z de la normale ou t de Student ?"]],
        [1.6, "Loi normale : 5 % dehors", ["au-delà de ± 1,96 ; valable si tu connais σ", "au-delà de ± 1,96, si σ est connu"]],
        [4, [["Student : queues plus épaisses", D.BLUE]], ["6 patients : σ est remplacé par s, estimé, donc incertain", "σ est remplacé par s, estimé"]],
        [6.7, [["Avec 1,96 : 10,7 % dehors", D.RED]], ["deux fois plus d'intervalles ratés que prévu", "deux fois plus d'IC ratés que prévu"]],
        [9.2, "On écarte les bornes", ["jusqu'à ce qu'il ne reste que 5 % dehors"]],
        [11.2, [["Il faut ± 2,57, pas 1,96", D.BLUE]], ["n = 6, donc ν = 5 : l'intervalle est 31 % plus large", "n = 6, ν = 5 : 31 % plus large"]],
        [14.5, "Et avec 2 patients ?", ["on retire des patients : s est de moins en moins sûr", "s est de moins en moins sûr"]],
        [16.1, [["2 patients : t = 12,71", D.RED]], ["l'intervalle est 6,5 fois plus large qu'avec 1,96", "6,5 fois plus large qu'avec 1,96"]],
        [19.1, "On ajoute des patients", ["les queues s'affinent, les bornes reviennent", "les queues s'affinent"]],
        [22.1, [["31 patients : t = 2,04", D.GREEN]], ["Student se rapproche de la normale : t tend vers 1,96", "Student tend vers la normale"]]]); }
    /* ---- gestes : bornes et loupe ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = ""; if (G.X){ var xa = G.X(st.cut), d1 = Math.min(Math.abs(p.x - xa), Math.abs(p.x - G.X(-st.cut))), ok1 = d1 < 20 && p.y > G.B - 70 && p.y < G.yb + 16, d2 = Math.hypot(p.x - G.src[0], p.y - G.src[1]); g = d2 < G.src[2] + 5 && (!ok1 || d2 < Math.hypot(p.x - xa, p.y - G.B)) ? "loupe" : ok1 ? "cut" : ""; }
      if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : "default"; return; }
      if (type === "down" && g){ if (g === "cut" && demo.on) st.libre = 1; stop(); st.drag = g; st.sg = p.x < G.X(0) ? -1 : 1; }
      if (type === "drag" && st.drag === "cut"){ var o = vals(), v = D.clamp(st.sg * G.X.inv(p.x), 0.3, st.hx * 0.97); if (Math.abs(v - o.t) < 0.05) v = o.t; else if (Math.abs(v - o.z) < 0.05) v = o.z; else v = Math.round(v * 100) / 100; st.cut = v; st.libre = v === o.t ? 0 : 1; }
      if (type === "drag" && st.drag === "loupe") st.xs = D.clamp(G.X.inv(p.x), 0, st.hx - 0.7);
      if (type === "up") st.drag = ""; k.redraw(); });
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, o = vals(), i, h, x;
      if (!on){ st.nu = o.v; if (!st.libre) st.cut = o.t; }
      var HX = st.hx, L = 22, R = W - 22, mx = W / 2, T = 152, B = 396, X = function(v){ return mx + v / HX * (R - L) / 2; }, Y = function(v){ return B - v / 0.415 * (B - T); }; X.inv = function(p){ return (p - mx) / (R - L) * 2 * HX; }; G.X = X; G.B = B;
      var nu = st.nu, nz = ST.npdf, ft = function(v){ return st.mix >= 1 ? ST.tpdf(v, nu) : D.lerp(nz(v), ST.tpdf(v, nu), st.mix); }, cut = st.cut, CR = D.RED;
      /* ---- bandeau ---- */
      var de = 200 * (1 - ST.tcdf(cut, o.v)), q = D.fx(100 * lev.value, 0), lar = o.pl >= 199.5 ? D.fx(o.t / o.z, 1) + " fois" : D.fx(o.pl, o.pl < 9.95 ? 1 : 0) + " %";
      if (on){ h = titre(t, o); D.head(ctx, W, h[1], h[2]); }
      else if (!st.libre) D.head(ctx, W, [["n = " + o.n + " : t = ", D.INK], [r2(o.t), D.BLUE], [mob ? "" : ", pas " + r2(o.z), D.INK]], ["il reste " + D.fx(o.a, 0) + " % dehors ; intervalle " + lar + " plus large qu'avec z", "intervalle " + lar + " plus large qu'avec z"]);
      else D.head(ctx, W, [["± " + r2(cut) + " : ", D.INK], [D.fx(de, 1) + " % dehors", CR]], de > o.a ? ["trop : écarte jusqu'à t = " + r2(o.t) + " pour laisser " + D.fx(o.a, 0) + " % dehors", "écarte jusqu'à t = " + r2(o.t) + " pour " + D.fx(o.a, 0) + " %"] : ["plus large que nécessaire : t = " + r2(o.t) + " suffit pour " + D.fx(o.a, 0) + " % dehors", "plus large que nécessaire : t = " + r2(o.t)]);
      D.card(ctx, 10, 90, W - 20, 520);
      /* ---- patients ---- */
      var r = mob ? 5.2 : 6.2, pas = r * 4, tx = "n = " + o.n + ", ν = " + o.v, xt = 24 + D.tw(ctx, tx, 15, 800) + 14, mxp = Math.floor((R - xt) / pas), np = Math.min(o.n, o.n > mxp ? mxp - 2 : mxp); D.T(ctx, tx, 24, 113, {s: 15, w: 800, a: "left"}); for (i = 0; i < np; i++) D.perso(ctx, xt + (i + 0.5) * pas, 108, r, D.TONS[i % 4]); if (np < o.n) D.T(ctx, "+ " + (o.n - np), xt + np * pas + 5, 114, {s: 14, w: 800, c: D.MUT, a: "left"});
      /* ---- courbes ---- */
      function courbe(f, a, b, N){ var P = []; for (var j = 0; j <= N; j++){ var v = a + (b - a) * j / N; P.push([X(v), Y(f(v))]); } return P; }
      function aire(f, a, b, N, col){ if (b <= a) return; var P = courbe(f, a, b, N); ctx.beginPath(); ctx.moveTo(X(a), B); P.forEach(function(z){ ctx.lineTo(z[0], z[1]); }); ctx.lineTo(X(b), B); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      function scene(w1, al){ var e = HX * 1.03; D.raw(ctx, function(){ var bl = D.nt(ctx, D.BLUE), rd = D.nt(ctx, CR); aire(ft, -Math.min(cut, e) , Math.min(cut, e), 90, D.lin(ctx, 0, T, 0, B, [[0, D.rgba(bl, 0.26)], [1, D.rgba(bl, 0.07)]])); if (st.zn > 0 && cut < e){ aire(ft, -e, -cut, 40, D.rgba(rd, 0.72 * st.zn)); aire(ft, cut, e, 40, D.rgba(rd, 0.72 * st.zn)); } });
        D.line(ctx, courbe(nz, -e, e, 130), D.MUT, 2.2 * w1, al ? null : [7, 5]); if (st.mix > 0) D.line(ctx, courbe(ft, -e, e, 130), D.BLUE, 3.2 * w1); }
      ctx.save(); ctx.beginPath(); ctx.rect(L - 8, T - 8, (R - L + 16) * st.dz, B - T + 9); ctx.clip(); scene(1, st.mix <= 0); ctx.restore();
      D.raw(ctx, function(){ D.line(ctx, [[L - 6, B], [R + 6, B]], dk ? "#8a97aa" : "#5f6b7a", 1.6); });
      var ps = HX > 9 ? 4 : mob || HX > 6.5 ? 2 : 1; for (x = -Math.floor(HX / ps) * ps; x <= HX; x += ps){ D.raw(ctx, function(){ D.line(ctx, [[X(x), B], [X(x), B + 5]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); if (st.zn <= 0 || Math.min(Math.abs(Math.abs(X(x) - mx) - (X(cut) - mx)), Math.abs(Math.abs(X(x) - mx) - (X(o.z) - mx))) > 11) D.T(ctx, D.fx(x, 0), X(x), B + 17, {s: 12.5, w: 700, c: D.MUT}); }
      /* légende à gauche : aire restée dehors */
      var po = on ? t < 4 ? o.a : t < 6.7 ? null : t < 9.2 ? o.err : t < 11.2 ? 200 * (1 - ST.tcdf(cut, 5)) : o.a : st.libre ? de : o.a, yl = T + 8; if (st.mix > 0) D.T(ctx, "Student", 24, yl, {s: 14, w: 800, c: D.BLUE, a: "left"}); D.T(ctx, "normale", 24, yl + (st.mix > 0 ? 18 : 0), {s: 14, w: 800, c: D.MUT, a: "left"});
      if (st.zn > 0 && po !== null){ ctx.save(); ctx.globalAlpha = st.zn; D.T(ctx, D.fx(po, 1) + "\u00a0%", 24, yl + 54, {s: mob ? 25 : 32, w: 800, c: CR, a: "left"}); D.T(ctx, on && t < 4 ? "dehors (normale)" : "dehors", 24, yl + (mob ? 76 : 82), {s: 13.5, w: 700, c: CR, a: "left"}); ctx.restore(); }
      /* ---- loupe ---- */
      var rl = mob ? 53 : 78, lx = R - rl - 2, ly = T + rl + 2, mg = 4, rs = rl / mg, sx = X(st.xs), sy = B - rs * 0.72; G.src = [sx, sy, rs];
      if (st.lp > 0){ ctx.save(); ctx.globalAlpha = st.lp; var dx = lx - sx, dy = ly - sy, dl = Math.hypot(dx, dy), ux = -dy / dl, uy = dx / dl; D.line(ctx, [[sx + ux * rs, sy + uy * rs], [lx + ux * rl, ly + uy * rl]], D.MUT, 1, [3, 3]); D.line(ctx, [[sx - ux * rs, sy - uy * rs], [lx - ux * rl, ly - uy * rl]], D.MUT, 1, [3, 3]);
        ctx.save(); D.raw(ctx, function(){ if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; } D.disc(ctx, lx, ly, rl, dk ? "#1a2a44" : "#ffffff"); }); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, rl, 0, 6.2832); ctx.clip(); ctx.translate(lx, ly); ctx.scale(mg, mg); ctx.translate(-sx, -sy); scene(1 / 1.35, true); D.raw(ctx, function(){ D.line(ctx, [[L - 60, B], [R + 60, B]], dk ? "#8a97aa" : "#5f6b7a", 0.5); }); ctx.restore();
        D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#9fb0c9" : "#43546c"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(lx, ly, rl, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(lx, ly, rl - 0.5, 3.5, 4.6); ctx.stroke(); });
        ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, sy, rs, 0, 6.2832); ctx.stroke(); if (!on && !st.drag) D.appel(ctx, sx, sy, rs, D.INK, st.T + 0.6);
        var ra = ST.tpdf(st.xs, nu) / nz(st.xs), rt = ra < 9.95 ? D.fx(ra, 1) : ra < 999 ? D.fx(ra, 0) : "plus de 1\u202f000"; if (st.mix >= 1) D.T(ctx, ra < 1.05 && ra > 0.95 ? "même hauteur" : ra > 1 ? rt + " fois plus haut" : "un peu plus bas", lx, ly + rl + 15, {s: mob ? 12.6 : 14, w: 800, c: D.BLUE, halo: true}); ctx.restore(); }
      /* ---- bornes, et les deux intervalles alignés sous l'axe ---- */
      var y1 = B + 62, y2 = B + 112; G.yb = y2; ctx.save(); ctx.globalAlpha = st.zn;
      [-1, 1].forEach(function(s){ D.line(ctx, [[X(s * o.z), B - 40], [X(s * o.z), y1]], D.MUT, 1.5, [4, 4]); if (cut < HX) D.line(ctx, [[X(s * cut), B - 62], [X(s * cut), y2]], D.BLUE, 2.2); });
      D.barre(ctx, X(-o.z), X(o.z), y1, L - 4, R + 4, D.MUT, 6, 8); D.T(ctx, D.pick(ctx, ["avec z : ± " + r2(o.z) + " s/√n", "z : ± " + r2(o.z) + " s/√n", "z : ± " + r2(o.z), "± " + r2(o.z)], 13.5, 800, 2 * (X(o.z) - mx) - 8), mx, y1 - 17, {s: 13.5, w: 800, c: D.MUT, halo: true, hw: 6});
      if (cut > o.z){ D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, D.ORANGE), dk ? 0.35 : 0.3); [-1, 1].forEach(function(s){ var a = D.clamp(X(s * o.z), L - 4, R + 4), b = D.clamp(X(s * cut), L - 4, R + 4); ctx.fillRect(Math.min(a, b), y2 - 11, Math.abs(b - a), 22); }); }); }
      if (!on || t >= 9.2){ D.barre(ctx, X(-cut), X(cut), y2, L - 4, R + 4, D.BLUE, 7, 9); var est = on ? t > 11.1 : Math.abs(cut - o.t) < 0.006, vb = r2(on && t > 14.5 ? o.t : cut); D.T(ctx, D.pick(ctx, est ? ["avec t : ± " + vb + " s/√n", "t : ± " + vb + " s/√n", "t : ± " + vb] : ["tes bornes : ± " + vb + " s/√n", "bornes : ± " + vb, "± " + vb], 14.5, 800, cut < HX ? Math.max(60, 2 * (X(cut) - mx) - 8) : W - 80), mx, y2 - 18, {s: 14.5, w: 800, c: D.BLUE, halo: true, hw: 6}); }
      if (cut < HX){ [-1, 1].forEach(function(s){ if (!on && !st.drag) D.appel(ctx, X(s * cut), B, 8, D.BLUE, st.T); D.dot(ctx, X(s * cut), B, D.BLUE, 7.5); }); } ctx.restore();
      /* ---- deux bilans ---- */
      var yc = B + 138, hc = 66, wc = (W - 20 - 20 - 8) / 2, tr = on && t > 14.5 && t < 16.1, C = [["si tu gardes " + r2(o.z) + " : IC ratés", "garder " + r2(o.z) + " : IC ratés", st.r1 > 0 && !tr ? D.fx(o.err, 1) + "\u00a0%" : "?", CR], ["si tu passes à t : largeur", "passer à t : largeur", st.r2 > 0 && !tr ? (o.pl >= 199.5 ? "× " + D.fx(o.t / o.z, 1) : "+ " + D.fx(o.pl, o.pl < 9.95 ? 1 : 0) + "\u00a0%") : "?", D.BLUE]];
      C.forEach(function(z, j){ var xx = 20 + j * (wc + 8); D.raw(ctx, function(){ D.rr(ctx, xx, yc, wc, hc, 10); ctx.fillStyle = dk ? "#1f3150" : j ? "#e9f0f9" : "#fbeeec"; ctx.fill(); }); D.fit(ctx, [z[0], z[1]], xx + wc / 2, yc + 18, wc - 12, {s: 13.5, w: 700, c: D.INK}); D.T(ctx, z[2], xx + wc / 2, yc + 44, {s: 25, w: 800, c: z[2] === "?" ? D.MUT : z[3]}); });
      V.end();
      var vt = !on || t >= 11.2 && !tr; ro.set(0, vt ? D.fx(o.t, 3) : "?"); ro.set(1, D.fx(o.z, 3)); ro.set(2, vt ? D.fx(o.t / o.z, 3) : "?"); ro.set(3, vt ? "+ " + D.fx(o.pl, 1) + " %" : "?");
      if (on && t < 6.7) nt("Les bornes s'expriment en erreurs standard s/√n autour de la moyenne. Avec σ connu, la loi normale convient ; avec s estimé sur n patients, c'est la loi de Student à ν = n − 1 degrés de liberté.");
      else if (on && t < 11.2) nt("Avec ν = 5, l'aire de Student au-delà de ± 1,96 vaut 10,7 % : un intervalle à « 95 % » fait avec z ne contient μ que 89,3 % du temps.", "warn");
      else if (!on && st.libre) nt("Bornes à ± " + r2(cut) + " : l'intervalle contient μ " + D.fx(100 - de, 1) + " % du temps à la longue. " + (Math.abs(cut - o.z) < 1e-6 ? "C'est ce qui arrive si tu prends z avec s estimé sur " + o.n + " patients." : "Le niveau " + q + " % demande t = " + r2(o.t) + "."), "warn");
      else if (tr) nt("Moins de patients : l'écart-type s est moins bien estimé, les queues de Student s'épaississent.");
      else nt("n = " + o.n + ", ν = " + o.v + ", niveau " + q + " % : t ≈ " + D.fx(o.t, 3) + " et z ≈ " + D.fx(o.z, 3) + ". Avec z, l'intervalle ne contient μ que " + D.fx(100 - o.err, 1) + " % du temps (population normale, s estimé)." + (o.v >= 29 ? " L'écart est faible, mais il existe." : ""), o.v >= 29 ? "ok" : "");
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var e = hx(vals().t) - st.hx; if (Math.abs(e) > 0.01){ st.hx += e * Math.min(1, dt * 7); st.wake = Math.max(st.wake, 1); } else st.hx += e; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c06-student-contre-normale> */

/* <v8 us-c06-interpretation-ic> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : « 95 % de quoi ? » ; un intervalle observé fixe ; 300 moyennes d'études, puis 300 patients, tombent sur son axe ; enfin 40 études donnent chacune leur propre intervalle */
var MU = 120, SIG = 15, NB = 300, NI = 40, f1 = function(v){ return D.fx(v, 1); }, f0 = function(v){ return D.fx(v, 0) + "\u00a0%"; };
SFA.sim({
  id: "us-c06-interpretation-ic", ch: "c06", tag: "Original · piège d'interprétation",
  titre: "Que signifie vraiment « 95 % » ?",
  resume: "Un intervalle à 95 % : 95 % de quoi ? Des moyennes, des patients ou des intervalles ? On les fait pleuvoir sur l'axe et on compte.",
  but: "Une étude (σ connu = 15 mmHg, μ = 120 mmHg) donne un intervalle de confiance. Regarde ce qui tombe dedans : 300 moyennes d'études refaites, puis 300 patients. Glisse l'intervalle bleu : sa réussite change. Clique les cases du bas pour changer de question.",
  aRetenir: "95 % décrit la procédure : à la longue, 95 % des intervalles contiennent μ. Ce n'est pas la probabilité que cet intervalle-ci contienne μ. Les moyennes d'une étude répétée retombent dans l'intervalle environ 83 % du temps en moyenne.",
  piege: "« 95 % des patients ont une valeur dans l'IC » est faux : l'IC concerne la moyenne, pas les individus. Il est bien plus étroit que l'étendue des valeurs individuelles.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 20.5, M = ["moy", "pat", "ic"], SP = {};
    var n = k.slider("Taille n", 5, 200, 1, 25, "", function(){ stop(); neuf(); }), lev = k.seg("Niveau", [[0.90, "90 %"], [0.95, "95 %"], [0.99, "99 %"]], 0.95, function(){ stop(); });
    var mode = k.seg("Ce qui tombe", [["moy", "moyennes"], ["pat", "patients"], ["ic", "intervalles"]], "moy", function(){ stop(); st.p = 0; });
    var st = {seed: 3, d: 0, p: 9, hr: 13, al: 1, bar: 1, T: 0, wake: 7, drag: 0, z: [], y: []};
    k.button("Nouvelle étude", function(){ stop(); st.seed++; neuf(); st.p = 0; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Intervalle observé", "Vraie moyenne dans l'intervalle ?", "Moyennes répétées dans l'intervalle", "Individus dans l'intervalle"]), nt = D.note(k);
    function neuf(){ var i, r = ST.rng(st.seed * 104729 + n.value), s = 0; for (i = 0; i < n.value; i++) s += MU + SIG * ST.randn(r); st.m0 = s / n.value; st.d = 0; r = ST.rng((st.seed + 911) * 31 + 5); for (i = 0; i < NB; i++) st.z[i] = ST.randn(r); for (i = 0; i < NB; i++) st.y[i] = ST.randn(r); }
    function calc(){ var o = {n: n.value, se: SIG / Math.sqrt(n.value), z: ST.nppf((1 + lev.value) / 2)}, i, a = 0, b = 0, q = 0; o.h = o.z * o.se; o.m = st.m0 + st.d; o.lo = o.m - o.h; o.hi = o.m + o.h; o.ok = o.lo <= MU && MU <= o.hi;
      for (i = 0; i < NB; i++){ if (dans(o, MU + o.se * st.z[i])) a++; if (dans(o, MU + SIG * st.y[i])) b++; if (i < NI && Math.abs(st.z[i]) <= o.z) q++; }
      o.a = a; o.b = b; o.q = q; o.ta = 100 * (ST.ncdf((o.hi - MU) / o.se) - ST.ncdf((o.lo - MU) / o.se)); o.tb = 100 * (ST.ncdf((o.hi - MU) / SIG) - ST.ncdf((o.lo - MU) / SIG)); o.hr = {moy: 4.3 * o.se, pat: 3.45 * SIG, ic: (o.z + 2.95) * o.se}; return o; }
    function dans(o, v){ return v >= o.lo && v <= o.hi; }
    function stop(){ if (demo.on) st.p = 9; demo.stop(); st.al = st.bar = 1; }
    function start(){ st.seed = 3; n.set(25); lev.set(0.95); mode.set("moy"); neuf(); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var o = calc(), h = o.hr, L = function(a, b, u){ return Math.exp(D.lerp(Math.log(a), Math.log(b), D.ease(u))); };
      st.bar = D.ease(D.u(t, 0.1, 0.9)); mode.set(t < 6.9 ? "moy" : t < 11.5 ? "pat" : "ic");
      st.hr = t < 9 ? L(h.moy, h.pat, D.u(t, 6.8, 7.5)) : L(h.pat, h.ic, D.u(t, 11.4, 12)); st.al = t < 6.9 ? 1 - D.u(t, 6.5, 6.9) : t < 11.5 ? 1 - D.u(t, 11.1, 11.5) : 1;
      st.p = t < 6.9 ? D.u(t, 1.3, 4.1) : t < 11.5 ? D.u(t, 7.4, 9) : D.u(t, 11.9, 13.9); }
    function titre(t, o){ var nn = ["une étude de 25 patients donne cet intervalle", "une étude, 25 patients, cet intervalle"]; return D.titre(t, [[0, "IC à 95 % : 95 % de quoi ?", nn],
        [1.5, "Des moyennes ?", ["on refait l'étude 300 fois ; une bille = une moyenne", "300 études : une bille = une moyenne"]],
        [4.1, [["Non : " + f0(o.a / 3) + " des moyennes", D.RED]], ["l'intervalle n'est pas centré sur μ : il en rate un quart", "pas centré sur μ, il en rate un quart"]],
        [6.7, "Des patients, alors ?", ["même intervalle, axe élargi ; une bille = un patient", "axe élargi : une bille = un patient"]],
        [9, [["Non : " + f0(o.b / 3) + " des patients", D.RED]], ["l'IC encadre la moyenne μ, pas les individus", "l'IC vise μ, pas les individus"]],
        [11.4, "Des intervalles ?", ["40 études : chacune donne son propre intervalle", "40 études, chacune son intervalle"]],
        [13.9, [["Oui : 95 % des intervalles", D.GREEN]], [o.q + " sur " + NI + " contiennent μ : c'est la méthode qui réussit", o.q + " sur " + NI + " contiennent μ"]],
        [17.6, "Et ton intervalle à toi ?", ["il contient μ ou non : plus rien n'y est au hasard", "il contient μ ou non : c'est fait"]]]); }
    /* ---- gestes : l'intervalle se glisse, les cases se cliquent ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), h = G.X && p.y > 118 && p.y < 156 && p.x > G.X(G.o.lo) - 12 && p.x < G.X(G.o.hi) + 12, g = -1; (G.ca || []).forEach(function(r, i){ if (D.inBox(r, p)) g = i; });
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : g >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ stop(); st.drag = 1; st.off = G.o.m - G.X.inv(p.x); } else if (g >= 0){ stop(); mode.set(M[g]); st.p = 0; } }
      if (type === "drag" && st.drag){ var v = D.clamp(G.X.inv(p.x) + st.off, MU - 3.6 * G.o.se, MU + 3.6 * G.o.se); if (Math.abs(v - MU) < 0.06 * G.o.se) v = MU; st.d = v - st.m0; }
      if (type === "up") st.drag = 0; k.redraw(); });
    /* bille dessinée une fois, puis copiée */
    function bille(ctx, x, y, r, col){ var dk = D.dk(ctx), key = col + dk + r.toFixed(2), e = SP[key]; if (!e){ var q = Math.ceil(r * 3) + 2, cv = document.createElement("canvas"), g, cn = D.nt(ctx, col); cv.width = cv.height = 2 * q; g = cv.getContext("2d"); g.beginPath(); g.arc(q, q, r * 3 - 0.9, 0, 6.2832); g.fillStyle = D.rad(g, q - r, q - r * 1.1, 0, r * 4.2, [[0, D.shade(cn, 0.55)], [0.4, cn], [1, D.shade(cn, -0.35)]]); g.fill(); e = SP[key] = {cv: cv, q: q / 3}; } ctx.drawImage(e.cv, x - e.q, y - e.q, 2 * e.q, 2 * e.q); }
    function chute(i, N, p){ var a = Math.pow(i / N, 0.62) * 0.8; return D.u(p, a, a + 0.2); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, o = calc(), md = mode.value, i, h, ic = md === "ic"; G.o = o;
      if (!on){ var tg = o.hr[md]; st.hr = Math.abs(Math.log(tg / st.hr)) < 0.01 ? tg : st.hr; }
      /* ---- scène ---- */
      var y0 = 90, yb = 134, B = 464, L = 24, R = W - 24, X = function(v){ return (L + R) / 2 + (v - MU) / st.hr * (R - L) / 2; }; X.inv = function(z){ return MU + (z - (L + R) / 2) / (R - L) * 2 * st.hr; }; G.X = X; D.card(ctx, 10, y0, W - 20, 424);
      var xa = X(D.lerp(o.m, o.lo, st.bar)), xb = X(D.lerp(o.m, o.hi, st.bar)), cb = on ? (t < 17.6 ? D.BLUE : D.GREEN) : !ic ? D.BLUE : o.ok ? D.GREEN : D.RED;
      D.fit(ctx, ["intervalle de confiance à " + D.fx(100 * lev.value, 0) + " % de ton étude (n = " + o.n + ")", "IC à " + D.fx(100 * lev.value, 0) + " % de ton étude (n = " + o.n + ")"], W / 2, y0 + 18, W - 44, {s: 14, w: 800, c: D.BLUE});
      if (!ic){ ctx.save(); ctx.beginPath(); ctx.rect(L - 8, yb, R - L + 16, B - yb); ctx.clip(); ctx.globalAlpha = st.bar; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yb, 0, B, dk ? [[0, "rgba(90,160,240,.30)"], [1, "rgba(90,160,240,.13)"]] : [[0, "rgba(26,95,168,.24)"], [1, "rgba(26,95,168,.09)"]]); ctx.fillRect(xa, yb, xb - xa, B - yb); }); D.line(ctx, [[xa, yb], [xa, B]], D.BLUE, 1.4, [4, 4]); D.line(ctx, [[xb, yb], [xb, B]], D.BLUE, 1.4, [4, 4]); ctx.restore(); }
      /* axe */
      D.raw(ctx, function(){ D.line(ctx, [[L - 6, B], [R + 6, B]], dk ? "#8a97aa" : "#5f6b7a", 1.6); });
      var ps = D.nice(2 * st.hr / (mob ? 7 : 8)), v, xm = X(MU), wm = D.tagW(ctx, "μ = 120", 13.5) / 2 + 4; for (v = Math.ceil((MU - st.hr) / ps) * ps; v <= MU + st.hr + 1e-6; v += ps){ var xv = X(v), lv = D.nz(v, 1), lw = D.tw(ctx, lv, 12.5, 700) / 2; D.raw(ctx, function(){ D.line(ctx, [[xv, B], [xv, B + 5]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); if (Math.abs(xv - xm) > wm + lw && xv - lw > 16 && xv + lw < W - 16) D.T(ctx, lv, xv, B + 15, {s: 12.5, w: 700, c: D.MUT}); }
      D.fit(ctx, md === "pat" ? ["pression systolique d'un patient (mmHg)", "pression d'un patient (mmHg)"] : ["pression systolique moyenne d'une étude (mmHg)", "pression moyenne d'une étude (mmHg)"], W / 2, B + 36, W - 44, {s: 13, w: 700, c: D.MUT});
      D.line(ctx, [[xm, yb + (ic ? 46 : 12)], [xm, B]], D.INK, ic ? 2.4 : 1.6, ic ? null : [6, 4]);
      var nb = 0, okc = 0, u;
      if (!ic){ /* billes : colonnes calées sur les bornes de l'intervalle de départ */
        var T0 = o.hr[md], data = md === "moy" ? st.z : st.y, sg = md === "moy" ? o.se : SIG, l0 = st.m0 - o.h, bw = 2 * o.h / Math.max(1, Math.round(2 * o.h / (2 * T0 / 42))), col = {}, pos = [], mx = 1; if (2 * o.h < 1.2 * T0 / 42) bw = 2 * o.h;
        if (bw < 2 * T0 / 60) bw = 2 * T0 / 42; for (i = 0; i < NB; i++){ v = MU + sg * data[i]; var j = Math.floor((v - l0) / bw); col[j] = col[j] || 0; pos[i] = [l0 + (j + 0.5) * bw, col[j]++, dans(o, v)]; mx = Math.max(mx, col[j]); }
        var dia = Math.min(bw / (2 * T0) * (R - L), (B - yb - 44) / mx), ct = 0; ctx.save(); ctx.globalAlpha = st.al; for (i = 0; i < NB; i++){ u = chute(i, NB, st.p); if (u <= 0) continue; var yf = B - (pos[i][1] + 0.5) * dia - 1; bille(ctx, X(pos[i][0]), D.lerp(yb + 16, yf, u * u), dia / 2 - 0.25, pos[i][2] ? D.BLUE : "#a3afbf"); if (u >= 1){ nb++; if (pos[i][2]) ct++; } } ctx.restore(); okc = ct;
        if (nb > 0){ var g = o.m >= MU, xt = g ? 24 : W - 24, al = g ? "left" : "right"; ctx.save(); ctx.globalAlpha = st.al; if (nb === NB) D.T(ctx, f0(100 * ct / nb), xt, yb + 42, {s: mob ? 30 : 40, w: 800, c: D.BLUE, a: al, halo: true}); D.T(ctx, ct + " sur " + nb, xt, yb + (mob ? 68 : 74), {s: mob ? 14.5 : 17, w: 800, c: D.INK, a: al, halo: true}); D.T(ctx, "dans l'IC", xt, yb + (mob ? 87 : 95), {s: mob ? 13.5 : 15, w: 700, c: D.MUT, a: al, halo: true}); ctx.restore(); } }
      else { var yt = yb + 46, ph = (B - 4 - yt) / NI, ca; for (i = 0; i < NI; i++){ u = chute(i, NI, st.p); if (u <= 0) continue; var mi = MU + o.se * st.z[i], bon = Math.abs(st.z[i]) <= o.z, yy = D.lerp(yt, B - 4 - (i + 0.5) * ph, u * u), cc = bon ? D.GREEN : D.RED; if (u >= 1){ nb++; if (bon) okc++; }
          D.line(ctx, [[Math.max(L - 4, X(mi - o.h)), yy], [Math.min(R + 4, X(mi + o.h)), yy]], bon ? cc : cc, bon ? 2.6 : 4.2); D.disc(ctx, X(mi), yy, bon ? 2.9 : 3.8, cc); }
        if (nb > 0){ ca = okc + " sur " + nb + (okc > 1 ? " contiennent μ" : " contient μ"); D.T(ctx, ca, W / 2, yb + 30, {s: 17, w: 800, c: D.GREEN, halo: true, hw: 7}); } }
      D.tag(ctx, "μ = 120", xm, B + 15, {s: 13.5, c: D.INK});
      /* l'intervalle observé, sa poignée et ses bornes */
      D.barre(ctx, xa, xb, yb, L - 6, R + 6, cb, 7, 9); var xh = X(o.m); if (xh > L && xh < R){ if (!on && !st.drag) D.appel(ctx, xh, yb, 9, D.BLUE, st.T); D.dot(ctx, xh, yb, cb, 8); }
      /* ---- les trois réponses ---- */
      D.card(ctx, 10, 522, W - 20, 88); D.T(ctx, D.fx(100 * lev.value, 0) + " % de quoi ?", 24, 536, {s: 13.5, w: 800, a: "left"}); var gp = 7, wc = (W - 20 - 20 - 2 * gp) / 3, R3 = [["moyennes", o.a / NB, 4.1, D.BLUE, o.a + " sur " + NB], ["patients", o.b / NB, 9, D.BLUE, o.b + " sur " + NB], ["intervalles", o.q / NI, 13.9, D.GREEN, o.q + " sur " + NI]]; G.ca = [];
      R3.forEach(function(r, q){ var x = 20 + q * (wc + gp), y = 548, hc = 54, sel = md === M[q], vu = on ? t >= r[2] : !(sel && st.p < 1), cc = r[3]; G.ca.push([x, y, x + wc, y + hc]);
        D.raw(ctx, function(){ D.rr(ctx, x, y, wc, hc, 9); ctx.fillStyle = dk ? (sel ? "#223656" : "#1a2a44") : sel ? "#e6eef8" : "#f4f6f9"; ctx.fill(); }); if (sel){ ctx.strokeStyle = cc; ctx.lineWidth = 2; D.rr(ctx, x + 1, y + 1, wc - 2, hc - 2, 8); ctx.stroke(); }
        D.fit(ctx, r[0], x + wc / 2, y + 13, wc - 14, {s: 13, w: 700, c: sel ? D.INK : D.MUT}); D.T(ctx, vu ? f0(100 * r[1]) : "?", x + wc / 2, y + 33, {s: 20, w: 800, c: vu ? cc : D.MUT});
        D.raw(ctx, function(){ var x1 = x + 10, w1 = wc - 20; D.rr(ctx, x1, y + 45, w1, 4, 2); ctx.fillStyle = dk ? "#33476a" : "#d7dee8"; ctx.fill(); if (vu && r[1] > 0.01){ D.rr(ctx, x1, y + 45, Math.max(4, w1 * r[1]), 4, 2); ctx.fillStyle = D.nt(ctx, cc); ctx.fill(); } }); });
      /* ---- bandeau ---- */
      var sub, big, cen = Math.abs(o.m - MU) < 0.1 * o.se; if (on){ h = titre(t, o); D.head(ctx, W, h[1], h[2]); }
      else if (st.p < 1) D.head(ctx, W, md === "moy" ? "On refait l'étude 300 fois" : md === "pat" ? "On mesure 300 patients" : "40 études, 40 intervalles", md === "moy" ? ["une bille = la moyenne d'une étude"] : md === "pat" ? ["une bille = un patient"] : ["chaque étude donne son propre intervalle"]);
      else { if (md === "moy"){ big = [[f0(o.a / 3) + " des moyennes", D.BLUE], [" dans l'IC"]]; sub = cen ? ["centré sur μ, cet intervalle en capte le maximum", "centré sur μ : le maximum"] : o.ok ? ["l'intervalle contient μ, mais il n'est pas centré dessus", "il contient μ, sans être centré dessus"] : ["cet intervalle rate μ : il rate aussi beaucoup de moyennes", "cet intervalle rate μ"]; }
        else if (md === "pat"){ big = [[f0(o.b / 3) + " des patients", D.BLUE], [" dans l'IC"]]; sub = ["l'IC encadre la moyenne μ, pas les individus", "l'IC vise μ, pas les individus"]; }
        else { big = [[o.q + " intervalles sur " + NI, D.GREEN]]; sub = ["contiennent μ ; à la longue : " + D.fx(100 * lev.value, 0) + " % des études", "contiennent μ ; à la longue : " + D.fx(100 * lev.value, 0) + " %"]; } D.head(ctx, W, big, sub); }
      V.end();
      /* ---- cases et note ---- */
      var va = on ? t >= 4.1 : !(md === "moy" && st.p < 1), vb = on ? t >= 9 : !(md === "pat" && st.p < 1); ro.set(0, "[" + f1(o.lo) + " ; " + f1(o.hi) + "]"); ro.set(1, o.ok ? "oui" : "non"); ro.set(2, va ? D.fx(o.a / 3, 1) + " %" : "?"); ro.set(3, vb ? D.fx(o.b / 3, 1) + " %" : "?");
      var ta = " Calcul avec la loi normale : " + f1(o.ta) + " %.", tb = " Calcul avec la loi normale : " + f1(o.tb) + " %.", lp = D.fx(100 * lev.value, 0);
      if (on ? t < 4.1 : st.p < 1) nt("Valeurs simulées : pressions normales, μ = 120 mmHg, σ = 15 mmHg. Dans la réalité, μ est inconnue ; ici on la connaît, donc on peut vérifier.");
      else if (md === "moy") nt("Sur 300 études refaites, " + o.a + " ont leur moyenne dans cet intervalle-ci." + ta + (o.ok ? "" : " L'intervalle a raté μ : cela arrive " + D.fx(100 - 100 * lev.value, 0) + " fois sur 100 à la longue."), o.ok ? "" : "warn");
      else if (md === "pat") nt((!on || t >= 9 ? "Sur 300 patients, " + o.b + " ont une pression dans l'intervalle." + tb : "Les mêmes bornes, mais des individus : leur écart-type est σ = 15 mmHg, pas l'erreur standard σ/√n = " + D.fx(o.se, 1) + " mmHg.") + (on && t < 9 ? "" : " Avec n plus grand, l'intervalle se resserre : il en contient encore moins."));
      else nt(!on || t >= 13.9 ? o.q + " intervalles sur " + NI + " contiennent μ" + (Math.abs(o.q / NI - lev.value) < 0.001 ? ", soit " + lp + " %" : " ; l'écart à " + lp + " % vient du hasard : avec des milliers d'études, on s'approche de " + lp + " %") + ". Le niveau de confiance est le taux de réussite de la méthode." : "Chaque étude a sa moyenne, donc son intervalle. En vert, il contient μ ; en rouge, il la rate.", "ok");
    }
    st.hr = 4.3 * 3; start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var tg = Math.log(calc().hr[mode.value]), e = tg - Math.log(st.hr); if (Math.abs(e) > 0.01){ st.hr = Math.exp(Math.log(st.hr) + e * Math.min(1, dt * 7)); st.wake = Math.max(st.wake, 1); } if (st.p < 1){ st.p = Math.min(1, st.p + dt / (mode.value === "ic" ? 2 : 2.4)); st.wake = Math.max(st.wake, 1); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c06-interpretation-ic> */
})();
