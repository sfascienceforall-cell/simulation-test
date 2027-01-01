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
function lround(ps,n){ /* effectifs entiers de somme n (plus grands restes) */
  var raw=ps.map(function(p){ return p*n; }), fl=raw.map(Math.floor), rem=n-fl.reduce(function(a,b){ return a+b; },0), idx=raw.map(function(v,i){ return [v-Math.floor(v),i]; }).sort(function(a,b){ return b[0]-a[0]; });
  for(var i=0;i<rem;i++) fl[idx[i][1]]++; return fl; }
function chiCurve(c,S,stat,df,xmax){
  var ax=S.draw.axes(c,{x0:0,x1:xmax,y0:0,y1:df<=2?(df===1?0.8:0.55):0.3,xl:"χ²",stepY:0.1,t:24});
  var f=function(x){ return Math.min(df===1?0.8:5,ST.chi2pdf(Math.max(x,1e-6),df)); }, crit=ST.chi2ppf(0.95,df);
  S.draw.area(c,ax,f,Math.min(crit,xmax),xmax,P.red,0.25); if(stat<xmax) S.draw.area(c,ax,f,stat,xmax,P.mat,0.45);
  S.draw.fn(c,ax,f,P.ink,2.6);
  S.draw.line(c,ax.X(Math.min(stat,xmax)),ax.B,ax.X(Math.min(stat,xmax)),ax.T,P.mat,2.6);
  S.draw.line(c,ax.X(crit),ax.B,ax.X(crit),ax.T,P.red,1.6,[5,4]);
  S.draw.label(c,"seuil 5 % = "+S.fmt(crit,2),Math.min(ax.X(crit)+6,ax.R-4),ax.T+36,{align:ax.X(crit)>ax.R-120?"right":"left",size:11,color:P.red});
  S.draw.label(c,"χ² observé = "+S.fmt(stat,2),Math.min(ax.X(Math.min(stat,xmax))+(stat>crit?-8:8),ax.R-4),ax.T+12,{align:stat>crit?"right":"left",size:12,color:P.mat});
  return ax;
}

/* <v8 us-c09-chi2-adequation-mendel> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : 320 pois rangés par couches dans des colonnes de verre, cadre vert au niveau attendu ; le χ² s'additionne dessous */
var Q = D.Q, H = 620, BL = "#1a5fa8", VE = "#0f7a5c", RO = "#c8372d", HV = 0.94, DP = 0.115, LH = 0.1;
var MOD = {
  "31":{th:[0.75, 0.25], ob:function(e){ return [0.75 - e, 0.25 + e]; }, na:8, nom:"3 : 1", cl:["jaunes", "verts"], k:[["lisse", "#eec23a"], ["lisse", "#74b64a"]], s:["#e0ae1c", "#4f9632"]},
  "121":{th:[0.25, 0.5, 0.25], ob:function(e){ return [0.25 + e / 2, 0.5 - e, 0.25 + e / 2]; }, na:4, nom:"1 : 2 : 1", cl:["rouges", "roses", "blanches"], k:[["fleur", "#d3413a"], ["fleur", "#f2a0b6"], ["fleur", "#f7f3ec"]], s:["#c8372d", "#e58aa4", "#b9b3a8"]},
  "9331":{th:[9 / 16, 3 / 16, 3 / 16, 1 / 16], ob:function(e){ return [9 / 16 - e, 3 / 16 + e / 3, 3 / 16 + e / 3, 1 / 16 + e / 3]; }, na:4, nom:"9 : 3 : 3 : 1", cl:["jaunes lisses", "jaunes ridés", "verts lisses", "verts ridés"], k:[["lisse", "#eec23a"], ["ride", "#dba927"], ["lisse", "#74b64a"], ["ride", "#4f8f3a"]], s:["#e6b728", "#a97f10", "#6bb043", "#2f6b2a"]}};
/* un pois ou une fleur, dessiné une fois puis recopié */
var SPR = {};
function sprite(k, R){ var key = k[0] + k[1] + R.toFixed(1); if (SPR[key]) return SPR[key]; var z = 3, n = Math.ceil((R + 2) * 2 * z), cv = document.createElement("canvas"), x, i, c = k[1]; cv.width = cv.height = n; x = cv.getContext("2d"); x._raw = true; x.scale(z, z); x.translate(R + 2, R + 2);
  if (k[0] === "fleur"){ for (i = 0; i < 5; i++){ var a = i * 1.2566 - 1.57; D.disc(x, Math.cos(a) * R * 0.5, Math.sin(a) * R * 0.44 + 0.6, R * 0.52, D.shade(c, -0.24)); } for (i = 0; i < 5; i++){ a = i * 1.2566 - 1.57; D.disc(x, Math.cos(a) * R * 0.5, Math.sin(a) * R * 0.44, R * 0.48, c); D.disc(x, Math.cos(a) * R * 0.56 - R * 0.08, Math.sin(a) * R * 0.5 - R * 0.08, R * 0.24, D.shade(c, 0.35)); } D.disc(x, 0, 0, R * 0.25, "#f0c239"); }
  else { x.beginPath(); for (i = 0; i <= 40; i++){ var t = i / 40 * 6.2832, r = R * (k[0] === "ride" ? 0.93 + 0.055 * Math.sin(5 * t + 1) + 0.045 * Math.sin(8 * t) : 0.99); x[i ? "lineTo" : "moveTo"](Math.cos(t) * r, Math.sin(t) * r); } x.closePath(); x.fillStyle = D.shade(c, -0.3); x.fill(); x.clip(); D.disc(x, -R * 0.18, -R * 0.22, R * 0.98, c); D.disc(x, -R * 0.32, -R * 0.4, R * 0.5, D.shade(c, 0.4));
    if (k[0] === "ride"){ x.strokeStyle = D.shade(c, -0.38); x.lineWidth = R * 0.13; x.lineCap = "round"; [[-0.5, 0.1, 0.0, 0.42, 0.55, 0.1], [-0.15, -0.55, 0.15, -0.1, 0.5, -0.45], [-0.3, 0.72, 0.1, 0.5, 0.4, 0.7]].forEach(function(q){ x.beginPath(); x.moveTo(q[0] * R, q[1] * R); x.quadraticCurveTo(q[2] * R, q[3] * R, q[4] * R, q[5] * R); x.stroke(); }); } else D.disc(x, -R * 0.38, -R * 0.46, R * 0.16, "rgba(255,255,255,.9)"); }
  return (SPR[key] = {cv:cv, w:n / z}); }
