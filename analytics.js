/* Site-wide analytics loader. Paste your IDs below. While both are empty, nothing loads. */
(function () {
  var GA4_ID = 'G-ME40CQC5XF';        // example: 'G-XXXXXXXXXX'
  var META_PIXEL_ID = '1687239372764803'; // example: '123456789012345'
  if (GA4_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA4_ID);
  }
  if (META_PIXEL_ID) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', META_PIXEL_ID);
    fbq('track', 'PageView');
  }
  // Count clicks that lead to a consult, questionnaire or checklist download.
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!el) return;
    var href = el.getAttribute('href') || '';
    var type = null, isLead = false;
    if (/jotform\.com\/nysdbladvisor\/15_min_consult/i.test(href)) { type = 'consult_booking'; isLead = true; }
    else if (/jotform\.com\/nysdbladvisor\/pflquestionnaire/i.test(href)) { type = /_ESP/i.test(href) ? 'questionnaire_es' : 'questionnaire'; isLead = true; }
    else if (/jotform\.com\/263506159001045/i.test(href)) { type = 'share_experience'; }
    else if (/\.pdf(\?|#|$)/i.test(href)) { type = 'checklist_download'; }
    if (!type) return;
    var page = location.pathname;
    try {
      if (window.gtag) {
        if (isLead) gtag('event', 'generate_lead', { lead_type: type, page_path: page, transport_type: 'beacon' });
        else if (type === 'share_experience') gtag('event', 'share_experience_click', { page_path: page, transport_type: 'beacon' });
        else gtag('event', 'checklist_download', { file: href, page_path: page, transport_type: 'beacon' });
      }
      if (window.fbq) {
        if (isLead) fbq('track', 'Lead', { content_name: type });
        else if (type === 'share_experience') fbq('trackCustom', 'ShareExperience', { page_path: page });
        else fbq('trackCustom', 'ChecklistDownload', { content_name: href });
      }
    } catch (err) {}
  }, true);
})();
