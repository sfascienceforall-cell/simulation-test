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
/* <v10 styles> */
/* styles « page de manuel » (X.M) et « maquette isométrique » (X.Q), choisis par Enzo le 01/01/2027 ; X = SFA.LX8. Écrits à la main, sans ressource externe. */
(function(X){
if (!X || (X.M && X.M.v >= 3)) return;
var TAU = 6.283185307, M = {v:3}, Q = {v:3}, SE = '"SFA Math","STIX Two Text",Cambria,Georgia,serif';
/* ---------- police mathématique : fichiers du site (kit/fonts), chargés une fois ---------- */
(function(){ if (!window.FontFace || window.SFA_MATH) return; window.SFA_MATH = 1; var s = [].slice.call(document.scripts).map(function(e){ return e.src || ""; }).filter(function(u){ return /\/(kit|secondaire|universite)\//.test(u); })[0]; if (!s) return;
  var b = s.replace(/\/(kit|secondaire|universite)\/.*$/, "/kit/fonts/stix-two-"), L = []; function ch(f, w, st, r){ var g = new FontFace("SFA Math", "url(" + b + f + ".woff2)", {weight:w, style:st, unicodeRange:r}); document.fonts.add(g); L.push(g.load()["catch"](function(){})); }
  [["latin", "U+0000-00FF,U+2000-206F,U+20AC,U+2212"], ["greek", "U+0370-03FF"]].forEach(function(r){ [["500", "normal"], ["500", "italic"], ["600", "normal"]].forEach(function(f){ ch("text-" + r[0] + "-" + f[0] + "-" + f[1], f[0], f[1], r[1]); }); });
  [["500", "normal"], ["500", "italic"], ["600", "normal"]].forEach(function(f){ ch("math-symboles", f[0], f[1], "U+207A-207B,U+2100-214F,U+2190-2211,U+2213-22FF,U+25B3,U+25E6,U+27E8-27E9,U+27F6"); });
  Promise.all(L).then(function(){ window.dispatchEvent(new Event("resize")); }); })();
function cl(v, a, b){ return v < a ? a : v > b ? b : v; }
/* =====================================================  M : page de manuel  ===================================================== */
/* couleurs par leur nom : EN encre, BL bleu, OR orange, VE vert, RO rouge, GR gris, CL gris clair ; une autre couleur (#rrggbb) passe telle quelle */
var JOUR = {EN:"#15191f", BL:"#1f5fbf", OR:"#d9650f", VE:"#1f7a4d", RO:"#c22f2f", GR:"#6d7480", CL:"#d5dae1", FD:"#ffffff"}, NUIT = {EN:"#eef2f8", BL:"#7db2ff", OR:"#ffa25c", VE:"#5fd39a", RO:"#ff8a80", GR:"#a3aec0", CL:"#3a475c", FD:"#101a2b"};
M.col = function(ctx, c){ c = c || "EN"; if (c[0] === "=") return c.slice(1); var n = X.dk(ctx); return (n ? NUIT : JOUR)[c] || (n ? X.nt(ctx, c) : c); };
M.pale = function(ctx, c, k){ return "=" + X.mix(M.col(ctx, c).slice(0, 7), M.col(ctx, "FD"), k == null ? 0.5 : k); };
if (!X.mix) X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
M.font = function(s, st){ st = st || ""; return (st.indexOf("i") >= 0 ? "italic " : "") + (st.indexOf("b") >= 0 && st.indexOf("i") < 0 ? 600 : 500) + " " + s + "px " + SE; };
M.page = function(ctx, W, H){ X.raw(ctx, function(){ if (X.dk(ctx)) ctx.clearRect(-400, -400, W + 1600, H + 1600); else { ctx.fillStyle = "#ffffff"; ctx.fillRect(-400, -400, W + 1600, H + 1600); } }); };
/* texte : *x* met en italique (toutes les variables, aussi dans un texte déjà en italique), _{12} indice, ^{2} exposant. o = {s corps, c couleur, a left|center|right, st "b" gras, "i" tout en italique, mx largeur à ne pas dépasser} ; renvoie la largeur */
var PC = {}, PN = 0;
function mots(t, it){ var k = t + (it ? "|i" : ""); if (PC[k]) return PC[k]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|\*([^*]+)\*/g, m, l = 0;
  function add(s, n, i){ if (s) out.push([s, n, i]); } function sous(s, n){ s.split(/\*([^*]+)\*/).forEach(function(q, j){ add(q, n, it || j % 2); }); }
  while ((m = re.exec(t))){ add(t.slice(l, m.index), 0, !!it); if (m[1] != null) sous(m[1], 1); else if (m[2] != null) sous(m[2], 2); else add(m[3], 0, 1); l = re.lastIndex; }
  add(t.slice(l), 0, !!it); if (++PN > 2000){ PC = {}; PN = 0; } return (PC[k] = out); }
var KS = [1, 0.70, 0.70], KY = [0, 0.27, -0.38];
function larg(ctx, t, s, st){ var w = 0, b = (st || "").indexOf("b") >= 0 ? "b" : ""; mots(String(t), (st || "").indexOf("i") >= 0).forEach(function(p){ ctx.font = M.font(s * KS[p[1]], p[2] ? "i" : b); w += ctx.measureText(p[0]).width; }); return w; }
M.w = function(ctx, t, s, st){ ctx.save(); var w = larg(ctx, t, s, st); ctx.restore(); return w; };
M.T = function(ctx, t, x, y, o){ o = o || {}; t = String(t); var s = o.s || 16, st = o.st || "", b = st.indexOf("b") >= 0 ? "b" : "", w; ctx.save(); w = larg(ctx, t, s, st); if (o.mx) while (w > o.mx && s > 12.2){ s -= 0.25; w = larg(ctx, t, s, st); }
  var x0 = o.a === "center" ? x - w / 2 : o.a === "right" ? x - w : x; X.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, o.c); ctx.textAlign = "left"; ctx.textBaseline = "middle"; if (o.fond){ var pc = ctx.fillStyle; ctx.fillStyle = M.col(ctx, "FD"); ctx.fillRect(x0 - 4, y - s * 0.62, w + 8, s * 1.24); ctx.fillStyle = pc; }
    mots(t, st.indexOf("i") >= 0).forEach(function(p){ ctx.font = M.font(s * KS[p[1]], p[2] ? "i" : b); ctx.fillText(p[0], x0, y + s * KY[p[1]] + s * 0.04); x0 += ctx.measureText(p[0]).width; }); }); ctx.restore(); return w; };
/* la plus longue version qui tient */
M.pick = function(ctx, L, s, st, mx){ L = [].concat(L); for (var i = 0; i < L.length; i++) if (M.w(ctx, L[i], s, st) <= mx) return L[i]; return L[L.length - 1]; };
/* titre de la page : grand = texte ou segments [[texte, couleur], …] ; petit = texte, ou versions de la plus longue à la plus courte ; occupe y de 0 à 78 */
M.head = function(ctx, W, big, small, al, sc){ var P = typeof big === "string" ? [[big]] : big, s = W < 420 ? 25 : 29, ss = W < 420 ? 16 : 17.5; function tw(){ return P.reduce(function(a, p){ return a + M.w(ctx, p[0], s, "b"); }, 0); } while (s > 17 && tw() > W - 40) s -= 0.5;
  ctx.save(); if (al != null) ctx.globalAlpha *= al; var x = 20; P.forEach(function(p){ x += M.T(ctx, p[0], x, 34, {s:s, st:"b", c:p[1]}); }); if (small) M.T(ctx, M.pick(ctx, small, ss, "i", W - 40), 20, 62, {s:ss, st:"i", c:sc || "GR", mx:W - 40}); ctx.restore(); };
M.line = function(ctx, P, c, w, dash){ X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = w || 1.6; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash === true ? [5, 4] : dash); ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); ctx.restore(); }); };
function tete(ctx, x, y, a, h, l){ ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(a) * h - Math.sin(a) * l, y - Math.sin(a) * h + Math.cos(a) * l); ctx.lineTo(x - Math.cos(a) * h * 0.78, y - Math.sin(a) * h * 0.78); ctx.lineTo(x - Math.cos(a) * h + Math.sin(a) * l, y - Math.sin(a) * h - Math.cos(a) * l); ctx.closePath(); ctx.fill(); }
/* flèche (vecteur, sens) ; M.vec ajoute le nom du vecteur (notation SFA : flèche au lycée, barre à l'université, choisie d'après l'adresse de la page) : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); if (/\/secondaire\//.test(location.pathname)) M.fl(ctx, x0 + 1, y - s * 0.56, x0 + w + 1, y - s * 0.56, c, Math.max(1, s * 0.07), s * 0.32); else X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = Math.max(1.1, s * 0.075); ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(x0 + 1, y - s * 0.55); ctx.lineTo(x0 + w + 2, y - s * 0.55); ctx.stroke(); ctx.restore(); }); return w + wi; };
M.vec = function(ctx, x0, y0, x1, y1, c, n, o){ o = o || {}; M.fl(ctx, x0, y0, x1, y1, c, o.w || 2.4); if (!n) return; var a = Math.atan2(y1 - y0, x1 - x0), s = o.s || 19; M.nomvec(ctx, n, o.i, (o.m ? (x0 + x1) / 2 : x1) + (o.dx != null ? o.dx : Math.cos(a) * 14), (o.m ? (y0 + y1) / 2 : y1) + (o.dy != null ? o.dy : Math.sin(a) * 16), s, c, o.a || "center"); };
/* cote d'une longueur : trait interrompu autour du texte, deux pointes */
M.cote = function(ctx, x0, y0, x1, y1, t, c, s){ s = s || 16; var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, w = t ? M.w(ctx, t, s) : 0, g = t ? Math.min(Math.abs(ux) > 1e-3 ? (w / 2 + 5) / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-3 ? (s * 0.68) / Math.abs(uy) : 1e9) : 0, h = L / 2 - g;
  if (h > 7){ M.fl(ctx, mx - ux * g, my - uy * g, x0, y0, c, 1.2, 7); M.fl(ctx, mx + ux * g, my + uy * g, x1, y1, c, 1.2, 7); if (t) M.T(ctx, t, mx, my, {s:s, c:c, a:"center"}); }
  else { M.fl(ctx, x0 - ux * 14, y0 - uy * 14, x0, y0, c, 1.2, 7); M.fl(ctx, x1 + ux * 14, y1 + uy * 14, x1, y1, c, 1.2, 7); if (t) M.T(ctx, t, mx + (Math.abs(uy) > 0.5 ? w / 2 + 9 : 0), my - (Math.abs(uy) > 0.5 ? 0 : s * 0.95), {s:s, c:c, a:"center"}); } };
/* appui hachuré : les hachures sont à gauche du sens (x0, y0) → (x1, y1) ; M.sol = sol de gauche à droite, hachures dessous */
M.appui = function(ctx, x0, y0, x1, y1, c){ var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, i; M.line(ctx, [[x0, y0], [x1, y1]], c, 2.2); for (i = 4; i < L; i += 8.5) M.line(ctx, [[x0 + ux * i, y0 + uy * i], [x0 + ux * (i - 6) + uy * 8, y0 + uy * (i - 6) - ux * 8]], c, 0.9); };
M.sol = function(ctx, x0, x1, y, c){ M.appui(ctx, x1, y, x0, y, c); };
/* hachures d'une zone : chemin = fonction qui trace le contour */
M.hach = function(ctx, chemin, c, pas, B){ X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); chemin(ctx); ctx.clip(); ctx.strokeStyle = M.col(ctx, c); ctx.globalAlpha *= 0.55; ctx.lineWidth = 1; var i, b = B || [0, 0, 700, 700], h = b[3] - b[1]; ctx.beginPath(); for (i = b[0] - h; i < b[2]; i += pas || 7){ ctx.moveTo(i, b[3]); ctx.lineTo(i + h, b[1]); } ctx.stroke(); ctx.restore(); }); };
M.zone = function(ctx, chemin, c, al){ X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); chemin(ctx); ctx.globalAlpha *= al == null ? 0.16 : al; ctx.fillStyle = M.col(ctx, c); ctx.fill(); ctx.restore(); }); };
/* point plein cerclé de blanc ; M.poi = poignée à glisser (anneau) ; M.cercle = contour */
M.pt = function(ctx, x, y, c, r){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, (r || 6) + 1.6, 0, TAU); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r || 6, 0, TAU); ctx.fillStyle = M.col(ctx, c); ctx.fill(); }); };
M.poi = function(ctx, x, y, c, r, T){ r = r || 8; X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); if (T != null){ var u = (T * 0.8) % 1; ctx.globalAlpha *= 0.55 * (1 - u); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r + 3 + 8 * u, 0, TAU); ctx.stroke(); ctx.restore(); ctx.save(); ctx.strokeStyle = M.col(ctx, c); } ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }); };
M.cercle = function(ctx, x, y, r, c, w, fond){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fond){ ctx.fillStyle = M.col(ctx, fond === true ? "FD" : fond); ctx.fill(); } ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = w || 1.6; ctx.stroke(); }); };
/* angle marqué de a0 à a1 (radians, y vers le bas), nom au milieu */
M.angle = function(ctx, x, y, r, a0, a1, c, t, s){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, r, a0, a1, a1 < a0); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = 1.5; ctx.stroke(); }); if (t){ var m = (a0 + a1) / 2; s = s || 17; M.T(ctx, t, x + Math.cos(m) * (r + s * 0.8), y + Math.sin(m) * (r + s * 0.72), {s:s, c:c, a:"center"}); } };
/* axes fléchés qui passent par zéro s'il est visible. o = {L, R, T, B, x0, x1, y0, y1, xt:[[valeur, texte]…], yt, nx, ny, quad:true} ; renvoie {X, Y, ix, iy, L, R, T, B} */
M.axes = function(ctx, o){ var a = {L:o.L, R:o.R, T:o.T, B:o.B}; a.X = function(v){ return o.L + (v - o.x0) / (o.x1 - o.x0) * (o.R - o.L); }; a.Y = function(v){ return o.B - (v - o.y0) / (o.y1 - o.y0) * (o.B - o.T); }; a.ix = function(p){ return o.x0 + (p - o.L) / (o.R - o.L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (o.B - p) / (o.B - o.T) * (o.y1 - o.y0); };
  var ax = a.X(cl(0, o.x0, o.x1)), ay = a.Y(cl(0, o.y0, o.y1)), s = o.s || 14.5; a.ax = ax; a.ay = ay;
  if (o.quad){ (o.xt || []).forEach(function(t){ M.line(ctx, [[a.X(t[0]), o.T], [a.X(t[0]), o.B]], M.pale(ctx, "CL", 0.45), 1); }); (o.yt || []).forEach(function(t){ M.line(ctx, [[o.L, a.Y(t[0])], [o.R, a.Y(t[0])]], M.pale(ctx, "CL", 0.45), 1); }); }
  M.fl(ctx, o.L - 4, ay, o.R + 12, ay, "EN", 1.3, 9); M.fl(ctx, ax, o.B + 4, ax, o.T - 12, "EN", 1.3, 9);
  (o.xt || []).forEach(function(t){ var x = a.X(t[0]); if (Math.abs(x - ax) > 2 || o.x0 === t[0]) M.line(ctx, [[x, ay - 3.5], [x, ay + 3.5]], "EN", 1.2); if (t[1]) M.T(ctx, t[1], x, ay + 15, {s:s, c:"GR", a:"center"}); });
  (o.yt || []).forEach(function(t){ var y = a.Y(t[0]); if (Math.abs(y - ay) > 2 || o.y0 === t[0]) M.line(ctx, [[ax - 3.5, y], [ax + 3.5, y]], "EN", 1.2); if (t[1]) M.T(ctx, t[1], ax - 9, y, {s:s, c:"GR", a:"right"}); });
  if (o.nx) M.T(ctx, o.nx, o.R + 12, ay + (o.nxb ? 16 : -14), {s:17, a:"right"}); if (o.ny) M.T(ctx, o.ny, ax + 10, o.T - 8, {s:17}); return a; };
/* courbe de f de x0 à x1 dans les axes a, coupée au cadre */
M.courbe = function(ctx, f, a, x0, x1, c, w, dash, n){ var P = [], i, x, y; n = n || 160; X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(a.L - 2, a.T - 2, a.R - a.L + 4, a.B - a.T + 4); ctx.clip(); }); for (i = 0; i <= n; i++){ x = x0 + (x1 - x0) * i / n; y = f(x); if (isFinite(y)) P.push([a.X(x), cl(a.Y(y), a.T - 400, a.B + 400)]); else if (P.length){ M.line(ctx, P, c, w || 2.6, dash); P = []; } } if (P.length > 1) M.line(ctx, P, c, w || 2.6, dash); ctx.restore(); };
/* ---- grande formule. Morceaux : "texte" (mêmes signes que M.T) ou ["texte", couleur] ; {f:[haut, bas]} fraction ; {q:[…]} racine ; {p:[…], e:"2"} parenthèses et exposant ; {v:"F", i:"12"} vecteur ;
   {g:"∑" | "∫" | "lim", b:"dessous", h:"dessus"} ; c = couleur du morceau. M.eq(ctx, L, x, y, {s, c, a, mx}), y = axe de la formule ---- */