SFA.sim({
  id:"us-c09-chi2-adequation-mendel", ch:"c09", tag:"Classique",
  titre:"χ² d'adéquation : un croisement respecte-t-il 3:1, 1:2:1 ou 9:3:3:1 ?",
  resume:"Les pois observés remplissent les colonnes, le cadre vert marque l'effectif attendu : lis χ², degrés de liberté et p-valeur.",
  but:"Chaque colonne reçoit un type de descendants (pois jaunes ou verts, lisses ou ridés ; fleurs rouges, roses ou blanches pour 1:2:1). Glisse la poignée bleue de la première colonne pour éloigner les effectifs observés du cadre vert : le χ² croît, la p-valeur chute. Glisse à côté pour tourner la maquette. Effectifs d'exemple.",
  aRetenir:"χ² = Σ (O − E)²/E, avec E = n × proportion théorique. Degrés de liberté = (nombre de classes − 1). On rejette le modèle si χ² dépasse la valeur critique (p &lt; 0,05).",
  piege:"Le test exige des effectifs théoriques ≥ 5 par classe. Un grand n rend le test sensible à des écarts minuscules. « Ne pas rejeter 3:1 » ne prouve pas que 3:1 est vrai.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), sh = null, vols = [];
    var sc = k.seg("Proportion théorique", [["31", "3:1"], ["121", "1:2:1"], ["9331", "9:3:3:1"]], "9331", stop), n = k.slider("Nombre de descendants n", 20, 2000, 10, 320, "", stop), e = k.slider("Écart à la théorie (en points de proportion)", 0, 15, 0.5, 5, "%", stop);
    var demo = D.demo(k, function(){ sc.set("9331"); n.set(320); orb.remet(); drive(0); }), ro = k.readouts(["χ²", "Degrés de liberté", "p-valeur", "Décision (5 %)"]), nt = D.note(k);
    function stop(){ demo.stop(); vols = []; }
    function obs(m, N, x){ return lround(MOD[m].ob(x / 100), N); }
    var O5 = obs("9331", 320, 5), O10 = obs("9331", 320, 10), DEP = []; (function(){ var r = [0, O10[1] - O5[1], O10[2] - O5[2], O10[3] - O5[3]], j = 1; while (r[1] + r[2] + r[3] > 0){ if (r[j] > 0){ DEP.push(j); r[j]--; } j = j % 3 + 1; } })(); G.O = O5.slice();
    /* ---- démo : 16 pois passent de la première colonne aux autres entre 14,5 et 17,9 s, puis reviennent d'un coup à 22,3 s ---- */
    function drive(t){ var p = 0; vols = []; sh = O5.slice(); G.O = O5.slice(); DEP.forEach(function(d, i){ var u = (t - 14.5 - i * 0.17) / 0.85, r = (t - 22.3 - i * 0.03) / 0.65; if (u <= 0 || r >= 1) return; sh[0]--; if (u < 1){ vols.push([d, u]); return; } if (r > 0){ vols.push([d, 1 - r]); return; } sh[d]++; p++; G.O[0]--; G.O[d]++; }); e.set(Math.round((5 + 5 * p / DEP.length) * 2) / 2); }
    var TI = [[0, "Ces pois suivent-ils la règle de Mendel ?"], [3, [["On en attendait "], ["180, 60, 60 et 20", VE]]], [6.6, "On additionne les quatre écarts"],
      [9.8, [["Total 4,06 : "], ["sous le seuil", VE]], ["par hasard, autant ou plus : 1 fois sur 4"]], [14.4, "Et si l'écart doublait ?"], [18, [["Total 15,4 : "], ["règle rejetée", RO]], ["par hasard : 1 à 2 fois sur 1 000"]],
      [22.3, [["Oui : ", VE], ["le hasard suffit"]], ["compatible avec la règle, mais pas prouvé"]]];
    function calc(){ var m = sc.value, M = MOD[m], N = +n.value, O = demo.on ? G.O : obs(m, N, +e.value), E = M.th.map(function(p){ return p * N; }), q = O.map(function(o, i){ return (o - E[i]) * (o - E[i]) / E[i]; }), chi = q.reduce(function(a, b){ return a + b; }, 0), df = E.length - 1; return {m:m, M:M, N:N, O:O, E:E, q:q, chi:chi, df:df, p:1 - ST.chi2cdf(chi, df), cr:ST.chi2ppf(0.95, df), min:Math.min.apply(null, E), s:Math.min(1, 320 / N)}; }
    c.pointer(function(type, qq){ var p = V.pt(qq), h = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 24, r = G.r && Math.hypot(p.x - G.r[0], p.y - G.r[1]) < 24; if (orb.geste(type, p, h || r || p.y > 416)) return;
      if (type === "move"){ c.cv.style.cursor = h ? "ns-resize" : r ? "ew-resize" : p.y < 416 ? "grab" : "default"; return; } if (type === "down" && (h || r)){ stop(); drag = h ? "h" : "r"; G.y0 = p.y; G.e0 = +e.value; }
      if (type === "drag" && drag === "h") e.set(D.clamp(Math.round((G.e0 + (p.y - G.y0) * G.ppp) * 2) / 2, 0, 15));
      if (type === "drag" && drag === "r"){ var v = G.A.ix(p.x), b = 0, bd = 1e9, i, N = +n.value, th = MOD[sc.value].th; for (i = 0; i <= 30; i++){ var o = obs(sc.value, N, i / 2), z = 0; o.forEach(function(w, j){ z += (w - th[j] * N) * (w - th[j] * N) / (th[j] * N); }); if (Math.abs(z - v) < bd){ bd = Math.abs(z - v); b = i / 2; } } e.set(b); }
      if (type === "up") drag = null; });
    function pv(p){ return p > 0.99995 ? "= 1" : p < 0.0001 ? "< 0,0001" : "≈ " + D.fx(p, 4); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), R = calc(), M = R.M, K = M.th.length, sig = R.p < 0.05, i;
      if (!sh || sh.length !== K) sh = R.O.map(function(o){ return Math.round(o * R.s); }); if (!on) sh = sh.map(function(v, j){ var z = Math.round(R.O[j] * R.s), d = z - v; return Math.abs(d) < 0.05 ? z : v + d * Math.min(1, (dt || 0.05) * 5); });
      Q.fond(ctx, c.W, c.H); if (on){ if (mob && t < 3){ ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * D.u(t, 0, 0.25); ctx.translate(0, -8); Q.head(ctx, W, "Ces pois suivent-ils", null); ctx.translate(0, 29); Q.head(ctx, W, "la règle de Mendel ?", null); ctx.restore(); } else if (h[2]) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); else { ctx.save(); ctx.translate(0, 10); Q.head(ctx, W, h[1], null, D.u(t, h[0], h[0] + 0.25)); ctx.restore(); } }
      else Q.head(ctx, W, [[(R.chi < 1e-9 ? "χ² = 0 : " : "χ² ≈ " + D.fx(R.chi, 2) + " : ")], [sig ? "modèle rejeté" : "compatible", sig ? RO : VE]], R.min < 5 ? "un effectif attendu est sous 5 : test peu fiable" : ["seuil à " + D.fx(R.cr, 2) + " ; " + (sig ? "l'écart à " + M.nom + " est trop grand" : "le hasard suffit à expliquer l'écart à " + M.nom), "seuil à " + D.fx(R.cr, 2)], null, R.min < 5 ? RO : null);
      /* ---- maquette ---- */
      var na = M.na, nb = 5, A = na * DP, B = nb * DP, pas = K === 4 ? 0.62 : K === 3 ? 0.78 : 1.22, a0 = -(pas * (K - 1)) / 2, SS = Math.min(117, (W - 22) / 3.02), CX = W * 0.5, CY = mob ? 272 : 285, pts = [[-1.32, -0.42, -0.16], [1.32, -0.42, -0.16], [1.32, 0.42, -0.16], [-1.32, 0.42, -0.16], [-1.25, -0.3, HV], [1.25, -0.3, HV], [1.25, 0.3, HV], [-1.25, 0.3, HV]], Y = Q.cadre(SS, CX, CY, dk, orb, pts, W, 80, 400), I3 = Y.I, Rp = 0.5 * DP * Y.rx * 1.05, fr = on ? D.u(t, 3, 3.7) : 1, lv = function(v){ return v / (na * nb) * LH; };
      var cel = []; for (i = 0; i < na * nb; i++) cel.push([(i % na + 0.5) * DP - A / 2, (Math.floor(i / na) + 0.5) * DP - B / 2, i * 7 % (na * nb)]); var tri = cel.slice().sort(function(p, q){ return Y.prof(p[0], p[1]) - Y.prof(q[0], q[1]); });
      function verre(x, a, av){ var g = 0.012, x0 = a - A / 2 - g, x1 = a + A / 2 + g, y0 = -B / 2 - g, y1 = B / 2 + g, tr = dk ? "rgba(190,215,245,.55)" : "rgba(70,110,150,.55)"; function seg(P){ D.line(x, P.map(function(p){ return I3(p[0], p[1], p[2]); }), tr, 1.3); }
        if (!av){ Y.poly(x, [[x0, y0, 0], [x1, y0, 0], [x1, y0, HV], [x0, y0, HV]], dk ? "rgba(150,190,235,.08)" : "rgba(255,255,255,.20)", 1); Y.poly(x, [[x0, y0, 0], [x0, y1, 0], [x0, y1, HV], [x0, y0, HV]], dk ? "rgba(150,190,235,.05)" : "rgba(235,245,255,.16)", 1); seg([[x0, y0, 0], [x0, y0, HV]]); return; }
        Y.poly(x, [[x0, y1, 0], [x1, y1, 0], [x1, y1, HV], [x0, y1, HV]], dk ? "rgba(150,190,235,.04)" : "rgba(255,255,255,.08)", 1); Y.poly(x, [[x1, y0, 0], [x1, y1, 0], [x1, y1, HV], [x1, y0, HV]], dk ? "rgba(150,190,235,.06)" : "rgba(215,232,248,.12)", 1); seg([[x0, y0, HV], [x1, y0, HV], [x1, y1, HV], [x0, y1, HV], [x0, y0, HV]]); [[x0, y1], [x1, y1], [x1, y0]].forEach(function(p){ seg([[p[0], p[1], 0], [p[0], p[1], HV]]); });
        var P = I3(x0 + 0.05, y1, HV - 0.06), P2 = I3(x0 + 0.05, y1, 0.1); D.line(x, [P, P2], "rgba(255,255,255,.45)", 2.4); }
      function cadre(x, a, E, av){ if (fr <= 0) return; var g = 0.035, x0 = a - A / 2 - g, x1 = a + A / 2 + g, y0 = -B / 2 - g, y1 = B / 2 + g, z = lv(E * R.s), L = av ? [[x0, y1], [x1, y1], [x1, y0]] : [[x0, y1], [x0, y0], [x1, y0]]; x.save(); x.globalAlpha *= fr; D.line(x, L.map(function(p){ return I3(p[0], p[1], z); }), dk ? "#39d39f" : "#0f8a5f", 3.4); x.restore(); }
      function pois(x, j, a){ var sp = sprite(M.k[j], Rp), nv = sh[j], N = Math.ceil(nv - 1e-6), l, q, w = sp.w; for (l = 0; l * na * nb < N; l++) tri.forEach(function(z){ var id = l * na * nb + z[2], up = 0, al = 1; if (id >= N) return; if (on && t < 3){ var O = R.O[j], deb = Math.floor(O * 0.66); if (id >= deb){ var u = (t - 0.05 - (id - deb) / (O - deb) * 2.1) / 0.5; if (u <= 0) return; up = u >= 1 ? 0 : (1 - u * u) * (HV - l * LH); al = Math.min(1, u * 5); } } else if (id === N - 1 && nv < N) up = (N - nv) * 0.3; var js = Math.sin(id * 12.9) * 0.006, P = I3(a + z[0] + js, z[1] + js * 0.7, l * LH + LH * 0.55 + up); if (al < 1) x.globalAlpha = al; x.drawImage(sp.cv, P[0] - w / 2, P[1] - w / 2, w, w); if (al < 1) x.globalAlpha = 1; }); }
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s" + R.m, function(x){ Y.socle(x, -1.32, 1.32, -0.42, 0.42, {sol:"parquet", ep:0.14}); for (i = 0; i < K; i++) Y.poly(x, [[a0 + i * pas - A / 2 + 0.05, -B / 2 + 0.06, 0], [a0 + i * pas + A / 2 + 0.09, -B / 2 + 0.06, 0], [a0 + i * pas + A / 2 + 0.09, B / 2 + 0.07, 0], [a0 + i * pas - A / 2 + 0.05, B / 2 + 0.07, 0]], dk ? "rgba(0,8,20,.4)" : "rgba(59,42,23,.25)", 1); });
        Y.trie(ctx, M.th.map(function(z, j){ var a = a0 + j * pas; return [a, 0, function(){ verre(ctx, a, 0); cadre(ctx, a, R.E[j], 0); pois(ctx, j, a); cadre(ctx, a, R.E[j], 1); verre(ctx, a, 1); }]; }));
        vols.forEach(function(v){ var u = D.ease(v[1]), a1 = a0 + v[0] * pas, z0 = lv(sh[0]) + 0.1, z1 = lv(sh[v[0]]) + 0.1, P = I3(D.lerp(a0, a1, u), 0, D.lerp(z0, z1, u) + 4 * u * (1 - u) * 0.3), sp = sprite(M.k[v[0]], Rp * 1.1); ctx.drawImage(sp.cv, P[0] - sp.w / 2, P[1] - sp.w / 2, sp.w, sp.w); });
      });
      /* étiquettes : observé en bleu, attendu en vert */
      var vu = on && t < 3 ? M.th.map(function(z, j){ var O = R.O[j], deb = Math.floor(O * 0.66); return Math.min(O, deb + Math.max(0, Math.floor((t - 0.55) / 2.1 * (O - deb)))); }) : R.O;
      M.th.forEach(function(z, j){ var P = I3(a0 + j * pas, B / 2 + 0.06, 0), L = [[D.fx(vu[j], 0), BL, 16]]; if (fr > 0.5) L.push([(K > 2 ? "" : "attendu ") + D.nz(R.E[j], 2), VE, 14]); var P0 = I3(a0 + j * pas, 0, 0), ll = Math.hypot(P[0] - P0[0], P[1] - P0[1]); Q.tag(ctx, P[0] + (P[0] - P0[0]) / ll * 24, P[1] + 25 + (P[1] - P0[1]) / ll * 20, L, P[0], P[1], W); });
      if (!SFA.studio) orb.conseil(ctx, 88, 402, T0);
      var top = I3(a0, B / 2 + 0.012, lv(sh[0])); G.ppp = 100 * (na * nb) / (LH * Y.vz * R.s * R.N) * (R.m === "121" ? -0.5 : 1); G.h = top; if (!on || !SFA.studio){ D.appel(ctx, top[0], top[1], 9, BL, T0); D.dot(ctx, top[0], top[1], BL, 8); D.raw(ctx, function(){ D.arrow(ctx, top[0], top[1] - 12, top[0], top[1] - 24, dk ? "#8fc0ff" : BL, 2.4, 8); D.arrow(ctx, top[0], top[1] + 12, top[0], top[1] + 24, dk ? "#8fc0ff" : BL, 2.4, 8); }); }
      /* ---- carte : l'addition, puis la loi du χ² et la barre des écarts ---- */
      var y0 = 424, x0 = 14, w0 = W - 28, fs = mob ? 16 : 19, nv = on ? D.clamp((t - 6.6) / 0.78, 0, K) : K, fini = nv >= K; Q.carte(ctx, x0, y0, w0, H - y0 - 12); var seg = [["χ² = ", null]]; for (i = 0; i < K; i++){ if (i) seg.push([" + ", null]); seg.push([nv > i + 0.5 ? D.fx(R.q[i], 2) : "?", "q" + i]); } if (fini) seg.push([R.chi < 1e-9 ? " = 0" : " ≈ " + D.fx(R.chi, 2), "r"]);
      var sz = fs, tot = function(){ return seg.reduce(function(a, q){ return a + D.tw(ctx, q[0], sz, 800); }, 0); }; while (sz > 13 && tot() > w0 - 24) sz -= 0.5; var xx = W / 2 - tot() / 2; seg.forEach(function(q){ var w = D.tw(ctx, q[0], sz, 800); D.T(ctx, q[0], xx, y0 + 42, {s:sz, w:800, a:"left", c:q[1] === "r" ? (sig ? D.RED : D.GREEN) : D.INK}); if (q[1] && q[1] !== "r"){ var j = +q[1].slice(1), sp = sprite(M.k[j], 7.5); D.raw(ctx, function(){ ctx.drawImage(sp.cv, xx + w / 2 - sp.w / 2, y0 + 19 - sp.w / 2, sp.w, sp.w); }); } xx += w; });
      var xm = Math.max([0, 10, 14, 20][R.df], R.chi * 1.2), ym = [0, 0.6, 0.5, 0.26][R.df], Ax = G.A = {L:x0 + 18, R:x0 + w0 - 18, T:y0 + 62, B:y0 + 126}; Ax.X = function(v){ return Ax.L + v / xm * (Ax.R - Ax.L); }; Ax.ix = function(p){ return (p - Ax.L) / (Ax.R - Ax.L) * xm; }; Ax.Y = function(v){ return Ax.B - Math.min(v, ym) / ym * (Ax.B - Ax.T); }; var f = function(x){ return ST.chi2pdf(Math.max(x, 1e-4), R.df); };
      function aire(u, v, col){ var P = [[Ax.X(u), Ax.B]], z; for (z = 0; z <= 60; z++) P.push([Ax.X(u + (v - u) * z / 60), Ax.Y(f(u + (v - u) * z / 60))]); P.push([Ax.X(v), Ax.B]); D.raw(ctx, function(){ ctx.fillStyle = col; ctx.beginPath(); P.forEach(function(q, z){ ctx[z ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.fill(); }); }
      aire(R.cr, xm, dk ? "rgba(255,138,128,.35)" : "rgba(200,55,45,.24)"); if (fini && R.chi < xm) aire(R.chi, xm, dk ? "rgba(125,178,255,.30)" : "rgba(26,95,168,.20)"); var Pc = [], z; for (z = 0; z <= 160; z++) if (f(xm * z / 160) <= ym) Pc.push([Ax.X(xm * z / 160), Ax.Y(f(xm * z / 160))]); D.line(ctx, Pc, D.INK, 2.2); D.line(ctx, [[Ax.L, Ax.B], [Ax.R, Ax.B]], D.MUT, 1.3);
      var xc = Ax.X(R.cr), pr = xc > Ax.R - 120; D.line(ctx, [[xc, Ax.T - 2], [xc, Ax.B + 23]], D.RED, 2, [5, 4]); D.T(ctx, "seuil " + D.fx(R.cr, 2), xc + (pr ? -8 : 8), Ax.T + 7, {s:14, w:800, c:D.RED, a:pr ? "right" : "left", halo:true});
      var xb = 0, px; D.raw(ctx, function(){ D.rr(ctx, Ax.L, Ax.B + 6, Ax.R - Ax.L, 16, 4); ctx.fillStyle = dk ? "#24344f" : "#eaeff5"; ctx.fill(); for (i = 0; i < K; i++){ var w = R.q[i] * D.ease(D.clamp(nv - i, 0, 1)); if (w > 0){ ctx.fillStyle = M.s[i]; ctx.fillRect(Ax.X(xb), Ax.B + 6, Math.max(0.5, Ax.X(xb + w) - Ax.X(xb) - 1), 16); } xb += w; } }); px = Ax.X(Math.min(xb, xm)); D.line(ctx, [[xc, Ax.B + 5], [xc, Ax.B + 23]], D.RED, 2, [5, 4]);
      G.r = [px, Ax.B + 14]; if (nv > 0){ if (!on) D.appel(ctx, px, Ax.B + 14, 8, BL, T0); D.dot(ctx, px, Ax.B + 14, sig && fini ? D.RED : BL, 7.5); }
      if (fini){ var tp = "p " + (R.p > 0.995 ? (R.p > 0.99995 ? "= 1" : "≈ 1") : R.p < 0.001 ? "< 0,001" : "≈ " + D.fx(R.p, R.p < 0.01 ? 4 : 2)), dr = px > xc; D.T(ctx, tp, Ax.R, Ax.T + (pr ? 26 : dr || xc < px + 90 ? 29 : 29), {s:15, w:800, c:D.BLUE, a:"right", halo:true}); }
      var st = D.nice(xm / 5); for (z = 0; z <= xm + 1e-6; z += st) if (Math.abs(Ax.X(z) - 0) > 0 && Ax.X(z) < Ax.R - (mob ? 82 : 96)) D.T(ctx, D.nz(z, 1), Ax.X(z), Ax.B + 35, {s:12.5, w:700, c:D.MUT}); D.T(ctx, "écart total χ²", Ax.R + 2, Ax.B + 35, {s:13.5, w:800, c:D.MUT, a:"right"});
      var lg = [["nombre observé", BL]]; if (fr > 0.5) lg.push(["attendu (cadre)", VE]); if (R.s < 1) lg.push(["1 dessiné = " + D.nz(1 / R.s, 2) + " comptés", "#10305c"]); Q.scene(ctx, function(){ lg.forEach(function(l, j){ D.T(ctx, l[0], W - 16, 96 + j * 19, {s:14, w:800, a:"right", c:dk ? D.nt(ctx, l[1]) : l[1]}); }); });
      V.end();
      var att = on && t < 9.8; ro.set(0, att ? "?" : R.chi < 1e-9 ? "0" : "≈ " + D.fx(R.chi, 2)); ro.set(1, K - 1); ro.set(2, att ? "?" : pv(R.p).replace("= ", "").replace("<", "&lt;")); ro.set(3, att ? "?" : sig ? "modèle rejeté" : "compatible");
      if (att) nt("Chaque colonne reçoit un type de pois ; le cadre vert marque l'effectif attendu. Selon Mendel : neuf jaunes lisses, trois jaunes ridés, trois verts lisses et un vert ridé sur seize. Effectifs d'exemple.", ""); else nt(R.min < 5 ? "Effectif théorique minimal : " + D.nz(R.min, 2) + " &lt; 5. Le test du χ² n'est plus fiable, regroupe des classes ou augmente n." : sig ? "Les effectifs observés s'écartent trop du modèle : si " + M.nom + " était vrai, un tel écart serait rare (p &lt; 5 %)." : "Écart compatible avec la fluctuation d'échantillonnage sous le modèle " + M.nom + ".", R.min < 5 || sig ? "warn" : "ok"); }
    k.draw(function(){ render(0); }); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 us-c09-chi2-adequation-mendel> */

/* <v8 us-c09-chi2-independance> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : deux colonnes dont l'aire compte les malades ; sans lien, elles monteraient au même niveau (vert) ; l'écart est en orange, la formule se complète */
var M = D.M, H = 620;
SFA.sim({
  id:"us-c09-chi2-independance", ch:"c09", tag:"Classique · P1",
  titre:"χ² d'indépendance sur un tableau 2 × 2",
  resume:"Sans lien, les deux colonnes monteraient au même niveau : l'écart donne le χ², la p-valeur et la force de l'association.",
  but:"Un facteur d'exposition (tabagisme) et une maladie, effectifs d'exemple. Chaque colonne est un groupe : sa hauteur est la part de malades, son aire le nombre de malades. Glisse les deux niveaux bleus et la séparation entre les groupes, puis suis l'écart orange et le χ².",
  aRetenir:"E<sub>ij</sub> = (total ligne × total colonne)/N ; χ² = Σ (O − E)²/E ; ν = (lignes − 1)(colonnes − 1) = 1 pour un 2 × 2. Le χ² mesure l'écart à l'indépendance ; le coefficient φ = √(χ²/N) mesure la force de l'association.",
  piege:"Un p très petit ne dit pas que l'association est forte (regarde φ ou le risque relatif). Un lien ne prouve pas une cause : un autre facteur peut l'expliquer. Si un effectif théorique est inférieur à 5, utilise le test exact de Fisher.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {q:0.45}, drag = null, wake = 5, ym = 0.3;
    var n = k.slider("Effectif total N", 40, 2000, 10, 400, "", stop), pe = k.slider("Part d'exposés (fumeurs)", 0.1, 0.9, 0.05, 0.4, "", stop), r1 = k.slider("Risque chez les exposés", 0, 0.6, 0.01, 0.2, "", stop), r0 = k.slider("Risque chez les non-exposés", 0, 0.6, 0.01, 0.12, "", stop), yt = k.toggle("Correction de continuité de Yates", false, stop);
    var demo = D.demo(k, function(){ n.set(400); pe.set(0.4); r1.set(0.2); r0.set(0.12); yt.set && yt.set(false); drive(0); }), ro = k.readouts(["χ²", "p-valeur", "Force de l'association (phi)", "Effectif théorique minimal"]), tbl = D.note(k), nt = D.note(k);
    function stop(){ demo.stop(); wake = 3; }
    function drive(t){ G.q = D.lerp(0.45, 1, D.ease(D.u(t, 0.1, 2.3))); }
    function calc(){ var N = +n.value, nE = Math.round(N * pe.value), nN = N - nE, a = Math.round(nE * r1.value), cc = Math.round(nN * r0.value), O = [[a, nE - a], [cc, nN - cc]], L = [nE, nN], C = [a + cc, N - a - cc], E = [[L[0] * C[0] / N, L[0] * C[1] / N], [L[1] * C[0] / N, L[1] * C[1] / N]], q = [], chi = 0, brut = 0, min = 1e9, i, j, d, e0 = Math.abs(O[0][0] - E[0][0]), dv = yt.value ? Math.max(0, e0 - 0.5) : e0;
      for (i = 0; i < 2; i++) for (j = 0; j < 2; j++){ d = E[i][j] > 0 ? dv * dv / E[i][j] : 0; q.push(d); chi += d; if (E[i][j] > 0) brut += e0 * e0 / E[i][j]; min = Math.min(min, E[i][j]); }
      return {N:N, O:O, E:E, L:L, C:C, q:q, chi:chi, p:1 - ST.chi2cdf(chi, 1), phi:Math.sqrt(brut / N), min:min, e:O[0][0] - E[0][0], dv:dv, o1:nE ? a / nE : 0, o0:nN ? cc / nN : 0, pb:C[0] / N}; }
    var f1 = function(v){ return D.nz(v, 1); }, f2 = function(v){ return D.fx(v, 2); };
    function pt(p){ return p < 0.001 ? "*p* < 0,001" : "*p* ≈ " + D.fx(p, 3); }
    var TI = [[0, "Fumer et tomber malade : un lien ?"],
      [3, [["Sans lien : "], ["15,25 % partout", "VE"]], ["61 malades sur 400 : la même part dans les deux groupes", "la même part dans les deux groupes"]],
      [7.4, [["7,6 malades de trop", "OR"], [" chez les fumeurs"]], ["32 observés, 24,4 attendus"]],
      [11.6, "On additionne les quatre écarts"],
      [16, [["Total 4,66 : ", "RO"], ["le seuil est dépassé", "RO"]], ["sans lien, un total au moins aussi grand : 3 fois sur 100", "sans lien, autant ou plus : 3 fois sur 100"]],
      [20.4, [["Oui, un lien", "RO"], [", mais faible"]], ["sa force vaut 0,11, sur une échelle de 0 à 1", "sa force : 0,11, entre 0 et 1"]]];
    c.pointer(function(type, qq){ var p = V.pt(qq), best = null, bd = 28; wake = 3; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h; } });
      if (type === "move"){ c.cv.style.cursor = best ? (best[0] === "d" ? "ew-resize" : "ns-resize") : "default"; return; } if (type === "down" && best){ stop(); drag = best[0]; G.p0 = p; G.v0 = drag === "d" ? +pe.value : drag === "1" ? +r1.value : +r0.value; G.s0 = ym; }
      if (type === "drag" && drag){ if (drag === "d") pe.set(D.clamp(Math.round((p.x - G.L) / (G.R - G.L) * 20) / 20, 0.1, 0.9)); else (drag === "1" ? r1 : r0).set(D.clamp(Math.round((G.v0 + (G.p0.y - p.y) / (G.B - G.T) * G.s0) * 100) / 100, 0, 0.6)); } if (type === "up") drag = null; render(0.05); });
    function part(ctx, o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fn(); ctx.restore(); } }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), R = calc(), sig = R.p < 0.05, i, q0 = on ? G.q : 1, lien = R.e > 1e-9 ? 1 : R.e < -1e-9 ? -1 : 0;
      M.page(ctx, W, H);
      if (on){ ctx.save(); if (!h[2]) ctx.translate(0, 10); M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); ctx.restore(); }
      else if (!R.C[0]) M.head(ctx, W, "Aucun malade : rien à tester", "monte au moins un des deux risques"); else M.head(ctx, W, sig ? [["Lien détecté", "RO"], [" : χ² ≈ " + f2(R.chi)]] : [["Pas de lien détecté"], [" : χ² " + (R.chi < 1e-9 ? "= 0" : "≈ " + f2(R.chi))]], R.min < 5 ? "un effectif attendu est sous 5 : prends le test de Fisher" : [pt(R.p) + " ; force de l'association φ ≈ " + f2(R.phi), pt(R.p) + " ; force φ ≈ " + f2(R.phi)], null, R.min < 5 ? "RO" : null);
      /* ---- formule, toujours à la même place ---- */
      var ye = 120, so = {s:mob ? 27 : 31, mx:W - 32}, terme = function(j){ return {f:[[[f1(R.dv) + "^{2}", "OR"]], [[f1(R.E[j >> 1][j & 1]), "VE"]]]}; };
      function somme(nv){ var L = [["χ^{2}", "RO"], [" = ", "EN"]], j; for (j = 0; j < 4; j++){ if (j) L.push([" + ", "EN"]); L.push(nv > j ? terme(j) : ["?", "GR"]); } if (nv >= 4) L.push([R.chi < 1e-9 ? " = 0" : " ≈ " + f2(R.chi), "RO"]); return L; }
      var F = [[0, [["χ^{2}", "RO"], [" = ", "EN"], {g:"∑"}, {f:[[{p:[["*O*", "BL"], [" − ", "EN"], ["*E*", "VE"]], e:"2"}], [["*E*", "VE"]]]}]],
        [3, [["*E*", "VE"], [" = ", "EN"], {f:["160 × 61", "400"]}, [" = ", "EN"], ["24,4", "VE"]]], [7.4, [["*O*", "BL"], [" − ", "EN"], ["*E*", "VE"], [" = ", "EN"], ["32", "BL"], [" − ", "EN"], ["24,4", "VE"], [" = ", "EN"], ["7,6", "OR"]]], [11.6, null], [20.4, [["φ", "RO"], [" = ", "EN"], {q:[["χ^{2}", "RO"], ["/", "EN"], ["*N*", "EN"]]}, [" = ", "EN"], {q:[{f:[[["4,66", "RO"]], ["400"]]}]}, [" ≈ ", "EN"], ["0,11", "RO"]]]];
      var nv = on ? (t < 11.6 ? 0 : D.clamp((t - 11.9) / 0.85, 0, 4)) : 4, fo = F[0]; if (on){ F.forEach(function(z){ if (t >= z[0]) fo = z; }); part(ctx, D.u(t, fo[0], fo[0] + 0.3), function(){ M.eq(ctx, fo[1] || somme(Math.floor(nv + 1e-6)), W / 2, ye, so); }); } else M.eq(ctx, R.C[0] ? somme(4) : F[0][1], W / 2, ye, so);
      /* ---- les deux colonnes ---- */
      var mx = Math.max(R.o1, R.o0), cible = mx <= 0.27 ? 0.3 : mx <= 0.42 ? 0.46 : 0.68; ym = drag ? G.s0 : Math.abs(cible - ym) < 0.002 ? cible : ym + (cible - ym) * Math.min(1, (dt || 0.05) * 6);
      var L = mob ? 71 : 76, Rr = W - 20, T = 184, B = 446, wt = Rr - L, xd = L + wt * R.L[0] / R.N, Y = function(v){ return B - v / ym * (B - T); }; G.L = L; G.R = Rr; G.T = T; G.B = B;
      var pas = ym > 0.5 ? 0.2 : 0.1, z, yb = Y(R.pb), lv = on ? D.ease(D.u(t, 3, 4)) : 1, le = on ? D.u(t, 7.4, 8) : 1;
      M.T(ctx, "part de malades", 20, T - 20, {s:15.5, st:"i", c:"GR"}); M.fl(ctx, L - 6, B, L - 6, T - 6, "EN", 1.3, 9); for (z = 0; z < ym - 0.01; z += pas){ M.line(ctx, [[L - 9.5, Y(z)], [L - 2.5, Y(z)]], "EN", 1.2); if (lv < 0.1 || Math.abs(Y(z) - yb) > 15) M.T(ctx, D.fx(z * 100, 0) + " %", L - 13, Y(z), {s:14, c:"GR", a:"right", mx:L - 20}); }
      G.h = []; var CO = [[L, xd - 5, R.o1, R.O[0], R.E[0], "fumeurs", R.L[0]], [xd + 5, Rr, R.o0, R.O[1], R.E[1], "non-fumeurs", R.L[1]]];
      CO.forEach(function(g, j){ var x0 = g[0], x1 = g[1], wd = x1 - x0, xm = (x0 + x1) / 2, yo = Y(g[2] * q0), ec = Math.abs(yo - yb), rect = function(a, b){ return function(x){ x.rect(x0, Math.min(a, b), wd, Math.abs(b - a)); }; };
        /* cadre de la colonne, ouvert en haut : la partie « sains » continue au-delà */
        M.line(ctx, [[x0, T + 4], [x0, B], [x1, B], [x1, T + 4]], "CL", 1.4); var zz = []; for (i = 0; i <= 8; i++) zz.push([x0 + wd * i / 8, T + 4 + (i % 2 ? -5 : 3)]); M.line(ctx, zz, "CL", 1.4);
        M.zone(ctx, rect(lien && yo < yb ? D.lerp(yo, yb, le) : yo, B), "BL", 0.17); if (lien && le > 0) part(ctx, le, function(){ M.zone(ctx, rect(yo, yb), "OR", 0.24); });
        M.line(ctx, [[x0, yo], [x1, yo]], "BL", 3.4);
        /* textes de la colonne */
        var bas = B - Math.max(yo, yb), dd = bas > 60, haut = !dd && Math.min(yo, yb) - 42 < T + 30, yt0 = dd ? B - bas / 2 : haut ? (yo + yb) / 2 : Math.min(yo, yb) - 42, court = wd < 104, s1 = court ? 19 : 21; M.T(ctx, Math.round(g[3][0] * q0) + (court ? "" : " malades"), xm, yt0 - (lv > 0.5 ? 12 : 0), {s:s1, c:"BL", a:"center", mx:wd - 4}); part(ctx, lv, function(){ M.T(ctx, court ? f1(g[4][0]) : "attendu : " + f1(g[4][0]), xm, yt0 + 13, {s:16.5, c:"VE", a:"center", mx:wd - 4}); });
        if (wd > 84 && T + 24 < Math.min(yo, yb) - (dd ? 30 : 66)) M.T(ctx, D.fx(g[3][1], 0) + " sains", xm, T + 26, {s:15.5, c:"GR", a:"center"});
        if (lien && le > 0 && !(ec < 17) && !haut && wd > 56) part(ctx, le, function(){ M.T(ctx, ((j ? -R.e : R.e) > 0 ? "+" : "−") + f1(Math.abs(R.e)), x0 + Math.max(30, Math.min(wd * 0.25, 34)), (yo + yb) / 2, {s:18, c:"OR", st:"b", a:"center"}); });
        M.T(ctx, D.pick(ctx, [g[5] + " (" + D.fx(g[6], 0) + ")", g[5], ""], 16, 700, wd + 12), xm, B + 20, {s:16, a:"center"});
        var hh = g[2] >= R.pb; if (q0 > 0.99 && wd > 120 && (hh ? dd || haut : !dd || bas > 100)){ M.T(ctx, D.nz(g[2] * 100, 1) + " %", x1 - 6, hh ? yo - 14 : Math.min(yo + 14, B - 9), {s:16, c:"BL", a:"right"}); }
        if (!on || !SFA.studio){ M.poi(ctx, xm, yo, "BL", 7, on ? null : T0); G.h.push([j ? "0" : "1", xm, yo]); } });
      if (lv > 0) part(ctx, Math.min(1, lv * 3), function(){ M.line(ctx, [[L - 6, yb], [L - 6 + (Rr - L + 6) * lv, yb]], "VE", 2.2, [7, 5]); M.T(ctx, D.nz(R.pb * 100, 2) + " %", L - 13, yb, {s:mob ? 13.5 : 14.5, c:"VE", a:"right", mx:L - 25}); });
      if (!on || !SFA.studio){ M.poi(ctx, xd, B, "EN", 6); G.h.push(["d", xd, B]); }
      /* ---- droite du χ² : le seuil et le total ---- */
      var xa = 30, xb = W - 34, ya = 534, xm2 = Math.max(10, R.chi * 1.18), X = function(v){ return xa + v / xm2 * (xb - xa); }, cr = 3.841, st = D.nice(xm2 / 5), cum = 0, tot = on ? nv : 4; M.fl(ctx, xa, ya, xb + 12, ya, "EN", 1.3, 9); M.T(ctx, "χ^{2}", xb + 14, ya - 15, {s:17, a:"right", c:"RO"});
      for (z = 0; z < xm2 * 0.97; z += st){ M.line(ctx, [[X(z), ya - 3.5], [X(z), ya + 3.5]], "EN", 1.2); if (Math.abs(X(z) - X(cr)) > 48) M.T(ctx, D.nz(z, 1), X(z), ya + 17, {s:14, c:"GR", a:"center"}); }
      M.line(ctx, [[X(cr), ya - 15], [X(cr), ya + 7]], "RO", 2, [4, 3]); M.T(ctx, "seuil 3,84", Math.max(X(cr), 50), ya + 18, {s:15, c:"RO", a:"center"});
      R.q.forEach(function(w, j){ var u = D.ease(D.clamp(tot - j, 0, 1)); if (w * u > 0) M.line(ctx, [[X(cum) + 1, ya], [X(cum + w * u) - 1, ya]], j % 2 ? M.pale(ctx, "OR", 0.45) : "OR", 7); cum += w * u; });
      if (tot > 0){ M.pt(ctx, X(cum), ya, tot >= 4 && sig ? "RO" : "OR", 6.5); if (tot >= 4 && R.C[0]){ var tx = "χ^{2} " + (R.chi < 1e-9 ? "= 0" : "≈ " + f2(R.chi)) + " ; " + (R.p > 0.9995 ? "*p* = 1" : pt(R.p)), wx = M.w(ctx, tx, 17), cx = D.clamp(X(cum), xa + wx / 2 - 8, xb - wx / 2 - 26); M.T(ctx, tx, cx, ya - 26, {s:17, c:sig ? "RO" : "EN", a:"center"}); } }
      M.leg(ctx, W, H - 32, [["*O* : observé", "BL"], ["*E* : attendu sans lien", "VE"], ["*O* − *E* : écart", "OR"]], mob ? 14.5 : 16); V.end();
      ro.set(0, !R.C[0] ? "—" : R.chi < 1e-9 ? "0" : "≈ " + f2(R.chi)); ro.set(1, !R.C[0] ? "—" : R.p > 0.99995 ? "1" : R.p < 0.0001 ? "&lt; 0,0001" : "≈ " + D.fx(R.p, 4)); ro.set(2, !R.C[0] ? "—" : R.phi < 1e-9 ? "0" : "≈ " + D.fx(R.phi, 3)); ro.set(3, f1(R.min));
      function td(o, e){ return "<td>" + o + " <small>(att. " + f1(e) + ")</small></td>"; } tbl('<table style="border-collapse:collapse;width:100%;font-size:13px;text-align:center"><tr><th></th><th>Malades</th><th>Sains</th><th>Total</th></tr><tr><td><b>Fumeurs</b></td>' + td(R.O[0][0], R.E[0][0]) + td(R.O[0][1], R.E[0][1]) + "<td>" + R.L[0] + "</td></tr><tr><td><b>Non-fumeurs</b></td>" + td(R.O[1][0], R.E[1][0]) + td(R.O[1][1], R.E[1][1]) + "<td>" + R.L[1] + "</td></tr><tr><td><b>Total</b></td><td>" + R.C[0] + "</td><td>" + R.C[1] + "</td><td>" + R.N + "</td></tr></table>");
      if (!R.C[0]) nt("Sans malade, le χ² n'est pas défini : monte un des deux risques.", "warn"); else if (R.min < 5) nt("Effectif théorique &lt; 5 : l'approximation du χ² est douteuse, utilise le test exact de Fisher.", "warn"); else if (sig && R.phi < 0.1) nt("Association statistiquement significative mais faible (φ &lt; 0,1) : l'effectif est grand, l'effet est petit.", "warn"); else nt(sig ? "On rejette l'indépendance (p &lt; 5 %). φ ≈ " + D.fx(R.phi, 2) + (yt.value ? " (calculé sans la correction de Yates)" : "") + " dit que le lien est " + (R.phi < 0.3 ? "faible" : R.phi < 0.5 ? "moyen" : "fort") + "." : "Indépendance non rejetée au seuil de 5 %.", sig ? "ok" : ""); }
    k.draw(function(){ wake = 3; render(0.05); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(dt); } else if ((wake -= dt) > 0 || drag) render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 us-c09-chi2-independance> */

SFA.sim({
  id:"us-c09-risque-relatif-odds-ratio", ch:"c09", tag:"Classique · P1",
  titre:"Risque relatif, odds ratio, différence de risques",
  resume:"Trois mesures d'association à partir d'un tableau 2 × 2 : quand l'OR ressemble au RR, et quand il s'en éloigne.",
  but:"Étude de cohorte : chaque grille compte 100 personnes (une pastille rouge = un malade). Règle le risque chez les non-exposés (aussi en glissant le point de la courbe), le risque relatif réel et l'effectif : l'OR s'éloigne du RR dès que la maladie devient fréquente.",
  aRetenir:"RR = (a/(a+b))/(c/(c+d)) ; OR = (a·d)/(b·c) ; DR = p₁ − p₀ ; NNT = 1/DR. OR ≈ RR seulement si la maladie est rare dans les deux groupes (risques inférieurs à environ 10 %). Un IC de RR ou d'OR qui contient 1 correspond à une association non significative.",
  piege:"Quand la maladie est fréquente, l'OR exagère l'association par rapport au RR. Dans une étude cas-témoins, seul l'OR est estimable.",
  build:function(k,S){
    var g=UI.canvas(k,170,.36,215), c=UI.canvas(k,250,.56,330);
    var p0=k.slider("Risque chez les non-exposés",0.01,0.8,0.01,0.1,"");
    var rr=k.slider("Risque relatif réel",0.2,5,0.05,2,"");
    var n=k.slider("Effectif par groupe",50,3000,10,500,"");
    var ro=k.readouts(["RR [IC 95 %]","OR [IC 95 %]","Différence de risques","NNT / NNH"]);
    var tbl=k.note("",""), nt=k.note("","");
    var lay={};
    UI.drag(c,function(){ if(!lay.ax) return []; var orf=lay.orf; return [{id:"p",x:lay.ax.X(p0.value),y:lay.ax.Y(orf(p0.value)),r:18}]; },function(id,q){ p0.set(UI.clamp(Math.round(lay.ax.ix(q.x)*100)/100,0.01,0.8)); k.redraw(); });
    k.draw(function(){
      var p1=Math.min(0.99,p0.value*rr.value), N=n.value, a=Math.round(N*p1), b=N-a, cc=Math.round(N*p0.value), d=N-cc;
      var RR=(a/N)/(cc/N), OR=(a*d)/(b*cc), seR=Math.sqrt(1/a-1/N+1/cc-1/N), seO=Math.sqrt(1/a+1/b+1/cc+1/d), dr=a/N-cc/N, z=1.96;
      tbl.set('<table style="border-collapse:collapse;width:100%;font-size:13px;text-align:center"><tr><th></th><th>Malades</th><th>Sains</th><th>Risque</th></tr><tr><td><b>Exposés</b></td><td>'+a+'</td><td>'+b+'</td><td>'+S.fmt(100*a/N,1)+' %</td></tr><tr><td><b>Non exposés</b></td><td>'+cc+'</td><td>'+d+'</td><td>'+S.fmt(100*cc/N,1)+' %</td></tr></table>');
      g.clear(); c.clear();
      /* deux grilles de 100 personnes */
      var gw=(g.W-30)/2, cs=Math.min(15,(g.H-40)/10,(gw-10)/10), ctx=g.ctx;
      [[p1,"Exposés",P.mat,0],[p0.value,"Non exposés",P.orange,1]].forEach(function(gr){ var x0=15+gr[3]*(gw+10)+(gw-cs*10)/2, nsick=Math.round(gr[0]*100);
        for(var i=0;i<100;i++){ var cx=x0+(i%10)*cs+cs/2, cy=24+Math.floor(i/10)*cs+cs/2, sick=i<nsick; ctx.beginPath(); ctx.arc(cx,cy,cs*0.36,0,6.2832); ctx.fillStyle=sick?P.red:S.draw.tint(P.grey,.42); ctx.fill(); }
        S.draw.label(g,gr[1]+" : "+nsick+" malades sur 100",x0+cs*5,10,{color:gr[2],size:11}); });
      var ax=S.draw.axes(c,{x0:0,x1:0.8,y0:0,y1:Math.max(6,rr.value*1.4),xl:"risque de base chez les non-exposés",yl:"mesure d'association",stepX:0.1,t:24}); lay.ax=ax;
      var orf=function(x){ var q=Math.min(0.999,x*rr.value); return (q/(1-q))/(x/(1-x)); }; lay.orf=orf;
      S.draw.line(c,ax.L,ax.Y(1),ax.R,ax.Y(1),"#c8d0dc",1.3);
      S.draw.fn(c,ax,function(){ return rr.value; },P.grey,2.2,[6,4]); S.draw.fn(c,ax,orf,P.red,3);
      S.draw.dot(c,ax.X(p0.value),ax.Y(orf(p0.value)),8,P.red); S.draw.dot(c,ax.X(p0.value),ax.Y(rr.value),6,P.grey);
      S.draw.legend(c,[[P.grey,"RR réel (constant)",1],[P.red,"OR correspondant"]],ax.R-4,ax.B-72,{align:"right"});
      S.draw.label(c,"OR = "+S.fmt(OR,2),ax.X(p0.value)+(p0.value>0.55?-12:12),ax.Y(orf(p0.value))-(OR>rr.value*1.02?14:-16),{color:P.red,size:11.5,align:p0.value>0.55?"right":"left"});
      UI.hint(c,"glisse le point",ax.X(0.5),ax.B-14,P.red);
      if(a>0&&cc>0&&b>0&&d>0){
        ro.set(0,S.fmt(RR,2)+" ["+S.fmt(Math.exp(Math.log(RR)-z*seR),2)+" ; "+S.fmt(Math.exp(Math.log(RR)+z*seR),2)+"]");
        ro.set(1,S.fmt(OR,2)+" ["+S.fmt(Math.exp(Math.log(OR)-z*seO),2)+" ; "+S.fmt(Math.exp(Math.log(OR)+z*seO),2)+"]");
      } else { ro.set(0,"—"); ro.set(1,"—"); }
      ro.set(2,S.fmt(100*dr,1)+" points"); ro.set(3,Math.abs(dr)<1e-9?"—":(dr>0?"NNH ":"NNT ")+S.fmt(1/Math.abs(dr),0));
      if(p0.value*rr.value>0.99) nt.set("Le risque chez les exposés est plafonné à 99 % (un risque ne dépasse pas 1).","warn");
      else if(Math.max(p1,p0.value)<=0.1) nt.set("Maladie rare dans les deux groupes : l'OR est très proche du RR.","ok");
      else nt.set("Maladie fréquente : l'OR s'éloigne du RR ("+S.fmt(OR,2)+" contre "+S.fmt(RR,2)+") et l'exagère.","warn");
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
/* refonte vague 7 (29/12/2026) : le tableau 2 × 2 est fait des 20 patients ; sous H₀, on refait les groupes au hasard (les patients changent de ligne, jamais de colonne) et on compte les guéris du groupe traité ; le χ² remplace ces barres par une courbe lisse */
var GR = 417;   /* graine de la démo : premiers mélanges variés, 1 000 mélanges tout près de la loi exacte (69 tableaux rares pour 69,8 attendus) : la note le dit */
SFA.sim({
  id:"us-c09-fisher-effectifs-faibles", ch:"c09", tag:"Original · petits effectifs",
  titre:"Test exact de Fisher contre χ² sur de petits effectifs",
  resume:"8 guéris sur 10 contre 3 sur 10 : on refait les groupes au hasard, mille fois, et la p-valeur se lit dans la pile. Le χ², lui, se trompe.",
  but:"Un petit essai fictif : chaque personnage est un patient, sa ligne est son groupe, sa colonne son résultat. Clique un patient pour changer son résultat, clique une barre pour lire sa probabilité, et redistribue les groupes au hasard. La p-valeur exacte de Fisher est comparée à celle du χ² (avec et sans Yates).",
  aRetenir:"Les marges étant fixées, le nombre de guéris dans le groupe traité suit, si H₀ est vraie, une loi hypergéométrique. La p-valeur bilatérale de Fisher additionne les probabilités des tableaux au plus aussi probables que celui observé. Utilise Fisher dès qu'un effectif théorique est inférieur à 5.",
  piege:"Le χ² sans correction a tendance à être trop optimiste sur de petits effectifs (p trop petite) ; Yates corrige en partie mais devient souvent conservateur. Et p = 0,07 ne veut pas dire « 7 % de chances que le traitement soit inefficace ».",
  build:function(k,S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 31.6, st = {rg: [], from: [], ck: 9, cn: {}, tot: 0, file: 0, mel: 0, e: 1, ex: 1, cu: 0, ta: 0, th: 0, sel: null, T: 0, wake: 7, a: 9, hp: 0, qx: 0.3};
    function modif(){ stop(); vide(); st.sel = null; pose(); st.ck = 9; }
    var sa = k.slider("Traités guéris", 0, 25, 1, 8, "", modif), sb = k.slider("Traités non guéris", 0, 25, 1, 2, "", modif), sc = k.slider("Témoins guéris", 0, 25, 1, 3, "", modif), sd = k.slider("Témoins non guéris", 0, 25, 1, 7, "", modif);
    k.button("Refaire les groupes au hasard", function(){ stop(); if (def()) melange(Math.random, 0.6); }, true); k.button("1 000 fois", function(){ stop(); if (def()) st.file = 1000; }); k.button("Essai observé", function(){ stop(); vide(); pose(); st.ck = 9; });
    var co = k.toggle("Montrer la courbe du χ²", false, function(){ stop(); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Fisher exact (bilatéral)", "χ² sans correction", "χ² avec Yates", "Effectif théorique minimal"]), nt = D.note(k);
    function vide(){ st.cn = {}; st.tot = 0; st.file = 0; st.mel = 0; }
    function def(){ var A = sa.value, B = sb.value, C = sc.value, E = sd.value; return A + B > 0 && C + E > 0 && A + C > 0 && B + E > 0; }
    /* st.rg[j] = 1 si le patient j est dans le groupe traité ; les C1 premiers patients sont guéris */
    function pose(){ var A = sa.value, B = sb.value, C = sc.value, E = sd.value, i; st.rg = []; for (i = 0; i < A + C; i++) st.rg.push(i < A ? 1 : 0); for (i = 0; i < B + E; i++) st.rg.push(i < B ? 1 : 0); st.from = st.rg.slice(); st.k = A; }
    function tirer(r, N, R1){ var a = [], i, z, t, o = []; for (i = 0; i < N; i++){ a.push(i); o.push(0); } for (i = 0; i < R1; i++){ z = i + Math.floor(r() * (N - i)); t = a[i]; a[i] = a[z]; a[z] = t; o[a[i]] = 1; } return o; }
    function gue(o, C1){ var s = 0; for (var i = 0; i < C1; i++) s += o[i]; return s; }
    function melange(r, dur){ var C1 = sa.value + sc.value; st.from = st.rg; st.rg = tirer(r, st.rg.length, sa.value + sb.value); st.k = gue(st.rg, C1); st.ck = 0; st.dur = dur; st.mel = 1; st.cn[st.k] = (st.cn[st.k] || 0) + 1; st.tot++; }
    function stop(){ if (demo.on){ vide(); pose(); st.ck = 9; } demo.stop(); st.a = 9; st.e = st.ex = st.ra = 1; st.th = 0; st.ta = 1; st.lo = 0; }
    /* loi hypergéométrique par produits exacts ; p de Fisher, χ² et χ² de Yates */
    function lc(n, r){ var s = 0; for (var i = 1; i <= r; i++) s += Math.log((n - r + i) / i); return s; }
    function calc(){ var A = sa.value, B = sb.value, C = sc.value, E = sd.value, o = {A: A, N: A + B + C + E, R1: A + B, R2: C + E, C1: A + C, C2: B + E, P: {}, p: 0, mx: 0}, x; o.lo = Math.max(0, o.C1 - o.R2); o.hi = Math.min(o.R1, o.C1); for (x = o.lo; x <= o.hi; x++){ o.P[x] = Math.exp(lc(o.C1, x) + lc(o.C2, o.R1 - x) - lc(o.N, o.R1)); o.mx = Math.max(o.mx, o.P[x]); }
      o.ex = {}; for (x = o.lo; x <= o.hi; x++) if (o.P[x] <= o.P[A] * (1 + 1e-9)){ o.ex[x] = 1; o.p += o.P[x]; } o.p = Math.min(1, o.p); o.E = o.R1 * o.C1 / o.N; o.sd = Math.sqrt(o.R1 * o.R2 * o.C1 * o.C2 / o.N) / o.N; var z = Math.abs(A - o.E) / o.sd, zy = Math.max(0, Math.abs(A - o.E) - 0.5) / o.sd; o.px = 2 * (1 - UI.Phi(z)); o.py = Math.min(1, 2 * (1 - UI.Phi(zy))); o.mE = Math.min(o.R1 * o.C1, o.R1 * o.C2, o.R2 * o.C1, o.R2 * o.C2) / o.N; return o; }
    /* ---- démo : mélanges préparés une fois, tout l'état se déduit du temps t ---- */
    var TM = [4.7, 6, 7.2, 8.1, 8.7, 9.1, 9.4, 9.7], T1 = 10, T2 = 12, U = [], X0;
    function prep(){ sa.set(8); sb.set(2); sc.set(3); sd.set(7); X0 = calc(); var r = ST.rng(GR), i; U = []; for (i = 0; i < 1000; i++) U.push(tirer(r, 20, 10)); X0.fr = 0; U.forEach(function(o){ if (X0.ex[gue(o, 11)]) X0.fr++; }); }
    function start(){ sa.set(8); sb.set(2); sc.set(3); sd.set(7); co.set(false); st.sel = null; drive(0); }
    function drive(t){ var q = -1, i, z; pose(); st.a = t; st.cn = {}; TM.forEach(function(v, j){ if (t >= v) q = j; }); if (t >= T1) q = Math.min(999, 7 + Math.floor(D.u(t, T1, T2) * 993)); st.mel = q >= 0 ? 1 : 0; if (t > T2 + 0.2){ st.mel = 0; } else if (q >= 0){ st.from = q ? U[q - 1] : st.rg; st.rg = U[q]; st.k = gue(st.rg, 11); st.ck = q < 8 ? t - TM[q] : 9; st.dur = q < 3 ? 0.8 : 0.25; }
      if (!st.mel) st.ck = 9; for (i = 0; i <= q; i++){ if (i === q && q < 8 && t - TM[q] < (q < 3 ? 0.95 : 0.28)) break; z = gue(U[i], 11); st.cn[z] = (st.cn[z] || 0) + 1; } st.tot = i > q ? q + 1 : i; st.ra = D.u(t, 12.2, 12.6); st.e = st.ex = D.u(t, 14.6, 15); st.cu = D.ease(D.u(t, 17.6, 19)); st.ta = D.u(t, 19.2, 19.6); st.lo = D.ease(D.u(t, 21.8, 22.4)) * (1 - D.u(t, 27.8, 28.2)); st.th = D.u(t, 25, 25.5) - D.u(t, 27.7, 28.1); co.set(t > 17.4); }
    function p3(p){ return D.pv(p).replace(/^ (≈|=) /, "").replace(/^ /, ""); }
    function titre(t){ return D.titre(t, [[0, "8 guéris sur 10, contre 3 sur 10", ["le traitement a-t-il un effet, ou est-ce le hasard ?", "un effet du traitement, ou le hasard ?"]],
        [2.4, "Supposons qu'il ne fasse rien", ["H_{0} : chacun aurait eu le même résultat dans l'autre groupe", "H_{0} : même résultat dans l'autre groupe"]],
        [4.6, "On refait les groupes au hasard", ["les patients changent de ligne, jamais de colonne", "on change de ligne, pas de colonne"]],
        [8.1, "Mille fois de suite", ["on note chaque fois le nombre de guéris chez les traités", "on compte les guéris chez les traités"]],
        [12.2, [[X0.fr + " sur 1 000 aussi rares", D.RED]], ["mélanges au moins aussi rares que l'essai observé, en rouge", "au moins aussi rares que l'observé"]],
        [14.6, [["p ≈ " + p3(X0.p) + " : non significatif", D.RED]], ["calcul exact de Fisher, au seuil de 5 %", "Fisher, au seuil de 5 %"]],
        [17.4, "Et le test du χ² ?", ["il remplace les barres par une courbe lisse"]],
        [19.2, [["χ² : p ≈ " + p3(X0.px) + ", significatif !", D.VI]], ["l'aire sous la courbe au-delà de 8, et son symétrique", "l'aire au-delà de 8, et son symétrique"]],
        [21.8, "Le χ² coupe la barre du 8 en deux", ["la correction de Yates repart de 7,5 : p ≈ " + p3(X0.py), "Yates repart de 7,5 : p ≈ " + p3(X0.py)]],
        [24.9, [["Trop peu de patients pour le χ²", D.OTX]], ["effectif théorique : 10 × 9/20 = 4,5, plus petit que 5", "effectif théorique 4,5 < 5"]],
        [27.8, [["Fisher : non significatif", D.RED]], ["0,070 > 0,05 ; le χ² donnait 0,025"]]]); }
    /* ---- gestes : patient, barre ---- */
    c.pointer(function(type, z){ if (type !== "move") st.wake = 7; var p = V.pt(z), j = -1, b = null; if (st.ck > 1) (G.pt || []).forEach(function(q, i){ if (Math.abs(q[0] - p.x) < G.rp * 1.85 && p.y > q[1] - G.rp * 1.4 && p.y < q[1] + G.rp * 2.7) j = i; }); if (j < 0 && G.ax && p.y > G.ax.T && p.y < G.ax.B + 22 && p.x > G.ax.L && p.x < G.ax.R) b = Math.floor((p.x - G.ax.L) / G.lb) + G.lo;
      if (type === "move"){ c.cv.style.cursor = j >= 0 || b != null ? "pointer" : "default"; return; }
      if (type === "down"){ if (j >= 0){ stop(); var trt = st.rg[j], gu = j < sa.value + sc.value; if (st.mel){ vide(); pose(); } else { var X = [[sc, sd], [sa, sb]][trt], q = gu ? X : [X[1], X[0]]; if (q[1].value < 25){ q[0].set(q[0].value - 1); q[1].set(q[1].value + 1); } vide(); st.sel = null; pose(); } st.ck = 9; } else if (b != null){ stop(); st.sel = st.sel === b ? null : b; } }
      k.redraw(); });
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, ok = def(), o = ok ? calc() : null, bouge = !on && st.mel && !st.file && st.ck < st.dur, CN = st.cn, TOT = st.tot, FR = 0, h, i, j, VT = "#8597ae", N = st.rg.length, C1 = sa.value + sc.value;
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!ok) D.head(ctx, W, "Test non défini", ["une ligne ou une colonne du tableau est vide"]);
      else if (bouge) D.head(ctx, W, [["On refait les groupes", D.BLUE]], ["chaque patient garde son résultat et change de groupe au hasard", "chacun garde son résultat"]);
      else if (st.mel && TOT === 1) D.head(ctx, W, [["Mélange : " + st.k + (st.k > 1 ? " guéris" : " guéri") + " chez les traités", D.BLUE]], ["essai observé : " + o.A + " ; p de Fisher" + D.pv(o.p)]);
      else if (st.mel){ Object.keys(CN).forEach(function(z){ if (o.ex[z]) FR += CN[z]; }); D.head(ctx, W, [[D.fx(FR, 0) + " sur " + D.fx(TOT, 0) + " aussi rares", D.RED]], ["mélanges au moins aussi rares que l'observé ; calcul exact : p" + D.pv(o.p), "au moins aussi rares ; exact : p" + D.pv(o.p)]); }
      else D.head(ctx, W, [["Fisher : p" + D.pv(o.p), D.RED]], ["χ² : p" + D.pv(o.px) + " ; avec Yates : p" + D.pv(o.py) + " ; effectif théorique min. " + D.nz(o.mE, 2), "χ² : p" + D.pv(o.px) + " ; Yates : p" + D.pv(o.py)]);
      if (bouge){ CN = {}; Object.keys(st.cn).forEach(function(z){ CN[z] = st.cn[z] - (+z === st.k ? 1 : 0); }); TOT = st.tot - 1; }
      /* ---- le tableau 2 × 2 fait de patients ---- */
      var y0 = 90, hA = 238, gl = mob ? 62 : 74, gr = mob ? 32 : 44, x0 = 14 + gl, cw = (W - 28 - gl - gr) / 2, yt = y0 + 40, rh = 79, R1 = sa.value + sb.value, cell = [[0, 0], [0, 0]], mxc = 1, tb = [[sa.value, sb.value], [sc.value, sd.value]]; D.card(ctx, 10, y0, W - 20, hA);
      D.fit(ctx, st.mel ? ["mélange", "mélange"] : ["observé", "observé"], 22, y0 + 20, gl - 8, {s: 13, w: 700, c: st.mel ? D.BLUE : D.MUT, a: "left"}); D.T(ctx, "guéris", x0 + cw / 2, y0 + 20, {s: 14.5, w: 800, c: D.GREEN}); D.T(ctx, "non guéris", x0 + cw * 1.5, y0 + 20, {s: 14.5, w: 800, c: D.MUT}); D.T(ctx, "total", W - 16 - gr / 2, y0 + 20, {s: 13, w: 700, c: D.MUT});
      [["traités", D.BLUE], ["témoins", D.OTX]].forEach(function(q, a){ var y = yt + a * (rh + 6); D.zone(ctx, 14, y, W - 28, rh, q[1], dk ? 0.13 : 0.07, 9); D.T(ctx, q[0], 22, y + rh / 2, {s: mob ? 13 : 15, w: 800, c: q[1], a: "left"}); for (j = 0; j < 2; j++) D.raw(ctx, function(){ D.rr(ctx, x0 + j * cw + 3, y + 4, cw - 6, rh - 8, 7); ctx.fillStyle = dk ? "rgba(13,20,33,.45)" : "rgba(255,255,255,.82)"; ctx.fill(); }); D.T(ctx, a ? N - R1 : R1, W - 16 - gr / 2, y + rh / 2, {s: 17, w: 800}); });
      var yT = yt + 2 * rh + 6 + 17; D.fit(ctx, ["total", "total"], 22, yT, gl - 8, {s: 13, w: 700, c: D.MUT, a: "left"}); D.T(ctx, C1, x0 + cw / 2, yT, {s: 17, w: 800}); D.T(ctx, N - C1, x0 + cw * 1.5, yT, {s: 17, w: 800}); D.T(ctx, N, W - 16 - gr / 2, yT, {s: 17, w: 800});
      /* places dans les cases : grille régulière, la même taille partout */
      function cases(rg){ var n = [[0, 0], [0, 0]], q = []; for (var i = 0; i < N; i++){ var a = rg[i] ? 0 : 1, b = i < C1 ? 0 : 1; q.push([a, b, n[a][b]++]); } return {q: q, n: n}; }
      var fr = cases(st.from), to = cases(st.rg), u = D.clamp(st.ck / (st.dur || 0.6), 0, 1); [fr, to].forEach(function(z){ z.n.forEach(function(q){ mxc = Math.max(mxc, q[0], q[1]); }); }); mxc = Math.max(mxc, Math.min(R1, C1), Math.min(N - R1, C1), Math.min(R1, N - C1), Math.min(N - R1, N - C1));
      var lw = cw - (mob ? 32 : 38), lh = rh - 14, r = 8.6; for (; r > 2; r -= 0.1) if (Math.floor(lw / (r * 3.7)) * Math.floor(lh / (r * 3.7)) >= mxc) break; var nc = Math.max(1, Math.floor(lw / (r * 3.7))); G.pt = []; G.rp = r;
      function lieu(q, n){ var nl = Math.ceil(n[q[0]][q[1]] / nc), col = q[2] % nc, lig = Math.floor(q[2] / nc); return [x0 + q[1] * cw + (mob ? 28 : 33) + (col + 0.5) * lw / nc, yt + q[0] * (rh + 6) + rh / 2 + (lig - (nl - 1) / 2) * r * 3.7 - r * 0.75]; }
      var kk = u >= 0.5 ? to.n : fr.n; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++){ D.T(ctx, kk[i][j], x0 + j * cw + (mob ? 16 : 19), yt + i * (rh + 6) + rh / 2, {s: kk[i][j] > 9 ? (mob ? 15 : 18) : mob ? 19 : 23, w: 800, c: j ? D.INK : D.GREEN}); if (st.th > 0.5 && ok){ var et = (i ? N - R1 : R1) * (j ? N - C1 : C1) / N, xc = x0 + j * cw + (mob ? 28 : 33) + lw / 2; ctx.save(); ctx.globalAlpha = 2 * st.th - 1; D.T(ctx, "théorique", xc, yt + i * (rh + 6) + rh / 2 - 11, {s: 13, w: 700, c: et < 5 ? D.RED : D.MUT}); D.T(ctx, D.nz(et, 1), xc, yt + i * (rh + 6) + rh / 2 + 9, {s: 20, w: 800, c: et < 5 ? D.RED : D.INK}); ctx.restore(); } }
      for (i = 0; i < N; i++){ var p0 = lieu(fr.q[i], fr.n), p1 = lieu(to.q[i], to.n), e = D.ease(u), al = on ? D.u(st.a, 0.05 + i * 0.075, 0.35 + i * 0.075) : 1, sx = fr.q[i][0] !== to.q[i][0] ? Math.sin(Math.PI * e) * ((i % 2) * 2 - 1) * r * 1.6 : 0, x = D.lerp(p0[0], p1[0], e) + sx, y = D.lerp(p0[1], p1[1], e) - (1 - al) * 12; G.pt.push(p1); if (al > 0){ if (on && t > 2.6 && t < 4.4 && i < C1) D.appel(ctx, x, y + r * 0.7, r * 1.8, D.GREEN, t * 0.9); D.pion(ctx, x, y, r, i < C1 ? D.GREEN : VT, al * D.clamp(1 - 2 * st.th, 0, 1)); } }
      if (!on && !st.mel && N) D.appel(ctx, G.pt[0][0], G.pt[0][1] + r * 0.7, r * 1.9, D.GREEN, st.T);
      /* ---- distribution du nombre de guéris chez les traités ---- */
      var yb = y0 + hA + 8, hB = 610 - yb; D.card(ctx, 10, yb, W - 20, hB); G.ax = null;
      if (!ok){ D.T(ctx, "Donne au moins un patient à chaque ligne", W / 2, yb + 110, {s: 14, w: 700, c: D.MUT}); D.T(ctx, "et à chaque colonne.", W / 2, yb + 132, {s: 14, w: 700, c: D.MUT}); }
      else { var nb = o.hi - o.lo + 1, L = 24, R = W - 24, T = yb + 74, B = 610 - 82, w = (R - L) / nb, X = function(v){ return L + (v - o.lo + 0.5) * w; }, ym = Math.max(o.mx * 1.1, 0.4 / o.sd * 1.02), Yp = function(v){ return B - v / ym * (B - T); }, v, tr = on ? st.ex : 1, vex = on ? st.e : 1, lp = on ? st.lo : 0; G.ax = {L: L, R: R, T: T, B: B}; G.lb = w; G.lo = o.lo;
        D.fit(ctx, ["nombre de guéris chez les traités, si H_{0} est vraie", "guéris chez les traités, si H_{0} est vraie", "guéris chez les traités, sous H_{0}"], 22, yb + 18, W - 44 - (st.cu > 0 ? mob ? 28 : 112 : 0), {s: 13.5, w: 800, a: "left"});
        /* légende : seulement ce qui est dessiné */
        var lx = 22, ly = yb + 38, Lg = [], mel = D.fx(TOT, 0) + (TOT > 1 ? " mélanges" : " mélange"); if (TOT) Lg.push([D.BLUE, [mel], 0]); if (vex > 0) Lg.push([dk ? "#5a6f90" : "#a9b8cb", ["loi exacte (hypergéométrique)", "loi exacte"], 1]); if (vex > 0 && tr > 0 || on && st.ra > 0) Lg.push([D.nt(ctx, D.RED), ["au moins aussi rares", "aussi rares"], 1]);
        var court = Lg.reduce(function(a, q){ return a + D.tw(ctx, q[1][0], 12.5, 700) + 30; }, 0) > W - 34 ? 1 : 0; Lg.forEach(function(q){ if (q[2]) D.raw(ctx, function(){ D.rr(ctx, lx, ly - 5, 11, 11, 2.5); ctx.fillStyle = q[0]; ctx.fill(); }); else if (TOT <= 12 || vex <= 0) D.zone(ctx, lx, ly - 5, 11, 11, D.BLUE, 1, 2.5); else D.line(ctx, [[lx, ly], [lx + 12, ly]], q[0], 2.6); lx += 17 + D.T(ctx, q[1][Math.min(court, q[1].length - 1)], lx + 17, ly + 0.5, {s: 12.5, w: 700, c: D.INK, a: "left"}) + (court ? 9 : 13); });
        if (on && t < TM[0] + 0.95){ ctx.save(); ctx.globalAlpha = D.u(t, 0.4, 0.9) * (1 - D.u(t, TM[0] + 0.5, TM[0] + 0.9)); D.fit(ctx, ["combien de guéris chez les traités,", "combien de guéris chez les traités,"], W / 2, yb + 84, W - 50, {s: 15.5, w: 800, c: D.MUT}); D.T(ctx, "par le seul hasard ?", W / 2, yb + 105, {s: 15.5, w: 800, c: D.MUT}); ctx.restore(); }
        /* loi exacte : barres pleines ; mélanges : briques bleues */
        for (v = o.lo; v <= o.hi; v++){ var q = o.P[v], f = TOT ? (CN[v] || 0) / TOT : 0, xx = X(v), ww = Math.max(2, w - (nb > 20 ? 1.5 : 5)), rare = o.ex[v] && tr > 0;
          if (vex > 0) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = vex; var cb = rare ? D.nt(ctx, D.RED) : dk ? "#5a6f90" : "#a9b8cb"; ctx.fillStyle = D.lin(ctx, 0, Yp(q), 0, B, [[0, D.shade(cb, 0.14)], [1, D.shade(cb, -0.06)]]); D.rr(ctx, xx - ww / 2, Yp(q), ww, B - Yp(q), Math.min(3, ww / 4, (B - Yp(q)) / 2)); ctx.fill(); ctx.restore(); });
          if (f > 0){ var few = TOT <= 12, hf = few ? CN[v] * 11 : Math.min(B - T + 14, f / ym * (B - T)); if (few) for (i = 0; i < CN[v]; i++) D.raw(ctx, function(){ D.rr(ctx, xx - ww / 2 + 1, B - (i + 1) * 11 + 1, ww - 2, 9.4, 2); ctx.fillStyle = D.nt(ctx, D.BLUE); ctx.fill(); }); else if (vex < 1) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 1 - vex; ctx.fillStyle = D.nt(ctx, on && o.ex[v] && st.ra > 0 ? D.mix(D.BLUE, D.RED, st.ra) : D.BLUE); ctx.fillRect(xx - ww / 2 + 1, B - hf, ww - 2, hf); ctx.restore(); }); if (!few && vex > 0){ ctx.save(); ctx.globalAlpha = vex; D.line(ctx, [[xx - ww / 2 - 1, B - hf], [xx + ww / 2 + 1, B - hf]], D.BLUE, 2.4); ctx.restore(); } }
          var pas = Math.ceil(17 / w); if ((v - o.lo) % pas === 0 && Math.abs(v - o.A) >= pas || v === o.A) D.T(ctx, v, xx, B + 14, {s: v === o.A ? 16 : 13, w: v === o.A ? 800 : 600, c: v === o.A ? D.RED : D.MUT}); }
        D.trait(ctx, L - 6, B, R + 6, B);
        /* χ² : courbe normale de même centre, écart-type calculé sous H₀ */
        if (st.cu > 0){ var C = [], z, xm = o.lo - 0.5, xM = D.lerp(xm, o.hi + 0.5, st.cu), gf = function(z){ return UI.phi((z - o.E) / o.sd) / o.sd; }, XX = function(z){ return L + (z - o.lo + 0.5) * w; }; for (i = 0; i <= 100; i++){ z = xm + (xM - xm) * i / 100; C.push([XX(z), Yp(gf(z))]); }
          if (st.ta > 0){ var dA = Math.abs(o.A - o.E); if (dA > 1e-9) [[xm, o.E - dA], [o.E + dA, o.hi + 0.5]].forEach(function(s){ if (s[1] <= s[0]) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.42 * st.ta; ctx.beginPath(); ctx.moveTo(XX(s[0]), B); for (var i = 0; i <= 40; i++){ var z = s[0] + (s[1] - s[0]) * i / 40; ctx.lineTo(XX(z), Yp(gf(z))); } ctx.lineTo(XX(s[1]), B); ctx.closePath(); ctx.fillStyle = D.nt(ctx, D.VI); ctx.fill(); ctx.restore(); }); [o.E - dA, o.E + dA].forEach(function(z){ if (z > xm && z < o.hi + 0.5) D.line(ctx, [[XX(z), B], [XX(z), Yp(gf(z)) - 6]], D.VI, 2.4); }); }); }
          D.line(ctx, C, D.VI, 3); }
        /* étiquettes : tableau observé, probabilité d'une barre ; posées au-dessus des barres et de la courbe, décalées du côté où elles sont le plus bas */
        if ((!st.mel || !on || t > T2) && !(lp > 0 || on && t < 1.9) && (st.sel == null || st.sel === o.A)) etiq(st.sel === o.A ? "P(" + o.A + ")" + D.pv(o.P[o.A]) : "observé : " + o.A, o.A, D.RED);
        if (st.sel != null && st.sel !== o.A && o.P[st.sel] != null) etiq("P(" + st.sel + ")" + D.pv(o.P[st.sel]), st.sel, o.ex[st.sel] ? D.RED : D.INK);
        function toit(x0, x1){ var y = B, z, i, zz; for (z = o.lo; z <= o.hi; z++) if (X(z) + w / 2 > x0 && X(z) - w / 2 < x1){ if (vex > 0) y = Math.min(y, Yp(o.P[z])); if (TOT > 12) y = Math.min(y, B - (CN[z] || 0) / TOT / ym * (B - T)); else if (TOT) y = Math.min(y, B - (CN[z] || 0) * 11); } if (st.cu > 0) for (i = 0; i <= 12; i++){ zz = D.lerp(x0, x1, i / 12); zz = (zz - L) / w + o.lo - 0.5; y = Math.min(y, Yp(UI.phi((zz - o.E) / o.sd) / o.sd)); } return y; }
        function etiq(s, v, col){ var wt = D.tagW(ctx, s, 13.5), xe = 0, by = -1; [0, 1, -1].forEach(function(q){ var x = D.clamp(X(v) + q * (wt / 2 - Math.min(w / 2, 14)), 20 + wt / 2, W - 20 - wt / 2), y = toit(x - wt / 2 - 4, x + wt / 2 + 4); if (Math.abs(x - X(v)) <= wt / 2 + 2 && y > by + 3){ by = y; xe = x; } }); var ye = Math.max(yb + 60, by - 19), yh = toit(X(v) - 1, X(v) + 1); if (yh - ye > 16) D.line(ctx, [[X(v), ye + 11], [X(v), yh - 2]], col, 1.3, [3, 3]); D.tag(ctx, s, xe, ye, {s: 13.5, c: col}); }
        if (st.cu > 0) D.T(ctx, mob ? "χ²" : "courbe du χ²", W - 22, yb + 18, {s: 13.5, w: 800, c: D.VI, a: "right"});
        /* loupe sur la barre observée : le χ² ne prend que la moitié droite de la barre */
        if (lp > 0){ var xl = X(o.A - 0.5) - 6, wl = R + 4 - xl, hl = 122 * lp, yl = B - 19 - hl, z0 = o.A - 0.8, ez = wl / 2.3, XL = function(z){ return xl + (z - z0) * ez; }, bl = yl + hl - 22, YL = function(v){ return bl - v / (o.P[o.A] * 1.5) * (hl - 52); }; [[xl + 8, X(o.A) - w / 2], [xl + wl - 8, X(o.A) + w / 2]].forEach(function(q){ D.line(ctx, [[q[0], yl + hl - 2], [q[1], Yp(o.P[o.A]) - 1]], D.INK, 1.2, [3, 3]); }); D.card(ctx, xl, yl, wl, hl, 9); ctx.strokeStyle = D.INK; ctx.lineWidth = 1.4; D.rr(ctx, xl + 0.5, yl + 0.5, wl - 1, hl - 1, 9); ctx.stroke();
          if (lp > 0.95){ ctx.save(); D.rr(ctx, xl + 2, yl + 2, wl - 4, hl - 4, 8); ctx.clip(); D.raw(ctx, function(){ for (z = o.A; z <= o.hi; z++){ var cr = D.nt(ctx, D.RED); ctx.fillStyle = D.rgba(cr, 0.85); ctx.fillRect(XL(z - 0.46), YL(o.P[z]), 0.92 * ez, bl - YL(o.P[z])); } ctx.fillStyle = D.rgba(D.nt(ctx, D.VI), 0.55); ctx.beginPath(); ctx.moveTo(XL(o.A), bl); for (i = 0; i <= 40; i++){ z = o.A + 1.7 * i / 40; ctx.lineTo(XL(z), YL(gf(z))); } ctx.lineTo(XL(o.A + 1.7), bl); ctx.closePath(); ctx.fill(); }); C = []; for (i = 0; i <= 50; i++){ z = z0 + 2.5 * i / 50; C.push([XL(z), YL(gf(z))]); } D.line(ctx, C, D.VI, 2.8); D.line(ctx, [[XL(o.A), bl], [XL(o.A), yl + 38]], D.VI, 2, [4, 3]); D.trait(ctx, xl, bl, xl + wl, bl); ctx.restore();
            D.T(ctx, D.nz(o.A - 0.5, 1), XL(o.A - 0.5) + (wl < 122 ? 4 : 0), bl + 11, {s: 12.5, w: 700, c: D.RED}); D.T(ctx, o.A, XL(o.A) + (wl < 122 ? 3 : 0), bl + 11, {s: 13, w: 800, c: D.VI}); if (wl < 122){ D.T(ctx, "part", xl + wl - 9, yl + 14, {s: 12.5, w: 800, c: D.VI, a: "right"}); D.T(ctx, "du χ²", xl + wl - 9, yl + 29, {s: 12.5, w: 800, c: D.VI, a: "right"}); } else if (wl < 170){ D.T(ctx, "compté par", xl + wl - 9, yl + 14, {s: 12.5, w: 800, c: D.VI, a: "right"}); D.T(ctx, "le χ²", xl + wl - 9, yl + 29, {s: 12.5, w: 800, c: D.VI, a: "right"}); } else D.T(ctx, "compté par le χ²", xl + wl - 9, yl + 15, {s: 13, w: 800, c: D.VI, a: "right"}); } }
        /* les trois p-valeurs */
        var W3 = (W - 36) / 3; D.raw(ctx, function(){ D.line(ctx, [[22, 610 - 53], [W - 22, 610 - 53]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); }); [["p de Fisher", o.p, D.RED, 4.6, 14.6], ["p du χ²", o.px, D.VI, 17.4, 19.2], ["p avec Yates", o.py, D.INK, 21.8, 21.8]].forEach(function(q, z){ if (on && t < q[3]) return; var x = 18 + W3 * (z + 0.5), su = !on || t >= q[4]; D.T(ctx, q[0], x, 610 - 40, {s: 13, w: 700, c: D.MUT}); D.T(ctx, su ? D.pv(q[1]).slice(1) : "?", x, 610 - 22, {s: 16.5, w: 800, c: su ? q[2] : D.MUT}); }); }
      V.end();
      if (!ok){ for (i = 0; i < 4; i++) ro.set(i, "—"); nt("Une ligne ou une colonne est vide : le test n'est pas défini.", "warn"); return; }
      var hh = function(p){ return D.pv(p).slice(1).replace("≈ ", "").replace("= ", "").replace("<", "&lt;").replace(">", "&gt;"); }; ro.set(0, !on || t >= 14.6 ? hh(o.p) : "—"); ro.set(1, !on || t >= 19.2 ? hh(o.px) : "—"); ro.set(2, !on || t >= 21.8 ? hh(o.py) : "—"); ro.set(3, !on || t >= 24.9 ? D.fx(o.mE, 2) : "—");
      var def0 = "p de Fisher = probabilité, si H₀ est vraie (traitement sans effet, marges fixées), d'un tableau au plus aussi probable que celui observé (barres rouges)."; if (on) nt("Données fictives. " + def0 + " Dans la démo, les 1 000 mélanges sont toujours les mêmes" + (t < 14.6 ? "." : ", choisis pour tomber tout près du calcul (" + X0.fr + " pour " + D.fx(1000 * X0.p, 1) + " attendus). Au hasard, tu obtiendras le plus souvent entre 54 et 86. Non significatif ne veut pas dire « sans effet » : 10 patients par groupe, c'est trop peu pour trancher."));
      else { var fr2 = 0, pet = o.p >= 0.05 ? " Non significatif ne veut pas dire « sans effet »" + (o.N <= 40 ? " : avec si peu de patients, on ne peut pas trancher." : ".") : ""; Object.keys(st.cn).forEach(function(z){ if (o.ex[z]) fr2 += st.cn[z]; }); nt((o.mE < 5 ? "Effectif théorique minimal " + D.nz(o.mE, 2) + " &lt; 5 : le χ² n'est pas fiable ici, retiens la p-valeur de Fisher. " : "Effectifs théoriques ≥ 5 : la condition usuelle du χ² est remplie. ") + (st.tot >= 100 ? D.fx(fr2, 0) + (fr2 > 1 ? " mélanges sur " : " mélange sur ") + D.fx(st.tot, 0) + " (" + D.pc(fr2 / st.tot, 1) + ") sont au moins aussi rares que l'observé ; exactement : p" + D.pv(o.p) + ". " : "") + def0 + pet + " Données fictives.", o.mE < 5 ? "warn" : "ok"); }
    }
    prep(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), g, r = Math.random; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.ck += dt; st.cu = D.clamp(st.cu + (co.value ? 1 : -1) * dt / 0.7, 0, 1); if (st.file > 0){ st.wake = Math.max(st.wake, 1); g = Math.min(st.file, Math.max(1, Math.round(dt * 600))); st.file -= g; while (g--) melange(r, 0.01); st.ck = 9; } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();

/* <v8 us-c09-paradoxe-de-simpson> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : deux salles de 100 patients, les guéris debout ; une cloison sépare cas légers et cas graves ; dessous, le taux global suit la part de cas graves */
var Q = D.Q, H = 620, BL = "#1a5fa8", OR = "#b85c00", VE = "#0f7a5c", RO = "#c8372d", CO = {A:"#2f6fc4", B:"#e0842a"}, RL = {A:0.92, B:0.88}, RG = {A:0.60, B:0.55};
var NC = 20, NL = 5, PA = 0.134, PB = 0.128, A0 = -1.34, B0 = {A:-0.76, B:0.12}, SPR = {};
/* personne : debout et en couleur si elle est guérie, assise et grise sinon ; dessinée une fois puis recopiée */
function sprite(col, h, debout){ var key = col + h.toFixed(1) + debout; if (SPR[key]) return SPR[key]; var z = 3, w = h * 0.62, hh = h * 1.08, cv = document.createElement("canvas"), x; cv.width = Math.ceil(w * z); cv.height = Math.ceil(hh * z); x = cv.getContext("2d"); x._raw = true; x.scale(z, z); x.translate(w / 2, h * 1.02); var g = D.lin(x, -h * 0.2, 0, h * 0.2, 0, [[0, D.shade(col, 0.16)], [0.55, col], [1, D.shade(col, -0.28)]]);
  if (debout){ x.fillStyle = D.shade(col, -0.34); D.rr(x, -h * 0.125, -h * 0.40, h * 0.115, h * 0.40, h * 0.05); x.fill(); D.rr(x, h * 0.012, -h * 0.40, h * 0.115, h * 0.40, h * 0.05); x.fill(); x.fillStyle = g; D.rr(x, -h * 0.20, -h * 0.72, h * 0.40, h * 0.40, h * 0.13); x.fill(); D.disc(x, 0, -h * 0.86, h * 0.135, D.shade(col, 0.34)); }
  else { x.fillStyle = D.shade(col, -0.22); D.rr(x, -h * 0.24, -h * 0.15, h * 0.48, h * 0.15, h * 0.07); x.fill(); x.fillStyle = g; D.rr(x, -h * 0.17, -h * 0.42, h * 0.34, h * 0.34, h * 0.12); x.fill(); D.disc(x, 0, -h * 0.54, h * 0.125, D.shade(col, 0.28)); }
  return (SPR[key] = {cv:cv, w:w, h:hh, y:h * 1.02}); }
/* ordre pseudo-aléatoire fixe des 100 patients */
var RANG = (function(){ var r = ST.rng(41), L = [], i; for (i = 0; i < NC * NL; i++) L.push(r()); return L; })();
SFA.sim({
  id:"us-c09-paradoxe-de-simpson", ch:"c09", tag:"Original · confusion",
  titre:"Paradoxe de Simpson : un traitement meilleur partout, moins bon au total",
  resume:"Un traitement qui gagne dans chaque strate de gravité peut perdre dans l'ensemble, si les deux groupes n'ont pas la même gravité.",
  but:"Deux salles de 100 patients, valeurs d'exemple (taux théoriques ; les silhouettes sont arrondies au patient près) : le traitement A guérit mieux que B chez les cas légers (92 % contre 88 %) et chez les cas graves (60 % contre 55 %). Glisse une cloison, ou un point du graphe : la part de cas graves change, et avec elle le taux global. Glisse à côté pour tourner la maquette.",
  aRetenir:"Quand la gravité influence à la fois le choix du traitement et le résultat, c'est une variable de confusion : comparer les groupes globalement est trompeur. On stratifie ou on randomise.",
  piege:"Les taux globaux sont des moyennes pondérées par la composition des groupes. Si A reçoit surtout des cas graves, son taux global baisse même s'il est meilleur à gravité égale.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c);
    var sa = k.slider("Cas graves parmi les patients du traitement A", 0.1, 0.9, 0.05, 0.7, "", stop), sb = k.slider("Cas graves parmi les patients du traitement B", 0.1, 0.9, 0.05, 0.2, "", stop);
    k.button("Même part de cas graves", function(){ stop(); sa.set(0.5); sb.set(0.5); }, true);
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Succès global A", "Succès global B", "Légers : A − B", "Graves : A − B"]), nt = D.note(k), v = {A:0.7, B:0.2};
    function stop(){ demo.stop(); }
    function drive(t){ var u = D.ease(D.u(t, 19.6, 22.2)); v = {A:D.lerp(0.7, 0.5, u), B:D.lerp(0.2, 0.5, u)}; sa.set(Math.round(v.A * 20) / 20); sb.set(Math.round(v.B * 20) / 20); }
    function taux(g, s){ return (1 - s) * RL[g] + s * RG[g]; } function pc(x){ return D.nz(x * 100, 1) + " %"; }
    var TI = [[0, "Quel traitement guérit le mieux ?"],
      [3.2, [["Au total, "], ["B gagne", OR]], ["81,4 % de guéris contre 69,6 %"]],
      [7.2, [["Cas légers : "], ["A gagne", BL]], ["92 % de guéris contre 88 %"]],
      [11.2, [["Cas graves : "], ["A gagne aussi", BL]], ["60 % de guéris contre 55 %"]],
      [15.2, [["A soigne surtout les "], ["cas graves", RO]], ["70 sur 100, contre 20 sur 100 chez B", "70 sur 100, contre 20 chez B"]],
      [19.4, "Donnons-leur autant de cas graves"],
      [22.3, [["À gravité égale, "], ["A guérit mieux", BL]], ["76 % contre 71,5 % : le total trompait", "76 % contre 71,5 %"]]];
    c.pointer(function(type, qq){ var p = V.pt(qq), best = null, bd = 25; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h; } }); if (orb.geste(type, p, best || p.y > 410)) return;
      if (type === "move"){ c.cv.style.cursor = best ? "ew-resize" : p.y < 410 ? "grab" : "default"; return; } if (type === "down" && best){ stop(); v = {A:+sa.value, B:+sb.value}; drag = best[0]; }
      if (type === "drag" && drag){ var s = drag[0] === "m" ? 1 - (G.Y.inv(p.x, p.y, 0.05)[0] - A0) / (NC * PA) : G.A.ix(p.x) / 100; (drag[1] === "A" ? sa : sb).set(D.clamp(Math.round(s * 20) / 20, 0.1, 0.9)); } if (type === "up") drag = null; });
    /* qui est guéri, pour une salle et une part s de cas graves (cases entières de 5 patients) */
    function salle(g, s){ var n = Math.round((1 - s) * NC), L = [], R = [], i, st = [], tot = Math.round(100 * taux(g, 1 - n / NC) + 1e-9), nl = Math.round(n * NL * RL[g] + 1e-9); for (i = 0; i < NC * NL; i++) (Math.floor(i / NL) < n ? L : R).push(i); function tri(a, b){ return RANG[a] - RANG[b]; } L.sort(tri).forEach(function(q, j){ st[q] = j < nl; }); R.sort(tri).forEach(function(q, j){ st[q] = j < tot - nl; }); return {n:n, st:st}; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx); if (!on) v = {A:+sa.value, B:+sb.value}; var s = {A:Math.round(v.A * 20) / 20, B:Math.round(v.B * 20) / 20}, gA = taux("A", s.A), gB = taux("B", s.B), par = gA < gB;
      Q.fond(ctx, c.W, c.H); if (on){ ctx.save(); if (!h[2]) ctx.translate(0, 10); Q.head(ctx, W, h[1], h[2] || null, D.u(t, h[0], h[0] + 0.25)); ctx.restore(); } else Q.head(ctx, W, par ? [["Au total, "], ["B gagne", OR], [" : paradoxe"]] : [["Au total aussi, "], ["A gagne", BL]], par ? ["A gagne pourtant chez les légers et chez les graves", "A gagne chez les légers et les graves"] : "et A gagne dans chaque catégorie de patients");
      /* quelle partie est mise en avant : légers, graves ou tout */
      var fl = on ? Math.min(D.u(t, 7.2, 7.7), 1 - D.u(t, 11.2, 11.6)) : 0, fg = on ? Math.min(D.u(t, 11.2, 11.7), 1 - D.u(t, 15.2, 15.6)) : 0, fz = on ? Math.min(D.u(t, 15.2, 15.7), 1 - D.u(t, 19.4, 19.8)) : 0, et = !on ? 3 : t < 3.2 ? 0 : t < 7.2 ? 3 : t < 11.2 ? 1 : t < 15.2 ? 2 : t < 19.4 ? 4 : 3;
      var SS = Math.min(114, (W - 20) / 4.08), CX = W * 0.5, CY = mob ? 246 : 242, b1 = B0.B + NL * PB + 0.1, pts = [[-1.44, -0.86, 0.2], [1.44, -0.86, 0.2], [1.44, b1, -0.16], [-1.44, b1, 0], [-1.44, -0.86, -0.16], [1.44, -0.86, -0.16]], Y = G.Y = Q.cadre(SS, CX, CY, dk, orb, pts, W, 84 + 66 * Math.min(1, Math.abs(orb.a) / 0.35), 404), I3 = Y.I, hp = 0.185 * Math.max(Y.vz, Y.S * 0.9), R = {A:salle("A", s.A), B:salle("B", s.B)}, ZL = dk ? "#2b5a4b" : "#cfe9db", ZG = dk ? "#6b3a3a" : "#f5cdc5"; G.h = [];
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s", function(x){ Y.socle(x, -1.44, 1.44, -0.86, b1, {sol:"carrelage", ep:0.13, pas:0.16}); });
        ["A", "B"].forEach(function(g){ var b = B0[g], e = 0.03, xa = A0 + R[g].n * PA, a1 = A0 + NC * PA, bb = b + NL * PB; Y.boite(ctx, A0 - e, b - e, 0, NC * PA + 2 * e, NL * PB + 2 * e, 0.045, dk ? ["#3d5375", "#2c3f5e", "#24344f"] : ["#ffffff", "#c3cedb", "#aebccb"]); [[A0, xa, ZL, 1 - 0.75 * fg], [xa, a1, ZG, 1 - 0.75 * fl]].forEach(function(z){ Y.poly(ctx, [[z[0], b, 0.046], [z[1], b, 0.046], [z[1], bb, 0.046], [z[0], bb, 0.046]], z[2], z[3]); }); if (fz > 0) Y.poly(ctx, [[xa, b, 0.047], [a1, b, 0.047], [a1, bb, 0.047], [xa, bb, 0.047]], "#e0452f", 0.45 * fz); });
        var L = []; ["A", "B"].forEach(function(g){ var xa = A0 + R[g].n * PA, sD = sprite(CO[g], hp, true), sM = sprite(dk ? "#7d8ca3" : "#9aa5b4", hp, false); for (var i = 0; i < NC * NL; i++) (function(i){ var col = Math.floor(i / NL), a = A0 + (col + 0.5) * PA, b = B0[g] + (i % NL + 0.5) * PB, lg = col < R[g].n, ok = R[g].st[i], al = 1 - 0.86 * (lg ? Math.max(fg, fz * 0.75) : fl); if (on && ok && t < 2.9) ok = t > 0.25 + RANG[i] * 2.3; L.push([a, b, function(x){ var P = I3(a, b, 0.046), sp = ok ? sD : sM, sa2 = on && ok && t < 3.2 ? Math.max(0, 1 - Math.abs(t - 0.25 - RANG[i] * 2.3) / 0.28) : 0; x.globalAlpha = al; x.fillStyle = dk ? "rgba(0,8,20,.4)" : "rgba(30,45,70,.18)"; x.beginPath(); x.ellipse(P[0] + hp * 0.06, P[1], hp * 0.24, hp * 0.11, 0, 0, 6.2832); x.fill(); x.drawImage(sp.cv, P[0] - sp.w / 2, P[1] - sp.y - hp * 0.16 * sa2, sp.w, sp.h); x.globalAlpha = 1; }]); })(i);
          for (var r = 0; r < NL; r++) (function(r){ var b = B0[g] + r * PB; L.push([xa, b + PB / 2, function(x){ Y.poly(x, [[xa, b, 0.046], [xa, b + PB, 0.046], [xa, b + PB, 0.27], [xa, b, 0.27]], dk ? "rgba(170,205,245,.28)" : "rgba(120,165,215,.38)", 1); D.line(x, [I3(xa, b, 0.27), I3(xa, b + PB, 0.27)], dk ? "#b9d4f5" : "#2c5d96", 2); if (r === NL - 1) D.line(x, [I3(xa, b + PB, 0.046), I3(xa, b + PB, 0.27)], dk ? "#b9d4f5" : "#2c5d96", 2); }]); })(r); });
        Y.trie(ctx, L);
      });
      /* légende des zones, étiquettes des deux salles, poignées */
      Q.scene(ctx, function(){ [["cas légers", ZL, VE], ["cas graves", ZG, RO]].forEach(function(l, j){ D.rr(ctx, 16, 86 + j * 20, 14, 14, 3); ctx.fillStyle = l[1]; ctx.fill(); ctx.strokeStyle = dk ? "#a9b9d0" : D.shade(l[2], 0.2); ctx.lineWidth = 1.2; ctx.stroke(); D.T(ctx, l[0], 36, 93.5 + j * 20, {s:14, w:800, a:"left", c:dk ? "#dfe9f8" : "#10305c"}); });
        var sg = sprite(dk ? "#7d8ca3" : "#9aa5b4", 27, false); ctx.drawImage(sg.cv, 23 - sg.w / 2, 143 - sg.y, sg.w, sg.h); D.T(ctx, "pas guéri", 36, 134.5, {s:14, w:800, a:"left", c:dk ? "#dfe9f8" : "#10305c"}); });
      function etq(g){ var val = et === 0 ? "? % guéris" : et === 1 ? pc(RL[g]) + " des légers" : et === 2 ? pc(RG[g]) + " des graves" : et === 4 ? D.nz(s[g] * 100, 0) + " % de graves" : pc(g === "A" ? gA : gB) + " guéris"; return [["traitement " + g, g === "A" ? BL : OR, 14.5], [val, null, mob ? 14.5 : 16]]; }
      var ta = I3(0.62, B0.A + 0.1, 0.24), tb = I3(-0.72, B0.B + NL * PB + 0.03, 0.02); Q.tag(ctx, W - (mob ? 76 : 84), 110, etq("A"), ta[0], ta[1], W); Q.tag(ctx, mob ? 76 : 84, 364, etq("B"), tb[0], tb[1], W);
      if (!SFA.studio) orb.conseil(ctx, W - 86, 398, T0);
      if (!on || !SFA.studio) ["A", "B"].forEach(function(g){ var P = I3(A0 + R[g].n * PA, B0[g] + NL * PB + 0.03, 0.05); if (!on) D.appel(ctx, P[0], P[1], 8, "#10305c", T0); D.dot(ctx, P[0], P[1], g === "A" ? BL : OR, 7); G.h.push(["m" + g, P[0], P[1]]); });
      /* ---- carte : le taux global est un point de la droite de chaque traitement ---- */
      var x0 = 14, y0 = 414, w0 = W - 28; Q.carte(ctx, x0, y0, w0, H - y0 - 12); var VX = []; [["A", BL], ["B", OR]].forEach(function(g){ if (fl > 0) VX.push([0, RL[g[0]] * 100, fl, g]); if (fg > 0) VX.push([100, RG[g[0]] * 100, fg, g]); var w = on ? Math.max(D.u(t, 3.2, 3.6) * (1 - D.u(t, 7.2, 7.5)), D.u(t, 15.2, 15.6)) : 1; if (w > 0) VX.push([v[g[0]] * 100, taux(g[0], v[g[0]]) * 100, w, g, 1]); });
      var A = G.A = D.plot(ctx, {L:x0 + (mob ? 62 : 70), R:x0 + w0 - 34, T:y0 + 40, B:y0 + 146, x0:0, x1:100, y0:45, y1:95, xt:[0, 20, 40, 60, 80, 100].map(function(z){ return [z, null]; }), yt:[50, 60, 70, 80, 90].map(function(z){ return [z, null]; })});
      [0, 20, 40, 60, 80, 100].forEach(function(z){ D.T(ctx, String(z), A.X(z), A.B + 12, {s:14, w:600, c:D.MUT}); }); [50, 60, 70, 80, 90].forEach(function(z){ if (!VX.some(function(q){ return q[4] && q[2] > 0 && Math.abs(q[1] - z) < 6.6; })) D.T(ctx, String(z), A.L - 9, A.Y(z), {s:14, w:600, c:D.MUT, a:"right"}); });
      D.T(ctx, "% de guéris", x0 + 14, y0 + 17, {s:14, w:800, c:D.INK, a:"left"}); D.T(ctx, "% de cas graves dans la salle", A.R + 18, A.B + 31, {s:14, w:800, c:D.MUT, a:"right"});
      [["A", BL], ["B", OR]].forEach(function(g){ D.line(ctx, [[A.X(0), A.Y(RL[g[0]] * 100)], [A.X(100), A.Y(RG[g[0]] * 100)]], g[1], 3); D.T(ctx, g[0], A.R + 19, A.Y(RG[g[0]] * 100) + (g[0] === "A" ? -3 : 3), {s:16, w:800, c:g[1]}); });
      /* chaque taux se lit sur l'axe, en face de son point */
      [0, 100, -1].forEach(function(z){ var P = VX.filter(function(q){ return z < 0 ? q[4] : !q[4] && q[0] === z; }); if (P.length < 2) return; var y = P.map(function(q){ return A.Y(q[1]); }), d = 16 - Math.abs(y[0] - y[1]), up = y[0] < y[1] ? 0 : 1; if (d > 0){ y[up] -= d / 2; y[1 - up] += d / 2; }
        P.forEach(function(q){ ctx.save(); ctx.globalAlpha *= q[2]; var X1 = A.X(q[0]), Y1 = A.Y(q[1]); if (q[4]) D.line(ctx, [[A.L, Y1], [X1, Y1]], q[3][1], 1.5, [5, 4]); if (q[4]) D.line(ctx, [[X1, A.B], [X1, Y1]], q[3][1], 1.5, [5, 4]); ctx.restore(); });
        P.forEach(function(q, n){ ctx.save(); ctx.globalAlpha *= q[2]; var X1 = A.X(q[0]), Y1 = A.Y(q[1]); if (q[4]){ if (!on) D.appel(ctx, X1, Y1, 8, q[3][1], T0); D.dot(ctx, X1, Y1, q[3][1], 7.5); G.h.push(["p" + q[3][0], X1, Y1]); } else D.disc(ctx, X1, Y1, 7, q[3][1]); if (q[4]) D.T(ctx, D.nz(q[1], 1) + " %", A.L - 9, y[n], {s:mob ? 14.5 : 15.5, w:800, c:q[3][1], a:"right"}); else { var ha = q[3][0] === "A", ga = q[0] === 0; D.T(ctx, D.nz(q[1], 1) + " %", X1 + (ga ? 13 : -13), Y1 + (ga ? (ha ? -9 : mob ? 25 : 20) : (ha ? (mob ? -27 : -23) : 8)), {s:mob ? 14.5 : 15.5, w:800, c:q[3][1], a:ga ? "left" : "right"}); } ctx.restore(); }); });
      V.end();
      ro.set(0, et ? pc(gA) : "?"); ro.set(1, et ? pc(gB) : "?"); ro.set(2, on && t < 7.2 ? "?" : "+ 4 points"); ro.set(3, on && t < 11.2 ? "?" : "+ 5 points");
      if (on && t < 15.2) nt(t < 3.2 ? "Chaque salle compte 100 patients. Les guéris se lèvent ; les autres restent gris." : t < 7.2 ? "Sur 100 patients soignés par B, environ 81 guérissent ; sur 100 soignés par A, environ 70. B a l'air meilleur." : t < 11.2 ? "On ne regarde que les cas légers : A guérit 92 % d'entre eux, B 88 %." : "On ne regarde que les cas graves : A guérit 60 % d'entre eux, B 55 %."); else
      nt(par ? "Paradoxe : A est meilleur dans les deux strates mais son taux global (" + pc(gA) + ") est inférieur à celui de B (" + pc(gB) + "). La gravité est un facteur de confusion." : "Ici les compositions ne renversent pas le résultat : A est meilleur dans chaque strate et au total (" + pc(gA) + " contre " + pc(gB) + ").", par ? "warn" : "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 us-c09-paradoxe-de-simpson> */
})();
