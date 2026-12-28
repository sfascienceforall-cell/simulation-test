/* ---- éléments : symboles, noms, règle de Klechkowski ; couleurs des blocs, les mêmes que dans le tableau de la page ---- */
var SY = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr", "Rb", "Sr"];
SY[49] = "In"; SY[50] = "Sn"; SY[51] = "Sb"; SY[52] = "Te"; SY[53] = "I";
var NO = ["", "hydrogène", "hélium", "lithium", "béryllium", "bore", "carbone", "azote", "oxygène", "fluor", "néon", "sodium", "magnésium", "aluminium", "silicium", "phosphore", "soufre", "chlore", "argon", "potassium", "calcium", "scandium", "titane", "vanadium", "chrome", "manganèse", "fer", "cobalt", "nickel", "cuivre", "zinc", "gallium", "germanium", "arsenic", "sélénium", "brome", "krypton", "rubidium", "strontium"];
NO[49] = "indium"; NO[50] = "étain"; NO[51] = "antimoine"; NO[52] = "tellure"; NO[53] = "iode";
var LL = "spd", BL = {s:["#fde3c8", "#c2600f"], p:["#d6ecdc", "#0f7a5c"], d:["#d9e5f8", "#1a5fa8"]};
/* sous-couches rangées par n + l croissant, puis n croissant */
var ORD = (function(){ var a = [], n, l; for (n = 1; n <= 5; n++) for (l = 0; l < Math.min(n, 3); l++) a.push([n, l]); a.sort(function(x, y){ return x[0] + x[1] - y[0] - y[1] || x[0] - y[0]; }); return a.map(function(q){ return {k:q[0] + LL[q[1]], n:q[0], l:q[1], m:2 * q[1] + 1}; }); })(), SC = {}; ORD.forEach(function(o, i){ o.i = i; SC[o.k] = o; });
function klech(N){ var c = {}; ORD.forEach(function(o){ if (N > 0){ var m = Math.min(N, 2 * o.m); c[o.k] = m; N -= m; } }); return c; }
/* configuration réelle : Cr et Cu s'écartent de la règle */
function reel(Z){ var c = klech(Z); if (Z === 24) c["4s"] = 1, c["3d"] = 5; if (Z === 29) c["4s"] = 1, c["3d"] = 10; return c; }
/* un cation perd d'abord les électrons de la couche n la plus grande, p avant s */
function perd(c){ var b = null; ORD.forEach(function(o){ if (c[o.k] > 0 && (!b || o.n > b.n || o.n === b.n && o.l > b.l)) b = o; }); return b && b.k; }
function conf(Z, q){ if (q < 0) return klech(Z - q); var c = reel(Z), i, k; for (i = 0; i < q; i++){ k = perd(c); if (k) c[k]--; } return c; }
var GN = [[2, "He"], [10, "Ne"], [18, "Ar"], [36, "Kr"]];
/* écriture abrégée : [[texte, bloc ou null], …], ordre de remplissage */
function abrege(c){ var N = 0, i, g = null, core = {}, out = []; ORD.forEach(function(o){ N += c[o.k] || 0; }); for (i = GN.length - 1; i >= 0 && !g; i--) if (GN[i][0] < N){ var h = klech(GN[i][0]), ok = true; for (var k in h) if (c[k] !== h[k]) ok = false; if (ok){ g = GN[i]; core = h; } }
  if (g) out.push(["[" + g[1] + "]", null]); ORD.forEach(function(o){ if (c[o.k] > 0 && !core[o.k]) out.push([o.k + X.sup(c[o.k]), LL[o.l]]); }); return out; }
function seuls(c){ var n = 0; ORD.forEach(function(o){ var v = c[o.k] || 0; n += Math.min(v, o.m) - Math.max(0, v - o.m); }); return n; }
/* place dans le tableau : période, groupe, bloc */
function place(Z){ var c = klech(Z), per = 0, last = null, s; ORD.forEach(function(o){ if (c[o.k]){ per = Math.max(per, o.n); last = o; } }); s = c[per + "s"] || 0; return {p:per, b:LL[last.l], g:Z === 2 ? 18 : last.l === 0 ? s : last.l === 1 ? 12 + c[last.k] : s + c[last.k]}; }
function chg(q){ return q === 0 ? "" : (Math.abs(q) > 1 ? X.sup(Math.abs(q)) : "") + (q > 0 ? "⁺" : "⁻"); }
