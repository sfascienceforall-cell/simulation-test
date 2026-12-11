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
  {s:"Cu", q:2, nom:"cuivre (II)"}, {s:"Fe", q:2, nom:"fer (II)"}, {s:"Fe", q:3, nom:"fer (III)"}, {s:"Al", q:3, nom:"aluminium"}, {s:"Pb", q:2, nom:"plomb (II)"}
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
  if (ca.s === "Fe" && ca.q === 3 && an.s === "CO3"){ note = "Le carbonate de fer (III) n'existe pas : en solution on obtient plutôt Fe(OH)₃ et du CO₂."; }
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
  id:"c4-c01-quiz", ch:"c01", tag:"Défi",
  titre:"Nom, formule : juste ou fausse ?",
  resume:"Un quiz sans fin à trois modes : retrouve le nom, chasse la formule fautive ou construis-la toi-même sur la balance des charges.",
  but:"Choisis un mode et un niveau. En mode « Construis-la », ajoute ou retire des ions sur la balance des charges jusqu'à ce qu'elle soit d'aplomb, puis valide. Après chaque réponse, les ions s'assemblent en une unité neutre. Objectif : une série de 5 bonnes réponses.",
  aRetenir:"Pour écrire ou contrôler une formule : 1) repère les ions et leurs charges, 2) prends autant de cations et d'anions qu'il faut pour que la somme des charges soit nulle, 3) garde les plus petits nombres possibles. Le nom se lit « anion de cation » : sulfate d'aluminium = Al₂(SO₄)₃.",
  piege:"Ca₂SO₄ ou Al₂SO₄ semblent « normaux » mais les charges ne s'annulent pas. Et Ca₂(SO₄)₂ est neutre, mais pas simplifié : la formule s'écrit CaSO₄. Un ion polyatomique reste un bloc : parenthèses dès qu'il en faut plus d'un.",
  build:function(k, S){
    var c = k.canvas(350), P = S.draw.palette, st = {score:0, n:0, done:false, streak:0, best:0, hist:[], cnt:[1, 1], anim:null, wins5:0};
    var mode = k.seg("Mode", [["nom","Formule → nom"],["jf","Juste ou fausse ?"],["cons","Construis-la"]], "cons", function(){ next(); });
    var lev = k.seg("Niveau", [[1,"1"],[2,"2"],[3,"3"]], 1, function(){ next(); });
    var ro = k.readouts(["Score", "Série en cours (record)"]);
    var fb = k.note("", "");
    var btns = [];
    for (var i = 0; i < 4; i++) (function(i){ btns.push(k.button("…", function(){ answer(i); })); })(i);
    var A = C4.anim(k, 1.4);
    function pool(){
      var L = +lev.value;
      var cats = C4.CAT.filter(function(x){ return x.s !== "H" && (L === 1 ? ["Na","K","Mg","Ca","Zn"].indexOf(x.s) >= 0 : L === 2 ? x.s !== "Fe" && x.s !== "Ag" : true); });
      var ans = C4.AN.filter(function(x){ return L === 1 ? ["Cl","O","S","OH"].indexOf(x.s) >= 0 : L === 2 ? ["Cl","O","S","OH","NO3","SO4","CO3"].indexOf(x.s) >= 0 : true; });
      return {cats:cats, ans:ans};
    }
    function ok(a, b){ return !C4.salt(a, b).note; }
    function pick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
    function next(){
      var p = pool(), a, b, tries = 0;
      do { a = pick(p.cats); b = pick(p.ans); tries++; } while ((!ok(a, b) || (mode.value === "cons" && +lev.value > 1 && a.q === b.q && tries < 20)) && tries < 80);
      var s = C4.salt(a, b);
      st.done = false; st.n0 = a; st.n1 = b; st.s = s; st.cnt = [1, 1]; st.good = 0; A.stop(); st.lastOk = null;
      if (mode.value === "nom"){
        var opts = [s.nom], guard = 0;
        while (opts.length < 4 && guard++ < 80){
          var a2 = Math.random() < 0.5 ? a : pick(p.cats), b2 = a2 === a ? pick(p.ans) : b;
          if (!ok(a2, b2)) continue;
          var nn = C4.salt(a2, b2).nom; if (opts.indexOf(nn) < 0) opts.push(nn);
        }
        st.opts = opts.map(function(o){ return [Math.random(), o]; }).sort(function(x, y){ return x[0] - y[0]; }).map(function(z){ return z[1]; });
        st.good = st.opts.indexOf(s.nom); st.shown = s.f;
      } else if (mode.value === "jf"){
        var x = s.x, y = s.y;
        function mk(xx, yy, par){ function part(i, n){ if (n === 1) return i.s; return (i.poly && par ? "(" + i.s + ")" : i.s) + n; } return part(a, xx) + part(b, yy); }
        var cand = [];
        if (x !== y) cand.push(mk(y, x, true));
        if (x !== 1 || y !== 1) cand.push(mk(1, 1, true));
        cand.push(mk(2 * x, 2 * y, true));
        if ((a.poly && x > 1) || (b.poly && y > 1)) cand.push(mk(x, y, false));
        if (a.q === b.q && x === 1) cand.push(mk(1, 2, true));
        cand = cand.filter(function(f){ return f !== s.f; });
        var isTrue = Math.random() < 0.45 || !cand.length;
        st.shown = isTrue ? s.f : pick(cand); st.isTrue = isTrue; st.opts = ["Juste", "Fausse", "", ""]; st.good = isTrue ? 0 : 1;
      } else { st.opts = ["Valider ma formule", "", "", ""]; st.shown = ""; }
      paintBtns(); k.redraw();
    }
    function userF(){ var a = st.n0, b = st.n1, x = st.cnt[0], y = st.cnt[1]; function part(i, n){ if (n === 1) return i.s; return (i.poly ? "(" + i.s + ")" : i.s) + n; } return part(a, x) + part(b, y); }
    function answer(i){
      if (st.done || !st.opts[i]) return;
      var s = st.s, good;
      if (mode.value === "cons"){
        var net = st.cnt[0] * st.n0.q - st.cnt[1] * st.n1.q;
        good = net === 0 && st.cnt[0] === s.x && st.cnt[1] === s.y;
        st.lastOk = good;
        if (!good && net === 0){ fb.set("Neutre, mais pas simplifié : " + C4.sub(userF()) + " se divise par " + (st.cnt[0] / s.x) + ". La formule s'écrit avec les plus petits nombres : <b>" + C4.sub(s.f) + "</b>.", "warn"); }
        else if (!good){ fb.set("La balance n'est pas d'aplomb : il reste une charge totale de " + (net > 0 ? "+" : "−") + Math.abs(net) + ". Ajoute ou retire des ions, puis valide à nouveau.", "warn"); return; }
      } else good = i === st.good;
      st.done = true; st.n++;
      if (good){ st.score++; st.streak++; st.best = Math.max(st.best, st.streak); if (st.streak === 5) st.wins5++; } else st.streak = 0;
      st.hist.push(good ? 1 : 0); if (st.hist.length > 14) st.hist.shift();
      st.cnt = [s.x, s.y]; A.go();
      btns.forEach(function(b, j){ if (!st.opts[j]) return; var on = mode.value !== "cons" && (j === st.good || j === i); b.style.setProperty("background", on ? (j === st.good ? P.green : P.red) : "", "important"); b.style.setProperty("color", on ? "#fff" : "", "important"); b.style.setProperty("border-color", on ? (j === st.good ? P.green : P.red) : "", "important"); b.style.opacity = on || mode.value === "cons" ? 1 : .55; });
      var why = " (" + s.x + " × " + C4.ionHtml(st.n0, 1) + " = +" + (s.x * st.n0.q) + " et " + s.y + " × " + C4.ionHtml(st.n1, 0) + " = −" + (s.y * st.n1.q) + ")";
      if (mode.value === "nom") fb.set((good ? "✅ Juste. " : "❌ Non. ") + "<b>" + C4.sub(s.f) + " = " + s.nom + "</b>" + why + ".", good ? "ok" : "warn");
      else if (mode.value === "jf") fb.set((good ? "✅ " : "❌ ") + "« " + s.nom + " » s'écrit <b>" + C4.sub(s.f) + "</b>" + why + "." + (st.isTrue ? "" : " La formule proposée « " + C4.sub(st.shown) + " » est fausse."), good ? "ok" : "warn");
      else if (good) fb.set("✅ Bravo : <b>" + C4.sub(s.f) + "</b>" + why + ".", "ok");
      if (st.streak >= 5 && good) fb.set("🏆 Objectif atteint : série de " + st.streak + " ! " + "<b>" + C4.sub(s.f) + " = " + s.nom + "</b>.", "ok");
      k.redraw();
    }
    function paintBtns(){ btns.forEach(function(b, i){ b.innerHTML = st.opts[i] || "·"; b.style.display = st.opts[i] ? "" : "none"; b.style.removeProperty("background"); b.style.removeProperty("color"); b.style.removeProperty("border-color"); b.style.opacity = ""; });
      fb.set(mode.value === "cons" ? "Touche les boutons + et − sous les plateaux pour ajouter ou retirer des ions. La balance est d'aplomb quand la charge totale est nulle." : "Réponds à la question. Objectif : série de 5 bonnes réponses.", ""); }
    var G = {};
    c.pointer(function(type, p){
      if (type !== "down" || mode.value !== "cons" || st.done || !G.btn) return;
      G.btn.forEach(function(b){ if (Math.hypot(p.x - b.x, p.y - b.y) < 22){ st.cnt[b.side] = Math.max(1, Math.min(6, st.cnt[b.side] + b.d)); k.redraw(); } });
    });
    next();
    k.draw(function(){
      c.clear(); C4.bg(c);
      if (!st.s) return;
      var W = c.W, s = st.s, ctx = c.ctx, cons = mode.value === "cons", small = W < 420;
      S.draw.label(c, cons ? "CONSTRUIS LA FORMULE DE…" : mode.value === "nom" ? "QUEL EST LE NOM DE CETTE SUBSTANCE ?" : "CETTE FORMULE EST-ELLE JUSTE ?", W / 2, 20, {color:P.mat, size:11.5});
      if (mode.value === "nom") S.draw.text(c, C4.uni(st.shown), W / 2, 64, {size:small ? 38 : 48, color:P.ink, math:true});
      else if (mode.value === "jf"){ C4.t(c, s.nom, W / 2, 50, {size:small ? 15 : 18, color:P.ink}); S.draw.text(c, C4.uni(st.shown), W / 2, 88, {size:small ? 32 : 40, color:P.ink, math:true}); }
      else { C4.t(c, s.nom, W / 2, 52, {size:small ? 18 : 22, color:P.ink}); S.draw.text(c, st.done ? C4.uni(s.f) : C4.uni(userF()), W / 2, 90, {size:small ? 26 : 32, color:st.done ? P.green : "#5f6b7a", math:true}); }
      /* balance des charges */
      var show = cons || st.done;
      var p = A.p, yB = 150, Lb = Math.min(W * 0.36, 175), r = Math.min(14, Lb / 6.2), nC = st.cnt[0], nA = st.cnt[1];
      var net = nC * st.n0.q - nA * st.n1.q, tilt = -Math.max(-0.18, Math.min(0.18, net * 0.05));
      if (!show){
        C4.wrap(c, "Repère les ions, lis leurs charges, vérifie que la somme est nulle et que les nombres sont les plus petits possibles.", W / 2, 160, W - 50, {size:12.5, color:P.grey, weight:600});
      } else {
        var asm = st.done ? C4.ph(p, 0.25, 1) : 0;
        ctx.save(); ctx.globalAlpha = 1 - 0.7 * asm;
        ctx.fillStyle = "#8a95a3"; ctx.beginPath(); ctx.moveTo(W / 2 - 16, yB + 98); ctx.lineTo(W / 2 + 16, yB + 98); ctx.lineTo(W / 2 + 4, yB); ctx.lineTo(W / 2 - 4, yB); ctx.closePath(); ctx.fill();
        ctx.translate(W / 2, yB); ctx.rotate(tilt);
        ctx.fillStyle = "#5f6b7a"; C4.rr(ctx, -Lb, -4, 2 * Lb, 8, 4); ctx.fill(); ctx.restore();
        var ends = [[-1, nC, st.n0, true], [1, nA, st.n1, false]];
        G.btn = [];
        ends.forEach(function(e){
          var ex = W / 2 + e[0] * Lb * Math.cos(tilt), ey = yB + e[0] * Lb * Math.sin(tilt), py = ey + 52, pw = Lb * 0.74;
          ctx.save(); ctx.globalAlpha = 1 - 0.7 * asm; ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - pw / 2, py); ctx.moveTo(ex, ey); ctx.lineTo(ex + pw / 2, py); ctx.stroke();
          ctx.fillStyle = e[3] ? "#dbe5f6" : "#f6dcd8"; ctx.beginPath(); ctx.ellipse(ex, py, pw / 2, 7, 0, 0, Math.PI); ctx.fill(); ctx.strokeStyle = "#5f6b7a"; ctx.stroke(); ctx.restore();
          var per = 3, rows = Math.ceil(e[1] / per);
          for (var j = 0; j < e[1]; j++){
            var row = Math.floor(j / per), inRow = Math.min(per, e[1] - row * per), col = j % per;
            var ix = ex + (col - (inRow - 1) / 2) * r * 2.15, iy = py - r - 1 - row * r * 1.95;
            /* position dans l'unité assemblée (au centre, en alternance) */
            var tot = nC + nA, idx = e[3] ? j : nC + j, order = [];
            var ci = 0, ai = 0; for (var q = 0; q < tot; q++){ var wantC = (ci / Math.max(1, nC)) <= (ai / Math.max(1, nA)); if ((wantC && ci < nC) || ai >= nA){ order.push(["c", ci++]); } else order.push(["a", ai++]); }
            var slot = 0; order.forEach(function(o, oi){ if ((o[0] === "c") === e[3] && o[1] === j) slot = oi; });
            var gap = Math.min(r * 2.05, (W - 40) / tot), tx = W / 2 + (slot - (tot - 1) / 2) * gap, ty = yB + 20;
            var X = C4.lerp(ix, tx, asm), Y = C4.lerp(iy, ty, asm);
            C4.ion(c, X, Y, r, e[3] ? "#2f64c8" : "#d6453a", (e[2].q > 1 ? e[2].q : "") + (e[3] ? "+" : "−"), {size:Math.max(10.5, r * .8)});
          }
          if (cons && !st.done){
            [[-1, "−"], [1, "+"]].forEach(function(bt){ var bx = ex + bt[0] * 26, by = py + 30; G.btn.push({x:bx, y:by, side:e[3] ? 0 : 1, d:bt[0]});
              ctx.save(); ctx.fillStyle = "#fff"; ctx.strokeStyle = e[3] ? "#2f64c8" : "#d6453a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx, by, 14, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
              S.draw.text(c, bt[1], bx, by + 1, {size:17, color:e[3] ? "#2f64c8" : "#d6453a"}); });
          }
          var lab = e[1] + " × " + (e[3] ? C4.ionUni(e[2], 1) : C4.ionUni(e[2], 0));
          C4.t(c, lab, ex, py + (cons && !st.done ? 56 : 26), {size:12.5, color:e[3] ? "#1f4b9e" : "#a3271a"});
        });
        var sum = "charges : +" + (nC * st.n0.q) + " et −" + (nA * st.n1.q) + (net === 0 ? " → total 0" : " → total " + (net > 0 ? "+" : "−") + Math.abs(net));
        if (st.done && asm > 0.95) S.draw.label(c, "unité neutre : " + C4.uni(s.f), W / 2, yB + 62, {color:P.green, size:13});
        else C4.t(c, sum, W / 2, yB - 30, {size:12.5, color:net === 0 ? P.green : P.amber});
      }
      var hs = st.hist.slice(-Math.max(3, Math.floor((W - 200) / 15))); for (var h = 0; h < hs.length; h++) S.draw.dot(c, 16 + h * 15, 334, 4.5, hs[h] ? P.green : P.red);
      var goal = Math.min(st.streak, 5);
      S.draw.label(c, "objectif série de 5 : " + "●".repeat(goal) + "○".repeat(5 - goal), W - 10, 334, {align:"right", color:st.streak >= 5 ? P.green : P.amber, size:11.5});
      ro.set(0, st.score + " / " + st.n); ro.set(1, st.streak + " (" + st.best + ")");
    });
    k.button("Nouvelle question", function(){ next(); }, true);
  }
});

