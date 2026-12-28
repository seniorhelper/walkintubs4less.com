/* walkintubs4less.com freight by state (2026-12-22). Flat curbside freight; nothing is stored or sent. */
(function () {
  "use strict";
  var BASE = 250, EXTRA = 200;
  var FAR = { ella: "AZ CA ID MT NV NM OR UT WA WY", hydro: "AL CT DE DC FL GA IL IN KY ME MD MA MI MS NH NJ NY NC OH PA RI SC TN VT VA WV WI", medi: "AZ CA CO ID MT NV NM OR UT WA WY" };
  var QUOTE = " AK HI ";
  function usd(n) { return "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function freight(brand, st) {
    if (QUOTE.indexOf(" " + st + " ") >= 0) { return -1; }
    return BASE + ((" " + (FAR[brand] || "") + " ").indexOf(" " + st + " ") >= 0 ? EXTRA : 0);
  }
  function el(tag, text) { var e = document.createElement(tag); e.textContent = text; return e; }
  var sels = document.querySelectorAll("select[data-frt]");
  if (!sels.length) { return; }
  var outs = document.querySelectorAll("[data-frt-out]");
  var defaults = [];
  Array.prototype.forEach.call(outs, function (o) { defaults.push(o.innerHTML); });
  function update(st, name) {
    var note = "";
    Array.prototype.forEach.call(outs, function (o, i) {
      var price = parseInt(o.getAttribute("data-price"), 10), brand = o.getAttribute("data-brand"), cell = o.getAttribute("data-mode") === "cell";
      if (!st) { o.innerHTML = defaults[i]; return; }
      var f = freight(brand, st);
      o.textContent = "";
      if (f < 0) {
        o.appendChild(document.createTextNode(cell ? "Freight by quote" : "Freight to " + name + " is by quote. Send the request and we reply with the freight and your total in writing."));
        note = name + ": freight by quote";
        return;
      }
      if (cell) { o.appendChild(document.createTextNode(usd(price + f) + " (" + usd(f) + " freight)")); return; }
      o.appendChild(document.createTextNode("Tub " + usd(price) + " + freight " + usd(f) + " = "));
      o.appendChild(el("b", usd(price + f)));
      o.appendChild(document.createTextNode(" delivered to your curb in " + name + ". Sales tax, if it applies, is added on your written order."));
      note = name + ": freight " + usd(f) + ", tub plus freight " + usd(price + f);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-frt-field]"), function (i) { i.value = note; });
    Array.prototype.forEach.call(document.querySelectorAll("[data-frt-sum]"), function (b) {
      if (!b.getAttribute("data-d")) { b.setAttribute("data-d", b.textContent); }
      b.textContent = note ? note.replace(/^[^:]+: (freight )?/, "") + " (" + name + ")" : b.getAttribute("data-d");
    });
  }
  Array.prototype.forEach.call(sels, function (s) {
    s.addEventListener("change", function () {
      var o = s.options[s.selectedIndex];
      update(s.value, o ? o.textContent : "");
    });
    if (s.value) { update(s.value, s.options[s.selectedIndex].textContent); }
  });
})();
