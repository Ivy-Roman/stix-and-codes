// Stix and Codes — scroll reveal animations
(function () {
  var ANIM = { up: 'scUp', pop: 'scPop', left: 'scLeft', right: 'scRight' };

  function initReveal() {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var kind = ANIM[el.getAttribute('data-reveal')] || 'scUp';
        var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        el.style.animation = kind + ' .72s cubic-bezier(.22,.9,.24,1) ' + delay + 'ms both';
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      io.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();
