/* SFA · palette sombre du mode studio pour les pages de physique BA1 (12/12/2026, demande d'Enzo).
   En mode normal rien ne change. En mode studio (bouton « Studio » ou ?studio), la page passe en palette sombre :
   fond bleu nuit, traits clairs, couleurs SFA éclaircies. Bascule en direct à l'événement window « sfa-studio ».
   Utilisation dans une page :
     SFADARK.canvas(cv)                → le canevas porte la classe sfa-studio-dark (il se fond dans le fond du studio)
     SFADARK.on                        → true en mode studio
     SFADARK.c(clair, sombre)          → la couleur qui convient au mode courant
     SFADARK.watch(function(on){…})    → appelé tout de suite, puis à chaque entrée / sortie du studio
   Aucune valeur physique ne dépend de ce fichier : il ne touche qu'aux couleurs. */
(function () {
  "use strict";
  if (window.SFADARK) return;
  var P = {
    bg0: "#0b1626", bg1: "#0f1b2d",
    ink: "#e6edf7", ink2: "#c3cfe0", muted: "#8fa1bb",
    grid: "rgba(160,190,230,.075)", grid2: "rgba(160,190,230,.14)", axis: "rgba(200,215,240,.42)",
    line: "rgba(200,215,240,.22)", panel: "rgba(140,170,220,.045)", panelLine: "rgba(170,195,235,.16)",
    halo: "rgba(11,22,38,.92)", rim: "rgba(255,255,255,.55)",
    blue: "#6aa8ff", yellow: "#f4c542", green: "#3ecf9a", red: "#ff7a7a", violet: "#b49bff", orange: "#ffb067", cyan: "#5fd4e8"
  };
  var cbs = [], cvs = [];
  var D = window.SFADARK = {
    on: false, P: P,
    c: function (l, d) { return D.on ? d : l; },
    canvas: function (cv) { if (cv && cvs.indexOf(cv) < 0) { cvs.push(cv); cv.classList.add("sfa-studio-dark"); } return cv; },
    watch: function (fn) { cbs.push(fn); try { fn(D.on); } catch (e) {} }
  };
  function now() { return !!((window.SFASTUDIO && window.SFASTUDIO.on) || (document.body && document.body.classList.contains("sfa-studio"))); }
  function set(on) {
    on = !!on; if (on === D.on && set.done) return; set.done = true; D.on = on;
    var host = document.querySelector(".sfa-sim"); if (host) host.classList.toggle("sfa-dark-host", on);
    cbs.forEach(function (fn) { try { fn(on); } catch (e) {} });
  }
  /* fond du studio : bleu nuit profond, un peu plus clair au centre ; les cadres de scène deviennent transparents */
  var css = "body.sfa-studio .sfa-studio-host.sfa-dark-host{background:radial-gradient(ellipse 85% 75% at 50% 46%,#0f1b2d 0%,#0d1829 48%,#0b1626 100%)!important}" +
    "body.sfa-studio .sfa-dark-host .sfa-stage,body.sfa-studio .sfa-dark-host .sd-frame{background:transparent!important;border-color:transparent!important;box-shadow:none!important}" +
    "body.sfa-studio .sfa-dark-host canvas.sfa-studio-dark{box-shadow:none!important;border-color:transparent!important;background:transparent!important}";
  var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  window.addEventListener("sfa-studio", function (e) { set(e && e.detail ? e.detail.on : now()); });
  /* ?studio dans l'adresse : le shell entre en studio peu après le chargement ; on se cale sur son état */
  set(now());
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { set(now()); });
})();
