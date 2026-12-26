/* ---------- 3. Dosage redox (refonte vague 7, 26/12/2026) : burette, erlenmeyer, électrode ; la couleur, les ions suivis et la courbe E(V) avancent ensemble ---------- */
var TIT = {
  mn:{f:"KMnO₄", a:"MnO₄⁻", id:"MnO4", c:0.0200, ct:"0,0200", nu:5, red:"Mn2", rn:1, rt:"Mn²⁺", E:1.51, col:"#8a1aa6", eq:"MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O"},
  cr:{f:"K₂Cr₂O₇", a:"Cr₂O₇²⁻", id:"Cr2O7", c:1 / 60, ct:"0,01667", nu:6, red:"Cr3", rn:2, rt:"Cr³⁺", E:1.33, col:"#e8851c", eq:"Cr₂O₇²⁻ + 6 Fe²⁺ + 14 H⁺ → 2 Cr³⁺ + 6 Fe³⁺ + 7 H₂O"}
};
/* équilibre redox complet, pH 0 : même potentiel pour les deux couples et conservation des électrons ; n0, nt en mol, Vt en L */
function dosEq(t, n0, nt, Vt){ if (nt <= 0) return {E:null, fe3:0, fe2:n0, ox:0, rd:0}; var s = R * 298.15 / F * Math.LN10, lo = 0, hi = 2, E, r, q, x, i;
  for (i = 0; i < 60; i++){ E = (lo + hi) / 2; r = Math.pow(10, (E - 0.77) / s); q = Math.pow(10, t.nu * (E - t.E) / s); x = t.rn === 1 ? nt / (1 + q) : 2 * nt * Vt / (Vt + Math.sqrt(Vt * Vt + 16 * q * nt * Vt)); if (n0 * r / (1 + r) > t.nu * x) hi = E; else lo = E; }
  return {E:E, fe3:n0 * r / (1 + r), fe2:n0 / (1 + r), ox:nt - x, rd:t.rn * x}; }
