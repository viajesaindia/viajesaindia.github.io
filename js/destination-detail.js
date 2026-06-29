(function() {
  var assetVersion = 'v=6';

  function withAssetVersion(src) {
    return src + (src.indexOf('?') === -1 ? '?' : '&') + assetVersion;
  }

  function setText(selector, value) {
    var element = document.querySelector(selector);
    if (element) {
      element.textContent = value || '';
    }
  }

  function setMeta(selector, value) {
    var element = document.querySelector(selector);
    if (element) {
      element.setAttribute('content', value || '');
    }
  }

  function setLink(selector, value) {
    var element = document.querySelector(selector);
    if (element) {
      element.setAttribute('href', value || '');
    }
  }

  function initDestinationDetail() {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('place') || '';
    var utils = window.ViajesDestinationUtils;
    var destination = utils && utils.find(slug);

    if (!destination) {
      destination = (window.ViajesDestinations || [])[0];
    }

    if (!destination) {
      return;
    }

    var destinationUrl = 'https://viajesaindia.in/destination.html?place=' + encodeURIComponent(destination.slug);
    var destinationTitle = destination.name + ' Travel Guide | Places to Visit in India';
    var destinationDescription = destination.name + ' travel guide with places to explore, highlights and private itinerary planning by Samrat Tour Asia. ' + destination.summary;

    document.title = destinationTitle;
    setMeta('meta[name="description"]', destinationDescription);
    setMeta('meta[property="og:title"]', destinationTitle);
    setMeta('meta[property="og:description"]', destinationDescription);
    setMeta('meta[property="og:image"]', 'https://viajesaindia.in/' + destination.image);
    setMeta('meta[property="og:url"]', destinationUrl);
    setLink('link[rel="canonical"]', destinationUrl);

    setText('[data-destination-name]', destination.name);
    setText('[data-destination-region]', destination.region);
    setText('[data-destination-zone]', destination.zoneLabel);
    setText('[data-destination-summary]', destination.summary);
    setText('[data-destination-pace]', destination.pace);

    var hero = document.querySelector('[data-destination-hero]');
    if (hero) {
      hero.style.backgroundImage = 'linear-gradient(rgba(6, 22, 37, 0.52), rgba(6, 22, 37, 0.62)), url("' + withAssetVersion(destination.image) + '")';
    }

    var highlights = document.querySelector('[data-destination-highlights]');
    if (highlights) {
      highlights.innerHTML = '';
      destination.highlights.forEach(function(highlight) {
        var li = document.createElement('li');
        li.textContent = highlight;
        highlights.appendChild(li);
      });
    }

    var explore = document.querySelector('[data-destination-explore]');
    if (explore) {
      explore.innerHTML = '';
      var places = (window.ViajesExploreData || {})[destination.name] || [];
      places.forEach(function(place, index) {
        var article = document.createElement('article');
        article.className = 'destination-explore-card';

        var number = document.createElement('span');
        number.className = 'destination-explore-number';
        number.textContent = String(index + 1).padStart(2, '0');

        var title = document.createElement('h3');
        title.textContent = place.name;

        var description = document.createElement('p');
        description.textContent = place.description;

        article.appendChild(number);
        article.appendChild(title);
        article.appendChild(description);
        explore.appendChild(article);
      });
    }

    var contact = document.querySelector('[data-destination-contact]');
    if (contact) {
      contact.href = 'contact.html?tour=' + encodeURIComponent(destination.name);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDestinationDetail);
  } else {
    initDestinationDetail();
  }
})();
