/* Chimie 4e · bibliothèque commune C4 + chapitre 1 · Nomenclature */
window.C4 = (function(){
  var MM = {H:1,Li:7,C:12,N:14,O:16,F:19,Na:23,Mg:24,Al:27,P:31,S:32,Cl:35.5,K:39,Ca:40,Cr:52,Mn:55,Fe:56,Cu:63.5,Zn:65,Br:80,Ag:108,I:127,Ba:137,Au:197,Pb:207};
  function parseBody(s){
    var i = 0;
    function num(){ var j = i; while (i < s.length && /\d/.test(s[i])) i++; return i > j ? +s.slice(j, i) : 1; }
    function grp(){
      var o = {};
      while (i < s.length){
        var ch = s[i];
        if (ch === "("){ i++; var g = grp(); if (s[i] !== ")") throw 0; i++; var n = num(); for (var k in g) o[k] = (o[k] || 0) + g[k] * n; }
        else if (ch === ")") return o;
        else if (/[A-Z]/.test(ch)){ var el = ch; i++; while (i < s.length && /[a-z]/.test(s[i])){ el += s[i]; i++; } if (!(el in MM)) throw 0; var m = num(); o[el] = (o[el] || 0) + m; }
        else throw 0;
      }
      return o;
    }
    try { var r = grp(); if (i !== s.length || !Object.keys(r).length) return null; return r; } catch (e){ return null; }
  }
  function parse(str){
    str = String(str).replace(/\s+/g, "").replace(/[.•∙]/g, "·");
    var parts = str.split("·"), tot = {};
    for (var p = 0; p < parts.length; p++){
      var m = /^(\d*)(.*)$/.exec(parts[p]), mult = m[1] ? +m[1] : 1, r = parseBody(m[2]);
      if (!r) return null;
      for (var k in r) tot[k] = (tot[k] || 0) + r[k] * mult;
    }
    return tot;
  }
  function M(f){ var c = parse(f); if (!c) return NaN; var s = 0; for (var k in c) s += c[k] * MM[k]; return s; }
  function sub(f){ return String(f).replace(/(\d+)/g, function(m, d, off, s){ return off > 0 && /[A-Za-z)]/.test(s[off - 1]) ? "<sub>" + d + "</sub>" : d; }); }
  var SUBS = "₀₁₂₃₄₅₆₇₈₉";
  function uni(f){ return String(f).replace(/(\d+)/g, function(m, d, off, s){ return off > 0 && /[A-Za-z)]/.test(s[off - 1]) ? d.replace(/\d/g, function(x){ return SUBS[+x]; }) : d; }); }
  function sup(n, plus){ var t = (n > 1 ? String(n) : "") + (plus ? "+" : "−"); return "<sup>" + t.replace("−", "−") + "</sup>"; }
  function gcd(a, b){ return b ? gcd(b, a % b) : a; }
  function lcm(a, b){ return a * b / gcd(a, b); }
  var GAS = {H2:1,O2:1,N2:1,CO2:1,NH3:1,CH4:1,Cl2:1,C3H8:1,C4H10:1,He:1,CO:1};
  /* catalogue de réactions : r = réactifs, p = produits, [coefficient, formule] */
  var REAC = {
    eau:{nom:"synthèse de l'eau", r:[[2,"H2"],[1,"O2"]], p:[[2,"H2O"]]},
    mgo:{nom:"combustion du magnésium", r:[[2,"Mg"],[1,"O2"]], p:[[2,"MgO"]]},
    nh3:{nom:"synthèse de l'ammoniac", r:[[1,"N2"],[3,"H2"]], p:[[2,"NH3"]]},
    ch4:{nom:"combustion du méthane", r:[[1,"CH4"],[2,"O2"]], p:[[1,"CO2"],[2,"H2O"]]},
    c3h8:{nom:"combustion du propane", r:[[1,"C3H8"],[5,"O2"]], p:[[3,"CO2"],[4,"H2O"]]},
    fe:{nom:"rouille du fer", r:[[4,"Fe"],[3,"O2"]], p:[[2,"Fe2O3"]]},
    al:{nom:"oxydation de l'aluminium", r:[[4,"Al"],[3,"O2"]], p:[[2,"Al2O3"]]},
    caco3:{nom:"cuisson du calcaire", r:[[1,"CaCO3"]], p:[[1,"CaO"],[1,"CO2"]]},
    acid:{nom:"calcaire + acide chlorhydrique", r:[[1,"CaCO3"],[2,"HCl"]], p:[[1,"CaCl2"],[1,"H2O"],[1,"CO2"]]},
    zn:{nom:"zinc + acide chlorhydrique", r:[[1,"Zn"],[2,"HCl"]], p:[[1,"ZnCl2"],[1,"H2"]]},
    mghcl:{nom:"magnésium + acide chlorhydrique", r:[[1,"Mg"],[2,"HCl"]], p:[[1,"MgCl2"],[1,"H2"]]},
    fes:{nom:"fer + soufre", r:[[1,"Fe"],[1,"S"]], p:[[1,"FeS"]]},
    azide:{nom:"décomposition de l'azoture de sodium", r:[[2,"NaN3"]], p:[[2,"Na"],[3,"N2"]]},
    gluc:{nom:"combustion du glucose", r:[[1,"C6H12O6"],[6,"O2"]], p:[[6,"CO2"],[6,"H2O"]]}
  };
  function side(a){ return a.map(function(t){ return (t[0] > 1 ? t[0] + " " : "") + sub(t[1]); }).join(" + "); }
  function eq(key){ var e = REAC[key]; return side(e.r) + " → " + side(e.p); }
  function sideU(a){ return a.map(function(t){ return (t[0] > 1 ? t[0] + " " : "") + uni(t[1]); }).join(" + "); }
  function eqU(key){ var e = REAC[key]; return sideU(e.r) + " → " + sideU(e.p); }
  function balanced(key){
    var e = REAC[key], L = {}, R = {};
    function add(o, a){ a.forEach(function(t){ var c = parse(t[1]); for (var k in c) o[k] = (o[k] || 0) + c[k] * t[0]; }); }
    add(L, e.r); add(R, e.p);
    var ks = Object.keys(L).concat(Object.keys(R)), ok = true;
    ks.forEach(function(k){ if ((L[k] || 0) !== (R[k] || 0)) ok = false; });
    return ok;
  }
  var COL = {H:"#9aa5b4", C:"#3b4656", N:"#2f56b3", O:"#c23a2f", Na:"#7b3fb0", Cl:"#2e8b57", S:"#c8a600", Fe:"#8a4b2b", Cu:"#b86a2e", Mg:"#5f8f3a", Ca:"#6a8f8f", Zn:"#6c7d90"};
  /* cadres de dessin */
  function label(c, s, x, y, col, size, align, weight){ S_.draw.text(c, s, x, y, {size:Math.max(12, size || 12), color:col || "#2c3a4e", align:align || "center", weight:weight}); }
  var S_ = window.SFA;
  function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  /* bécher : x,y = coin haut-gauche ; frac = niveau (0..1) ; col = couleur du liquide */
  function beaker(c, x, y, w, h, frac, col, alpha){
    var ctx = c.ctx; ctx.save();
    if (frac > 0){ ctx.globalAlpha = alpha === undefined ? 0.85 : alpha; ctx.fillStyle = col; ctx.fillRect(x + 1.5, y + h * (1 - frac), w - 3, h * frac - 1.5); ctx.globalAlpha = 1; }
    ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x - 4, y - 2); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.lineTo(x + w + 4, y - 2); ctx.stroke();
    ctx.restore();
  }
  function bar(c, x, y, w, h, frac, col, bg){
    var ctx = c.ctx; ctx.save(); ctx.fillStyle = bg || "#edf0f4"; ctx.fillRect(x, y, w, h); ctx.fillStyle = col; ctx.fillRect(x, y, Math.max(0, Math.min(1, frac)) * w, h); ctx.restore();
  }
  function disc(c, x, y, r, col, txt, tcol){ C4.ion(c, x, y, r, col, txt, {tcolor:tcol, size:Math.max(11, r * 0.9)}); }
  function rnd(seed){ var s = seed || 1; return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function sci(x, d){ return window.SFA.sci(x, d); }
  var SUP = {"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻"};
  function supU(n){ return String(n).replace(/[-0-9]/g, function(ch){ return SUP[ch]; }); }
  function sciU(x, d){
    if (!isFinite(x) || x === 0) return window.SFA.fmt(x, d);
    var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (Math.abs(window.SFA.fmt(m, d === undefined ? 2 : d).replace(",", ".")) >= 10){ m /= 10; e += 1; }
    return window.SFA.fmt(m, d === undefined ? 2 : d) + "·10" + supU(e);
  }
  /* étiquette qui reste dans le canvas : ancrée sur x, déplacée si elle déborde */
  function tag(c, s, x, y, col, size, align){
    var ctx = c.ctx; ctx.save(); ctx.font = "700 " + Math.max(12, size || 12) + "px Mulish, system-ui, sans-serif";
    var w = ctx.measureText(s).width; ctx.restore();
    var left = align === "right" ? x - w : align === "center" ? x - w / 2 : x;
    left = Math.max(6, Math.min(c.W - 6 - w, left));
    S_.draw.text(c, s, left, y, {size:Math.max(12, size || 12), color:col || "#2c3a4e", align:"left"});
  }
  return {MM:MM, parse:parse, M:M, sub:sub, uni:uni, sup:sup, gcd:gcd, lcm:lcm, GAS:GAS, REAC:REAC, eq:eq, eqU:eqU, balanced:balanced, side:side, COL:COL, label:label, rr:rr, tag:tag, sciU:sciU, supU:supU, beaker:beaker, bar:bar, disc:disc, rnd:rnd, sci:sci};
})();