function boite(ctx, L, s, col){ var K = (Array.isArray(L) && !(L.length === 2 && typeof L[0] === "string" && typeof L[1] === "string" && /^(EN|BL|OR|VE|RO|GR|CL|#.{6})$/.test(L[1])) ? L : [L]).map(function(q){ return noeud(ctx, q, s, col); }), w = 0, h = 0, d = 0; K.forEach(function(n){ n.x = w; w += n.w; h = Math.max(h, n.h); d = Math.max(d, n.d); }); return {w:w, h:h, d:d, go:function(x, y){ K.forEach(function(n){ n.go(x + n.x, y); }); }}; }
function noeud(ctx, q, s, col){ var a, b, w;
  if (typeof q === "string" || Array.isArray(q)){ var t = typeof q === "string" ? q : q[0], c = typeof q === "string" ? col : q[1]; w = M.w(ctx, t, s); var ex = /\^\{/.test(t), su = /_\{/.test(t); return {w:w, h:s * (ex ? 0.66 : 0.44), d:s * (su ? 0.52 : 0.36), go:function(x, y){ M.T(ctx, t, x, y, {s:s, c:c}); }}; }
  var cc = q.c || col;
  if (q.f){ var k = s * 0.84; a = boite(ctx, q.f[0], k, cc); b = boite(ctx, q.f[1], k, cc); w = Math.max(a.w, b.w) + s * 0.28; return {w:w + s * 0.16, h:a.h + a.d + s * 0.16, d:b.h + b.d + s * 0.16, go:function(x, y){ x += s * 0.08; a.go(x + (w - a.w) / 2, y - s * 0.12 - a.d); b.go(x + (w - b.w) / 2, y + s * 0.14 + b.h); M.line(ctx, [[x, y], [x + w, y]], cc, Math.max(1.3, s * 0.045)); }}; }
  if (q.q){ a = boite(ctx, q.q, s, cc); var H = a.h + s * 0.14, D = a.d + s * 0.04, g = s * 0.52 + (H + D) * 0.06; return {w:a.w + g + s * 0.14, h:H + s * 0.05, d:D, go:function(x, y){ M.line(ctx, [[x + s * 0.03, y + D * 0.30], [x + s * 0.13, y + D * 0.16], [x + g * 0.52, y + D], [x + g * 0.92, y - H], [x + g + a.w + s * 0.10, y - H]], cc, Math.max(1.4, s * 0.05)); a.go(x + g + s * 0.04, y); }}; }
  if (q.p){ a = boite(ctx, q.p, s, cc); var hh = Math.max(a.h, a.d) + s * 0.06, pw = s * 0.30, ew = q.e ? M.w(ctx, q.e, s * 0.68) + 2 : 0; return {w:a.w + pw * 2 + ew, h:hh + (q.e ? s * 0.2 : 0), d:hh, go:function(x, y){ X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, cc); ctx.lineWidth = Math.max(1.4, s * 0.055); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + pw * 0.8, y - hh); ctx.quadraticCurveTo(x - pw * 0.25, y, x + pw * 0.8, y + hh); var z = x + pw * 2 + a.w; ctx.moveTo(z - pw * 0.8, y - hh); ctx.quadraticCurveTo(z + pw * 0.25, y, z - pw * 0.8, y + hh); ctx.stroke(); ctx.restore(); }); a.go(x + pw, y); if (q.e) M.T(ctx, q.e, x + a.w + pw * 2 + 1, y - hh + s * 0.08, {s:s * 0.68, c:cc}); }}; }
  if (q.v){ w = M.w(ctx, "*" + q.v + "*" + (q.i ? "_{" + q.i + "}" : ""), s); return {w:w + 2, h:s * 0.72, d:s * 0.45, go:function(x, y){ M.nomvec(ctx, q.v, q.i, x, y, s, cc); }}; }
  if (q.g){ var lim = q.g.length > 1, bs = lim ? s : s * 1.5, e = s * 0.56, wb = q.b ? M.w(ctx, q.b, e) : 0, wh = q.h ? M.w(ctx, q.h, e) : 0; a = M.w(ctx, q.g, bs); w = Math.max(a, wb, wh) + s * 0.14; return {w:w, h:(lim ? s * 0.44 : s * 0.8) + (q.h ? e * 1.15 : 0), d:(lim ? s * 0.4 : s * 0.72) + (q.b ? e * 1.2 : 0), go:function(x, y){ M.T(ctx, q.g, x + w / 2, y, {s:bs, c:cc, a:"center"}); if (q.b) M.T(ctx, q.b, x + w / 2, y + (lim ? s * 0.72 : s * 1.16), {s:e, c:cc, a:"center"}); if (q.h) M.T(ctx, q.h, x + w / 2, y - (lim ? s * 0.74 : s * 1.12), {s:e, c:cc, a:"center"}); }}; }
  return {w:0, h:0, d:0, go:function(){}}; }
M.eqb = function(ctx, L, s){ var b = boite(ctx, L, s, "EN"); return {w:b.w, h:b.h, d:b.d}; };
M.eq = function(ctx, L, x, y, o){ o = o || {}; var s = o.s || 30, b = boite(ctx, L, s, o.c || "EN"); while (o.mx && b.w > o.mx && s > 13){ s -= 0.5; b = boite(ctx, L, s, o.c || "EN"); } b.go(o.a === "left" ? x : o.a === "right" ? x - b.w : x - b.w / 2, y); return {w:b.w, h:b.h, d:b.d, s:s}; };
/* légende centrée : [["*T* : période", couleur], …], sur une ou deux lignes */
M.leg = function(ctx, W, y, L, s){ s = s || 15.5; var g = 22, w = L.map(function(l){ return M.w(ctx, l[0], s, "i"); }), R = [[]], t = 0; L.forEach(function(l, i){ if (t && t + w[i] + g > W - 32){ R.push([]); t = 0; } R[R.length - 1].push(i); t += w[i] + g; }); R.forEach(function(r, j){ var tt = r.reduce(function(a, i){ return a + w[i]; }, 0) + g * (r.length - 1), x = (W - tt) / 2; r.forEach(function(i){ M.T(ctx, L[i][0], x, y + (j - (R.length - 1) / 2) * s * 1.4, {s:s, st:"i", c:L[i][1]}); x += w[i] + g; }); }); };
/* =====================================================  Q : maquette isométrique  ===================================================== */
/* a va vers la droite et vers toi, b vers la gauche et vers toi, c vers le haut. Dessiner du fond (petits a + b) vers l'avant. Toujours dans Q.scene : les couleurs y gardent leur valeur la nuit. */
Q.scene = function(ctx, fn){ X.raw(ctx, fn); };
Q.fond = function(ctx, W, H){ X.raw(ctx, function(){ if (X.dk(ctx)) ctx.clearRect(-400, -400, W + 1600, H + 1600); else { ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#d3e6f8"], [1, "#aecdeb"]]); ctx.fillRect(-400, -400, W + 1600, H + 1600); } }); };
Q.head = function(ctx, W, big, small, al, sc){ var P = typeof big === "string" ? [[big]] : big, n = X.dk(ctx), s = W < 420 ? 25 : 29, f = function(z, w){ return w + " " + z + "px Mulish, system-ui, sans-serif"; }, ss = W < 420 ? 15 : 16.5, tw, x; X.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.textBaseline = "middle"; ctx.textAlign = "left";
    do { ctx.font = f(s, 900); tw = P.reduce(function(a, p){ return a + ctx.measureText(p[0]).width; }, 0); s -= 0.5; } while (tw > W - 32 && s > 15); x = (W - tw) / 2; P.forEach(function(p){ ctx.fillStyle = n ? (p[1] ? X.nt(ctx, p[1]) : "#ffffff") : p[1] || "#10305c"; ctx.fillText(p[0], x, 32); x += ctx.measureText(p[0]).width; });
    if (small){ var L = [].concat(small), t = L[L.length - 1], i; for (i = L.length - 1; i >= 0; i--){ ctx.font = f(ss, 700); if (ctx.measureText(L[i]).width <= W - 32) t = L[i]; } while (ss > 12.2 && (ctx.font = f(ss, 700), ctx.measureText(t).width > W - 32)) ss -= 0.25; ctx.textAlign = "center"; ctx.fillStyle = n ? (sc ? X.nt(ctx, sc) : "#b9cdea") : sc || "#2c5d96"; ctx.fillText(t, W / 2, 60); } ctx.restore(); }); };
/* calque gardé en mémoire : Q.calque(mem, ctx, W, H, clé, function(x){ … }), à appeler après Q.vue ; redessiné seulement si la taille, la clé, la nuit ou la vue change */
Q.calque = function(mem, ctx, W, H, cle, fn, orb){ orb = orb || Q._orb; var r = ctx.getTransform().a, k = [Math.round(W), Math.round(H), r.toFixed(3), cle, X.dk(ctx), orb ? orb.a.toFixed(3) + "/" + orb.e.toFixed(3) : ""].join(); if (mem.k !== k){ mem.k = k; mem.cv = document.createElement("canvas"); mem.cv.width = Math.max(1, Math.round(W * r)); mem.cv.height = Math.max(1, Math.round(H * r)); mem.cv._night = ctx.canvas._night; var x = mem.cv.getContext("2d"); x._raw = true; x.scale(r, r); fn(x); } X.raw(ctx, function(){ ctx.drawImage(mem.cv, 0, 0, W, H); }); };
/* vue : S pixels par unité, (CX, CY) = position à l'écran du point (0, 0, 0) ; orb = orbite (Q.orbite) pour que l'élève tourne la maquette.
   V.rx, V.ry : demi-axes à l'écran d'un cercle horizontal de rayon 1 ; V.vz : hauteur à l'écran d'une unité verticale. À employer pour tout dessin fait à la main. */
Q.vue = function(S, CX, CY, nuit, orb){ Q._orb = orb || null; var V = {S:S, CX:CX, CY:CY, n:!!nuit, orb:orb}, al = Math.PI / 4 + (orb ? orb.a : 0), ep = 0.6154797 + (orb ? orb.e : 0), K = 1.2247449, ca = Math.cos(al) * K * S, sa = Math.sin(al) * K * S, se = Math.sin(ep), vz = V.vz = Math.cos(ep) * K * S; V.rx = K * S; V.ry = K * S * se;
  function I(a, b, c){ return [CX + a * ca - b * sa, CY + (a * sa + b * ca) * se - (c || 0) * vz]; } V.I = I;
  /* point du plan horizontal de hauteur c sous le pointeur */
  V.inv = function(x, y, c){ var u = (x - CX) / (K * K * S * S), v = (y - CY + (c || 0) * vz) / (se * K * K * S * S); return [u * ca + v * sa, v * ca - u * sa]; };
  /* profondeur d'un point : dessiner du plus petit au plus grand ; V.trie(ctx, [[a, b, fn], …]) le fait tout seul, quelle que soit la vue */
  V.prof = function(a, b){ return a * sa + b * ca; }; V.trie = function(ctx, L){ L.map(function(o){ return [V.prof(o[0], o[1]), o[2]]; }).sort(function(p, q){ return p[0] - q[0]; }).forEach(function(o){ o[1](ctx); }); };
  function P(ctx, L){ ctx.beginPath(); L.forEach(function(p, i){ var q = I(p[0], p[1], p[2]); ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); }
  V.poly = function(ctx, L, c, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; P(ctx, L); ctx.fillStyle = c; ctx.fill(); if (al == null){ ctx.strokeStyle = c; ctx.lineWidth = 0.7; ctx.lineJoin = "round"; ctx.stroke(); } ctx.restore(); };
  V.col = function(c){ return Array.isArray(c) ? c : [X.shade(c, 0.22), X.shade(c, -0.10), X.shade(c, -0.27)]; };
  /* boîte : coin (a, b, c), côtés A, B, C ; couleur unique (ombrée seule) ou [dessus, face gauche, face droite] */
  V.boite = function(ctx, a, b, c, A, B, C, col){ var k = V.col(col); V.poly(ctx, [[a, b, c + C], [a + A, b, c + C], [a + A, b + B, c + C], [a, b + B, c + C]], k[0]); V.poly(ctx, [[a, b + B, c], [a + A, b + B, c], [a + A, b + B, c + C], [a, b + B, c + C]], k[1]); V.poly(ctx, [[a + A, b, c], [a + A, b + B, c], [a + A, b + B, c + C], [a + A, b, c + C]], k[2]); };
  /* dessin à plat : sur un plan d'origine o et de côtés u, v (vecteurs) ; fn(ctx) dessine dans le carré [0 ; 1] × [0 ; 1] */
  V.plan = function(ctx, o, u, v, fn){ var p = I(o[0], o[1], o[2]), q = I(o[0] + u[0], o[1] + u[1], o[2] + u[2]), r = I(o[0] + v[0], o[1] + v[1], o[2] + v[2]); ctx.save(); ctx.transform(q[0] - p[0], q[1] - p[1], r[0] - p[0], r[1] - p[1], p[0], p[1]); fn(ctx); ctx.restore(); };
  /* disque posé à plat (ombre, flaque, cible) */
  V.disque = function(ctx, a, b, c, r, col, al){ V.plan(ctx, [a, b, c], [1, 0, 0], [0, 1, 0], function(x){ x.globalAlpha *= al == null ? 1 : al; x.fillStyle = col; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill(); }); };
  V.ombre = function(ctx, a, b, r, al){ V.disque(ctx, a + r * 0.25, b + r * 0.25, 0, r, V.n ? "#000814" : "#3b2a17", al == null ? 0.22 : al); };
  /* cylindre vertical ; o.haut couleur du dessus, o.al transparence (verre) */
  V.cyl = function(ctx, a, b, c, r, h, col, o){ o = o || {}; var p = I(a, b, c), q = I(a, b, c + h), rx = r * V.rx, ry = r * V.ry; ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.fillStyle = X.lin(ctx, p[0] - rx, 0, p[0] + rx, 0, [[0, X.shade(col, -0.08)], [0.32, X.shade(col, 0.28)], [0.6, X.shade(col, -0.04)], [1, X.shade(col, -0.32)]]); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - rx, q[1]); ctx.ellipse(q[0], q[1], rx, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(q[0], q[1], rx, ry, 0, 0, TAU); ctx.fillStyle = o.haut || X.shade(col, 0.34); ctx.fill(); ctx.restore(); };
  /* bille : trois tons et un reflet */
  V.bille = function(ctx, a, b, c, r, col){ var p = I(a, b, c), R = r * S * 1.1; ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fillStyle = X.shade(col, -0.26); ctx.fill(); ctx.clip(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p[0] - R * 0.2, p[1] - R * 0.24, R * 0.98, 0, TAU); ctx.fill(); ctx.fillStyle = X.shade(col, 0.42); ctx.beginPath(); ctx.arc(p[0] - R * 0.34, p[1] - R * 0.42, R * 0.5, 0, TAU); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(p[0] - R * 0.4, p[1] - R * 0.48, R * 0.17, 0, TAU); ctx.fill(); ctx.restore(); };
  /* barre, tuyau, câble entre deux points ; w en unités ; reflet si plus de 3 px */
  V.tige = function(ctx, p, q, w, col){ var A = I(p[0], p[1], p[2]), B = I(q[0], q[1], q[2]), e = Math.max(0.8, w * S); ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = X.shade(col, -0.18); ctx.lineWidth = e; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); if (e > 3){ ctx.strokeStyle = X.shade(col, 0.26); ctx.lineWidth = e * 0.36; ctx.beginPath(); ctx.moveTo(A[0] - e * 0.14, A[1] - e * 0.14); ctx.lineTo(B[0] - e * 0.14, B[1] - e * 0.14); ctx.stroke(); } ctx.restore(); };
  V.fleche = function(ctx, p, q, w, col){ var A = I(p[0], p[1], p[2]), B = I(q[0], q[1], q[2]), L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = Math.atan2(B[1] - A[1], B[0] - A[0]), h = Math.min(L, 7 + w * 2.4); if (L < 2) return; ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0] - Math.cos(a) * h * 0.75, B[1] - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, B[0], B[1], a, h, h * 0.45); ctx.restore(); };
  /* socle de la maquette, avec son ombre : rectangle [a0 ; a1] × [b0 ; b1], dessus à c = 0. o = {sol : parquet, carrelage, herbe, beton, eau ou une couleur ; ep épaisseur ; tranche couleur} */
  V.socle = function(ctx, a0, a1, b0, b1, o){ o = o || {}; var e = o.ep || 0.16, m = 0.05, n = V.n, sol = o.sol || "parquet", i, k, N;
    ctx.save(); ctx.filter = "blur(" + Math.max(4, S * 0.14).toFixed(1) + "px)"; V.poly(ctx, [[a0 + 0.08, b0 + 0.08, -e - 0.26], [a1 + 0.24, b0 + 0.08, -e - 0.26], [a1 + 0.24, b1 + 0.24, -e - 0.26], [a0 + 0.08, b1 + 0.24, -e - 0.26]], n ? "#000814" : "#1c426e", n ? 0.6 : 0.36); ctx.restore();
    V.boite(ctx, a0 - m, b0 - m, -e, a1 - a0 + 2 * m, b1 - b0 + 2 * m, e, o.tranche || (n ? ["#4d6a93", "#1b3558", "#264a78"] : ["#f4f8fc", "#2c5d96", "#3f79b8"]));
    var C = {parquet:["#e9cda6", "#e4c498", "#ecd2ae"], carrelage:["#eef3f8", "#dfe8f1"], herbe:["#a9d08a", "#9fc87f"], beton:["#d9dee5", "#d3d9e1"], eau:["#7fc4e8", "#76bde4"]}[sol] || [sol, sol]; if (n) C = C.map(function(c){ return X.shade(c, -0.52); });
    if (sol === "parquet"){ N = Math.max(3, Math.round((b1 - b0) / 0.14)); for (i = 0; i < N; i++){ var u = b0 + (b1 - b0) * i / N, v = b0 + (b1 - b0) * (i + 1) / N; V.poly(ctx, [[a0, u, 0], [a1, u, 0], [a1, v, 0], [a0, v, 0]], C[i % 3]); ctx.strokeStyle = X.shade(C[1], -0.14); ctx.lineWidth = 0.8; for (k = 0; k < (a1 - a0) / 0.8; k++){ var z = a0 + (k * 0.8 + i * 0.37) % (a1 - a0), p = I(z, u), q = I(z, v); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } } }
    else { V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b1, 0], [a0, b1, 0]], C[0]); if (sol === "carrelage" || sol === "herbe" || sol === "beton"){ var t = o.pas || 0.25, na = Math.ceil((a1 - a0) / t - 1e-6), nb = Math.ceil((b1 - b0) / t - 1e-6); for (i = 0; i < na; i++) for (k = 0; k < nb; k++) if ((i + k) % 2) V.poly(ctx, [[a0 + i * t, b0 + k * t, 0], [Math.min(a1, a0 + (i + 1) * t), b0 + k * t, 0], [Math.min(a1, a0 + (i + 1) * t), Math.min(b1, b0 + (k + 1) * t), 0], [a0 + i * t, Math.min(b1, b0 + (k + 1) * t), 0]], C[1]); } } };
  /* deux murs du fond, hauteur h : mur A (le long de a, à b = b0, regarde vers la gauche de l'écran) et mur B (le long de b, à a = a0) */
  V.murs = function(ctx, a0, a1, b0, b1, h, o){ o = o || {}; var n = V.n, cA = o.cA || (n ? "#31496d" : "#f7fafd"), cB = o.cB || (n ? "#263b5b" : "#dfeaf5"), pl = o.plinthe || (n ? ["#1b3558", "#16294a"] : ["#3f79b8", "#2c5d96"]), cr = n ? ["#4d6a93", "#3a5580", "#2c4468"] : ["#ffffff", "#e3edf7", "#cfdfef"];
    V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b0, h], [a0, b0, h]], cA); V.poly(ctx, [[a0, b0, 0], [a0, b1, 0], [a0, b1, h], [a0, b0, h]], cB); V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b0, 0.09], [a0, b0, 0.09]], pl[0]); V.poly(ctx, [[a0, b0, 0], [a0, b1, 0], [a0, b1, 0.09], [a0, b0, 0.09]], pl[1]);
    V.boite(ctx, a0 - 0.06, b0 - 0.06, h, a1 - a0 + 0.06, 0.06, 0.03, cr); V.boite(ctx, a0 - 0.06, b0 - 0.06, h, 0.06, b1 - b0 + 0.06, 0.03, cr); V.poly(ctx, [[a1, b0 - 0.06, 0], [a1, b0, 0], [a1, b0, h + 0.03], [a1, b0 - 0.06, h + 0.03]], cr[2]); V.poly(ctx, [[a0 - 0.06, b1, 0], [a0, b1, 0], [a0, b1, h + 0.03], [a0 - 0.06, b1, h + 0.03]], cr[2]); };
  /* fenêtre sur le mur B (a = a0), de b = u à u + L, de c = v à v + H */
  V.fenetre = function(ctx, a0, u, v, L, H){ function r(x0, y0, x1, y1, c){ V.poly(ctx, [[a0, u + x0, v + y0], [a0, u + x1, v + y0], [a0, u + x1, v + y1], [a0, u + x0, v + y1]], c); } var n = V.n, e = 0.04; r(0, 0, L, H, n ? "#5d7aa3" : "#ffffff"); r(e, e, L - e, H - e, n ? "#0c1830" : "#8fd0f5"); V.poly(ctx, [[a0, u + e, v + e], [a0, u + L - e, v + e], [a0, u + L - e, v + H * 0.24], [a0, u + e, v + H * 0.36]], n ? "#14324a" : "#7cc79a"); r(L / 2 - 0.018, e, L / 2 + 0.018, H - e, n ? "#5d7aa3" : "#ffffff"); r(e, H / 2 - 0.018, L - e, H / 2 + 0.018, n ? "#5d7aa3" : "#ffffff"); V.boite(ctx, a0, u - 0.04, v - 0.04, 0.06, L + 0.08, 0.03, n ? "#5d7aa3" : ["#ffffff", "#d6e3f0", "#c4d8ec"]); };
  /* tableau sur le mur A (b = b0), coin haut gauche en a = u, c = v ; fn(ctx, l, h) écrit dans un cadre de l × h pixels ; formules : M.eq avec c "#f4f8f2" */
  V.tableau = function(ctx, b0, u, v, L, H, fn, vert){ var e = 0.04; V.poly(ctx, [[u - e, b0, v - H - e], [u + L + e, b0, v - H - e], [u + L + e, b0, v + e], [u - e, b0, v + e]], V.n ? "#7d5a35" : "#c58b4e"); V.poly(ctx, [[u, b0, v - H], [u + L, b0, v - H], [u + L, b0, v], [u, b0, v]], vert || "#1d4f46"); V.plan(ctx, [u, b0, v], [L, 0, 0], [0, 0, -H], function(x){ var l = 100 * L, h = 100 * H; x.scale(1 / l, 1 / h); fn(x, l, h); }); };
  /* table : plateau de A × B à la hauteur h, quatre pieds */
  V.table = function(ctx, a, b, A, B, h, col){ col = col || (V.n ? "#6f5638" : "#d9a066"); var p = 0.05, k = X.shade(col, -0.2); [[a + 0.03, b + 0.03], [a + A - 0.08, b + 0.03], [a + 0.03, b + B - 0.08], [a + A - 0.08, b + B - 0.08]].forEach(function(z){ V.boite(ctx, z[0], z[1], 0, p, p, h - 0.05, k); }); V.boite(ctx, a, b, h - 0.05, A, B, 0.05, col); };
  /* récipient en verre de rayon r et hauteur h, rempli jusqu'à nv ; fn(ctx) dessine ce qui est dedans */
  V.verre = function(ctx, a, b, c, r, h, nv, liq, fn){ var p = I(a, b, c), q = I(a, b, c + h), rx = r * V.rx, ry = r * V.ry; ctx.save(); ctx.fillStyle = V.n ? "rgba(160,200,240,.10)" : "rgba(255,255,255,.42)"; ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - rx, q[1]); ctx.ellipse(q[0], q[1], rx, ry, 0, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.restore(); if (nv > 0.002) V.cyl(ctx, a, b, c, r * 0.94, nv, liq || "#5bb4e6", {al:0.78}); if (fn) fn(ctx);
    ctx.save(); ctx.strokeStyle = V.n ? "rgba(190,215,245,.75)" : "rgba(60,100,140,.75)"; ctx.lineWidth = Math.max(1.2, S * 0.012); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.moveTo(p[0] - rx, p[1]); ctx.lineTo(q[0] - rx, q[1]); ctx.moveTo(p[0] + rx, p[1]); ctx.lineTo(q[0] + rx, q[1]); ctx.stroke(); ctx.beginPath(); ctx.ellipse(q[0], q[1], rx, ry, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = Math.max(1.5, S * 0.022); ctx.beginPath(); ctx.moveTo(p[0] - rx * 0.66, p[1] + ry * 0.55); ctx.lineTo(q[0] - rx * 0.66, q[1] + ry + S * 0.03); ctx.stroke(); ctx.restore(); };
  V.arbre = function(ctx, a, b, h, t){ var n = V.n, c = n ? ["#1d4a3a", "#26604a", "#32785b"] : ["#3c9163", "#4fa975", "#6cc08d"], p = I(a, b, h * 0.62), R = h * 0.34 * S, w = t ? Math.sin(t * 1.3 + a * 5) * R * 0.04 : 0; V.ombre(ctx, a, b, h * 0.26, 0.2); V.tige(ctx, [a, b, 0], [a, b, h * 0.45], h * 0.09, n ? "#4b3826" : "#8a5f3b"); [[0, 0, 1, 0], [-0.16, -0.18, 0.78, 1], [-0.26, -0.32, 0.44, 2]].forEach(function(q){ ctx.fillStyle = c[q[3]]; ctx.beginPath(); ctx.arc(p[0] + q[0] * R + w, p[1] + q[1] * R, R * q[2], 0, TAU); ctx.fill(); }); };
  V.plante = function(ctx, a, b, k){ k = k || 1; V.boite(ctx, a - 0.07 * k, b - 0.07 * k, 0, 0.14 * k, 0.14 * k, 0.15 * k, V.n ? "#8a4a28" : ["#7a4a2b", "#e07a3f", "#bf5f2b"]); var c = V.n ? ["#26604a", "#32785b", "#1d4a3a"] : ["#3f9e68", "#57b57e", "#2f8456"]; for (var i = 0; i < 9; i++){ var g = i / 9 * TAU, p = I(a, b, 0.15 * k), q = I(a + 0.15 * k * Math.cos(g), b + 0.15 * k * Math.sin(g), (0.35 + 0.09 * Math.sin(i * 2.1)) * k), x = (p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.18 * (i % 2 ? 1 : -1), y = (p[1] + q[1]) / 2 - S * 0.045 * k, e = S * 0.04 * k; ctx.fillStyle = c[i % 3]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(x - e, y, q[0], q[1]); ctx.quadraticCurveTo(x + e, y, p[0], p[1]); ctx.fill(); } };
  /* bâtiment : base (a, b), côtés A × B, hauteur h ; toit "plat" ou "pente" ; lum = part des fenêtres allumées [0 ; 1] ; ne, nf = étages et fenêtres par étage */
  V.maison = function(ctx, a, b, A, B, h, col, o){ o = o || {}; var n = V.n, ne = o.ne || Math.max(1, Math.round(h / 0.2)), nf = o.nf || Math.max(1, Math.round(A / 0.16)), nb = Math.max(1, Math.round(B / 0.16)), i, j, kk = 0; if (n) col = X.shade(col, -0.45); V.boite(ctx, a, b, 0, A, B, h, col);
    function allume(){ kk++; return (kk * 0.618) % 1 < (o.lum == null ? (n ? 0.7 : 0) : o.lum); } var on = "#ffd75e", off = n ? "#20324f" : "#9db7d3";
    for (i = 0; i < ne; i++){ var z = h * (i + 0.28) / ne, hz = h / ne * 0.46; for (j = 0; j < nf; j++){ var u = a + A * (j + 0.24) / nf, du = A / nf * 0.52; V.poly(ctx, [[u, b + B, z], [u + du, b + B, z], [u + du, b + B, z + hz], [u, b + B, z + hz]], allume() ? on : off); } for (j = 0; j < nb; j++){ var v = b + B * (j + 0.24) / nb, dv = B / nb * 0.52; V.poly(ctx, [[a + A, v, z], [a + A, v + dv, z], [a + A, v + dv, z + hz], [a + A, v, z + hz]], allume() ? on : X.shade(off, -0.12)); } }
    if (o.toit === "pente"){ var t = o.ct || (n ? "#6b3324" : "#d8603c"), e = 0.03, H = Math.min(A, B) * 0.5; V.poly(ctx, [[a - e, b + B / 2, h + H], [a + A + e, b + B / 2, h + H], [a + A + e, b - e, h], [a - e, b - e, h]], X.shade(t, 0.1)); V.poly(ctx, [[a + A, b, h], [a + A, b + B, h], [a + A, b + B / 2, h + H]], V.col(col)[2]); V.poly(ctx, [[a - e, b + B + e, h - 0.01], [a + A + e, b + B + e, h - 0.01], [a + A + e, b + B / 2, h + H], [a - e, b + B / 2, h + H]], t); } };
  return V; };
/* vue qui tient toujours dans le cadre : comme Q.vue, mais réduite et recentrée si la maquette, une fois tournée, dépassait. L = points extrêmes [[a, b, c], …] (coins du socle, haut des objets), W largeur, h0 et h1 = haut et bas permis (en px) */
Q.cadre = function(S, CX, CY, n, orb, L, W, h0, h1, mx){ var Y = Q.vue(S, CX, CY, n, orb), a = 1e9, b = -1e9, u = 1e9, v = -1e9, f, m = mx == null ? 6 : mx; if (!orb || (!orb.a && !orb.e)) return Y; L.forEach(function(p){ var q = Y.I(p[0], p[1], p[2] || 0); a = Math.min(a, q[0]); b = Math.max(b, q[0]); u = Math.min(u, q[1]); v = Math.max(v, q[1]); }); f = Math.min(1, (W - 2 * m) / (b - a), (h1 - h0) / (v - u)); a = CX + (a - CX) * f; b = CX + (b - CX) * f; u = CY + (u - CY) * f; v = CY + (v - CY) * f; return Q.vue(S * f, CX + Math.max(0, m - a) - Math.max(0, b - W + m), CY + Math.max(0, h0 - u) - Math.max(0, v - h1), n, orb); };
/* orbite : orb = Q.orbite(c, redessine) ; la maquette tourne quand on glisse dans le vide (± 40° autour de la vue de départ, penchée de − 20° à + 22°), au doigt comme à la souris, sans arrêter la démo ; double-clic ou double tape : vue de départ.
   Dans le gestionnaire de c.pointer, appeler en premier : if (orb.geste(type, p, pris)) return; où pris = vrai si le doigt est sur une poignée, une courbe ou un objet à glisser. Passer orb à Q.vue (5e argument). orb.conseil(ctx, x, y) dessine « glisse pour tourner » tant que personne ne l'a fait. */
Q.orbite = function(c, redessine){ var o = {a:0, e:0, va:0, ve:0, tient:false, fait:false}, x0, y0, t0 = 0, xt = 0, yt = 0; if (c && c.cv) c.cv.style.touchAction = "pan-y";
  function pose(a, e){ o.a = cl(a, -0.70, 0.70); o.e = cl(e, -0.35, 0.38); }
  o.geste = function(type, p, pris){ var n; if (type === "down"){ if (pris) return false; n = performance.now(); if (n - t0 < 330 && Math.hypot(p.x - xt, p.y - yt) < 24){ o.retour = true; t0 = 0; } else { t0 = n; o.retour = false; } xt = p.x; yt = p.y; o.tient = true; x0 = p.x; y0 = p.y; if (c && c.cv) c.cv.style.cursor = "grabbing"; return true; }
    if (type === "drag" && o.tient){ var dx = p.x - x0, dy = p.y - y0; if (Math.abs(dx) + Math.abs(dy) > 1) o.fait = true; if (o.fait) o.retour = false; pose(o.a - dx * 0.0075, o.e + dy * 0.0055); x0 = p.x; y0 = p.y; if (redessine) redessine(); return true; }
    if (type === "up" && o.tient){ o.tient = false; if (c && c.cv) c.cv.style.cursor = "grab"; if (redessine) redessine(); return true; } return false; };
  /* à appeler à chaque image avec dt : retour en douceur à la vue de départ après un double-clic */
  o.pas = function(dt){ if (!o.retour) return false; var k = Math.min(1, dt * 6); o.a += -o.a * k; o.e += -o.e * k; if (Math.abs(o.a) + Math.abs(o.e) < 0.004){ o.a = o.e = 0; o.retour = false; } return true; };
  o.remet = function(){ o.retour = true; };
  o.conseil = function(ctx, x, y, T){ if (o.fait) return; X.raw(ctx, function(){ ctx.save(); var n = X.dk(ctx), u = Math.sin((T || 0) * 2.2) * 3; ctx.globalAlpha *= 0.9; ctx.font = "800 12.5px Mulish, system-ui, sans-serif"; var t = "glisse pour tourner", w = ctx.measureText(t).width + 50; ctx.fillStyle = n ? "rgba(27,44,71,.92)" : "rgba(255,255,255,.88)"; X.rr(ctx, x - w / 2, y - 12, w, 24, 12); ctx.fill(); ctx.fillStyle = ctx.strokeStyle = n ? "#cfe0f6" : "#2c5d96"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(t, x - w / 2 + 38, y + 0.5); ctx.lineWidth = 2; ctx.lineCap = "round"; var z = x - w / 2 + 17 + u; ctx.beginPath(); ctx.ellipse(z, y, 8, 3.6, 0, 0.5, 5.6); ctx.stroke(); tete(ctx, z + 7.6, y + 3.2, 1.9, 6, 3); ctx.restore(); }); };
  return o; };
/* étiquette blanche : lignes [[texte, couleur, corps], …], pointe vers (px, py) si donné ; (x, y) = milieu de l'étiquette ; renvoie [x0, y0, x1, y1] */
Q.tag = function(ctx, x, y, L, px, py, W){ var n = X.dk(ctx), R; X.raw(ctx, function(){ ctx.save(); L = L.map(function(l){ return typeof l === "string" ? [l] : l; }); var w = 0, h = 9; L.forEach(function(l){ ctx.font = "800 " + (l[2] || 14.5) + "px Mulish, system-ui, sans-serif"; w = Math.max(w, ctx.measureText(l[0]).width); h += (l[2] || 14.5) * 1.28; }); w += 20; if (W) x = cl(x, w / 2 + 8, W - w / 2 - 8); var f = n ? "#1b2c47" : "#ffffff";
    ctx.shadowColor = n ? "rgba(0,0,0,.5)" : "rgba(20,60,110,.28)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = f; X.rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fill(); ctx.shadowColor = "transparent"; if (px != null){ var hz = Math.abs(px - x) / w > Math.abs(py - y) / h, s; ctx.beginPath(); if (hz){ s = px > x ? 1 : -1; ctx.moveTo(x + s * (w / 2 - 1), y - 6); ctx.lineTo(px, py); ctx.lineTo(x + s * (w / 2 - 1), y + 6); } else { s = py > y ? 1 : -1; var bx = cl(px, x - w / 2 + 16, x + w / 2 - 16); ctx.moveTo(bx - 6, y + s * (h / 2 - 1)); ctx.lineTo(px, py); ctx.lineTo(bx + 6, y + s * (h / 2 - 1)); } ctx.fill(); }
    var yy = y - h / 2 + 4.5; ctx.textAlign = "center"; ctx.textBaseline = "middle"; L.forEach(function(l){ var s = l[2] || 14.5; ctx.font = "800 " + s + "px Mulish, system-ui, sans-serif"; ctx.fillStyle = n ? (l[1] ? X.nt(ctx, l[1]) : "#ffffff") : l[1] || "#10305c"; ctx.fillText(l[0], x, yy + s * 0.68); yy += s * 1.28; }); R = [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; ctx.restore(); }); return R; };
/* carte blanche pour un graphe ou des barres sous la maquette : même allure que Q.tag */
Q.carte = function(ctx, x, y, w, h){ X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = X.dk(ctx) ? "rgba(0,0,0,.45)" : "rgba(20,60,110,.22)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; ctx.fillStyle = X.dk(ctx) ? "#16243a" : "#ffffff"; X.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.restore(); }); };
X.M = M; X.Q = Q;
})(window.SFA && SFA.LX8);
/* </v10 styles> */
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

var UI = SFA.st, P = SFA.draw.palette;

/* nuage de points par groupe : jitter déterministe, moyenne en trait */
function dots(c, S, ax, groups, opt){
  groups.forEach(function(g, gi){
    var cx = ax.X(gi + 0.5), w = Math.min(44, (ax.R - ax.L) / groups.length / 3.2);
    g.v.forEach(function(v, j){ var jit = ((j * 37 + gi * 11) % 17 - 8) / 8 * w; if (v >= opt.y0 && v <= opt.y1) S.draw.dot(c, cx + jit, ax.Y(v), g.v.length > 40 ? 3 : 4.6, S.draw.tint(g.color, .82)); });
    var m = ST.mean(g.v); S.draw.line(c, cx - w - 14, ax.Y(m), cx + w + 14, ax.Y(m), P.ink, 3);
    S.draw.label(c, g.name, cx, ax.B + 20, {size: 12.5, color: g.color});
  });
}

SFA.sim({
  id:"us-c08-student-deux-echantillons", ch:"c08", tag:"Classique · P1",
  titre:"Student pour deux échantillons indépendants",
  resume:"Différence de moyennes, écart-type, t, degrés de liberté, p-valeur et IC de la différence, sur un tirage simulé.",
  but:"Deux groupes de patients (contrôle et traité), pression systolique. Règle la vraie baisse due au traitement (ou glisse le trait du groupe traité), la dispersion et les effectifs, puis tire de nouveaux échantillons : la décision varie d'un tirage à l'autre.",
  aRetenir:"t = (x̄₁ − x̄₂)/ES, avec ES = s<sub>p</sub>√(1/n₁ + 1/n₂) (variance combinée, ν = n₁ + n₂ − 2) ou version de Welch (variances différentes). L'IC de la différence est (x̄₁ − x̄₂) ± t·ES : il contient 0 si et seulement si p &gt; 0,05.",
  piege:"Même avec un effet réel, un petit tirage peut donner p &gt; 0,05 : c'est un manque de puissance, pas une preuve d'absence d'effet.",
  build:function(k,S){
    var c=UI.canvas(k,300,.66,380), c2=UI.canvas(k,120,.26,150);
    var d=k.slider("Vraie baisse due au traitement",0,15,0.5,6,"mmHg");
    var sg=k.slider("Écart-type σ (dans chaque groupe)",5,25,1,12,"mmHg");
    var n1=k.slider("Effectif du groupe contrôle",5,80,1,15,"");
    var n2=k.slider("Effectif du groupe traité",5,80,1,15,"");
    var mt=k.seg("Variances",[["eq","égales (Student)"],["w","Welch"]],"eq");
    var seed=5, ro=k.readouts(["Différence observée","t","Degrés de liberté","p-valeur","IC 95 % de la différence"]);
    var nt=k.note("","");
    var rep=null;
    function study(r){
      var i,a=[],b=[]; for(i=0;i<n1.value;i++) a.push(130+sg.value*ST.randn(r)); for(i=0;i<n2.value;i++) b.push(130-d.value+sg.value*ST.randn(r));
      var m1=ST.mean(a), m2=ST.mean(b), v1=Math.pow(ST.sd(a),2), v2=Math.pow(ST.sd(b),2), N1=n1.value, N2=n2.value, es, df;
      if(mt.value==="eq"){ var sp2=((N1-1)*v1+(N2-1)*v2)/(N1+N2-2); es=Math.sqrt(sp2*(1/N1+1/N2)); df=N1+N2-2; }
      else { es=Math.sqrt(v1/N1+v2/N2); df=Math.pow(v1/N1+v2/N2,2)/(v1*v1/(N1*N1*(N1-1))+v2*v2/(N2*N2*(N2-1))); }
      var diff=m1-m2, t=diff/es, p=2*(1-ST.tcdf(Math.abs(t),df)), h=ST.tppf(0.975,df)*es;
      return {a:a,b:b,m1:m1,m2:m2,diff:diff,t:t,p:p,h:h,df:df};
    }
    k.button("Nouveau tirage",function(){ seed++; rep=null; },true);
    k.button("Répéter 200 études",function(){ var r=ST.rng(seed*131+7), z=0; for(var i=0;i<200;i++){ if(study(r).p<0.05) z++; } rep={z:z,d:d.value,sg:sg.value,n1:n1.value,n2:n2.value}; });
    var lay={};
    UI.drag(c,function(){ return lay.ax?[{id:"m",x:lay.ax.X(1.5),y:lay.ax.Y(lay.m2),r:20,dist:function(q){ return Math.hypot(Math.max(0,Math.abs(q.x-lay.ax.X(1.5))-60),q.y-lay.ax.Y(lay.m2)); }}]:[]; },
      function(id,q){ var shift=130-lay.ax.iy(q.y)+(lay.m2-(130-d.value)); /* le trait suit le pointeur */ d.set(UI.clamp(Math.round((130-lay.ax.iy(q.y)+(130-d.value-lay.m2))*2)/2,0,15)); k.redraw(); });
    k.draw(function(){
      var r=ST.rng(seed*7727+n1.value*31+n2.value), s=study(r);
      c.clear(); c2.clear(); lay.m2=s.m2;
      var ax=S.draw.axes(c,{x0:0,x1:2,y0:70,y1:190,yl:"pression systolique (mmHg)",stepX:100,l:54,hideZero:true,t:20,b:38}); lay.ax=ax;
      dots(c,S,ax,[{name:"Contrôle (n = "+n1.value+")",v:s.a,color:P.grey},{name:"Traité (n = "+n2.value+")",v:s.b,color:P.mat}],{y0:70,y1:190});
      UI.hint(c,"glisse le trait du groupe traité",ax.X(1.5),ax.T+14,P.mat);
      /* IC de la différence */
      var L=40,R=c2.W-24, x0=-25,x1=35, X=function(v){ return L+(v-x0)/(x1-x0)*(R-L); };
      UI.haxis(c2,x0,x1,L,24,c2.H-36,10,"différence des moyennes, contrôle − traité (mmHg)");
      var inside=s.diff-s.h<=0&&0<=s.diff+s.h, col=inside?P.red:P.green, y=c2.H-62;
      S.draw.line(c2,X(0),12,X(0),c2.H-36,P.ink,1.8,[5,4]); S.draw.label(c2,"0 : pas de différence",X(0)+6,12,{color:P.ink,align:"left",size:10.5});
      S.draw.line(c2,X(s.diff-s.h),y,X(s.diff+s.h),y,col,6); S.draw.dot(c2,X(s.diff),y,7.5,P.mat);
      S.draw.line(c2,X(d.value),y-14,X(d.value),y+14,S.draw.tint(P.violet,.9),2.4);
      S.draw.label(c2,"vraie différence",X(d.value),y-20,{color:P.violet,size:10.5});
      ro.set(0,S.fmt(s.diff,1)+" mmHg"); ro.set(1,S.fmt(s.t,2)); ro.set(2,S.fmt(s.df,1)); ro.set(3,ST.pval(s.p)); ro.set(4,"["+S.fmt(s.diff-s.h,1)+" ; "+S.fmt(s.diff+s.h,1)+"]");
      var txt=(s.p<0.05?"p < 0,05 : l'IC de la différence exclut 0, la différence est significative."  :"p ≥ 0,05 : l'IC de la différence contient 0 (barre rouge), pas de différence détectable avec ce tirage.");
      if(rep&&rep.d===d.value&&rep.sg===sg.value&&rep.n1===n1.value&&rep.n2===n2.value) txt+=" Sur 200 études répétées : "+rep.z+" significatives, soit une puissance d'environ "+S.fmt(rep.z/2,0)+" %.";
      nt.set(txt,s.p<0.05?"ok":"warn");
    });
  }
});

/* aides de dessin des simulations refaites en vague 7 (29/12/2026) : style « schéma 2D » et « labo épuré », nuit comprise (mode studio) ; propres à ce fichier */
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
  /* titres d'une démo : [[début, grand, petit, options], …] ; le dernier commencé au temps t */
  X.titre = function(t, L){ var h = L[0]; L.forEach(function(z){ if (t >= z[0]) h = z; }); return h; };
  X.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ kd = kd || ""; if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  X.sg = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9 ? " = " : " ≈ "; };
  /* nombre sans zéro inutile */
  X.nz = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* anneau qui signale un objet à attraper */
  X.appel = function(ctx, x, y, r, col, T){ var u = (T * 0.8) % 1; ctx.save(); ctx.strokeStyle = X.rgba(col, 0.6 * (1 - u)); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r + 6 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); };
  X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); u = X.clamp(u, 0, 1); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
  /* silhouette rapide (image gardée en mémoire), pour les foules : mêmes proportions que X.perso */
  var SP = {}, SN = 0; X.pion = function(ctx, x, y, r, col, al){ var dk = X.dk(ctx), q = Math.max(1.5, Math.round(r * 4) / 4), key = col + (dk ? "n" : "j") + q, s = SP[key], z = 4;
    if (!s){ if (++SN > 300){ SP = {}; SN = 1; } s = SP[key] = document.createElement("canvas"); s.width = s.height = Math.ceil(q * 4 + 4) * z; var g = s.getContext("2d"); g.scale(z, z); X.perso(g, q * 2 + 2, q * 1.3 + 2, q, X.nt(ctx, col), {bord: dk ? X.N.card : "#ffffff"}); }
    var k = r / q, w = s.width / z * k; ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.drawImage(s, x - (q * 2 + 2) * k, y - (q * 1.3 + 2) * k, w, w); ctx.restore(); };
  X.losange = function(ctx, x, y, a, b, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - b); ctx.lineTo(x + a, y); ctx.lineTo(x, y + b); ctx.lineTo(x - a, y); ctx.closePath(); ctx.fill(); };
  /* fond de zone, transparent, le même de jour et de nuit */
  X.zone = function(ctx, x, y, w, h, col, a, r){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, r || 0); ctx.fillStyle = X.rgba(X.nt(ctx, col), a); ctx.fill(); }); };
  X.trait = function(ctx, x0, y0, x1, y1){ X.raw(ctx, function(){ X.line(ctx, [[x0, y0], [x1, y1]], X.dk(ctx) ? "#8a97aa" : "#5f6b7a", 1.5); }); };
  /* p-valeur arrondie à deux chiffres significatifs au moins (trois décimales), jamais « 0,000 » ni « 1,000 » */
  X.pv = function(p){ return p < 0.0001 ? " < 0,0001" : p >= 0.9995 ? (p > 0.99995 ? " = 1" : " > 0,999") : " ≈ " + X.fx(p, p < 0.001 ? 4 : p < 0.1 ? 3 : 2); };
})(LX);

