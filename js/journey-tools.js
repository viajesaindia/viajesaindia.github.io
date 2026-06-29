(function() {
  function normalize(value) {
    return String(value || '').toLowerCase();
  }

  function setupJourneyFilters() {
    var toolbar = document.querySelector('[data-journey-toolbar]');
    if (!toolbar) {
      return;
    }
    var search = toolbar.querySelector('#journey-search');
    var buttons = Array.prototype.slice.call(toolbar.querySelectorAll('[data-filter]'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-journey-card]'));
    var activeFilter = 'all';

    function applyFilters() {
      var query = normalize(search && search.value);
      cards.forEach(function(card) {
        var text = normalize(card.textContent);
        var tags = normalize(card.getAttribute('data-tags'));
        var matchesFilter = activeFilter === 'all' || tags.indexOf(activeFilter) !== -1;
        var matchesSearch = !query || text.indexOf(query) !== -1 || tags.indexOf(query) !== -1;
        card.classList.toggle('is-filtered-out', !(matchesFilter && matchesSearch));
      });
    }

    buttons.forEach(function(button) {
      button.addEventListener('click', function() {
        activeFilter = button.getAttribute('data-filter') || 'all';
        buttons.forEach(function(item) {
          item.classList.toggle('active', item === button);
        });
        applyFilters();
      });
    });

    if (search) {
      search.addEventListener('input', applyFilters);
    }
  }

  function setupItineraryBuilder() {
    var form = document.querySelector('[data-itinerary-builder]');
    if (!form) {
      return;
    }

    var destinationGrid = form.querySelector('[data-builder-destination-grid]');
    if (destinationGrid) {
      var builderDestinations = window.ViajesDestinations || Array.prototype.slice.call(document.querySelectorAll('[data-zone-panel]:not([data-zone-panel="all"]) .zone-destination-card h4'))
        .map(function(title) {
          return { name: title.textContent.trim() };
        });

      destinationGrid.innerHTML = '';
      builderDestinations.forEach(function(destination) {
        var label = document.createElement('label');
        var input = document.createElement('input');
        input.type = 'checkbox';
        input.name = 'builder_destination';
        input.value = destination.name;
        label.appendChild(input);
        label.appendChild(document.createTextNode(' ' + destination.name));
        destinationGrid.appendChild(label);
      });
    }

    form.addEventListener('submit', function(event) {
      event.preventDefault();
      var data = new FormData(form);
      var destinations = Array.prototype.slice.call(form.querySelectorAll('input[name="builder_destination"]:checked'))
        .map(function(input) { return input.value; });
      var nights = data.get('builder_nights') || '';
      var month = data.get('builder_month') || '';
      var travellers = data.get('builder_travellers') || '';
      var message = [
        destinations.length ? 'Destinations: ' + destinations.join(', ') : '',
        nights ? 'Nights: ' + nights : '',
        month ? 'Travel month: ' + month : '',
        travellers ? 'Travellers: ' + travellers : ''
      ].filter(Boolean).join(' | ');
      window.location.href = 'contact.html?tour=' + encodeURIComponent(destinations.join(', ') || 'Custom India route') + '&message=' + encodeURIComponent(message);
    });
  }

  document.addEventListener('DOMContentLoaded', function() {
    setupJourneyFilters();
    setupItineraryBuilder();
  });
})();
