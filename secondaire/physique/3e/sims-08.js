/* Chapitre 8 · Résultante et équilibre — refaites le 12/12/2026 en « schéma 2D » (style 3) : solide simple, vecteurs nets, construction animée */
(function(){
/* --- aides de dessin, style « schéma 2D » / « labo épuré » (décision d'Enzo du 12/12/2026) --- */
var D = SFA.draw, P = D.palette, G = 9.8, PI2 = Math.PI * 2;
var INK = "#13233a", MUTED = "#5b6576", LINE = "#2b3646", SOFT = "#c9d1dc";
/* nombres : décimales fixes, virgule, signe −, espace insécable pour les milliers */
function F(x, d){ d = d || 0; if (!isFinite(x)) return "—"; var s = Math.abs(x).toFixed(d), neg = x < 0 && +s !== 0, q = s.split("."), ip = q[0]; if (ip.length > 3) ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, " "); return (neg ? "−" : "") + ip + (q[1] ? "," + q[1] : ""); }
function rnd(x, d){ var p = Math.pow(10, d || 0); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; }
function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t){ return a + (b - a) * t; }
function ease(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
function rgb(h){ h = String(h); if (/^#[0-9a-f]{3}$/i.test(h)) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [128, 128, 128]; }
function shade(col, f){ return "rgb(" + rgb(col).map(function(v){ return Math.round(clamp(f < 0 ? v * (1 + f) : v + (255 - v) * f, 0, 255)); }).join(",") + ")"; }
function alpha(col, a){ var r = rgb(col); return "rgba(" + r[0] + "," + r[1] + "," + r[2] + "," + a + ")"; }
function lg(g, x0, y0, x1, y1, st){ var gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ gr.addColorStop(s[0], s[1]); }); return gr; }
function rr(g, x, y, w, h, r){ g.beginPath(); if (!(w > 0 && h > 0)) return; r = clamp(r || 0, 0, Math.min(w, h) / 2); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function poly(g, pts){ g.beginPath(); pts.forEach(function(p, i){ if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); }
function seg(g, a, b, w, col, dash){ g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.setLineDash(dash || []); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.restore(); }
function disc(g, x, y, r, fill){ if (!(r > 0)) return; g.beginPath(); g.arc(x, y, r, 0, PI2); g.fillStyle = fill; g.fill(); }
function TX(c, s, x, y, o){ D.text(c, s, x, y, o || {}); }
function textW(c, s, size, weight){ var g = c.ctx; g.save(); g.font = (weight || 800) + " " + size + "px Mulish, system-ui, sans-serif"; var w = g.measureText(s).width; g.restore(); return w; }
/* étiquette de force : texte coloré sur fond blanc */
function tag(c, s, x, y, col, size, align){ TX(c, s, x, y, {size:size || 13, color:col, weight:800, align:align || "center", bg:"rgba(255,255,255,.94)"}); }
/* flèche de force nette (liseré blanc facultatif quand elle passe sur un objet) */
function farrow(c, x1, y1, x2, y2, col, w, halo){ if (!(Math.hypot(x2 - x1, y2 - y1) >= 2)) return; w = w || 4; if (halo) D.arrow(c, x1, y1, x2, y2, "rgba(255,255,255,.95)", w + 3); D.arrow(c, x1, y1, x2, y2, col, w); }
/* fond : style 3 (blanc, quadrillage très léger) ou style 1 (dégradé clair, quadrillage) */
/* palette de nuit du mode studio (S.studioDark) : dk(c) dit si elle est active ; NC = couleurs de décor posées telles quelles */
function dk(c){ return !!(c.dark && c.dark()); }
var NC = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)"};
function paper(c, labo, step){
  var g = c.ctx, W = c.W, H = c.H, s = step || 28;
  if (dk(c)){ c.clear(); c.raw(function(){ g.save(); g.strokeStyle = NC.grid; g.lineWidth = 1; g.beginPath(); for (var x = 0.5; x < W; x += s){ g.moveTo(x, 0); g.lineTo(x, H); } for (var y = 0.5; y < H; y += s){ g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); g.restore(); }); return; }
  if (labo){ g.fillStyle = lg(g, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e2e7ee"]]); } else g.fillStyle = "#ffffff";
  g.fillRect(0, 0, W, H);
  g.save(); g.strokeStyle = labo ? "rgba(20,40,70,.05)" : "rgba(20,40,70,.04)"; g.lineWidth = 1; g.beginPath();
  for (var x = 0.5; x < W; x += s){ g.moveTo(x, 0); g.lineTo(x, H); }
  for (var y = 0.5; y < H; y += s){ g.moveTo(0, y); g.lineTo(W, y); }
  g.stroke(); g.restore();
}
/* cartouche blanc arrondi, ombre douce */
function card(c, x, y, w, h){ if (dk(c)){ var g = c.ctx; c.raw(function(){ g.save(); g.fillStyle = NC.card; rr(g, x, y, w, h, 12); g.fill(); g.strokeStyle = NC.edge; g.lineWidth = 1; rr(g, x + 0.5, y + 0.5, w - 1, h - 1, 12); g.stroke(); g.restore(); }); return; } D.panel(c, x, y, w, h, {fill:"#ffffff", stroke:"rgba(200,208,220,.9)", radius:12}); }
/* support hachuré (plafond : down = false, hachures au-dessus ; sol : down = true, hachures en dessous) */
function hatch(c, x0, x1, y, down, off){
  var g = c.ctx, d = down ? 1 : -1, o = ((off || 0) % 14 + 14) % 14;
  g.save(); g.strokeStyle = LINE; g.lineWidth = 2.6; g.lineCap = "butt"; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  g.save(); g.beginPath(); g.rect(x0, y - 12, x1 - x0, 24); g.clip();
  g.lineWidth = 1.4; g.beginPath(); for (var x = x0 - o; x < x1 + 14; x += 14){ g.moveTo(x, y); g.lineTo(x - 10, y + d * 10); } g.stroke(); g.restore(); g.restore();
}
/* poignée qu'on peut saisir : anneau fin qui pulse */
function grip(c, x, y, col, t){ var g = c.ctx, r = 10 + Math.sin((t || 0) * 4) * 1.6; g.save(); g.beginPath(); g.arc(x, y, r, 0, PI2); g.fillStyle = "rgba(255,255,255,.55)"; g.fill(); g.lineWidth = 2; g.strokeStyle = col; g.setLineDash([4, 3]); g.stroke(); g.restore(); }
/* canevas : rapport hauteur/largeur rd sur grand écran, rm sur téléphone (hauteur ≤ 600 px) */
function mkc(k, rd, rm){ var c = k.canvas(0, {ratio:rd}); Object.defineProperty(c, "ratio", {get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return w < 500 ? Math.min(rm, 600 / Math.max(260, w)) : rd; }, configurable:true}); c.resize(); return c; }
/* graphe simple : repère dans le rectangle (x, y, w, h) ; renvoie {X, Y, L, R, T, B} */
function niceStep(span, n){ var raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
function plot(c, o){
  var g = c.ctx, L = o.x + (o.padL || 44), R = o.x + o.w - (o.padR || 12), T = o.y + (o.padT || 24), B = o.y + o.h - (o.padB || 22);
  var X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }, Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); };
  var sx = o.sx || niceStep(o.x1 - o.x0, 5), sy = o.sy || niceStep(o.y1 - o.y0, (B - T) > 110 ? 4 : 3), v;
  g.save(); g.lineWidth = 1;
  for (v = Math.ceil(o.x0 / sx - 1e-9) * sx; v <= o.x1 + 1e-9; v += sx){ g.strokeStyle = "rgba(120,135,155,.16)"; g.beginPath(); g.moveTo(Math.round(X(v)) + 0.5, T); g.lineTo(Math.round(X(v)) + 0.5, B); g.stroke();
    if (o.xlab !== false) TX(c, F(v, sx < 1 ? 1 : 0), X(v), B + 11, {size:12, color:MUTED, weight:700}); }
  for (v = Math.ceil(o.y0 / sy - 1e-9) * sy; v <= o.y1 + 1e-9; v += sy){ var z = Math.abs(v) < sy * 1e-6; g.strokeStyle = z ? "#5b6576" : "rgba(120,135,155,.16)"; g.lineWidth = z ? 1.3 : 1; g.beginPath(); g.moveTo(L, Math.round(Y(v)) + 0.5); g.lineTo(R, Math.round(Y(v)) + 0.5); g.stroke();
    TX(c, F(z ? 0 : v, sy < 1 ? 1 : 0), L - 6, Y(v), {size:12, color:MUTED, weight:700, align:"right"}); }
  g.strokeStyle = "#5b6576"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(L + 0.5, T - 4); g.lineTo(L + 0.5, B); if (o.y0 >= 0) g.lineTo(R + 4, B + 0.5); g.stroke();
  g.restore();
  if (o.ylab) TX(c, o.ylab, L + 6, o.y + 11, {size:12.5, color:o.ycol || INK, weight:900, align:"left"});
  if (o.xname) TX(c, o.xname, R, o.y + 11, {size:12, color:MUTED, weight:800, align:"right"});
  return {X:X, Y:Y, L:L, R:R, T:T, B:B};
}

function SIM(id, fn){ var m = META[id]; if (!m) throw new Error("meta " + id); m.build = fn; SFA.sim(m); }

var META = {};
META["p3-c08-colineaires"] = {
  id:"p3-c08-colineaires", ch:"c08", tag:"Classique",
  titre:"Deux forces sur un chariot : la résultante",
  resume:"Deux forces de même direction agissent sur un chariot : repos, accélération, ou vitesse constante ?",
  but:"Deux forces F₁ et F₂ de même direction agissent sur un chariot (comptées positives vers la droite). Règle-les (curseurs, ou tire la pointe des flèches), ainsi que la masse et la vitesse de départ, et regarde la vitesse évoluer sur le graphique v(t).",
  aRetenir:"Pour des forces de même direction : on additionne les forces de même sens et on soustrait celles de sens contraires. La résultante ΣF = F₁ + F₂ (somme des forces, en comptant les signes). Si ΣF = 0, la vitesse ne change pas : un chariot lancé continue en ligne droite à vitesse constante, sans qu'aucune force ne soit nécessaire pour « le maintenir ».",
  piege:"« Il faut une force pour maintenir un mouvement » est faux : sans frottement, ΣF = 0 donne une vitesse constante. C'est la résultante non nulle qui change la vitesse (ici : a = ΣF / m, sans frottement)."};
META["p3-c08-parallelogramme"] = {
  id:"p3-c08-parallelogramme", ch:"c08", tag:"Géométrie",
  titre:"Composer deux forces : le parallélogramme",
  resume:"Deux forces tirent un anneau par le même point : la résultante est la diagonale du parallélogramme, construite sous tes yeux.",
  but:"Deux forces F₁ et F₂ tirent un anneau, appliquées au même point. Règle F₁, F₂ et l'angle α entre elles (ou tire la pointe d'une flèche). Regarde la construction du parallélogramme et compare la valeur de la résultante R à la somme F₁ + F₂ (1 carreau = 10 N).",
  aRetenir:"La résultante de deux forces appliquées au même point est la diagonale du parallélogramme construit sur elles. Sa valeur dépend de l'angle : elle est maximale (F₁ + F₂) quand les forces ont même sens, minimale (|F₁ − F₂|) quand elles sont opposées. À 90° : R² = F₁² + F₂².",
  piege:"On ne peut pas additionner les valeurs « simplement » : 30 N + 40 N ne donnent 70 N que si les forces ont même direction et même sens. À 90°, on obtient 50 N."};
META["p3-c08-deux-fils"] = {
  id:"p3-c08-deux-fils", ch:"c08", tag:"Surprenant",
  titre:"Un objet suspendu à deux fils : la tension explose",
  resume:"Un objet pend à un anneau tenu par deux fils : écarte-les, la tension de chaque fil dépasse vite le poids de l'objet.",
  but:"Un objet est accroché à un anneau tenu par deux fils fixés au plafond. Règle la masse et l'angle entre les fils (ou fais glisser une attache du plafond). Observe la tension de chaque fil et le triangle des forces. Jusqu'où les fils résistent-ils ?",
  aRetenir:"L'objet est en équilibre : la résultante des deux tensions compense le poids. Chaque fil porte T = P / (2·cos(α/2)) : à 0°, T = P/2 ; à 120°, T = P ; au-delà, T dépasse P. Plus les fils sont écartés, plus la tension est grande, et il est impossible de tendre les fils parfaitement horizontaux.",
  piege:"Deux fils ne portent pas « la moitié chacun » en général : seulement quand ils sont verticaux. Un fil presque horizontal supporte une tension bien supérieure au poids."};
META["p3-c08-equilibre-plan"] = {
  id:"p3-c08-equilibre-plan", ch:"c08", tag:"Animation",
  titre:"Tirer une caisse : quand bouge-t-elle ?",
  resume:"On tire une caisse posée sur le sol : le frottement s'oppose à la traction, jusqu'à une valeur maximale.",
  but:"Une caisse posée sur le sol est tirée par une corde. Règle la force de traction (curseur, ou tire la pointe de la flèche F), la masse et la surface. Regarde les quatre forces et la résultante : la caisse reste immobile tant que la résultante est nulle.",
  aRetenir:"Une caisse immobile est en équilibre : poids et réaction du sol se compensent verticalement, traction et frottement se compensent horizontalement. Elle ne démarre que si la traction dépasse le frottement maximal f<sub>max</sub> = μ·m·g. Ensuite, la résultante n'est plus nulle : sa vitesse augmente.",
  piege:"Tant que la caisse ne bouge pas, le frottement vaut exactement la traction (il s'adapte) ; il ne vaut pas toujours μ·m·g. Modèle simplifié : frottement en mouvement = frottement maximal."};

/* ================= 1 · Tirer une caisse ================= */
var SURF = [["0.03", "Acier sur glace (μ = 0,03)"], ["0.4", "Bois sur bois (μ = 0,40)"], ["0.8", "Caoutchouc sur béton (μ = 0,80)"]];
var SNAME = {"0.03":"acier sur glace · μ = 0,03", "0.4":"bois sur bois · μ = 0,40", "0.8":"caoutchouc sur béton · μ = 0,80"};
SIM("p3-c08-equilibre-plan", function(k, S){
  var c = mkc(k, 1.0, 1.36);
  S.studioDark(c, {"#dcb07a":"#8a6844", "#c4955c":"#6e5133", "s:#8a6233":"#c49a66", "s:rgba(138,98,51,.35)":"rgba(214,176,124,.35)", "rgba(15,27,45,.10)":"rgba(0,0,0,.4)"});   /* palette de nuit en mode studio : caisse en bois sombre */
  var st = {auto:true, x:0, v:0, fade:0, fdir:0, run:0, si:0, Fd:250, hold:0, drag:null, t:0, geo:{}};
  function user(){ st.auto = false; }
  function place(){ st.x = 0; st.v = 0; st.run = 0; st.hold = 0; }
  var ft = k.slider("Force de traction F", 0, 600, 10, 250, "N", user);
  var m = k.slider("Masse de la caisse", 10, 100, 5, 70, "kg", function(){ user(); place(); });
  var su = k.select("Surface", SURF, "0.4", function(){ user(); place(); });
  k.button("▶ Démonstration", function(){ st.auto = true; st.si = 0; su.set("0.4"); m.set(70); ft.set(250); st.Fd = 250; place(); }, true);
  k.button("Caisse au départ", function(){ place(); });
  var ro = k.readouts(["Frottement f", "Résultante horizontale", "État"]);
  var nt = k.note("", "");
  var DEMO = ["0.4", "0.8", "0.03"];
  c.cv.style.touchAction = "pan-y";
  c.pointer(function(ty, p){
    var q = st.geo; if (!q.kf) return;
    var near = Math.hypot(p.x - q.tx, p.y - q.ty) < 34 || (Math.abs(p.y - q.ty) < 22 && p.x > q.ax && p.x < q.tx + 30);
    if (ty === "move"){ c.cv.style.cursor = near ? "ew-resize" : "default"; return; }
    if (ty === "down"){ st.drag = near; if (near) user(); }
    if ((ty === "down" || ty === "drag") && st.drag){ ft.set(clamp(Math.round((p.x - q.ax) / q.kf / 10) * 10, 0, 600)); k.redraw(); }
    if (ty === "up") st.drag = null;
  });
  var lp = k.loop(function(dt){
    st.t += dt;
    if (st.fdir){ st.fade = clamp(st.fade + st.fdir * dt / 0.4, 0, 1);
      if (st.fdir > 0 && st.fade >= 1){ place(); if (st.auto){ st.si = (st.si + 1) % DEMO.length; su.set(DEMO[st.si]); var f0 = Math.floor(0.85 * +su.value * m.value * G / 10) * 10; ft.set(f0); st.Fd = f0; } st.fdir = -1; }
      else if (st.fdir < 0 && st.fade <= 0) st.fdir = 0; }
    var fm = +su.value * m.value * G;
    if (st.auto && st.fdir === 0){
      if (st.run === 0){ st.hold += dt; if (st.hold > 2.2) st.Fd = Math.min(600, st.Fd + Math.max(30, fm / 4) * dt); }
      else st.Fd = Math.min(Math.min(600, Math.ceil((fm * 1.35 + 30) / 10) * 10), st.Fd + 260 * dt);
      ft.set(Math.min(600, Math.floor(st.Fd / 10) * 10));
    }
    var Fv = ft.value;
    if (st.v <= 1e-9 && Fv <= fm) st.v = 0; else st.v = Math.max(0, st.v + (Fv - fm) / m.value * dt);
    st.x += st.v * dt; if (st.v > 0) st.run += dt;
    if (st.fdir === 0 && st.x > (st.auto ? 2.4 : 3.2)) st.fdir = 1;
    k.redraw();
  });
  lp.play();
  k.draw(function(){
    var W = c.W, H = c.H, g = c.ctx, mob = W < 500, fs = mob ? 13 : 14;
    var N = m.value * G, mu = +su.value, fm = mu * N, Fv = ft.value, moving = st.v > 1e-9, fr = moving ? fm : Math.min(Fv, fm), Rh = Fv - fr;
    /* valeurs affichées : arrondies à l'unité, R calculée avec les valeurs affichées (F est un entier) */
    var frD = Math.round(fr), fmD = Math.round(fm), RhD = moving ? Fv - fmD : 0;
    paper(c, false);
    /* cartouche */
    var ch = mob ? 66 : 64; card(c, 10, 10, W - 20, ch);
    TX(c, "f = " + F(frD, 0) + " N", 24, 10 + (mob ? 22 : 24), {size:mob ? 21 : 24, color:P.amber, weight:900, align:"left"});
    TX(c, "frottement", 24 + textW(c, "f = " + F(frD, 0) + " N", mob ? 21 : 24, 900) + 10, 10 + (mob ? 23 : 25), {size:12.5, color:MUTED, weight:800, align:"left"});
    TX(c, "f max = μ·m·g = " + F(fmD, 0) + " N", W - 24, 10 + (mob ? 22 : 24), {size:mob ? 12 : 13, color:INK, weight:800, align:"right"});
    var bx = 24, bw = W - 48, by = 10 + ch - 20, u2 = fm > 0 ? clamp(fr / fm, 0, 1) : 0;
    rr(g, bx, by, bw, 8, 4); g.fillStyle = "#e6eaf0"; g.fill(); rr(g, bx, by, Math.max(8, bw * u2), 8, 4); g.fillStyle = moving ? P.red : P.amber; g.fill();
    g.fillStyle = INK; g.fillRect(bx + bw - 1.5, by - 4, 3, 16);
    /* grande phrase */
    var phr = moving ? "elle glisse : ΣF = " + F(RhD, 0) + " N, la vitesse augmente" : (Fv > fm ? "F dépasse f max : elle démarre" : "immobile : f compense F, résultante nulle");
    TX(c, phr, W / 2, 10 + ch + 24, {size:mob ? 15 : 17, color:moving ? P.red : P.green, weight:900});
    /* géométrie : G au milieu de la zone libre, échelle commune à toutes les forces */
    var top = 10 + ch + 46, bot = H - 30, bs = Math.min(W * (mob ? 0.25 : 0.24), 120), Gy = (top + bot) / 2, groundY = Gy + bs / 2;
    var kf = Math.min((Gy - top - 14) / N, (bot - Gy - 6) / N, (W - 44 - bs / 2) / 1200);
    var cx = clamp(W / 2 - bs / 4, 14 + 600 * kf, W - 30 - bs / 2 - 600 * kf), x0 = cx - bs / 2, ax = x0 + bs, ay = Gy;
    /* sol hachuré qui défile, repères tous les 0,5 m */
    var ppm = bs / 0.8, off = st.x * ppm;
    hatch(c, 0, W, groundY, true, off);
    g.save(); g.fillStyle = "rgba(43,54,70,.45)"; for (var mk = Math.floor((-off - 40) / (ppm * 0.5)); mk * ppm * 0.5 - off < W + 40; mk++){ var xm = mk * ppm * 0.5 - off + cx; if (xm < -5 || xm > W + 5) continue; g.fillRect(xm - 0.75, groundY - 6, 1.5, 6); } g.restore();
    TX(c, F(m.value, 0) + " kg · " + SNAME[su.value], W - 14, H - 12, {size:12, color:MUTED, weight:800, align:"right", bg:"rgba(255,255,255,.9)"});
    /* traînées de vitesse */
    if (moving){ for (var q = 0; q < 3; q += 2){ var ly = groundY - bs * (0.25 + q * 0.25); seg(g, [x0 - 8, ly], [x0 - 14 - Math.min(46, st.v * 16), ly], 2, "rgba(91,101,118,.4)"); } }
    /* caisse : aplat bois, liseré, légère ombre de contact */
    g.save(); g.fillStyle = "rgba(15,27,45,.10)"; g.beginPath(); g.ellipse(cx, groundY + 1, bs * 0.55, 3, 0, 0, PI2); g.fill(); g.restore();
    rr(g, x0, groundY - bs, bs, bs, 6); g.fillStyle = lg(g, 0, groundY - bs, 0, groundY, [[0, "#dcb07a"], [1, "#c4955c"]]); g.fill(); g.lineWidth = 2; g.strokeStyle = "#8a6233"; g.stroke();
    g.save(); g.strokeStyle = "rgba(138,98,51,.35)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0 + 8, groundY - bs + 8); g.lineTo(x0 + bs - 8, groundY - 8); g.moveTo(x0 + bs - 8, groundY - bs + 8); g.lineTo(x0 + 8, groundY - 8); g.stroke(); g.restore();
    /* corde jusqu'au bord droit */
    seg(g, [ax, ay], [W + 4, ay], 2.2, "#9a8466");
    /* forces */
    farrow(c, cx, Gy, cx, Gy + N * kf, P.red, 4.4, true);
    farrow(c, cx, Gy, cx, Gy - N * kf, P.acc, 4.4, true);
    if (Fv > 0) farrow(c, ax, ay, ax + Fv * kf, ay, P.violet, 4.8);
    if (fr > 0.05) farrow(c, cx, groundY - 2, cx - fr * kf, groundY - 2, P.amber, 4.8, true);
    disc(g, cx, Gy, 4.2, INK); disc(g, cx, Gy, 1.8, "#fff");
    /* étiquettes : P et N au bout de leur flèche, ou hors de la caisse si la flèche est courte */
    var blkTop = groundY - bs, pLy = Math.max(Gy + N * kf - 10, groundY + 18), nLy = Math.min(Gy - N * kf + 10, blkTop - 12);
    tag(c, "P = " + F(N, 0) + " N", cx + 10, pLy, P.red, fs, "left");
    tag(c, "N = " + F(N, 0) + " N", cx + 10, nLy, P.acc, fs, "left");
    if (fr > 0.05){ var fl = "f = " + F(frD, 0) + " N", wl = textW(c, fl, fs, 800); tag(c, fl, clamp(Math.min(cx - fr * kf / 2, cx - 14 - wl / 2), wl / 2 + 8, W), groundY + (mob ? 44 : 46), P.amber, fs); }
    var tx = ax + Fv * kf, tyy = ay;
    var Fl = "F = " + F(Fv, 0) + " N", Fw = textW(c, Fl, mob ? 15 : 16, 800);
    tag(c, Fl, clamp(ax + Fv * kf / 2, ax + Fw / 2 + 6, W - Fw / 2 - 6), ay - 22, P.violet, mob ? 15 : 16);
    if (moving && Math.abs(RhD) >= 1){
      var ry = blkTop - 18; if (Math.abs(ry - nLy) < 26) ry = nLy - 26 >= top ? nLy - 26 : nLy + 26;
      var rl = "ΣF = " + F(RhD, 0) + " N", rw = textW(c, rl, fs, 800), rt = cx + Rh * kf;
      farrow(c, cx, ry, rt, ry, P.green, 5);
      var right = Rh > 0 ? (rt + 10 + rw <= W - 6) : (cx + 10 + rw <= W - 6), lx2 = Rh > 0 ? (right ? rt + 10 : cx - 10) : (rt - 10 - rw >= 6 ? rt - 10 : cx + 10);
      tag(c, rl, lx2, ry, P.green, fs, (Rh > 0 ? right : rt - 10 - rw < 6) ? "left" : "right"); }
    if (moving) TX(c, "v = " + F(st.v, 1) + " m/s", x0 - 10, groundY - bs * 0.5, {size:12.5, color:MUTED, weight:800, align:"right", bg:"rgba(255,255,255,.9)"});
    st.geo = {kf:kf, ax:ax, tx:tx, ty:tyy};
    if (!st.drag) grip(c, tx + 4, tyy, P.violet, st.t);
    /* échelle */
    seg(g, [14, H - 12], [14 + 100 * kf, H - 12], 2, MUTED); seg(g, [14, H - 16], [14, H - 8], 2, MUTED); seg(g, [14 + 100 * kf, H - 16], [14 + 100 * kf, H - 8], 2, MUTED);
    TX(c, "100 N", 20 + 100 * kf, H - 12, {size:12, color:MUTED, weight:800, align:"left"});
    if (st.fade > 0){ g.fillStyle = "rgba(255,255,255," + (st.fade * 0.92) + ")"; g.fillRect(0, 0, W, H); }
    ro.set(0, F(frD, 0) + " N"); ro.set(1, F(RhD, 0) + " N"); ro.set(2, moving ? "en mouvement" : (Fv > fm ? "va démarrer" : "à l'arrêt (équilibre)"));
    nt.set(moving ? "Résultante ΣF = F − f<sub>max</sub> = " + F(Fv, 0) + " − " + F(fmD, 0) + " = " + F(RhD, 0) + " N : la vitesse augmente (sans aucune autre force)."
      : (Fv <= fm ? "Équilibre : f = F = " + F(Fv, 0) + " N ≤ f<sub>max</sub> = μ·m·g = " + F(mu, 2) + " × " + F(m.value, 0) + " × 9,8 = " + F(fmD, 0) + " N. Résultante nulle, la caisse ne bouge pas." : "F dépasse f<sub>max</sub> = " + F(fmD, 0) + " N : la caisse démarre."), moving ? "warn" : "ok");
  });
});

/* ================= 2 · Deux forces colinéaires sur un chariot ================= */
function cart(c, cx, yb, w, ph){
  var g = c.ctx, h = w * 0.42, r = w * 0.08, y0 = yb - 2 * r - h;
  g.save(); g.fillStyle = "rgba(15,27,45,.10)"; g.beginPath(); g.ellipse(cx, yb + 1, w * 0.5, 3, 0, 0, PI2); g.fill(); g.restore();
  rr(g, cx - w / 2, y0, w, h, 8); g.fillStyle = lg(g, 0, y0, 0, y0 + h, [[0, "#e9eef5"], [1, "#cdd6e2"]]); g.fill(); g.lineWidth = 2; g.strokeStyle = "#7d8a9c"; g.stroke();
  g.fillStyle = "#b9c4d2"; g.fillRect(cx - w / 2 + 6, y0 + h - 6, w - 12, 3);
  [cx - w * 0.3, cx + w * 0.3].forEach(function(x){ disc(g, x, yb - r, r, "#3b4658"); disc(g, x, yb - r, r * 0.45, "#c9d1dc"); g.strokeStyle = "#3b4658"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x + Math.cos(ph) * r * 0.45, yb - r + Math.sin(ph) * r * 0.45); g.lineTo(x - Math.cos(ph) * r * 0.45, yb - r - Math.sin(ph) * r * 0.45); g.stroke(); });
  return {top:y0, mid:y0 + h / 2, h:h};
}
SIM("p3-c08-colineaires", function(k, S){
  var c = mkc(k, 1.12, 1.6), VMAX = 2;
  S.studioDark(c, {"#3b4658":"#56657c", "#c9d1dc":"#1c2636", "s:#3b4658":"#a3b1c6", "rgba(15,27,45,.10)":"rgba(0,0,0,.4)"});   /* palette de nuit en mode studio : roues en métal sombre */
  var st = {auto:true, sc:0, t:0, x:0, v:0, hold:0, hist:[[0, 0]], drag:null, geo:{}, tt:0, capped:false, ph:0};
  function user(){ st.auto = false; restart(); }
  var f1 = k.slider("Force F₁ (> 0 : vers la droite)", -40, 40, 5, 30, "N", user);
  var f2 = k.slider("Force F₂ (> 0 : vers la droite)", -40, 40, 5, -20, "N", user);
  var m = k.slider("Masse du chariot", 10, 50, 5, 20, "kg", user);
  var v0 = k.slider("Vitesse de départ", -2, 2, 0.5, 0, "m/s", user);
  var SC = [[30, -20, 0], [20, -20, 1], [10, -20, 1.5], [20, -20, 0]];
  function restart(){ st.t = 0; st.x = 0; st.v = v0.value; st.hold = 0; st.capped = false; st.hist = [[0, v0.value]]; }
  function scen(i){ var q = SC[i]; f1.set(q[0]); f2.set(q[1]); v0.set(q[2]); m.set(20); restart(); }
  k.button("▶ Démonstration", function(){ st.auto = true; st.sc = 0; scen(0); }, true);
  k.button("Relancer le chariot", function(){ restart(); });
  var ro = k.readouts(["Résultante ΣF", "Accélération (sans frottement)", "Vitesse"]);
  var nt = k.note("", "");
  scen(0);
  c.cv.style.touchAction = "pan-y";
  c.pointer(function(ty, p){
    var q = st.geo; if (!q.kf) return;
    var t1 = [q.cx + f1.value * q.kf, q.y1], t2 = [q.cx + f2.value * q.kf, q.y2], d1 = Math.hypot(p.x - t1[0], p.y - t1[1]), d2 = Math.hypot(p.x - t2[0], p.y - t2[1]);
    if (ty === "move"){ c.cv.style.cursor = Math.min(d1, d2) < 28 ? "ew-resize" : "default"; return; }
    if (ty === "down"){ st.drag = d1 < 30 && d1 <= d2 ? 1 : d2 < 30 ? 2 : null; if (st.drag) st.auto = false; }
    if ((ty === "down" || ty === "drag") && st.drag){ var sl = st.drag === 1 ? f1 : f2; sl.set(clamp(Math.round((p.x - q.cx) / q.kf / 5) * 5, -40, 40)); restart(); k.redraw(); }
    if (ty === "up") st.drag = null;
  });
  var lp = k.loop(function(dt){
    st.tt += dt;
    var a = (f1.value + f2.value) / m.value;
    if (st.t < 6 && !st.capped){ var h = Math.min(dt, 6 - st.t); st.v += a * h; st.x += st.v * h; st.t += h;
      if (Math.abs(st.v) >= VMAX){ st.v = clamp(st.v, -VMAX, VMAX); st.capped = true; }
      st.hist.push([st.t, st.v]); }
    else { st.hold += dt; if (st.hold > 1.8){ if (st.auto){ st.sc = (st.sc + 1) % SC.length; scen(st.sc); } else restart(); } }
    k.redraw();
  });
  lp.play();
  k.draw(function(){
    var W = c.W, H = c.H, g = c.ctx, mob = W < 500, F1 = f1.value, F2 = f2.value, R = F1 + F2, M = m.value, a = R / M, fs = mob ? 13 : 14;
    paper(c, false);
    var ch = mob ? 62 : 60; card(c, 10, 10, W - 20, ch);
    TX(c, "ΣF = F₁ + F₂ = " + F(R, 0) + " N", 24, 10 + 23, {size:mob ? 19 : 22, color:P.green, weight:900, align:"left"});
    TX(c, "v = " + F(st.v, 1) + " m/s", W - 24, 10 + 23, {size:mob ? 15 : 17, color:P.acc, weight:900, align:"right"});
    var etat = st.capped ? "2 m/s atteints : on relance" : R === 0 ? (Math.abs(st.v) < 1e-9 ? "ΣF = 0 et v = 0 : le chariot reste au repos" : "ΣF = 0 : la vitesse reste constante") : (a * st.v < 0 ? "ΣF opposée au mouvement : il ralentit" : "ΣF non nulle : la vitesse change");
    TX(c, etat, 24, 10 + ch - 15, {size:13, color:INK, weight:800, align:"left"});
    /* scène : rail gradué qui défile, chariot centré */
    var gh = mob ? 226 : 240, sTop = 10 + ch + 10, sBot = H - gh - 14, yb = sBot - 26, cw = Math.min(W * 0.59, 320), cx = W / 2, ppm = W / 4.2, off = st.x * ppm;
    hatch(c, 0, W, yb, true, off);
    for (var mk = Math.floor((st.x - 3) * 2); mk <= Math.ceil((st.x + 3) * 2); mk++){ var xm = cx + (mk / 2 - st.x) * ppm; if (xm < -20 || xm > W + 20) continue; seg(g, [xm, yb], [xm, yb - (mk % 2 ? 4 : 8)], 1.5, "rgba(43,54,70,.55)"); var ml = F(mk / 2, 0) + " m", mw = textW(c, ml, 12, 700) / 2 + 6; if (mk % 2 === 0 && xm - mw > 2 && xm + mw < W - 2) TX(c, ml, xm, yb + 22, {size:12, color:MUTED, weight:700, bg:"rgba(255,255,255,.9)"}); }
    var moving = Math.abs(st.v) > 0.02 && st.t < 6 && !st.capped;
    if (moving){ var sgn = st.v > 0 ? -1 : 1; for (var q = 0; q < 3; q++){ var ly = yb - cw * 0.2 - q * cw * 0.12; seg(g, [cx + sgn * (cw / 2 + 8), ly], [cx + sgn * (cw / 2 + 12 + Math.min(40, Math.abs(st.v) * 18)), ly], 2, "rgba(91,101,118,.4)"); } }
    var cg = cart(c, cx, yb, cw, st.x / (cw * 0.1 / ppm));
    /* forces : F₁ au-dessus, F₂ en dessous de la ligne d'action (même échelle) ; R au-dessus du chariot */
    var kf = Math.min(W * 0.42 / 40, (W / 2 - 16) / 40), y1 = cg.mid - cg.h * 0.2, y2 = cg.mid + cg.h * 0.2;
    st.geo = {kf:kf, cx:cx, y1:y1, y2:y2};
    disc(g, cx, cg.mid, 4, INK);
    if (F1) farrow(c, cx, y1, cx + F1 * kf, y1, P.red, 4.6, true);
    if (F2) farrow(c, cx, y2, cx + F2 * kf, y2, P.violet, 4.6, true);
    function lbl(F0, y, s, col, up){ var x = cx + F0 * kf, w = textW(c, s, fs, 800); x = clamp(x, w / 2 + 6, W - w / 2 - 6); tag(c, s, x, y + (up ? -20 : 20), col, fs); }
    lbl(F1, y1, "F₁ = " + F(F1, 0) + " N", P.red, true); lbl(F2, y2, "F₂ = " + F(F2, 0) + " N", P.violet, F1 === 0 || F1 * F2 < 0);
    if (!st.drag){ if (F1) grip(c, cx + F1 * kf, y1, P.red, st.tt); if (F2) grip(c, cx + F2 * kf, y2, P.violet, st.tt + 1); }
    var yR = cg.top - 26;
    if (R){ farrow(c, cx, yR, cx + R * kf, yR, P.green, 6); var rs = "ΣF = " + F(R, 0) + " N", rw = textW(c, rs, fs + 1, 800); tag(c, rs, clamp(cx + R * kf + (R > 0 ? 12 + rw / 2 : -12 - rw / 2), rw / 2 + 6, W - rw / 2 - 6), yR - (Math.abs(R * kf) > W / 2 - rw - 30 ? 20 : 0), P.green, fs + 1); }
    else { disc(g, cx, yR, 5, P.green); tag(c, "ΣF = 0", cx, yR - 18, P.green, fs + 1); }
    /* graphique v(t) */
    var gy0 = H - gh - 4; card(c, 10, gy0, W - 20, gh);
    var pl = plot(c, {x:10, y:gy0, w:W - 20, h:gh, x0:0, x1:6, y0:-2.5, y1:2.5, sx:1, sy:1, ylab:"v (m/s)", ycol:P.acc, xname:"t (s)", padL:40, padR:16, padT:28, padB:24});
    g.save(); g.beginPath(); g.rect(pl.L, pl.T - 2, pl.R - pl.L, pl.B - pl.T + 4); g.clip();
    D.line(c, pl.X(0), pl.Y(v0.value), pl.X(6), pl.Y(v0.value + a * 6), "rgba(31,75,158,.3)", 1.8, [5, 4]);
    seg(g, [pl.L, pl.Y(2)], [pl.R, pl.Y(2)], 1, "rgba(192,50,29,.35)", [3, 4]); seg(g, [pl.L, pl.Y(-2)], [pl.R, pl.Y(-2)], 1, "rgba(192,50,29,.35)", [3, 4]);
    g.strokeStyle = P.acc; g.lineWidth = 3.2; g.lineJoin = "round"; g.beginPath(); st.hist.forEach(function(p, i){ if (i) g.lineTo(pl.X(p[0]), pl.Y(p[1])); else g.moveTo(pl.X(p[0]), pl.Y(p[1])); }); g.stroke(); g.restore();
    var l = st.hist[st.hist.length - 1]; D.dot(c, pl.X(l[0]), pl.Y(l[1]), 5.5, P.acc);
    TX(c, "pente = a = " + F(a, 2) + " m/s²", (pl.L + pl.R) / 2 + 10, gy0 + 11, {size:12, color:MUTED, weight:800});
    ro.set(0, F(R, 0) + " N"); ro.set(1, F(a, 2) + " m/s²"); ro.set(2, F(st.v, 1) + " m/s");
    nt.set(R === 0 ? (v0.value === 0 ? "ΣF = 0 et vitesse nulle : le chariot reste <b>au repos</b>." : "ΣF = 0 : la vitesse reste constante, le chariot continue <b>en ligne droite à vitesse constante</b>, sans aucune force pour l'entretenir.")
      : "ΣF = " + F(F1, 0) + " + (" + F(F2, 0) + ") = <b>" + F(R, 0) + " N</b>, dirigée vers " + (R > 0 ? "la droite" : "la gauche") + " : la vitesse varie de " + F(a, 2) + " m/s à chaque seconde (a = ΣF / m = " + F(R, 0) + " / " + F(M, 0) + "). Sans frottement ; l'essai s'arrête à 2 m/s.", "ok");
  });
});

