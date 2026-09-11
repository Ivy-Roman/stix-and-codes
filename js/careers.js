// Stix and Codes — Careers page: role list/detail routing + skill tabs
(function () {
  function showList() {
    document.getElementById('careers-list-view').hidden = false;
    document.querySelectorAll('.role-detail-page').forEach(function (el) { el.hidden = true; });
  }

  function showRole(roleId) {
    var target = document.getElementById('role-' + roleId);
    if (!target) { showList(); return; }
    document.getElementById('careers-list-view').hidden = true;
    document.querySelectorAll('.role-detail-page').forEach(function (el) { el.hidden = true; });
    target.hidden = false;
    window.scrollTo({ top: 0 });
  }

  function route() {
    var hash = window.location.hash.replace('#', '');
    if (hash.indexOf('role-') === 0) {
      showRole(hash.replace('role-', ''));
    } else {
      showList();
    }
  }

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
    window.addEventListener('hashchange', route);
    route();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
