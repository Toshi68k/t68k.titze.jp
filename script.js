(function () {
  var STORAGE_KEY = "t68k-theme";
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");

  function currentTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (_) {}
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateButton(theme) {
    if (!toggle) return;
    var lightLabel = toggle.getAttribute("data-light") || "light";
    var darkLabel = toggle.getAttribute("data-dark") || "dark";
    toggle.textContent = theme === "dark" ? lightLabel : darkLabel;
  }

  var initialSaved = null;
  try {
    initialSaved = localStorage.getItem(STORAGE_KEY);
  } catch (_) {}
  if (initialSaved === "light" || initialSaved === "dark") {
    root.setAttribute("data-theme", initialSaved);
  }
  updateButton(currentTheme());

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (_) {}
      updateButton(next);
    });
  }

  document.querySelectorAll(".js-email[data-u][data-d]").forEach(function (el) {
    var user = el.getAttribute("data-u");
    var domain = el.getAttribute("data-d");
    var addr = user + "@" + domain;
    var link = document.createElement("a");
    link.href = "mailto:" + addr;
    link.textContent = addr;
    el.replaceChildren(link);
  });

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (!text || !navigator.clipboard) return;
      var copiedLabel = btn.getAttribute("data-copied") || "copied";
      navigator.clipboard.writeText(text).then(function () {
        var orig = btn.textContent;
        btn.textContent = copiedLabel;
        setTimeout(function () {
          btn.textContent = orig;
        }, 1400);
      });
    });
  });
})();