/* ---------- aides visuelles communes (verrerie, ions, animations) — refonte novembre 2026 ---------- */
(function(){
  var S_ = window.SFA, P = S_.draw.palette, T = S_.draw.tint;
  C4.ease = function(t){ t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
  /* sous-phase d'une animation : ph(p, a, b) vaut 0 avant a, 1 après b */
  C4.ph = function(p, a, b){ return C4.ease((p - a) / (b - a)); };
  C4.lerp = function(a, b, t){ return a + (b - a) * t; };
  /* animation 0 → 1 : {p, go(), stop(), loop} ; durée en secondes */
  C4.anim = function(k, dur, onEnd){
    var st = {p:1};
    var lp = k.loop(function(dt){ st.p = Math.min(1, st.p + dt / dur); if (st.p >= 1){ lp.pause(); if (onEnd) onEnd(); } k.redraw(); });
    st.go = function(){ st.p = 0; lp.play(); };
    st.stop = function(){ st.p = 1; lp.pause(); };
    st.running = function(){ return lp.running; };
    st.loop = lp;
    return st;
  };
  /* fond de paillasse : dégradé doux + ligne de table */
  C4.bg = function(c, bench, col){
    var ctx = c.ctx, g = ctx.createLinearGradient(0, 0, 0, c.H);
    g.addColorStop(0, "#f9fbfd"); g.addColorStop(1, col || "#eef2f7");
    ctx.save(); ctx.fillStyle = g; S_.draw.rrect(c, 0, 0, c.W, c.H, 12); ctx.fill();
    if (bench){ ctx.fillStyle = "#e1e7ee"; ctx.fillRect(0, bench, c.W, c.H - bench); ctx.fillStyle = "#cfd7e1"; ctx.fillRect(0, bench, c.W, 2); }
    ctx.restore();
  };
  /* récipient en verre : path = function(ctx) qui trace le contour fermé ; b = {x,y,w,h} boîte englobante ;
     frac = niveau 0..1 (de la boîte) ; col = couleur du liquide ; o = {alpha, ticks, shine} */
  C4.vessel = function(c, path, b, frac, col, o){
    o = o || {}; var ctx = c.ctx; ctx.save();
    ctx.fillStyle = "rgba(235,243,250,.55)"; path(ctx); ctx.fill();
    if (frac > 0){
      ctx.save(); path(ctx); ctx.clip();
      var ly = b.y + b.h * (1 - frac), g = ctx.createLinearGradient(0, ly, 0, b.y + b.h);
      g.addColorStop(0, T(col, (o.alpha || .7) * .8)); g.addColorStop(1, T(col, Math.min(1, (o.alpha || .7) * 1.15)));
      ctx.fillStyle = g; ctx.fillRect(b.x - 2, ly, b.w + 4, b.y + b.h - ly + 2);
      ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(b.x - 2, ly, b.w + 4, 2);
      ctx.restore();
    }
    ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.strokeStyle = "rgba(78,92,112,.95)"; ctx.lineWidth = 2.4; path(ctx); ctx.stroke();
    if (o.shine !== false){ ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 3; ctx.beginPath(); var sxx = b.x + Math.min(b.w * .13, 9); ctx.moveTo(sxx, b.y + b.h * .2); ctx.lineTo(sxx, b.y + b.h * .62); ctx.stroke(); }
    if (o.ticks){ ctx.strokeStyle = "rgba(78,92,112,.55)"; ctx.lineWidth = 1.2; for (var i = 1; i <= o.ticks; i++){ var yy = b.y + b.h * (1 - i / (o.ticks + 1)); ctx.beginPath(); ctx.moveTo(b.x + b.w, yy); ctx.lineTo(b.x + b.w - (i % 2 ? 7 : 12), yy); ctx.stroke(); } }
    ctx.restore();
  };
  /* bécher : x,y = coin haut-gauche */
  C4.beaker2 = function(c, x, y, w, h, frac, col, o){
    var r = Math.min(10, w / 5);
    C4.vessel(c, function(ctx){ ctx.beginPath(); ctx.moveTo(x - 5, y - 3); ctx.lineTo(x, y); ctx.lineTo(x, y + h - r); ctx.quadraticCurveTo(x, y + h, x + r, y + h); ctx.lineTo(x + w - r, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - r); ctx.lineTo(x + w, y); ctx.lineTo(x + w + 5, y - 3); ctx.lineTo(x + w + 5, y - 3); ctx.lineTo(x + w, y); ctx.closePath(); },
      {x:x, y:y, w:w, h:h}, frac, col, o);
    return {surface:y + h * (1 - frac), x:x, y:y, w:w, h:h};
  };
  /* erlenmeyer : cx = axe, y = haut du goulot */
  C4.flask2 = function(c, cx, y, wn, wb, h, frac, col, o){
    var hn = h * .38;
    C4.vessel(c, function(ctx){ ctx.beginPath(); ctx.moveTo(cx - wn / 2 - 3, y); ctx.lineTo(cx - wn / 2, y + 2); ctx.lineTo(cx - wn / 2, y + hn); ctx.lineTo(cx - wb / 2 + 6, y + h - 8); ctx.quadraticCurveTo(cx - wb / 2, y + h, cx - wb / 2 + 10, y + h); ctx.lineTo(cx + wb / 2 - 10, y + h); ctx.quadraticCurveTo(cx + wb / 2, y + h, cx + wb / 2 - 6, y + h - 8); ctx.lineTo(cx + wn / 2, y + hn); ctx.lineTo(cx + wn / 2, y + 2); ctx.lineTo(cx + wn / 2 + 3, y); ctx.closePath(); },
      {x:cx - wb / 2, y:y, w:wb, h:h}, frac, col, o);
  };
  /* fiole jaugée : bulbe + long col avec trait de jauge ; frac = niveau du liquide (0..1 de la hauteur totale) ; renvoie y du trait */
  C4.volflask = function(c, cx, y, h, frac, col, o){
    o = o || {}; var wn = Math.max(14, h * .1), wb = h * .56, hn = h * .46, rb = wb / 2, yb = y + h - rb;
    var tr = y + hn * .32;
    C4.vessel(c, function(ctx){ ctx.beginPath(); ctx.moveTo(cx - wn / 2 - 3, y); ctx.lineTo(cx - wn / 2, y + 2); ctx.lineTo(cx - wn / 2, y + hn); ctx.bezierCurveTo(cx - wn / 2, y + hn + rb * .45, cx - rb, yb - rb * .55, cx - rb, yb); ctx.arc(cx, yb, rb, Math.PI, 0, true); ctx.bezierCurveTo(cx + rb, yb - rb * .55, cx + wn / 2, y + hn + rb * .45, cx + wn / 2, y + hn); ctx.lineTo(cx + wn / 2, y + 2); ctx.lineTo(cx + wn / 2 + 3, y); ctx.closePath(); },
      {x:cx - rb, y:y, w:wb, h:h}, frac, col, o);
    var ctx = c.ctx; ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - wn / 2 - 4, tr); ctx.lineTo(cx + wn / 2 + 4, tr); ctx.stroke(); ctx.restore();
    return {trait:tr, neck:wn, bulbR:rb, bulbY:yb};
  };
  /* éprouvette / tube : x,y coin haut gauche */
  C4.tube = function(c, x, y, w, h, frac, col, o){
    C4.vessel(c, function(ctx){ ctx.beginPath(); ctx.moveTo(x - 2, y); ctx.lineTo(x, y + 1); ctx.lineTo(x, y + h - w / 2); ctx.arc(x + w / 2, y + h - w / 2, w / 2, Math.PI, 0, true); ctx.lineTo(x + w, y + 1); ctx.lineTo(x + w + 2, y); ctx.closePath(); }, {x:x, y:y, w:w, h:h}, frac, col, o);
  };
  /* ion : disque en relief, étiquette facultative */
  C4.ion = function(c, x, y, r, col, txt, o){
    o = o || {}; var ctx = c.ctx; ctx.save();
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = col; ctx.fill();
    var g = ctx.createRadialGradient(x - r * .38, y - r * .42, 0, x - r * .38, y - r * .42, r * .62);
    g.addColorStop(0, "rgba(255,255,255,.38)"); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 1.2; ctx.strokeStyle = o.ring || "rgba(255,255,255,.9)"; ctx.stroke();
    ctx.restore();
    if (txt) S_.draw.text(c, txt, x, y + .5, {size:o.size || Math.max(10.5, r * .95), color:o.tcolor || "#fff", math:false});
  };
  /* étiquette de couleur de pH / indicateur */
  C4.mix = function(a, b, t){
    function p(h){ var m = /^#(..)(..)(..)$/.exec(h); return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)]; }
    var x = p(a), y = p(b); return "rgb(" + x.map(function(v, i){ return Math.round(v + (y[i] - v) * t); }).join(",") + ")";
  };
  /* indice « 2+ » dessiné : texte d'ion en unicode */
  C4.u = function(s){ return C4.uni(s); };
  /* flèche courbe de transfert (pour animations) : point sur une courbe de Bézier quadratique */
  C4.bez = function(p0, p1, p2, t){ var a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, d = t * t; return [a * p0[0] + b * p1[0] + d * p2[0], a * p0[1] + b * p1[1] + d * p2[1]]; };
  /* texte lisible sur mobile : taille mini 12 px */
  C4.t = function(c, s, x, y, o){ o = o || {}; o.size = Math.max(12, o.size || 12.5); S_.draw.text(c, s, x, y, o); };
  /* texte sur plusieurs lignes, centré sur x ; renvoie la hauteur occupée */
  C4.wrap = function(c, txt, x, y, maxW, o){
    o = o || {}; var size = Math.max(12, o.size || 12.5), lh = o.lh || size * 1.35, ctx = c.ctx;
    ctx.save(); ctx.font = (o.weight || 700) + " " + size + "px Mulish, system-ui, sans-serif";
    var words = String(txt).split(" "), lines = [], cur = "";
    words.forEach(function(w){ var t = cur ? cur + " " + w : w; if (cur && ctx.measureText(t).width > maxW){ lines.push(cur); cur = w; } else cur = t; });
    if (cur) lines.push(cur); ctx.restore();
    lines.forEach(function(l, i){ S_.draw.text(c, l, x, y + i * lh, {size:size, color:o.color, align:o.align || "center", weight:o.weight, math:o.math}); });
    return lines.length * lh;
  };
  /* pastille « Défi » : met à jour la note */
  C4.stars = function(n){ var s = ""; for (var i = 0; i < 3; i++) s += i < n ? "★" : "☆"; return s; };
})();

/* ---------- ions ---------- */
C4.CAT = [
  {s:"Na", q:1, nom:"sodium"}, {s:"K", q:1, nom:"potassium"}, {s:"Ag", q:1, nom:"argent"}, {s:"NH4", q:1, nom:"ammonium", poly:1},
  {s:"H", q:1, nom:"hydrogène"},
  {s:"Mg", q:2, nom:"magnésium"}, {s:"Ca", q:2, nom:"calcium"}, {s:"Zn", q:2, nom:"zinc"}, {s:"Ba", q:2, nom:"baryum"},
  {s:"Cu", q:2, nom:"cuivre(II)"}, {s:"Fe", q:2, nom:"fer(II)"}, {s:"Fe", q:3, nom:"fer(III)"}, {s:"Al", q:3, nom:"aluminium"}, {s:"Pb", q:2, nom:"plomb(II)"}
];
C4.AN = [
  {s:"Cl", q:1, nom:"chlorure"}, {s:"OH", q:1, nom:"hydroxyde", poly:1}, {s:"NO3", q:1, nom:"nitrate", poly:1}, {s:"HCO3", q:1, nom:"hydrogénocarbonate", poly:1},
  {s:"O", q:2, nom:"oxyde"}, {s:"S", q:2, nom:"sulfure"}, {s:"SO4", q:2, nom:"sulfate", poly:1}, {s:"SO3", q:2, nom:"sulfite", poly:1}, {s:"CO3", q:2, nom:"carbonate", poly:1},
  {s:"PO4", q:3, nom:"phosphate", poly:1}
];
C4.ionHtml = function(i, plus){ return C4.sub(i.s) + C4.sup(i.q, plus); };
C4.ionUni = function(i, plus){ var t = (i.q > 1 ? ["", "", "²", "³"][i.q] : "") + (plus ? "⁺" : "⁻"); return C4.uni(i.s) + t; };
C4.salt = function(ca, an){
  var g = C4.gcd(ca.q, an.q), x = an.q / g, y = ca.q / g;
  function part(i, n){ if (n === 1) return i.s; return (i.poly ? "(" + i.s + ")" : i.s) + n; }
  var f = part(ca, x) + part(an, y), nom, note = "";
  if (ca.s === "H"){
    var ac = {Cl:"acide chlorhydrique", NO3:"acide nitrique", SO4:"acide sulfurique", SO3:"acide sulfureux", CO3:"acide carbonique", PO4:"acide phosphorique", S:"sulfure d'hydrogène (acide sulfhydrique)", O:"eau (oxyde de dihydrogène)", OH:"eau (oxyde de dihydrogène)", HCO3:"acide carbonique"};
    nom = ac[an.s];
    if (an.s === "OH"){ f = "H2O"; } if (an.s === "HCO3"){ f = "H2CO3"; }
    if (an.s === "Cl") nom += " (chlorure d'hydrogène en solution)";
    note = "Avec H⁺, la formule est celle d'un acide (ou de l'eau).";
  } else {
    var elide = /^[aeiouyéè]/i.test(ca.nom) ? "d'" : "de ";
    nom = an.nom + " " + elide + ca.nom;
  }
  if (ca.s === "NH4" && an.s === "OH"){ note = "NH₄OH n'existe pas vraiment : c'est le gaz NH₃ dissous dans l'eau (ammoniaque)."; }
  if (ca.s === "NH4" && an.s === "O"){ note = "(NH₄)₂O n'existe pas à l'état stable : ce sel est purement théorique."; }
  if (ca.s === "Ag" && an.s === "OH"){ note = "AgOH est instable : il se transforme en oxyde d'argent Ag₂O."; }
  if (ca.s === "Fe" && ca.q === 3 && an.s === "CO3"){ note = "Le carbonate de fer(III) n'existe pas : en solution on obtient plutôt Fe(OH)₃ et du CO₂."; }
  return {f:f, x:x, y:y, nom:nom, note:note, unit:function(){ return f; }};
};

/* hauteur de canevas qui dépend de la largeur (téléphone : scène plus haute) */
C4.adaptH = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
/* ---------- petite 3D faite main sur canevas 2D (refonte décembre 2026) : sphères ombrées, liaisons, ions polyatomiques ---------- */
C4.v3 = (function(){
  function rot(p, a, b){ var ca = Math.cos(a), sa = Math.sin(a), x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1], cb = Math.cos(b), sb = Math.sin(b); return [x, y * cb - z * sb, y * sb + z * cb]; }
  function proj(p, v, sc, cx, cy){ var r = rot(p, v.a, v.b), s = 1 / (1 - r[2] * (v.k == null ? 0.05 : v.k)); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s}; }
  function hex(h){ var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function shade(h, f){ var c = hex(h); function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); } return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")"; }
  function rgba(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  /* sphère en volume : dégradé, bord sombre, reflet */
  function ball(ctx, x, y, r, col, alpha){
    if (!(r > 0.3)) return;
    ctx.save(); if (alpha != null) ctx.globalAlpha = alpha;
    var g = ctx.createRadialGradient(x - r * .38, y - r * .42, r * .06, x, y, r * 1.04);
    g.addColorStop(0, shade(col, .72)); g.addColorStop(.42, col); g.addColorStop(1, shade(col, -.5));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(x - r * .36, y - r * .44, r * .2, r * .13, -0.6, 0, 6.2832); ctx.fill();
    ctx.restore();
  }
  /* liaison : petit cylindre (trait sombre + trait clair) */
  function bond(ctx, a, b, w, col){
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = col || "#7d8a9c"; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = Math.max(1, w * .35); ctx.beginPath(); ctx.moveTo(a.x - w * .15, a.y - w * .15); ctx.lineTo(b.x - w * .15, b.y - w * .15); ctx.stroke();
    ctx.restore();
  }
  /* liaison simple ou double (deux traits parallèles) */
  function bondN(ctx, a, b, w, col, n){
    if (n !== 2){ bond(ctx, a, b, w, col); return; }
    var dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy) || 1, ox = -dy / L * w * .62, oy = dx / L * w * .62;
    bond(ctx, {x:a.x + ox, y:a.y + oy}, {x:b.x + ox, y:b.y + oy}, w * .62, col); bond(ctx, {x:a.x - ox, y:a.y - oy}, {x:b.x - ox, y:b.y - oy}, w * .62, col);
  }
  function shadow(ctx, x, y, rx, ry, a){
    ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, "rgba(15,27,45," + (a == null ? .28 : a) + ")"); g.addColorStop(1, "rgba(15,27,45,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore();
  }
  /* rotation de la vue à la souris : à appeler depuis c.pointer */
  function orbit(v, type, p){
    if (type === "down"){ v.lx = p.x; v.ly = p.y; }
    else if (type === "drag" && v.lx != null){ v.a += (p.x - v.lx) * .012; v.b = Math.max(v.bmin == null ? -1.2 : v.bmin, Math.min(v.bmax == null ? 1.2 : v.bmax, v.b + (p.y - v.ly) * .01)); v.lx = p.x; v.ly = p.y; v.user = 3; }
    else if (type === "up") v.lx = null;
  }
  var s3 = 1 / Math.sqrt(3);
  var TET = [[s3, s3, s3], [s3, -s3, -s3], [-s3, s3, -s3], [-s3, -s3, s3]];
  var TRI = [[0, 0, 1], [Math.sin(2.0944), 0, Math.cos(2.0944)], [Math.sin(4.1888), 0, Math.cos(4.1888)]];
  var PYR = [[0, -.33, .94], [.816, -.33, -.47], [-.816, -.33, -.47]];
  /* couleurs (proches des conventions CPK) et rayons d'affichage (Å, échelle du modèle) */
  var COL = {H:"#eef2f6", C:"#4a5568", N:"#3358cc", O:"#d6392f", S:"#e2b11a", P:"#e8862a", Cl:"#38a852", F:"#8fd16a", Br:"#9a2a1c",
    Na:"#8a4fd0", K:"#a061e0", Li:"#c08cf0", Ag:"#b9c0cb", Mg:"#5f9e3a", Ca:"#4f86b0", Zn:"#7d84b8", Ba:"#2fb8a8", Cu:"#c87a35", Fe:"#d0662f", Al:"#a3adbd", Pb:"#5d6270", NH4:"#3358cc"};
  var RION = {Na:.9, K:1.08, Li:.72, Ag:.98, H:.38, Mg:.74, Ca:.92, Zn:.74, Ba:1.1, Cu:.74, Fe:.72, Al:.64, Pb:1.02, Cl:1.15, O:.95, S:1.15, F:.9, Br:1.22};
  var RAT = {H:.3, C:.5, N:.52, O:.56, S:.6, P:.62, Cl:.66};
  function hAt(o, L){ var n = Math.sqrt(o[0] * o[0] + o[1] * o[1] + o[2] * o[2]), u = [o[0] / n, o[1] / n, o[2] / n], rf = Math.abs(u[1]) > .9 ? [1, 0, 0] : [0, 1, 0], dd = rf[0] * u[0] + rf[1] * u[1] + rf[2] * u[2], v = [rf[0] - dd * u[0], rf[1] - dd * u[1], rf[2] - dd * u[2]], m = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); v = [v[0] / m, v[1] / m, v[2] / m]; /* angle X–O–H = 105° */ var ca = .2588, sa = .9659; return [o[0] + (ca * u[0] + sa * v[0]) * L, o[1] + (ca * u[1] + sa * v[1]) * L, o[2] + (ca * u[2] + sa * v[2]) * L]; }
  function grp(center, dirs, out, d, hOn, dbl){
    var atoms = [{p:[0, 0, 0], el:center}], bonds = [];
    dirs.forEach(function(u, i){ atoms.push({p:[u[0] * d, u[1] * d, u[2] * d], el:out}); bonds.push([0, i + 1, (dbl || []).indexOf(i) >= 0 ? 2 : 1]); });
    (hOn || []).forEach(function(i){ atoms.push({p:hAt(atoms[i + 1].p, .95), el:"H"}); bonds.push([i + 1, atoms.length - 1]); });
    return {atoms:atoms, bonds:bonds};
  }
  /* un ion (entrée de C4.CAT ou C4.AN) → atomes et liaisons autour de son centre */
  function ion(it){
    var s = it.s, g;
    if (s === "SO4") g = grp("S", TET, "O", 1.3, null, [2, 3]);
    else if (s === "PO4") g = grp("P", TET, "O", 1.32, null, [3]);
    else if (s === "SO3") g = grp("S", PYR, "O", 1.3, null, [0]);
    else if (s === "NO3") g = grp("N", TRI, "O", 1.18, null, [0]);
    else if (s === "CO3") g = grp("C", TRI, "O", 1.2, null, [0]);
    else if (s === "HCO3") g = grp("C", TRI, "O", 1.2, [1], [0]);
    else if (s === "NH4") g = grp("N", TET, "H", .95);
    else if (s === "OH") g = {atoms:[{p:[0, 0, 0], el:"O"}, {p:[.55, .7, 0], el:"H"}], bonds:[[0, 1]]};
    else if (s === "S2") g = {atoms:[{p:[-.95, 0, 0], el:"S"}, {p:[.95, 0, 0], el:"S"}], bonds:[[0, 1]]};
    else if (s === "ClO") g = {atoms:[{p:[-.55, 0, 0], el:"Cl"}, {p:[.95, .2, 0], el:"O"}], bonds:[[0, 1]]};
    else if (it.mol) g = {atoms:it.mol.atoms.map(function(a){ return {p:a.p, el:a.el}; }), bonds:it.mol.bonds};
    else g = {atoms:[{p:[0, 0, 0], el:s, ion:true}], bonds:[]};
    var R = 0;
    g.atoms.forEach(function(a){ a.r = a.ion ? (RION[a.el] || .8) : (RAT[a.el] || .45); a.col = COL[a.el] || "#8a95a3"; R = Math.max(R, Math.sqrt(a.p[0] * a.p[0] + a.p[1] * a.p[1] + a.p[2] * a.p[2]) + a.r); });
    g.R = R; g.poly = g.atoms.length > 1; return g;
  }
  /* positions d'équilibre d'un petit amas d'ions : attraction / répulsion de Coulomb + contact dur */
  function relax(list, seed, flat){
    var n = list.length, P = [], V = [], rnd = C4.rnd(seed || 11), i, j, it;
    if (n === 1) return [[0, 0, 0]];
    for (i = 0; i < n; i++){ P.push([(rnd() - .5) * 4, flat ? 0 : (rnd() - .5) * 4, (rnd() - .5) * 4]); V.push([0, 0, 0]); }
    for (it = 0; it < 700; it++){
      var F = P.map(function(p){ return [-.04 * p[0], -.04 * p[1], -.04 * p[2]]; });
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++){
        var d = [P[j][0] - P[i][0], P[j][1] - P[i][1], P[j][2] - P[i][2]], r = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || .01;
        var r0 = list[i].R + list[j].R + .3 + (list[i].poly && list[j].poly ? .45 : 0), f = 3 * list[i].q * list[j].q / (r * r) + (r < r0 ? 120 * (r0 - r) : 0);
        for (var a = 0; a < 3; a++){ var u = d[a] / r * f; F[i][a] -= u; F[j][a] += u; }
      }
      for (i = 0; i < n; i++){ for (var b = 0; b < 3; b++){ V[i][b] = (V[i][b] + F[i][b] * .02) * .86; P[i][b] += Math.max(-.2, Math.min(.2, V[i][b])); } if (flat){ P[i][1] = 0; V[i][1] = 0; } }
    }
    var cg = [0, 0, 0]; P.forEach(function(p){ cg[0] += p[0] / n; cg[1] += p[1] / n; cg[2] += p[2] / n; });
    return P.map(function(p){ return [p[0] - cg[0], p[1] - cg[1], p[2] - cg[2]]; });
  }
  /* rotation fixe (orientation propre de chaque ion polyatomique) */
  function spin(p, a, b){ return rot(p, a, b); }
  /* garde-fou : un rayon négatif (taille transitoire) ne doit jamais lever d'erreur */
  function safe(ctx){ if (ctx.__safeR) return ctx; ctx.__safeR = true;
    var a = ctx.arc, e = ctx.ellipse, t = ctx.arcTo;
    ctx.arc = function(x, y, r, s, f, ccw){ return a.call(ctx, x, y, Math.max(0, r || 0), s, f, ccw); };
    if (e) ctx.ellipse = function(x, y, rx, ry, rot, s, f, ccw){ return e.call(ctx, x, y, Math.max(0, rx || 0), Math.max(0, ry || 0), rot, s, f, ccw); };
    if (t) ctx.arcTo = function(x1, y1, x2, y2, r){ return t.call(ctx, x1, y1, x2, y2, Math.max(0, r || 0)); };
    return ctx; }
  return {safe:safe, hAt:hAt, rot:rot, proj:proj, shade:shade, rgba:rgba, ball:ball, bond:bond, bondN:bondN, shadow:shadow, orbit:orbit, ion:ion, relax:relax, spin:spin, COL:COL, RAT:RAT, RION:RION, TET:TET, TRI:TRI, PYR:PYR};
})();

