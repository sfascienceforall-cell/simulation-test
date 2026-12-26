/* ---- déroulement commun : temps de la réaction (st.t), démo en boucle, curseur d'avancement, lecture / pause ---- */
/* courbe de temps : K = [[t, f], …] → position f dans la suite d'images clés, adoucie à chaque segment */
function tf(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
function win(t, a, b, c, d){ return Math.min(X.u(t, a, b), 1 - X.u(t, c, d)); }   /* apparaît entre a et b, s'efface entre c et d */
/* o = {fin() : durée utile, hold : pause finale, cas : [réglages de la démo], pose(cas), av : libellé du curseur} */
function banc(k, o){ var st = {t:0, dt:0, play:true, i:0, T:0}, tick = X.clock(), av, pB, demo;
  function stop(){ demo.stop(); }
  st.stop = stop; st.go = function(){ st.t = 0; st.play = true; st.tourne = 0; lab(); }; function lab(){ pB.textContent = st.play && st.t < o.fin() ? "Pause" : "Lecture"; }
  st.mk = function(){ av = k.slider(o.av || "Avancement de la réaction", 0, 100, 1, 0, "%", function(v){ stop(); st.play = false; st.t = v / 100 * o.fin(); lab(); }); st.av = av;
    pB = k.button("Pause", function(){ stop(); if (st.t >= o.fin()){ st.t = 0; st.play = true; } else st.play = !st.play; lab(); }, true); demo = D.demo(k, function(){ st.i = 0; o.pose(o.cas[0]); st.go(); }); st.demo = demo; };
  st.run = function(){ k.loop(function(){ var d = tick(); st.T += d; st.dt = d; if (st.play){ st.t += d; if (demo.on && st.t > o.fin() + o.hold){ st.i = (st.i + 1) % o.cas.length; o.pose(o.cas[st.i]); st.t = 0; } if (!demo.on && st.t >= o.fin()){ st.t = o.fin(); st.play = false; } var p = Math.min(100, st.t / o.fin() * 100); if (Math.abs(p - av.value) >= 0.5 || p === 100) av.set(p); lab(); } k.redraw(); }).play(); };
  return st; }
/* tourner la vue en glissant, ou toucher : renvoie le gestionnaire ; tap(p) est appelé si le doigt n'a presque pas bougé */
function gestes(c, st, V, o){ var a = null, mv = 0; c.pointer(function(type, p){
    if (type === "move"){ c.cv.style.cursor = o.cur ? o.cur(p) : "grab"; return; }
    if (type === "down"){ st.stop(); a = p; mv = 0; st.zone = o.zone ? o.zone(p) : "vue"; if (st.zone !== "vue" && o.drag) o.drag(st.zone, p, true); }
    else if (type === "drag" && a){ mv += Math.hypot(p.x - a.x, p.y - a.y); if (st.zone === "vue"){ M.spin(V, p, a, o.lim); st.tourne = 1; } else if (o.drag) o.drag(st.zone, p, false); a = p; }
    else if (type === "up"){ if (a && mv < 5 && o.tap) o.tap(p, st.zone); a = null; st.zone = null; } }); }
/* graphe esquissé dans une carte : axes fléchés sans graduation (« allure ») */
function axesAllure(ctx, L, T, R, B, yl, xl){ var dk = D.dk(ctx), col = dk ? "#8a97aa" : "#5f6b7a"; D.raw(ctx, function(){ D.arrow(ctx, L, B, L, T, col, 1.5, 7); D.arrow(ctx, L, B, R, B, col, 1.5, 7); }); if (yl) D.T(ctx, yl, L + 8, T + 5, {s:13, w:700, c:D.MUT, a:"left"}); if (xl) D.T(ctx, xl, R, B + 12, {s:13, w:700, c:D.MUT, a:"right"}); }
function maj(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
