// Stix and Codes — Book Trial form logic
(function () {
  var TRACKS_BY_BAND = {
    Spark: ['Game Design', 'Robotics & Electronics'],
    Pulse: ['Game Design', 'Robotics & Electronics', 'Web Development', 'Python & Coding Foundations', 'UX/UI & Digital Design'],
    Forge: ['Game Design', 'Web Development', 'Python & Coding Foundations', 'UX/UI & Digital Design', 'Tech Entrepreneurship'],
  };
  var BAND_LABELS = { Spark: 'Spark · 6–9', Pulse: 'Pulse · 10–13', Forge: 'Forge · 14–17' };

  function bandForAge(age) {
    var n = parseInt(age, 10);
    if (!n) return '';
    if (n <= 9) return 'Spark';
    if (n <= 13) return 'Pulse';
    return 'Forge';
  }

  function init() {
    var form = document.getElementById('trial-form');
    if (!form) return;

    var ageSelect = form.querySelector('[name="child_age"]');
    var bandSelect = form.querySelector('[name="age_band"]');
    var bandHint = document.getElementById('band-hint');
    var trackSelect = form.querySelector('[name="track"]');
    var trackHint = document.getElementById('track-hint');
    var childNameInput = form.querySelector('[name="child_name"]');
    var parentNameInput = form.querySelector('[name="parent_name"]');
    var bandAuto = true;

    // Country + dial code dropdowns
    var countrySelect = form.querySelector('#country-select');
    var dialSelect = form.querySelector('#dial-code-select');
    if (countrySelect && dialSelect && window.StixCountries) {
      var data = window.StixCountries;
      var flag = data.flagEmoji;
      var preferredSet = {};
      data.preferred.forEach(function (iso) { preferredSet[iso] = true; });
      var byIso = {};
      data.list.forEach(function (c) { byIso[c.iso2] = c; });

      function countryOption(c) {
        var opt = document.createElement('option');
        opt.value = c.name;
        opt.dataset.iso = c.iso2;
        opt.textContent = flag(c.iso2) + ' ' + c.name;
        return opt;
      }
      function dialOption(c) {
        var opt = document.createElement('option');
        opt.value = c.dial;
        opt.dataset.iso = c.iso2;
        opt.title = c.name + ' ' + c.dial;
        opt.textContent = flag(c.iso2) + ' ' + c.dial;
        return opt;
      }

      var preferredCountries = data.preferred.map(function (iso) { return byIso[iso]; }).filter(Boolean);
      var restCountries = data.list.filter(function (c) { return !preferredSet[c.iso2]; });

      var countryPreferredGroup = document.createElement('optgroup');
      countryPreferredGroup.label = 'Popular';
      preferredCountries.forEach(function (c) { countryPreferredGroup.appendChild(countryOption(c)); });
      var countryAllGroup = document.createElement('optgroup');
      countryAllGroup.label = 'All countries';
      restCountries.forEach(function (c) { countryAllGroup.appendChild(countryOption(c)); });
      countrySelect.appendChild(countryPreferredGroup);
      countrySelect.appendChild(countryAllGroup);

      var dialPreferredGroup = document.createElement('optgroup');
      dialPreferredGroup.label = 'Popular';
      preferredCountries.forEach(function (c) { dialPreferredGroup.appendChild(dialOption(c)); });
      var dialAllGroup = document.createElement('optgroup');
      dialAllGroup.label = 'All countries';
      restCountries.forEach(function (c) { dialAllGroup.appendChild(dialOption(c)); });
      dialSelect.appendChild(dialPreferredGroup);
      dialSelect.appendChild(dialAllGroup);

      // Default the dial code to Nigeria, matching the site's home market.
      var defaultDialOpt = dialSelect.querySelector('option[data-iso="NG"]');
      if (defaultDialOpt) defaultDialOpt.selected = true;

      countrySelect.addEventListener('change', function () {
        var opt = countrySelect.selectedOptions[0];
        var iso = opt && opt.dataset.iso;
        if (!iso) return;
        var match = dialSelect.querySelector('option[data-iso="' + iso + '"]');
        if (match) match.selected = true;
      });

      dialSelect.addEventListener('change', function () {
        var opt = dialSelect.selectedOptions[0];
        var iso = opt && opt.dataset.iso;
        if (!iso) return;
        var match = countrySelect.querySelector('option[data-iso="' + iso + '"]');
        if (match) match.selected = true;
      });
    }

    function fillTracks(band, keepValue) {
      var prev = keepValue ? trackSelect.value : '';
      var list = band ? TRACKS_BY_BAND[band] : Array.from(new Set(Object.values(TRACKS_BY_BAND).flat()));
      trackSelect.innerHTML = '<option value="">Select a track</option>';
      list.forEach(function (t) {
        var opt = document.createElement('option');
        opt.value = t;
        opt.textContent = t;
        trackSelect.appendChild(opt);
      });
      if (prev && list.indexOf(prev) !== -1) trackSelect.value = prev;
      trackHint.textContent = band
        ? 'Showing tracks available for ' + BAND_LABELS[band] + '.'
        : 'Choose an age band first to see the matching tracks.';
    }

    fillTracks('', false);

    ageSelect.addEventListener('change', function () {
      var band = bandForAge(ageSelect.value);
      bandAuto = true;
      bandSelect.value = band;
      bandHint.textContent = band ? 'Suggested from age ' + ageSelect.value + ': ' + BAND_LABELS[band] : 'Pick an age and we’ll fill this in.';
      fillTracks(band, true);
    });

    bandSelect.addEventListener('change', function () {
      bandAuto = false;
      var band = bandSelect.value;
      bandHint.textContent = band ? BAND_LABELS[band] : 'Pick an age and we’ll fill this in.';
      fillTracks(band, true);
    });

    // Delivery + format pill radios
    form.querySelectorAll('.pill-option').forEach(function (label) {
      var input = label.querySelector('input');
      if (!input) return;
      input.addEventListener('change', function () {
        var group = label.closest('.pill-options');
        if (input.type === 'radio' && group) {
          group.querySelectorAll('.pill-option').forEach(function (l) { l.classList.remove('is-checked'); });
        }
        label.classList.toggle('is-checked', input.checked);
      });
    });

    // AI interest toggle
    var aiRow = document.getElementById('ai-toggle-row');
    if (aiRow) {
      var aiInput = aiRow.querySelector('input');
      aiInput.addEventListener('change', function () {
        aiRow.classList.toggle('is-checked', aiInput.checked);
      });
    }

    var submitBtn = form.querySelector('.form-submit-btn');

    // Netlify redirects to the form's action URL after a successful submit;
    // carry the names along as query params so the thank-you page can
    // personalize its message.
    form.addEventListener('submit', function () {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Booking…';

      var params = new URLSearchParams();
      var childName = (childNameInput.value || '').trim();
      var parentName = (parentNameInput.value || '').trim();
      if (childName) params.set('child', childName);
      if (parentName) params.set('parent', parentName);
      var qs = params.toString();
      form.action = '/book-trial/thank-you' + (qs ? '?' + qs : '');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
