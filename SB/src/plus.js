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
