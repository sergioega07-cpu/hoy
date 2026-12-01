// Templo · solo presentación. No toca el cálculo de tables.js (GPL-3.0, ZacBlanco/vdot).
// Muestra "00:04:32.00" como "4:32" y copia los tiempos de objetivos.
(function () {
  var RAW = /^(\d{2}):(\d{2}):(\d{2})\.(\d+)$/;
  function pretty(t) {
    var m = RAW.exec(t);
    if (!m) return null;
    var h = +m[1], mi = m[2], s = m[3], frac = m[4];
    var out = h ? h + ":" + mi + ":" + s : (+mi) + ":" + s;
    if (/[^0]/.test(frac)) out += "." + frac; // conserva fracción si la tabla la trae
    return out;
  }
  function fix(el) {
    var t = el.textContent.trim();
    if (t === "N/A") { el.textContent = "—"; el.title = "Sin dato en la tabla de Daniels para este VDOT"; }
    else { var p = pretty(t); if (p !== null) el.textContent = p; el.removeAttribute("title"); }
    if (el.parentNode && el.parentNode.classList) el.parentNode.classList.toggle("na", el.textContent === "—");
  }
  function mirrors() {
    document.querySelectorAll("[data-mirror]").forEach(function (m) {
      var src = document.getElementById("calc-race-pred-" + m.getAttribute("data-mirror"));
      if (src) m.textContent = src.textContent;
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    var cells = document.querySelectorAll('[id^="calc-"]');
    var mo = new MutationObserver(function (list) {
      list.forEach(function (r) {
        var el = r.target.nodeType === 3 ? r.target.parentNode : r.target;
        fix(el);
      });
      mirrors();
    });
    cells.forEach(function (c) {
      fix(c);
      mo.observe(c, { childList: true, characterData: true, subtree: true });
    });
    mirrors();
    // Si cambias la prueba con un tiempo ya escrito, recalcula con la función original.
    var race = document.getElementById("race"), time = document.getElementById("time");
    race.addEventListener("change", function () {
      if (time.value.trim() && typeof loadVdotsForRaceTime === "function") loadVdotsForRaceTime();
    });
  });
})();
