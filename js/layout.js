// Stix and Codes — sticky WhatsApp button, appended to every page.
// The header/footer are hardcoded directly into each page's HTML (for SEO —
// search engine crawlers read raw HTML, not JS-injected markup), so this
// script no longer builds them. It only adds the floating WhatsApp button.
(function () {
  var WHATSAPP_URL = 'https://wa.me/2349134153422';
  var WHATSAPP_ICON_PATH = 'M12.04 2.2c-5.4 0-9.78 4.38-9.78 9.78 0 1.72.45 3.4 1.3 4.88L2.2 21.8l5.08-1.33a9.74 9.74 0 0 0 4.76 1.22h.01c5.4 0 9.78-4.38 9.78-9.78 0-2.61-1.02-5.07-2.87-6.92a9.71 9.71 0 0 0-6.92-2.87zm0 17.93h-.01a8.1 8.1 0 0 1-4.12-1.13l-.3-.18-3.06.8.82-2.98-.19-.31a8.1 8.1 0 0 1-1.24-4.33 8.13 8.13 0 0 1 13.88-5.74 8.06 8.06 0 0 1 2.38 5.75 8.13 8.13 0 0 1-8.16 8.12zm4.46-6.08c-.24-.12-1.45-.71-1.67-.8-.23-.08-.39-.12-.55.13-.16.24-.63.8-.77.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-1.96-1.21 7.4 7.4 0 0 1-1.36-1.7c-.14-.24-.02-.37.1-.5.11-.11.24-.28.36-.43.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.75-1.82-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.1 3.64.58.25 1.02.4 1.37.5.58.19 1.1.16 1.52.1.46-.07 1.45-.6 1.65-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.46-.28z';

  function whatsappFloatHtml() {
    return (
      '<a class="whatsapp-float" href="' + WHATSAPP_URL + '" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + WHATSAPP_ICON_PATH + '"></path></svg>' +
      '</a>'
    );
  }

  document.body.insertAdjacentHTML('beforeend', whatsappFloatHtml());
})();
