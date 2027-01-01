/* Shared header, footer and download buttons for every page. */
{
  const here = (location.pathname.split('/').pop() || 'index.html').replace(/^$/, 'index.html');
  const PAGES = [['index.html', 'Home'], ['features.html', 'Features'], ['help.html', 'Install & help'], ['download.html', 'Download']];
  const nav = document.createElement('nav'); nav.className = 'nav'; nav.setAttribute('aria-label', 'Main');
  nav.innerHTML = '<a class="logo" href="index.html"><img class="mark" src="icon.svg" alt="" width="40" height="40">IB Guide</a>' +
    PAGES.map(([h, t]) => '<a href="' + h + '"' + (h === here ? ' aria-current="page"' : '') + '>' + t + '</a>').join('');
  document.body.prepend(nav);

  const foot = document.createElement('footer'); foot.className = 'band';
  foot.innerHTML = '<div class="wrap"><p><b>IB Guide</b> is a free, independent student project. It is not affiliated with, endorsed by or connected to the International Baccalaureate Organization. "IB" and "International Baccalaureate" are trademarks of the International Baccalaureate Organization.</p>' +
    '<p>Difficulty levels marked "estimated" are worked out by the app, not by examiners. The global average is from the IB\'s published May 2025 results. University offers differ by course: check the course page.</p>' +
    '<p>' + PAGES.map(([h, t]) => '<a href="' + h + '">' + t + '</a>').join(' · ') + '</p></div>';
  document.body.appendChild(foot);

  const L = window.IBG_LINKS || {};
  const DLS = [
    ['windows', 'Windows', 'About 25 MB', 'Windows 10 or 11. Everything it needs is included.'],
    ['mac', 'Mac', 'About 8 MB', 'macOS on Intel or Apple silicon. Uses Python 3.10 or newer. If yours is older, IB Guide opens the download page; installing it needs the Mac\'s administrator password. The first time, macOS asks you to allow it.'],
    ['pack', 'Question pack', 'About 570 MB', 'Optional. Unzip it into the IB Guide folder to fill the question bank.'],
  ];
  document.querySelectorAll('[data-downloads]').forEach(el => {
    el.innerHTML = DLS.filter(([k]) => k !== 'pack' || L.pack).map(([k, n, s, d]) => '<div class="dc"><h3>' + n + '</h3><div class="size">' + s + '</div><p>' + d + '</p>' +
      (L[k] ? '<a class="btn blue" href="' + L[k] + '">Download for ' + n + '</a>' + (k === 'mac' ? '<a href="mac.html">How to open it on a Mac</a>' : '') : '<span class="btn blue" aria-disabled="true">Link coming soon</span>') + '</div>').join('');
  });
  document.querySelectorAll('[data-pack]').forEach(el => { el.hidden = (el.dataset.pack === 'yes') !== !!L.pack; });
  document.querySelectorAll('[data-version]').forEach(el => { el.textContent = L.version || ''; });
}
