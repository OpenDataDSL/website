import React from 'react';
import CookieConsent from 'react-cookie-consent';

// Site-wide cookie banner. Wrapping the whole app in Root means the banner
// shows on whichever page a visitor lands on, not just the home page.
//
// Choice is stored in the "odsl_consent" cookie ("true" or "false"). The
// consent default in docusaurus.config.js reads that cookie on every page
// load, so returning visitors keep their choice.

const CONSENT_COOKIE = 'odsl_consent';

function grantAnalytics() {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {analytics_storage: 'granted'});
  }
  loadVisitorQueue();
}

function denyAnalytics() {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {analytics_storage: 'denied'});
  }
}

// VisitorQueue identifies visiting companies, so it only loads after consent.
function loadVisitorQueue() {
  if (document.getElementById('odsl-visitorqueue')) return;
  const s = document.createElement('script');
  s.id = 'odsl-visitorqueue';
  s.src = '/js/visitorqueue.js';
  document.body.appendChild(s);
}

function hasConsented() {
  return /(?:^|; )odsl_consent=true/.test(document.cookie);
}

const buttonStyle = {
  background: '#ffffff',
  color: '#353535',
  fontSize: '14px',
  borderRadius: '4px',
  padding: '8px 18px',
  margin: '10px',
};

export default function Root({children}) {
  React.useEffect(() => {
    // Returning visitor who already accepted: load the consented-only scripts.
    if (hasConsented()) loadVisitorQueue();
  }, []);

  return (
    <>
      {children}
      <CookieConsent
        location="bottom"
        cookieName={CONSENT_COOKIE}
        expires={180}
        enableDeclineButton
        flipButtons
        buttonText="Accept analytics cookies"
        declineButtonText="Reject"
        buttonStyle={buttonStyle}
        declineButtonStyle={buttonStyle}
        style={{background: '#353535', alignItems: 'center', zIndex: 10000}}
        onAccept={grantAnalytics}
        onDecline={denyAnalytics}>
        We'd like to use analytics cookies to understand how our site is used
        and improve it. They are only set if you accept. See our{' '}
        <a href="/legal/Cookie-Policy" style={{color: '#ffffff', textDecoration: 'underline'}}>
          cookie policy
        </a>{' '}
        for details.
      </CookieConsent>
    </>
  );
}
