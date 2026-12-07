// App shell: the left navigation panel. This is app chrome; the screens themselves are the design files, unchanged.
(function () {
  var page = (location.pathname.split('/').pop() || 'index.html');
  var q = new URLSearchParams(location.search);
  var ICON = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    lib: '<path d="M4 4v16M9 4v16M14 6l5 13"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    bld: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/>',
    list: '<path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10"/>',
    branch: '<circle cx="7" cy="5" r="2"/><circle cx="7" cy="19" r="2"/><circle cx="17" cy="9" r="2"/><path d="M7 7v10M7 15c0-4 10-1 10-4"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 10h18M9 10v10"/>',
    clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>',
    home: '<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-6h4v6"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    cmp: '<path d="M8 4v16M16 4v16M4 8l4-4 4 4M12 16l4 4 4-4"/>'
  };
  var NAV = [
    { id: 'ws', label: 'Workspace', icon: 'grid', items: [
      { label: 'Projects', icon: 'folder', href: 'ProjectLibrary.dc.html', match: /^Project(?!Home)/ },
      { label: 'Comparisons', icon: 'cmp', href: 'ComparisonRun.dc.html', match: /^Comparison/ },
      { label: 'Market data', icon: 'chart', href: 'placeholder.html?n=Market%20data' } ] },
    { id: 'lib', label: 'Assumption Library', icon: 'lib', items: [
      { label: 'Entities', icon: 'bld', href: 'placeholder.html?n=Entities' },
      { label: 'Chart of accounts', icon: 'list', href: 'ChartViewOnly.dc.html', match: /^Chart/ },
      { label: 'Scenarios', icon: 'branch', href: 'placeholder.html?n=Scenarios' },
      { label: 'Assumption tables', icon: 'table', href: 'AssumptionViewOnly.dc.html', match: /^Assumption/ },
      { label: 'Sign-off', icon: 'clip', href: 'placeholder.html?n=Sign-off' } ] },
    { id: 'gov', label: 'Governance', icon: 'shield', items: [
      { label: 'Not designed yet', icon: 'shield', href: 'placeholder.html?n=Governance' } ] }
  ];
  var VIEWS = [
    ['Home', 'ProjectHome.dc.html'], ['Project library', 'ProjectLibrary.dc.html'], ['Project: Settings', 'ProjectSettings.dc.html'], ['Project: In progress (next step Inputs)', 'ProjectInProgress.dc.html'], ['Project: Settings (historical run)', 'ProjectSettingsHistorical.dc.html'], ['Project: Data', 'ProjectData.dc.html'], ['Project: Data warnings', 'ProjectWarnings.dc.html'], ['Project: Inputs', 'ProjectInputs.dc.html'], ['Project: Run', 'ProjectRun.dc.html'],
    ['Results: Overview, all scenarios', 'ProjectResults.dc.html'], ['Results: Overview, one scenario', 'ProjectResultsOne.dc.html'], ['Results: Liquidity walk', 'ProjectResultsWalk.dc.html'], ['Results: Cash flows over time', 'ProjectResultsCash.dc.html'], ['Results: Breakdown', 'ProjectResultsBreakdown.dc.html'], ['Results: Monetization', 'ProjectResultsMonetization.dc.html'], ['Project: What-If', 'ProjectCompare.dc.html'],
    ['Comparison: run vs run', 'ComparisonRun.dc.html'], ['Comparison: project vs what-if', 'ComparisonWhatIf.dc.html'],
    ['Assumptions: Release R3', 'AssumptionViewOnly.dc.html'], ['Assumptions: Release R2', 'AssumptionViewOnlyR2.dc.html'], ['Assumptions: editor (draft)', 'AssumptionViewer.dc.html'], ['Assumptions: changes', 'AssumptionChangeViewer.dc.html'],
    ['Chart of accounts: V3', 'ChartViewOnly.dc.html'], ['Chart of accounts: V2', 'ChartViewOnlyV2.dc.html'], ['Chart of accounts: editor (draft V4)', 'ChartEditor.dc.html']
  ];
  var open = {};
  try { open = JSON.parse(sessionStorage.getItem('ilstNav') || '{}'); } catch (e) {}
  function active(it) { return (it.match && it.match.test(page)) || (it.href && it.href.split('?')[0] === page && (!it.href.split('?')[1] || it.href.split('?')[1].split('=')[1] === (q.get('n') ? encodeURIComponent(q.get('n')) : ''))); }
  var svg = function (k) { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c3ccd6" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + '</svg>'; };
  var chev = function (o) { return '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#c3ccd6" stroke-width="1.5" style="margin-left:auto;transform:rotate(' + (o ? 180 : 0) + 'deg)" aria-hidden="true"><path d="M2 3.5l3 3 3-3"/></svg>'; };
  var inViews = VIEWS.some(function (v) { return v[1] === page; });
  function render() {
    var h = '<a href="ProjectHome.dc.html" class="n-logo" aria-label="Empyrean Solutions, ILST home"><svg width="46" height="28" viewBox="0 0 46 28" role="img" aria-label="Empyrean Solutions"><path d="M2 26V14M8 26V8M14 26V3M20 26V10M26 26V5M32 26V12M38 26V9M44 26V16" stroke="#fff" stroke-width="3.2" fill="none"/></svg><span>EMPYREAN<br><small>SOLUTIONS</small></span></a><div class="n-app">ILST</div>';
    var homeOn = page === 'ProjectHome.dc.html';
    h += '<a class="n-i n-top' + (homeOn ? ' on' : '') + '" href="ProjectHome.dc.html"' + (homeOn ? ' aria-current="page"' : '') + '>' + svg('home') + '<span>Home</span></a>';
    NAV.forEach(function (g) {
      var any = g.items.some(active), o = (open[g.id] !== undefined) ? open[g.id] : any;
      h += '<button type="button" class="n-g" data-g="' + g.id + '" aria-expanded="' + o + '">' + svg(g.icon) + '<span>' + g.label + '</span>' + chev(o) + '</button>';
      if (o) { h += '<div class="n-sub">'; g.items.forEach(function (it) { h += '<a class="n-i' + (active(it) ? ' on' : '') + '" href="' + it.href + '"' + (active(it) ? ' aria-current="page"' : '') + '>' + svg(it.icon) + '<span>' + it.label + '</span></a>'; }); h += '</div>'; }
    });
    var vo = (open.views !== undefined) ? open.views : false;
    h += '<button type="button" class="n-g n-vh" data-g="views" aria-expanded="' + vo + '"><span>Design views</span>' + chev(vo) + '</button>';
    if (vo) { h += '<div class="n-sub n-views">'; VIEWS.forEach(function (v) { h += '<a class="n-i' + (v[1] === page ? ' on' : '') + '" href="' + v[1] + '"><span>' + v[0] + '</span></a>'; }); h += '</div>'; }
    nav.innerHTML = h;
    nav.querySelectorAll('.n-g').forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-g'); open[id] = b.getAttribute('aria-expanded') !== 'true'; try { sessionStorage.setItem('ilstNav', JSON.stringify(open)); } catch (e) {} render(); }; });
  }
  var nav = document.createElement('nav'); nav.className = 'app-nav'; nav.setAttribute('aria-label', 'ILST'); document.body.appendChild(nav);
  render();
})();

// Screens load their parts with fetch(), which browsers block on file://. Say so instead of showing a blank page.
if (location.protocol === 'file:') {
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('div');
    b.style.cssText = 'position:fixed;top:70px;left:290px;right:50px;z-index:99999;background:#fff8e6;border:1px solid #e0b64a;border-radius:8px;padding:20px 24px;font:14px/1.5 "Source Sans 3",Arial,sans-serif;color:#2d3e50;box-shadow:0 4px 16px rgba(0,0,0,.12)';
    b.innerHTML = '<div style="font-size:18px;font-weight:700;margin-bottom:6px">Open this app through the local server</div>' +
      'The screens cannot load when a file is opened directly from the folder. Double-click <b>start.bat</b> in the ilst-app folder. It starts the server and opens <b>http://localhost:5173</b> for you. Use that address, not this one.';
    document.body.appendChild(b);
  });
}
