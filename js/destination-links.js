(function() {
  function initDestinationLinks() {
    var utils = window.ViajesDestinationUtils;
    if (!utils) {
      return;
    }

    Array.prototype.slice.call(document.querySelectorAll('.zone-destination-card')).forEach(function(card) {
      var title = card.querySelector('h4');
      var link = card.querySelector('a');
      if (!title || !link) {
        return;
      }

      var name = title.textContent.trim();
      var slug = utils.slugify(name);
      link.href = 'destination.html?place=' + encodeURIComponent(slug);
      link.textContent = 'Explore details';
      card.setAttribute('data-destination-slug', slug);
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'link');
      card.setAttribute('aria-label', 'Explore details for ' + name);
    });

    document.addEventListener('click', function(event) {
      var card = event.target.closest('.zone-destination-card[data-destination-slug]');
      if (!card || event.target.closest('a')) {
        return;
      }
      window.location.href = 'destination.html?place=' + encodeURIComponent(card.getAttribute('data-destination-slug'));
    });

    document.addEventListener('keydown', function(event) {
      if (event.key !== 'Enter') {
        return;
      }
      var card = event.target.closest('.zone-destination-card[data-destination-slug]');
      if (!card) {
        return;
      }
      window.location.href = 'destination.html?place=' + encodeURIComponent(card.getAttribute('data-destination-slug'));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDestinationLinks);
  } else {
    initDestinationLinks();
  }
})();