/* ================= 3 · Le parallélogramme des forces (construction animée) ================= */
SIM("p3-c08-parallelogramme", function(k, S){
  var c = mkc(k, 1.0, 1.42);
  S.studioDark(c);   /* palette de nuit en mode studio */
  var SEQ = [60, 90, 120, 180, 0];
  var st = {auto:true, t:0, cons:0, si:0, ph:"cons", pt:0, a0:60, a1:60, drag:null, sc:null, O:null, geo:null, last:""};
  function user(){ st.auto = false; }
  var f1 = k.slider("F₁", 0, 100, 5, 30, "N", user), f2 = k.slider("F₂", 0, 100, 5, 40, "N", user), al = k.slider("Angle α entre F₁ et F₂", 0, 180, 5, 60, "°", user);
  var eq = k.toggle("Montrer la force équilibrante", false, user);
  k.button("▶ Démonstration", function(){ st.auto = true; st.si = 0; st.ph = "cons"; st.cons = 0; st.pt = 0; f1.set(30); f2.set(40); al.set(60); eq.set(false); }, true);
  k.button("Rejouer la construction", function(){ st.cons = 0; });
  var ro = k.readouts(["Résultante R", "Angle de R avec F₁", "Cas particulier"]);
  var nt = k.note("", "");
  c.cv.style.touchAction = "pan-y";
  c.pointer(function(ty, p){
    var q = st.geo; if (!q) return;
    var d1 = Math.hypot(p.x - q.p1[0], p.y - q.p1[1]), d2 = Math.hypot(p.x - q.p2[0], p.y - q.p2[1]);
    if (ty === "move"){ c.cv.style.cursor = Math.min(d1, d2) < 26 ? "grab" : "default"; return; }
    if (ty === "down"){ st.drag = d1 < 28 && d1 <= d2 ? 1 : d2 < 28 ? 2 : null; if (st.drag) user(); }
    if ((ty === "down" || ty === "drag") && st.drag){
      var dx = p.x - q.O[0], dy = p.y - q.O[1], phi = Math.atan2(Math.abs(dx), -dy), dist = Math.hypot(dx, dy);
      al.set(clamp(Math.round(2 * phi * 180 / Math.PI / 5) * 5, 0, 180));
      (st.drag === 1 ? f1 : f2).set(clamp(Math.round(dist / q.sc / 5) * 5, 0, 100)); st.cons = 1; k.redraw(); }
    if (ty === "up") st.drag = null;
  });
  var lp = k.loop(function(dt){
    st.t += dt;
    if (st.auto){
      st.pt += dt;
      if (st.ph === "move"){ var u = ease(st.pt / 1.1); al.set(Math.round(lerp(st.a0, st.a1, u))); if (st.pt >= 1.1){ al.set(st.a1); st.ph = "cons"; st.pt = 0; st.cons = 0; } }
      else if (st.ph === "cons"){ if (st.cons >= 1 && st.pt > 2.2 + 2.4){ st.si = (st.si + 1) % SEQ.length; st.a0 = al.value; st.a1 = SEQ[st.si]; st.ph = "move"; st.pt = 0; } }
    }
    var key = f1.value + "/" + f2.value + "/" + al.value + "/" + eq.value;
    if (key !== st.last){ if (!st.auto && !st.drag && st.cons >= 1) st.cons = 0.3; if (st.auto && st.ph === "move") st.cons = 1; st.last = key; }
    if (st.ph === "move" && st.auto) st.cons = 1;
    st.cons = Math.min(1, st.cons + dt / 2.2);
    k.redraw();
  });
  lp.play();
  k.draw(function(){
    if (S.studio) c.clear();   /* palette de nuit : le fond clair n'est pas peint, on efface la scène précédente */
    var W = c.W, H = c.H, g = c.ctx, mob = W < 500, A = f1.value, B = f2.value, a = al.value * Math.PI / 180, fs = mob ? 13 : 14;
    var s = Math.sin(a / 2), co = Math.cos(a / 2), d1 = [s, -co], d2 = [-s, -co];
    var Rx = A * d1[0] + B * d2[0], Ry = A * d1[1] + B * d2[1], R = Math.hypot(Rx, Ry);
    var rx = A + B * Math.cos(a), ry = B * Math.sin(a), beta = Math.atan2(ry, rx) * 180 / Math.PI;
    /* cadre utile, échelle et origine ajustées en douceur (figées pendant qu'on tire une flèche) */
    var ch = mob ? 66 : 64, top = 10 + ch + 30, bot = H - 30, lft = 18, rgt = W - 18;
    var pts = [[0, 0], [A * d1[0], A * d1[1]], [B * d2[0], B * d2[1]], [Rx, Ry]]; if (eq.value) pts.push([-Rx, -Ry]);
    var mnx = 0, mxx = 0, mny = 0, mxy = 0; pts.forEach(function(p){ mnx = Math.min(mnx, p[0]); mxx = Math.max(mxx, p[0]); mny = Math.min(mny, p[1]); mxy = Math.max(mxy, p[1]); });
    var padX = 46, padY = 26, scT = Math.min((rgt - lft - 2 * padX) / Math.max(20, mxx - mnx), (bot - top - 2 * padY) / Math.max(20, mxy - mny), mob ? 4.2 : 5.2);
    var OT = [ (lft + rgt) / 2 - (mnx + mxx) / 2 * scT, (top + bot) / 2 - (mny + mxy) / 2 * scT ];
    if (!st.sc){ st.sc = scT; st.O = OT; }
    if (!st.drag){ st.sc += (scT - st.sc) * 0.12; st.O[0] += (OT[0] - st.O[0]) * 0.12; st.O[1] += (OT[1] - st.O[1]) * 0.12; }
    var sc = st.sc, O = st.O;
    /* papier quadrillé : 1 carreau = 10 N, centré sur l'anneau */
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H);
    var gs = 10 * sc; g.save(); g.lineWidth = 1;
    for (var i = -Math.ceil(O[0] / gs); O[0] + i * gs < W; i++){ var xg = Math.round(O[0] + i * gs) + 0.5; g.strokeStyle = i % 5 ? "rgba(31,75,158,.07)" : "rgba(31,75,158,.14)"; g.beginPath(); g.moveTo(xg, 0); g.lineTo(xg, H); g.stroke(); }
    for (i = -Math.ceil(O[1] / gs); O[1] + i * gs < H; i++){ var yg = Math.round(O[1] + i * gs) + 0.5; g.strokeStyle = i % 5 ? "rgba(31,75,158,.07)" : "rgba(31,75,158,.14)"; g.beginPath(); g.moveTo(0, yg); g.lineTo(W, yg); g.stroke(); }
    g.restore();
    var p1 = [O[0] + d1[0] * A * sc, O[1] + d1[1] * A * sc], p2 = [O[0] + d2[0] * B * sc, O[1] + d2[1] * B * sc], pr = [O[0] + Rx * sc, O[1] + Ry * sc];
    st.geo = {O:O, p1:p1, p2:p2, sc:sc};
    var cs = st.cons, u1 = ease(cs / 0.28), u2 = ease((cs - 0.3) / 0.32), u3 = ease((cs - 0.64) / 0.32);
    /* anneau */
    g.save(); g.lineWidth = 4; g.strokeStyle = "#5b6576"; g.beginPath(); g.arc(O[0], O[1], 9, 0, PI2); g.stroke(); g.restore();
    /* parallélogramme : parallèles tracées depuis les pointes, puis la diagonale */
    if (u3 > 0 && R > 0.01){ poly(g, [O, p1, pr, p2]); g.fillStyle = "rgba(36,119,90," + (0.10 * u3) + ")"; g.fill(); }
    if (u2 > 0){ D.line(c, p1[0], p1[1], p1[0] + (pr[0] - p1[0]) * u2, p1[1] + (pr[1] - p1[1]) * u2, "rgba(98,54,196,.55)", 2, [6, 5]); D.line(c, p2[0], p2[1], p2[0] + (pr[0] - p2[0]) * u2, p2[1] + (pr[1] - p2[1]) * u2, "rgba(192,50,29,.55)", 2, [6, 5]); }
    if (a > 0.02 && u1 > 0.5){ g.save(); g.strokeStyle = P.amber; g.lineWidth = 2; g.beginPath(); g.arc(O[0], O[1], 30, -Math.PI / 2 - a / 2, -Math.PI / 2 + a / 2); g.stroke(); g.restore();
      var aa = -Math.PI / 2 + a / 2 + 0.42; TX(c, "α = " + F(al.value, 0) + "°", O[0] + Math.cos(aa) * 50 + 14, O[1] + Math.sin(aa) * 46, {size:13, color:P.amber, weight:900, bg:"rgba(255,255,255,.9)"}); }
    if (eq.value && R > 0.01 && u3 >= 1){ farrow(c, O[0], O[1], O[0] - Rx * sc, O[1] - Ry * sc, P.amber, 4.4); tag(c, "F₃ = −R", O[0] - Rx * sc * 1.0 + (Rx > 0 ? -34 : 34), O[1] - Ry * sc + 16, P.amber, fs); }
    if (A > 0) farrow(c, O[0], O[1], O[0] + (p1[0] - O[0]) * u1, O[1] + (p1[1] - O[1]) * u1, P.red, 4.6);
    if (B > 0) farrow(c, O[0], O[1], O[0] + (p2[0] - O[0]) * u1, O[1] + (p2[1] - O[1]) * u1, P.violet, 4.6);
    if (R > 0.01 && u3 > 0) farrow(c, O[0], O[1], O[0] + (pr[0] - O[0]) * u3, O[1] + (pr[1] - O[1]) * u3, P.green, 6);
    disc(g, O[0], O[1], 3.4, INK);
    function tipLab(p, dirx, diry, txt, col, size){ var w = textW(c, txt, size, 800), lx = clamp(p[0] + dirx * (w / 2 + 12), w / 2 + 6, W - w / 2 - 6), ly = clamp(p[1] + diry * 16, top - 10, H - 14); tag(c, txt, lx, ly, col, size); }
    if (A > 0 && u1 >= 1) tipLab(p1, 1, -0.4, "F₁ = " + F(A, 0) + " N", P.red, fs);
    if (B > 0 && u1 >= 1) tipLab(p2, -1, -0.4, "F₂ = " + F(B, 0) + " N", P.violet, fs);
    if (R > 0.01 && u3 >= 1){ var dR = [Rx / R, Ry / R]; var rs = "R = " + F(R, 1) + " N", rw = textW(c, rs, fs + 2, 800); tag(c, rs, clamp(pr[0] + dR[0] * 20, rw / 2 + 6, W - rw / 2 - 6), clamp(pr[1] + dR[1] * 20 - 4, top - 8, H - 14), P.green, fs + 2); }
    if (!st.drag && !st.auto){ if (A > 0) grip(c, p1[0], p1[1], P.red, st.t); if (B > 0) grip(c, p2[0], p2[1], P.violet, st.t + 1); }
    /* cartouche : R en grand */
    card(c, 10, 10, W - 20, ch);
    TX(c, u3 >= 1 ? "R = " + F(R, 1) + " N" : "R = ?", 24, 10 + (mob ? 24 : 26), {size:mob ? 24 : 28, color:u3 >= 1 ? P.green : MUTED, weight:900, align:"left"});
    var cas = A === 0 && B === 0 ? "aucune force : R = 0" : A === 0 ? "une seule force : R = F₂" : B === 0 ? "une seule force : R = F₁" : al.value === 0 ? "même sens : R = F₁ + F₂" : al.value === 180 ? "sens opposés : R = |F₁ − F₂|" : al.value === 90 ? "angle droit : R² = F₁² + F₂²" : "";
    var sub = cas || (Math.abs(R - (A + B)) < 0.05 ? "égale à F₁ + F₂ = " + F(A + B, 0) + " N" : "plus petite que F₁ + F₂ = " + F(A + B, 0) + " N");
    TX(c, u3 >= 1 ? sub : "construction du parallélogramme…", 24, 10 + ch - 15, {size:13, color:u3 >= 1 ? INK : MUTED, weight:800, align:"left"});
    TX(c, "α = " + F(al.value, 0) + "°", W - 24, 10 + (mob ? 24 : 26), {size:mob ? 15 : 17, color:P.amber, weight:900, align:"right"});
    TX(c, "1 carreau = 10 N", W - 14, H - 12, {size:12, color:MUTED, weight:800, align:"right", bg:"rgba(255,255,255,.9)"});
    ro.set(0, F(R, 1) + " N"); ro.set(1, R < 0.05 ? "— (R = 0)" : F(beta, 0) + "°"); ro.set(2, cas || "—");
    nt.set("R = √(F₁² + F₂² + 2·F₁·F₂·cos α) = √(" + F(A * A, 0) + " + " + F(B * B, 0) + " " + (2 * A * B * Math.cos(a) < -0.5 ? "− " : "+ ") + F(Math.abs(2 * A * B * Math.cos(a)), 0) + ") = <b>" + F(R, 1) + " N</b>. Somme des valeurs F₁ + F₂ = " + F(A + B, 0) + " N : " + (A === 0 || B === 0 ? "égales, car il n'y a qu'une seule force." : Math.abs(R - (A + B)) < 0.05 ? "égales car même sens." : "R est plus petite, car les forces ne sont pas dans le même sens.") + (eq.value ? " Avec F₃ = −R, la résultante des trois forces est nulle : l'anneau reste immobile." : ""), "ok");
  });
});

