// DealHawk rendering: turns deal records into cards.
//
// Pure presentation: given a list of deals (already searched, filtered and
// sorted by filters.js) it builds the card grid's HTML. Money is formatted
// the way US store shelves write it: whole dollars without cents, anything
// else with two decimals, thousands grouped with commas.
(function () {
  function money(value) {
    var rounded = Math.round(value * 100) / 100;
    var text = Number.isInteger(rounded)
      ? String(rounded)
      : rounded.toFixed(2);
    var parts = text.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return '$' + parts.join('.');
  }

  function discountPct(deal) {
    return Math.round((1 - deal.sale / deal.usual) * 100);
  }

  function verdictClass(verdict) {
    if (verdict === 'True deal') return 'verdict-true';
    if (verdict === 'Good price') return 'verdict-good';
    return 'verdict-modest';
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cardHtml(deal) {
    var pct = discountPct(deal);
    var saving = deal.usual - deal.sale;
    return '' +
      '<article class="card">' +
        '<div class="card-top">' +
          '<span class="card-icon">' + window.DEALHAWK_ICONS.svgFor(deal.icon) + '</span>' +
          '<span class="badge-off">-' + pct + '%</span>' +
        '</div>' +
        '<h3 class="card-name">' + escapeHtml(deal.name) + '</h3>' +
        '<div class="card-meta">' +
          '<span class="store-pill">' + escapeHtml(deal.store) + '</span>' +
          '<span class="card-category">' + escapeHtml(deal.category) + '</span>' +
        '</div>' +
        '<div class="card-prices">' +
          '<span class="price-sale">' + money(deal.sale) + '</span>' +
          '<span class="price-usual">' + money(deal.usual) + '</span>' +
        '</div>' +
        '<p class="card-saving">You save ' + money(saving) + '</p>' +
        '<p class="verdict-line">' +
          '<span class="verdict-pill ' + verdictClass(deal.verdict) + '">' + escapeHtml(deal.verdict) + '</span>' +
        '</p>' +
        '<p class="card-evidence">' + escapeHtml(deal.evidence) + '</p>' +
        '<p class="card-source">Source: ' + escapeHtml(deal.source) + '<br>Checked ' + window.DEALHAWK_CHECKED + '</p>' +
        '<a class="card-link" href="' + escapeHtml(deal.link) + '" target="_blank" rel="noopener noreferrer">' +
          'See it at ' + escapeHtml(deal.store) + ' <span aria-hidden="true">&rarr;</span></a>' +
      '</article>';
  }

  window.DEALHAWK_RENDER = {
    money: money,
    discountPct: discountPct,
    renderGrid: function (gridEl, deals) {
      if (deals.length === 0) {
        gridEl.innerHTML = '<div class="empty-state">' +
          '<p class="empty-title">No deals match that hunt.</p>' +
          '<p>Try a shorter search, or clear a filter or two &mdash; the deals are still out there.</p>' +
          '</div>';
        return;
      }
      gridEl.innerHTML = deals.map(cardHtml).join('');
    },
  };
})();
