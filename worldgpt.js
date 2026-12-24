(() => {
  'use strict';

  const byId = id => document.getElementById(id);

  // Keep native controls available without JavaScript and once playback starts.
  const projectFilm = byId('project-film');
  const playFilm = document.querySelector('.hero-play');
  if (projectFilm && playFilm) {
    const badge = playFilm.querySelector('span');
    const filmDuration = badge.textContent;
    const filmLabel = playFilm.getAttribute('aria-label');
    let methodPreview = false;
    projectFilm.controls = false;
    playFilm.hidden = false;
    function showPlayer() {
      const focused = document.activeElement === playFilm;
      methodPreview = false;
      playFilm.hidden = true;
      projectFilm.controls = true;
      if (focused) projectFilm.focus({ preventScroll: true });
    }
    // Old #method bookmarks lead to the first clear frame after the chapter transition.
    function followMethodLink() {
      if (location.hash === '#method') {
        methodPreview = true;
        projectFilm.pause();
        projectFilm.controls = false;
        projectFilm.preload = 'auto';
        projectFilm.currentTime = 61.5;
        badge.textContent = 'Method · 1:01';
        playFilm.setAttribute('aria-label', 'Play the WorldGPT method from 1 minute 1 second');
        playFilm.hidden = false;
      } else if (methodPreview) {
        methodPreview = false;
        projectFilm.preload = 'none';
        projectFilm.load();
        badge.textContent = filmDuration;
        playFilm.setAttribute('aria-label', filmLabel);
      }
    }
    playFilm.addEventListener('click', () => {
      showPlayer();
      projectFilm.play().catch(showPlayer);
    });
    projectFilm.addEventListener('play', showPlayer);
    projectFilm.addEventListener('error', showPlayer);
    window.addEventListener('hashchange', followMethodLink);
    followMethodLink();
  }

  function updatePressed(group, attribute, value) {
    group.querySelectorAll(`[${attribute}]`).forEach(button => {
      button.setAttribute('aria-pressed', String(button.getAttribute(attribute) === value));
    });
  }

  function onButton(group, attribute, select) {
    group.addEventListener('click', event => {
      const button = event.target.closest(`button[${attribute}]`);
      if (button) select(button.getAttribute(attribute));
    });
  }

  const datasetTablist = byId('dataset-tabs');
  const datasetTabs = [...datasetTablist.querySelectorAll('[role="tab"]')];
  const datasetTargets = { '#dataset': 'trajectory', '#dataset-tab-text': 'text' };

  // Keys match the folder prefixes in consistency/dynamic. Object groups follow Figure 4's labels.
  const dynamicSubjects = {
    Cabinets: {
      chinese_cabinet: 'Chinese cabinet',
      chinese_commode: 'Chinese commode',
      drawer_cabinet: 'Drawer cabinet',
      GothicCabinet_01: 'Gothic cabinet',
      painted_wooden_cabinet_02: 'Painted wooden cabinet',
      vintage_cabinet_01: 'Vintage cabinet',
    },
    Storage: {
      metal_tool_chest: 'Metal tool chest',
      metal_toolbox: 'Metal toolbox',
      metal_trash_can: 'Metal trash can',
      steel_frame_shelves_03: 'Steel shelving',
      treasure_chest: 'Treasure chest',
      vintage_suitcase: 'Vintage suitcase',
      wooden_military_crate: 'Wooden military crate',
    },
    Access: {
      ladder_sectioned_01: 'Sectional ladder',
      large_castle_door: 'Castle door',
      large_iron_gate: 'Iron gate',
      wooden_ladder: 'Wooden ladder',
    },
    Equipment: {
      bench_vice_01: 'Bench vise',
      bolt_cutters_01: 'Bolt cutters',
      CashRegister_01: 'Cash register',
      classic_laptop: 'Laptop',
      drill_press_01: 'Drill press',
      electric_stove: 'Electric stove',
      filmstrip_projector_8mm: '8 mm projector',
      football: 'Football',
      garden_sprinkler_01: 'Garden sprinkler',
      overhead_crane: 'Overhead crane',
      security_camera_02: 'Security camera',
      vintage_hand_drill: 'Hand drill',
    },
    Vehicles: {
      covered_car: 'Covered car',
      old_tyre: 'Old tire',
    },
    Furnishings: {
      ceiling_fan: 'Ceiling fan',
      chinese_screen_panels: 'Chinese folding screen',
      desk_lamp_arm_01: 'Adjustable desk lamp',
      metal_office_desk: 'Metal office desk',
      Rockingchair_01: 'Rocking chair',
      vintage_grandfather_clock_01: 'Grandfather clock',
    },
    'Human motion': {
      human_crouch_walk: 'Crouch walk',
      human_dance: 'Dance',
      human_jump: 'Jump',
      human_punch: 'Punch',
      human_push: 'Push',
      human_ranger_getup: 'Get up',
      human_ranger_harvest: 'Harvest',
      human_ranger_plant: 'Plant',
      human_ranger_scratch: 'Scratch',
      human_ranger_slide: 'Slide',
      human_ranger_spell: 'Cast a spell',
      human_ranger_swim: 'Swim',
      human_ranger_throw: 'Throw',
      human_roll: 'Roll',
      human_sprint: 'Sprint',
      human_walk: 'Walk',
    },
  };
  // All other subjects have 45 training pairs and 5 evaluation pairs.
  const dynamicSplitOverrides = { human_ranger_swim: [11, 1], human_sprint: [41, 4] };

  // Each row stores the scene label, training pairs and evaluation pairs.
  const staticScenes = {
    Residential: [
      ["Apartment bedroom", 109, 12],
      ["Attic storage", 155, 17],
      ["Home kitchen dining", 162, 18],
      ["Hotel lobby", 92, 10],
      ["Hotel room", 162, 18],
      ["Living room modern", 81, 9],
      ["Parlor", 119, 13],
      ["Study home office", 14, 2],
    ],
    Commercial: [
      ["Antique shop", 156, 17],
      ["Barbershop", 49, 5],
      ["Grocery shop", 150, 17],
      ["Hardware store", 81, 9],
      ["Laundromat", 15, 2],
      ["Lighthouse store", 128, 14],
      ["Pharmacy", 95, 11],
      ["Post office", 161, 18],
    ],
    Dining: [
      ["Bakery cafe", 131, 14],
      ["Canteen", 158, 18],
      ["Noodle shop", 153, 17],
      ["Pub bar", 115, 13],
      ["Restaurant kitchen", 68, 8],
      ["Tea house", 149, 16],
    ],
    Public: [
      ["Art studio", 162, 18],
      ["Classroom", 153, 17],
      ["Clinic waiting", 162, 18],
      ["Dance studio", 162, 18],
      ["Gothic library", 131, 14],
      ["Gym", 25, 3],
      ["Museum gallery", 27, 3],
      ["Music room", 70, 8],
      ["Science lab", 162, 18],
      ["Modern office", 158, 18],
    ],
    Industrial: [
      ["Auto garage", 81, 9],
      ["Boiler basement", 162, 18],
      ["Carpentry workshop", 149, 16],
      ["Electrical room", 27, 3],
      ["Factory courtyard", 118, 13],
      ["Factory floor", 158, 17],
      ["Tailor workshop", 27, 3],
      ["Workshop", 76, 8],
    ],
    Logistics: [
      ["Loading yard", 27, 3],
      ["Military depot", 154, 17],
      ["Warehouse racks", 143, 16],
    ],
    Outdoor: [
      ["Back alley", 26, 3],
      ["Harbor pier", 118, 13],
      ["Rooftop terrace", 68, 8],
      ["Street", 33, 4],
      ["Street cafe square", 155, 17],
    ],
    Agriculture: [
      ["Courtyard garden", 115, 13],
      ["Farm barn", 115, 13],
      ["Garden shed", 99, 11],
      ["Greenhouse nursery", 116, 13],
    ],
  };

  // Each row identifies a sample_576 scene by its file prefix, display name and train/eval counts.
  // Categories describe the setting of each scene. Grain and white are two views of one clip.
  const textScenes = {
    Retail: {
      color: '#92b9d8',
      scenes: [
        ['0002', 'Hardware stall', 46, 5],
        ['0003', 'Fruit stand', 46, 5],
        ['0101', 'Bookshop', 46, 5],
        ['0106', 'Convenience store', 46, 5],
        ['0107', 'Pharmacy', 46, 5],
        ['0115', 'Produce market', 46, 5],
        ['0134', 'Antique shop', 46, 5],
        ['0136', 'Tool store', 46, 6],
      ],
    },
    Dining: {
      color: '#afabd4',
      scenes: [
        ['0001', 'Noodle shop', 46, 5],
        ['0104', 'Restaurant kitchen', 46, 5],
        ['0105', 'Tea kiosk', 46, 5],
        ['0109', 'Bakery', 46, 5],
        ['0123', 'Coffee cart', 46, 5],
        ['0125', 'Tea room', 46, 5],
        ['0135', 'Bread shop', 47, 5],
        ['0210', 'Wine cellar', 45, 5],
        ['0215', 'Brewery', 45, 5],
      ],
    },
    Services: {
      color: '#83bdb9',
      scenes: [
        ['0004', 'Shoe and key repair', 46, 5],
        ['0100', 'Laundromat', 46, 5],
        ['0108', 'Barbershop', 46, 5],
        ['0110', 'Copy shop', 46, 5],
        ['0114', 'Parcel pickup', 46, 5],
        ['0127', 'Clock repair', 46, 5],
        ['0128', 'Photo studio', 46, 5],
        ['0130', 'Guesthouse', 46, 5],
        ['0139', 'Hair salon', 47, 5],
        ['0220', 'Tire repair', 45, 5],
      ],
    },
    Interiors: {
      color: '#d9b5c5',
      scenes: [
        ['0102', 'Home kitchen', 46, 5],
        ['0103', 'Shared office', 46, 5],
        ['0133', 'Break room', 46, 5],
        ['0239', 'Home entryway', 45, 5],
        ['0240', 'Playroom', 45, 5],
        ['0241', 'Attic storage', 45, 5],
      ],
    },
    Education: {
      color: '#99b6cf',
      scenes: [
        ['0040', 'Classroom', 46, 5],
        ['0129', 'Music classroom', 46, 5],
        ['0131', 'Floristry class', 46, 5],
        ['0132', 'Study room', 46, 5],
        ['0143', 'Elementary school', 46, 6],
        ['0203', 'Measurement lab', 45, 5],
        ['0246', 'Science lab', 45, 5],
      ],
    },
    Leisure: {
      color: '#b6c89f',
      scenes: [
        ['0112', 'Cinema lobby', 46, 5],
        ['0120', 'Photo exhibition', 46, 5],
        ['0121', 'Gym', 46, 5],
        ['0124', 'Sculpture gallery', 46, 5],
        ['0229', 'Courtyard chess', 45, 5],
        ['0235', 'Locker room', 45, 5],
        ['0236', 'Darts room', 45, 5],
        ['0237', 'Retro arcade', 45, 5],
        ['0238', 'Radio club', 45, 5],
      ],
    },
    Public: {
      color: '#a8abd2',
      scenes: [
        ['0113', 'Notice board', 46, 5],
        ['0122', 'Clinic reception', 46, 5],
        ['0142', 'Weather station', 47, 5],
        ['0145', 'Health center', 46, 6],
        ['0231', 'Restroom', 45, 5],
        ['0233', 'Security checkpoint', 45, 5],
        ['0234', 'Polling station', 45, 5],
        ['0243', 'Supply pickup', 45, 5],
        ['0244', 'Public phone', 45, 5],
      ],
    },
    Transit: {
      color: '#83bcca',
      scenes: [
        ['0111', 'Bus stop', 46, 5],
        ['0116', 'Metro station', 46, 5],
        ['0117', 'Parking garage', 46, 5],
        ['0144', 'Bus shelter', 46, 6],
        ['0221', 'Road maintenance', 45, 5],
        ['0222', 'Coastal patrol', 45, 5],
        ['0223', 'Fishing gear station', 45, 5],
        ['0224', 'Ferry dock', 45, 5],
        ['0225', 'Canal lock', 45, 5],
        ['0245', 'Footbridge', 45, 5],
      ],
    },
    Outdoors: {
      color: '#9fc5af',
      scenes: [
        ['0119', 'Park gate', 46, 5],
        ['0140', 'Garden entrance', 47, 5],
        ['0141', 'Community garden', 46, 6],
        ['0208', 'Greenhouse', 45, 5],
        ['0209', 'Farm tool shed', 45, 5],
        ['0226', 'Campsite', 45, 5],
        ['0227', 'Forest patrol', 45, 5],
        ['0228', 'Trail rest stop', 45, 5],
        ['0242', 'Hiking gear station', 45, 5],
      ],
    },
    Crafts: {
      color: '#dfbd9e',
      scenes: [
        ['0126', 'Pottery studio', 46, 5],
        ['0137', 'Screen printing', 46, 5],
        ['0138', 'Print drying racks', 46, 5],
        ['0200', 'Woodworking', 45, 5],
        ['0207', 'Paint mixing', 45, 5],
        ['0211', 'Weaving', 45, 5],
        ['0212', 'Bookbinding', 45, 5],
        ['0213', 'Candle making', 45, 5],
        ['0214', 'Bamboo weaving', 45, 5],
      ],
    },
    Industry: {
      color: '#9db1ce',
      scenes: [
        ['0118', 'Construction site', 46, 5],
        ['0201', 'Welding station', 45, 5],
        ['0202', 'Electronics repair', 45, 5],
        ['0204', 'Equipment inspection', 45, 5],
        ['0206', 'Warehouse receiving', 45, 5],
        ['0217', 'Roof tile yard', 45, 5],
        ['0218', 'Stone yard', 45, 5],
        ['0219', 'Salvage yard', 45, 5],
        ['0249', 'Survey station', 45, 5],
      ],
    },
    Utilities: {
      color: '#b6acd0',
      scenes: [
        ['0205', 'Backup generator', 45, 5],
        ['0216', 'Water refill station', 45, 5],
        ['0230', 'Recycling station', 45, 5],
        ['0232', 'Fire equipment', 45, 5],
        ['0247', 'Cleaning supplies', 45, 5],
        ['0248', 'Power distribution', 45, 5],
      ],
    },
  };
  const formatCount = value => value.toLocaleString('en-US');
  const percentage = (value, total) => (value / total * 100).toFixed(1) + '%';
  const staticColors = {
    Residential: '#9bbbd6',
    Commercial: '#96c6be',
    Dining: '#e2aea2',
    Public: '#dfca91',
    Industrial: '#b9add3',
    Logistics: '#d6adc3',
    Outdoor: '#a3c4a5',
    Agriculture: '#c3c99c',
  };
  const dynamicColor = '#d9b89c';
  const sceneTones = [.2, -.1, .32, -.16, .12, -.04, .38, -.2, .24, -.08];

  function sceneColor(categoryColor, index) {
    const tone = sceneTones[index % sceneTones.length];
    const target = tone < 0 ? [86, 99, 97] : [255, 253, 249];
    const channels = categoryColor.slice(1).match(/../g).map((hex, channel) => {
      const value = Number.parseInt(hex, 16);
      return Math.round(value + (target[channel] - value) * Math.abs(tone));
    });
    return '#' + channels.map(value => value.toString(16).padStart(2, '0')).join('');
  }

  function makeNode(name, kind, color, train, evaluation, children = []) {
    return { name, kind, color, train, evaluation, count: train + evaluation, children };
  }

  function summarize(name, kind, color, children) {
    return makeNode(name, kind, color, children.reduce((sum, node) => sum + node.train, 0),
      children.reduce((sum, node) => sum + node.evaluation, 0), children);
  }

  function makeFamily(name, kind, color, records) {
    return summarize(name, kind, color, records.map(([label, train, evaluation], index) =>
      makeNode(label, kind, sceneColor(color, index), train, evaluation)));
  }

  const staticFamilies = Object.entries(staticScenes).map(([name, records]) =>
    makeFamily(name, 'static', staticColors[name], records));
  const dynamicGroups = Object.entries(dynamicSubjects).map(([name, subjects], index) => {
    const records = Object.entries(subjects).map(([prefix, label]) =>
      [label, ...(dynamicSplitOverrides[prefix] || [45, 5])]);
    return makeFamily(name, 'dynamic', sceneColor(dynamicColor, index), records);
  });
  const families = [...staticFamilies, ...dynamicGroups];
  const textFamilies = Object.entries(textScenes).map(([name, { color, scenes }]) =>
    summarize(name, 'text', color, scenes.map(([id, label, train, evaluation], index) => ({
      ...makeNode(label, 'text', sceneColor(color, index), train, evaluation), id,
    }))));
  const familyByItem = new Map([...families, ...textFamilies].flatMap(category =>
    category.children.map(item => [item, category])));
  const staticTotal = summarize('Static', 'static', '#c9ded1', staticFamilies);
  const dynamicTotal = summarize('Dynamic', 'dynamic', dynamicColor, dynamicGroups);
  const totalPairs = summarize('All trajectory pairs', 'all', '#46725a', [staticTotal, dynamicTotal]);
  const textTotal = summarize('All text clips', 'text', '#c7dbee', textFamilies);
  const textSceneCount = textFamilies.reduce((sum, category) => sum + category.children.length, 0);
  const scopeTotals = { all: totalPairs, static: staticTotal, dynamic: dynamicTotal, text: textTotal };
  const scopeRows = { all: [...staticFamilies, dynamicTotal], static: staticFamilies, dynamic: dynamicGroups, text: textFamilies };
  const consistencySector = { view: 'trajectory', count: totalPairs.count, unit: 'pairs', color: '#e2eee5' };
  const textSector = { view: 'text', count: textTotal.count, unit: 'clips', color: textTotal.color };
  const angleForCount = count => 2 * Math.PI * count / (consistencySector.count + textSector.count);
  const consistencyAngle = angleForCount(consistencySector.count);
  const ringStart = -consistencyAngle / 2;
  const consistencyEnd = ringStart + consistencyAngle;
  const scopeSectors = [staticTotal, dynamicTotal];
  // Radii in the 400-unit wheel. The curved tab sits inside the first band.
  const ringRadii = { center: 56, dataset: 84, scope: 118, category: 154, scene: 194 };
  const canvas = byId('trajectory-ring');
  const wheel = canvas.parentElement;
  const context = canvas.getContext('2d');
  const ringFontFamily = getComputedStyle(wheel).fontFamily;
  const filters = byId('trajectory-filter');
  const legend = byId('trajectory-legend');
  const tooltip = byId('distribution-tooltip');
  const charts = Object.fromEntries(datasetTabs.map(tab => {
    const key = tab.dataset.dataset;
    return [key, {
      bars: byId(key + '-bars'), back: byId(key + '-back'),
      title: byId(key + '-breakdown-title'), detail: byId(key + '-detail'),
    }];
  }));
  let datasetView = 'trajectory';
  let scope = 'all';
  let family;
  let pinned;
  let preview;
  let segments = [];

  function matchesNode(item, active) {
    return item === active || item.children.includes(active) || active.children.includes(item) ||
      (item === staticTotal && active.kind === 'static') || (item === dynamicTotal && active.kind === 'dynamic') ||
      (active === staticTotal && item.kind === 'static') || (active === dynamicTotal && item.kind === 'dynamic');
  }

  function drawDistribution(active = preview || pinned || family) {
    const size = wheel.clientWidth;
    if (!size || !context) return;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const resolution = Math.round(size * pixelRatio);
    if (canvas.width !== resolution || canvas.height !== resolution) {
      canvas.width = resolution;
      canvas.height = resolution;
    }
    context.setTransform(resolution / 400, 0, 0, resolution / 400, 0, 0);
    context.clearRect(0, 0, 400, 400);
    segments = [];
    function drawSector(item, inner, outer, start, end) {
      context.beginPath();
      context.arc(200, 200, outer, start, end);
      context.arc(200, 200, inner, end, start, true);
      context.closePath();
      if (item.view) context.globalAlpha = item.view === datasetView ? 1 : .7;
      else if (active) context.globalAlpha = matchesNode(item, active) ? 1 : .27;
      else if (item.kind === 'text') context.globalAlpha = datasetView === 'text' ? 1 : .8;
      else if (datasetView === 'text') context.globalAlpha = .48;
      else context.globalAlpha = scope === 'all' || scope === item.kind ? 1 : .28;
      context.fillStyle = item.color;
      context.fill();
      context.globalAlpha = 1;
      context.strokeStyle = '#fffefa';
      context.lineWidth = Math.min(.9, (end - start) * inner * .4);
      context.stroke();
      segments.push({ item, inner, outer, start, end });
    }

    function drawBand(items, inner, outer, start = ringStart) {
      items.forEach(item => {
        const end = start + angleForCount(item.count);
        drawSector(item, inner, outer, start, end);
        if (item === staticTotal || item === dynamicTotal) {
          const angle = start + (end - start) * (item === staticTotal ? .3 : .5);
          const radius = (inner + outer) / 2;
          const tangent = angle + Math.PI / 2;
          context.save();
          context.translate(200 + radius * Math.cos(angle), 200 + radius * Math.sin(angle));
          context.rotate(Math.cos(tangent) < 0 ? tangent + Math.PI : tangent);
          context.textAlign = 'center';
          context.textBaseline = 'middle';
          context.font = '550 16px ' + ringFontFamily;
          context.fillStyle = '#40534c';
          context.fillText(item.name, 0, 0);
          context.restore();
        }
        start = end;
      });
    }
    function drawFamilies(categories, inner, start) {
      for (const category of categories) {
        const end = start + angleForCount(category.count);
        drawSector(category, inner, ringRadii.category, start, end);
        drawBand(category.children, ringRadii.category, ringRadii.scene, start);
        if (category.kind === 'text') {
          const angle = (start + end) / 2;
          const radius = (inner + ringRadii.category) / 2;
          context.save();
          context.translate(200 + radius * Math.cos(angle), 200 + radius * Math.sin(angle));
          context.rotate(angle + Math.PI);
          context.font = '600 11.5px ' + ringFontFamily;
          context.textAlign = 'center';
          context.textBaseline = 'middle';
          context.fillStyle = '#304949';
          context.globalAlpha = active && !matchesNode(category, active) ? .55 : 1;
          context.fillText(category.name, 0, 0, ringRadii.category - inner - 8);
          context.restore();
        }
        start = end;
      }
    }
    drawSector(consistencySector, ringRadii.center, ringRadii.dataset, ringStart, consistencyEnd);
    drawBand(scopeSectors, ringRadii.dataset, ringRadii.scope);
    drawFamilies(families, ringRadii.scope, ringStart);
    drawSector(textSector, ringRadii.center, ringRadii.dataset, consistencyEnd, ringStart + 2 * Math.PI);
    drawFamilies(textFamilies, ringRadii.dataset, consistencyEnd);
  }

  function drawCounts() {
    const { bars, detail } = charts[datasetView];
    const active = preview || pinned || family;
    const item = active || scopeTotals[scope];
    detail.textContent = item.name + ' · ' + formatCount(item.train) +
      ' training · ' + formatCount(item.evaluation) + ' evaluation';
    for (const element of [...bars.children, ...legend.children]) {
      const row = element.distributionItem;
      const current = family && element.parentElement === bars ? row === active : active && matchesNode(row, active);
      element.classList.toggle('is-current', Boolean(current));
    }
    drawDistribution(active);
  }

  function trackPreview(element, item) {
    element.distributionItem = item;
    element.addEventListener('pointerenter', () => { preview = item; drawCounts(); });
    element.addEventListener('pointerleave', () => { preview = undefined; drawCounts(); });
    element.addEventListener('focus', () => { preview = item; drawCounts(); });
    element.addEventListener('blur', () => { preview = undefined; drawCounts(); });
    element.addEventListener('click', () => chooseItem(item));
    return element;
  }

  function renderBreakdown() {
    const { bars, back, title } = charts[datasetView];
    const isText = datasetView === 'text';
    const unit = isText ? 'clips' : 'pairs';
    const visibleRows = family ? family.children : scopeRows[scope];
    const max = Math.max(...visibleRows.map(item => item.count));
    if (isText) {
      title.textContent = family ? family.name : 'Text clips by category';
      byId('text-scene-count').textContent = (family ? visibleRows.length : textSceneCount) +
        ' scenes · ' + formatCount((family || textTotal).count) + ' clips';
    } else {
      title.textContent = family ? family.name :
        (scope === 'dynamic' ? 'Dynamic trajectory pairs' : 'Trajectory pairs by category');
    }
    back.hidden = !family;
    bars.classList.toggle('is-long', Boolean(family) && visibleRows.length > 10);
    bars.style.setProperty('--rows-per-column', Math.ceil(visibleRows.length / 2));
    bars.setAttribute('aria-label', family ? family.name + ' ' + unit : title.textContent);
    bars.replaceChildren(...visibleRows.map(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'distribution-bar';
      if (item.id) button.dataset.sceneId = item.id;
      button.innerHTML = '<span>' + item.name + '</span><i aria-hidden="true" style="--bar-size:' +
        (item.count / max * 100) + '%;--bar-color:' + item.color + '"></i><strong>' +
        formatCount(item.count) + '</strong>';
      button.setAttribute('aria-label', item.name + ', ' + formatCount(item.count) + ' ' + unit + ', ' +
        formatCount(item.train) + ' training and ' + formatCount(item.evaluation) + ' evaluation');
      return trackPreview(button, item);
    }));
    drawCounts();
  }

  function setScope(next) {
    scope = next;
    family = pinned = preview = undefined;
    updatePressed(filters, 'data-trajectory-scope', scope);
    renderBreakdown();
  }

  function chooseItem(item) {
    const { bars, back } = charts[datasetView];
    const focusInRows = bars.contains(document.activeElement);
    if (item === staticTotal || item === dynamicTotal) {
      setScope(item.kind);
      if (focusInRows) filters.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
      return;
    }
    const nextScope = item.kind === 'static' && scope === 'all' ? 'all' : item.kind;
    const nextFamily = familyByItem.get(item) || item;
    const needsRows = nextScope !== scope || nextFamily !== family;
    scope = nextScope;
    family = nextFamily;
    pinned = item === family || pinned === item ? undefined : item;
    preview = undefined;
    updatePressed(filters, 'data-trajectory-scope', scope);
    if (needsRows) {
      renderBreakdown();
      if (focusInRows) back.focus({ preventScroll: true });
    } else drawCounts();
  }

  function renderLegend() {
    const isText = datasetView === 'text';
    const total = isText ? textTotal : totalPairs;
    legend.setAttribute('aria-label', isText ? 'Shares of text clips by category' : 'Shares of consistency pairs by category');
    legend.replaceChildren(...(isText ? textFamilies : scopeRows.all).map(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'statistics-key';
      button.innerHTML = '<i aria-hidden="true" style="background:' + item.color + '"></i><span>' +
        item.name + '</span><strong>' + percentage(item.count, total.count) + '</strong>';
      return trackPreview(button, item);
    }));
  }

  function itemAtPointer(event) {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * 400 - 200;
    const y = (event.clientY - rect.top) / rect.height * 400 - 200;
    const radius = Math.hypot(x, y);
    let angle = Math.atan2(y, x);
    if (angle < ringStart) angle += Math.PI * 2;
    return segments.find(segment => radius >= segment.inner && radius < segment.outer &&
      angle >= segment.start && angle < segment.end)?.item;
  }

  canvas.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const item = itemAtPointer(event);
    canvas.style.cursor = item ? 'pointer' : 'default';
    tooltip.hidden = !item || Boolean(item.view);
    if (!tooltip.hidden) {
      const unit = item.kind === 'text' ? ' clips' : ' pairs';
      tooltip.textContent = item.name + ' · ' + formatCount(item.count) + unit;
      const x = event.offsetX - tooltip.offsetWidth / 2;
      tooltip.style.left = Math.max(0, Math.min(x, wheel.clientWidth - tooltip.offsetWidth)) + 'px';
      tooltip.style.top = (event.offsetY < 50 ? event.offsetY + 15 : event.offsetY - tooltip.offsetHeight - 10) + 'px';
    }
    const next = item && !item.view && (item.kind === 'text') === (datasetView === 'text') ? item : undefined;
    if (next === preview) return;
    preview = next;
    drawCounts();
  });
  canvas.addEventListener('pointerleave', () => { tooltip.hidden = true; preview = undefined; drawCounts(); });
  canvas.addEventListener('click', event => {
    tooltip.hidden = true;
    const item = itemAtPointer(event);
    if (!item) return;
    if (item.view) selectDataset(item.view);
    else {
      const view = item.kind === 'text' ? 'text' : 'trajectory';
      if (datasetView !== view) selectDataset(view);
      chooseItem(item);
    }
  });
  onButton(filters, 'data-trajectory-scope', setScope);
  for (const { back, bars } of Object.values(charts)) {
    back.addEventListener('click', event => {
      const previous = family;
      setScope(scope);
      if (event.detail === 0) {
        const category = [...bars.children].find(button => button.distributionItem === previous);
        category?.focus({ preventScroll: true });
      }
    });
  }
  new ResizeObserver(() => drawDistribution()).observe(wheel);

  function selectDataset(key) {
    datasetView = key;
    preview = undefined;
    const sector = key === 'text' ? textSector : consistencySector;
    byId('distribution-count').textContent = formatCount(sector.count);
    byId('distribution-unit').textContent = sector.unit;
    tooltip.hidden = true;
    datasetTabs.forEach(tab => {
      const selected = tab.dataset.dataset === key;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      byId(tab.getAttribute('aria-controls')).hidden = !selected;
    });
    renderLegend();
    setScope(key === 'text' ? 'text' : 'all');
  }

  onButton(datasetTablist, 'data-dataset', selectDataset);
  datasetTablist.addEventListener('keydown', event => {
    const index = datasetTabs.indexOf(event.target);
    const last = datasetTabs.length - 1;
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = index === 0 ? last : index - 1; break;
      case 'ArrowRight': next = index === last ? 0 : index + 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    selectDataset(datasetTabs[next].dataset.dataset);
    datasetTabs[next].focus();
  });
  selectDataset(datasetTargets[location.hash] || 'trajectory');
  window.addEventListener('hashchange', () => {
    const key = datasetTargets[location.hash];
    if (key) selectDataset(key);
  });
  document.querySelectorAll('a[href="#dataset"], a[href="#dataset-tab-text"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      selectDataset(datasetTargets[link.hash]);
    });
  });


  // Each score array follows the paper's order: reference, Wan, WorldGPT.
  const benchmarks = {
    fidelity: {
      label: 'Target', items: [['hand', 'Hands'], ['text', 'Text']], reference: ['VAE', 'VAE reconstruction'],
      metrics: {
        hand: [
          ['PCK', '↑', 'Landmarks within the 5% distance threshold', 2, '%', 100, [88.82, 45.52, 66.79]],
          ['NME', '↓', 'Normalized fingertip error', 2, '%', 10, [2.39, 7.57, 4.96]],
          ['SSIM', '↑', 'Structural similarity in the hand region', 4, '', 1, [0.9597, 0.7787, 0.8868]],
        ],
        text: [
          ['Exact match', '↑', 'Text regions transcribed exactly by OCR', 2, '%', 100, [74.03, 54.68, 65.03]],
          ['CER', '↓', 'Character error rate', 2, '%', 100, [13.87, 29.27, 21.85]],
          ['SSIM', '↑', 'Structural similarity in the text region', 4, '', 1, [0.9293, 0.7155, 0.8340]],
        ],
      },
    },
    revisit: {
      label: 'Scenes', items: [['static', 'Static'], ['dynamic', 'Dynamic']], reference: ['GT', 'Rendered ground truth'],
      metrics: {
        static: [
          ['Cross-segment', '↓', 'Matching surfaces across trajectories A and B', 2, '', 25, [3.51, 17.40, 6.10]],
          ['Within segment', '↓', 'All eligible revisits in trajectory B', 2, '', 25, [5.01, 14.26, 7.54]],
          ['Initially unseen', '↓', 'Within B, surfaces absent from the first frame', 2, '', 25, [8.52, 19.68, 12.03]],
        ],
        dynamic: [
          ['Cross-segment', '↓', 'Matching surfaces across trajectories A and B', 2, '', 25, [4.97, 16.23, 6.17]],
          ['Within segment', '↓', 'All eligible revisits in trajectory B', 2, '', 25, [7.06, 19.41, 8.57]],
          ['Initially unseen', '↓', 'Within B, surfaces absent from the first frame', 2, '', 25, [11.56, 23.66, 13.56]],
        ],
      },
    },
  };

  const benchmarkPicker = byId('benchmark-picker');
  const benchmarkSelect = byId('benchmark-select');
  const benchmarkPanel = byId('benchmark-panel');
  let selectedBenchmark = 'fidelity';

  function renderBenchmark() {
    const report = benchmarks[selectedBenchmark];
    const metrics = report.metrics[benchmarkSelect.value];
    const [referenceName, referenceTitle] = report.reference;
    const referenceLabel = `<abbr title="${referenceTitle}">${referenceName}</abbr>`;
    const cards = metrics.map(([title, direction, description, digits, unit, scale, [reference, wan, worldGPT]]) => {
      const format = value => value.toFixed(digits) + unit;
      const row = (label, value, variant = '') => `
        <div class="metric-line${variant}">
          <span>${label}</span>
          <span class="metric-track" aria-hidden="true"><i style="--bar:${value / scale * 100}%"></i></span>
          <strong>${format(value)}</strong>
        </div>`;
      return `<section class="metric">
        <h3>${title} ${direction}</h3><p>${description}</p>
        <div class="metric-comparison">
          ${row('Wan', wan)}
          ${row('WorldGPT', worldGPT, ' is-worldgpt')}
        </div>
        <div class="metric-reference">${row(referenceLabel, reference)}</div>
      </section>`;
    }).join('');
    benchmarkPanel.innerHTML = `<div class="benchmark-metrics">${cards}</div>`;
  }

  function selectBenchmark(key) {
    const previous = benchmarkSelect.value;
    selectedBenchmark = key;
    const report = benchmarks[key];
    updatePressed(benchmarkPicker, 'data-benchmark', key);
    byId('benchmark-select-label').textContent = report.label;
    benchmarkSelect.replaceChildren(...report.items.map(([value, label]) => new Option(label, value)));
    if (report.metrics[previous]) benchmarkSelect.value = previous;
    renderBenchmark();
  }

  onButton(benchmarkPicker, 'data-benchmark', selectBenchmark);
  benchmarkSelect.addEventListener('change', renderBenchmark);
  renderBenchmark();
})();
