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

    var successPanel = document.getElementById('trial-success');
    var errorEl = document.getElementById('form-error');
    var submitBtn = form.querySelector('.form-submit-btn');
    var resetBtn = document.getElementById('trial-reset');

    function showSuccess() {
      var childName = (childNameInput.value || 'your child').trim();
      var parentName = (parentNameInput.value || '').trim();
      var possessive = childName + (/s$/i.test(childName) ? '’' : '’s');
      document.getElementById('success-parent-name').textContent = parentName ? 'Thanks, ' + parentName + '.' : 'Thanks!';
      document.getElementById('success-child-possessive').textContent = possessive;
      form.hidden = true;
      successPanel.hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errorEl.textContent = '';
      if (!form.reportValidity()) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Booking…';

      var data = new FormData(form);
      var encoded = new URLSearchParams();
      data.forEach(function (value, key) { encoded.append(key, value); });

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded.toString(),
      })
        .then(function (res) {
          if (!res.ok) throw new Error('Bad response');
          showSuccess();
        })
        .catch(function () {
          errorEl.innerHTML = 'Something went wrong sending this. Please try again, or message us directly on <a href="https://wa.me/2349134153422" target="_blank" rel="noopener">WhatsApp</a>.';
          submitBtn.disabled = false;
          submitBtn.textContent = 'Book my free trial';
        });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        form.querySelectorAll('.pill-option, .ai-toggle-row').forEach(function (el) { el.classList.remove('is-checked'); });
        fillTracks('', false);
        bandHint.textContent = 'Pick an age and we’ll fill this in.';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Book my free trial';
        successPanel.hidden = true;
        form.hidden = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
