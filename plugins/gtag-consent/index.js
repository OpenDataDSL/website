// Google tag with Consent Mode v2.
//
// Replaces the preset's built-in gtag plugin so that the consent default is
// guaranteed to run BEFORE gtag('config'). Everything starts as "denied";
// the cookie banner in src/theme/Root.js updates analytics_storage to
// "granted" when the visitor accepts. A returning visitor's choice is read
// from the "odsl_consent" cookie on every page load.

module.exports = function gtagConsentPlugin(context, options) {
  const {trackingID} = options;
  if (process.env.NODE_ENV !== 'production') {
    return {name: 'gtag-consent'};
  }
  return {
    name: 'gtag-consent',
    getClientModules() {
      return [require.resolve('./client.js')];
    },
    injectHtmlTags() {
      return {
        headTags: [
          {
            tagName: 'script',
            innerHTML: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var odslConsent = document.cookie.match(/(?:^|; )odsl_consent=(true|false)/);
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: (odslConsent && odslConsent[1] === 'true') ? 'granted' : 'denied',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
gtag('js', new Date());
gtag('config', '${trackingID}');
`,
          },
          {
            tagName: 'script',
            attributes: {
              async: true,
              src: `https://www.googletagmanager.com/gtag/js?id=${trackingID}`,
            },
          },
        ],
      };
    },
  };
};