/* couleur de la solution : absorbances (rouge, vert, bleu) sur 4 cm, en L·mol⁻¹·cm⁻¹ */
var EPS = {fe3:[0, 0.05, 0.45], fe2:[0.14, 0.01, 0.06], mn7:[230, 2300, 230], cr6:[2, 45, 420], cr3:[9, 3, 8]};   /* MnO₄⁻ : plafonné vers 3,5·10⁻⁴ mol/L pour que le violet reste visible */
function teinte(C){ return [0, 1, 2].map(function(j){ var A = 0; for (var z in C) A += EPS[z][j] * C[z] * 4; return Math.round([238, 245, 250][j] * Math.pow(10, -A)); }); }
/* erlenmeyer : (x, yb) milieu du fond, h hauteur, rb demi-largeur du fond, rn demi-largeur du col ; f = niveau (0 à 1 du corps) ; renvoie la surface */
function erlen(ctx, x, yb, h, rb, rn, f, col, plume, bar){ var dk = D.dk(ctx), yt = yb - h, yc = yt + h * 0.26, ys = yb - 3 - (yb - yc - 6) * f, rr = 9;
  function lg(y){ return y <= yc ? rn : D.lerp(rn, rb, (y - yc) / (yb - yc)); }
  function path(){ ctx.beginPath(); ctx.moveTo(x - rn - 3, yt - 1); ctx.lineTo(x - rn, yt + 3); ctx.lineTo(x - rn, yc - 5); ctx.quadraticCurveTo(x - rn, yc, x - rn - 3, yc + 6); ctx.lineTo(x - rb + 2, yb - rr); ctx.quadraticCurveTo(x - rb - 2, yb, x - rb + rr, yb); ctx.lineTo(x + rb - rr, yb); ctx.quadraticCurveTo(x + rb + 2, yb, x + rb - 2, yb - rr); ctx.lineTo(x + rn + 3, yc + 6); ctx.quadraticCurveTo(x + rn, yc, x + rn, yc - 5); ctx.lineTo(x + rn, yt + 3); ctx.lineTo(x + rn + 3, yt - 1); }
  D.raw(ctx, function(){ ctx.save(); path(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(160,190,230,.10)" : "rgba(240,246,252,.75)"; ctx.fill(); ctx.clip(); var w = lg(ys);
    ctx.fillStyle = "rgba(" + col.join(",") + "," + (dk ? 0.78 : 0.92) + ")"; ctx.fillRect(x - rb - 4, ys, 2 * rb + 8, yb - ys + 2);
    if (plume && plume.a > 0.01){ var g = D.rad(ctx, x, ys + 5, 1, w * 0.62, [[0, D.rgba(plume.c, 0.75 * plume.a)], [0.5, D.rgba(plume.c, 0.3 * plume.a)], [1, D.rgba(plume.c, 0)]]); ctx.fillStyle = g; ctx.fillRect(x - w, ys, 2 * w, yb - ys); }
    ctx.fillStyle = D.lin(ctx, x - rb, 0, x + rb, 0, [[0, "rgba(10,40,80,.16)"], [0.18, "rgba(255,255,255,.12)"], [0.75, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.14)"]]); ctx.fillRect(x - rb - 4, ys, 2 * rb + 8, yb - ys + 2);
    ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(x - w - 2, ys - 0.6, 2 * w + 4, 1.6);
    /* barreau aimanté qui tourne au fond */
    var bw = 5 + 13 * Math.abs(Math.cos(bar)); ctx.fillStyle = "#f7f9fb"; D.rr(ctx, x - bw, yb - 10, 2 * bw, 6, 3); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.5)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    path(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); ctx.strokeStyle = dk ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - rn - 6, yc + 18); ctx.lineTo(x - rb + 13, yb - 18); ctx.stroke(); });
  return ys; }
/* grande burette : w = largeur, lv = niveau, gr = nombre de graduations */
function burette(ctx, x, y0, y1, w, lv, col, open, gr){ var dk = D.dk(ctx), yb = y1 - 30, yl = D.lerp(yb - 6, y0 + 6, lv), i;
  D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "rgba(170,200,240,.2)"], [0.5, "rgba(170,200,240,.06)"], [1, "rgba(170,200,240,.2)"]] : [[0, "rgba(206,220,236,.8)"], [0.5, "rgba(252,253,255,.85)"], [1, "rgba(206,220,236,.8)"]]); ctx.fillRect(x - w / 2, y0, w, yb - y0);
    ctx.fillStyle = col; ctx.fillRect(x - w / 2 + 1, yl, w - 2, yb - yl); ctx.beginPath(); ctx.moveTo(x - w / 2 + 1, yb - 0.5); ctx.lineTo(x + w / 2 - 1, yb - 0.5); ctx.lineTo(x + 2, yb + 8); ctx.lineTo(x + 2, y1 - 3); ctx.lineTo(x - 2, y1 - 3); ctx.lineTo(x - 2, yb + 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "rgba(0,0,0,.18)"], [0.3, "rgba(255,255,255,.28)"], [0.6, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.2)"]]); ctx.fillRect(x - w / 2 + 1, yl, w - 2, yb - yl); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fillRect(x - w / 2 + 1, yl - 0.7, w - 2, 1.5);
    ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(x - w / 2 - 1.5, y0); ctx.lineTo(x - w / 2, y0 + 2); ctx.lineTo(x - w / 2, yb); ctx.lineTo(x - 3, yb + 9); ctx.lineTo(x - 3, y1 - 4); ctx.lineTo(x - 1.4, y1); ctx.lineTo(x + 1.4, y1); ctx.lineTo(x + 3, y1 - 4); ctx.lineTo(x + 3, yb + 9); ctx.lineTo(x + w / 2, yb); ctx.lineTo(x + w / 2, y0 + 2); ctx.lineTo(x + w / 2 + 1.5, y0); ctx.stroke();
    for (i = 0; i <= gr; i++){ var y = D.lerp(y0 + 6, yb - 6, i / gr), dans = y > yl; ctx.strokeStyle = dans ? "rgba(255,255,255,.75)" : dk ? "rgba(200,215,235,.55)" : "rgba(19,35,58,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + w / 2 - 1, y); ctx.lineTo(x + w / 2 - (i % 5 ? 5 : 10), y); ctx.stroke(); }
    ctx.save(); ctx.translate(x, yb + 14); ctx.fillStyle = D.lin(ctx, 0, -5, 0, 5, [[0, "#6f9bd0"], [1, "#2c5d96"]]); D.rr(ctx, -8, -5, 16, 10, 3); ctx.fill(); ctx.rotate(open ? Math.PI / 2 : 0); D.rr(ctx, -14, -2.8, 28, 5.6, 2.8); ctx.fillStyle = dk ? "#9db8dc" : "#1f4b86"; ctx.fill(); ctx.restore(); });
  return yl; }
