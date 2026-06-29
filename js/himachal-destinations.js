(function() {
  var destinations = {
    bilaspur: {
      name: 'Bilaspur',
      region: 'Lake Country',
      image: 'images/locations/bilaspur.jpg',
      nights: '1 night',
      intro: 'Lower-hill gateway around Govind Sagar with temple stops and practical road links from Punjab or Chandigarh into Himachal.',
      things: ['Govind Sagar lake-side views', 'Temple stops and local markets', 'Comfortable road break before deeper Himachal'],
      reach: 'Best reached by road from Chandigarh, Una or Mandi depending on the route direction.',
      planning: 'Use Bilaspur as a short transit or soft-start stop rather than a rushed sightseeing-heavy destination.'
    },
    chamba: {
      name: 'Chamba',
      region: 'Old Himalayan Culture',
      image: 'images/locations/chamba.jpg',
      nights: '2-3 nights',
      intro: 'Historic temples, Ravi Valley scenery, traditional arts and a strong cultural feel that pairs well with Dalhousie and Bharmour-side routes.',
      things: ['Old town and temple walks', 'Ravi Valley landscapes', 'Traditional craft and heritage stops'],
      reach: 'Usually reached by road from Dalhousie, Pathankot or Kangra side.',
      planning: 'Spring, summer and autumn are comfortable; winters are colder and need slower pacing.'
    },
    dalhousie: {
      name: 'Dalhousie',
      region: 'Colonial Retreat',
      image: 'images/locations/dalhousie.jpg',
      nights: '2-3 nights',
      intro: 'Pine forests, colonial hill-station charm and nearby Khajjiar meadows make this a calm mountain break for couples and families.',
      things: ['Khajjiar meadows', 'Pine forest walks', 'Colonial-era viewpoints and relaxed hill-station time'],
      reach: 'Road access usually comes through Pathankot, Chamba or Kangra.',
      planning: 'Best for slow scenic stays, family breaks and cooler summer weather.'
    },
    dharamshala: {
      name: 'Dharamshala',
      region: 'Culture + Mountains',
      image: 'images/locations/dharamshala.jpg',
      nights: '2-3 nights',
      intro: 'Tibetan culture, monastery atmosphere, Dhauladhar views, McLeod Ganj walks and a spiritual extension with easy cafes and soft hikes.',
      things: ['McLeod Ganj and monastery visits', 'Dhauladhar viewpoints', 'Tea-side drives and cafe time'],
      reach: 'Reach by road from Kangra or Pathankot; Kangra airport can be checked when flight schedules suit.',
      planning: 'Works beautifully with Kangra and Palampur for a culture-and-mountain circuit.'
    },
    hamirpur: {
      name: 'Hamirpur',
      region: 'Local Himachal',
      image: 'images/locations/hamirpur.jpg',
      nights: '1 night',
      intro: 'A less-touristed lower-hill district for local rhythms, temples and practical pauses between Punjab, Una, Mandi and Kangra.',
      things: ['Local markets', 'Temple visits', 'Lower-hill scenery'],
      reach: 'Best used as a road connector or a short cultural stop.',
      planning: 'Warmer and milder than high Himachal, so it works well as a practical route break.'
    },
    kangra: {
      name: 'Kangra',
      region: 'Temple + Tea Region',
      image: 'images/locations/kangra.jpg',
      nights: '2-3 nights',
      intro: 'Fort heritage, temple circuits, tea landscapes and Dhauladhar foothill scenery with strong links to Dharamshala and Palampur.',
      things: ['Kangra Fort', 'Temple circuits', 'Tea-country and valley views'],
      reach: 'Road and air options are possible through the Kangra/Dharamshala region depending on timing.',
      planning: 'Great for cultural depth without extreme altitude.'
    },
    kinnaur: {
      name: 'Kinnaur',
      region: 'Apple Valleys',
      image: 'images/locations/kinnaur.jpg',
      nights: '4-6 nights',
      intro: 'High mountain villages, apple orchards, Sutlej valley drama and a striking transition from soft Himachal to trans-Himalayan terrain.',
      things: ['Kalpa-side viewpoints', 'Sangla-style valley stays', 'Apple orchards and mountain-road scenery'],
      reach: 'Best planned by private road with buffer time for mountain conditions.',
      planning: 'Season and road conditions matter here; avoid rushing the route.'
    },
    kullu: {
      name: 'Kullu',
      region: 'River Valley',
      image: 'images/locations/kullu.jpg',
      nights: '1-2 nights',
      intro: 'A Beas Valley hub for temples, shawl craft, orchards, river scenery and route links between Manali, Kasol and nearby valleys.',
      things: ['Beas Valley drives', 'Temple visits', 'Craft, shawl and orchard stops'],
      reach: 'Reached by road from Mandi or Manali; Bhuntar/Kullu airport can be checked seasonally.',
      planning: 'A useful connector for Manali, Kasol and wider valley routes.'
    },
    lahaulvalley: {
      name: 'Lahaul Valley',
      region: 'Trans-Himalaya',
      image: 'images/locations/lahaul-valley.jpg',
      nights: '2-4 nights',
      intro: 'High valleys, Buddhist culture and dramatic roads beyond Manali, ideal for travellers wanting more remote Himalayan scale.',
      things: ['Atal Tunnel route', 'High-valley landscapes', 'Monasteries and stark mountain scenery'],
      reach: 'Usually accessed from Manali through the Atal Tunnel, season permitting.',
      planning: 'Needs weather-aware planning, warm clothing and flexible timing.'
    },
    manali: {
      name: 'Manali',
      region: 'Valley + Adventure',
      image: 'images/locations/manali.jpg',
      nights: '3-4 nights',
      intro: 'Mountain stays, apple valleys, river scenery, cafes and access toward Solang, Atal Tunnel and highland day trips.',
      things: ['Old Manali and cafe lanes', 'Solang-side excursions', 'River walks and valley drives'],
      reach: 'Road access from Kullu and Mandi is common; Bhuntar air options can be checked seasonally.',
      planning: 'Popular year-round, with heavier crowds during holiday periods.'
    },
    mandi: {
      name: 'Mandi',
      region: 'Temple + Lake Belt',
      image: 'images/locations/mandi.jpg',
      nights: '1-2 nights',
      intro: 'A central Himachal connector known for temple heritage and access toward Rewalsar, Prashar Lake and Kullu-Manali roads.',
      things: ['Temple heritage', 'Prashar Lake side trip', 'Rewalsar and old-town stops'],
      reach: 'Useful between Chandigarh/Shimla side and Kullu-Manali.',
      planning: 'Good for travellers who like temples, lakes and route depth.'
    },
    palampur: {
      name: 'Palampur',
      region: 'Tea Gardens',
      image: 'images/locations/palampur.jpg',
      nights: '2 nights',
      intro: 'Tea estates, Dhauladhar views, art-culture stops and calm countryside stays near Kangra and Dharamshala.',
      things: ['Tea garden walks', 'Dhauladhar views', 'Andretta-style art and countryside stops'],
      reach: 'Best by road from Dharamshala, Kangra or Pathankot side.',
      planning: 'Excellent for slow travel and softer scenery.'
    },
    paontasahib: {
      name: 'Paonta Sahib',
      region: 'Spiritual Stop',
      image: 'images/locations/paonta-sahib.jpg',
      nights: '1 night',
      intro: 'A revered Sikh pilgrimage stop on the Yamuna side, useful for spiritual routes connecting foothills and North India circuits.',
      things: ['Gurudwara visit', 'Yamuna-side setting', 'Foothill route extension'],
      reach: 'Road access works from Dehradun, Nahan or Chandigarh-side routes.',
      planning: 'Respectful dress and calm pacing suit pilgrimage visits.'
    },
    shimla: {
      name: 'Shimla',
      region: 'Capital Hill Station',
      image: 'images/locations/shimla.jpg',
      nights: '2-3 nights',
      intro: 'Colonial-era ridge walks, mall road evenings, forested viewpoints and the Kalka-Shimla heritage railway experience.',
      things: ['The Ridge and Mall Road', 'Christ Church and colonial landmarks', 'Kalka-Shimla heritage railway'],
      reach: 'Reach by road from Chandigarh or by the Kalka-Shimla mountain railway.',
      planning: 'Best for first-time Himachal travellers and families.'
    },
    sirmaur: {
      name: 'Sirmaur',
      region: 'Heritage Foothills',
      image: 'images/locations/sirmaur.jpg',
      nights: '1-3 nights',
      intro: 'A quieter district for temples, Renuka-side nature, forest routes and less crowded low-hill culture.',
      things: ['Renuka Lake side', 'Temple visits', 'Quiet forested roads'],
      reach: 'Often routed through Nahan, Paonta Sahib or Chandigarh-side access.',
      planning: 'Good for a peaceful, off-mainstream extension.'
    },
    solan: {
      name: 'Solan',
      region: 'Easy Foothills',
      image: 'images/locations/solan.jpg',
      nights: '1-2 nights',
      intro: 'A foothill district linked with Kasauli, Chail-side scenery, old cantonment history and easy access from Kalka or Chandigarh.',
      things: ['Kasauli and Chail access', 'Barog-side hill breaks', 'Old cantonment and foothill scenery'],
      reach: 'Reached easily by road or rail-side access from Kalka and Chandigarh.',
      planning: 'Milder than Shimla and useful for short stays.'
    },
    spitivalley: {
      name: 'Spiti Valley',
      region: 'High-Altitude Desert',
      image: 'images/locations/spiti-valley.jpg',
      nights: '6-9 nights',
      intro: 'Remote monasteries, high villages, stark mountain drama and a seasonal route for serious Himalayan travellers.',
      things: ['Key monastery circuit', 'High villages', 'Dramatic roads and photography stops'],
      reach: 'Private road routing with acclimatisation and weather buffers is important.',
      planning: 'Best in the open-road season; not a rushed route.'
    },
    una: {
      name: 'Una',
      region: 'Gateway District',
      image: 'images/locations/una.jpg',
      nights: '1 night',
      intro: 'A practical gateway with temple connections, lower-hill landscapes and route links from Punjab into deeper Himachal.',
      things: ['Gateway road links', 'Temple stops', 'Lower-hill route breaks'],
      reach: 'Useful from Punjab, Chandigarh and Kangra-side road plans.',
      planning: 'Best as a practical connector or short spiritual stop.'
    }
  };

  function slugify(name) {
    return String(name || '')
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '')
      .trim();
  }

  function getSlug() {
    var params = new URLSearchParams(window.location.search);
    var bodySlug = document.body && document.body.getAttribute('data-destination-slug');
    var pathSlug = window.location.pathname.split('/').pop().replace(/\.html$/i, '');
    return slugify(bodySlug || params.get('destination') || params.get('tour') || pathSlug || '');
  }

  function setText(id, text) {
    var element = document.getElementById(id);
    if (element) {
      element.textContent = text;
    }
  }

  function populateList(id, items) {
    var list = document.getElementById(id);
    if (!list) {
      return;
    }
    list.innerHTML = '';
    items.forEach(function(item) {
      var li = document.createElement('li');
      li.textContent = item;
      list.appendChild(li);
    });
  }

  function populateDetailPage() {
    var detailRoot = document.querySelector('[data-himachal-detail]');
    if (!detailRoot) {
      return;
    }

    var slug = getSlug();
    var destination = destinations[slug] || destinations.shimla;
    var related = getRelated(slug);
    var cleanUrl = slug + '.html';
    document.title = destination.name + ' | Himachal Destination | Samrat Tour Asia';
    updateMeta(destination, cleanUrl);
    setText('destination-title', destination.name);
    setText('destination-region', destination.region);
    setText('destination-intro', destination.intro);
    setText('destination-nights', destination.nights);
    setText('destination-reach', destination.reach);
    setText('destination-planning', destination.planning);
    setText('destination-best-time', getBestTime(destination));
    setText('destination-ideal-for', getIdealFor(destination));
    setText('destination-route', getSuggestedRoute(destination));
    populateList('destination-things', destination.things);
    populateList('destination-tips', getTravelTips(destination));
    populateRelated(related);
    addDestinationSchema(destination, slug);

    var image = document.getElementById('destination-image');
    if (image) {
      image.src = destination.image;
      image.alt = destination.name + ' Himachal destination';
    }

    var inquiry = document.getElementById('destination-inquiry');
    if (inquiry) {
      inquiry.href = 'contact.html?tour=' + encodeURIComponent(destination.name + ' Himachal');
    }
  }

  function enhanceCards() {
    document.querySelectorAll('.detailed-destination-card').forEach(function(card) {
      var title = card.querySelector('h3');
      var link = card.querySelector('.tour-inquiry-link');
      if (!title || !link) {
        return;
      }
      var slug = slugify(title.textContent);
      if (!destinations[slug]) {
        return;
      }
      link.href = slug + '.html';
      link.textContent = 'View details';
      card.addEventListener('click', function(event) {
        if (event.target.closest('a')) {
          return;
        }
        window.location.href = link.href;
      });
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'link');
      card.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
          window.location.href = link.href;
        }
      });
    });
  }

  function getBestTime(destination) {
    if (/Spiti|Lahaul|Kinnaur/i.test(destination.name)) {
      return 'May to October is usually more suitable, depending on road openings and weather. Keep buffer days for high-altitude routes.';
    }
    if (/Shimla|Manali|Dalhousie|Dharamshala|Palampur|Kangra/i.test(destination.name)) {
      return 'March to June and September to November are comfortable. Winter can be beautiful but colder, especially in higher towns.';
    }
    return 'October to March is comfortable for lower hills, with spring and post-monsoon months also working well for calm travel.';
  }

  function getIdealFor(destination) {
    if (/Spiti|Lahaul|Kinnaur/i.test(destination.name)) {
      return 'Adventure travellers, photographers, road-trip lovers and guests comfortable with longer mountain drives.';
    }
    if (/Paonta|Kangra|Mandi|Chamba/i.test(destination.name)) {
      return 'Travellers interested in temples, heritage, local culture and quieter regional stops.';
    }
    if (/Palampur|Dalhousie|Shimla|Manali|Dharamshala|Solan/i.test(destination.name)) {
      return 'Families, couples and first-time Himachal travellers who want scenery, comfort and accessible mountain stays.';
    }
    return 'Travellers who want a practical, less crowded Himachal route with local texture.';
  }

  function getSuggestedRoute(destination) {
    var routes = {
      bilaspur: 'Chandigarh -> Bilaspur -> Mandi -> Kullu or Manali',
      chamba: 'Pathankot -> Dalhousie -> Chamba -> Khajjiar or Kangra',
      dalhousie: 'Pathankot -> Dalhousie -> Khajjiar -> Chamba',
      dharamshala: 'Pathankot or Kangra -> Dharamshala -> McLeod Ganj -> Palampur',
      hamirpur: 'Una -> Hamirpur -> Mandi or Kangra',
      kangra: 'Dharamshala -> Kangra Fort -> Palampur -> tea country',
      kinnaur: 'Shimla -> Narkanda side -> Kinnaur valleys -> Kalpa side',
      kullu: 'Mandi -> Kullu -> Manali or Kasol side',
      lahaulvalley: 'Manali -> Atal Tunnel -> Lahaul Valley -> return or continue seasonally',
      manali: 'Chandigarh -> Mandi -> Kullu -> Manali -> Solang or Atal Tunnel side',
      mandi: 'Chandigarh -> Mandi -> Prashar/Rewalsar -> Kullu-Manali',
      palampur: 'Dharamshala -> Kangra -> Palampur -> tea and countryside stays',
      paontasahib: 'Dehradun or Chandigarh -> Paonta Sahib -> Nahan or Sirmaur',
      shimla: 'Chandigarh/Kalka -> Shimla -> Kufri or Narkanda side',
      sirmaur: 'Chandigarh -> Nahan -> Renuka side -> Paonta Sahib',
      solan: 'Kalka/Chandigarh -> Solan -> Kasauli or Chail side -> Shimla',
      spitivalley: 'Shimla/Kinnaur side or Manali side -> Spiti Valley -> monastery circuit',
      una: 'Punjab/Chandigarh -> Una -> Hamirpur or Kangra side'
    };
    return routes[slugify(destination.name)] || 'We shape the route around your arrival city, season, road conditions and preferred pace.';
  }

  function getTravelTips(destination) {
    var tips = [
      'Keep the day-by-day pace realistic because mountain roads take longer than map distances suggest.',
      'Carry a warm layer even in pleasant months; evenings can change quickly in the hills.',
      'Ask us to match hotel style and drive times before confirming the route.'
    ];
    if (/Spiti|Lahaul|Kinnaur/i.test(destination.name)) {
      tips.unshift('Add acclimatisation and weather buffer days for high-altitude sections.');
    }
    return tips;
  }

  function getRelated(slug) {
    var relatedMap = {
      shimla: ['solan', 'mandi', 'kinnaur'],
      solan: ['shimla', 'sirmaur', 'paontasahib'],
      manali: ['kullu', 'lahaulvalley', 'spitivalley'],
      kullu: ['manali', 'mandi', 'lahaulvalley'],
      dharamshala: ['kangra', 'palampur', 'chamba'],
      kangra: ['dharamshala', 'palampur', 'hamirpur'],
      palampur: ['dharamshala', 'kangra', 'chamba'],
      dalhousie: ['chamba', 'kangra', 'dharamshala'],
      chamba: ['dalhousie', 'kangra', 'palampur'],
      kinnaur: ['shimla', 'spitivalley', 'lahaulvalley'],
      spitivalley: ['kinnaur', 'lahaulvalley', 'manali'],
      lahaulvalley: ['manali', 'spitivalley', 'kullu'],
      mandi: ['kullu', 'manali', 'bilaspur'],
      bilaspur: ['mandi', 'una', 'hamirpur'],
      hamirpur: ['una', 'kangra', 'mandi'],
      una: ['hamirpur', 'kangra', 'bilaspur'],
      sirmaur: ['solan', 'paontasahib', 'shimla'],
      paontasahib: ['sirmaur', 'solan', 'una']
    };
    return (relatedMap[slug] || ['shimla', 'manali', 'dharamshala']).map(function(key) {
      return destinations[key];
    }).filter(Boolean);
  }

  function populateRelated(related) {
    var grid = document.getElementById('related-destinations');
    if (!grid) {
      return;
    }
    grid.innerHTML = '';
    related.forEach(function(item) {
      var slug = slugify(item.name);
      var card = document.createElement('a');
      card.className = 'related-destination-card';
      card.href = slug + '.html';
      card.innerHTML = '<img src="' + item.image + '" alt="' + item.name + '">' +
        '<span>' + item.region + '</span>' +
        '<strong>' + item.name + '</strong>';
      grid.appendChild(card);
    });
  }

  function addDestinationSchema(destination, slug) {
    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: destination.name,
      description: destination.intro,
      image: destination.image,
      url: (window.SITE_CONFIG && window.SITE_CONFIG.siteUrl ? window.SITE_CONFIG.siteUrl.replace(/\/$/, '') : window.location.origin) + '/' + cleanUrl
    });
    document.head.appendChild(script);
  }

  function updateMeta(destination, cleanUrl) {
    var base = window.SITE_CONFIG && window.SITE_CONFIG.siteUrl ? window.SITE_CONFIG.siteUrl.replace(/\/$/, '') : window.location.origin;
    var description = destination.name + ' Himachal travel planning: ' + destination.intro;
    var meta = document.querySelector('meta[name="description"]');
    var canonical = document.querySelector('link[rel="canonical"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    meta.content = description;
    canonical.href = base + '/' + cleanUrl;
  }

  window.HIMACHAL_DESTINATIONS = destinations;
  document.addEventListener('DOMContentLoaded', function() {
    enhanceCards();
    populateDetailPage();
  });
})();
