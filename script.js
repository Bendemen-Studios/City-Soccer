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

  // Privacy choices: analytics is loaded only after explicit consent.
  var cookieNotice = document.querySelector('#cookie-notice');
  var acceptAnalytics = document.querySelector('#cookie-accept');
  var rejectAnalytics = document.querySelector('#cookie-reject');
  var cookieStorageKey = 'bendemen-city-soccer-consent-v1';
  // Replace this with the GA4 Measurement ID (format: G-XXXXXXXXXX).
  var googleAnalyticsId = 'G-8TG2PCT05C';

  function loadGoogleAnalytics() {
    if (!/^G-[A-Z0-9]+$/.test(googleAnalyticsId)) return;
    if (window.googleAnalyticsLoaded) return;
    window.googleAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', googleAnalyticsId, { anonymize_ip: true });
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(googleAnalyticsId);
    document.head.appendChild(script);

    // Google Tag Manager is also loaded only after analytics consent.
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var tagManagerScript = document.createElement('script');
    tagManagerScript.async = true;
    tagManagerScript.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5SWXHTKK';
    document.head.appendChild(tagManagerScript);
  }

  function saveConsent(choice) {
    try { localStorage.setItem(cookieStorageKey, choice); } catch (error) {}
    if (cookieNotice) cookieNotice.hidden = true;
    if (choice === 'analytics') loadGoogleAnalytics();
  }

  function openCookieNotice() {
    if (!cookieNotice) return;
    cookieNotice.hidden = false;
    if (acceptAnalytics) acceptAnalytics.focus();
  }

  var storedConsent = null;
  try { storedConsent = localStorage.getItem(cookieStorageKey); } catch (error) {}
  if (storedConsent === 'analytics') loadGoogleAnalytics();
  else if (storedConsent !== 'necessary') openCookieNotice();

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
