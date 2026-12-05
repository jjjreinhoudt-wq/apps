/* Lettertypen pas tonen als ze geladen zijn (stond eerst inline; los bestand zodat de CSP geen inline scripts hoeft toe te staan). */
(function () { var fl = document.getElementById("fontLink"); if (!fl) return; function on() { fl.media = "all"; } if (fl.sheet) on(); else fl.addEventListener("load", on); })();
