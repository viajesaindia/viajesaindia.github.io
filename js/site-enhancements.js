(function() {
  'use strict';

  function ready(callback) {
    if (document.readyState !== 'loading') {
      callback();
      return;
    }
    document.addEventListener('DOMContentLoaded', callback);
  }

  function encode(value) {
    return encodeURIComponent(value || '');
  }

  function dismissLoader() {
    ['#overlayer', '.loader'].forEach(function(selector) {
      document.querySelectorAll(selector).forEach(function(node) {
        node.style.display = 'none';
        node.setAttribute('aria-hidden', 'true');
      });
    });
  }

  function addTourInquiryButtons() {
    document.querySelectorAll('.media-1').forEach(function(card) {
      if (card.querySelector('.tour-inquiry-link')) {
        return;
      }

      var titleLink = card.querySelector('h3 a');
      if (!titleLink) {
        return;
      }

      var title = titleLink.textContent.trim();
      var link = document.createElement('a');
      link.className = 'tour-inquiry-link';
      link.href = 'contact.html?tour=' + encode(title);
      link.textContent = 'Ask for this journey';
      card.querySelector('.media-copy').appendChild(link);
    });
  }

  function buildMegaMenu() {
    var menus = document.querySelectorAll('.site-navigation > .site-menu');
    menus.forEach(function(menu) {
      if (menu.querySelector('.mega-menu-item')) {
        return;
      }

      var item = document.createElement('li');
      item.className = 'mega-menu-item';
      item.innerHTML = [
        '<a href="services.html">Plan Your Trip</a>',
        '<div class="mega-menu-panel">',
        '<div class="mega-menu-column"><span>Journeys</span><a href="triangulo-de-oro.html">Golden Triangle</a><a href="varanasi-triangulo-de-oro.html">Varanasi + Golden Triangle</a><a href="rajasthan-taj-tiger-varanasi.html">Rajasthan Grand Circuit</a></div>',
        '<div class="mega-menu-column"><span>Regions</span><a href="cachemira-leh-ladakh.html">Kashmir and Ladakh</a><a href="sur-de-india.html">Kerala and South India</a><a href="spiti-valley-tour.html">Spiti Valley</a></div>',
        '<div class="mega-menu-column mega-menu-feature"><span>Start here</span><p>Not sure what fits? Use the journey matcher or send a quick brief.</p><a href="contact.html" class="mega-menu-cta">Request a proposal</a></div>',
        '</div>'
      ].join('');

      var contactItem = Array.prototype.find.call(menu.children, function(child) {
        return child.textContent.trim().toLowerCase().indexOf('contact') !== -1 || child.textContent.trim().toLowerCase().indexOf('contacto') !== -1;
      });

      if (contactItem) {
        menu.insertBefore(item, contactItem);
      } else {
        menu.appendChild(item);
      }
    });
  }

  function prefillContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) {
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var tour = params.get('tour') || params.get('tour_interest');
    var dates = params.get('travel_dates');
    var travelers = params.get('travelers');
    var message = params.get('message');

    if (dates && form.querySelector('#travel_month')) {
      form.querySelector('#travel_month').value = dates;
    }

    if (travelers && form.querySelector('#travelers')) {
      form.querySelector('#travelers').value = travelers.replace(/\D/g, '') || travelers;
    }

    if (form.querySelector('#message') && !form.querySelector('#message').value) {
      form.querySelector('#message').value = message || (tour ? 'I am interested in ' + tour + '. Please send me a tailored itinerary and estimated route plan.' : '');
    }
  }

  function setupJourneyQuiz() {
    var quiz = document.querySelector('[data-journey-quiz]');
    if (!quiz) {
      return;
    }

    var result = quiz.querySelector('[data-quiz-result]');
    var resultTitle = quiz.querySelector('[data-quiz-title]');
    var resultCopy = quiz.querySelector('[data-quiz-copy]');
    var resultLink = quiz.querySelector('[data-quiz-link]');

    var recommendations = {
      first: ['Golden Triangle', 'Start with Delhi, Agra and Jaipur for a polished first India route.', 'triangulo-de-oro.html'],
      sacred: ['Sacred Varanasi with Golden Triangle', 'Add Varanasi for rituals, Ganges atmosphere and deeper spiritual context.', 'varanasi-triangulo-de-oro.html'],
      mountains: ['Kashmir and Leh Ladakh', 'Choose high-altitude landscapes, monasteries and cooler summer air.', 'cachemira-leh-ladakh.html'],
      south: ['South India and Kerala', 'Go softer with tea country, backwaters and tropical regional culture.', 'sur-de-india.html'],
      family: ['Tailor-made private India', 'A flexible private route lets us balance comfort, transfers and family pace.', 'contact.html?tour=Tailor-made%20private%20India']
    };

    quiz.querySelectorAll('[data-quiz-choice]').forEach(function(button) {
      button.addEventListener('click', function() {
        var data = recommendations[button.getAttribute('data-quiz-choice')];
        if (!data) {
          return;
        }
        resultTitle.textContent = data[0];
        resultCopy.textContent = data[1];
        resultLink.href = data[2];
        result.hidden = false;
      });
    });
  }

  function enhanceMobileMenu() {
    var target = document.querySelector('.site-mobile-menu-body');
    if (!target || target.querySelector('.mobile-action-panel')) {
      return;
    }

    var panel = document.createElement('div');
    panel.className = 'mobile-action-panel';
    panel.innerHTML = [
      '<a href="contact.html" class="btn btn-primary btn-block mobile-action-button">Plan my trip</a>',
      '<a href="https://wa.me/919459961200?text=Hello%2C%20I%20would%20like%20to%20plan%20a%20trip%20to%20India." target="_blank" rel="noopener" class="mobile-whatsapp-link">WhatsApp support</a>',
      '<span>Manual language selector is available on the page.</span>'
    ].join('');

    setTimeout(function() {
      target.appendChild(panel);
    }, 1200);
  }

  function sanitizeMobileMenu() {
    var target = document.querySelector('.site-mobile-menu-body');
    if (!target) {
      return;
    }

    function cleanup() {
      target.querySelectorAll('.mega-menu-item, .mega-menu-panel').forEach(function(node) {
        node.remove();
      });
    }

    cleanup();

    if (!target.__mobileMenuObserver && 'MutationObserver' in window) {
      var observer = new MutationObserver(cleanup);
      observer.observe(target, { childList: true, subtree: true });
      target.__mobileMenuObserver = observer;
    }
  }

  function setupImageFadeIn() {
    document.querySelectorAll('img').forEach(function(img) {
      img.classList.add('image-fade');
      if (img.complete) {
        img.classList.add('is-loaded');
        return;
      }
      img.addEventListener('load', function() {
        img.classList.add('is-loaded');
      });
    });
  }

  function setupScrollExperience() {
    if (document.body.classList.contains('scroll-experience-ready')) {
      return;
    }

    document.body.classList.add('scroll-experience-ready');

    if (!document.querySelector('.scroll-progress-bar')) {
      var progress = document.createElement('div');
      progress.className = 'scroll-progress-bar';
      progress.setAttribute('aria-hidden', 'true');
      document.body.appendChild(progress);
    }

    var revealSelectors = [
      '.section',
      '.untree_co-section',
      '.site-section',
      '.tour-detail-section',
      '.tour-card',
      '.media-1',
      '.service',
      '.process-card',
      '.testimonial-card',
      '.template-extra-card',
      '.destination-detail-card',
      '.destination-info-card',
      '.destination-gallery-grid',
      '.journey-panel',
      '.trust-band',
      '.stat-card',
      '.contact-card',
      '.form-card',
      '.hero-inner .intro-wrap'
    ].join(',');

    var revealItems = Array.prototype.slice.call(document.querySelectorAll(revealSelectors));

    revealItems.forEach(function(item, index) {
      if (item.closest('.site-mobile-menu') || item.classList.contains('scroll-reveal')) {
        return;
      }
      item.classList.add('scroll-reveal');
      item.style.setProperty('--reveal-delay', Math.min(index % 6, 5) * 70 + 'ms');
    });

    if (window.innerWidth < 768) {
      revealItems.forEach(function(item) {
        item.classList.add('is-visible');
      });
      document.querySelectorAll('[data-aos]').forEach(function(item) {
        item.classList.add('aos-animate');
      });
      return;
    }

    document.querySelectorAll('.row').forEach(function(row) {
      var cards = row.querySelectorAll('.media-1, .service, .process-card, .testimonial-card, .template-extra-card, .tour-card, .destination-info-card, .stat-card');
      cards.forEach(function(card, index) {
        card.style.setProperty('--reveal-delay', Math.min(index, 5) * 90 + 'ms');
      });
    });

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach(function(item) {
        item.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.14,
      rootMargin: '0px 0px -9% 0px'
    });

    revealItems.forEach(function(item) {
      observer.observe(item);
    });

    var ticking = false;
    var progressBar = document.querySelector('.scroll-progress-bar');
    var parallaxTargets = Array.prototype.slice.call(document.querySelectorAll('.hero-visual-shell, .hero .slides, .tour-hero-bg, .destination-hero-media')).slice(0, 4);

    function updateScrollEffects() {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var percentage = Math.min(1, scrollTop / maxScroll);

      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + percentage + ')';
      }

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerWidth > 767) {
        parallaxTargets.forEach(function(target, index) {
          var rect = target.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            var drift = (window.innerHeight / 2 - rect.top) * (0.012 + index * 0.003);
            target.style.setProperty('--scroll-drift', drift.toFixed(2) + 'px');
          }
        });
      }

      ticking = false;
    }

    window.addEventListener('scroll', function() {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    }, { passive: true });

    updateScrollEffects();
  }

  function buildTourTemplateExtras() {
    var detail = document.querySelector('.tour-detail-section');
    var title = document.querySelector('.hero h1');
    if (!detail || !title || detail.querySelector('.tour-template-extras')) {
      return;
    }

    document.body.classList.add('tour-template-page');

    var tourName = title.textContent.trim();
    var metaItems = Array.prototype.map.call(document.querySelectorAll('.tour-hero-meta span'), function(item) {
      return item.textContent.trim();
    });
    var duration = metaItems[0] || 'Custom duration';
    var style = metaItems[1] || 'Private route';
    var season = tourName.toLowerCase().indexOf('ladakh') !== -1 || tourName.toLowerCase().indexOf('spiti') !== -1 ? 'Best in summer' : 'Best Oct-Mar';

    var existingSidebar = detail.querySelector('.tour-cta-box');
    if (existingSidebar) {
      existingSidebar.classList.add('sticky-booking-card');
      existingSidebar.querySelectorAll('a[href="contact.html"]').forEach(function(link) {
        link.href = 'contact.html?tour=' + encode(tourName);
      });
      if (!existingSidebar.querySelector('.template-sidebar-list')) {
        existingSidebar.insertAdjacentHTML('afterbegin', [
          '<div class="template-sidebar-list">',
          '<span><strong>Duration</strong>' + duration + '</span>',
          '<span><strong>Best season</strong>' + season + '</span>',
          '<span><strong>Travel style</strong>' + style + '</span>',
          '</div>'
        ].join(''));
      }
      if (!existingSidebar.querySelector('.itinerary-print-button')) {
        existingSidebar.insertAdjacentHTML('beforeend', '<button type="button" class="btn btn-light itinerary-print-button">Download sample itinerary</button>');
      }
    } else {
      detail.querySelectorAll('a[href="contact.html"]').forEach(function(link) {
        link.href = 'contact.html?tour=' + encode(tourName);
      });
      detail.querySelector('.container').insertAdjacentHTML('beforeend', [
        '<div class="sticky-booking-card generated-booking-card">',
        '<h3>Plan this journey</h3>',
        '<div class="template-sidebar-list">',
        '<span><strong>Duration</strong>' + duration + '</span>',
        '<span><strong>Best season</strong>' + season + '</span>',
        '<span><strong>Travel style</strong>' + style + '</span>',
        '</div>',
        '<a href="contact.html?tour=' + encode(tourName) + '" class="btn btn-primary btn-block">Request itinerary</a>',
        '<button type="button" class="btn btn-outline-primary itinerary-print-button">Download sample itinerary</button>',
        '</div>'
      ].join(''));
    }

    detail.insertAdjacentHTML('afterend', [
      '<div class="tour-template-extras">',
      '<div class="container">',
      '<div class="row">',
      '<div class="col-lg-4 mb-4"><div class="template-extra-card"><span>Budget guide</span><h3>Comfort</h3><p>Smart hotels, private car, clean pacing and essential guided visits.</p></div></div>',
      '<div class="col-lg-4 mb-4"><div class="template-extra-card"><span>Budget guide</span><h3>Boutique / Heritage</h3><p>Character stays, stronger guiding and more curated experiences.</p></div></div>',
      '<div class="col-lg-4 mb-4"><div class="template-extra-card"><span>Budget guide</span><h3>Luxury private</h3><p>Premium hotels, seamless logistics and high-touch custom support.</p></div></div>',
      '</div>',
      '<div class="tour-testimonial-strip">',
      '<div><strong>Travel confidence</strong><p>“The plan felt clear before we arrived, and the local support made India much easier to enjoy.”</p><span>International traveller feedback</span></div>',
      '<div><strong>Better pacing</strong><p>“The route avoided the rushed feeling we were worried about.”</p><span>Private culture route</span></div>',
      '<div><strong>Personal design</strong><p>“It felt built around our style, not copied from a generic package.”</p><span>Tailor-made India</span></div>',
      '</div>',
      '<div class="tour-faq-mini">',
      '<h2>Before you request this route</h2>',
      '<div class="row">',
      '<div class="col-md-4"><h3>Can it be customised?</h3><p>Yes. We adjust hotels, pace, transfers, extensions and guiding around your dates.</p></div>',
      '<div class="col-md-4"><h3>Is it private?</h3><p>Most journeys can be arranged privately with driver, local support and selected guides.</p></div>',
      '<div class="col-md-4"><h3>How do I start?</h3><p>Send dates, number of travellers and preferred style. We reply with the best route logic.</p></div>',
      '</div>',
      '</div>',
      '</div>',
      '</div>'
    ].join(''));
  }

  function setupPrintButtons() {
    document.addEventListener('click', function(event) {
      if (!event.target.closest('.itinerary-print-button')) {
        return;
      }
      event.preventDefault();
      window.print();
    });
  }

  function loadAnalytics() {
    var id = window.SITE_CONFIG && window.SITE_CONFIG.gaMeasurementId;
    if (!id || id === 'REPLACE_WITH_GA_MEASUREMENT_ID' || document.querySelector('script[data-ga-loader]')) {
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', id);

    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    script.setAttribute('data-ga-loader', 'true');
    document.head.appendChild(script);
  }

  ready(function() {
    dismissLoader();
    buildMegaMenu();
    sanitizeMobileMenu();
    addTourInquiryButtons();
    prefillContactForm();
    setupJourneyQuiz();
    enhanceMobileMenu();
    setupImageFadeIn();
    buildTourTemplateExtras();
    setupScrollExperience();
    setupPrintButtons();
    loadAnalytics();
  });

  window.addEventListener('load', dismissLoader);
})();
