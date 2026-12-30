/* The Crafty Cookie concept — The Piping Ticket.
   Runs fully in the browser: no network calls, no cookies, no storage. */
(function () {
  "use strict";

  var product = document.getElementById("t-product");
  var words = document.getElementById("t-words");
  var occasion = document.getElementById("t-occasion");
  var preview = document.getElementById("t-preview");
  var note = document.getElementById("t-note");
  var copyBtn = document.getElementById("t-copy");
  var status = document.getElementById("t-status");
  var productLink = document.getElementById("t-product-link");
  var form = document.getElementById("ticket-form");

  if (!product || !words || !note) return;

  var PRODUCT_BASE = "https://bakesy.shop/b/the-crafty-cookie/products/";

  function selectedOption() {
    return product.options[product.selectedIndex];
  }

  function clean(value) {
    return value.replace(/\s+/g, " ").trim();
  }

  function buildNote() {
    var opt = selectedOption();
    var name = opt.getAttribute("data-name") || opt.textContent;
    var price = opt.getAttribute("data-price") || "";
    var line = "Hello! I would like to request: " + name;
    if (price) line += " (" + price + ")";
    line += ".";
    var w = clean(words.value);
    var o = clean(occasion.value);
    if (w) line += "\nPiped wording: \"" + w + "\"";
    if (o) line += "\nOccasion: " + o;
    line += "\n(Product page: " + PRODUCT_BASE + opt.value + ")";
    return line;
  }

  function update() {
    var opt = selectedOption();
    var name = opt.getAttribute("data-name") || opt.textContent;
    var w = clean(words.value);

    if (w) {
      preview.textContent = w;
      preview.classList.remove("is-empty");
    } else {
      preview.textContent = "your words here";
      preview.classList.add("is-empty");
    }

    note.value = buildNote();
    if (productLink) {
      productLink.textContent = name + " on Bakesy \u2197";
      productLink.href = PRODUCT_BASE + opt.value;
    }
    status.textContent = "";
  }

  product.addEventListener("change", update);
  words.addEventListener("input", update);
  occasion.addEventListener("input", update);
  if (form) form.addEventListener("submit", function (e) { e.preventDefault(); });

  copyBtn.addEventListener("click", function () {
    var text = note.value;
    function done(ok) {
      status.textContent = ok
        ? "Copied. Paste it into the Bakesy order form."
        : "Could not copy automatically. Select the note text and copy it.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  });

  function fallbackCopy(text) {
    try {
      note.focus();
      note.select();
      var ok = document.execCommand("copy");
      note.setSelectionRange(0, 0);
      return ok;
    } catch (err) {
      return false;
    }
  }

  update();
})();
