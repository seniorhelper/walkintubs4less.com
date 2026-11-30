/* Upstairs load check for walk-in tubs. Sizes and gallons come from the same maker spec data as the tub pages and the fit planner.
   Water weight uses 8.34 lb per gallon (USGS). Design value: 40 lb per sq ft live load for rooms other than sleeping rooms (IRC Table R301.5).
   This is an education tool, not a structural review. */
(function () {
  "use strict";
  var TUBS = [{"n":"Hydro Dimensions 2645","u":"/tubs/hydro-dimensions-2645/","w":26.0,"l":45.0,"g":45.0},{"n":"Hydro Dimensions 2653","u":"/tubs/hydro-dimensions-2653/","w":26.0,"l":53.0,"g":45.0},{"n":"Hydro Dimensions 2848","u":"/tubs/hydro-dimensions-2848/","w":27.75,"l":47.75,"g":65.0},{"n":"Hydro Dimensions 2851","u":"/tubs/hydro-dimensions-2851/","w":28.25,"l":51.0,"g":75.0},{"n":"Hydro Dimensions 3048","u":"/tubs/hydro-dimensions-3048/","w":29.0,"l":47.75,"g":65.0},{"n":"Hydro Dimensions 3055","u":"/tubs/hydro-dimensions-3055/","w":29.5,"l":54.25,"g":75.0},{"n":"Hydro Dimensions 3052","u":"/tubs/hydro-dimensions-3052/","w":29.75,"l":51.5,"g":75.0},{"n":"Hydro Dimensions 3052W","u":"/tubs/hydro-dimensions-3052w/","w":29.75,"l":51.5,"g":60.0},{"n":"Hydro Dimensions 3060L","u":"/tubs/hydro-dimensions-3060l/","w":29.75,"l":60.0,"g":50.0},{"n":"Hydro Dimensions 3060","u":"/tubs/hydro-dimensions-3060/","w":30.25,"l":59.75,"g":70.0},{"n":"Hydro Dimensions 3155D","u":"/tubs/hydro-dimensions-3155d/","w":31.0,"l":55.0,"g":85.0},{"n":"Hydro Dimensions 3153","u":"/tubs/hydro-dimensions-3153/","w":31.25,"l":53.75,"g":65.0},{"n":"Hydro Dimensions 3137","u":"/tubs/hydro-dimensions-3137/","w":31.5,"l":37.25,"g":45.0},{"n":"Hydro Dimensions 3260","u":"/tubs/hydro-dimensions-3260/","w":32.0,"l":60.0,"g":70.0},{"n":"Hydro Dimensions 3260D","u":"/tubs/hydro-dimensions-3260d/","w":32.0,"l":60.0,"g":90.0},{"n":"Hydro Dimensions 3252W","u":"/tubs/hydro-dimensions-3252w/","w":32.25,"l":51.5,"g":70.0},{"n":"Hydro Dimensions 3555 Plus","u":"/tubs/hydro-dimensions-3555/","w":35.5,"l":54.75,"g":90.0},{"n":"Rane RC2 Pacific","u":"/tubs/rane-rc2-pacific-2950/","w":29.0,"l":50.0,"g":62.0},{"n":"Rane RK12 Winnipeg","u":"/tubs/rane-rk12-winnipeg/","w":33.25,"l":61.5,"g":48.0},{"n":"Rane RR7-II Atlantic","u":"/tubs/rane-rr7-atlantic/","w":34.0,"l":73.0,"g":38}];
  var LB_PER_GAL = 8.34, DESIGN = 40, DRY_LO = 120, DRY_HI = 178;
  function $(id) { return document.getElementById(id); }
  function fmt(n) { return Math.round(n).toLocaleString("en-US"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  document.addEventListener("DOMContentLoaded", function () {
    var f = $("lc-form"), sel = $("lc-tub"), out = $("lc-out");
    if (!f || !sel || !out) { return; }
    TUBS.forEach(function (t, i) {
      var o = document.createElement("option");
      o.value = String(i);
      o.textContent = t.n + " (" + t.w + " x " + t.l + " in., " + t.g + " gal)";
      sel.appendChild(o);
    });
    f.hidden = false;
    var nojs = $("lc-nojs"); if (nojs) { nojs.hidden = true; }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var i = parseInt(sel.value, 10), who = parseFloat($("lc-bather").value), dry = parseFloat($("lc-dry").value);
      if (isNaN(i) || isNaN(who) || who < 50 || who > 700) {
        out.innerHTML = '<p class="err" role="alert">Please choose a tub and enter the bather\'s weight in pounds (50 to 700).</p>';
        sel.focus();
        return;
      }
      var t = TUBS[i], water = t.g * LB_PER_GAL, area = (t.w * t.l) / 144;
      var lo = isNaN(dry) ? DRY_LO : dry, hi = isNaN(dry) ? DRY_HI : dry;
      var totLo = water + who + lo, totHi = water + who + hi;
      var psfHi = totHi / area, times = psfHi / DESIGN;
            var h = '<p class="big">About ' + fmt(totLo) + (totLo === totHi ? "" : " to " + fmt(totHi)) + " lb</p>";
      h += '<table class="data"><caption class="src">How we added it up for the ' + esc(t.n) + "</caption><tbody>";
      h += "<tr><th scope=\"row\">Water at full published capacity (" + t.g + " gal x 8.34 lb)</th><td>" + fmt(water) + " lb</td></tr>";
      h += "<tr><th scope=\"row\">Bather</th><td>" + fmt(who) + " lb</td></tr>";
      h += "<tr><th scope=\"row\">Empty tub " + (isNaN(dry) ? "(range of published weights)" : "(your spec sheet number)") + "</th><td>" + (lo === hi ? fmt(lo) : fmt(lo) + " to " + fmt(hi)) + " lb</td></tr>";
      h += "<tr><th scope=\"row\">Footprint (" + t.w + " x " + t.l + " in.)</th><td>" + area.toFixed(1) + " sq ft</td></tr>";
      h += "<tr><th scope=\"row\">Weight per square foot of footprint</th><td>up to about " + fmt(psfHi) + " lb</td></tr>";
      h += "</tbody></table>";
      h += '<p class="src">Bar 1: the model code\'s minimum design live load for a room like a bathroom (40 lb per sq ft). Bar 2: this filled tub on its own footprint.</p>';
      h += '<p class="src">Design value: 40 lb per sq ft</p><div class="meter" aria-hidden="true"><span data-w="' + Math.round(DESIGN / psfHi * 100) + '"></span></div>';
      h += '<p class="src">This tub, filled: about ' + fmt(psfHi) + ' lb per sq ft</p><div class="meter" aria-hidden="true"><span data-w="100"></span></div>';
      h += "<p>On its own footprint, this filled tub concentrates roughly <b>" + times.toFixed(1) + " times</b> the 40 lb design value. That is normal for any full bathtub and it does not mean the floor will fail, because joists, subfloor and design margins spread the load. It is the reason to have the framing looked at before an upstairs install.</p>";
      h += '<p><a class="btn btn-quote" href="/quote/?note=' + encodeURIComponent("Upstairs install: " + t.n + ", bather about " + fmt(who) + " lb") + '">Send this with a quote request</a></p>';
      out.innerHTML = h;
      var bars = out.querySelectorAll("[data-w]");
      (window.requestAnimationFrame || setTimeout)(function () { Array.prototype.forEach.call(bars, function (b) { b.style.width = b.getAttribute("data-w") + "%"; }); });
      out.focus();
    });
  });
})();