/* ================= 4 · Un objet suspendu à deux fils ================= */
SIM("p3-c08-deux-fils", function(k, S){
  var c = mkc(k, 1.0, 1.45);
  S.studioDark(c);   /* palette de nuit en mode studio */
  var st = {auto:true, t:0, ph:0, fall:0, fv:0, brkT:0, drag:false, geo:{}};
  function user(){ st.auto = false; st.fall = 0; st.fv = 0; st.brkT = 0; }
  var m = k.slider("Masse de l'objet", 0.5, 10, 0.5, 3, "kg", user);
  var al = k.slider("Angle entre les deux fils", 10, 170, 5, 90, "°", user);
  var tm = k.select("Résistance maximale de chaque fil", [["30", "30 N"], ["60", "60 N"], ["100", "100 N"]], "60", user);
  k.button("▶ Démonstration", function(){ st.auto = true; st.ph = 0; st.fall = 0; st.fv = 0; st.brkT = 0; m.set(3); tm.set("60"); al.set(20); }, true);
  var ro = k.readouts(["Poids P", "Tension T de chaque fil", "T / P"]);
  var nt = k.note("", "");
  c.cv.style.touchAction = "pan-y";
  c.pointer(function(ty, p){
    var q = st.geo; if (!q.xr) return;
    var near = Math.abs(p.y - q.top) < 30 && (Math.abs(p.x - q.xr) < 30 || Math.abs(p.x - q.xl) < 30);
    if (ty === "move"){ c.cv.style.cursor = near ? "ew-resize" : "default"; return; }
    if (ty === "down"){ st.drag = near; if (near) user(); }
    if ((ty === "down" || ty === "drag") && st.drag){ var d = clamp(Math.abs(p.x - q.cx) / q.L, 0.087, 0.996); al.set(clamp(Math.round(2 * Math.asin(d) * 180 / Math.PI / 5) * 5, 10, 170)); st.fall = 0; st.fv = 0; k.redraw(); }
    if (ty === "up") st.drag = false;
  });
  var lp = k.loop(function(dt){
    st.t += dt;
    var Pw = m.value * G, a = al.value * Math.PI / 180, Tn = Pw / (2 * Math.cos(a / 2)), brk = Tn > +tm.value;
    if (st.auto && !brk){ st.ph += dt; al.set(clamp(Math.round((20 + 145 * ease(st.ph / 9)) / 5) * 5, 10, 170)); }
    if (brk){ st.brkT += dt; st.fv += 2.2 * c.H * dt; st.fall += st.fv * dt; if (st.auto && st.brkT > 2.2){ st.ph = 0; st.fall = 0; st.fv = 0; st.brkT = 0; al.set(20); } }
    else { st.fall = 0; st.fv = 0; st.brkT = 0; }
    k.redraw();
  });
  lp.play();
  k.draw(function(){
    var W = c.W, H = c.H, g = c.ctx, mob = W < 500, fs = mob ? 13 : 14, Pw = m.value * G, a = al.value * Math.PI / 180, Tn = Pw / (2 * Math.cos(a / 2)), Tmax = +tm.value, brk = Tn > Tmax, u = clamp(Tn / Tmax, 0, 1);
    paper(c, false);
    var ch = mob ? 66 : 64, top = 10 + ch + 46, cx = W / 2;
    var ih = mob ? 0 : 112, iy = H - ih - 10, L = Math.min((W / 2 - 22) / 0.996, (iy - top - 16) * 0.75);
    var xl = cx - L * Math.sin(a / 2), xr = cx + L * Math.sin(a / 2), ky = top + L * Math.cos(a / 2), fall = brk ? st.fall : 0;
    st.geo = {xl:xl, xr:xr, top:top, cx:cx, L:L};
    hatch(c, 14, W - 14, top, false);
    var sr = Math.max(12, L * 0.09), chain = L * 0.16, ry = ky + fall, kf = Math.min(0.82 * L / Math.max(Tmax, Pw), (H - 14 - (top + L * 0.996 + chain + sr)) / Pw);
    /* fils */
    var hot = clamp((u - 0.85) / 0.15, 0, 1), tc = hot > 0 ? "rgb(" + Math.round(43 + 150 * hot) + "," + Math.round(54 - 10 * hot) + "," + Math.round(70 - 40 * hot) + ")" : LINE;
    if (!brk){ seg(g, [xl, top], [cx, ky], 2.2, tc); seg(g, [xr, top], [cx, ky], 2.2, tc); }
    else { var sw2 = Math.sin(st.brkT * 5) * 0.25 * Math.exp(-st.brkT), lh = L * 0.42; [[xl, 1], [xr, -1]].forEach(function(q){ seg(g, [q[0], top], [q[0] + q[1] * lh * Math.sin(0.25 + sw2), top + lh * Math.cos(0.25 + sw2)], 2.2, LINE); }); }
    [xl, xr].forEach(function(x){ disc(g, x, top, 5, "#fff"); g.save(); g.lineWidth = 2.4; g.strokeStyle = LINE; g.beginPath(); g.arc(x, top, 5, 0, PI2); g.stroke(); g.restore(); });
    /* objet : sphère en aplat, sous l'anneau */
    var oy = ry + chain + sr;
    seg(g, [cx, ry], [cx, oy - sr], 2, LINE);
    var gr = g.createRadialGradient(cx - sr * 0.35, oy - sr * 0.35, sr * 0.1, cx, oy, sr); gr.addColorStop(0, "#5f8fd0"); gr.addColorStop(1, "#1d4f94"); disc(g, cx, oy, sr, gr);
    TX(c, F(m.value, 1) + " kg", cx + sr + 8, oy + 2, {size:fs, color:INK, weight:900, align:"left", bg:"rgba(255,255,255,.9)"});
    g.save(); g.lineWidth = 3; g.strokeStyle = "#5b6576"; g.beginPath(); g.arc(cx, ry, 6, 0, PI2); g.stroke(); g.restore();
    /* forces sur l'anneau (même échelle) et construction : T₁ + T₂ compense P */
    if (!brk){
      var sa = Math.sin(a / 2), ca = Math.cos(a / 2), tx = Tn * kf * sa, tyy = Tn * kf * ca;
      var t1 = [cx - tx, ky - tyy], t2 = [cx + tx, ky - tyy], sum = [cx, ky - 2 * tyy];
      D.line(c, t1[0], t1[1], sum[0], sum[1], "rgba(98,54,196,.45)", 1.8, [5, 4]); D.line(c, t2[0], t2[1], sum[0], sum[1], "rgba(98,54,196,.45)", 1.8, [5, 4]);
      farrow(c, cx, ky, sum[0], sum[1], "rgba(36,119,90,.55)", 3.4);
      var gy = ky + chain + sr; farrow(c, cx, gy, cx, gy + Pw * kf, P.red, 4.4, true); disc(g, cx, gy, 3, "#fff");
      farrow(c, cx, ky, t1[0], t1[1], P.violet, 4.4, true); farrow(c, cx, ky, t2[0], t2[1], P.violet, 4.4, true);
      tag(c, "P = " + F(Pw, 1) + " N", cx - 12, gy + Pw * kf - 6, P.red, fs, "right");
      tag(c, "T₁", t1[0] - 16, t1[1] + 4, P.violet, fs); tag(c, "T₂", t2[0] + 16, t2[1] + 4, P.violet, fs);
      if (2 * tyy > 40) TX(c, "T₁ + T₂", sum[0] + 8, sum[1] + 4, {size:12, color:P.green, weight:800, align:"left", bg:"rgba(255,255,255,.9)"});
    }
    if (st.auto && !brk) grip(c, xr, top, P.violet, st.t);
    /* cartouche : la tension en grand */
    card(c, 10, 10, W - 20, ch);
    TX(c, "T = " + F(Tn, 1) + " N", 24, 10 + (mob ? 24 : 26), {size:mob ? 23 : 27, color:brk ? P.red : P.violet, weight:900, align:"left"});
    TX(c, "par fil", 24 + textW(c, "T = " + F(Tn, 1) + " N", mob ? 23 : 27, 900) + 8, 10 + (mob ? 25 : 27), {size:12.5, color:MUTED, weight:800, align:"left"});
    TX(c, "P = m·g = " + F(Pw, 1) + " N · T / P = " + F(Tn / Pw, 2), 24, 10 + ch - 15, {size:mob ? 12 : 13, color:INK, weight:800, align:"left"});
    var bw = mob ? 74 : 120, bx = W - 24 - bw, by = 10 + (mob ? 22 : 24); rr(g, bx, by, bw, 8, 4); g.fillStyle = "#e6eaf0"; g.fill(); rr(g, bx, by, Math.max(8, bw * u), 8, 4); g.fillStyle = brk ? P.red : u > 0.8 ? P.amber : P.green; g.fill();
    TX(c, "max " + Tmax + " N", bx + bw, by - 9, {size:12, color:MUTED, weight:800, align:"right"});
    /* grande phrase */
    var phr = brk ? "les fils cassent : T dépasserait " + Tmax + " N" : Tn > Pw + 0.05 ? "chaque fil tire plus fort que le poids" : "équilibre : T₁ + T₂ compense P";
    TX(c, phr, W / 2, 10 + ch + 16, {size:mob ? 14 : 16, color:brk ? P.red : Tn > Pw + 0.05 ? P.violet : P.green, weight:900});
    /* triangle des forces */
    if (!mob){ var iw = 190, ix = W - 10 - iw; card(c, ix, iy, iw, ih);
    TX(c, "triangle des forces", ix + 10, iy + 14, {size:12, color:MUTED, weight:800, align:"left"});
    if (!brk){ var s2 = Math.min((iw - 50) / Math.max(0.1, Tn * Math.sin(a / 2) + 0.1), (ih - 36) / Math.max(0.1, Pw)), tx2 = Tn * Math.sin(a / 2) * s2, ty2 = Pw * s2, ox2 = ix + iw / 2 + tx2 / 2, oy2 = iy + 26 + (ih - 32 - ty2) / 2;
      farrow(c, ox2, oy2, ox2, oy2 + ty2, P.red, 2.8); farrow(c, ox2, oy2 + ty2, ox2 - tx2, oy2 + ty2 / 2, P.violet, 2.8); farrow(c, ox2 - tx2, oy2 + ty2 / 2, ox2, oy2, P.violet, 2.8);
      TX(c, "P", ox2 + 8, oy2 + ty2 * 0.55, {size:12, color:P.red, weight:900, align:"left"}); TX(c, "T₁", ox2 - tx2 * 0.5 - 6, oy2 + ty2 * 0.8 + 4, {size:12, color:P.violet, weight:900, align:"right"}); TX(c, "T₂", ox2 - tx2 * 0.5 - 6, oy2 + ty2 * 0.2 - 4, {size:12, color:P.violet, weight:900, align:"right"}); }
    else TX(c, "plus d'équilibre", ix + iw / 2, iy + ih / 2 + 6, {size:13, color:P.red, weight:800}); }
    ro.set(0, F(Pw, 1) + " N"); ro.set(1, F(Tn, 1) + " N"); ro.set(2, F(Tn / Pw, 2));
    nt.set(brk ? "<b>Les fils cassent !</b> Il faudrait T = " + F(Tn, 1) + " N, plus que " + Tmax + " N. Diminue l'angle ou la masse." : "Équilibre : T = P / (2 cos " + F(al.value / 2, 1) + "°) = " + F(Pw, 1) + " / " + F(2 * Math.cos(a / 2), 3) + " = <b>" + F(Tn, 1) + " N</b>" + (Tn > Pw + 0.05 ? " : plus que le poids !" : "."), brk ? "warn" : "ok");
  });
});
})();