SFA.sim({
  id:"c4-c01-atelier", ch:"c01", tag:"Classique",
  titre:"L'atelier de formules",
  resume:"Attrape des ions dans les bocaux et assemble-les sur le plateau : quand la balance des charges est d'aplomb, la formule, le nom et la masse molaire apparaissent.",
  but:"Choisis un cation et un anion, puis fais glisser des ions d'un bocal vers le plateau (ou utilise les boutons). La balance des charges penche tant que le total n'est pas nul ; quand elle est d'aplomb, l'assemblage est neutre et sa formule s'affiche. Fais tourner l'assemblage à la souris ; clique sur un ion pour le renvoyer dans son bocal.",
  aRetenir:"La formule d'un composé ionique se trouve par neutralité : (nombre de cations × charge) = (nombre d'anions × charge), avec les plus petits nombres possibles. Le nom se lit « anion de cation » : sulfate d'aluminium, Al₂(SO₄)₃. La masse molaire est la somme des masses molaires des atomes de la formule.",
  piege:"Les indices de la formule dépendent des charges, pas de l'ordre alphabétique. Un ion polyatomique (SO₄²⁻, HO⁻…) reste un bloc : on met des parenthèses dès qu'il en faut plus d'un, comme dans Ca(OH)₂. Deux Ca²⁺ et deux SO₄²⁻ font un ensemble neutre, mais la formule s'écrit avec les plus petits nombres : CaSO₄.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    /* l'ion hydroxyde s'écrit HO⁻ (la formule garde « OH » : NaOH, Ca(OH)₂) */
    function ionU(i, plus){ return i.s === "OH" ? "HO⁻" : C4.ionUni(i, plus); }
    function ionH(i, plus){ return i.s === "OH" ? "HO<sup>−</sup>" : C4.ionHtml(i, plus); }
    var c = k.canvas(450); C4.v3.safe(c.ctx);
    var ca = k.select("Cation", C4.CAT.map(function(i, n){ return [n, ionU(i, 1) + " — " + i.nom]; }), 12, function(){ restart(); });
    var an = k.select("Anion", C4.AN.map(function(i, n){ return [n, ionU(i, 0) + " — " + i.nom]; }), 6, function(){ restart(); });
    k.button("+ 1 cation", function(){ stopAuto(); add("c"); });
    k.button("+ 1 anion", function(){ stopAuto(); add("a"); });
    k.button("Vider le plateau", function(){ stopAuto(); clearAll(); });
    var autoT = k.toggle("Assemblage automatique (démonstration)", true, function(v){ st.auto = v; if (v){ clearAll(); st.tick = .5; } });
    var ro = k.readouts(["Formule", "Charge totale", "Masse molaire"]);
    var nm = k.note("", "ok");
    var st = {ions:[], back:[], v:{a:.55, b:.6, k:.05, bmin:.3, bmax:1.05, user:0}, auto:true, tick:.75, hold:0, t:0, carry:null, down:null, scr:[], tilt:0, sc:30, seed:1, off:0};
    var gC, gA;
    function cur(){ return [C4.CAT[+ca.value], C4.AN[+an.value]]; }
    function geo(){ var it = cur(); gC = V3.ion(it[0]); gA = V3.ion(it[1]); }
    function counts(){ var nc = 0, na = 0; st.ions.forEach(function(o){ if (o.kind === "c") nc++; else na++; }); return [nc, na]; }
    function charge(){ var it = cur(), n = counts(); return n[0] * it[0].q - n[1] * it[1].q; }
    function layout(){
      var it = cur(), list = st.ions.map(function(o){ var g = o.kind === "c" ? gC : gA; return {q:o.kind === "c" ? it[0].q : -it[1].q, R:g.R, poly:g.poly}; });
      if (!list.length) return;
      list.forEach(function(l){ l.R += l.poly ? .25 : .45; });
      var n = counts(), Pp = V3.relax(list, 5 + n[0] * 31 + n[1] * 17, true);
      /* chaque ion est posé sur le plateau (y = 0) : son atome le plus bas touche le plateau */
      st.ions.forEach(function(o, i){ var g = o.kind === "c" ? gC : gA, mn = 1e9; g.atoms.forEach(function(a){ mn = Math.min(mn, V3.spin(a.p, o.ang[0], o.ang[1])[1] - a.r); }); o.tgt = [Pp[i][0], -mn, Pp[i][2]]; if (!o.pos) o.pos = o.tgt.slice(); });
    }
    function jars(){ var W = c.W, H = c.H, jw = Math.min(108, W * (W < 460 ? .19 : .21)), jh = Math.min(150, H * .33), yb = H - 34, dy = (st.sink || 0) * (jh + 6); return {c:{x:10, y:yb - jh + 4 + dy, w:jw, h:jh}, a:{x:W - 10 - jw, y:yb - jh + 4 + dy, w:jw, h:jh}, yb:yb}; }
    function add(kind, from){
      if (st.ions.length >= 12){ nm.set("Le plateau est plein (12 ions) : vide-le ou retire des ions en cliquant dessus.", "warn"); return; }
      var J = jars()[kind], f = from || {x:J.x + J.w / 2, y:J.y + 10};
      st.seed++; var r = C4.rnd(st.seed * 7919);
      st.ions.push({kind:kind, pos:null, fly:{x:f.x, y:f.y, t:0}, ang:[r() * 6.28, r() * 6.28]});
      layout(); k.redraw();
    }
    function remove(i){ var o = st.ions[i], s = st.scr[i]; if (s) st.back.push({kind:o.kind, x:s.x, y:s.y, t:0, ang:o.ang}); st.ions.splice(i, 1); layout(); }
    function clearAll(){ st.ions.forEach(function(o, i){ var s = st.scr[i]; if (s) st.back.push({kind:o.kind, x:s.x, y:s.y, t:0, ang:o.ang}); }); st.ions = []; st.scr = []; st.hold = 0; }
    function restart(){ geo(); st.ions = []; st.back = []; st.scr = []; st.hold = 0; st.tick = .75; }
    function stopAuto(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    function inJar(p){ var J = jars(); if (p.x > J.c.x && p.x < J.c.x + J.c.w && p.y > J.c.y - 10 && p.y < J.yb) return "c"; if (p.x > J.a.x && p.x < J.a.x + J.a.w && p.y > J.a.y - 10 && p.y < J.yb) return "a"; return null; }
    function hitIon(p){ var best = -1, bd = 1e9; st.scr.forEach(function(s, i){ var d = Math.hypot(p.x - s.x, p.y - s.y); if (d < Math.max(14, s.r) && d < bd){ bd = d; best = i; } }); return best; }
    c.pointer(function(type, p){
      if (type === "move"){ c.cv.style.cursor = inJar(p) ? "grab" : (hitIon(p) >= 0 ? "pointer" : "move"); return; }
      if (type === "down"){ st.down = {x:p.x, y:p.y, moved:false}; var j = inJar(p); if (j){ stopAuto(); st.carry = {kind:j, x:p.x, y:p.y}; return; } V3.orbit(st.v, type, p); return; }
      if (type === "drag"){ if (st.carry){ st.carry.x = p.x; st.carry.y = p.y; return; } if (st.down && Math.hypot(p.x - st.down.x, p.y - st.down.y) > 5) st.down.moved = true; V3.orbit(st.v, type, p); return; }
      if (type === "up"){
        if (st.carry){ var J = jars(), mid = p.x > J.c.x + J.c.w && p.x < J.a.x && p.y < J.yb; if (mid) add(st.carry.kind, {x:p.x, y:p.y}); else st.back.push({kind:st.carry.kind, x:p.x, y:p.y, t:0, ang:[0, 0]}); st.carry = null; }
        else if (st.down && !st.down.moved){ var h = hitIon(p); if (h >= 0){ stopAuto(); remove(h); } }
        st.down = null; V3.orbit(st.v, type, p);
      }
    });
    geo();
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null){ st.v.a += dt * .35; st.v.b += ((c.W < 460 ? .62 : .5) - st.v.b) * Math.min(1, dt * 2); }
      var nn = counts(), sl = cur(), sNeu = st.ions.length > 0 && charge() === 0 && nn[0] === C4.salt(sl[0], sl[1]).x && !st.carry;
      st.sink = (st.sink || 0) + ((sNeu ? 1 : 0) - (st.sink || 0)) * Math.min(1, dt * 3);
      st.ions.forEach(function(o){ if (o.tgt) for (var i = 0; i < 3; i++) o.pos[i] += (o.tgt[i] - o.pos[i]) * Math.min(1, dt * 5); if (o.fly){ o.fly.t += dt * 2.2; if (o.fly.t >= 1) o.fly = null; } });
      st.back.forEach(function(b){ b.t += dt * 2.4; }); st.back = st.back.filter(function(b){ return b.t < 1; });
      if (st.auto){
        var q = charge(), n = st.ions.length;
        if (n && q === 0){ st.hold += dt; if (st.hold > 3.4){ clearAll(); st.tick = .35; } }
        else { st.tick += dt; if (st.tick > .75){ st.tick = 0; add(q <= 0 ? "c" : "a"); } }
      }
      k.redraw();
    });
    function drawGroup(ctx, g, ang, cx, cy, sc, alpha){
      var items = g.atoms.map(function(a){ var w = V3.spin(a.p, ang[0], ang[1]); var p = V3.proj(w, st.v, sc, cx, cy); return {p:p, a:a}; });
      g.bonds.forEach(function(b){ V3.bondN(ctx, items[b[0]].p, items[b[1]].p, Math.max(1.5, sc * .18), "#8d99aa", b[2]); });
      items.slice().sort(function(x, y){ return x.p.z - y.p.z; }).forEach(function(it){ V3.ball(ctx, it.p.x, it.p.y, it.a.r * sc * it.p.s, it.a.col, alpha); });
    }
    function bg(){
      var ctx = c.ctx, W = c.W, H = c.H, J = jars(), yb = J.yb;
      var g = ctx.createLinearGradient(0, 0, 0, yb); g.addColorStop(0, "#f4f7fb"); g.addColorStop(1, "#dde6f0"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, yb);
      ctx.strokeStyle = "rgba(120,140,165,.12)"; ctx.lineWidth = 1;
      for (var y = 24; y < yb; y += 36){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); for (var x = (y / 36 % 2) * 30; x < W; x += 60){ ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, Math.min(yb, y + 36)); ctx.stroke(); } }
      var gb = ctx.createLinearGradient(0, yb, 0, yb + 9); gb.addColorStop(0, "#5b6778"); gb.addColorStop(1, "#465264"); ctx.fillStyle = gb; ctx.fillRect(0, yb, W, 9);
      var gf = ctx.createLinearGradient(0, yb + 9, 0, H); gf.addColorStop(0, "#2c3646"); gf.addColorStop(1, "#1d2532"); ctx.fillStyle = gf; ctx.fillRect(0, yb + 9, W, H - yb - 9);
      ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(0, yb, W, 1.5);
    }
    function jar(J, it, g, kind){
      var ctx = c.ctx, x = J.x, y = J.y, w = J.w, h = J.h;
      V3.shadow(ctx, x + w / 2, J.y + h - 2, w * .62, 7, .3);
      ctx.save(); ctx.beginPath(); C4.rr(ctx, x, y + 10, w, h - 12, 12); ctx.fillStyle = "rgba(225,236,247,.55)"; ctx.fill(); ctx.restore();
      var r = C4.rnd(kind === "c" ? 3 : 9), sc = Math.min(10, w / 10), nI = g.poly ? 9 : 12;
      for (var i = 0; i < nI; i++){ var xx = x + w * (.2 + .6 * r()), yy = y + 74 + (h - 84) * r() + Math.sin(st.t * 1.6 + i * 1.7) * 2; drawGroup(ctx, g, [i * 1.3, i * .8], xx, yy, sc, .95); }
      ctx.save(); ctx.beginPath(); C4.rr(ctx, x, y + 10, w, h - 12, 12); ctx.strokeStyle = "rgba(78,92,112,.9)"; ctx.lineWidth = 2.2; ctx.stroke();
      var gs = ctx.createLinearGradient(x + 4, 0, x + 20, 0); gs.addColorStop(0, "rgba(255,255,255,0)"); gs.addColorStop(.5, "rgba(255,255,255,.75)"); gs.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = gs; ctx.fillRect(x + 4, y + 18, 16, h - 30);
      ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(x + w - 9, y + 22, 3, h - 40);
      var lg = ctx.createLinearGradient(0, y, 0, y + 14); lg.addColorStop(0, "#8b98aa"); lg.addColorStop(1, "#5d6a7c"); ctx.fillStyle = lg; C4.rr(ctx, x - 3, y + 2, w + 6, 12, 4); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.95)"; C4.rr(ctx, x + 6, y + 24, w - 12, 40, 6); ctx.fill(); ctx.strokeStyle = kind === "c" ? "#1f4b9e" : "#c0321d"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
      S.draw.text(c, ionU(it, kind === "c"), x + w / 2, y + 38, {size:Math.min(17, w / 4.6), color:kind === "c" ? "#1f4b9e" : "#c0321d"});
      S.draw.text(c, kind === "c" ? "cations" : "anions", x + w / 2, y + 55, {size:12, color:"#5f6b7a", weight:700});
    }
    function balance(Q, qp, qm){
      var ctx = c.ctx, W = c.W, cx = W / 2, L = Math.min(240, W * .58), py = 34;
      st.tilt += (Math.max(-.22, Math.min(.22, Q * .05)) - st.tilt) * .12;
      var ang = -st.tilt, dx = Math.cos(ang) * L / 2, dy = Math.sin(ang) * L / 2;
      ctx.save(); ctx.strokeStyle = "#5d6a7c"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, py); ctx.stroke();
      var bg = ctx.createLinearGradient(0, py - 4, 0, py + 5); bg.addColorStop(0, "#b8c3d1"); bg.addColorStop(1, "#6b788b");
      ctx.strokeStyle = bg; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx - dx, py - dy); ctx.lineTo(cx + dx, py + dy); ctx.stroke(); ctx.restore();
      V3.ball(ctx, cx, py, 6, "#8b98aa");
      var ok = Q === 0 && st.ions.length > 0;
      [[-1, qp, "#1f4b9e", "+"], [1, qm, "#c0321d", "−"]].forEach(function(s){
        var ex = cx + s[0] * dx, ey = py + s[0] * dy, pw = Math.min(78, W * .19), panY = ey + 38;
        ctx.save(); ctx.strokeStyle = "rgba(93,106,124,.8)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - pw / 2 + 4, panY); ctx.moveTo(ex, ey); ctx.lineTo(ex + pw / 2 - 4, panY); ctx.stroke();
        var pg = ctx.createLinearGradient(0, panY, 0, panY + 12); pg.addColorStop(0, "#d5dde7"); pg.addColorStop(1, "#7f8c9e"); ctx.fillStyle = pg;
        ctx.beginPath(); ctx.moveTo(ex - pw / 2, panY); ctx.quadraticCurveTo(ex, panY + 22, ex + pw / 2, panY); ctx.closePath(); ctx.fill(); ctx.restore();
        var n = Math.min(s[1], 12), cols = Math.min(6, Math.max(1, n)), rr = Math.min(5.5, pw / 14);
        for (var i = 0; i < n; i++){ var row = Math.floor(i / 6), col = i % 6, nr = Math.min(6, n - row * 6); V3.ball(ctx, ex + (col - (nr - 1) / 2) * rr * 2.1, panY - rr - row * rr * 1.9, rr, s[2]); }
        S.draw.text(c, s[1] ? s[3] + s[1] : "0", ex, panY + 22, {size:13, color:s[2]});
      });
    }
    k.draw(function(){
      if (!gC) return;
      var it = cur(), s = C4.salt(it[0], it[1]), ctx = c.ctx, W = c.W, H = c.H, J = jars(), yb = J.yb;
      var n = counts(), Q = charge(), qp = n[0] * it[0].q, qm = n[1] * it[1].q, neutral = st.ions.length > 0 && Q === 0, minimal = neutral && n[0] === s.x && n[1] === s.y;
      c.clear(); bg();
      balance(Q, qp, qm);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, yb); ctx.clip(); jar(J.c, it[0], gC, "c"); jar(J.a, it[1], gA, "a"); ctx.restore();
      /* plateau vu dans la même projection que les ions ; l'amas, posé dessus, est cadré pour occuper l'espace libre */
      var cx = W / 2, top = 128, neu = st.ions.length > 0 && Q === 0;
      var Rp = 3.4; st.ions.forEach(function(o){ var tt = o.tgt || [0, 0, 0], g = o.kind === "c" ? gC : gA; Rp = Math.max(Rp, Math.sqrt(tt[0] * tt[0] + tt[2] * tt[2]) + g.R * .7 + .15); });
      var bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9;
      function ext2(pt, r){ var q = V3.proj(pt, st.v, 1, 0, 0); bx0 = Math.min(bx0, q.x - r); bx1 = Math.max(bx1, q.x + r); by0 = Math.min(by0, q.y - r); by1 = Math.max(by1, q.y + r); }
      for (var di = 0; di < 24; di++){ var an0 = di / 24 * 6.2832; ext2([Math.cos(an0) * Rp, 0, Math.sin(an0) * Rp], 0); }
      st.ions.forEach(function(o){ var tt = o.tgt || [0, 0, 0], g = o.kind === "c" ? gC : gA; g.atoms.forEach(function(a2){ var w = V3.spin(a2.p, o.ang[0], o.ang[1]); ext2([tt[0] + w[0], tt[1] + w[1], tt[2] + w[2]], a2.r); }); });
      var sk = st.sink || 0, availW = C4.lerp(W - 2 * J.c.w - 24, W - 24, sk), availH = yb - top - 14;
      var fitS = Math.min(availW / Math.max(1, bx1 - bx0), availH / Math.max(1, by1 - by0)) * .94;
      st.sc += (fitS - st.sc) * .15; var sc = st.sc, cyc = 0;
      var dpts = [], dbot = -1e9, dtop = 1e9; for (var dj = 0; dj < 40; dj++){ var an = dj / 40 * 6.2832; dpts.push([Math.cos(an) * Rp, 0, Math.sin(an) * Rp]); }
      dpts.forEach(function(pt){ var q = V3.proj(pt, st.v, sc, 0, 0); dbot = Math.max(dbot, q.y); });
      st.off += ((yb - 22) - dbot - st.off) * .2; cyc = st.off;
      cx = W / 2 - (bx0 + bx1) / 2 * sc;
      var dpp = dpts.map(function(pt){ return V3.proj(pt, st.v, sc, cx, cyc); }), cxy = V3.proj([0, 0, 0], st.v, sc, cx, cyc);
      V3.shadow(ctx, cxy.x, cxy.y + 10, Rp * sc * 1.05, Math.max(6, (dbot - cxy.y + 6) * .9), .32);
      ctx.fillStyle = "#56627a"; ctx.beginPath(); dpp.forEach(function(pp, j){ if (j) ctx.lineTo(pp.x, pp.y + 6); else ctx.moveTo(pp.x, pp.y + 6); }); ctx.closePath(); ctx.fill();
      var tg2 = ctx.createLinearGradient(cx - Rp * sc, 0, cx + Rp * sc, 0); tg2.addColorStop(0, "#8c98aa"); tg2.addColorStop(.45, "#e8edf3"); tg2.addColorStop(1, "#7a879a");
      ctx.fillStyle = tg2; ctx.beginPath(); dpp.forEach(function(pp, j){ if (j) ctx.lineTo(pp.x, pp.y); else ctx.moveTo(pp.x, pp.y); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1.2; ctx.stroke();
      /* ombres de contact de chaque ion sur le plateau */
      st.ions.forEach(function(o){ if (o.fly) return; var g = o.kind === "c" ? gC : gA, q = V3.proj([o.pos[0], 0, o.pos[2]], st.v, sc, cx, cyc); V3.shadow(ctx, q.x, q.y, g.R * sc * .8, g.R * sc * .8 * Math.max(.25, Math.sin(st.v.b)), .35); });
      /* assemblage : tous les atomes triés en profondeur */
      var items = [], scr = [], bottom = -1e9;
      st.ions.forEach(function(o, i){
        var g = o.kind === "c" ? gC : gA, pts = g.atoms.map(function(a){ var w = V3.spin(a.p, o.ang[0], o.ang[1]); return V3.proj([o.pos[0] + w[0], o.pos[1] + w[1], o.pos[2] + w[2]], st.v, sc, cx, cyc); });
        var ctr = V3.proj(o.pos, st.v, sc, cx, cyc), fl = o.fly ? C4.ease(o.fly.t) : 1;
        if (o.fly){ var dxo = (o.fly.x - ctr.x) * (1 - fl), dyo = (o.fly.y - ctr.y) * (1 - fl) - Math.sin(fl * Math.PI) * 40; pts.forEach(function(p){ p.x += dxo; p.y += dyo; }); ctr = {x:ctr.x + dxo, y:ctr.y + dyo, z:ctr.z + 3 * (1 - fl), s:ctr.s}; pts.forEach(function(p){ p.z += 3 * (1 - fl); }); }
        scr[i] = {x:ctr.x, y:ctr.y, r:g.R * sc * ctr.s * .8, lab:ionU(o.kind === "c" ? it[0] : it[1], o.kind === "c"), fly:!!o.fly, poly:g.poly, rr:g.atoms[0].r * sc * ctr.s};
        if (!o.fly) pts.forEach(function(p, j){ bottom = Math.max(bottom, p.y + g.atoms[j].r * sc * p.s); });
        g.bonds.forEach(function(b){ items.push({z:(pts[b[0]].z + pts[b[1]].z) / 2 - .05, bond:[pts[b[0]], pts[b[1]]], n:b[2]}); });
        g.atoms.forEach(function(a, j){ items.push({z:pts[j].z, p:pts[j], a:a, lab:!g.poly ? ionU(o.kind === "c" ? it[0] : it[1], o.kind === "c") : null}); });
      });
      st.scr = scr;
      items.sort(function(x, y){ return x.z - y.z; }).forEach(function(q){
        if (q.bond) V3.bondN(ctx, q.bond[0], q.bond[1], Math.max(2, sc * .2), "#8d99aa", q.n);
        else V3.ball(ctx, q.p.x, q.p.y, q.a.r * sc * q.p.s, q.a.col);
      });
      /* étiquettes des ions assemblés (au-dessus de tout) */
      scr.forEach(function(s2){ if (s2.poly ? !s2.fly : s2.fly) return; S.draw.text(c, s2.lab, s2.x, s2.poly ? s2.y - s2.rr - 9 : s2.y - s2.rr - 10, {size:Math.max(12, Math.min(14, sc * .48)), color:"#fff", weight:800, bg:"rgba(22,32,48,.72)"}); });
      /* l'amas se pose sur le plateau */
      /* ions qui retournent au bocal, ion porté à la souris */
      st.back.forEach(function(b){ var Jb = J[b.kind], e = C4.ease(b.t), x = C4.lerp(b.x, Jb.x + Jb.w / 2, e), y = C4.lerp(b.y, Jb.y + 12, e) - Math.sin(e * Math.PI) * 50; drawGroup(ctx, b.kind === "c" ? gC : gA, b.ang, x, y, sc * (1 - .5 * e), 1 - .6 * e); });
      if (st.carry){ drawGroup(ctx, st.carry.kind === "c" ? gC : gA, [st.t, .4], st.carry.x, st.carry.y, sc, .95); }
      if (!st.ions.length && !st.carry && !st.auto){ S.draw.text(c, "Fais glisser des ions d'un bocal vers le plateau", cx, cyc, {size:13, color:"#5f6b7a", bg:"rgba(255,255,255,.85)"}); }
      /* plaque de la formule, en haut entre les plateaux de la balance */
      var fx = s.x, fy = s.y, userF = (function(){ function part(i, m){ if (m === 1) return i.s; return (i.poly ? "(" + i.s + ")" : i.s) + m; } return n[0] && n[1] ? part(it[0], n[0]) + part(it[1], n[1]) : ""; })();
      var l1 = !st.ions.length ? "plateau vide" : neutral ? (minimal ? C4.uni(s.f) : C4.uni(userF) + " → " + C4.uni(s.f)) : "charge " + (Q > 0 ? "+" : "−") + Math.abs(Q);
      var l2 = !st.ions.length ? "glisse des ions" : neutral ? (minimal ? "neutre" : "neutre, à simplifier") : (Q > 0 ? "ajoute des anions" : "ajoute des cations");
      var fs1 = neutral ? (W < 460 ? 21 : 25) : 17; ctx.save(); ctx.font = "800 " + fs1 + "px Mulish, system-ui, sans-serif"; var pw1 = Math.min(W * .4, Math.max(96, ctx.measureText(l1).width + 26)); ctx.restore();
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; ctx.fillStyle = "#26303f"; C4.rr(ctx, cx - pw1 / 2, 70, pw1, 50, 10); ctx.fill(); ctx.restore();
      S.draw.text(c, l1, cx, 90, {size:fs1, color:neutral ? "#f4efe4" : "#ffd9a0", weight:800});
      S.draw.text(c, l2, cx, 110, {size:11.5, color:neutral ? "#8fbf9f" : "#c9d3df", weight:700});
      var m = C4.M(s.f);
      ro.set(0, neutral ? (minimal ? C4.sub(s.f) : C4.sub(userF) + " → " + C4.sub(s.f)) : "pas encore neutre");
      ro.set(1, (Q > 0 ? "+" : Q < 0 ? "−" : "") + Math.abs(Q) + " (+" + qp + " / " + (qm ? "−" + qm : "0") + ")");
      ro.set(2, minimal && !isNaN(m) ? S.fmt(m, 1) + " g/mol" : "—");
      if (minimal) nm.set("<b>" + s.nom + "</b> : " + fx + " × (+" + it[0].q + ") = +" + fx * it[0].q + " et " + fy + " × (−" + it[1].q + ") = −" + fy * it[1].q + ". M = " + massTxt(s.f) + " = " + S.fmt(m, 1) + " g/mol." + (s.note ? "<br>" + s.note : ""), s.note && /n'existe|instable/.test(s.note) ? "warn" : "ok");
      else if (neutral) nm.set("L'ensemble est neutre, mais pas avec les plus petits nombres possibles : divise les deux nombres par " + (n[0] / s.x) + ". La formule s'écrit <b>" + C4.sub(s.f) + "</b>.", "warn");
      else nm.set(st.ions.length ? "Il manque " + (Q > 0 ? "des charges − : ajoute un anion " + ionH(it[1], 0) : "des charges + : ajoute un cation " + ionH(it[0], 1)) + "." : "Glisse des ions d'un bocal vers le plateau, ou laisse la démonstration les assembler.", "");
    });
    function massTxt(f){ var cmp = C4.parse(f), out = Object.keys(cmp).map(function(e){ return [e, cmp[e]]; }); return out.map(function(o){ return (o[1] > 1 ? o[1] + " × " : "") + S.fmt(C4.MM[o[0]], 1); }).join(" + "); }
    lp.play();
  }
});

