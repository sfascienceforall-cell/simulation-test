/* aides communes aux simulations refaites le 26/12/2026 (style « labo épuré » et « schéma 2D », bloc LABC) */
var D = window.LABC;
/* horloge réelle : la démo garde son rythme même si la page dessine lentement */
function clock(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; }
/* premier texte de la liste qui tient dans la largeur */
function pick(ctx, L, s, w, mx){ for (var i = 0; i < L.length; i++) if (D.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; }
/* texte en plusieurs couleurs : P = [[texte, couleur], …] ; renvoie la largeur */
function segW(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += D.tw(ctx, p[0], s, w || 800); }); return v; }
function segT(ctx, P, x, y, s, a, halo){ var w = segW(ctx, P, s), x0 = a === "right" ? x - w : a === "center" ? x - w / 2 : x; P.forEach(function(p){ x0 += D.T(ctx, p[0], x0, y, {s:s, w:800, a:"left", c:p[1] || D.INK, halo:halo}); }); return w; }
/* bandeau du haut : grande valeur, phrase (du plus long au plus court), pastille facultative à droite */
function headCard(ctx, W, big, small, chip){
  var mob = W < 420, hh = 72, s = mob ? 23 : 27; D.card(ctx, 10, 10, W - 20, hh);
  while (s > 15 && segW(ctx, big, s) > W - 52) s -= 0.5;
  var bw = segT(ctx, big, 26, 10 + hh * 0.4, s, "left");
  if (chip){ var cs = 12; if (26 + bw + 14 + D.tagW(ctx, chip.t, {s:cs}) < W - 24) D.tag(ctx, chip.t, W - 26, 10 + hh * 0.4, {s:cs, a:"right", c:chip.c}); }
  var L = Array.isArray(small) ? small : [small], ss = mob ? 12 : 13, t = pick(ctx, L, ss, 600, W - 50); while (ss > 11 && D.tw(ctx, t, ss, 600) > W - 50) ss -= 0.5;
  D.T(ctx, t, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:D.MUT});
  return 10 + hh + 10;   /* y de la carte suivante */
}
/* nombre à d décimales, zéros gardés (« 1,50 ») */
function fx(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); }
function sg(n){ return n > 0 ? "+" + n : n < 0 ? "−" + (-n) : "0"; }
/* hauteur selon la largeur, et téléphones étroits : sous 335 px de large, on dessine pour 335 px puis on réduit l'ensemble (souris comprise) */
function adaptN(c, hf){ var LW = 335, w0 = c.W, h0 = c.H, ptr = c.pointer; function f(){ return Math.min(1, w0 / LW); }
  Object.defineProperty(c, "W", {configurable:true, get:function(){ return Math.max(LW, w0); }, set:function(v){ w0 = v; }}); Object.defineProperty(c, "H", {configurable:true, get:function(){ return h0 / f(); }, set:function(v){ h0 = v; }});
  c.clear = function(){ var d = c.cv.width / w0 * f(); c.ctx.setTransform(d, 0, 0, d, 0, 0); c.ctx.clearRect(0, 0, c.W, c.H); };
  c.pointer = function(fn){ ptr(function(type, p){ var z = window.SFA && SFA.studio ? 1 : f(); fn(type, {x:p.x / z, y:p.y / z}); }); };
  D.adapt(c, function(w){ return w < LW ? hf(LW) * w / LW : hf(w); }); }
/* projection 3D : rotation (yaw, pitch) puis léger effet de perspective */
function rot3(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
var ACOL = {H:"#eef1f5", C:"#4b5563", N:"#2f5fd0", O:"#d63a2f", F:"#6cbf4f", Cl:"#2fa84f", Br:"#a33a2a", I:"#7b3fa8", B:"#e08a5a", S:"#d9b92b", P:"#e08a1e", Xe:"#3aa6b9", Na:"#8a5cc4", K:"#6d4fc4", Li:"#9a6ad0", Mg:"#5aa88a", Si:"#c9a15a", Cu:"#c8774a", Fe:"#8a93a3", Si2:"#c9a15a"};
/* boule d'atome avec liseré (l'hydrogène reste visible sur fond blanc) ; couleurs vraies aussi en mode studio */
function atom3(ctx, x, y, r, el, lab, ls){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, ACOL[el] || "#8a93a3"); ctx.save(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.restore();
  if (lab) D.T(ctx, lab, x, y + 0.5, {s:ls || Math.max(11, r * 0.9), w:800, c:el === "H" ? "#13233a" : "#ffffff"}); }); }
/* liaison en bâtonnet clair */
function stick3(ctx, x1, y1, x2, y2, w){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "round"; [[dk ? "#4a586e" : "#7c8796", w], [dk ? "#8a99b0" : "#c3cbd6", w * 0.62], [dk ? "#b9c5d8" : "#f1f4f8", w * 0.22]].forEach(function(q){ ctx.strokeStyle = q[0]; ctx.lineWidth = q[1]; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }); ctx.restore(); }); }
/* fond de carte (blanc, ou bleu nuit en mode studio), posé sans traduction de couleur */
function cardFill(ctx, day){ D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "#16243a" : day || "#ffffff"; }); }
