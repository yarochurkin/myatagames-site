(function () {
  var key = "myata-cookie-notice";
  var notice = document.getElementById("cookie-notice");
  var button = document.getElementById("cookie-notice-ok");
  if (notice && button) {
    try {
      if (localStorage.getItem(key) !== "1") {
        notice.hidden = false;
        document.body.classList.add("has-cookie-notice");
      }
    } catch (error) {
      notice.hidden = false;
      document.body.classList.add("has-cookie-notice");
    }
    button.addEventListener("click", function () {
      try { localStorage.setItem(key, "1"); } catch (error) {}
      notice.hidden = true;
      document.body.classList.remove("has-cookie-notice");
    });
  }
})();

(function () {
  function reachGoal(goal, params) {
    if (typeof window.ym === "function") {
      if (params) window.ym(115286841, "reachGoal", goal, params);
      else window.ym(115286841, "reachGoal", goal);
    }
  }

  function playClickParams(href) {
    var params = { source_page: window.location.pathname || "/" };
    try {
      var game = (new URL(href, window.location.href).searchParams.get("game") || "").trim().toLowerCase();
      if (game === "alias") game = "words";
      if (game) params.game = game;
    } catch (error) {}
    return params;
  }

  function pathnameOf(href) {
    try {
      return new URL(href, window.location.href).pathname;
    } catch (error) {
      return "";
    }
  }

  function isPlayHref(href) {
    var path = pathnameOf(href);
    return path === "/play" || path === "/play/" || path === "/play/index.html";
  }

  function isRuStoreHref(href) {
    try {
      var host = new URL(href, window.location.href).hostname.toLowerCase();
      return host === "rustore.ru" || host.slice(-11) === ".rustore.ru";
    } catch (error) {
      return String(href).toLowerCase().indexOf("rustore.ru") !== -1;
    }
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || typeof target.closest !== "function") return;
    var link = target.closest("a");
    if (!link) return;

    var href = link.getAttribute("href") || "";
    var dataGoal = link.getAttribute("data-goal") || "";
    var goal = "";
    var params = null;

    if (dataGoal === "click_play_web" || isPlayHref(href)) {
      goal = "click_play_web";
      params = playClickParams(href);
    } else if (/^mailto:/i.test(href)) {
      goal = "support_or_suggest_click";
    } else if (dataGoal === "click_rustore" || isRuStoreHref(href)) {
      goal = "click_rustore";
    }

    if (goal) reachGoal(goal, params);
  });
})();
