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

  // On the careers listing page, grey out the Apply button for any role
  // from roles.js that has closed (either its deadline passed or it was
  // marked closed in the config), and hide it from being clickable.
  function initRoleAvailability() {
    if (!window.STIX_ROLES || !window.stixRoleIsOpen) return;
    document.querySelectorAll('.role-card[data-role-id]').forEach(function (card) {
      var role = window.stixFindRole(card.getAttribute('data-role-id'));
      if (!role || window.stixRoleIsOpen(role)) return;
      var btn = card.querySelector('.role-view-btn');
      if (!btn) return;
      btn.removeAttribute('href');
      btn.classList.add('is-closed');
      btn.setAttribute('aria-disabled', 'true');
      btn.setAttribute('tabindex', '-1');
      btn.textContent = 'Applications closed';
    });
  }

  function init() {
    initSkillTabs();
    initRoleAvailability();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
