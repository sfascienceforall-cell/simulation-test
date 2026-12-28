/* ---- déroulement commun du lot OD : horloge, démo en boucle, avancement, textes, couleurs ---- */
function tf(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
function win(t, a, b, c, d){ return Math.min(X.u(t, a, b), 1 - X.u(t, c, d)); }   /* apparaît entre a et b, s'efface entre c et d */
/* o = {fin() : durée utile, hold : pause finale, cas : [réglages de la démo], pose(cas), av : libellé du curseur, rejoue() : quitte un réglage libre avant de relire la scène} */
function banc(k, o){ var st = {t:0, dt:0, play:true, i:0, T:0}, tick = X.clock(), av, pB, demo;
  function stop(){ demo.stop(); }
  st.stop = stop; st.go = function(){ st.t = 0; st.play = true; st.tourne = 0; lab(); }; function lab(){ var l = st.play && st.t < o.fin() ? "Pause" : "Lecture"; if (pB.textContent !== l) pB.textContent = l; }
  st.mk = function(){ av = o.av === false ? {value:0, set:function(){}} : k.slider(o.av || "Avancement de la réaction", 0, 100, 1, 0, "%", function(v){ stop(); st.play = false; if (o.rejoue) o.rejoue(); st.t = v / 100 * o.fin(); lab(); }); st.av = av;
    pB = k.button("Pause", function(){ stop(); if (o.rejoue) o.rejoue(); if (st.t >= o.fin()){ st.t = 0; st.play = true; } else st.play = !st.play; lab(); }, true); demo = D.demo(k, function(){ st.i = 0; o.pose(o.cas[0]); st.go(); }); st.demo = demo; };
  st.run = function(){ k.loop(function(){ var d = tick(); st.T += d; st.dt = d; if (st.play){ st.t += d; if (demo.on && st.t > o.fin() + o.hold){ st.i = (st.i + 1) % o.cas.length; o.pose(o.cas[st.i]); st.t = 0; } if (!demo.on && st.t >= o.fin()){ st.t = o.fin(); st.play = false; } } var p = Math.min(100, st.t / o.fin() * 100); if (o.av !== false && (Math.abs(p - av.value) >= 0.6 || p === 100 && av.value !== 100)) av.set(p); lab(); k.redraw(); }).play(); };
  return st; }
function maj(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function lectures(st, ro, nt, V, N){ var k = V.map(function(v){ return v[0] ? v[1] : "—"; }), n = N[0] ? N[1] : N[2], c = k.join("|") + "|" + n; if (st.lu === c) return; st.lu = c; k.forEach(function(v, i){ ro.set(i, v); }); nt.set(n, N[0] ? N[3] || "" : ""); }
function para(ctx, t, x, y, mw, s, o){ var w = [], l = "", L = []; o = o || {}; String(t).replace(/ (?=[:;?!»])/g, "\u00a0").split(" ").forEach(function(q){ if (D.tw(ctx, q, s, o.w || 700) <= mw){ w.push(q); return; } q.replace(/-/g, "-\u0002").split("\u0002").forEach(function(z, i){ w.push(i ? "\u0001" + z : z); }); }); w.forEach(function(q){ var col = q.charAt(0) === "\u0001"; if (col) q = q.slice(1); var z = l ? l + (col ? "" : " ") + q : q; if (D.tw(ctx, z, s, o.w || 700) > mw && l){ L.push(l); l = q; } else l = z; }); L.push(l); L.forEach(function(q, i){ D.T(ctx, q, x, y + i * (s + 4), {s:s, w:o.w || 700, c:o.c || D.INK, a:o.a || "left", halo:o.halo}); }); return y + L.length * (s + 4); }
function toile(k, H){ var c = k.canvas(H, {studio:true}), o = {cv:c.cv, ctx:c.ctx, z:1, H:H, get W(){ return Math.max(335, c.W); }}; D.adapt(c, function(w){ return w < 335 ? Math.round(H * w / 335) : H; });
  o.debut = function(){ o.z = c.W < 335 ? c.W / 335 : 1; X.mn = 11 / o.z + 0.05; c.clear(); c.ctx.save(); c.ctx.scale(o.z, o.z); D.bg(c.ctx, o.W, H, 24); }; o.fin = function(){ c.ctx.restore(); };
  o.pointer = function(fn){ c.pointer(function(t, p){ fn(t, {x:p.x / o.z, y:p.y / o.z}); }); }; return o; }
function dit(L, t){ var r = L[0][1]; L.forEach(function(q){ if (t >= q[0]) r = q[1]; }); return r; }
function mixc(a, b, u){ a = D.hex(a); b = D.hex(b); return "rgb(" + a.map(function(v, i){ return Math.round(v + (b[i] - v) * D.clamp(u, 0, 1)); }).join(",") + ")"; }
function tc(ctx, a, b){ return D.dk(ctx) ? b : a; }
function al(ctx, a, fn){ if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= Math.min(1, a); fn(); ctx.restore(); }
function verre(ctx, x, y, w, h, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(170,200,240,.18)"], [0.5, "rgba(170,200,240,.05)"], [1, "rgba(170,200,240,.18)"]] : [[0, "rgba(206,220,236,.75)"], [0.5, "rgba(252,253,255,.7)"], [1, "rgba(206,220,236,.75)"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.8; ctx.stroke(); }); }
D.T0 = D.T; D.tw0 = D.tw; D.tw = function(ctx, t, s, w){ return D.tw0(ctx, t, Math.max(s, X.mn), w); }; D.T = function(ctx, t, x, y, o){ if (o && (o.s || 13) < X.mn){ var q = {}, i; for (i in o) q[i] = o[i]; q.s = X.mn; o = q; } return D.T0(ctx, t, x, y, o); };
function propre(L){ function f(){ [].forEach.call(document.querySelectorAll("#scene .seg button"), function(b){ b.classList.remove("btn", "sfa-n"); }); L.forEach(function(q){ q.set(q.value); }); } if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(f, 0); }); else f(); }
/* scénario : étapes {d (durée), …} ; at(t) donne l'étape, son numéro et le temps u écoulé dedans */
function scen(L){ var t = 0; L.forEach(function(s){ s.t0 = t; t += s.d; s.t1 = t; }); L.T = t; L.at = function(t){ var i = 0; while (i < L.length - 1 && t >= L[i].t1) i++; return {i:i, s:L[i], u:t - L[i].t0}; }; return L; }
/* graduations « rondes » : pas 1, 2 ou 5 × 10ⁿ, n intervalles au plus */
function pas125(span, n){ var r = span / n, p = Math.pow(10, Math.floor(Math.log(r) / Math.LN10 + 1e-9)), m = r / p; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * p; }
function grad(a, b, n){ var s = pas125(b - a, n), d = Math.max(0, -Math.floor(Math.log(s) / Math.LN10 + 1e-9)), T = [], v; for (v = Math.ceil(a / s - 1e-9) * s; v <= b + s * 1e-6; v += s) T.push([v, X.fx(+v.toFixed(d), d)]); return T; }
/* bandeau : première version du gros titre qui tient à la largeur mesurée ; big = [texte, …] ou [[segments], …] */
function tete(ctx, W, big, sm, c, chip){ var mob = W < 420, s = mob ? 20 : 25, mx = W - 50 - (chip ? D.tagW(ctx, chip.t, {s:mob ? 12 : 13}) + 14 : 0), B = big.map(function(q){ return typeof q === "string" ? [[q, c || D.INK]] : q; }), i = 0; while (i < B.length - 1 && X.segW(ctx, B[i], s) > mx) i++; return X.head(ctx, W, B[i], sm, chip, {sw:700, sc:D.INK}); }
function haz(i, s){ return X.hs(i, s); }
