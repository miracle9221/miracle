/* Общие скрипты демо-проектов: тема и всплывающие сообщения */
(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  else if (window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches) {
    root.dataset.theme = "light";
  }

  var btn = document.querySelector("[data-theme-toggle]");
  function sync() {
    if (!btn) return;
    var isLight = root.dataset.theme === "light";
    btn.setAttribute("aria-pressed", String(isLight));
    btn.title = isLight ? "Включить тёмную тему" : "Включить светлую тему";
  }
  if (btn) {
    btn.addEventListener("click", function () {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("theme", root.dataset.theme);
      sync();
    });
  }
  sync();

  var toastEl = document.getElementById("toast");
  var timer;
  window.toast = function (message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2200);
  };

  /* Копирование текста с запасным вариантом для старых браузеров */
  window.copyText = function (text) {
    return new Promise(function (resolve, reject) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(resolve, function () {
          fallback();
        });
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          resolve();
        } catch (e) {
          reject(e);
        }
        ta.remove();
      }
    });
  };
})();