SFA.sim({
  id:"c4-c01-charges", ch:"c01", tag:"Équilibre",
  titre:"Équilibrer les charges avec les indices",
  resume:"Une balance des charges : ajoute des ions de chaque côté jusqu'à ce qu'elle soit à l'équilibre avec les plus petits entiers.",
  but:"Choisis deux ions, puis règle x et y (curseurs, ou clique sur un plateau de la balance). La formule est correcte quand la balance est à l'équilibre avec les plus petits indices. Relève le défi !",
  aRetenir:"Neutralité : x · q(cation) = y · q(anion). On prend les plus petits entiers possibles : si x et y ont un diviseur commun, on simplifie.",
  piege:"Ne confonds pas indice et charge : dans Al₂O₃, le « 2 » compte les ions Al³⁺, il ne change pas leur charge.",
  build:function(k, S){
    var c = k.canvas(310), P = S.draw.palette;
    var cations = C4.CAT.filter(function(i){ return i.s !== "H"; });
    var ca = k.select("Cation", cations.map(function(i, n){ return [n, C4.ionUni(i, 1) + " — " + i.nom]; }), 5);
    var an = k.select("Anion", C4.AN.map(function(i, n){ return [n, C4.ionUni(i, 0) + " — " + i.nom]; }), 4);
    var X = k.slider("x (nombre de cations)", 1, 6, 1, 1, ""), Y = k.slider("y (nombre d'anions)", 1, 6, 1, 1, "");
    var ro = k.readouts(["Charges +", "Charges −", "Formule écrite", "Défis réussis"]);
    var nt = k.note("", "");
    var st = {ang:0, defi:false, won:false, score:0, n:0};
    function rnd(a){ return a[Math.floor(Math.random() * a.length)]; }
    k.button("🎯 Défi : un nouveau couple d'ions", function(){
      var a, b, t = 0;
      do { a = rnd(cations); b = rnd(C4.AN); t++; } while ((C4.salt(a, b).note || (a.q === b.q)) && t < 80);
      ca.set(cations.indexOf(a)); an.set(C4.AN.indexOf(b)); X.set(1); Y.set(1); st.defi = true; st.won = false; st.n++;
    }, true);
    k.button("Mode libre", function(){ st.defi = false; });
    c.pointer(function(type, p){
      if (type !== "down" || p.y < 70) return;
      if (p.x < c.W / 2) X.set(X.value % 6 + 1); else Y.set(Y.value % 6 + 1);
      k.redraw();
    });
    var lp = k.loop(function(dt){ var tg = st.tg || 0; if (Math.abs(tg - st.ang) > 0.002){ st.ang += (tg - st.ang) * Math.min(1, dt * 7); k.redraw(); } });
    lp.play();
    function pan(x, y, n, q, col, plus){
      var cols = Math.min(3, n), r = c.W < 420 ? 11 : 13, gap = r * 2.15, i;
      for (i = 0; i < n; i++){ var cx = x + ((i % 3) - (cols - 1) / 2) * gap, cy = y - 10 - r - Math.floor(i / 3) * gap; C4.ion(c, cx, cy, r, col, (q > 1 ? q : "") + (plus ? "+" : "−"), {size:10.5}); }
      S.draw.line(c, x - 44, y, x + 44, y, "#6b7889", 3.5);
      S.draw.line(c, x - 44, y, x, y - 60, "rgba(107,120,137,.5)", 1.3); S.draw.line(c, x + 44, y, x, y - 60, "rgba(107,120,137,.5)", 1.3);
    }
    k.draw(function(){
      var A = cations[+ca.value], B = C4.AN[+an.value], x = X.value, y = Y.value, W = c.W, ctx = c.ctx;
      var Pc = x * A.q, N = y * B.q, g = C4.gcd(x, y), neutral = Pc === N, simplest = g === 1;
      st.tg = Math.max(-0.3, Math.min(0.3, (N - Pc) * 0.07));
      C4.bg(c);
      var px = W / 2, py = 112, hl = W * 0.34, a = st.ang;
      /* pied */
      ctx.fillStyle = "#cfd7e1"; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 26, 286); ctx.lineTo(px + 26, 286); ctx.closePath(); ctx.fill();
      if (neutral && simplest) S.draw.glow(c, px, py, 90, P.green, .35);
      /* fléau */
      var lx = px - hl * Math.cos(a), ly = py - hl * Math.sin(a), rx = px + hl * Math.cos(a), ry = py + hl * Math.sin(a);
      S.draw.line(c, lx, ly, rx, ry, "#44546a", 6);
      S.draw.dot(c, px, py, 6, neutral ? P.green : "#44546a");
      pan(lx, ly + 66, x, A.q, P.acc, true); pan(rx, ry + 66, y, B.q, P.red, false);
      S.draw.label(c, "+" + Pc, lx, ly + 86, {color:P.acc, size:14}); S.draw.label(c, "−" + N, rx, ry + 86, {color:P.red, size:14});
      C4.t(c, x + " × " + C4.ionUni(A, 1), lx, 18, {color:P.acc, size:13.5}); C4.t(c, y + " × " + C4.ionUni(B, 0), rx, 18, {color:P.red, size:13.5});
      var f = (x === 1 ? A.s : (A.poly ? "(" + A.s + ")" : A.s) + x) + (y === 1 ? B.s : (B.poly ? "(" + B.s + ")" : B.s) + y);
      S.draw.text(c, neutral ? C4.uni(f) : "?", px, 52, {size:26, color:neutral ? (simplest ? P.green : P.amber) : P.grey, math:true});
      C4.t(c, neutral ? (simplest ? "à l'équilibre" : "équilibre, mais à simplifier") : (Pc > N ? "trop de + : ajoute des anions" : "trop de − : ajoute des cations"), px, 80, {size:12, color:P.grey, weight:700});
      if (st.defi) S.draw.label(c, "DÉFI " + C4.stars(st.won ? 3 : 0), 10, 292, {align:"left", color:P.violet, size:12});
      C4.t(c, "clique sur un plateau pour ajouter un ion", W - 10, 296, {align:"right", size:11.5, color:P.grey, weight:600});
      if (st.defi && neutral && simplest && !st.won){ st.won = true; st.score++; }
      ro.set(0, "+" + Pc); ro.set(1, "−" + N); ro.set(2, C4.sub(f)); ro.set(3, st.score + " / " + st.n);
      if (!neutral) nt.set(st.defi ? "Défi : trouve x et y pour " + C4.ionHtml(A, 1) + " et " + C4.ionHtml(B, 0) + ". La balance penche : " + (Pc > N ? "il y a trop de charges +." : "il y a trop de charges −.") : "Les charges ne s'annulent pas : cette formule n'existe pas. Ajuste x ou y.", "warn");
      else if (!simplest) nt.set("Neutre, mais pas simplifié : divise x et y par " + g + ". La formule est " + C4.sub(C4.salt(A, B).f) + ".", "warn");
      else nt.set("✅ Équilibre avec les plus petits indices : " + C4.sub(f) + " (" + C4.salt(A, B).nom + ")." + (st.defi ? " Défi réussi !" : ""), "ok");
    });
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
