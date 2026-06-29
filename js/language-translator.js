(function() {
  'use strict';

  var languages = [
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Espa\u00f1ol' },
    { code: 'fr', label: 'Fran\u00e7ais' },
    { code: 'de', label: 'Deutsch' },
    { code: 'it', label: 'Italiano' },
    { code: 'pt', label: 'Portugu\u00eas' },
    { code: 'hi', label: '\u0939\u093f\u0928\u094d\u0926\u0940' },
    { code: 'ar', label: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629' },
    { code: 'ja', label: '\u65e5\u672c\u8a9e' },
    { code: 'zh-CN', label: '\u4e2d\u6587' }
  ];
  var googleTranslateReady = false;
  var googleTranslateLoading = false;
  var pendingLanguageCode = '';

  function setCookie(name, value) {
    var maxAge = 60 * 60 * 24 * 365;
    document.cookie = name + '=' + value + ';path=/;max-age=' + maxAge;
    document.cookie = name + '=' + value + ';path=/;domain=.' + location.hostname + ';max-age=' + maxAge;
  }

  function readCookie(name) {
    return document.cookie.split(';').map(function(cookie) {
      return cookie.trim();
    }).reduce(function(value, cookie) {
      if (value) {
        return value;
      }
      return cookie.indexOf(name + '=') === 0 ? cookie.substring(name.length + 1) : '';
    }, '');
  }

  function currentLanguage() {
    var cookie = readCookie('googtrans');
    if (!cookie) {
      return 'en';
    }
    var parts = cookie.split('/');
    return parts[2] || 'en';
  }

  function forceVisibleContent() {
    document.querySelectorAll('.scroll-reveal').forEach(function(node) {
      node.classList.add('is-visible');
    });

    document.querySelectorAll('[data-aos]').forEach(function(node) {
      node.classList.add('aos-animate');
    });

    if (window.AOS && typeof window.AOS.refreshHard === 'function') {
      window.AOS.refreshHard();
    } else if (window.AOS && typeof window.AOS.refresh === 'function') {
      window.AOS.refresh();
    }
  }

  function cleanupTranslateChrome() {
    var isTranslated = currentLanguage() !== 'en';
    document.body.classList.toggle('translate-active', isTranslated);

    document.documentElement.style.top = '0px';
    document.documentElement.style.marginTop = '0px';
    document.body.style.top = '0px';
    document.body.style.marginTop = '0px';

    [
      '.goog-te-banner-frame',
      '.goog-te-banner-frame.skiptranslate',
      'iframe.goog-te-banner-frame',
      'iframe.skiptranslate',
      'body > .skiptranslate',
      '.goog-te-balloon-frame',
      '#goog-gt-tt'
    ].forEach(function(selector) {
      document.querySelectorAll(selector).forEach(function(node) {
        node.style.display = 'none';
        node.setAttribute('aria-hidden', 'true');
      });
    });

    if (isTranslated) {
      forceVisibleContent();
    }
  }

  function applyLanguage(code) {
    var value = '/en/' + code;
    var combo = document.querySelector('.goog-te-combo');

    setCookie('googtrans', value);
    localStorage.setItem('preferredLanguage', code);

    if (combo) {
      combo.value = code;
      combo.dispatchEvent(new Event('change'));
      setTimeout(cleanupTranslateChrome, 250);
      setTimeout(cleanupTranslateChrome, 900);
      return;
    }

    pendingLanguageCode = code;
    ensureGoogleTranslateLoaded();
  }

  function buildWidget() {
    if (document.querySelector('.language-switcher')) {
      return;
    }

    var widget = document.createElement('div');
    widget.className = 'language-switcher';
    widget.innerHTML = [
      '<button type="button" class="language-toggle" aria-label="Translate page" aria-expanded="false" aria-controls="language-panel" title="Translate page">',
      '<span class="language-icon">Aa</span>',
      '<span class="language-label">Translate</span>',
      '</button>',
      '<div class="language-panel" id="language-panel" hidden>',
      '<label for="site-language-select">Choose language</label>',
      '<select id="site-language-select" class="language-select"></select>',
      '<p>Translations are automatic, so some words may vary.</p>',
      '</div>',
      '<div id="google_translate_element" aria-hidden="true"></div>'
    ].join('');

    document.body.appendChild(widget);

    var toggle = widget.querySelector('.language-toggle');
    var panel = widget.querySelector('.language-panel');
    var select = widget.querySelector('.language-select');
    var activeLanguage = localStorage.getItem('preferredLanguage') || currentLanguage();

    languages.forEach(function(language) {
      var option = document.createElement('option');
      option.value = language.code;
      option.textContent = language.label;
      select.appendChild(option);
    });

    select.value = activeLanguage;

    toggle.addEventListener('click', function() {
      var isOpen = !panel.hidden;
      panel.hidden = isOpen;
      toggle.setAttribute('aria-expanded', String(!isOpen));
      if (!isOpen) {
        ensureGoogleTranslateLoaded();
      }
    });

    select.addEventListener('change', function(event) {
      applyLanguage(event.target.value);
    });

    document.addEventListener('click', function(event) {
      if (!widget.contains(event.target)) {
        panel.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  window.googleTranslateElementInit = function() {
    if (!window.google || !google.translate) {
      return;
    }

    googleTranslateReady = true;
    googleTranslateLoading = false;

    new google.translate.TranslateElement({
      pageLanguage: 'en',
      includedLanguages: languages.map(function(language) {
        return language.code;
      }).join(','),
      autoDisplay: false
    }, 'google_translate_element');

    var requested = pendingLanguageCode || localStorage.getItem('preferredLanguage');
    if (requested && requested !== currentLanguage()) {
      setTimeout(function() {
        applyLanguage(requested);
      }, 500);
    }
  };

  function ensureGoogleTranslateLoaded() {
    if (googleTranslateReady || googleTranslateLoading || document.querySelector('script[data-google-translate]')) {
      return;
    }
    googleTranslateLoading = true;
    var script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    script.setAttribute('data-google-translate', 'true');
    document.body.appendChild(script);
  }

  function stabilizeTranslateUi() {
    cleanupTranslateChrome();
    forceVisibleContent();

    window.addEventListener('load', cleanupTranslateChrome);
    window.addEventListener('pageshow', cleanupTranslateChrome);

    if ('MutationObserver' in window && document.body) {
      var scheduled = false;
      var observer = new MutationObserver(function() {
        if (scheduled) {
          return;
        }
        scheduled = true;
        window.setTimeout(function() {
          scheduled = false;
          cleanupTranslateChrome();
          if (document.body.classList.contains('translate-active')) {
            forceVisibleContent();
          }
        }, 120);
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function() {
    buildWidget();
    stabilizeTranslateUi();
  });
})();