(function(){
var D = LX;
/* refonte vague 7 (29/12/2026) : 12 patients côte à côte, chacun avec sa flèche avant → après ; on les confond en deux groupes (le test indépendant), puis on aligne leurs départs : il ne reste que les différences (le test apparié) */
var SIG = 15, GR = 14;   /* même tirage de départ que l'ancienne version de la page */
SFA.sim({
  id: "us-c08-student-apparie", ch: "c08", tag: "Classique · gain de puissance",
  titre: "Avant / après : l'avantage de l'appariement",
  resume: "Les mêmes patients mesurés deux fois : en alignant leurs départs, on ne garde que les différences, et l'erreur standard fond.",
  but: "Chaque colonne est un patient : sa tension avant (rond gris) et après traitement (rond bleu). Fais glisser un rond bleu à la souris ou au doigt, ou change la vue : par patient, deux groupes mélangés, départs alignés. Compare les deux intervalles du bas : même écart moyen, deux erreurs standard.",
  aRetenir: "Test apparié : on analyse les différences individuelles d<sub>i</sub> = après − avant, t = d̄/(s<sub>d</sub>/√n), ν = n − 1. Plus la corrélation avant/après est forte, plus s<sub>d</sub> est petit, plus le test est puissant. Condition : des différences à peu près normales, surtout si n est petit.",
  piege: "Données appariées analysées comme deux groupes indépendants : on perd de la puissance (dès que la corrélation est nettement positive). À l'inverse, deux groupes indépendants ne doivent jamais être « appariés » artificiellement.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 31.8;
    var vue = k.seg("Vue", [["pat", "par patient"], ["gr", "deux groupes"], ["al", "départs alignés"]], "pat", function(){ stop(); });
    var d = k.slider("Vraie baisse moyenne", 0, 12, 0.5, 5, "mmHg", function(){ stop(); }), rho = k.slider("Corrélation avant/après ρ", 0, 0.95, 0.05, 0.8, "", function(){ stop(); }), n = k.slider("Nombre de patients n", 6, 40, 1, 12, "", function(){ stop(); tire(st.seed); });
    k.button("Nouveau tirage", function(){ stop(); tire(1 + Math.floor(Math.random() * 1e6)); }, true); k.button("Annuler mes gestes", function(){ stop(); st.dy = {}; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Écart moyen d̄ (après − avant)", "Écart-type des différences", "p, test apparié", "p, deux groupes indépendants"]), nt = D.note(k);
    var st = {z: [], dy: {}, a: 1, b: 1, g: 0, al: 0, ia: 1, ii: 1, fo: 0, T: 0, wake: 7, drag: -1, lo: 100, hi: 170, i0: -25, i1: 15};
    function tire(seed){ var r = ST.rng(seed * 9973 + n.value), i; st.seed = seed; st.z = []; st.dy = {}; for (i = 0; i < n.value; i++) st.z.push([ST.randn(r), ST.randn(r), ST.randn(r)]); }
    function calc(){ var N = st.z.length, sb = SIG * Math.sqrt(rho.value), sw = SIG * Math.sqrt(1 - rho.value), o = {n: N, x: [], y: [], d: []}, i; for (i = 0; i < N; i++){ var ba = 140 + sb * st.z[i][0]; o.x.push(ba + sw * st.z[i][1]); o.y.push(ba - d.value + sw * st.z[i][2] + (st.dy[i] || 0)); o.d.push(o.y[i] - o.x[i]); }
      o.m = ST.mean(o.d); o.s = ST.sd(o.d); o.es = o.s / Math.sqrt(N); o.t = o.m / o.es; o.p = 2 * ST.tcdf(-Math.abs(o.t), N - 1); o.h = ST.tppf(0.975, N - 1) * o.es; o.mx = ST.mean(o.x); o.my = ST.mean(o.y); o.sx = ST.sd(o.x); o.sy = ST.sd(o.y);
      var u = o.sx * o.sx / N, v = o.sy * o.sy / N; o.ei = Math.sqrt(u + v); o.nu = Math.pow(u + v, 2) / ((u * u + v * v) / (N - 1)); o.ti = o.m / o.ei; o.pi = 2 * ST.tcdf(-Math.abs(o.ti), o.nu); o.hi = ST.tppf(0.975, o.nu) * o.ei; o.bas = o.d.filter(function(q){ return q < 0; }).length; return o; }
    function borne(o, al){ var a = Math.min.apply(null, o.x.concat(o.y)), b = Math.max.apply(null, o.x.concat(o.y)); if (al){ a = Math.min(a, o.mx + Math.min.apply(null, o.d)); b = Math.max(b, o.mx + Math.max.apply(null, o.d)); } return [Math.floor((a - 4) / 10) * 10, Math.ceil((b + 4) / 10) * 10]; }
    function stop(){ if (demo.on) rho.set(Math.round(rho.value * 20) / 20); demo.stop(); st.a = st.b = st.ia = st.ii = 1; st.fo = 0; }
    var X0 = null, X1 = null, R1 = 0.1;
    function start(){ d.set(5); n.set(12); rho.set(0.8); tire(GR); X0 = calc(); st.lo = borne(X0)[0]; st.hi = borne(X0)[1]; drive(0); }
    function cal(){ d.set(5); n.set(12); rho.set(R1); tire(GR); X1 = calc(); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var e = function(a, b){ return D.ease(D.u(t, a, b)); }; st.a = D.u(t, 0.05, 2); st.b = D.u(t, 2.4, 4.1); st.g = e(6.4, 7.6) - e(12, 13.1); st.al = e(14.2, 15.6) - e(24.2, 24.9); st.ii = D.u(t, 7.9, 8.8); st.ia = D.u(t, 16.1, 16.9); st.fo = D.u(t, 20, 20.4) - D.u(t, 23.8, 24.1);
      rho.set(D.lerp(0.8, R1, e(25.1, 27.3))); vue.set(t > 6.4 && t < 12 ? "gr" : t > 14.2 && t < 24.2 ? "al" : "pat"); }
    function pt(p){ return "p" + D.pv(p); }
    function titre(t){ var m = "− " + D.fx(Math.abs(X0.m), 1); return D.titre(t, [[0, "La tension a-t-elle baissé ?", ["12 patients, mesurés avant puis après un traitement", "12 patients, avant et après"]],
        [2.3, "Puis après le traitement", ["un trait par patient, de l'avant à l'après", "un trait par patient"]],
        [4.2, "Après : " + X0.bas + " baisses sur 12", ["écart moyen : " + m + " mmHg. Hasard ou effet ?", "écart moyen : " + m + " mmHg"]],
        [6.4, "Comme deux groupes distincts ?", ["on oublie qui est qui, et on compare les moyennes", "on oublie qui est qui"]],
        [8.8, [[pt(X0.pi) + " : non significatif", D.OTX]], ["les patients diffèrent trop entre eux : l'écart s'y noie", "l'écart se noie entre les patients"]],
        [11.9, "Mais ce sont les mêmes !", ["chaque patient est son propre témoin", "chacun est son propre témoin"]],
        [14.1, "On aligne les départs", ["il ne reste que les différences après − avant", "il ne reste que les différences"]],
        [16.9, [[pt(X0.p) + " : significatif à 5 %", D.BLUE]], ["même écart moyen, erreur standard près de 3 fois plus petite", "erreur standard près de 3 fois plus petite", "erreur près de 3 fois plus petite"]],
        [20, "Tout est dans l'erreur standard", ["elle ne compte que la dispersion des différences", "seules les différences comptent"]],
        [24, "Patients moins réguliers ?", ["autre exemple : l'après suit moins bien l'avant (corrélation 0,1)", "autre exemple : corrélation 0,1 au lieu de 0,8", "autre exemple : corrélation 0,1"]],
        [27.1, [["L'avantage fond : " + pt(X1.p), D.OTX]], ["erreur standard " + D.fx(X1.ei / X1.es, 1) + " fois plus petite, contre près de 3 fois avant", "erreur standard " + D.fx(X1.ei / X1.es, 1) + " fois plus petite, contre près de 3", "erreur " + D.fx(X1.ei / X1.es, 1) + " fois plus petite, au lieu de " + D.fx(X0.ei / X0.es, 1)]],
        [29.5, "Mêmes patients ? Test apparié", ["c'est le plan de l'étude qui choisit le test, pas la p-valeur", "le plan de l'étude choisit le test"]]]); }
    /* ---- gestes : un rond bleu ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), j = -1, bd = 17; (G.pt || []).forEach(function(z, i){ var e = Math.hypot(z[0] - p.x, z[1] - p.y); if (e < bd){ bd = e; j = i; } });
      if (type === "move"){ c.cv.style.cursor = j >= 0 ? "ns-resize" : "default"; return; }
      if (type === "down" && j >= 0){ stop(); st.drag = j; st.off = G.pt[j][1] - p.y; }
      if (type === "drag" && st.drag >= 0){ var o = calc(), i = st.drag, v = G.inv(D.clamp(p.y + st.off, G.T, G.B)) + st.al * (o.x[i] - o.mx); st.dy[i] = (st.dy[i] || 0) + Math.round(v) - o.y[i]; }
      if (type === "up") st.drag = -1; k.redraw(); });
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, o = calc(), N = o.n, i, h, GA = "#6a7079", f1 = function(v){ return (v < -0.05 ? "− " : v > 0.05 ? "+ " : "") + D.fx(Math.abs(v), 1); };
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [["Apparié : " + pt(o.p), D.BLUE]], ["en deux groupes indépendants (à tort) : " + pt(o.pi) + " ; même écart moyen " + f1(o.m) + " mmHg", "deux groupes (à tort) : " + pt(o.pi) + " ; écart " + f1(o.m), "deux groupes (à tort) : " + pt(o.pi)]);
      /* ---- les patients ---- */
      var y0 = 90, hA = 302, L = 54, R = W - 26, T = y0 + 42, B = y0 + hA - 74, Y = function(v){ return B - (v - st.lo) / (st.hi - st.lo) * (B - T); }, g = st.g, al = st.al, pas = (R - L) / N, X = function(q){ return L + (q + 0.5) * pas; }, rs = Math.min(9, pas / 3.7), rp = Math.min(6, Math.max(3, pas * 0.24)), xg = [L + (R - L) * 0.27, L + (R - L) * 0.73]; G.inv = function(y){ return st.lo + (B - y) / (B - T) * (st.hi - st.lo); }; G.T = T; G.B = B; D.card(ctx, 10, y0, W - 20, hA);
      D.fit(ctx, al > 0.5 ? ["écart à la tension de départ (mmHg)", "écart au départ (mmHg)"] : ["tension systolique (mmHg)", "tension (mmHg)"], 22, y0 + 18, W * 0.5, {s: 13.5, w: 800, a: "left"});
      var lx = W - 22; [["après", D.BLUE], ["avant", GA]].forEach(function(q){ var w = D.T(ctx, q[0], lx, y0 + 18, {s: 13.5, w: 800, c: q[1], a: "right"}); D.disc(ctx, lx - w - 11, y0 + 18, 5, q[1]); lx -= w + 30; });
      /* graduations : tension, puis écart au départ (0 à la hauteur de la moyenne « avant ») */
      var gr = []; for (var pg = st.hi - st.lo > 81 ? 20 : 10, v = Math.ceil(st.lo / pg - 0.02) * pg; v <= st.hi + 0.1; v += pg) gr.push([v, String(v), 1 - D.u(al, 0, 0.4)]); for (v = -40; v <= 40; v += 10){ var yv = o.mx + v; if (yv >= st.lo && yv <= st.hi) gr.push([yv, v < 0 ? "−" + -v : v > 0 ? "+" + v : "0", D.u(al, 0.6, 1)]); }
      gr.forEach(function(q){ if (q[2] <= 0) return; ctx.save(); ctx.globalAlpha = q[2]; D.raw(ctx, function(){ D.line(ctx, [[L - 4, Y(q[0])], [R, Y(q[0])]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); }); D.T(ctx, q[1], L - 10, Y(q[0]), {s: 12.5, w: 600, c: D.MUT, a: "right"}); ctx.restore(); });
      if (al > 0){ ctx.save(); ctx.globalAlpha = al; D.trait(ctx, L - 4, Y(o.mx), R, Y(o.mx)); ctx.restore(); }
      G.pt = []; var ys = B + 23, dev = [];
      for (i = 0; i < N; i++){ var a = on ? D.u(st.a * N * 1.15 - i, 0, 1.6) : 1, b = on ? D.u(st.b * N * 1.15 - i, 0, 1.6) : 1, dec = al * (o.x[i] - o.mx), jx = ((i * 7) % 11 - 5) / 5 * Math.min(34, (R - L) * 0.09), xa = D.lerp(X(i), xg[0] + jx, g), xb = D.lerp(X(i), xg[1] + jx, g), ya = Y(o.x[i] - dec), yb = Y(o.y[i] - dec), col = o.d[i] < 0 ? D.BLUE : D.mix(D.BLUE, D.RED, (on ? D.u(t, 4.2, 4.5) : 1) * (1 - D.u(g, 0.2, 0.6))); if (a <= 0) continue;
        D.pion(ctx, X(i), ys, rs, i === st.drag ? D.ORANGE : D.TONS[i % 4], D.u(a, 0, 0.3) * (1 - D.u(g, 0, 0.5))); dev.push([xa, ya, xb, yb, a, b, col]);
        if (g < 1) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.5 * (1 - g) * a; D.line(ctx, [[X(i), Math.max(ya, yb) + rp + 3], [X(i), ys - rs - 3]], dk ? "rgba(150,175,215,.35)" : "rgba(95,115,145,.35)", 1, [2, 3]); ctx.restore(); });
        if (b > 0 && g < 1){ ctx.save(); ctx.globalAlpha = 1 - g; var ye = D.lerp(ya, yb, D.ease(b)), le = Math.abs(ye - ya); if (le > rp * 2 + 1) D.line(ctx, [[xa, ya + (ye > ya ? 1 : -1) * rp], [xb, ye]], col, Math.max(2, rp * 0.62)); ctx.restore(); } }
      dev.forEach(function(q, z){ D.disc(ctx, q[0], D.lerp(q[1] - 14, q[1], D.ease(q[4])), (rp + 1.8) * D.u(q[4], 0, 0.6), GA); if (q[5] > 0){ var ye = D.lerp(q[1], q[3], D.ease(q[5])); D.raw(ctx, function(){ D.disc(ctx, q[2], ye, rp + 0.9, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, q[2], ye, rp, q[6]); } G.pt[z] = [q[2], q[3]]; });
      if (!on && st.drag < 0 && G.pt.length) D.appel(ctx, G.pt[0][0], G.pt[0][1], rp + 1, D.BLUE, st.T);
      if (st.drag >= 0){ var pj = G.pt[st.drag], tj = al > 0.5 ? f1(o.d[st.drag]) + " mmHg" : D.fx(o.y[st.drag], 0) + " mmHg", wj = D.tagW(ctx, tj, 13.5); D.tag(ctx, tj, D.clamp(pj[0], L + wj / 2, R - wj / 2), Math.max(T, pj[1] - 22), {s: 13.5, c: D.BLUE}); }
      /* deux groupes : moyenne ± écart-type de chacun */
      if (g > 0.4){ ctx.save(); ctx.globalAlpha = D.u(g, 0.5, 1); [[xg[0], o.mx, o.sx, "avant", GA, -1], [xg[1], o.my, o.sy, "après", D.BLUE, 1]].forEach(function(q){ var xx = q[0] + q[5] * Math.min(52, (R - L) * 0.13), ec = 7; D.line(ctx, [[xx, Y(q[1] - q[2])], [xx, Y(q[1] + q[2])]], q[4], 4); D.line(ctx, [[xx - ec, Y(q[1] - q[2])], [xx + ec, Y(q[1] - q[2])]], q[4], 3); D.line(ctx, [[xx - ec, Y(q[1] + q[2])], [xx + ec, Y(q[1] + q[2])]], q[4], 3); D.losange(ctx, xx, Y(q[1]), 8, 8, D.RED);
          if (mob){ D.T(ctx, q[3], q[0], ys - 2, {s: 14.5, w: 800, c: q[4]}); D.T(ctx, D.fx(q[1], 1) + " ± " + D.fx(q[2], 1), q[0], ys + 17, {s: 14.5, w: 800, c: q[4]}); } else D.fit(ctx, [q[3] + " : " + D.fx(q[1], 1) + " ± " + D.fx(q[2], 1)], q[0], ys + 8, (R - L) / 2 - 12, {s: 14.5, w: 800, c: q[4]}); }); ctx.restore(); }
      /* départs alignés : écart moyen */
      if (al > 0.5){ ctx.save(); ctx.globalAlpha = D.u(al, 0.6, 1); D.line(ctx, [[L, Y(o.my)], [R, Y(o.my)]], D.RED, 2.6, [7, 4]); ctx.restore(); }
      if (g < 0.5){ if (al > 0.5) D.fit(ctx, ["pointillé : écart moyen d̄ = " + f1(o.m) + " mmHg", "écart moyen d̄ : " + f1(o.m) + " mmHg"], (L + R) / 2, y0 + hA - 14, W - 60, {s: 13.5, w: 800, c: D.RED});
        else if (on && t < 4.2) D.T(ctx, "un patient par colonne", (L + R) / 2, y0 + hA - 14, {s: 13.5, w: 800, c: D.MUT}); else D.seg(ctx, mob ? [["bleu : baisse", D.BLUE], ["  ·  ", D.MUT], ["rouge : hausse", D.RED]] : [["trait bleu : la tension baisse", D.BLUE], ["  ·  ", D.MUT], ["rouge : elle monte", D.RED]], (L + R) / 2, y0 + hA - 14, 13.5, "center"); }
      /* ---- les deux tests, sur la même échelle ---- */
      var yb2 = y0 + hA + 8, hB = 610 - yb2, L2 = 30, R2 = W - 30, a0 = on ? -25 : st.i0, a1 = on ? 15 : st.i1, XX = function(v){ return L2 + (v - a0) / (a1 - a0) * (R2 - L2); }, ax = 610 - 27, fo = st.fo; D.card(ctx, 10, yb2, W - 20, hB);
      if (fo < 0.5){ ctx.save(); ctx.globalAlpha = 1 - 2 * fo; D.fit(ctx, ["écart moyen et son IC à 95 % (mmHg)", "écart moyen, IC à 95 % (mmHg)"], 22, yb2 + 18, W - 44, {s: 13.5, w: 800, a: "left"});
        for (v = Math.ceil(a0 / 10) * 10; v <= a1; v += 10) if (v !== 0 && XX(v) > 34 && XX(v) < W - 34) D.T(ctx, (v < 0 ? "−" : "+") + Math.abs(v), XX(v), ax + 13, {s: 12.5, w: 600, c: D.MUT}); D.T(ctx, "0", XX(0), ax + 13, {s: 13, w: 800});
        D.line(ctx, [[XX(0), yb2 + 32], [XX(0), ax]], D.INK, 1.6, [5, 4]); D.trait(ctx, L2 - 6, ax, R2 + 6, ax);
        if (!on || t >= 6.4) ligne(yb2 + 48, !on || t >= 11.9 ? ["deux groupes (à tort)", "2 groupes (à tort)"] : ["deux groupes"], o.hi, o.pi, D.ORANGE, D.OTX, st.ii); if (!on || t >= 14.1) ligne(yb2 + 109, ["test apparié"], o.h, o.p, D.BLUE, D.BLUE, st.ia);
        if (on && t < 6.4){ ctx.save(); ctx.globalAlpha = 1 - D.u(t, 6.2, 6.4); if (t < 4.2) D.T(ctx, "écart moyen : ?", XX(0) - 12, yb2 + 72, {s: 15, w: 800, c: D.MUT, a: "right"}); else { var e0 = D.ease(D.u(t, 4.2, 4.7)); D.T(ctx, "écart moyen " + f1(o.m), XX(0) - 12, yb2 + 66, {s: 15, w: 800, c: D.RED, a: "right"}); D.line(ctx, [[XX(0), yb2 + 92], [XX(o.m * e0), yb2 + 92]], D.RED, 2.4); D.losange(ctx, XX(o.m * e0), yb2 + 92, 8, 8, D.RED); } ctx.restore(); } ctx.restore(); }
      function ligne(y, T1, hh, p, col, ct, av){ if (av <= 0){ D.fit(ctx, T1, 22, y, W * 0.5, {s: 14, w: 800, c: D.MUT, a: "left", halo: true}); D.T(ctx, "p = ?", W - 22, y, {s: 15, w: 800, c: D.MUT, a: "right", halo: true}); return; }
        var e = D.ease(av); D.fit(ctx, T1, 22, y, W * 0.5, {s: 14, w: 800, c: ct, a: "left", halo: true}); if (av < 0.999) D.T(ctx, "p = ?", W - 22, y, {s: 15, w: 800, c: D.MUT, a: "right", halo: true}); else D.T(ctx, pt(p), W - 22, y, {s: 16, w: 800, c: ct, a: "right", halo: true}); D.barre(ctx, XX(o.m - hh * e), XX(o.m + hh * e), y + 21, 20, W - 20, col, 5.5, 7); D.raw(ctx, function(){ D.losange(ctx, D.clamp(XX(o.m), 26, W - 26), y + 21, 9, 9, dk ? D.N.card : "#ffffff"); }); D.losange(ctx, D.clamp(XX(o.m), 26, W - 26), y + 21, 6.8, 6.8, D.RED); }
      /* le calcul : t = écart moyen / erreur standard */
      if (fo > 0.5){ ctx.save(); ctx.globalAlpha = 2 * fo - 1; var fs = mob ? 14.5 : 17, m1 = "− " + D.fx(Math.abs(o.m), 2); D.fit(ctx, ["t = écart moyen / erreur standard"], 22, yb2 + 18, W - 44, {s: 13.5, w: 800, a: "left"});
        D.T(ctx, "deux groupes (à tort) :", 22, yb2 + 48, {s: 13.5, w: 800, c: D.OTX, a: "left"}); formule(["t = ", {f: [[m1], [{q: ["s_{1}²/n + s_{2}²/n"]}]]}, " = ", {f: [[m1], [D.fx(o.ei, 3)]]}, " ≈ − " + D.fx(Math.abs(o.ti), 2)], W / 2, yb2 + 78, D.OTX, D.fx(o.ei, 3));
        D.T(ctx, "apparié :", 22, yb2 + 122, {s: 13.5, w: 800, c: D.BLUE, a: "left"}); formule(["t = ", {f: [["d̄"], ["s_{d}/", {q: ["n"]}]]}, " = ", {f: [[m1], [D.fx(o.es, 3)]]}, " ≈ − " + D.fx(Math.abs(o.t), 2)], W / 2 + (mob ? 20 : 0), yb2 + 156, D.BLUE, D.fx(o.es, 3)); ctx.restore(); }
      function formule(E, x, y, col, den){ var s = fs; while (s > 12.2 && D.eqW(ctx, E, s) > W - 48) s -= 0.2; var x0 = x - D.eqW(ctx, E, s) / 2 + D.eqW(ctx, E.slice(0, 3), s), wf = D.eqW(ctx, [E[3]], s), wd = D.tw(ctx, den, s, 800) + 12; D.eq(ctx, E, x, y, {s: s, c: D.INK, a: "center"}); ctx.strokeStyle = col; ctx.lineWidth = 2; D.rr(ctx, x0 + (wf - wd) / 2, y + s * 0.64 + 1.5 - s * 0.62, wd, s * 1.24, 6); ctx.stroke(); }
      V.end();
      ro.set(0, !on || t >= 4.2 ? f1(o.m) + " mmHg" : "—"); ro.set(1, !on || t >= 14.1 ? D.fx(o.s, 1) + " mmHg" : "—"); ro.set(2, st.ia >= 0.999 ? pt(o.p).replace(/^p ≈ /, "").replace(/^p /, "").replace("<", "&lt;").replace(">", "&gt;") : "—"); ro.set(3, st.ii >= 0.999 ? pt(o.pi).replace(/^p ≈ /, "").replace(/^p /, "").replace("<", "&lt;").replace(">", "&gt;") : "—");
      var def = "La p-valeur est la probabilité, si H₀ est vraie (aucun effet en moyenne), d'obtenir un |t| au moins aussi grand que celui-ci."; if (on) nt("Données fictives, aucun traitement réel. Dans la démo, le tirage est toujours le même, et il est favorable. " + (t < 8.8 ? "" : "Avec 12 patients, une corrélation de 0,8 et une vraie baisse de 5 mmHg, le test apparié n'est significatif qu'environ 4 fois sur 10, et le test indépendant environ 2 fois sur 100. ") + (t < 24 ? t < 16.9 ? "" : "Significatif ne veut pas dire « dû au traitement » : sans groupe témoin, la régression vers la moyenne peut aussi faire baisser la tension. " : "Corrélation 0,1 : celle du modèle ; dans ce petit échantillon, elle vaut environ " + D.fx(corr2(o), 1) + ". ") + def + " Test indépendant : version de Welch.");
      else nt(Object.keys(st.dy).length ? "Tu as modifié des mesures à la main. Écart-type des différences : " + D.fx(o.s, 1) + " mmHg ; test apparié : t ≈ " + D.fx(o.t, 2) + " à " + (N - 1) + " ddl. " + rapport(o) + " " + def + " Données fictives." : "Écart-type des différences : " + D.fx(o.s, 1) + " mmHg, contre " + D.fx(o.sx, 1) + " (avant) et " + D.fx(o.sy, 1) + " (après) entre patients. " + (rho.value >= 0.7 ? "Chaque patient se ressemble avant et après : ses différences sont serrées. " : "") + rapport(o) + " Le test se choisit d'après le plan de l'étude, pas d'après la p-valeur : mêmes patients, donc test apparié. " + (o.p < 0.05 ? "Significatif ne veut pas dire « dû au traitement » : sans groupe témoin, la régression vers la moyenne peut aussi jouer." : "Non significatif ne veut pas dire « sans effet ».") + " Données fictives.", o.p < 0.05 ? "ok" : "warn");
    }
    function corr2(o){ var i, a = 0; for (i = 0; i < o.n; i++) a += (o.x[i] - o.mx) * (o.y[i] - o.my); return a / (o.n - 1) / o.sx / o.sy; }
    /* ce que l'appariement apporte dans cet échantillon-ci : rapport des deux erreurs standard */
    function rapport(o){ var r = o.ei / o.es; return r > 1.05 ? "Ici, l'erreur standard du test apparié est " + D.fx(r, 1) + " fois plus petite." : r > 0.95 ? "Ici, les deux erreurs standard sont presque égales : apparier n'apporte rien." : "Ici, l'erreur standard du test apparié est plus grande : par hasard, avant et après varient en sens contraire."; }
    cal(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), g; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var va = (vue.value === "al") - st.al, vg = (vue.value === "gr") - st.g, s = dt / 0.9; if (st.g > 0 && vue.value === "al") va = 0; if (st.al > 0 && vue.value === "gr") vg = 0; st.al = D.clamp(st.al + D.clamp(va, -s, s), 0, 1); st.g = D.clamp(st.g + D.clamp(vg, -s, s), 0, 1);
        if (st.drag < 0){ var oc = calc(), mh = Math.max(oc.h, oc.hi); g = borne(oc, st.al > 0 || vue.value === "al").concat([Math.min(-25, Math.floor((oc.m - mh - 2) / 5) * 5), Math.max(15, Math.ceil((oc.m + mh + 2) / 5) * 5)]); [["lo", 0], ["hi", 1], ["i0", 2], ["i1", 3]].forEach(function(q){ var e = g[q[1]] - st[q[0]]; st[q[0]] += Math.abs(e) < 0.05 ? e : e * Math.min(1, dt * 7); }); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();

/* <v8 us-c08-anova-intuition> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style schéma 2D : trois nuages, leurs écarts « dans » et « entre » les groupes, et les deux barres dont le rapport est F */
var H = 620, CG = ["#1a5fa8", "#0f7a5c", "#6236c4"], ENT = "#c8372d", DAN = D.MUT, NOM = ["A", "B", "C"];
SFA.sim({
  id:"us-c08-anova-intuition", ch:"c08", tag:"Classique",
  titre:"ANOVA : variance entre groupes contre variance dans les groupes",
  resume:"Trois groupes, deux barres : F compare les écarts entre les moyennes aux écarts des patients dans leur groupe.",
  but:"Trois traitements (cholestérol, valeurs d'exemple). Glisse la moyenne d'un groupe (gros trait) ou règle la dispersion interne : la barre rouge (entre les groupes) doit dépasser le seuil pour conclure.",
  aRetenir:"F = CM<sub>inter</sub>/CM<sub>intra</sub> avec CM<sub>inter</sub> = SC<sub>inter</sub>/(k − 1) et CM<sub>intra</sub> = SC<sub>intra</sub>/(N − k). Un F grand signifie que les moyennes diffèrent plus que ce que la dispersion interne laisse attendre. Conditions : groupes indépendants, valeurs à peu près normales, même dispersion dans chaque groupe.",
  piege:"Plusieurs tests t au lieu d'une ANOVA gonflent le risque de 1re espèce (3 comparaisons à 5 % : jusqu'à 14 %). Une ANOVA significative ne dit pas quels groupes diffèrent : il faut des comparaisons post hoc.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = -1, wake = 5, FC = {}, Z = [], DEF = [5.2, 5.5, 5.9], ms = DEF.slice(), sd = 0.8, ech = null;
    var m1 = k.slider("Moyenne du groupe A", 4, 7, 0.05, 5.2, "mmol/L", stop), m2 = k.slider("Moyenne du groupe B", 4, 7, 0.05, 5.5, "mmol/L", stop), m3 = k.slider("Moyenne du groupe C", 4, 7, 0.05, 5.9, "mmol/L", stop), sg = k.slider("Écart-type intra-groupe", 0.3, 1.5, 0.05, 0.8, "mmol/L", stop), n = k.slider("Effectif par groupe", 5, 40, 1, 10, "", stop), SL = [m1, m2, m3];
    var demo = D.demo(k, function(){ n.set(10); drive(0); }), ro = k.readouts(["SC inter", "SC intra", "F", "ddl", "p-valeur"]), nt = D.note(k);
    function stop(){ if (demo.on && demo.t < 2.6) SL.forEach(function(s, i){ if (Math.abs(s.value - ms[i]) < 0.051) s.set(DEF[i]); }); demo.stop(); lire(); wake = 2; }
    function lire(){ ms = SL.map(function(s){ return +s.value; }); sd = +sg.value; }
    function drive(t){ var u = D.ease(D.u(t, 0.3, 2.2)), g = (DEF[0] + DEF[1] + DEF[2]) / 3; ms = DEF.map(function(m){ return g + (m - g) * u; }); sd = D.lerp(0.8, 0.4, D.ease(D.u(t, 17.3, 19.6))); SL.forEach(function(s, i){ s.set(Math.round(ms[i] * 20) / 20); }); sg.set(Math.round(sd * 20) / 20); }
    (function(){ var r = ST.rng(2468); for (var g = 0; g < 3; g++){ var z = [], i; for (i = 0; i < 40; i++) z.push(ST.randn(r)); var m = ST.mean(z), s = ST.sd(z); Z.push(z.map(function(v){ return (v - m) / s; })); } })();
    function seuil(d1, d2){ if (FC[d2]) return FC[d2]; var lo = 0, hi = 60, i, m; for (i = 0; i < 50; i++){ m = (lo + hi) / 2; if (ST.fcdf(m, d1, d2) < 0.95) lo = m; else hi = m; } return (FC[d2] = lo); }
    var TI = [[0, "Ces trois groupes diffèrent-ils ?"],
      [3.5, [["Écarts ", 0], ["dans", DAN], [" les groupes", 0]], ["de chaque patient à la moyenne de son groupe"]],
      [8, [["Écarts ", 0], ["entre", ENT], [" les groupes", 0]], ["de chaque moyenne à la moyenne générale"]],
      [12.5, [["Entre", ENT], [" ÷ ", 0], ["dans", DAN], [" ≈ 1,9", 0]], ["pas assez : il faudrait dépasser 3,35"]],
      [17, "Et avec moins de dispersion ?"],
      [20.2, [["Rapport ≈ 7,7 : ", 0], ["ils diffèrent", ENT]], ["au moins un groupe s'écarte des autres (p ≈ 0,002)", "au moins un s'écarte (p ≈ 0,002)"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = -1, bd = 24, i; if (!A) return; wake = 6; G.m.forEach(function(z, j){ var d = Math.hypot(Math.max(0, Math.abs(p.x - z[0]) - G.hw), p.y - z[1]); if (d < bd){ bd = d; h = j; } }); if (type === "move"){ c.cv.style.cursor = h >= 0 ? "ns-resize" : "default"; return; }
      if (type === "down" && h >= 0){ var v = ms.slice(), s0 = sd; stop(); drag = h; if (v) { G.e = [A.y0, A.y1]; } } if (type === "drag" && drag >= 0){ SL[drag].set(D.clamp(Math.round(A.iy(p.y) * 20) / 20, 4, 7)); lire(); k.redraw(); } if (type === "up"){ drag = -1; G.e = null; k.redraw(); } });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), N = +n.value, g, i;
      var X = ms.map(function(m, j){ var z = Z[j].slice(0, N), a = ST.mean(z), s = ST.sd(z); return z.map(function(v){ return m + sd * (v - a) / s; }); }), gm = (ms[0] + ms[1] + ms[2]) / 3, ssb = 0, d2 = 3 * N - 3, ssw = d2 * sd * sd; ms.forEach(function(m){ ssb += N * (m - gm) * (m - gm); });
      var cb = ssb / 2, cw = ssw / d2, F = cb / cw, p = 1 - ST.fcdf(F, 2, d2), fc = seuil(2, d2), sig = p < 0.05, fp = p < 0.0001 ? "< 0,0001" : (p > 0.9999 ? "= 1" : "≈ " + D.fx(p, p < 0.001 || Math.abs(p - 0.05) < 0.0006 ? 4 : 3)), fF = D.fx(F, 2), sF = Math.abs(F - +F.toFixed(2)) < 1e-9 ? "=" : "≈";
      if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [["F " + sF + " " + fF + " : ", 0], [sig ? "au-dessus du seuil" : "sous le seuil", sig ? ENT : D.MUT]], sig ? ["p " + fp + " : au moins un groupe diffère des autres", "p " + fp + " : au moins un diffère"] : ["p " + fp + " : pas de différence détectée entre les groupes", "p " + fp + " : pas de différence détectée"]);
      var qd = on ? D.u(t, 3.7, 6.8) : 1, qe = on ? D.ease(D.u(t, 8.2, 9.8)) : 1, qs = on ? D.u(t, 12.5, 13) : 1;
      /* ---- le nuage des trois groupes ---- */
      var lo = 3.4, hi = 7.6; X.forEach(function(v){ v.forEach(function(x){ lo = Math.min(lo, Math.floor((x - 0.1) * 2) / 2); hi = Math.max(hi, Math.ceil((x + 0.1) * 2) / 2); }); }); if (G.e && drag >= 0){ lo = Math.min(lo, G.e[0]); hi = Math.max(hi, G.e[1]); }
      D.card(ctx, 14, 92, W - 28, 318); var yt = [], st = hi - lo > 6 ? 2 : 1; for (i = Math.ceil(lo); i <= hi; i += st) yt.push([i, String(i)]); var L = 48, R = W - (mob ? 62 : 70), T = 130, B = 380, A = G.A = D.plot(ctx, {L:L, R:R, T:T, B:B, x0:0, x1:3, y0:lo, y1:hi, xt:[], yt:yt}); A.y0 = lo; A.y1 = hi; D.T(ctx, mob ? "cholestérol" : "cholestérol (mmol/L)", 28, 109, {s:13.5, w:700, c:D.MUT, a:"left"}); var lw = D.T(ctx, "moyenne générale", W - 28, 109, {s:13.5, w:700, a:"right"}); D.line(ctx, [[W - 28 - lw - 34, 109], [W - 28 - lw - 7, 109]], D.INK, 1.8, [7, 5]);
      var cwid = (R - L) / 3, hw = G.hw = cwid * 0.40; G.m = [];
      /* répartition de chaque groupe, en fond */
      X.forEach(function(v, j){ var cx = A.X(j + 0.5), y; ctx.save(); ctx.beginPath(); ctx.rect(L, T, R - L, B - T); ctx.clip(); ctx.beginPath(); for (i = -32; i <= 32; i++){ y = i / 10; ctx[i > -32 ? "lineTo" : "moveTo"](cx + hw * Math.exp(-y * y / 2), A.Y(ms[j] + sd * y)); } for (i = 32; i >= -32; i--){ y = i / 10; ctx.lineTo(cx - hw * Math.exp(-y * y / 2), A.Y(ms[j] + sd * y)); } ctx.closePath(); ctx.fillStyle = D.rgba(D.nt(ctx, CG[j]), dk ? 0.20 : 0.11); D.raw(ctx, function(){ ctx.fill(); }); ctx.restore(); });
      var yG = A.Y(gm); if (qe > 0) X.forEach(function(v, j){ var cx = A.X(j + 0.5), y1 = D.lerp(yG, A.Y(ms[j]), qe); ctx.save(); ctx.globalAlpha *= on && t > 8 && t < 12.5 ? 0.34 : 0.20; D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, ENT); ctx.fillRect(cx - hw, Math.min(yG, y1), 2 * hw, Math.abs(y1 - yG)); }); ctx.restore(); });
      /* moyenne générale */
      var yg = A.Y(gm); D.line(ctx, [[L, yg], [R + 4, yg]], D.INK, 1.8, [7, 5]); D.T(ctx, D.fx(gm, 2), R + 8, yg, {s:15, w:800, a:"left"});
      /* patients et écarts à la moyenne de leur groupe */
      var rp = N > 25 ? 3.6 : mob ? 4.4 : 5.4; X.forEach(function(v, j){ var cx = A.X(j + 0.5), ym = A.Y(ms[j]); v.forEach(function(x, q){ var px = cx + ((q * 37 + j * 11) % 17 - 8) / 8 * hw * 0.84, py = A.Y(x), e = D.clamp(qd * (N + 3) - q, 0, 3) / 3; if (e > 0) D.line(ctx, [[px, ym], [px, D.lerp(ym, py, e)]], D.rgba(DAN, on && t > 8 && t < 12.5 ? 0.3 : 0.8), 1.7); });
      });
      X.forEach(function(v, j){ var cx = A.X(j + 0.5), ym = A.Y(ms[j]); G.m.push([cx, ym]); D.raw(ctx, function(){ D.line(ctx, [[cx - hw, ym], [cx + hw, ym]], dk ? D.N.card : "#ffffff", 8); }); D.line(ctx, [[cx - hw, ym], [cx + hw, ym]], CG[j], 4.4); });
      X.forEach(function(v, j){ var cx = A.X(j + 0.5);
        v.forEach(function(x, q){ var px = cx + ((q * 37 + j * 11) % 17 - 8) / 8 * hw * 0.84, py = A.Y(x); D.raw(ctx, function(){ D.disc(ctx, px, py, rp + 1.3, dk ? D.N.card : "#ffffff"); D.disc(ctx, px, py, rp, D.nt(ctx, CG[j])); }); }); });
      /* moyennes des groupes, et leur écart à la moyenne générale */
      X.forEach(function(v, j){ var xe = A.X(j + 0.5) + hw + cwid * 0.055, ym = A.Y(ms[j]); if (qe > 0 && Math.abs(ym - yg) > 2){ var y1 = D.lerp(yg, ym, qe); if (Math.abs(y1 - yg) > 11) D.arrow(ctx, xe, yg, xe, y1, ENT, 4, 10); else D.line(ctx, [[xe, yg], [xe, y1]], ENT, 5); } if (!on){ if (drag === j || drag < 0 && j === 1) D.appel(ctx, A.X(j + 0.5) - hw, ym, 8, CG[j], T0); D.dot(ctx, A.X(j + 0.5) - hw, ym, CG[j], 6.5); } D.seg(ctx, [[NOM[j], CG[j]], [(cwid < 155 ? "  " : "  moyenne ") + D.fx(ms[j], 2), CG[j]]], A.X(j + 0.5), B + 17, mob ? 15 : 15.5, "center", 800); });
      /* ---- deux barres : dans, entre ; le seuil vaut Fc fois « dans » ---- */
      var y0 = 420, hb = H - y0 - 14, bx = 32, bw = W - 64; D.card(ctx, 14, y0, W - 28, hb); var cible = on ? 2.45 : Math.max(cb, fc * cw) * 1.14; if (on) ech = cible; else { if (!ech) ech = cible; ech += (cible - ech) * 0.18; if (Math.abs(ech - cible) < cible * 0.002) ech = cible; else wake = Math.max(wake, 0.4); } var u = bw / ech, LB = function(v){ return D.clamp(v * u, 0, bw); };
      function barre(y, h1, v, col, q, txt){ D.T(ctx, txt, bx, y - 11, {s:14.5, w:800, c:col, a:"left"}); D.T(ctx, q >= 1 ? D.fx(v, 2) : "?", bx + bw, y - 11, {s:16, w:900, c:col, a:"right"}); D.raw(ctx, function(){ D.rr(ctx, bx, y, bw, h1, 5); ctx.fillStyle = dk ? "#24354f" : "#e9eef4"; ctx.fill(); var l = LB(v * q); if (l > 1){ D.rr(ctx, bx, y, l, h1, 5); ctx.fillStyle = D.nt(ctx, col); ctx.fill(); } }); }
      barre(y0 + 30, 15, cw, DAN, qd, mob ? "dans les groupes" : "dispersion dans les groupes (CM intra)"); barre(y0 + 76, 19, cb, ENT, qe, mob ? "entre les groupes" : "dispersion entre les groupes (CM inter)");
      if (qs > 0){ ctx.save(); ctx.globalAlpha *= qs; var xs = bx + LB(fc * cw); D.line(ctx, [[xs, y0 + 76], [xs, y0 + 103]], D.INK, 2.6); var ts = "seuil : " + D.fx(fc, 2) + " × " + D.fx(cw, 2), ws = D.tw(ctx, ts, 14, 800); D.T(ctx, ts, D.clamp(xs, bx + ws / 2, bx + bw - ws / 2), y0 + 112, {s:14, w:800}); ctx.restore(); }
      D.eq(ctx, [["F = ", 0], {f:[[["entre", ENT]], [["dans", DAN]]]}, " = ", {f:[[[qe >= 1 ? D.fx(cb, 2) : "?", ENT]], [[qd >= 1 ? D.fx(cw, 2) : "?", DAN]]]}, qs > 0 ? " " + sF + " " + fF : " = ?"], W / 2, y0 + 153, {s:mob ? 18 : 20, a:"center", mx:bw}); V.end();
      var at = on && t < 12.5; ro.set(0, at ? "?" : S.fmt(ssb, 2)); ro.set(1, on && t < 6.8 ? "?" : S.fmt(ssw, 2)); ro.set(2, at ? "?" : S.fmt(F, 2)); ro.set(3, "2 ; " + d2); ro.set(4, at ? "?" : ST.pval(p));
      nt(at ? "Traits gris : écart de chaque patient à la moyenne de son groupe. Flèches rouges : écart de chaque moyenne à la moyenne générale. Un carré moyen (CM) est une somme de carrés divisée par ses degrés de liberté." : (sig ? "p &lt; 0,05 : au moins un groupe diffère des autres. Un test post hoc (Tukey, Bonferroni) dira lesquels." : "Pas de différence détectée entre les moyennes : le hasard seul peut donner de tels écarts.") + " À 5 %, avec 2 et " + d2 + " degrés de liberté, le seuil de F est " + D.fx(fc, 2) + ".", at ? "" : sig ? "ok" : "warn"); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag >= 0) render(); }).play(); drive(0);
  }
});
})();
/* </v8 us-c08-anova-intuition> */

