// Stix and Codes — shared header & footer, injected into every page.
// Each page provides <div id="site-header"></div> / <div id="site-footer"></div>
// placeholders and sets <body data-page="..."> to mark the active nav link.
(function () {
  var NAV_ITEMS = [
    { key: 'home', label: 'Home', href: '/' },
    { key: 'programmes', label: 'Programmes', href: '/programmes' },
    { key: 'about', label: 'About', href: '/about' },
    { key: 'portfolio', label: 'Portfolio', href: '/portfolio' },
    { key: 'for-schools', label: 'For Schools', href: '/for-schools' },
    { key: 'contact', label: 'Contact', href: '/contact' }
  ];

  var FOOTER_EXPLORE = [
    { key: 'home', label: 'Home', href: '/' },
    { key: 'programmes', label: 'Programmes', href: '/programmes' },
    { key: 'portfolio', label: 'Portfolio', href: '/portfolio' },
    { key: 'about', label: 'About', href: '/about' },
    { key: 'book-trial', label: 'Book a Free Trial Class', href: '/book-trial' }
  ];

  var FOOTER_COMPANY = [
    { key: 'for-schools', label: 'For Schools', href: '/for-schools' },
    { key: 'careers', label: 'Careers', href: '/careers' },
    { key: 'contact', label: 'Contact', href: '/contact' }
  ];

  var SOCIALS = [
    {
      name: 'WhatsApp',
      url: 'https://wa.me/2349134153422',
      path: 'M12.04 2.2c-5.4 0-9.78 4.38-9.78 9.78 0 1.72.45 3.4 1.3 4.88L2.2 21.8l5.08-1.33a9.74 9.74 0 0 0 4.76 1.22h.01c5.4 0 9.78-4.38 9.78-9.78 0-2.61-1.02-5.07-2.87-6.92a9.71 9.71 0 0 0-6.92-2.87zm0 17.93h-.01a8.1 8.1 0 0 1-4.12-1.13l-.3-.18-3.06.8.82-2.98-.19-.31a8.1 8.1 0 0 1-1.24-4.33 8.13 8.13 0 0 1 13.88-5.74 8.06 8.06 0 0 1 2.38 5.75 8.13 8.13 0 0 1-8.16 8.12zm4.46-6.08c-.24-.12-1.45-.71-1.67-.8-.23-.08-.39-.12-.55.13-.16.24-.63.8-.77.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-1.96-1.21 7.4 7.4 0 0 1-1.36-1.7c-.14-.24-.02-.37.1-.5.11-.11.24-.28.36-.43.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.75-1.82-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.1 3.64.58.25 1.02.4 1.37.5.58.19 1.1.16 1.52.1.46-.07 1.45-.6 1.65-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.46-.28z'
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/stixandcodesacademy',
      path: 'M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.23 1 .5 1.4.95.45.44.72.84.95 1.4.17.44.36 1.04.42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2-.23.6-.5 1-.95 1.4-.44.45-.84.72-1.4.95-.44.17-1.04.36-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42-.6-.23-1-.5-1.4-.95a3.8 3.8 0 0 1-.95-1.4c-.17-.44-.36-1.04-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2.23-.6.5-1 .95-1.4.44-.45.84-.72 1.4-.95.44-.17 1.04-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2zm0 1.98c-3.14 0-3.5.01-4.74.07-.95.04-1.46.2-1.8.33-.45.18-.77.39-1.11.73-.34.34-.55.66-.73 1.11-.13.34-.29.85-.33 1.8-.06 1.24-.07 1.6-.07 4.74s.01 3.5.07 4.74c.04.95.2 1.46.33 1.8.18.45.39.77.73 1.11.34.34.66.55 1.11.73.34.13.85.29 1.8.33 1.24.06 1.6.07 4.74.07s3.5-.01 4.74-.07c.95-.04 1.46-.2 1.8-.33.45-.18.77-.39 1.11-.73.34-.34.55-.66.73-1.11.13-.34.29-.85.33-1.8.06-1.24.07-1.6.07-4.74s-.01-3.5-.07-4.74c-.04-.95-.2-1.46-.33-1.8a2.9 2.9 0 0 0-.73-1.11 2.9 2.9 0 0 0-1.11-.73c-.34-.13-.85-.29-1.8-.33-1.24-.06-1.6-.07-4.74-.07zm0 3.37a4.45 4.45 0 1 1 0 8.9 4.45 4.45 0 0 1 0-8.9zm0 7.34a2.89 2.89 0 1 0 0-5.78 2.89 2.89 0 0 0 0 5.78zm5.66-7.54a1.04 1.04 0 1 1-2.08 0 1.04 1.04 0 0 1 2.08 0z'
    },
    {
      name: 'Facebook',
      url: 'https://web.facebook.com/profile.php?id=61575824289282',
      path: 'M13.5 21.9v-8.2h2.8l.42-3.26H13.5V8.36c0-.94.26-1.58 1.61-1.58h1.72V3.86c-.3-.04-1.32-.13-2.5-.13-2.48 0-4.18 1.51-4.18 4.29v2.42H7.33v3.26h2.82v8.2h3.35z'
    },
    {
      name: 'TikTok',
      url: 'https://tiktok.com/@stixandcodes',
      path: 'M16.6 2h-3.1v13.3a2.3 2.3 0 1 1-1.7-2.22V9.86a5.5 5.5 0 1 0 4.94 5.47V8.9a6.3 6.3 0 0 0 3.6 1.13V6.85A3.63 3.63 0 0 1 16.6 2z'
    },
    {
      name: 'Threads',
      url: 'https://threads.net/@stixandcodesacademy',
      path: 'M12.2 22c-2.9-.02-5.13-.98-6.62-2.85C4.25 17.48 3.57 15.16 3.55 12.2v-.02c.02-2.96.7-5.28 2.03-6.94C7.07 3.37 9.3 2.4 12.2 2.39h.01c2.23.02 4.1.6 5.55 1.74 1.36 1.07 2.32 2.6 2.85 4.54l-1.94.54c-.9-3.26-3.1-4.87-6.47-4.9-2.25.02-3.95.73-5.05 2.12-1.03 1.3-1.56 3.17-1.58 5.57.02 2.4.55 4.28 1.58 5.58 1.1 1.38 2.8 2.1 5.05 2.11 2.03-.01 3.38-.49 4.5-1.6 1.28-1.26 1.26-2.8.85-3.75-.24-.55-.68-1.01-1.27-1.36-.15 1.05-.48 1.9-1 2.55-.7.87-1.7 1.35-2.98 1.42-.97.05-1.9-.17-2.63-.64a3.05 3.05 0 0 1-1.45-2.37c-.06-1.02.35-1.95 1.14-2.63.76-.64 1.83-1.02 3.1-1.09.93-.05 1.8 0 2.6.13-.1-.65-.32-1.16-.64-1.52-.44-.5-1.12-.75-2.02-.76h-.03c-.72 0-1.7.2-2.32 1.13l-1.65-1.11c.83-1.24 2.19-1.93 3.97-1.93h.04c1.47.01 2.63.46 3.44 1.35.72.79 1.12 1.9 1.19 3.29.16.07.32.14.47.22 1.36.64 2.36 1.6 2.88 2.79.73 1.66.8 4.37-1.4 6.54-1.5 1.48-3.33 2.15-5.9 2.17h-.01zm1.24-9.28c-.17 0-.34 0-.52.02-1.6.09-2.6.82-2.54 1.87.06 1.1 1.28 1.61 2.45 1.55 1.08-.06 2.48-.48 2.72-3.27a7.6 7.6 0 0 0-2.1-.17z'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/company/stixandcodesacademy',
      path: 'M6.94 5.1a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0zM3.3 8.5h3.4V21H3.3V8.5zm5.5 0h3.25v1.7h.05c.45-.86 1.56-1.76 3.2-1.76 3.43 0 4.06 2.25 4.06 5.18V21h-3.4v-6.53c0-1.56-.03-3.56-2.17-3.56-2.17 0-2.5 1.7-2.5 3.45V21H8.8V8.5z'
    },
    {
      name: 'YouTube',
      url: 'https://youtube.com/@stixandcodes',
      path: 'M21.6 7.2a2.77 2.77 0 0 0-1.95-1.96C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.65.46A2.77 2.77 0 0 0 2.4 7.2C1.94 8.93 1.94 12 1.94 12s0 3.07.46 4.8a2.77 2.77 0 0 0 1.95 1.94c1.72.46 7.65.46 7.65.46s5.93 0 7.65-.46a2.77 2.77 0 0 0 1.95-1.95c.46-1.72.46-4.79.46-4.79s0-3.07-.46-4.8zM10.1 15.3V8.7l5.72 3.3-5.72 3.3z'
    }
  ];

  function navLinkHtml(item, activeKey) {
    var cls = 'nav-link' + (item.key === activeKey ? ' is-active' : '');
    return '<a class="' + cls + '" href="' + item.href + '">' + item.label + '</a>';
  }

  function footerLinkHtml(item, activeKey) {
    var cls = item.key === activeKey ? ' class="is-active"' : '';
    return '<a href="' + item.href + '"' + cls + '>' + item.label + '</a>';
  }

  function headerHtml(activeKey) {
    var links = NAV_ITEMS.map(function (item) { return navLinkHtml(item, activeKey); }).join('');
    return (
      '<header class="nav-wrap">' +
        '<div class="nav-inner">' +
          '<a href="/" class="nav-brand">' +
            '<img class="nav-logo nav-logo--full" src="/assets/logo-full.png" alt="Stix and Codes">' +
            '<img class="nav-logo nav-logo--mark" src="/assets/logo-mark.png" alt="Stix and Codes">' +
          '</a>' +
          '<nav class="nav-links" id="nav-links">' + links + '</nav>' +
          '<a class="btn-nav-cta" href="/book-trial">Book free trial</a>' +
          '<button class="nav-toggle" id="nav-toggle" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav-links">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
        '</div>' +
      '</header>'
    );
  }

  function socialHtml(s) {
    return (
      '<a class="footer-social" href="' + s.url + '" target="_blank" rel="noopener" aria-label="' + s.name + '" title="' + s.name + '">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="' + s.path + '"></path></svg>' +
      '</a>'
    );
  }

  function footerHtml(activeKey) {
    var explore = FOOTER_EXPLORE.map(function (item) { return footerLinkHtml(item, activeKey); }).join('');
    var company = FOOTER_COMPANY.map(function (item) { return footerLinkHtml(item, activeKey); }).join('');
    var socials = SOCIALS.map(socialHtml).join('');
    return (
      '<footer class="site-footer">' +
        '<div class="footer-inner">' +
          '<div class="footer-brand">' +
            '<img src="/assets/logo-full.png" alt="Stix and Codes">' +
            '<p>Coding, robotics and AI for children 6-17, across Nigeria, the UK, the US and Canada.</p>' +
            '<div class="footer-socials">' + socials + '</div>' +
          '</div>' +
          '<div class="footer-col">' +
            '<div class="footer-col-title">Explore</div>' +
            '<div class="footer-links">' + explore + '</div>' +
          '</div>' +
          '<div class="footer-col">' +
            '<div class="footer-col-title">Company</div>' +
            '<div class="footer-links">' + company + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">© 2026 Stix and Codes Academy. All rights reserved.</div>' +
      '</footer>'
    );
  }

  function whatsappFloatHtml() {
    var whatsapp = SOCIALS[0];
    return (
      '<a class="whatsapp-float" href="' + whatsapp.url + '" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + whatsapp.path + '"></path></svg>' +
      '</a>'
    );
  }

  function inject() {
    var page = document.body.getAttribute('data-page') || '';
    var headerSlot = document.getElementById('site-header');
    if (headerSlot) headerSlot.outerHTML = headerHtml(page);
    var footerSlot = document.getElementById('site-footer');
    if (footerSlot) footerSlot.outerHTML = footerHtml(page);
    document.body.insertAdjacentHTML('beforeend', whatsappFloatHtml());
  }

  inject();
})();
