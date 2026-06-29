(function() {
  function initZoneJourneys() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-zone-tab]'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('[data-zone-panel]'));

    if (!tabs.length || !panels.length) {
      return;
    }

    function buildAllJourneys() {
      var allGrid = document.querySelector('[data-all-journeys]');
      if (!allGrid || allGrid.children.length) {
        return;
      }

      panels.forEach(function(panel) {
        if (panel.getAttribute('data-zone-panel') === 'all') {
          return;
        }

        var zoneName = panel.querySelector('.zone-panel-heading h3');
        var cards = Array.prototype.slice.call(panel.querySelectorAll('.zone-destination-card'));
        cards.forEach(function(card) {
          var clone = card.cloneNode(true);
          clone.classList.add('zone-all-card');
          clone.setAttribute('data-zone-name', zoneName ? zoneName.textContent.trim() : '');
          allGrid.appendChild(clone);
        });
      });
    }

    function activateZone(zone) {
      tabs.forEach(function(tab) {
        var isActive = tab.getAttribute('data-zone-tab') === zone;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      panels.forEach(function(panel) {
        var isActive = panel.getAttribute('data-zone-panel') === zone;
        panel.classList.toggle('active', isActive);

        if (isActive) {
          var slider = panel.querySelector('[data-zone-slider]');
          if (slider) {
            slider.scrollTo({ left: 0, behavior: 'smooth' });
          }
        }
      });
    }

    buildAllJourneys();

    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        activateZone(tab.getAttribute('data-zone-tab'));
      });
    });

    panels.forEach(function(panel) {
      panel.addEventListener('click', function(event) {
        var button = event.target.closest('[data-zone-prev], [data-zone-next]');
        if (!button) {
          return;
        }

        var slider = panel.querySelector('[data-zone-slider]');
        if (!slider) {
          return;
        }

        var direction = button.hasAttribute('data-zone-next') ? 1 : -1;
        var distance = Math.max(260, slider.clientWidth * 0.86);
        slider.scrollBy({ left: direction * distance, behavior: 'smooth' });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initZoneJourneys);
  } else {
    initZoneJourneys();
  }
})();
