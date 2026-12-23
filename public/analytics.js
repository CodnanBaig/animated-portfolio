/* Shared opt-in measurement for the Codnanbaig portfolio and projects. */
(() => {
  'use strict';
  const sites = new Set(['codnanbaig.com', 'www.codnanbaig.com', 'martfighter.codnanbaig.com', 'lamartiniere3d.codnanbaig.com']);
  const isSupportPage = () => location.pathname.replace(/\/$/, '') === '/support';
  if (!sites.has(location.hostname) || isSupportPage() || window.__codnanbaigAnalytics) return;
  window.__codnanbaigAnalytics = true;
  const id = 'G-FV1B71PR0J';
  const preference = 'codnanbaig_analytics';
  const disabled = 'ga-disable-' + id;
  let enabled = false, loaded = false, lastPage = '', panel;
  function choice() {
    return document.cookie.split(';').map(s => s.trim()).find(s => s.startsWith(preference + '='))?.split('=')[1] || '';
  }
  function save(value) {
    document.cookie = `${preference}=${value}; Path=/; Domain=codnanbaig.com; Max-Age=15552000; SameSite=Lax; Secure`;
  }
  function safeUrl(raw) {
    try { const u = new URL(raw); return /^https?:$/.test(u.protocol) ? u.origin + u.pathname : ''; } catch { return ''; }
  }
  function send(name, parameters) {
    if (isSupportPage() || !enabled || choice() !== 'yes' || typeof window.gtag !== 'function') return;
    window.gtag('event', name, { ...parameters, page_location: safeUrl(location.href), page_referrer: safeUrl(document.referrer) });
  }
  function pageView() {
    const page = safeUrl(location.href);
    if (!enabled || page === lastPage) return;
    lastPage = page;
    send('page_view', { page_title: document.title });
  }
  function enable() {
    enabled = true;
    window[disabled] = false;
    if (!loaded) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', id, { send_page_view: false, cookie_domain: 'codnanbaig.com', allow_google_signals: false, allow_ad_personalization_signals: false, page_location: safeUrl(location.href), page_referrer: safeUrl(document.referrer) });
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.append(script);
      loaded = true;
    }
    pageView();
  }
  function disable() {
    enabled = false;
    lastPage = '';
    window[disabled] = true;
    for (const name of document.cookie.split(';').map(s => s.trim().split('=')[0]).filter(n => n === '_ga' || n.startsWith('_ga_'))) {
      document.cookie = `${name}=; Path=/; Domain=codnanbaig.com; Max-Age=0; SameSite=Lax; Secure`;
      document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax; Secure`;
    }
  }
  function display() {
    if (panel?.isConnected) return;
    panel = document.createElement('section');
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Analytics preferences');
    panel.style.cssText = 'position:fixed;z-index:2147480000;top:max(8px,env(safe-area-inset-top));right:8px;max-width:min(360px,calc(100vw - 16px));padding:14px;background:#171b22;color:#fff;border:1px solid #969ba5;border-radius:12px;box-shadow:0 4px 20px #0007;font:14px/1.45 system-ui,sans-serif;box-sizing:border-box;text-align:left';
    const title = document.createElement('strong'); title.textContent = 'Optional website analytics';
    const body = document.createElement('p'); body.style.margin = '7px 0'; body.textContent = 'Allow Google Analytics to measure visits and project usage? Everything works if you decline.';
    const privacy = document.createElement('a'); privacy.href = 'https://codnanbaig.com/privacy'; privacy.textContent = 'Privacy notice'; privacy.style.cssText = 'color:#a5d8ff;text-decoration:underline';
    const buttons = document.createElement('div'); buttons.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-top:10px';
    function button(text, value) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = text;
      b.style.cssText = 'font:inherit;background:#293647;color:#fff;border:1px solid #b9c6d5;border-radius:6px;padding:8px 12px;cursor:pointer';
      b.addEventListener('click', () => { save(value); if (value === 'yes') enable(); else disable(); panel.remove(); });
      return b;
    }
    buttons.append(button('Decline', 'no'), button('Allow analytics', 'yes'));
    panel.append(title, body, privacy, buttons); document.body.append(panel);
  }
  document.addEventListener('click', event => {
    const link = event.target instanceof Element ? event.target.closest('a[data-analytics-settings],button[data-analytics-settings]') : null;
    if (link) { event.preventDefault(); display(); return; }
    const a = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (a && ['codnanbaig.com','www.codnanbaig.com'].includes(location.hostname)) {
      const host = new URL(a.href, location.href).hostname;
      const project = host === 'martfighter.codnanbaig.com' ? 'mart_fighter' : host === 'lamartiniere3d.codnanbaig.com' ? 'la_martiniere_3d' : '';
      if (project) send('project_open', { project });
    }
  });
  window.addEventListener('codnanbaig-page-view', pageView);
  window.addEventListener('popstate', pageView);
  window.addEventListener('codnanbaig-game-start', () => { if (location.hostname === 'martfighter.codnanbaig.com') send('game_start', { project: 'mart_fighter' }); });
  window.addEventListener('codnanbaig-campus-explore', () => { if (location.hostname === 'lamartiniere3d.codnanbaig.com') send('campus_explore', { project: 'la_martiniere_3d' }); });
  if (choice() === 'yes') enable();
  else if (choice() !== 'no') display();
})();
