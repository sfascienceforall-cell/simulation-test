/* SFA · scène animée en tête d'une ancienne page de chimie (chimie/<id>/), décembre 2026.
   La page garde son adresse et ses outils ; la scène est une simulation à moteur, déclarée par SFA.sim({…}) dans <id>/scene.js.
   Dans la page, avant l'ancienne section .sfa-sim :  <section class="sfa-sim simhost" id="scene"></section><h2 class="anc-titre">…</h2>
   et en bas, dans cet ordre : window.SFA_SIMPAGE = "<id>" ; secondaire/_lib/sfa-sec.js ; scene.js ; ../_scene.js ; puis liste-sims.js, sfa-shell.js, _bandeau.js, sfa-nav.js. */
(function () {
  "use strict";
  var S = window.SFA, host = document.getElementById("scene"), id = window.SFA_SIMPAGE;
  if (!S || !S.mount || !host) return;
  document.body.classList.add("m-chimie");
  var st = document.createElement("style"); st.textContent = ".anc-titre{font:800 1.15rem var(--f-ui);margin:22px 0 10px;color:var(--ink)}#scene .sp-keys:empty{display:none}"; document.head.appendChild(st);
  var d = (S.sims || []).filter(function (s) { return s.id === id; })[0] || (S.sims || [])[0];
  if (d) S.mount(d, host);
})();
