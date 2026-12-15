// Navigation and page interactions for Bendemen City Soccer.
(function () {
  var menuButton = document.querySelector('.menu-toggle');
  var navigation = document.querySelector('.primary-nav');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', function () {
      var isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Menu openen' : 'Menu sluiten');
      navigation.classList.toggle('open', !isOpen);
    });

    navigation.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Menu openen');
        navigation.classList.remove('open');
      });
    });
  }

  var year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('.faq-list details').forEach(function (detail) {
    detail.addEventListener('toggle', function () {
      if (!detail.open) return;
      document.querySelectorAll('.faq-list details').forEach(function (other) {
        if (other !== detail) other.open = false;
      });
    });
  });

  // Signup form
  var signup = document.querySelector('#signup-form');
  if (signup) {
    var feedback = document.querySelector('#form-feedback');
    var submitButton = signup.querySelector('button[type="submit"]');
    signup.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (!signup.reportValidity()) return;
      if (signup.querySelector('[name="_honey"]').value) return;
      var originalButtonText = submitButton.innerHTML;
      submitButton.disabled = true;
      submitButton.textContent = 'Verzenden…';
      feedback.textContent = 'Je aanmelding wordt veilig verzonden. Een moment geduld…';
      try {
        var response = await fetch('https://formsubmit.co/ajax/info@bendemen.nl', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(signup).entries()))
        });
        var result = await response.json();
        if (!response.ok || (result.success !== true && result.success !== 'true')) {
          throw new Error(result.message || 'De verzending is niet gelukt.');
        }
        feedback.textContent = 'Bedankt! Je aanmelding is verzonden. We nemen zo snel mogelijk contact met je op.';
        signup.reset();
      } catch (error) {
        feedback.textContent = 'Verzenden is helaas niet gelukt. Controleer je internetverbinding en probeer het opnieuw. Blijft dit gebeuren? Mail dan rechtstreeks naar info@bendemen.nl.';
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
      }
    });
  }

  // Google Consent Mode: deny optional storage until the visitor grants analytics consent.
  var cookieNotice = document.querySelector('#cookie-notice');
  var acceptAnalytics = document.querySelector('#cookie-accept');
  var rejectAnalytics = document.querySelector('#cookie-reject');
  var cookieStorageKey = 'bendemen-city-soccer-consent-v1';

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted'
  });

  // Load the GTM container so Google's installation checker can detect it.
  // Optional analytics/ad tags remain blocked by the consent defaults above.
  function loadGoogleTagManager() {
    if (window.googleTagManagerLoaded) return;
    window.googleTagManagerLoaded = true;
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var tagManagerScript = document.createElement('script');
    tagManagerScript.async = true;
    tagManagerScript.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5SWXHTKK';
    document.head.appendChild(tagManagerScript);
  }

  function saveConsent(choice) {
    try { localStorage.setItem(cookieStorageKey, choice); } catch (error) {}
    if (cookieNotice) cookieNotice.hidden = true;
    if (choice === 'analytics') {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted'
      });
    } else {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  }

  function openCookieNotice() {
    if (!cookieNotice) return;
    cookieNotice.hidden = false;
    if (acceptAnalytics) acceptAnalytics.focus();
  }

  var storedConsent = null;
  try { storedConsent = localStorage.getItem(cookieStorageKey); } catch (error) {}
  if (storedConsent === 'analytics') {
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
  } else if (storedConsent !== 'necessary') {
    openCookieNotice();
  }

  // Load GTM after setting the default consent state.
  loadGoogleTagManager();

  if (acceptAnalytics) acceptAnalytics.addEventListener('click', function () { saveConsent('analytics'); });
  if (rejectAnalytics) rejectAnalytics.addEventListener('click', function () { saveConsent('necessary'); });
  var cookieSettings = document.querySelector('[data-open-cookie-settings]');
  if (cookieSettings) cookieSettings.addEventListener('click', openCookieNotice);

  // Clean URLs point to sections on this single-page site.
  var routes = {
    '/': 'home',
    '/main': 'main',
    '/over': 'over',
    '/samen': 'samen',
    '/vragen': 'vragen',
    '/aanmelden': 'aanmelden'
  };
  var sectionRoutes = {
    home: '/',
    main: '/main',
    over: '/over',
    samen: '/samen',
    vragen: '/vragen',
    aanmelden: '/aanmelden'
  };

  function normalizedPath(path) {
    var clean = path.replace(/\/+$/, '') || '/';
    return Object.prototype.hasOwnProperty.call(routes, clean) ? clean : '/';
  }

  function scrollToPath(path, behavior) {
    var id = routes[normalizedPath(path)];
    var target = document.getElementById(id);
    if (!target) return;
    var header = document.querySelector('.site-header');
    var offset = header ? header.offsetHeight : 0;
    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo(0, Math.max(0, top));
  }

  function restoreRoute() {
    scrollToPath(window.location.pathname, 'auto');
    window.requestAnimationFrame(function () {
      scrollToPath(window.location.pathname, 'auto');
    });
    window.setTimeout(function () {
      scrollToPath(window.location.pathname, 'auto');
    }, 500);
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[data-scroll-target]');
    if (!link) return;
    var section = link.getAttribute('data-scroll-target');
    if (!Object.prototype.hasOwnProperty.call(sectionRoutes, section)) return;
    event.preventDefault();
    var path = sectionRoutes[section];
    if (window.location.pathname !== path) window.history.pushState({}, '', path);
    var target = document.getElementById(section);
    if (target) {
      var header = document.querySelector('.site-header');
      var offset = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  });

  window.addEventListener('popstate', restoreRoute);
  window.addEventListener('pageshow', restoreRoute);
  window.addEventListener('load', restoreRoute);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', restoreRoute);
  } else {
    restoreRoute();
  }
})();
