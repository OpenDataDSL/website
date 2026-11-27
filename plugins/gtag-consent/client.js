// Sends a page_view when Docusaurus changes page without a full reload.
// (GA4's own "browser history" page view setting is switched off, so this
// is the only source of page views after the first one.)
const clientModule = {
  onRouteDidUpdate({location, previousLocation}) {
    if (
      previousLocation &&
      (location.pathname !== previousLocation.pathname ||
        location.search !== previousLocation.search ||
        location.hash !== previousLocation.hash)
    ) {
      // Defer a tick so document.title has updated to the new page.
      setTimeout(() => {
        if (typeof window.gtag !== 'function') return;
        window.gtag('event', 'page_view', {
          page_location: window.location.href,
          page_title: document.title,
        });
      });
    }
  },
};
export default clientModule;
