(function () {
  var root = document.documentElement;
  var btns = document.querySelectorAll(".theme-toggle");
  var META = { light: "#F1ECD5", dark: "#0d1117" };

  function effective() {
    var t = root.dataset.theme;
    if (t === "light" || t === "dark") return t;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function sync() {
    var dark = effective() === "dark";
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-label", dark ? "Passer en mode clair" : "Passer en mode sombre");
      btns[i].setAttribute("title", dark ? "Mode clair" : "Mode sombre");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", META[effective()]);
  }

  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
      var next = effective() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("prenpart-theme", next); } catch (e) {}
      sync();
    });
  }

  sync();
})();