SFA.sim({
  id:"c4-c01-quiz", ch:"c01", tag:"Exploration",
  titre:"Nom, formule : juste ou fausse ?",
  resume:"Une formule est proposée dans le cahier : ses ions se posent un à un sur le plateau, le compteur additionne les charges, puis la correction ajoute ou retire des ions jusqu'à la formule juste.",
  but:"Choisis un composé et une formule proposée (ou laisse défiler la démonstration). Les ions de la proposition se posent sur le plateau et le compteur fait la somme de leurs charges : une formule juste donne 0 avec les plus petits nombres possibles. Clique sur « Comparer avec la formule juste » pour voir les ions arriver ou repartir jusqu'à la bonne formule. Fais tourner le plateau à la souris.",
  aRetenir:"Pour écrire ou contrôler une formule : 1) repère les ions et leurs charges, 2) prends autant de cations et d'anions qu'il faut pour que la somme des charges soit nulle, 3) garde les plus petits nombres possibles. Le nom se lit « anion de cation » : sulfate d'aluminium = Al₂(SO₄)₃.",
  piege:"Ca₂SO₄ ou Al₂SO₄ semblent « normaux » mais les charges ne s'annulent pas. Et Ca₂(SO₄)₂ est neutre, mais pas simplifié : la formule s'écrit CaSO₄. Un ion polyatomique reste un bloc : parenthèses dès qu'il en faut plus d'un, comme dans Ca(OH)₂ (CaOH₂ voudrait dire un seul O et deux H).",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var c = k.canvas(500); V3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 530; });
    function cat(s, q){ return C4.CAT.filter(function(i){ return i.s === s && (!q || i.q === q); })[0]; }
    function ani(s){ return C4.AN.filter(function(i){ return i.s === s; })[0]; }
    var LIST = [[cat("Al"), ani("SO4")], [cat("Na"), ani("Cl")], [cat("Al"), ani("O")], [cat("Ca"), ani("Cl")], [cat("Ca"), ani("OH")], [cat("Na"), ani("PO4")], [cat("Mg"), ani("NO3")],
      [cat("Fe", 3), ani("O")], [cat("NH4"), ani("SO4")], [cat("Na"), ani("CO3")], [cat("Ca"), ani("SO4")], [cat("Ca"), ani("PO4")]];
    function ionU(i, plus){ return i.s === "OH" ? "HO⁻" : C4.ionUni(i, plus); }
    function ionH(i, plus){ return i.s === "OH" ? "HO<sup>−</sup>" : C4.ionHtml(i, plus); }
    function du(nom, art){ return (/^[aeiouyéèh]/i.test(nom) ? (art === "du " ? "de l'" : "l'") : art) + nom; }
    function part(i, n){ if (n === 1) return i.s; return (i.poly ? "(" + i.s + ")" : i.s) + n; }
    function form(p, x, y){ return part(p[0], x) + part(p[1], y); }
    /* propositions : la juste et les erreurs les plus fréquentes */
    function cands(p){
      var s = C4.salt(p[0], p[1]), x = s.x, y = s.y, out = [], seen = {};
      function add(a, b, why){ if (a < 1 || b < 1 || a > 6 || b > 6) return; var f = form(p, a, b); if (seen[f]) return; seen[f] = 1; out.push({x:a, y:b, f:f, why:why}); }
      if (x === 1 && y === 1){ add(2, 1, "un cation de trop"); add(1, 2, "un anion de trop"); }
      else {
        if (y > 1) add(x, 1, "il manque des anions"); else add(1, y, "il manque des cations");
        if (x !== y) add(y, x, "indices inversés");
        if (out.length < 2) add(1, 1, "un ion de chaque, par réflexe");
      }
      add(2 * x, 2 * y, "neutre, mais pas simplifiée");
      if (out.length < 3) add(1, 1, "un ion de chaque, par réflexe");
      add(x, y, "juste");
      return out;
    }
    var st = {ions:[], phase:"build", pt:0, auto:true, t:0, v:{a:0, b:.58, k:.04, bmin:.38, bmax:.95, user:0}, sc:20, seed:1, cand:[], ci:0};
    function user(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    var cmp = k.select("Composé", LIST.map(function(p, i){ return [i, C4.salt(p[0], p[1]).nom]; }), 0, function(){ user(); geom(); fillCands(); start(); });
    var prop = k.select("Formule proposée", [["0", "…"]], "0", function(){ user(); start(); });
    k.button("Comparer avec la formule juste", function(){ user(); if (st.phase !== "fix" && st.phase !== "done"){ st.phase = "fix"; st.pt = .3; } }, true);
    k.button("Reposer la proposition", function(){ user(); start(); });
    var autoT = k.toggle("Démonstration automatique", true, function(v){ st.auto = v; if (v) start(); });
    var ro = k.readouts(["Charge sur le plateau", "Diagnostic", "Formule juste"]);
    var nt = k.note("", "");
    function pair(){ return LIST[+cmp.value]; }
    function fillCands(){
      st.cand = cands(pair()); var el = prop.el; el.innerHTML = "";
      st.cand.forEach(function(q, i){ var o = document.createElement("option"); o.value = i; o.textContent = C4.uni(q.f); el.appendChild(o); });
      /* proposition de départ : la première erreur de la liste */
      prop.set("0");
    }
    function cur(){ return st.cand[+prop.value] || st.cand[0]; }
    /* nouvelle proposition : on vide d'abord le plateau (ions marqués « old ») ; le compteur ne repart de zéro qu'une fois le plateau vide */
    function start(){ st.ions.forEach(function(o){ o.leave = o.leave || 0.001; o.old = true; }); st.phase = "build"; st.pt = -.35; }
    function clearing(){ return st.ions.some(function(o){ return o.old; }); }
    function counts(){ var n = [0, 0]; st.ions.forEach(function(o){ if (!o.leave) n[o.kind]++; }); return n; }
    function charge(){ var p = pair(), n = counts(); return n[0] * p[0].q - n[1] * p[1].q; }
    var geo = [null, null];
    /* un petit cation (Al³⁺, Fe³⁺…) est affiché à une taille lisible, comme les autres cations */
    function big(g){ if (!g.poly && g.R < .84){ g.atoms[0].r = .84; g.R = .84; } return g; }
    function geom(){ var p = pair(); geo = [big(V3.ion(p[0])), big(V3.ion(p[1]))]; }
    function addIon(kind){ st.seed++; var r = C4.rnd(st.seed * 7919); st.ions.push({kind:kind, pos:null, tgt:null, app:0, leave:0, ang:[.3 + r() * .5, .2 + r() * .4], g:geo[kind]}); layout(); }
    /* ions réellement posés sur le plateau : c'est eux que le compteur additionne */
    function landed(){ var n = [0, 0]; st.ions.forEach(function(o){ if (!o.leave && o.app >= 1) n[o.kind]++; }); return n; }
    function dropIon(kind){ for (var i = st.ions.length - 1; i >= 0; i--){ var o = st.ions[i]; if (o.kind === kind && !o.leave){ o.leave = .001; layout(); return; } } }
    function layout(){
      var p = pair(), live = st.ions.filter(function(o){ return !o.leave; });
      if (!live.length) return;
      /* deux rangées : les cations derrière, les anions devant, régulièrement espacés */
      var R = Math.max(geo[0].R, geo[1].R), dx = 2 * R + .55, dz = 2 * R + 1.4, rows = [[], []];
      live.forEach(function(o){ rows[o.kind].push(o); });
      var per = c.W < 460 ? 3 : 4, rC = Math.ceil(rows[0].length / per), rA = Math.ceil(rows[1].length / per), tr = Math.max(1, rC + rA); st.nrows = tr;
      rows.forEach(function(row, k2){ row.forEach(function(o, i){ var mn = 1e9; o.g.atoms.forEach(function(a){ mn = Math.min(mn, V3.spin(a.p, o.ang[0], o.ang[1])[1] - a.r); });
        var ri = Math.floor(i / per), inRow = Math.min(per, row.length - ri * per), j = i % per, rowIdx = (k2 ? rC : 0) + ri;
        o.tgt = [(j - (inRow - 1) / 2) * dx, -mn, (rowIdx - (tr - 1) / 2) * dz]; if (!o.pos) o.pos = [o.tgt[0], o.tgt[1] + 5, o.tgt[2]]; }); });
    }
    geom(); fillCands(); start();
    c.pointer(function(type, p){ if (type === "move"){ c.cv.style.cursor = "grab"; return; } V3.orbit(st.v, type, p); });
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null){ st.v.a = .32 * Math.sin(st.t * .35); st.v.b += (.58 - st.v.b) * Math.min(1, dt * 2); }
      st.ions.forEach(function(o){ if (o.tgt) for (var i = 0; i < 3; i++) o.pos[i] += (o.tgt[i] - o.pos[i]) * Math.min(1, dt * 5); o.app = Math.min(1, o.app + dt * 3); if (o.leave) o.leave += dt * 1.8; });
      st.ions = st.ions.filter(function(o){ return !o.leave || o.leave < 1; });
      var q = cur(), p = pair(), s = C4.salt(p[0], p[1]), n = counts();
      st.pt += dt;
      if (st.phase === "build" && st.pt > .45 && st.ions.some(function(o){ return !o.leave && o.app < 1; })) st.pt = .3;
      if (st.phase === "build"){
        if (clearing()) st.pt = Math.min(st.pt, .2);
        else if (st.pt > .45){ st.pt = 0; if (n[0] < q.x) addIon(0); else if (n[1] < q.y) addIon(1); else if (!st.ions.some(function(o){ return o.leave; })){ st.phase = "verdict"; st.pt = 0; } }
      } else if (st.phase === "verdict"){
        if (st.auto && st.pt > 2.2){ st.phase = "fix"; st.pt = 0; }
      } else if (st.phase === "fix"){
        if (st.pt > .5){ st.pt = 0; if (n[0] > s.x) dropIon(0); else if (n[1] > s.y) dropIon(1); else if (n[0] < s.x) addIon(0); else if (n[1] < s.y) addIon(1); else { st.phase = "done"; st.pt = 0; } }
      } else if (st.phase === "done"){
        if (st.auto && st.pt > 3){ var ni = +prop.value + 1; if (ni >= st.cand.length){ cmp.set(String((+cmp.value + 1) % LIST.length)); geom(); fillCands(); } else prop.set(String(ni)); start(); }
      }
      k.redraw();
    });
    function lay(){ var W = c.W, H = c.H, mob = W < 460; return {W:W, H:H, mob:mob, nb:mob ? {x:12, y:10, w:W - 24, h:150} : {x:16, y:14, w:W * .56, h:160}, ct:mob ? {x:12, y:170, w:W - 24, h:66} : {x:W * .6 + 6, y:16, w:W * .4 - 22, h:158}, top:mob ? 246 : 184, yb:mob ? H - 92 : H - 20}; }
    k.draw(function(){
      var L = lay(), ctx = c.ctx, W = L.W, H = L.H, p = pair(), s = C4.salt(p[0], p[1]), q = cur(), n = landed(), Q = n[0] * p[0].q - n[1] * p[1].q;
      var neutral = Q === 0 && n[0] + n[1] > 0, simplest = neutral && n[0] === s.x && n[1] === s.y, juste = q.x === s.x && q.y === s.y;
      var showV = st.phase !== "build";
      c.clear();
      /* bureau en bois, mur clair */
      var gw = ctx.createLinearGradient(0, 0, 0, H); gw.addColorStop(0, "#d9c3a2"); gw.addColorStop(1, "#b8986f"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(110,75,40,.16)"; ctx.lineWidth = 1.2; var rg = C4.rnd(5); for (var i = 0; i < 18; i++){ var gy = rg() * H; ctx.beginPath(); ctx.moveTo(0, gy); ctx.bezierCurveTo(W * .3, gy + (rg() - .5) * 14, W * .7, gy + (rg() - .5) * 14, W, gy + (rg() - .5) * 8); ctx.stroke(); }
      /* ---- plateau tournant : un disque large, vu en légère plongée ---- */
      var Rm = Math.max(geo[0].R, geo[1].R), need = 3 * Rm, sb = Math.sin(st.v.b), cb = Math.cos(st.v.b), thick = 12;
      st.ions.forEach(function(o){ var tt = o.tgt || [0, 0, 0]; if (!o.leave) need = Math.max(need, Math.sqrt(tt[0] * tt[0] + tt[2] * tt[2]) + o.g.R + .45); });
      st.need = st.need ? st.need + (need - st.need) * .1 : need; need = st.need;
      var legH = 26, availH = L.yb - L.top - legH - 8, Pr = W * .41, sc = Math.min(Pr / need, 40 / Rm);
      /* hauteur occupée : bord arrière du disque (ou sommet des ions du fond) jusqu'au bord avant et à l'épaisseur */
      var zb = 0; st.ions.forEach(function(o){ if (!o.leave && o.tgt) zb = Math.min(zb, o.tgt[2]); });
      var hUse = Pr * sb + Math.max(Pr * sb, (-zb * sb + 2 * Rm * cb) * sc) + thick;
      if (hUse > availH){ var fk = availH / hUse; Pr *= fk; sc *= fk; }
      st.Pr = st.Pr ? st.Pr + (Pr - st.Pr) * .12 : Pr; st.sc += (sc - st.sc) * .12; Pr = st.Pr; sc = st.sc;
      var Rpl = Pr / sc, cx = W / 2, cy = L.yb - 10 - thick - Pr * sb;
      var rim = [], rimB = [];
      for (var ai = 0; ai <= 72; ai++){ var th = ai / 72 * 6.2832; rim.push(V3.proj([Rpl * Math.cos(th), 0, Rpl * Math.sin(th)], st.v, sc, cx, cy)); }
      rim.forEach(function(pp){ rimB.push({x:pp.x, y:pp.y + thick}); });
      var c0 = V3.proj([0, 0, 0], st.v, sc, cx, cy);
      V3.shadow(ctx, c0.x, c0.y + thick + 6, Pr * 1.06, Pr * sb * 1.05 + 6, .34);
      function poly(pts){ ctx.beginPath(); pts.forEach(function(pp, j){ if (j) ctx.lineTo(pp.x, pp.y); else ctx.moveTo(pp.x, pp.y); }); ctx.closePath(); }
      /* tranche du disque : on ne dessine que la moitié avant */
      var gsd = ctx.createLinearGradient(cx - Pr, 0, cx + Pr, 0); gsd.addColorStop(0, "#3e4859"); gsd.addColorStop(.5, "#6e7b8f"); gsd.addColorStop(1, "#353e4d");
      ctx.fillStyle = gsd; ctx.beginPath(); ctx.ellipse(cx, c0.y + thick, Pr, Pr * sb, 0, 0, Math.PI); ctx.lineTo(cx - Pr, c0.y); ctx.ellipse(cx, c0.y, Pr, Pr * sb, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
      var tg = ctx.createRadialGradient(cx - Pr * .3, c0.y - Pr * sb * .5, Pr * .05, cx, c0.y, Pr * 1.05); tg.addColorStop(0, "#f6f8fb"); tg.addColorStop(.55, "#c9d1dc"); tg.addColorStop(1, "#8794a8");
      ctx.fillStyle = tg; ctx.beginPath(); ctx.ellipse(cx, c0.y, Pr, Pr * sb, 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.5; ctx.stroke();
      /* sillons concentriques : on voit le plateau tourner */
      ctx.save(); ctx.strokeStyle = "rgba(70,82,100,.13)"; ctx.lineWidth = 1; for (var ring = .35; ring < .97; ring += .2){ ctx.beginPath(); ctx.ellipse(cx, c0.y, Pr * ring, Pr * sb * ring, 0, 0, 6.2832); ctx.stroke(); }
      var mk = V3.proj([Rpl * .9, 0, 0], st.v, sc, cx, cy); ctx.fillStyle = "rgba(70,82,100,.35)"; ctx.beginPath(); ctx.ellipse(mk.x, mk.y, 5, 5 * sb, 0, 0, 6.2832); ctx.fill(); ctx.restore();
      /* ions : ombres puis atomes triés en profondeur */
      var items = [], labs = [];
      st.ions.forEach(function(o){
        var g = o.g, ap = C4.ease(o.app), lv = o.leave ? C4.ease(o.leave) : 0, lift = (1 - ap) * 4 + lv * 5, al = Math.min(ap, 1 - lv);
        var base = [o.pos[0], o.pos[1] + lift, o.pos[2]];
        if (al > .05){ var sq = V3.proj([o.pos[0], 0, o.pos[2]], st.v, sc, cx, cy); V3.shadow(ctx, sq.x, sq.y, g.R * sc * .95, g.R * sc * .95 * sb, .24 * al); V3.shadow(ctx, sq.x, sq.y, g.R * sc * .5, g.R * sc * .5 * sb, .5 * al); /* ombre de contact */ }
        var pts = g.atoms.map(function(a){ var w = V3.spin(a.p, o.ang[0], o.ang[1]); return V3.proj([base[0] + w[0], base[1] + w[1], base[2] + w[2]], st.v, sc, cx, cy); });
        g.bonds.forEach(function(b){ items.push({z:(pts[b[0]].z + pts[b[1]].z) / 2 - .05, bond:[pts[b[0]], pts[b[1]]], n:b[2], al:al}); });
        g.atoms.forEach(function(a, j){ items.push({z:pts[j].z, p:pts[j], a:a, al:al}); });
        var ctr = V3.proj(base, st.v, sc, cx, cy), first = st.ions.filter(function(o2){ return o2.kind === o.kind && !o2.leave; })[0] === o; if (false) labs.push({x:ctr.x, y:ctr.y - (g.poly ? g.R * sc * .75 : g.atoms[0].r * sc * ctr.s) - 10, t:ionU(o.kind ? p[1] : p[0], !o.kind), leave:o.leave});
      });
      items.sort(function(a1, b1){ return a1.z - b1.z; }).forEach(function(it){ if (it.bond){ ctx.save(); ctx.globalAlpha = it.al; V3.bondN(ctx, it.bond[0], it.bond[1], Math.max(2, sc * .2), "#8d99aa", it.n); ctx.restore(); } else V3.ball(ctx, it.p.x, it.p.y, it.a.r * sc * it.p.s, it.a.col, it.al); });
      /* ---- cahier et compteur : dessinés APRÈS les ions, qui tombent donc derrière eux ---- */
      function panels(){
      /* cahier */
      var nb = L.nb; ctx.save(); ctx.translate(nb.x + nb.w / 2, nb.y + nb.h / 2); ctx.rotate(-.012); ctx.shadowColor = "rgba(40,25,10,.3)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; ctx.fillStyle = "#fdfdf8"; ctx.fillRect(-nb.w / 2, -nb.h / 2, nb.w, nb.h); ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(90,140,200,.22)"; ctx.lineWidth = 1; for (var gx = -nb.w / 2 + 8; gx < nb.w / 2; gx += 8){ ctx.beginPath(); ctx.moveTo(gx, -nb.h / 2); ctx.lineTo(gx, nb.h / 2); ctx.stroke(); } for (var gy2 = -nb.h / 2 + 8; gy2 < nb.h / 2; gy2 += 8){ ctx.beginPath(); ctx.moveTo(-nb.w / 2, gy2); ctx.lineTo(nb.w / 2, gy2); ctx.stroke(); }
      ctx.strokeStyle = "rgba(210,60,60,.55)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-nb.w / 2 + 26, -nb.h / 2); ctx.lineTo(-nb.w / 2 + 26, nb.h / 2); ctx.stroke(); ctx.restore();
      var ink = "#1f3a8f", grey = "#7d8796", x0 = nb.x + 36, dim = showV && !juste;
      S.draw.text(c, s.nom.charAt(0).toUpperCase() + s.nom.slice(1) + " :", x0, nb.y + 22, {size:L.mob ? 15 : 16, color:ink, align:"left", weight:700});
      var fsz = L.mob ? 28 : 32, fy = nb.y + (L.mob ? 54 : 60);
      ctx.save(); ctx.font = "700 " + fsz + "px Mulish, system-ui, sans-serif"; var fw = ctx.measureText(C4.uni(q.f)).width; ctx.restore();
      S.draw.text(c, C4.uni(q.f), x0 + 6, fy, {size:fsz, color:dim ? grey : ink, align:"left", weight:700});
      if (dim) S.draw.line(c, x0 + 2, fy + 1, x0 + fw + 10, fy + 1, grey, 1.4);
      if (st.phase === "done" || (showV && juste)){
        if (juste) S.draw.text(c, "c'est la formule du composé", x0 + 6, nb.y + nb.h - (L.mob ? 26 : 30), {size:15, color:ink, align:"left", weight:700});
        else { var ft = "→ " + C4.uni(s.f), fz = L.mob ? 22 : 26; ctx.save(); ctx.font = "700 " + fz + "px Mulish, system-ui, sans-serif"; var fw2 = ctx.measureText(ft).width; ctx.restore(); fz = Math.max(14, Math.min(fz, fz * (nb.w - 50) / fw2));
          S.draw.text(c, ft, x0 + 6, nb.y + nb.h - (L.mob ? 26 : 30), {size:fz, color:ink, align:"left", weight:700}); }
      }
      var why = showV ? (juste ? "neutre, plus petits nombres" : q.why) : "";
      if (why) S.draw.text(c, why, x0 + 6, nb.y + (L.mob ? 88 : 98), {size:L.mob ? 13 : 14, color:"#4a5568", align:"left", weight:700});
      /* ---- compteur de charges ---- */
      var ct = L.ct; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = "#26303f"; C4.rr(ctx, ct.x, ct.y, ct.w, ct.h, 12); ctx.fill(); ctx.restore();
      var plus = n[0] * p[0].q, minus = n[1] * p[1].q, empty = n[0] + n[1] === 0, clr = clearing();
      /* pas de « +0 » ni de « −0 » ; plateau vide ou en train de se vider : ni « neutre », ni vert */
      function sg(v, sgn){ return v === 0 ? "0" : sgn + v; }
      var l1 = n[0] + " × (+" + p[0].q + ") = " + sg(plus, "+"), l2 = n[1] + " × (−" + p[1].q + ") = " + sg(minus, "−");
      var qT = clr ? "…" : (Q > 0 ? "+" : Q < 0 ? "−" : "") + Math.abs(Q), qC = clr || empty ? "#c9d2de" : Q === 0 ? "#8fe0ae" : "#ffd27a";
      var stT = clr ? "on vide le plateau…" : empty ? "plateau vide" : Q === 0 ? (simplest ? "neutre, simplifiée" : "neutre") : "pas neutre";
      if (L.mob){
        /* deux lignes, comme sur ordinateur */
        if (clr) S.draw.text(c, stT, ct.x + 16, ct.y + ct.h / 2, {size:14, color:"#c9d2de", weight:800, align:"left"});
        else { S.draw.text(c, l1, ct.x + 16, ct.y + 22, {size:14, color:"#9cc3ff", weight:800, align:"left"});
          S.draw.text(c, l2, ct.x + 16, ct.y + 45, {size:14, color:"#ffb3a6", weight:800, align:"left"}); }
        S.draw.text(c, "somme", ct.x + ct.w - 86, ct.y + ct.h / 2 + 1, {size:13, color:"#8a96a8", weight:800, align:"right"});
        S.draw.text(c, qT, ct.x + ct.w - 18, ct.y + ct.h / 2 + 1, {size:34, color:qC, weight:800, align:"right", mono:true});
      } else {
        S.draw.text(c, "COMPTEUR DE CHARGES", ct.x + ct.w / 2, ct.y + 18, {size:12, color:"#8a96a8", weight:800});
        if (!clr){ S.draw.text(c, l1, ct.x + ct.w / 2, ct.y + 42, {size:14, color:"#9cc3ff", weight:800});
          S.draw.text(c, l2, ct.x + ct.w / 2, ct.y + 62, {size:14, color:"#ffb3a6", weight:800}); }
        S.draw.text(c, "somme", ct.x + 18, ct.y + 106, {size:12, color:"#8a96a8", weight:800, align:"left"});
        S.draw.text(c, qT, ct.x + ct.w - 20, ct.y + 106, {size:44, color:qC, weight:800, align:"right", mono:true});
        S.draw.text(c, stT, ct.x + ct.w / 2, ct.y + ct.h - 14, {size:12, color:clr || empty ? "#c9d2de" : Q === 0 ? "#8fbf9f" : "#ffd27a", weight:700});
      }
      }
      panels();
      /* une étiquette par rangée, à gauche de la rangée */
      /* légende : rangée du fond = cations, rangée de devant = anions (ions posés) */
      var lgF = L.mob ? 14 : 15, lgy = L.top + 12, lgT = [0, 1].map(function(kd){ return n[kd] + " × " + ionU(kd ? p[1] : p[0], !kd); });
      ctx.save(); ctx.font = "800 " + lgF + "px Mulish, system-ui, sans-serif"; var lgW = lgT.map(function(t){ return ctx.measureText(t).width; }); ctx.restore();
      var lgx = W / 2 - (lgW[0] + lgW[1] + 2 * 22 + 28) / 2;
      ctx.save(); ctx.fillStyle = "rgba(255,250,240,.88)"; C4.rr(ctx, lgx - 10, lgy - 14, lgW[0] + lgW[1] + 2 * 22 + 28 + 20, 28, 14); ctx.fill(); ctx.restore();
      [0, 1].forEach(function(kd){ V3.ball(ctx, lgx + 8, lgy, 8, geo[kd].atoms[0].col); S.draw.text(c, lgT[kd], lgx + 22, lgy + .5, {size:lgF, color:kd ? "#9b2a17" : "#1f4b9e", weight:800, align:"left"});
        lgx += lgW[kd] + 22; if (!kd){ S.draw.text(c, "·", lgx + 14, lgy, {size:lgF, color:"#6b5a44", weight:800}); lgx += 28; } });
      /* ---- lectures ---- */
      ro.set(0, clearing() ? "…" : (Q > 0 ? "+" : Q < 0 ? "−" : "") + Math.abs(Q) + " (" + n[0] + " × " + (p[0].q > 1 ? "+" + p[0].q : "+1") + ", " + n[1] + " × −" + p[1].q + ")");
      ro.set(1, st.phase === "build" ? "pose des ions…" : juste ? "neutre, plus petits nombres" : q.why);
      ro.set(2, showV ? C4.sub(s.f) : "…");
      var expl = q.x + " × (+" + p[0].q + ") + " + q.y + " × (−" + p[1].q + ") = " + (q.x * p[0].q - q.y * p[1].q > 0 ? "+" : "") + (q.x * p[0].q - q.y * p[1].q).toString().replace("-", "−");
      if (st.phase === "build") nt.set("Proposition « " + C4.sub(q.f) + " » pour " + du(s.nom, "le ") + " : les ions " + ionH(p[0], 1) + " et " + ionH(p[1], 0) + " se posent sur le plateau.", "");
      else if (juste) nt.set("<b>" + C4.sub(q.f) + "</b> : " + expl + ", et " + q.x + " et " + q.y + " n'ont pas de diviseur commun autre que 1. C'est la formule " + du(s.nom, "du ") + ".", "");
      else nt.set("<b>" + C4.sub(q.f) + "</b> (" + q.why + ") : " + expl + (q.x * p[0].q === q.y * p[1].q ? ", c'est neutre, mais " + q.x + " et " + q.y + " se divisent par " + C4.gcd(q.x, q.y) : "") + ". La formule juste est <b>" + C4.sub(s.f) + "</b> : " + s.x + " × (+" + p[0].q + ") + " + s.y + " × (−" + p[1].q + ") = 0." + (st.phase === "done" ? "" : " Clique sur « Comparer avec la formule juste » pour voir les ions changer."), "");
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c01-charges", ch:"c01", tag:"Exploration",
  titre:"Équilibrer les charges avec les indices",
  resume:"Une grande balance à fléau où les « poids » sont des charges : des cations en 3D d'un côté, des anions de l'autre. Le fléau se met d'aplomb quand la somme des charges est nulle, et la formule s'écrit.",
  but:"Choisis deux ions, puis règle x et y (curseurs, boutons − et + sous les plateaux, ou clic sur un plateau pour y ajouter un ion). Le plateau le plus chargé descend : ajoute des ions de l'autre côté jusqu'à ce que le fléau soit d'aplomb. La formule s'affiche quand les charges s'annulent ; elle est juste quand x et y sont aussi les plus petits possibles. Fais glisser le fond pour faire tourner les ions.",
  aRetenir:"Neutralité : x × (charge du cation) + y × (charge de l'anion) = 0, où x et y sont les indices de la formule. On prend les plus petits entiers possibles : si x et y ont un diviseur commun, on simplifie. Pour Al³⁺ et O²⁻ : 2 × (+3) = +6 et 3 × (−2) = −6, la somme est nulle, d'où Al₂O₃. Un ion polyatomique répété se met entre parenthèses : Ca₃(PO₄)₂.",
  piege:"Ne confonds pas indice et charge : dans Al₂O₃, le « 2 » compte les ions Al³⁺, il ne change pas leur charge. Et une balance d'aplomb ne suffit pas : Ca₂O₂ est neutre, mais la formule s'écrit CaO, avec les plus petits nombres. Enfin, la balance compare le nombre de charges + et − (des charges opposées ne pèsent pas) : ce n'est pas la masse des ions qu'elle mesure.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var c = k.canvas(470); V3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 480; });
    var cations = C4.CAT.filter(function(i){ return i.s !== "H"; });
    function ionU(i, plus){ return i.s === "OH" ? "HO⁻" : C4.ionUni(i, plus); }
    var st = {ang:0, w:0, t:0, auto:true, step:0, wait:1.2, hold:0, pre:0, v:{a:.4, b:.42, k:.05, user:0}, hits:[], pull:[0, 0], drag:null};
    function user(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    var ca = k.select("Cation", cations.map(function(i, n){ return [n, ionU(i, 1) + " — " + i.nom]; }), 11, function(){ user(); geo(); });
    var an = k.select("Anion", C4.AN.map(function(i, n){ return [n, ionU(i, 0) + " — " + i.nom]; }), 4, function(){ user(); geo(); });
    var X = k.slider("x (nombre de cations)", 1, 6, 1, 1, "", user), Y = k.slider("y (nombre d'anions)", 1, 6, 1, 1, "", user);
    var autoT = k.toggle("Démonstration automatique", true, function(v){ st.auto = v; st.wait = .8; st.hold = 0; });
    var ro = k.readouts(["Charges +", "Charges −", "Somme des charges", "Formule écrite"]);
    var nt = k.note("", "");
    /* couples de la démonstration : [cation, anion] (indices des listes) */
    function ci(s, q){ for (var i = 0; i < cations.length; i++) if (cations[i].s === s && cations[i].q === q) return i; return 0; }
    function ai(s){ for (var i = 0; i < C4.AN.length; i++) if (C4.AN[i].s === s) return i; return 0; }
    var PRE = [[ci("Al", 3), ai("O")], [ci("Ca", 2), ai("Cl")], [ci("Fe", 3), ai("SO4")], [ci("Na", 1), ai("PO4")], [ci("Ca", 2), ai("PO4")], [ci("NH4", 1), ai("SO4")], [ci("Mg", 2), ai("NO3")]];
    var gC, gA;
    /* un petit cation (Al³⁺, Fe³⁺, Mg²⁺…) est affiché à une taille lisible, comme les autres cations */
    function big(g){ if (!g.poly && g.R < .84){ g.atoms[0].r = .84; g.R = .84; } return g; }
    function geo(){ gC = big(V3.ion(cations[+ca.value])); gA = big(V3.ion(C4.AN[+an.value])); }
    geo();
    function lay(){
      var W = c.W, H = c.H, mob = W < 460, yB = mob ? H - 84 : H - 46, py = mob ? 196 : 166, hl = mob ? W * .32 : Math.min(200, W * .33), drop = mob ? 150 : 128;
      return {W:W, H:H, mob:mob, yB:yB, px:W / 2, py:py, hl:hl, drop:drop, pw:mob ? Math.min(124, W * .36 - 8) : 168, board:{x:W / 2 - (mob ? W / 2 - 10 : 190), y:10, w:mob ? W - 20 : 380, h:mob ? 104 : 92}};
    }
    function ends(L){ var a = st.ang; return [{x:L.px - L.hl * Math.cos(a), y:L.py - L.hl * Math.sin(a)}, {x:L.px + L.hl * Math.cos(a), y:L.py + L.hl * Math.sin(a)}]; }
    c.pointer(function(type, p){
      var L = lay();
      if (type === "move"){ var on = st.hits.some(function(h){ return p.x > h.x && p.x < h.x + h.w && p.y > h.y && p.y < h.y + h.h; }); c.cv.style.cursor = on ? "pointer" : "grab"; return; }
      if (type === "down"){
        for (var i = 0; i < st.hits.length; i++){ var h = st.hits[i]; if (p.x > h.x && p.x < h.x + h.w && p.y > h.y && p.y < h.y + h.h){ user(); var s = h.side ? Y : X; s.set(Math.max(1, Math.min(6, s.value + h.d))); st.pull[h.side] = 1; k.redraw(); return; } }
        st.drag = true; V3.orbit(st.v, type, p); return;
      }
      if (type === "drag" && st.drag){ V3.orbit(st.v, type, p); st.v.b = Math.max(.15, Math.min(.9, st.v.b)); return; }
      if (type === "up"){ st.drag = null; V3.orbit(st.v, type, p); }
    });
    var lp = k.loop(function(dt){
      st.t += dt;
      var A = cations[+ca.value], B = C4.AN[+an.value], x = X.value, y = Y.value, Pc = x * A.q, N = y * B.q;
      /* fléau : oscillation amortie vers l'inclinaison imposée par l'écart de charges */
      var dq = N - Pc, tg = dq === 0 ? 0 : (dq > 0 ? 1 : -1) * Math.max(.16, Math.min(.3, Math.abs(dq) * .07)); st.w += (-(st.ang - tg) * 26 - st.w * 4.2) * dt; st.ang += st.w * dt;
      st.pull = st.pull.map(function(v){ return Math.max(0, v - dt * 3); });
      if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null) st.v.a += dt * .45;
      if (st.auto){
        if (Pc !== N){ st.wait -= dt; if (st.wait <= 0){ st.wait = 1.15; if (Pc < N){ X.set(x + 1); st.pull[0] = 1; } else { Y.set(y + 1); st.pull[1] = 1; } } }
        else { st.hold += dt; if (st.hold > 3.4){ st.hold = 0; st.pre = (st.pre + 1) % PRE.length; ca.set(PRE[st.pre][0]); an.set(PRE[st.pre][1]); geo(); X.set(1); Y.set(1); st.wait = 1.2; } }
      }
      k.redraw();
    });
    /* un ion en 3D à l'écran */
    function drawIon(ctx, g, cx, cy, sc, spin){
      var v = {a:st.v.a + spin, b:st.v.b, k:.05};
      var pts = g.atoms.map(function(a){ return V3.proj(a.p, v, sc, cx, cy); });
      var items = [];
      g.bonds.forEach(function(b){ items.push({z:(pts[b[0]].z + pts[b[1]].z) / 2 - .05, b:b}); });
      g.atoms.forEach(function(a, j){ items.push({z:pts[j].z, j:j}); });
      items.sort(function(p, q){ return p.z - q.z; }).forEach(function(it){
        if (it.b) V3.bondN(ctx, pts[it.b[0]], pts[it.b[1]], Math.max(2, sc * .2), "#8d99aa", it.b[2]);
        else V3.ball(ctx, pts[it.j].x, pts[it.j].y, g.atoms[it.j].r * sc * pts[it.j].s, g.atoms[it.j].col);
      });
    }
    /* plateau suspendu : n ions rangés par rangées de 3 ; une anse rectangulaire garde les fils loin des ions */
    function pan(ctx, L, e, n, g, side, col){
      var pw = L.pw, cx = e.x, top = e.y, py = e.y + L.drop + st.pull[side] * 6, barY = top + 22;
      /* rayon affiché : 3 ions tiennent dans la coupelle ; un ion simple garde sa taille relative, sans devenir minuscule */
      var rMax = Math.min(25, pw * .9 / 6.3), rpx = g.poly ? rMax : rMax * Math.max(.75, Math.min(1, g.R / 1.15)), sc = rpx / g.R;
      /* suspente : crochet, barre, puis deux tiges verticales jusqu'au bord de la coupelle */
      ctx.save(); ctx.strokeStyle = "rgba(80,92,110,.8)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, top + 4); ctx.lineTo(cx, barY); ctx.moveTo(cx - pw * .48, barY); ctx.lineTo(cx - pw * .48, py - 1); ctx.moveTo(cx + pw * .48, barY); ctx.lineTo(cx + pw * .48, py - 1); ctx.stroke();
      var gbar = ctx.createLinearGradient(0, barY - 3, 0, barY + 3); gbar.addColorStop(0, "#d9e0e8"); gbar.addColorStop(1, "#6b7788"); ctx.strokeStyle = gbar; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx - pw * .48, barY); ctx.lineTo(cx + pw * .48, barY); ctx.stroke(); ctx.restore();
      V3.ball(ctx, cx, top + 3, 5, "#8b98aa");
      /* ions (rangée du haut d'abord, posée dans les creux de la rangée du bas) */
      var per = 3, cell = rpx * 2.1, list = [];
      for (var i = 0; i < n; i++){ var r = Math.floor(i / per), inRow = Math.min(per, n - r * per), cI = i % per; list.push({x:cx + (cI - (inRow - 1) / 2) * cell * (1 - r * .08), y:py - rpx * .9 - r * cell * .66, r:r, i:i}); }
      list.sort(function(p, q){ return q.r - p.r; }).forEach(function(o){ if (!o.r){ V3.shadow(ctx, o.x, py - 1, rpx * .95, 3.5, .3); V3.shadow(ctx, o.x, py - 1, rpx * .45, 2, .45); } drawIon(ctx, g, o.x, o.y, sc, o.i * 1.3 + side * .7); });
      /* coupelle en métal (devant les ions) */
      var gp = ctx.createLinearGradient(cx - pw / 2, 0, cx + pw / 2, 0); gp.addColorStop(0, "#8793a3"); gp.addColorStop(.45, "#eef2f6"); gp.addColorStop(1, "#77839a");
      ctx.fillStyle = gp; ctx.beginPath(); ctx.moveTo(cx - pw / 2, py); ctx.quadraticCurveTo(cx, py + 26, cx + pw / 2, py); ctx.quadraticCurveTo(cx, py + 8, cx - pw / 2, py); ctx.fill();
      ctx.strokeStyle = "rgba(60,72,90,.5)"; ctx.lineWidth = 1; ctx.stroke();
      return py;
    }
    k.draw(function(){
      var L = lay(), ctx = c.ctx, W = L.W, H = L.H, A = cations[+ca.value], B = C4.AN[+an.value], x = X.value, y = Y.value;
      var Pc = x * A.q, N = y * B.q, g = C4.gcd(x, y), neutral = Pc === N, simplest = g === 1, s = C4.salt(A, B);
      var f = (x === 1 ? A.s : (A.poly ? "(" + A.s + ")" : A.s) + x) + (y === 1 ? B.s : (B.poly ? "(" + B.s + ")" : B.s) + y);
      c.clear();
      /* laboratoire : mur, paillasse */
      var gw = ctx.createLinearGradient(0, 0, 0, L.yB); gw.addColorStop(0, "#f4f7fb"); gw.addColorStop(1, "#dde6f0"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, L.yB);
      ctx.strokeStyle = "rgba(120,140,165,.12)"; ctx.lineWidth = 1; for (var yy = 24; yy < L.yB; yy += 36){ ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); for (var xx = (yy / 36 % 2) * 30; xx < W; xx += 60){ ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, Math.min(L.yB, yy + 36)); ctx.stroke(); } }
      var gb = ctx.createLinearGradient(0, L.yB, 0, H); gb.addColorStop(0, "#5b6778"); gb.addColorStop(.15, "#3f4a5b"); gb.addColorStop(1, "#232b37"); ctx.fillStyle = gb; ctx.fillRect(0, L.yB, W, H - L.yB);
      ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, L.yB, W, 1.5);
      /* tableau : bilan des charges et formule */
      var bd = L.board; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = "#26303f"; C4.rr(ctx, bd.x, bd.y, bd.w, bd.h, 12); ctx.fill(); ctx.restore();
      var sum = Pc - N, sumT = sum > 0 ? "+" + sum : sum < 0 ? "−" + (-sum) : "0";
      S.draw.text(c, x + " × (+" + A.q + ") + " + y + " × (−" + B.q + ") = " + sumT, bd.x + bd.w / 2, bd.y + 22, {size:L.mob ? 15 : 16, color:neutral ? "#8fe0ae" : "#ffd27a", weight:800});
      var big = neutral ? (simplest ? C4.uni(f) : C4.uni(f) + " → " + C4.uni(s.f)) : Pc + " charge" + (Pc > 1 ? "s" : "") + " + contre " + N + " charge" + (N > 1 ? "s" : "") + " −";
      S.draw.text(c, big, bd.x + bd.w / 2, bd.y + (L.mob ? 56 : 54), {size:neutral ? (L.mob ? 28 : 30) : (L.mob ? 19 : 22), color:neutral ? (simplest ? "#f4efe4" : "#ffd27a") : "#ffd27a", weight:800});
      S.draw.text(c, neutral ? (simplest ? "neutre, plus petits indices : formule juste" : "neutre, mais à simplifier (÷ " + g + ")") : (Pc > N ? "trop de charges + : ajoute des anions" : "trop de charges − : ajoute des cations"), bd.x + bd.w / 2, bd.y + bd.h - (L.mob ? 15 : 13), {size:13, color:neutral ? "#8fbf9f" : "#c9d3df", weight:700});
      /* pied et fléau */
      var px = L.px, py = L.py, E = ends(L);
      V3.shadow(ctx, px, L.yB + 2, 70, 8, .35);
      var gpl = ctx.createLinearGradient(px - 60, 0, px + 60, 0); gpl.addColorStop(0, "#5c6778"); gpl.addColorStop(.45, "#a9b4c2"); gpl.addColorStop(1, "#4b5565"); ctx.fillStyle = gpl; C4.rr(ctx, px - 62, L.yB - 18, 124, 18, 5); ctx.fill();
      var gc = ctx.createLinearGradient(px - 9, 0, px + 9, 0); gc.addColorStop(0, "#6b7788"); gc.addColorStop(.4, "#dfe5ec"); gc.addColorStop(1, "#5a6576"); ctx.fillStyle = gc; ctx.fillRect(px - 8, py, 16, L.yB - 18 - py);
      /* aiguille et cadran */
      ctx.save(); ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.beginPath(); ctx.moveTo(px - 34, py + 58); ctx.arc(px, py + 58, 34, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(60,72,90,.5)"; ctx.lineWidth = 1; ctx.stroke();
      for (var tI = -3; tI <= 3; tI++){ var ta = -Math.PI / 2 + tI * .25; ctx.beginPath(); ctx.moveTo(px + Math.cos(ta) * 28, py + 58 + Math.sin(ta) * 28); ctx.lineTo(px + Math.cos(ta) * 33, py + 58 + Math.sin(ta) * 33); ctx.strokeStyle = tI === 0 ? "#24775a" : "rgba(60,72,90,.6)"; ctx.lineWidth = tI === 0 ? 2.5 : 1; ctx.stroke(); }
      ctx.restore();
      var na = -Math.PI / 2 + st.ang * 2.2; S.draw.line(c, px, py + 58, px + Math.cos(na) * 30, py + 58 + Math.sin(na) * 30, neutral ? "#24775a" : "#c0321d", 2.5);
      var gbe = ctx.createLinearGradient(0, py - 6, 0, py + 6); gbe.addColorStop(0, "#d9e0e8"); gbe.addColorStop(.5, "#8a96a6"); gbe.addColorStop(1, "#56616f");
      ctx.save(); ctx.strokeStyle = gbe; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(E[0].x, E[0].y); ctx.lineTo(E[1].x, E[1].y); ctx.stroke(); ctx.restore();
      V3.ball(ctx, px, py, 9, neutral ? "#3aa06b" : "#8b98aa");
      /* plateaux */
      var py0 = pan(ctx, L, E[0], x, gC, 0, "#1f4b9e"), py1 = pan(ctx, L, E[1], y, gA, 1, "#c0321d");
      /* étiquettes sous les plateaux, boutons − et + */
      st.hits = [];
      [[E[0], py0, x, A, 1, "#1f4b9e", Pc, 0], [E[1], py1, y, B, 0, "#c0321d", N, 1]].forEach(function(o){
        var e = o[0], ly = o[1] + 30, side = o[7];
        S.draw.text(c, o[2] + " × " + ionU(o[3], o[4]), e.x, ly, {size:L.mob ? 15 : 16, color:o[5], weight:800, bg:"rgba(255,255,255,.92)"});
        S.draw.text(c, (side ? "−" : "+") + o[6], e.x, ly + 26, {size:L.mob ? 18 : 20, color:o[5], weight:800});
        [[-1, e.x - 44], [1, e.x + 44]].forEach(function(bt){ var bx = bt[1], by = ly + 26; st.hits.push({side:side, d:bt[0], x:bx - 15, y:by - 15, w:30, h:30});
          ctx.save(); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bx, by, 10, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore();
          S.draw.text(c, bt[0] < 0 ? "−" : "+", bx, by + 1, {size:14, color:"#5f6b7a", weight:800}); });
        st.hits.push({side:side, d:1, x:e.x - L.pw / 2, y:o[1] - 70, w:L.pw, h:84});
      });
      /* lectures */
      ro.set(0, "+" + Pc); ro.set(1, "−" + N); ro.set(2, (Pc - N > 0 ? "+" : Pc - N < 0 ? "−" : "") + Math.abs(Pc - N)); ro.set(3, neutral && !simplest ? C4.sub(f) + " → " + C4.sub(s.f) : C4.sub(f));
      if (!neutral) nt.set(x + (x > 1 ? " ions " : " ion ") + C4.ionHtml(A, 1) + (x > 1 ? " portent +" : " porte +") + Pc + ", " + y + (y > 1 ? " ions " : " ion ") + (B.s === "OH" ? "HO<sup>−</sup>" : C4.ionHtml(B, 0)) + (y > 1 ? " portent −" : " porte −") + N + " : la somme vaut " + (Pc > N ? "+" : "−") + Math.abs(Pc - N) + ", le plateau " + (Pc > N ? "des cations" : "des anions") + " descend. Ajoute " + (Pc > N ? "des anions." : "des cations."), "warn");
      else if (!simplest) nt.set("Les charges s'annulent (+" + Pc + " − " + N + " = 0), mais x et y se divisent tous les deux par " + g + " : la formule s'écrit <b>" + C4.sub(s.f) + "</b> (" + s.nom + ").", "warn");
      else nt.set("Neutre avec les plus petits indices : " + x + " × (+" + A.q + ") = +" + Pc + " et " + y + " × (−" + B.q + ") = −" + N + ", somme nulle. Formule <b>" + C4.sub(f) + "</b> : " + s.nom + "." + (s.note ? " " + s.note : ""), "ok");
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c01-neutralisation", ch:"c01", tag:"Sels",
  titre:"Acide + base → sel + eau",
  resume:"Mélange un acide et une base et regarde les ions H⁺ et OH⁻ s'associer en eau pendant que le sel se forme.",
  but:"Choisis un acide et une base, puis clique sur « Mélanger » : chaque H⁺ trouve un OH⁻ pour former H₂O ; les autres ions s'assemblent en sel. Compte-les !",
  aRetenir:"Acide + base → sel + eau. Le sel garde le cation de la base et l'anion de l'acide. Les coefficients se trouvent en égalant le nombre de H⁺ cédés et de OH⁻ captés.",
  piege:"Le sel n'est pas « neutre » parce qu'il s'appelle sel de table : NaCl n'est que l'un des sels possibles. Et H₂O n'est pas un sel.",
  build:function(k, S){
    var c = k.canvas(330), P = S.draw.palette;
    var acids = [["HCl","Cl",1,"acide chlorhydrique"],["HNO3","NO3",1,"acide nitrique"],["H2SO4","SO4",2,"acide sulfurique"],["H3PO4","PO4",3,"acide phosphorique"]];
    var bases = [["NaOH","Na",1,"hydroxyde de sodium"],["KOH","K",1,"hydroxyde de potassium"],["Mg(OH)2","Mg",2,"hydroxyde de magnésium"],["Ca(OH)2","Ca",2,"hydroxyde de calcium"],["Al(OH)3","Al",3,"hydroxyde d'aluminium"]];
    var A = k.select("Acide", acids.map(function(a, i){ return [i, C4.uni(a[0]) + " — " + a[3]]; }), 2);
    var B = k.select("Base", bases.map(function(a, i){ return [i, C4.uni(a[0]) + " — " + a[3]]; }), 3);
    var ro = k.readouts(["Sel formé", "H₂O formées", "H⁺ et OH⁻ comptés"]);
    var nt = k.note("", "ok");
    var an = C4.anim(k, 4.2);
    k.button("▶ Mélanger", function(){ an.go(); }, true); k.button("↺ Séparer", function(){ an.stop(); an.p = 0; });
    [A.el, B.el].forEach(function(e){ e.addEventListener("change", function(){ an.stop(); an.p = 0; }); });
    an.p = 0;
    var rd = C4.rnd(21), U = []; for (var i = 0; i < 40; i++) U.push([rd(), rd()]);
    function get(){
      var a = acids[+A.value], b = bases[+B.value], n = a[2], m = b[2], g = C4.gcd(n, m), xa = m / g, yb = n / g;
      var catI = C4.CAT.filter(function(i){ return i.s === b[1] && i.q === m; })[0], anI = C4.AN.filter(function(i){ return i.s === a[1]; })[0];
      return {a:a, b:b, n:n, m:m, xa:xa, yb:yb, catI:catI, anI:anI, sel:C4.salt(catI, anI), H:xa * n, water:xa * n};
    }
    k.draw(function(){
      var d = get(), W = c.W, ctx = c.ctx, p = an.p, ph = C4.ph;
      C4.bg(c, 296);
      function t(co, f){ return (co > 1 ? co + " " : "") + C4.uni(f); }
      var s = t(d.xa, d.a[0]) + "  +  " + t(d.yb, d.b[0]) + "  →  " + t(1, d.sel.f) + "  +  " + t(d.water, "H2O");
      S.draw.text(c, s, W / 2, 26, {size:W < 480 ? 15 : 20, color:P.ink, math:true});
      /* bécher */
      var bx = 12, by = 52, bw = W - 24, bh = 220, mid = bx + bw / 2;
      C4.beaker2(c, bx, by, bw, bh, .74, p < .5 ? "#cfe3f5" : "#d3ece3", {alpha:.55, ticks:0});
      var hx = ctx; ctx.save(); ctx.fillStyle = "rgba(192,50,29,.07)"; ctx.fillRect(bx + 2, by + bh * .26, bw / 2 - 2, bh * .74 - 4); ctx.fillStyle = "rgba(31,75,158,.07)"; ctx.fillRect(mid, by + bh * .26, bw / 2 - 2, bh * .74 - 4); ctx.restore();
      var vis = 1 - ph(p, 0, .12);
      if (vis > 0.02){ ctx.save(); ctx.globalAlpha = vis; S.draw.line(c, mid, by + bh * .28, mid, by + bh - 4, P.grey, 2, [5, 4]); ctx.restore(); }
      C4.t(c, "acide", bx + bw * .25, by + bh * .17, {color:P.red, size:13}); C4.t(c, "base", bx + bw * .75, by + bh * .17, {color:P.acc, size:13});
      var top = by + bh * .32, hgt = bh * .56, rH = 9, rI = 12.5, mv = ph(p, .1, .5), mg = ph(p, .5, .72), ar = ph(p, .5, 1);
      var seq = [], ci = 0, ai = 0; while (ci < d.yb || ai < d.xa){ if (ci < d.yb) seq.push(["c", ci++]); if (ai < d.xa) seq.push(["a", ai++]); }
      var rowY = by + bh - 24, gap = Math.min(34, (bw - 40) / Math.max(1, seq.length));
      /* paires H+ / OH- */
      for (var i = 0; i < d.H; i++){
        var hx0 = bx + 14 + U[i][0] * (bw / 2 - 34), hy0 = top + U[i][1] * hgt, ox0 = mid + 12 + U[i + 10][0] * (bw / 2 - 34), oy0 = top + U[i + 10][1] * hgt;
        var mx = mid - (d.H - 1) * 16 + i * 32, my = top + hgt * .42;
        if (mg < .01){
          C4.ion(c, C4.lerp(hx0, mx - rH, mv), C4.lerp(hy0, my, mv), rH, P.red, "H⁺", {size:10});
          C4.ion(c, C4.lerp(ox0, mx + rH, mv), C4.lerp(oy0, my, mv), rH + 1, P.acc, "OH⁻", {size:9});
        } else {
          var wy = C4.lerp(my, top - 6 + (i % 2) * 14, ar);
          S.draw.glow(c, mx, wy, 22, P.teal, .35 * (1 - ar));
          ctx.save(); S.draw.rrect(c, mx - 19, wy - 10, 38, 20, 10); ctx.fillStyle = P.teal; ctx.fill(); ctx.restore();
          S.draw.text(c, "H₂O", mx, wy + .5, {size:12, color:"#fff"});
        }
      }
      /* ions spectateurs → rangée du sel */
      seq.forEach(function(q, j){
        var isC = q[0] === "c", idx = q[1];
        var sx = isC ? bx + bw / 2 + 20 + U[20 + idx][0] * (bw / 2 - 52) : bx + 20 + U[25 + idx][0] * (bw / 2 - 52), sy = top + 16 + U[(isC ? 30 : 35) + idx][1] * (hgt - 30);
        var ex = mid + (j - (seq.length - 1) / 2) * gap, x = C4.lerp(sx, ex, ar), y = C4.lerp(sy, rowY, ar);
        if (isC) C4.ion(c, x, y, rI, P.violet, C4.uni(d.catI.s) + (d.catI.q > 1 ? ["", "", "²", "³"][d.catI.q] : "") + "⁺", {size:d.catI.q > 1 ? 9.5 : 10.5});
        else C4.ion(c, x, y, rI + 4, P.amber, C4.uni(d.anI.s) + (d.anI.q > 1 ? ["", "", "²", "³"][d.anI.q] : "") + "⁻", {size:d.anI.s.length > 2 ? 9 : 11});
      });
      if (p >= 1){ S.draw.label(c, "sel formé : " + C4.uni(d.sel.f), mid, rowY - 30, {color:P.green, size:13}); }
      C4.t(c, p >= 1 ? d.H + " H⁺ + " + d.H + " OH⁻ → " + d.water + " H₂O" : d.H + " H⁺ (acide)   et   " + d.H + " OH⁻ (base)", mid, by + bh + 14, {color:P.ink, size:12.5, base:"middle"});
      ro.set(0, C4.sub(d.sel.f)); ro.set(1, d.water); ro.set(2, d.H + " H⁺ = " + d.H + " OH⁻");
      nt.set("<b>" + d.sel.nom.charAt(0).toUpperCase() + d.sel.nom.slice(1) + "</b> : " + d.H + " H⁺ + " + d.H + " OH⁻ → " + d.water + " H₂O. Les " + d.xa + " anion(s) " + C4.ionHtml(d.anI, 0) + " et les " + d.yb + " cation(s) " + C4.ionHtml(d.catI, 1) + " restent dans le sel.", "ok");
    });
  }
});