SFA.sim({
  id:"uc-c08-dosage-redox", ch:"c08", tag:"Dosage",
  titre:"Dosage du fer(II) par le permanganate ou le dichromate",
  resume:"Verse goutte à goutte : la couleur vire, les ions Fe²⁺ suivis deviennent Fe³⁺, la courbe E(V) se trace, et l’équivalence donne la concentration inconnue.",
  but:"Ouvre le robinet (touche la burette) et verse le titrant dans la solution de Fe²⁺. Avant l’équivalence, chaque goutte se décolore et E suit le couple Fe³⁺/Fe²⁺ ; après, le titrant reste en excès et E suit son couple. L’équivalence, repérée au saut de potentiel ou à la couleur, donne [Fe²⁺]. Tu peux aussi glisser sur le graphe.",
  aRetenir:"MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O : n(Fe²⁺) = 5 n(MnO₄⁻). Avec Cr₂O₇²⁻ : n(Fe²⁺) = 6 n(Cr₂O₇²⁻). À la demi-équivalence E = E°(Fe³⁺/Fe²⁺). Le permanganate violet est son propre indicateur.",
  piege:"Oublier le facteur 5 (ou 6). L’équivalence n’est pas à E = moyenne simple des E° : E<sub>éq</sub> = (E°₁ + 5E°₂)/6 pour MnO₄⁻ à pH 0, une moyenne pondérée par le nombre d’électrons. Pour Cr₂O₇²⁻, (E°₁ + 6E°₂)/7 est une valeur approchée : [Cr³⁺] intervient aussi, car 1 Cr₂O₇²⁻ donne 2 Cr³⁺.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var ti = k.seg("Titrant", [["mn", "KMnO₄ 0,0200 mol/L"], ["cr", "K₂Cr₂O₇ 0,01667 mol/L"]], "mn", neuf);
    var cf = k.slider("[Fe²⁺] dans la prise (à retrouver)", 0.02, 0.20, 0.01, 0.10, "mol/L", neuf), v0 = k.slider("Volume de la prise", 10, 50, 5, 20, "mL", neuf), vv = k.slider("Volume de titrant versé", 0, 30, 0.05, 0, "mL", stop);
    k.button("Ouvrir / fermer le robinet", function(){ var p = st.pour; stop(); st.pour = !p; if (st.pour && vv.value >= vmax() - 1e-6) vv.set(0); }, true);
    k.button("+ 1 goutte (0,05 mL)", function(){ stop(); vv.set(X.rd(vv.value + 0.05, 6)); st.plu = 1; st.gt = 0; });
    k.button("Vider et recommencer", function(){ stop(); vv.set(0); });
    var demo = D.demo(k, function(){ st.t = 0; st.ac = 0; st.pour = false; });
    var ro = k.readouts(["Équivalence V<sub>éq</sub>", "E à ce volume", "[Fe²⁺]₀ déduite (V<sub>éq</sub>)"]), nt = k.note("", "");
    k.note("Modèle : équilibre redox complet à pH 0 ([H⁺] = 1 mol/L), 25 °C, activités ignorées ; E° = Fe³⁺/Fe²⁺ 0,77 V ; MnO₄⁻/Mn²⁺ 1,51 V ; Cr₂O₇²⁻/Cr³⁺ 1,33 V ; E mesuré contre l’électrode standard à hydrogène (ESH). Dans H₂SO₄ 1 mol/L, le potentiel du couple Fe³⁺/Fe²⁺ est de 0,68 V : la courbe réelle commence un peu plus bas, et elle est plus arrondie. Prise acidifiée ; H⁺, H₂O et les ions sulfate ne sont pas dessinés dans la loupe. K₂Cr₂O₇ : 0,01667 mol/L, soit 1/60. Couleurs calculées à partir des concentrations (ordres de grandeur).", "");
    var st = {t:0, T:0, ac:0, pour:false, plu:0, gt:9, dt:0, bar:0, fl:0, fx:null, drag:false, ch:{}, Ea:null, ros:0}, G = {}, tick = X.clock(), TR = 1.25;
    function tt(){ return TIT[ti.value]; } function veq(){ return cf.value * v0.value / tt().nu / tt().c; } function vmax(){ return Math.max(5, Math.ceil(X.rd(1.5 * veq(), 6) / 5) * 5); }
    function stop(){ demo.stop(); st.pour = false; } function borne(){ var m = vmax(); if (+vv.el.max !== m){ vv.el.max = m; vv.set(Math.min(vv.value, m)); } } function neuf(){ stop(); borne(); vv.set(0); st.ch = {}; }
    function calc(V){ return dosEq(tt(), cf.value * v0.value / 1000, tt().c * V / 1000, (v0.value + V) / 1000); }
    /* démonstration : écoulement jusqu'à 95 % de l'équivalence, puis goutte à goutte, puis un excès */
    function drive(t){ var z = st.ac ? "cr" : "mn"; if (ti.value !== z || cf.value !== 0.10 || v0.value !== 20){ ti.set(z); cf.set(0.10); v0.set(20); borne(); st.ch = {}; } var Ve = veq(), v;
      if (t < TR) v = 0.6 * t; else if (t < 5.8) v = D.lerp(0.6 * TR, 19, X.u(t, TR, 5.8)); else if (t < 8.8) v = 19 + 0.05 * (t < 7.3 ? Math.floor((t - 5.8) / 0.1 + 1e-6) : 15 + Math.floor((t - 7.3) / 0.3 + 1e-6)); else if (t < 14.8) v = 20; else v = D.lerp(20, 26, D.ease(X.u(t, 14.8, 17.3)));
      v = arr(v, 6); st.fl = t < 5.8 ? 1 : t < 8.8 ? 0.5 : t > 14.8 && t < 17.3 ? 1 : 0; st.fg = t < 7.3 ? (t - 5.8) / 0.1 % 1 : (t - 7.3) / 0.3 % 1; if (v > vv.value) st.plu = Math.max(st.plu, st.fl > 0.6 ? 1 : 0.8); vv.set(v); return t > 20; }
    c.pointer(function(type, p){ var g = X.inBox(G.plot, p, 8), b = X.inBox(G.bur, p); if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : b ? "pointer" : "default"; return; }
      if (type === "down"){ if (g){ stop(); st.drag = true; } else if (b){ var o = st.pour; stop(); st.pour = !o; if (st.pour && vv.value >= vmax() - 1e-6) vv.set(0); k.redraw(); } }
      if (st.drag && type !== "up"){ var v = D.clamp(G.ax.ix(p.x), 0, vmax()), Ve = veq(); if (Math.abs(G.ax.X(Ve) - p.x) < 5) v = Ve; vv.set(Math.round(v * 20) / 20); k.redraw(); } if (type === "up") st.drag = false; });
    /* ions suivis dans la loupe : groupes de nu Fe²⁺ autour d'un ion titrant ; j-ième groupe : g = avancement (0 à 1). X.sep garde 2 px entre deux ions, X.inDisk les garde entiers dans le disque.
       Le dernier Fe²⁺ ne réagit qu'à l'équivalence : tant qu'il en reste en solution, la loupe en montre un.
       Renvoie les espèces présentes [Fe²⁺, Fe³⁺, titrant, produit] */
    function disques(id, u){ var p = SPC[id]; return p.s.map(function(a){ return [(a[1] - p.cx) * u, (a[2] - p.cy) * u, ERA[a[0]] * u]; }); }
    function loupe(ctx, x, y, r, V){ var t = tt(), mn = t.rn === 1, N = mn ? 4 : 3, z = r / 80, g0 = N * V / veq(), dc = (mn ? 40 : 38) * z, d = (mn ? 20.5 : 23) * z, rf = 7.4 * z, ut = (mn ? 10 : 7.4) * z, T = st.T, i, j, E = [], M = st.mem && st.mem.k === ti.value + r ? st.mem : {}, M2 = {k:ti.value + r}, kr = 1 - Math.exp(-10 * st.dt), vu = [0, 0, 0, 0];
      function put(o, tx, ty){ var q = M[o.id]; o.x = q ? D.lerp(q[0], tx, kr) : tx; o.y = q ? D.lerp(q[1], ty, kr) : ty; E.push(o); }
      for (j = 0; j < N; j++){ var a = mn ? Math.PI / 4 + j * Math.PI / 2 : -Math.PI / 2 + j * 2 * Math.PI / 3, cx = x + dc * Math.cos(a), cy = y + dc * Math.sin(a), g = j === N - 1 ? Math.min(D.clamp(g0 - j, 0, 1), 0.85 + 0.15 * (V >= veq() - 1e-6 ? st.ros : 0)) : D.clamp(g0 - j, 0, 1), en = D.ease(X.u(g, 0.06, 0.3)), da = Math.sin(T * 0.5 + j) * 0.08;
        for (i = 0; i < t.nu; i++){ var b = a + Math.PI / t.nu + i * 2 * Math.PI / t.nu + da, on = g >= 0.36 + 0.5 * i / (t.nu - 1) - 1e-9, key = j + "." + i, v = st.ch[key]; v = v == null ? (on ? 1 : 0) : D.clamp(v + (on ? 1 : -1) * st.dt / 0.25, 0, 1); st.ch[key] = v; vu[v > 0.5 ? 1 : 0] = 1; put({id:"f" + key, v:v, c:[[0, 0, rf * (1 + 0.1 * Math.sin(v * Math.PI))]], m:1}, cx + d * Math.cos(b) + Math.sin(T * 1.7 + i * 2 + j) * 0.5, cy + d * Math.sin(b) + Math.cos(T * 1.5 + i + j * 2) * 0.5); }
        if (g > 0){ var k0 = D.ease(X.u(g, 0, 0.1)), dn = X.u(g, 0.88, 1), rm = r - 17 * z;
          if (dn < 1){ vu[2] = 1; put({id:"t" + j, al:1 - dn, k:k0, sp:t.id, u:ut * k0, c:disques(t.id, ut * k0), m:0.25, g:"g" + j}, D.lerp(x + rm * Math.cos(a), cx, en), D.lerp(y + rm * Math.sin(a), cy, en)); }
          if (dn > 0){ vu[3] = 1; for (i = 0; i < t.rn; i++){ var s2 = t.rn > 1 ? (i ? 1 : -1) * 7.4 * z : 0; put({id:"p" + j + i, al:dn, p:1, c:[[0, 0, 6.6 * z]], m:0.5, g:dn < 1 ? "g" + j : null}, cx + s2 * Math.cos(a), cy + s2 * Math.sin(a)); } } } }
      var XS = mn ? [[0, 0], [60, 0], [-60, 0], [0, 60], [0, -60]] : [[0, 0], [52, 30], [-52, 30], [0, 60]]; for (i = 0; i < XS.length; i++){ var al = D.ease(i ? X.u(g0 - N, i + 0.3, i + 0.6) : X.u(V - veq(), 0.2, 0.6)); if (al <= 0) continue; vu[2] = 1; put({id:"x" + i, al:1, k:al, sp:t.id, u:ut * al, c:disques(t.id, ut * al), m:0.6}, x + XS[i][0] * z, y + XS[i][1] * z); }
      X.sep(E, 2.2, 90, X.inDisk(x, y, r - 3.5)); E.forEach(function(o){ M2[o.id] = [o.x, o.y]; }); st.mem = M2; st.E = E;
      E.forEach(function(o){ var q = o.v; if (q != null){ if (q > 0 && q < 1) D.raw(ctx, function(){ D.glow(ctx, o.x, o.y, rf * 2, "#ffd35c", Math.sin(q * Math.PI)); }); boule(ctx, o.x, o.y, o.c[0][2], q > 0.5 ? "#d0701c" : "#5f9a55", q > 0.5 ? "3+" : "2+", r < 78 ? 10 : 11); return; }
        ctx.save(); ctx.globalAlpha = o.al; if (o.p) boule(ctx, o.x, o.y, o.c[0][2], EL[mn ? "Mn" : "Cr"], mn ? "2+" : "3+", r < 78 ? 9.5 : 10.5); else dessSp(ctx, o.sp, o.x, o.y, o.u, 1, false, true); ctx.restore(); }); return vu; }
    /* électrode de platine : gaine, puis fil et plaque de platine bien visibles dans le liquide (dessinés après le verre) */
    function platine(ctx, x, y0, yg, y1){ D.raw(ctx, function(){ ctx.strokeStyle = "#3c4652"; ctx.lineWidth = 4; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(x, yg - 1); ctx.lineTo(x, y1 - 6); ctx.stroke(); ctx.strokeStyle = "#eef2f6"; ctx.lineWidth = 2; ctx.stroke(); D.rr(ctx, x - 5, y1 - 11, 10, 11, 1.5); ctx.fillStyle = D.lin(ctx, x - 5, 0, x + 5, 0, [[0, "#b9c2cd"], [0.4, "#ffffff"], [1, "#98a3b0"]]); ctx.fill(); ctx.strokeStyle = "#3c4652"; ctx.lineWidth = 1.2; ctx.stroke(); }); }
    function gaine(ctx, x, y0, yg){ D.raw(ctx, function(){ D.rr(ctx, x - 5, y0, 10, yg - y0, 3); ctx.fillStyle = D.lin(ctx, x - 5, 0, x + 5, 0, [[0, "#4b5665"], [0.4, "#8d98a7"], [1, "#39434f"]]); ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.stroke(); }); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), t = tt(), mn = t.rn === 1, V = vv.value, Ve = veq(), fini = V >= Ve - 1e-6, e = calc(V), Vt = (v0.value + V) / 1000, HL = X.halo(ctx), exc = V > Ve + 0.5, i, q = demo.on ? st.t : null, Ea = e.E == null ? null : st.Ea == null ? e.E : st.Ea, haut = fini && Ea >= calc(Ve).E - 1e-6, E2 = Ea == null ? 0 : arr(arr(Ea, 3), 2);   /* deux décimales tirées des trois décimales affichées dans les lectures */
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var ctw = +t.ct.replace(",", "."), cx3 = arr(t.nu * ctw * arr(Ve, 2) / v0.value, 3), ops = t.nu + " × " + t.ct + " × " + X.fx(Ve, 2) + " ÷ " + X.fx(v0.value, 0), res = X.fx(cx3, 3) + " mol/L", big, sm, bc = D.INK, rep = haut && (q == null || q > 11), cp = mn ? "#b0307a" : D.GREEN;
      if (rep){ big = [["[Fe²⁺]₀ = " + res, D.GREEN]]; sm = exc && (q == null || q < 17.6) ? ["excès de " + t.f + " : E suit " + t.a + "/" + t.rt] : ["dans la prise, avant dosage : " + ops, ops + " (avant dosage)", ops]; }
      else if (haut){ big = [["V_{éq} = " + X.fx(Ve, 2) + " mL", cp]]; sm = mn ? ["le rose persiste : tout le Fe²⁺ a réagi", "le rose persiste : plus de Fe²⁺"] : ["virage peu visible : on lit le saut de E", "on lit le saut de E"]; }
      else if (q != null && q < TR + 0.35){ big = "[Fe²⁺]₀ = ?"; sm = ["dans la prise acidifiée, avant dosage ; on verse " + t.f, "dans la prise acidifiée, avant dosage"]; }
      else { big = "V = " + X.fx(V, 2) + " mL"; sm = V <= 0 ? ["ouvre le robinet : combien de Fe²⁺ dans la prise ?", "combien de Fe²⁺ dans la prise ?"] : fini ? ["le potentiel saute"] : mn ? ["chaque goutte violette se décolore : il reste du Fe²⁺", "le violet se décolore : il reste du Fe²⁺"] : ["Cr₂O₇²⁻ orange devient Cr³⁺ vert : il reste du Fe²⁺", "Cr³⁺ vert se forme : il reste du Fe²⁺"]; }
      X.head(ctx, W, big, sm, rep ? {t:"V_{éq} = " + X.fx(Ve, 2) + " mL", c:cp} : {t:Ea == null ? "E : —" : "E = " + X.fx(E2, 2) + " V", c:D.BLUE}, {sw:700, sc:D.INK, ss:mob ? 14 : 15});
      /* ---- montage ---- */
      var y0 = 90, hS = 298, ox = Math.max(0, (W - 520) / 2), bx = (mob ? 80 : 108) + ox, rB = mob ? 44 : 53, yBe = y0 + 285, yE = y0 + 254, hE = 104, neck = mob ? 18 : 20; D.card(ctx, 10, y0, W - 20, hS);
      X.bench(ctx, 18 + ox, bx + rB + 22, yBe + 1);
      /* statif et pince */
      var xs = (mob ? 21 : 28) + ox; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, xs - 3, 0, xs + 3, 0, [[0, "#8894a4"], [0.4, "#e2e7ee"], [1, "#76828f"]]); ctx.fillRect(xs - 2.5, y0 + 8, 5, yBe - y0 - 10); ctx.fillStyle = D.lin(ctx, 0, yBe - 5, 0, yBe, [[0, "#8a96a6"], [1, "#5a6572"]]); D.rr(ctx, xs - 10, yBe - 5, mob ? 24 : 30, 6, 2); ctx.fill(); ctx.fillStyle = D.lin(ctx, 0, y0 + 16, 0, y0 + 23, [[0, "#aab5c4"], [1, "#6f7d90"]]); D.rr(ctx, xs - 6, y0 + 16, bx - xs + 18, 6, 3); ctx.fill(); });
      /* agitateur magnétique */
      D.box(ctx, bx - rB - 10, yE + 3, 2 * rB + 20, 27, "#e6eaf0", 6); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#3a485c" : "#c9d1dc"; D.rr(ctx, bx - rB - 6, yE + 1, 2 * rB + 12, 5, 2); ctx.fill(); ctx.fillStyle = "#3ccf6e"; ctx.beginPath(); ctx.arc(bx + rB - 2, yE + 19, 3, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#4a5462"; ctx.beginPath(); ctx.arc(bx - rB + 6, yE + 18, 6, 0, 6.2832); ctx.fill(); }); D.T(ctx, "agitateur", bx + 4, yE + 19, {s:12, w:700, c:D.MUT});
      /* couleur : espèces présentes ; à l'équivalence, la première goutte en excès suffit à teinter */
      var C = {fe3:e.fe3 / Vt, fe2:e.fe2 / Vt}, xs7 = fini ? t.c * (V - Ve + 0.045) / 1000 / Vt : 0; if (mn) C.mn7 = 3.5e-4 * (1 - Math.exp(-xs7 / 3.5e-4)) * st.ros; else { C.cr6 = xs7 * st.ros; C.cr3 = e.rd / Vt; } var col = teinte(C), cap = v0.value + vmax() <= 80 ? 100 : v0.value + vmax() <= 120 ? 150 : 250, nv = Math.pow(D.clamp((v0.value + V) / cap, 0, 1), 0.5), pour = st.pour || st.fl > 0;
      /* électrode, derrière le verre */
      var ex = bx + (mob ? 10 : 11), mx = (mob ? 158 : 212) + ox * 1.35, mw = Math.min(230, W - 18 - mx), my = y0 + 10, mh = 54;
      var yg = yE - 36; gaine(ctx, ex, y0 + 134, yg); X.cable(ctx, ex, y0 + 134, mx + 2, my + mh - 5, mob ? 12 : 22);
      var ys = erlen(ctx, bx, yE, hE, rB, neck, nv, col, st.plu > 0.01 && st.ros < 0.5 ? {a:st.plu, c:t.col} : null, st.T * 9), cb = [10, 25, 50].filter(function(z){ return z >= vmax(); })[0] || 50, Vb = V > cb ? V - cb * Math.floor((V - 1e-6) / cb) : V;
      platine(ctx, ex, y0 + 134, yg, yE - 13);
      var bt = y0 + 8, bb = y0 + 141, bwid = mob ? 17 : 20, yl = burette(ctx, bx - 2, bt, bb, bwid, 1 - Vb / cb, t.col, pour, cb === 50 ? 25 : cb); G.bur = [bx - 24, bt, bx + 22, bb + 8];
      if (st.fl > 0.6 || st.pour) X.drops(ctx, bx - 2, bb + 2, ys, st.T, t.col, 3); else if (st.fl > 0 || st.gt < 0.35){ var f0 = st.fl > 0 ? st.fg : st.gt / 0.35; D.raw(ctx, function(){ ctx.fillStyle = t.col; ctx.beginPath(); ctx.arc(bx - 2, bb + 2 + (ys - bb - 2) * f0 * f0, 2.6, 0, 6.2832); ctx.fill(); }); }
      D.T(ctx, t.f, bx + 16, y0 + 32, {s:mob ? 13 : 16, w:800, a:"left", c:t.col, halo:HL}); D.T(ctx, t.ct + (mob ? "" : " mol/L"), bx + 16, y0 + (mob ? 47 : 50), {s:mob || !mn ? 12 : 13, w:700, a:"left", c:D.MUT, halo:HL}); if (mob) D.T(ctx, "mol/L", bx + 16, y0 + 61, {s:12, w:700, a:"left", c:D.MUT, halo:HL});
      var yv = D.clamp(yl, y0 + 34, bb - 40); D.T(ctx, X.fx(V, 2), bx - 16, yv, {s:mob ? 13 : 15, w:800, a:"right", c:D.INK, halo:HL}); D.T(ctx, "mL", bx - 16, yv + 15, {s:12, w:700, a:"right", c:D.MUT, halo:HL}); if (V > cb + 1e-6) D.T(ctx, (Math.floor((V - 1e-6) / cb) + 1) + "^{e} burette", bx + 16, y0 + (mob ? 78 : 68), {s:12, w:700, a:"left", c:D.ORANGE, halo:HL});
      if (!mob) ["prise", "acidifiée", X.fx(v0.value, 0) + " mL"].forEach(function(z, h){ D.T(ctx, z, bx - 50, yE - 116 + h * 14, {s:12, w:700, c:D.MUT}); });
      /* potentiomètre et loupe */
      X.meter(ctx, mx, my, mw, mh, Ea == null ? "—" : X.fx(E2, 2) + " V", st.T, mw > 130 ? "E contre l’ESH" : "E / ESH");
      var rl = Math.min(80, (W - (mob ? 156 : 22 + mx)) / 2), lx = mob ? (130 + W - 14) / 2 : mx + mw / 2, ly = my + mh + 9 + rl, vu, fy = Math.max(ys + 9, yE - 20), yc0 = yE - hE * 0.74; X.lens(ctx, lx, ly, rl, function(){ vu = loupe(ctx, lx, ly, rl, V); }, [bx + rB * 0.6, fy], function(px, py){ return py > yc0 && py < yE && px < bx + 3 + D.lerp(neck, rB, (py - yc0) / (yE - yc0)); });
      var wpt = lx - rl - 6 - (bx + neck + 7); D.T(ctx, D.tw(ctx, "platine", 13, 800) <= wpt ? "platine" : "Pt", bx + neck + 7, y0 + 146, {s:13, w:800, c:D.INK, a:"left", halo:HL});
      var LG = [["#5f9a55", "2+", "Fe²⁺"], ["#d0701c", "3+", "Fe³⁺"], [t.id, null, t.a], [mn ? EL.Mn : EL.Cr, mn ? "2+" : "3+", t.rt]], ls = mob ? 12.5 : 14, lw = LG.map(function(z){ return (z[1] ? 20 : mn ? 26 : 34) + D.tw(ctx, z[2], ls, 800); });
      [[0, 1], [2, 3]].forEach(function(rw, n){ var yy = ly + rl + 14 + n * 19, wt = lw[rw[0]] + lw[rw[1]] + 16, x = lx - wt / 2; rw.forEach(function(z){ var q = LG[z]; ctx.save(); ctx.globalAlpha = vu[z] || (z === 2 && mn && haut) ? 1 : 0.28; if (q[1]) boule(ctx, x + 8, yy, 7.5, q[0], q[1], 10); else dessSp(ctx, q[0], x + (mn ? 11 : 15), yy, mn ? 9.5 : 7.6, 1, false, true); D.T(ctx, q[2], x + (q[1] ? 20 : mn ? 26 : 34), yy, {s:ls, w:800, a:"left"}); ctx.restore(); x += lw[z] + 16; }); });
      txt(ctx, [(mn ? 20 : 18) + " ions fer suivis ; H⁺ et H₂O non dessinés", (mn ? 20 : 18) + " ions fer suivis"], lx, ly + rl + 52, 13, 2 * Math.min(lx - bx - rB - 14, W - 19 - lx), {w:700, c:D.MUT});
      /* ---- courbe E(V) ---- */
      var gy = y0 + hS + 8, gh = H - 10 - gy, vm = vmax(); D.card(ctx, 10, gy, W - 20, gh); txt(ctx, [t.eq], W / 2, gy + 19, 16, W - 40, {c:D.INK});
      var sx = vm <= 6 ? 1 : vm <= 12 ? 2 : vm <= 30 ? 5 : vm <= 60 ? 10 : vm <= 100 ? 20 : 25, xt = []; for (i = 0; i <= vm + 1e-9; i += sx) xt.push([i, String(i)]);
      var g = X.plot(ctx, {L:58, R:W - 26, T:gy + 44, B:gy + gh - 33, x0:0, x1:vm, y0:0.5, y1:1.6, xt:xt, yt:[0.6, 0.8, 1.0, 1.2, 1.4].map(function(z){ return [z, X.fx(z, 1)]; }), xl:"V versé (mL)"}); G.ax = g; G.plot = [g.L - 4, g.T - 4, g.R + 4, g.B + 14]; D.T(ctx, "E (V)", 20, g.T + 1, {s:13, w:800, a:"left"});
      function trace(vA, vB, col, w){ var P = [], n = 90, z; for (z = 0; z <= n; z++){ var x = vA + (vB - vA) * z / n; P.push([x, 0]); } [-0.3, -0.1, -0.05, -0.02, -0.01, -0.004, -0.001, 0, 0.001, 0.004, 0.01, 0.02, 0.05, 0.1, 0.3].forEach(function(dv){ var x = Ve + dv * Ve / 20; if (x > vA && x < vB) P.push([x, 0]); }); [0.002, 0.006, 0.02, 0.05, 0.1].forEach(function(dv){ var x = dv * Ve / 20; if (x > vA && x < vB) P.push([x, 0]); }); P.sort(function(a, b){ return a[0] - b[0]; }); X.clipFn(ctx, g, function(){ D.line(ctx, P.filter(function(p){ return p[0] > 0; }).map(function(p){ return [g.X(p[0]), g.Y(Math.min(Ea, calc(p[0]).E))]; }), col, w); }); }
      if (haut) D.line(ctx, [[g.X(Ve), g.B], [g.X(Ve), g.T]], mn ? "#b0307a" : D.GREEN, 1.7, [5, 4]);
      if (V > 0) trace(0, V, D.BLUE, 3.4);
      if (haut){ var pe = calc(Ve), h2 = calc(Ve / 2), lt = "V_{éq} = " + X.fx(Ve, 2) + " mL", tw = D.tw(ctx, lt, 15, 800), lf = g.X(Ve) - 9 - tw > g.L + 4, yl2 = g.Y(lf ? 1.44 : 1.12); D.T(ctx, lt, g.X(Ve) + (lf ? -9 : 11), yl2, {s:15, w:800, a:lf ? "right" : "left", c:mn ? "#b0307a" : D.GREEN, halo:HL}); D.T(ctx, "E_{éq} = " + X.fx(arr(arr(pe.E, 3), 2), 2) + " V", g.X(Ve) + (lf ? -9 : 11), yl2 + 18, {s:13, w:700, a:lf ? "right" : "left", c:D.MUT, halo:HL});
        X.dot(ctx, g.X(Ve / 2), g.Y(h2.E), D.ORANGE, 4.5); var dt2 = mob || g.X(Ve) - g.L < 222 ? "½V_{éq} : " + X.fx(h2.E, 2) + " V" : "½V_{éq} : E = E°(Fe³⁺/Fe²⁺) = " + X.fx(h2.E, 2) + " V", dw = D.tw(ctx, dt2, 13, 800); D.T(ctx, dt2, D.clamp(g.X(Ve / 2), g.L + dw / 2 + 6, g.X(Ve) - 6 > g.L + dw + 8 ? g.X(Ve) - 6 - dw / 2 : 1e4), g.Y(h2.E) + 17, {s:13, w:800, c:CE, halo:HL}); }
      if (V > 0) X.dot(ctx, g.X(V), g.Y(Ea), D.BLUE, 7); else X.dot(ctx, g.X(0), g.Y(0.55), D.BLUE, 7);
      /* ---- lectures et note ---- */
      ro.set(0, haut ? X.fx(Ve, 2) + " mL" : "—"); ro.set(1, Ea == null ? "—" : X.fx(arr(Ea, 3), 3) + " V"); ro.set(2, haut ? res : "—");
      nt.set(V <= 0 ? "Pas encore de Fe³⁺ : le potentiel n’est pas défini. Ouvre le robinet." : !fini ? "Avant l’équivalence : mélange Fe²⁺/Fe³⁺, E varie lentement (tampon redox)." + (mn ? " MnO₄⁻ est décoloré dès qu’il rencontre Fe²⁺ ; Fe³⁺ donne la teinte jaune pâle." : " Cr³⁺ donne la teinte verte.") : !exc ? "Équivalence : n(Fe²⁺) = " + t.nu + " × n(" + t.a + ") = " + t.nu + " × " + t.ct + " × " + X.fx(Ve, 2) + "·10<sup>−3</sup> = " + X.htm(X.sg(t.nu * ctw * arr(Ve, 2) / 1000, 3)) + " mol. Le potentiel saute." + (mn ? " Une goutte de permanganate en excès suffit à donner le rose persistant." : " La teinte change peu : on suit E, ou on ajoute un indicateur redox.") : "Après l’équivalence : " + t.a + " en excès, E suit le couple " + t.a + "/" + t.rt + ".", fini && !exc ? "ok" : "");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; st.gt += dt; st.plu *= Math.exp(-dt * 3.2); st.dt0 = dt;
      if (demo.on){ st.t += dt; if (drive(st.t)){ st.t = 0; st.ac = 1 - st.ac; vv.set(0); drive(0); } } else { st.fl = 0; if (st.pour){ var Ve = veq(), v = vv.value, d = Math.abs(v - Ve) < 0.04 * Ve ? Ve / 60 : Ve / 7; var n2 = v + d * dt; if (v < Ve - 1e-6 && n2 > Ve) n2 = Ve; vv.set(n2); st.plu = 1; if (n2 >= vmax() - 1e-6) st.pour = false; } }
      var e1 = calc(vv.value).E, lent = demo.on || st.pour || st.gt < 1; st.Ea = e1 == null ? null : st.Ea == null || !lent || e1 < st.Ea ? e1 : Math.min(e1, st.Ea + 1.35 * dt); st.ros = vv.value >= veq() - 1e-6 ? lent ? Math.min(1, st.ros + dt / 0.35) : 1 : 0;
      render(); }).play();
  }
});
