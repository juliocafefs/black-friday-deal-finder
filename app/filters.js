// DealHawk hunting controls: search, filters, sorting, result count.
//
// Holds the current state of the hunt (search text, chosen category, store,
// minimum discount, sort order), rebuilds the category chips from the deal
// data itself, and re-renders the grid whenever any control changes.
// Everything runs locally over the deals in deals.js: no requests, no
// storage, the same behaviour from disk or from a server.
//
// Two URL parameters stage fixed views so the site's screenshots are
// reproducible: ?shot=filtered opens with the Audio category and the 40%+
// discount filter already applied, and ?shot=legend scrolls the verdict
// legend into view once the page has rendered.
(function () {
  var deals = window.DEALHAWK_DEALS;
  var render = window.DEALHAWK_RENDER;

  var state = {
    query: '',
    category: 'All',
    store: 'All',
    minDiscount: 0,
    sort: 'pct',
  };

  function uniqueInOrder(values) {
    var seen = {};
    var out = [];
    values.forEach(function (v) {
      if (!seen[v]) { seen[v] = true; out.push(v); }
    });
    return out;
  }

  function visibleDeals() {
    var q = state.query.trim().toLowerCase();
    var list = deals.filter(function (deal) {
      if (state.category !== 'All' && deal.category !== state.category) return false;
      if (state.store !== 'All' && deal.store !== state.store) return false;
      if (render.discountPct(deal) < state.minDiscount) return false;
      if (q) {
        var haystack = (deal.name + ' ' + deal.store + ' ' + deal.category).toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });
    var byName = function (a, b) { return a.name < b.name ? -1 : a.name > b.name ? 1 : 0; };
    if (state.sort === 'pct') {
      list.sort(function (a, b) { return render.discountPct(b) - render.discountPct(a) || byName(a, b); });
    } else if (state.sort === 'saving') {
      list.sort(function (a, b) { return (b.usual - b.sale) - (a.usual - a.sale) || byName(a, b); });
    } else if (state.sort === 'price') {
      list.sort(function (a, b) { return a.sale - b.sale || byName(a, b); });
    }
    return list;
  }

  function buildChips(container) {
    var categories = ['All'].concat(uniqueInOrder(deals.map(function (d) { return d.category; })));
    container.innerHTML = '';
    categories.forEach(function (category) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip' + (state.category === category ? ' chip-active' : '');
      chip.textContent = category;
      chip.setAttribute('aria-pressed', state.category === category ? 'true' : 'false');
      chip.addEventListener('click', function () {
        state.category = category;
        buildChips(container);
        update();
      });
      container.appendChild(chip);
    });
  }

  function fillSelect(select, values) {
    select.innerHTML = '';
    values.forEach(function (value) {
      var option = document.createElement('option');
      option.value = value;
      option.textContent = value === 'All' ? 'All stores' : value;
      select.appendChild(option);
    });
    select.value = state.store;
  }

  var gridEl, countEl;

  function update() {
    var list = visibleDeals();
    render.renderGrid(gridEl, list);
    countEl.textContent = 'Showing ' + list.length + ' of ' + deals.length + ' deals';
  }

  function stageFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var shot = params.get('shot');
    if (shot === 'filtered') {
      state.category = 'Audio';
      state.minDiscount = 40;
      var discountSelect = document.getElementById('discount-select');
      if (discountSelect) discountSelect.value = '40';
    }
    if (shot === 'legend') {
      var legend = document.getElementById('signal');
      if (legend) {
        window.setTimeout(function () { legend.scrollIntoView({ block: 'start' }); }, 60);
      }
    }
  }

  function init() {
    var logoEl = document.getElementById('logo-mark');
    if (logoEl) logoEl.innerHTML = window.DEALHAWK_ICONS.hawk;
    gridEl = document.getElementById('deal-grid');
    countEl = document.getElementById('results-count');
    var chipsEl = document.getElementById('category-chips');
    var storeSelect = document.getElementById('store-select');
    var discountSelect = document.getElementById('discount-select');
    var sortSelect = document.getElementById('sort-select');
    var searchInput = document.getElementById('search-input');

    stageFromUrl();
    buildChips(chipsEl);
    fillSelect(storeSelect, ['All'].concat(uniqueInOrder(deals.map(function (d) { return d.store; }))));

    searchInput.addEventListener('input', function () {
      state.query = searchInput.value;
      update();
    });
    storeSelect.addEventListener('change', function () {
      state.store = storeSelect.value;
      update();
    });
    discountSelect.addEventListener('change', function () {
      state.minDiscount = Number(discountSelect.value);
      update();
    });
    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      update();
    });

    update();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
