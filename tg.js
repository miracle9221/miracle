/* =========================================================
   Telegram Mini App: тема, кнопка «назад», ссылки, вибрация.
   В обычном браузере скрипт ничего не делает.
   ========================================================= */
(function () {
  var tg = window.Telegram && window.Telegram.WebApp;
  if (!tg || tg.platform === "unknown") return;

  var root = document.documentElement;
  var inProject = /\/projects\//.test(location.pathname);

  document.body.classList.add("tg-app");

  function applyTheme() {
    var scheme = tg.colorScheme === "light" ? "light" : "dark";
    root.dataset.theme = scheme;

    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.setAttribute("aria-pressed", String(scheme === "light"));
      btn.title = scheme === "light" ? "Включить тёмную тему" : "Включить светлую тему";
    }

    try {
      tg.setHeaderColor(scheme === "light" ? "#ffffff" : "#0a0c12");
      tg.setBackgroundColor(scheme === "light" ? "#f5f6fb" : "#0a0c12");
    } catch (e) { /* старые версии Telegram */ }
  }

  try {
    tg.ready();
    tg.expand();
  } catch (e) { /* не критично */ }

  applyTheme();
  try { tg.onEvent("themeChanged", applyTheme); } catch (e) {}

  function setViewport() {
    var h = tg.viewportStableHeight || tg.viewportHeight;
    if (h) root.style.setProperty("--tg-viewport-height", h + "px");
  }
  setViewport();
  try { tg.onEvent("viewportChanged", setViewport); } catch (e) {}

  /* Кнопка «назад» в шапке Telegram на страницах демо */
  if (tg.BackButton) {
    if (inProject) {
      tg.BackButton.show();
      tg.BackButton.onClick(function () {
        location.href = "../../index.html";
      });
    } else {
      tg.BackButton.hide();
    }
  }

  /* Внутренние ссылки, открывавшиеся в новой вкладке, — в том же окне */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || a.target !== "_blank") return;
    if (a.origin === location.origin) {
      e.preventDefault();
      location.href = a.href;
    }
  });

  /* Лёгкая вибрация при нажатии */
  document.addEventListener("click", function (e) {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest("button, .btn, .chip")) {
      try { tg.HapticFeedback.selectionChanged(); } catch (err) {}
    }
  });

  /* Deep link: t.me/бот/приложение?startapp=weather */
  var startParam = tg.initDataUnsafe && tg.initDataUnsafe.start_param;
  if (startParam && typeof window.openProject === "function") {
    setTimeout(function () { window.openProject(startParam); }, 300);
  }
})();
