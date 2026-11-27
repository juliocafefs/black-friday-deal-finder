// DealHawk category icons.
//
// Small line icons drawn for this site (24x24 grid, stroke in the current
// text colour), one per product category, plus the hawk mark used in the
// header. They are plain inline SVG: no image files, no icon fonts, nothing
// loaded from anywhere else.
(function () {
  var P = {
    tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M9 21h6M12 17v4"/>',
    laptop: '<rect x="5" y="5" width="14" height="9" rx="1.5"/><path d="M3 18.5h18l-1.6-3H4.6L3 18.5z"/>',
    headphones: '<path d="M4 16v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="15" width="4" height="6" rx="1.6"/><rect x="17" y="15" width="4" height="6" rx="1.6"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.4"/><path d="M11 17.8h2"/>',
    vacuum: '<path d="M14 3l3.5 9.5"/><rect x="12.6" y="11" width="5.4" height="7" rx="2.4"/><path d="M6 21h9.5M8.5 21l1.2-3h4.6"/>',
    fridge: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 10h12M9 6.2v1.6M9 13v2.4"/>',
    watch: '<rect x="7.5" y="7" width="9" height="10" rx="2.6"/><path d="M10 7l.7-3.2h2.6L14 7M10 17l.7 3.2h2.6L14 17M12 10v2.4l1.6 1"/>',
    tablet: '<rect x="5" y="3.5" width="14" height="17" rx="2.2"/><path d="M11 17.4h2"/>',
    ssd: '<rect x="3.5" y="8" width="17" height="8.5" rx="1.6"/><rect x="7" y="11" width="4.4" height="3" rx="0.7"/><path d="M14.5 11v3M17.5 11v3"/>',
    blender: '<path d="M8 4h8l-1.2 8.5a2 2 0 0 1-2 1.7h-1.6a2 2 0 0 1-2-1.7L8 4z"/><path d="M16 5.5h1.6a1.8 1.8 0 0 1 0 3.6H16.6M7.6 4h8.8M9 21h6M10 17.5h4l.6 3.5H9.4L10 17.5zM12 8v3.4"/>',
    coffee: '<path d="M5 10h11v5.5A3.5 3.5 0 0 1 12.5 19h-4A3.5 3.5 0 0 1 5 15.5V10z"/><path d="M16 11h1.2a2.6 2.6 0 0 1 0 5.2H16M8.2 3.4c-.7 1 .7 1.6 0 2.6M12 3.4c-.7 1 .7 1.6 0 2.6M4 21.2h13"/>',
    game: '<path d="M7 8h10a5 5 0 0 1 4.9 6L21 18a2.4 2.4 0 0 1-4.2 1.2L14.8 17H9.2l-2 2.2A2.4 2.4 0 0 1 3 18l-.9-4A5 5 0 0 1 7 8z"/><path d="M7.2 11v3.4M5.5 12.7h3.4"/><circle cx="15.6" cy="11.8" r="0.4"/><circle cx="17.4" cy="13.6" r="0.4"/>',
    chip: '<rect x="7" y="7" width="10" height="10" rx="1.6"/><rect x="10.2" y="10.2" width="3.6" height="3.6" rx="0.8"/><path d="M9.5 7V4M14.5 7V4M9.5 20v-3M14.5 20v-3M7 9.5H4M7 14.5H4M20 9.5h-3M20 14.5h-3"/>',
    soundbar: '<rect x="2.5" y="10" width="19" height="4.6" rx="2.3"/><circle cx="7" cy="12.3" r="0.4"/><circle cx="12" cy="12.3" r="0.4"/><circle cx="17" cy="12.3" r="0.4"/>',
  };

  function svg(paths, extra) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' +
      (extra || '') + '>' + paths + '</svg>';
  }

  window.DEALHAWK_ICONS = {
    svgFor: function (key) {
      return svg(P[key] || P.tv);
    },
    // The DealHawk mark: a geometric hawk head in profile, beak to the
    // right, drawn from three angular shapes.
    hawk: '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<path d="M6 30 L20 8 L26 18 L42 12 L31 22 L38 24 L28 29 L33 38 L22 33 L14 42 L15 31 Z" fill="currentColor"/>' +
      '<circle cx="24.5" cy="20.5" r="2.1" fill="#0d0d12"/>' +
      '</svg>',
  };
})();
