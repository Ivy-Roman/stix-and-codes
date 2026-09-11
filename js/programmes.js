// Stix and Codes — Programmes page: band filter + FAQ accordion
(function () {
  var BAND_LABELS = { Spark: 'Spark · 6–9', Pulse: 'Pulse · 10–13', Forge: 'Forge · 14–17' };

  function initBandFilter() {
    var tabs = document.querySelectorAll('.band-tab');
    var cards = document.querySelectorAll('.programme-track-card');
    var note = document.getElementById('filter-note');
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var band = tab.getAttribute('data-band');
        tabs.forEach(function (t) { t.classList.remove('is-active'); });
        tab.classList.add('is-active');

        cards.forEach(function (card) {
          var bands = (card.getAttribute('data-bands') || '').split(',');
          var show = band === 'all' || bands.indexOf(band) !== -1;
          card.classList.toggle('is-dimmed', !show);
        });

        note.textContent = band === 'all'
          ? 'All six tracks, across every band.'
          : 'Showing the ' + BAND_LABELS[band].split(' · ')[0] + ' tracks. Greyed cards sit outside this band.';
      });
    });
  }

  function initFaq() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      var sign = item.querySelector('.faq-sign');
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');
        items.forEach(function (i) {
          i.classList.remove('is-open');
          i.querySelector('.faq-sign').textContent = '+';
        });
        if (!isOpen) {
          item.classList.add('is-open');
          sign.textContent = '−';
        }
      });
    });
  }

  function init() {
    initBandFilter();
    initFaq();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