/* <v8 us-c08-tests-rangs-mann-whitney> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D » : chaque temps est relié à sa place dans la file ; la valeur extrême part au loin, sa place ne change pas */
var GA = [118, 121, 124, 126, 129, 131, 134, 137], GB = [125, 128, 132, 135, 138, 141, 144], CA = "#7d828b", H = 600;
var LOI = (function(){ var dp = [], j, r, s; for (j = 0; j <= 8; j++) dp.push({}); dp[0][0] = 1; for (r = 1; r <= 16; r++) for (j = 8; j >= 1; j--) for (s in dp[j - 1]) dp[j][+s + r] = (dp[j][+s + r] || 0) + dp[j - 1][s]; return dp[8]; })();
SFA.sim({
  id:"us-c08-tests-rangs-mann-whitney", ch:"c08", tag:"Original · robustesse",
  titre:"Valeur extrême : test t contre test de rangs",
  resume:"Une seule valeur extrême fait perdre la significativité au test t ; le test de Mann-Whitney, fondé sur les rangs, ne bouge pas.",
  but:"Deux groupes de 8 patients (temps de récupération en minutes, valeurs d'exemple). Attrape le point orange et éloigne-le : le test t ne détecte plus l'écart entre les groupes, le test de rangs si, car ce patient garde la 16e place.",
  aRetenir:"Le test de Mann-Whitney (ou Wilcoxon pour échantillons indépendants) compare les rangs : il ne dépend pas de la taille d'une valeur extrême tant que son rang ne change pas. Il convient aux petits effectifs, aux distributions asymétriques et aux variables ordinales.",
  piege:"Le test de rangs n'est pas « sans hypothèse » : il suppose des distributions de même forme pour interpréter la différence comme un décalage. Si les données sont normales, il est un peu moins puissant que le test t.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.5, T0 = 0, G = {}, drag = false, wake = 5, x = 150, arr = 1;
    var sl = k.slider("Dernière valeur du groupe B", 145, 400, 1, 150, "min", function(){ stop(); });
    k.button("Valeur d'origine", function(){ stop(); sl.set(150); x = 150; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["p test t (Welch)", "Somme des rangs du groupe B", "p Mann-Whitney exact", "Rang de la valeur extrême"]), nt = D.note(k);
    function stop(){ demo.stop(); arr = 1; x = +sl.value; wake = 2; }
    function drive(t){ arr = D.u(t, 0.5, 3); x = D.lerp(150, 300, D.ease(D.u(t, 7.4, 10.4))); sl.set(Math.round(x)); }
    function calc(v){ var B = GB.concat([v]), tri = GA.concat(B).sort(function(a, b){ return a - b; }), W = 0, lo = 0, hi = 0, tot = 0, s, v1 = Math.pow(ST.sd(GA), 2), v2 = Math.pow(ST.sd(B), 2), es = Math.sqrt(v1 / 8 + v2 / 8), mA = ST.mean(GA), mB = ST.mean(B), df = Math.pow(v1 / 8 + v2 / 8, 2) / ((v1 * v1 + v2 * v2) / (64 * 7));
      B.forEach(function(z){ W += tri.indexOf(z) + 1; }); for (s in LOI){ tot += LOI[s]; if (+s <= W) lo += LOI[s]; if (+s >= W) hi += LOI[s]; }
      return {B:B, tri:tri, W:W, pm:Math.min(1, 2 * Math.min(lo, hi) / tot), pt:2 * (1 - ST.tcdf(Math.abs(mB - mA) / es, df)), mA:mA, mB:mB, sA:Math.sqrt(v1), sB:Math.sqrt(v2)}; }
    var TI = [[0, "Un seul patient peut-il tout fausser ?"],
      [3.6, [["Les deux tests voient l'écart", D.GREEN]], ["p ≈ 0,029 et p ≈ 0,038, sous le seuil de 5 %", "p ≈ 0,029 et 0,038, sous 5 %"]],
      [7.2, "Un patient récupère très lentement"],
      [10.7, [["Le test t ne voit plus rien", D.RED]], ["l'écart-type de B passe de 8,4 à 58,8 min", "écart-type de B : de 8,4 à 58,8 min"]],
      [15, [["Le test de rangs n'a pas bougé", D.GREEN]], ["300 min ou 150 min : toujours la 16e place", "toujours la 16e place"]],
      [19.4, [["Oui pour le test t", D.RED], [", "], ["non pour les rangs", D.GREEN]], ["valeur extrême et petit groupe : compare les rangs", "valeur extrême : compare les rangs"]]];
    c.pointer(function(type, q){ var p = V.pt(q), sur = G.ex && Math.hypot(p.x - G.ex[0], p.y - G.ex[1]) < 26; if (type === "move"){ c.cv.style.cursor = sur ? "ew-resize" : "default"; return; }
      if (type === "down" && sur){ stop(); drag = true; G.p0 = p.x; G.u0 = Math.pow((x - 145) / 255, 0.6); G.cs = Math.max(64, V.W - p.x - 16); } if (type === "drag" && drag){ x = Math.round(145 + 255 * Math.pow(D.clamp(G.u0 + (p.x - G.p0) / G.cs, 0, 1), 1 / 0.6)); sl.set(x); } if (type === "up") drag = false; wake = 2; render(); });
    function p3(v){ return v < 0.0005 ? "< 0,001" : "≈ " + D.fx(v, 3); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, xr = Math.round(x), R = calc(xr), Rc = calc(x), i, sig = R.pt < 0.05, dk = D.dk(ctx);
      if (on){ var h = D.titre(t, TI); if (h[2]) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.25)); else { var B = [[h[1]]], z = mob ? 23 : 27; D.card(ctx, 10, 10, W - 20, 72); while (z > 15 && D.segW(ctx, B, z) > W - 46) z -= 0.5; ctx.save(); ctx.globalAlpha *= D.u(t, h[0], h[0] + 0.25); D.seg(ctx, B, 24, 47, z, "left"); ctx.restore(); } }
      else D.head(ctx, W, sig ? [["Les deux tests voient l'écart", D.GREEN]] : [["Test t : non", D.RED], [" · rangs : "], ["oui", D.GREEN]], sig ? ["glisse le point orange vers la droite"] : ["à " + xr + " min, seul le test de rangs voit encore l'écart", "seul le test de rangs voit l'écart"]);
      /* ---- carte du haut : valeurs, moyennes, file des rangs ---- */
      D.card(ctx, 10, 90, W - 20, 332); var L = 44, Rr = W - 34, x0 = Math.min(112, Rc.mB - Rc.sB - 6), x1 = x + 11 + (x - 150) * 0.03, X = function(v){ return L + (v - x0) / (x1 - x0) * (Rr - L); }; 
      D.T(ctx, mob ? "récupération (min)" : "temps de récupération (min)", 24, 109, {s:mob ? 13.5 : 14.5, w:800, a:"left"});
      var lx = W - 24; [["groupe B", D.BLUE], ["groupe A", CA]].forEach(function(g){ var w = D.T(ctx, mob ? g[0].slice(-1) : g[0], lx, 109, {s:14, w:800, c:g[1], a:"right"}); D.disc(ctx, lx - w - 10, 109, 5.5, g[1]); lx -= w + 30; });
      var ya = 147, pas = D.nice((x1 - x0) / (mob ? 5 : 7)), v; D.raw(ctx, function(){ for (v = Math.ceil(x0 / pas) * pas; v <= x1; v += pas) D.line(ctx, [[X(v), ya], [X(v), 262]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)", 1); D.line(ctx, [[L - 6, ya], [Rr + 6, ya]], dk ? "#8a97aa" : "#5f6b7a", 1.4); });
      for (v = Math.ceil(x0 / pas) * pas; v <= x1; v += pas) if (X(v) > L + 2) D.T(ctx, D.fx(v, 0), X(v), ya - 11, {s:12.5, w:700, c:D.MUT});
      /* moyenne ± écart-type */
      [["A", Rc.mA, Rc.sA, CA, 169], ["B", Rc.mB, Rc.sB, D.BLUE, 191]].forEach(function(g){ D.T(ctx, g[0], 27, g[4], {s:15, w:800, c:g[3]}); D.barre(ctx, X(g[1] - g[2]), X(g[1] + g[2]), g[4], L - 8, Rr + 8, g[3], 4, 6); D.raw(ctx, function(){ D.disc(ctx, X(g[1]), g[4], 7.5, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, X(g[1]), g[4], 5.5, g[3]); });
      D.T(ctx, "moyenne ± écart-type", W - 24, 169, {s:12.5, w:700, c:D.MUT, a:"right", halo:true});
      /* file des rangs : 16 places */
      var ys = 346, pl = (W - 44) / 16, rd = Math.min(13.5, pl * 0.455), xs = function(n){ return 22 + (n + 0.5) * pl; }, ypA = 224, ypB = 250; G.ex = [X(x), ypB];
      D.raw(ctx, function(){ for (i = 0; i < 16; i++){ D.disc(ctx, xs(i), ys, rd + 1.2, dk ? "#24344f" : "#e4eaf2"); } });
      var e = D.ease(arr), P = R.tri.map(function(z, n){ var b = R.B.indexOf(z) >= 0, ex = b && n === 15; return {z:ex ? x : z, n:n, b:b, ex:ex, c:ex ? D.ORANGE : b ? D.BLUE : CA}; });
      P.forEach(function(q){ var X0 = X(q.z), Y0 = q.b ? ypB : ypA, f = D.ease(D.u(arr * 1.5, q.n * 0.03, 1 + q.n * 0.03)), xb = xs(q.n), yb = ys - rd - 2, n, Q = []; for (n = 0; n <= 24; n++){ var u = n / 24 * f, s = D.ease(u); Q.push([D.lerp(X0, xb, s), D.lerp(Y0, yb, u)]); } q.f = f; q.q = Q[24]; ctx.save(); ctx.globalAlpha *= q.ex ? 0.95 : 0.5; D.line(ctx, Q, q.c, q.ex ? 2.6 : 1.5); ctx.restore(); });
      P.forEach(function(q){ if (q.ex) return; D.raw(ctx, function(){ D.disc(ctx, X(q.z), q.b ? ypB : ypA, 7.2, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, X(q.z), q.b ? ypB : ypA, 5.8, q.c); });
      if (!on || t > 6.6) D.appel(ctx, G.ex[0], G.ex[1], 11, D.ORANGE, T0); D.raw(ctx, function(){ D.disc(ctx, G.ex[0], G.ex[1], 11, "#ffffff"); D.disc(ctx, G.ex[0], G.ex[1], 9, D.ORANGE); D.disc(ctx, G.ex[0] - 2.8, G.ex[1] - 3, 3, "rgba(255,255,255,.45)"); });
      if (xr > 153) D.T(ctx, xr + " min", G.ex[0] - 17, G.ex[1], {s:15, w:800, c:D.OTX, a:"right", halo:true});
      P.forEach(function(q){ if (q.f < 0.97) return; D.raw(ctx, function(){ D.disc(ctx, xs(q.n), ys, rd, D.nt(ctx, q.c)); D.T(ctx, String(q.n + 1), xs(q.n), ys + 0.5, {s:mob ? 12.3 : 14.5, w:800, c:dk ? "#0d1830" : "#ffffff"}); }); });
      D.fit(ctx, ["leur place dans la file, du plus rapide au plus lent", "leur place, du plus rapide au plus lent"], W / 2, ys + rd + 17, W - 40, {s:13.5, w:700, c:D.MUT});
      var ss = []; P.forEach(function(q){ if (q.b) ss.push(q.n + 1); }); if (arr >= 1) D.seg(ctx, mob ? [["Rangs de B : somme ", D.BLUE], [String(R.W), D.BLUE], [" (au hasard : 68)", D.MUT]] : [[ss.join(" + ") + " = " + R.W, D.BLUE], ["   (au hasard : 68)", D.MUT]], W / 2, 403, mob ? 14.5 : 16, "center");
      /* ---- carte du bas : les deux valeurs p ---- */
      D.card(ctx, 10, 430, W - 20, 160); var pL = mob ? 78 : 92, pR = W - 34, PX = function(z){ return pL + Math.min(z, 0.3) / 0.3 * (pR - pL); }, y1 = 502, y2 = 541, yb = 560; D.fit(ctx, ["p : probabilité d'un écart au moins aussi grand si A et B sont pareils", "p : au moins un tel écart, si A et B sont pareils"], 24, 449, W - 46, {s:mob ? 13.5 : 14.5, w:800, a:"left"});
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(95,211,154,.16)" : "rgba(15,122,92,.13)"; ctx.fillRect(pL, 468, PX(0.05) - pL, yb - 468); D.line(ctx, [[pL, yb], [pR, yb]], dk ? "#8a97aa" : "#5f6b7a", 1.4); [0, 0.1, 0.2, 0.3].forEach(function(z){ D.line(ctx, [[PX(z), yb], [PX(z), yb + 4]], dk ? "#8a97aa" : "#5f6b7a", 1.3); }); });
      D.line(ctx, [[PX(0.05), 468], [PX(0.05), yb + 4]], D.GREEN, 2, [5, 4]); [0, 0.1, 0.2, 0.3].forEach(function(z){ D.T(ctx, D.nz(z, 1), PX(z), yb + 14, {s:12.5, w:700, c:D.MUT}); }); D.T(ctx, "5 %", PX(0.05), yb + 15, {s:13, w:800, c:D.GREEN});
      [["test t", R.pt, y1], ["rangs", R.pm, y2]].forEach(function(g){ var ok = g[1] < 0.05, col = ok ? D.GREEN : D.RED, X1 = PX(g[1]), xt = PX(0.05) + 9; D.T(ctx, g[0], 24, g[2], {s:15.5, w:800, a:"left"}); D.raw(ctx, function(){ D.line(ctx, [[pL, g[2]], [pR, g[2]]], dk ? "rgba(130,160,210,.18)" : "rgba(19,35,58,.10)", 1.5); });
        D.line(ctx, [[pL, g[2]], [X1, g[2]]], col, 5); D.disc(ctx, X1, g[2], 8.5, col); D.raw(ctx, function(){ D.disc(ctx, X1, g[2], 3.4, "#ffffff"); }); if (arr >= 1) D.fit(ctx, ["p " + p3(g[1]) + (ok ? " : écart détecté" : " : écart non détecté"), "p " + p3(g[1]) + (ok ? " : détecté" : " : non détecté")], xt, g[2] - 18, pR - xt, {s:15, w:800, c:col, a:"left"}); });
      V.end();
      ro.set(0, (R.pt < 0.0001 ? "&lt; 0,0001" : "≈ " + D.fx(R.pt, 4))); ro.set(1, R.W + " (68 attendus sous H₀)"); ro.set(2, "≈ " + D.fx(R.pm, 4)); ro.set(3, "16 sur 16");
      nt(sig ? "Écart de " + D.fx(R.mB - R.mA, 1) + " min entre les moyennes : les deux tests le détectent au seuil de 5 %." : "La valeur extrême porte l'écart-type de B à " + D.fx(R.sB, 1) + " min : le test t ne détecte plus l'écart. Son rang, 16, n'a pas changé : le test de rangs le détecte toujours.", sig ? "ok" : "warn"); }
    k.draw(function(){ if (!demo.on) x = +sl.value; wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 us-c08-tests-rangs-mann-whitney> */

/* <v8 us-c08-taille-d-effet-cohen> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : d écrit en grand avec ses nombres, deux cloches qui s'écartent, et 100 duels « un patient de A contre un patient de B » */
var M = D.M, H = 620, MA = 50, SG = 10;
SFA.sim({
  id:"us-c08-taille-d-effet-cohen", ch:"c08", tag:"Lecture d'un essai",
  titre:"La taille d'effet d de Cohen",
  resume:"Deux cloches séparées de d écarts-types, et 100 duels : avec d = 0,5, un patient traité dépasse un témoin 64 fois sur 100.",
  but:"Glisse le sommet de la cloche B (ou le curseur) pour faire varier d = (μ_B − μ_A)/σ : regarde le recouvrement, puis les 100 duels, un patient de A contre un patient de B (répartition attendue). L'effectif ne change que la p-valeur attendue, jamais d. Valeurs d'exemple : μ_A = 50, σ = 10.".replace(/μ_B/g, "μ<sub>B</sub>").replace(/μ_A/g, "μ<sub>A</sub>"),
  aRetenir:"d = différence de moyennes/écart-type commun. Repères usuels (arbitraires) : 0,2 petit ; 0,5 moyen ; 0,8 grand. P(un sujet de B dépasse un sujet de A) = Φ(d/√2). Contrairement à p, d ne dépend pas de n.",
  piege:"Un grand d avec n minuscule peut ne pas être significatif ; un petit d avec n énorme l'est. Les repères 0,2/0,5/0,8 ne remplacent pas le jugement clinique.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, G = {}, drag = false, wake = 5, v = 0.5, DU = [], tl = 0;
    var d = k.slider("Taille d'effet d", 0, 2, 0.05, 0.5, "", stop), n = k.slider("Effectif par groupe", 5, 500, 1, 30, "", stop);
    var demo = D.demo(k, function(){ n.set(30); drive(0); }), ro = k.readouts(["Recouvrement", "P(B dépasse A)", "Part de B au-dessus de la moyenne de A", "t attendu", "p attendue"]), nt = D.note(k);
    function stop(){ if (demo.on) tl = 0; demo.stop(); v = +d.value; wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = t < 3 ? va(t, [[0.1, 0.2], [1.3, 0.5]]) : va(t, [[17.6, 0.5], [19.6, 2], [23.3, 2], [24.1, 0.5]]); d.set(Math.round(v * 20) / 20); }
    /* 100 duels : différences réparties comme la loi normale le prévoit (quantiles), dans un ordre mêlé */
    (function(){ var r = ST.rng(3391), i, j, x, q = []; for (i = 0; i < 100; i++) q.push(Math.SQRT2 * ST.nppf((i + 0.5) / 100)); for (i = 99; i > 0; i--){ j = Math.floor(r() * (i + 1)); x = q[i]; q[i] = q[j]; q[j] = x; } q.forEach(function(e){ var s = D.clamp(Math.SQRT2 * ST.randn(r), -2.4, 2.4) * 0.9; DU.push({a:(s + e) / 2, b:(s - e) / 2, e:e}); }); })();
    var TI = [[0, [["Un effet de "], ["0,5", "RO"], [" : petit ou grand ?"]]],
      [3.5, [["*d*", "RO"], [" compte les écarts-types"]], ["entre les deux moyennes : 5 points d'écart, *σ* = 10"]],
      [8.5, "On tire un patient par groupe"],
      [13, [["B", "OR"], [" dépasse "], ["A", "BL"], [" 64 fois sur 100"]], ["les deux groupes se recouvrent encore à 80 %"]],
      [17.5, [["Et si "], ["*d* = 2", "RO"], [" ?"]]],
      [20, [["B", "OR"], [" dépasse "], ["A", "BL"], [" 92 fois sur 100"]], ["il ne reste que 32 % de recouvrement"]],
      [24.1, [["0,5", "RO"], [" : un effet moyen"]], ["repères usuels : 0,2 petit ; 0,5 moyen ; 0,8 grand"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; wake = 6; var h = Math.hypot(p.x - G.hx, p.y - G.hy) < 26 || (p.y > A.T - 22 && p.y < A.B && Math.abs(p.x - G.hx) < 12); if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; }
      if (type === "down" && h){ stop(); drag = true; G.u = G.un; G.x0 = A.X(0); } if (type === "drag" && drag){ d.set(D.clamp(Math.round((v + (p.x - G.hx) / G.un) * 20) / 20, 0, 2)); v = +d.value; k.redraw(); } if (type === "up") drag = false; });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dd = Math.abs(v - Math.round(v * 20) / 20) < 1e-6 ? Math.round(v * 20) / 20 : v, N = +n.value, ovl = 2 * ST.ncdf(-dd / 2), ps = ST.ncdf(dd / Math.SQRT2), te = dd * Math.sqrt(N / 2), pe = 2 * (1 - ST.tcdf(te, 2 * N - 2)), mot = dd < 0.001 ? "aucun effet" : dd < 0.2 ? "effet négligeable" : dd < 0.5 ? "petit effet" : dd < 0.8 ? "effet moyen" : "grand effet", i;
      var fin = on ? (t < 8.7 ? 0 : t < 11 ? Math.floor((t - 8.7) / 0.76) + 1 : Math.min(100, Math.round(4 + 96 * D.u(t, 11, 12.9)))) : 100, gain = 0; for (i = 0; i < fin; i++) if (DU[i].e < dd) gain++;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], Math.min(D.u(t, h[0], h[0] + 0.3), h[0] === 20 ? 1 - D.u(t, 23.1, 23.4) : 1)); else M.head(ctx, W, [["*d* = " + D.nz(dd, 2), "RO"], [" : " + mot]], ["B dépasse A " + gain + " fois sur 100, " + D.fx(100 * ovl, 0) + " % de recouvrement", "B dépasse A " + gain + " fois sur 100"]);
      /* équation */
      var mb = D.nz(MA + SG * dd, 1); M.eq(ctx, [["*d*", "RO"], " = ", {f:[[["*μ*_{B}", "OR"], " − ", ["*μ*_{A}", "BL"]], [["*σ*", "VE"]]]}, " = ", {f:[[[mb, "OR"], " − ", ["50", "BL"]], [["10", "VE"]]]}, " = ", [D.nz(dd, 2), "RO"]], W / 2, 124, {s:mob ? 29 : 36, mx:W - 36});
      /* deux cloches ; une graduation = un écart-type */
      var L = 24, R = W - 30, T = 210, B = 372, half = 3.25 + dd / 2, un = (R - L) / (2 * half), X = function(z){ return (L + R) / 2 + (z - dd / 2) * un; }, K = B - T - 6, Y = function(z){ return B - K * Math.exp(-z * z / 2); }, xa = X(0), xb = X(dd); G.A = {X:X, T:T, B:B}; G.un = un; G.hx = xb; G.hy = Y(0);
      [[0, "BL"], [dd, "OR"]].forEach(function(q){ function ch(g){ g.moveTo(X(q[0] - 3.4), B); for (var j = 0; j <= 90; j++){ var z = -3.4 + 6.8 * j / 90; g.lineTo(X(q[0] + z), Y(z)); } g.lineTo(X(q[0] + 3.4), B); g.closePath(); } M.zone(ctx, ch, q[1], 0.17); });
      var mi = dd / 2; M.hach(ctx, function(g){ g.moveTo(X(dd - 3.4), B); for (var j = 0; j <= 90; j++){ var z = dd - 3.4 + (6.8 - dd) * j / 90; g.lineTo(X(z), z < mi ? Y(z - dd) : Y(z)); } g.lineTo(X(3.4), B); g.closePath(); }, "EN", 8, [0, T - 10, W, B]);
      [[0, "BL"], [dd, "OR"]].forEach(function(q){ var P = [], j; for (j = 0; j <= 120; j++){ var z = -3.4 + 6.8 * j / 120; P.push([X(q[0] + z), Y(z)]); } M.line(ctx, [[X(q[0]), B], [X(q[0]), T - 8]], q[1], 1.4, [5, 4]); M.line(ctx, P, q[1], 2.7); });
      M.fl(ctx, L - 6, B, R + 14, B, "EN", 1.3, 9); for (i = -4; i <= 6; i++){ var gx = X(i); if (gx < L + 8 || gx > R - 14) continue; M.line(ctx, [[gx, B - 3], [gx, B + 3]], "EN", 1.2); M.T(ctx, String(MA + SG * i), gx, B + 15, {s:14.5, c:i ? "GR" : "BL", a:"center"}); }
      M.T(ctx, "A", xa - 9 - (dd < 0.28 ? 6 : 0), T - 12, {s:19, c:"BL", a:"right"}); M.T(ctx, "B", xb + 9 + (dd < 0.28 ? 6 : 0), T - 12, {s:19, c:"OR"});
      if (dd > 0.02){ var cy = T - 2; if (xb - xa > 46) M.cote(ctx, xa, cy, xb, cy, xb - xa > 92 ? "*d* × *σ*" : "*dσ*", "RO", 17); else { M.line(ctx, [[xa, cy], [xb, cy]], "RO", 2.6); if (xb - xa > 9) M.T(ctx, "*dσ*", (xa + xb) / 2, T - 19, {s:18, c:"RO", a:"center"}); } }
      var ya = Y(1); M.fl(ctx, xa - un / 2, ya, X(-1), ya, "VE", 1.5, 8); M.fl(ctx, xa - un / 2, ya, xa, ya, "VE", 1.5, 8); M.T(ctx, "*σ*", X(-1) - 13, ya - 1, {s:20, c:"VE", a:"right"});
      if (!on) M.poi(ctx, xb, Y(0), "OR", 8, T0);
      /* un duel : un patient de A, un patient de B, sur la même échelle */
      var yd = 418, cur = on ? (fin ? fin - 1 : -1) : Math.floor(T0 / 1.3) % 100, al = on ? D.u(t, 8.6, 9) : 1; M.line(ctx, [[L, yd], [R, yd]], M.pale(ctx, "CL", 0.25), 1.2);
      if (cur >= 0){ var z = DU[cur], pa = D.clamp(X(z.a), L, R), pb = D.clamp(X(z.b + dd), L, R), w = z.e < dd; M.line(ctx, [[pa, yd], [pb, yd]], w ? "OR" : "BL", 2.4); M.pt(ctx, pa, yd, "BL", w ? 5.5 : 8); M.pt(ctx, pb, yd, "OR", w ? 8 : 5.5); if (!on || fin <= 3){ var xm = Math.max(pa, pb) + 14, tt = (w ? "B" : "A") + " gagne"; if (xm + 62 > W - 14) xm = Math.min(pa, pb) - 14 - M.w(ctx, tt, 16); M.T(ctx, tt, xm, yd - 1, {s:16, c:w ? "OR" : "BL"}); } }
      /* les 100 résultats */
      var cols = mob ? 20 : 25, rows = 100 / cols, pi = Math.min((W - 48) / cols, 18.5), x0 = (W - pi * (cols - 1)) / 2, y0 = 449, ph = mob ? 14 : 17.5; D.raw(ctx, function(){ var co = [M.col(ctx, "BL"), M.col(ctx, "OR"), M.col(ctx, "CL")]; for (i = 0; i < 100; i++){ var cx = x0 + (i % cols) * pi, yy = y0 + Math.floor(i / cols) * ph; ctx.beginPath(); ctx.arc(cx, yy, Math.min(pi, ph) * 0.36, 0, 6.2832); if (i < fin){ ctx.fillStyle = co[DU[i].e < dd ? 1 : 0]; ctx.fill(); } else { ctx.strokeStyle = co[2]; ctx.lineWidth = 1.4; ctx.stroke(); } if (i === cur && (!on || fin < 100)){ ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, yy, Math.min(pi, ph) * 0.50, 0, 6.2832); ctx.stroke(); } } });
      M.eq(ctx, fin ? [["B", "OR"], " dépasse ", ["A", "BL"], " : ", [String(gain), "RO"], fin < 100 ? " sur " + fin : " fois sur 100"] : [["B", "OR"], " dépasse ", ["A", "BL"], " : ", ["?", "RO"]], W / 2, 541, {s:mob ? 22 : 26, mx:W - 40});
      if (!on) M.T(ctx, M.pick(ctx, ["avec *n* = " + N + " par groupe, *p* attendue " + (pe < 0.0001 ? "< 0,0001" : pe > 0.9999 ? "= 1" : "≈ " + D.fx(pe, pe < 0.001 ? 4 : 3)) + " (*d* ne change pas avec *n*)", "*n* = " + N + " par groupe : *p* attendue " + (pe < 0.0001 ? "< 0,0001" : pe > 0.9999 ? "= 1" : "≈ " + D.fx(pe, pe < 0.001 ? 4 : 3))], 15.5, "i", W - 36), W / 2, 569, {s:15.5, st:"i", c:"GR", a:"center"}); else if (fin >= 100) M.T(ctx, "recouvrement des cloches (hachuré) : " + D.fx(100 * ovl, 0) + " %", W / 2, 569, {s:15.5, st:"i", c:"GR", a:"center", mx:W - 36});
      M.leg(ctx, W, 598, [["A : référence", "BL"], ["B : traité", "OR"], ["*σ* : écart-type", "VE"]], mob ? 14 : 15.5); V.end();
      var at = on && t < 13; ro.set(0, at ? "?" : S.fmt(100 * ovl, 0) + " %"); ro.set(1, at ? "?" : S.fmt(100 * ps, 0) + " %"); ro.set(2, at ? "?" : S.fmt(100 * ST.ncdf(dd), 0) + " %"); ro.set(3, S.fmt(te, 2)); ro.set(4, ST.pval(pe));
      nt(at ? "Chaque graduation de l'axe vaut un écart-type (10 points). Un duel : un patient de A et un patient de B pris au hasard ; qui a la plus grande valeur ?" : "d = " + D.nz(dd, 2) + " : " + mot + " selon les repères usuels. Avec " + N + " sujets par groupe, une étude qui mesure exactement ce d donne p " + (pe < 0.0001 ? "&lt; 0,0001" : "≈ " + D.nz(pe, pe < 0.001 ? 4 : 3)) + " : la même taille d'effet est plus ou moins « significative » selon n. Les points montrent la répartition attendue de 100 duels.", pe < 0.05 ? "ok" : "warn"); }
    k.draw(function(){ if (!demo.on) v = +d.value; wake = 3; render(); });
    var ry = 0; k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { wake -= dt; ry += dt; if (wake > 0 || drag || ry > 0.1){ ry = 0; render(); } } }).play(); drive(0);
  }
});
})();
/* </v8 us-c08-taille-d-effet-cohen> */
})();
