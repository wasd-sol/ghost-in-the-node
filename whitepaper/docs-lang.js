/* GHOST IN THE NODE — Docs language switcher (EN, RU, ZH, FR, DE) */
(function () {
  var STORAGE_KEY = 'ghost_docs_lang';
  var LANGS = ['en', 'ru', 'zh', 'fr', 'de'];
  var defaultLang = 'en';

  function getLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      return LANGS.indexOf(stored) >= 0 ? stored : defaultLang;
    } catch (_) {
      return defaultLang;
    }
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) < 0) return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
    LANGS.forEach(function (l) { document.body.classList.remove('lang-' + l); });
    document.body.classList.add('lang-' + lang);
    document.documentElement.lang = lang;
    updateSwitcher();
  }

  function updateSwitcher() {
    var lang = getLang();
    document.querySelectorAll('.lang-switcher [data-lang]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
  }

  function init() {
    var lang = getLang();
    LANGS.forEach(function (l) { document.body.classList.remove('lang-' + l); });
    document.body.classList.add('lang-' + lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-switcher [data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var l = btn.getAttribute('data-lang');
        if (l) setLang(l);
      });
    });
    updateSwitcher();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
