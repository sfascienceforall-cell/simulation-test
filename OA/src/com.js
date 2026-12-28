/* toile : hauteur logique H ; sous 335 px de large, on dessine pour 335 px et on réduit l'ensemble (pointeur ramené à la même échelle) */
function toile(k, H){ var c = k.canvas(H, {studio:true}), o = {cv:c.cv, ctx:c.ctx, z:1, H:H, get W(){ return Math.max(335, c.W); }}; D.adapt(c, function(w){ return w < 335 ? Math.round(H * w / 335) : H; });
  o.debut = function(){ o.z = c.W < 335 ? c.W / 335 : 1; X.mn = 11 / o.z + 0.05; c.clear(); c.ctx.save(); c.ctx.scale(o.z, o.z); D.bg(c.ctx, o.W, H, 24); }; o.fin = function(){ c.ctx.restore(); };
  o.pointer = function(fn){ c.pointer(function(t, p){ fn(t, {x:p.x / o.z, y:p.y / o.z}); }); }; return o; }
/* position dans une suite d'instants : K = [[t, v], …], adoucie à chaque segment */
function tf(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
/* texte qui suit la démo : L = [[t0, texte], …] → dernier texte commencé */
function dit(L, t){ var r = L[0][1]; L.forEach(function(q){ if (t >= q[0]) r = q[1]; }); return r; }
function mixc(a, b, u){ a = D.hex(a); b = D.hex(b); return "rgb(" + a.map(function(v, i){ return Math.round(v + (b[i] - v) * D.clamp(u, 0, 1)); }).join(",") + ")"; }
/* couleur de texte : version claire ou version nuit */
function tc(ctx, a, b){ return D.dk(ctx) ? b : a; }
/* dessine fn dans les couleurs exactes du canevas, avec une opacité */
function al(ctx, a, fn){ if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= Math.min(1, a); fn(); ctx.restore(); }
/* gaine de verre : dégradé horizontal clair, contour */
function verre(ctx, x, y, w, h, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(170,200,240,.18)"], [0.5, "rgba(170,200,240,.05)"], [1, "rgba(170,200,240,.18)"]] : [[0, "rgba(206,220,236,.75)"], [0.5, "rgba(252,253,255,.7)"], [1, "rgba(206,220,236,.75)"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.8; ctx.stroke(); }); }
/* corps minimal garanti partout : 11 px réels, même quand la scène est réduite sur un téléphone étroit ; D.T0 = sans minimum (lettres des atomes) */
var DT = D.T; D.tw0 = D.tw; D.T0 = function(ctx, t, x, y, o){ var w = D.tw, r; D.tw = D.tw0; r = DT(ctx, t, x, y, o); D.tw = w; return r; }; D.tw = function(ctx, t, s, w){ return D.tw0(ctx, t, Math.max(s, X.mn), w); }; D.T = function(ctx, t, x, y, o){ if (o && (o.s || 13) < X.mn){ var q = {}, i; for (i in o) q[i] = o[i]; q.s = X.mn; o = q; } return D.T0(ctx, t, x, y, o); };
/* les anciennes pages posent leurs classes sur tous les boutons au chargement : on rend aux boutons à choix de la scène leur style et leur état ; L = [réglages k.seg] */
function propre(L){ /* la page repeint les curseurs toutes les 150 ms (retard visible pendant la démo) : ceux de la scène sont peints par le moteur seul */
  [].forEach.call(document.querySelectorAll("#scene input[type=range]"), function(r){ Object.defineProperty(r, "_sv", {configurable:true, get:function(){ return r.value + "|" + r.min + "|" + r.max; }, set:function(){}}); });
  function f(){ [].forEach.call(document.querySelectorAll("#scene .seg button"), function(b){ b.classList.remove("btn", "sfa-n"); }); L.forEach(function(q){ q.set(q.value); }); } if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(f, 0); }); else f(); }
