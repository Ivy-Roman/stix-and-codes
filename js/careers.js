// Stix and Codes — Careers role detail pages: skill tabs
(function () {
  function initSkillTabs() {
    document.querySelectorAll('.role-detail-page').forEach(function (page) {
      var tabs = page.querySelectorAll('.role-group-tab');
      var groups = page.querySelectorAll('.role-group-panel');
      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (t) { t.classList.remove('is-active'); });
          groups.forEach(function (g) { g.hidden = true; });
          tab.classList.add('is-active');
          groups[i].hidden = false;
        });
      });
    });
  }

  function init() {
    initSkillTabs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
