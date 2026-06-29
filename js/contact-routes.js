(function() {
  function routeFromQuery() {
    var params = new URLSearchParams(window.location.search);
    return (params.get('tour') || params.get('tour_interest') || '').split(',').map(function(route) {
      return route.trim();
    }).filter(Boolean);
  }

  function normalizeRoute(route) {
    return route.toLowerCase().replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  }

  function initRoutePicker() {
    var container = document.querySelector('[data-contact-route-picker]');
    var hidden = document.querySelector('[data-contact-route-value]');
    var summary = document.querySelector('[data-selected-journey-summary]');
    var summaryName = document.querySelector('[data-selected-journey-name]');
    if (!container || !hidden || !window.ViajesDestinations) {
      return;
    }

    var queryRoutes = routeFromQuery();
    var selectedFromQuery = queryRoutes.map(normalizeRoute);
    var availableRoutes = window.ViajesDestinations.map(function(destination) {
      return normalizeRoute(destination.name);
    });

    window.ViajesDestinations.forEach(function(destination) {
      var label = document.createElement('label');
      var input = document.createElement('input');
      var span = document.createElement('span');
      input.type = 'checkbox';
      input.value = destination.name;
      input.setAttribute('data-contact-route-option', '');
      input.checked = selectedFromQuery.indexOf(normalizeRoute(destination.name)) !== -1;
      span.textContent = destination.name;
      label.appendChild(input);
      label.appendChild(span);
      container.appendChild(label);
    });

    function syncRoutes() {
      var selected = Array.prototype.slice.call(container.querySelectorAll('[data-contact-route-option]:checked'))
        .map(function(input) { return input.value; });
      queryRoutes.forEach(function(route) {
        if (availableRoutes.indexOf(normalizeRoute(route)) === -1 && !selected.some(function(item) { return normalizeRoute(item) === normalizeRoute(route); })) {
          selected.push(route);
        }
      });
      hidden.value = selected.join(', ');

      if (summary && summaryName) {
        summary.hidden = selected.length === 0;
        summaryName.textContent = selected.join(', ');
      }
    }

    container.addEventListener('change', syncRoutes);
    syncRoutes();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRoutePicker);
  } else {
    initRoutePicker();
  }
})();
