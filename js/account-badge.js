/* Displays the signed-in verified account in game screens. */
(() => {
  'use strict';
  const token = localStorage.getItem('auth_token');
  const api = window.SOC_API_URL;
  if (!token || !api) return;

  fetch(api + '/user/profile', {
    headers: { Authorization: 'Bearer ' + token },
    cache: 'no-store'
  }).then(response => response.ok ? response.json() : null)
    .then(profile => {
      if (!profile || !profile.isVerified) return;
      const badge = document.createElement('div');
      badge.textContent = (profile.displayName || profile.username || 'Аккаунт') + ' ✓';
      badge.title = 'Официальный аккаунт SiteOfCool';
      badge.setAttribute('aria-label', 'Официальный аккаунт SiteOfCool');
      badge.style.cssText = [
        'position:fixed',
        'top:calc(env(safe-area-inset-top, 0px) + 8px)',
        'left:10px',
        'z-index:2147483000',
        'max-width:55vw',
        'overflow:hidden',
        'text-overflow:ellipsis',
        'white-space:nowrap',
        'padding:5px 9px',
        'border:1px solid rgba(85,217,255,.45)',
        'border-radius:999px',
        'background:rgba(5,15,28,.78)',
        'color:#eafaff',
        'font:600 11px system-ui,sans-serif',
        'pointer-events:none',
        'backdrop-filter:blur(8px)'
      ].join(';');
      const mark = document.createElement('span');
      mark.textContent = ' ✓';
      mark.style.cssText = 'color:#55d9ff;font-weight:900';
      badge.appendChild(mark);
      document.body.appendChild(badge);
    })
    .catch(() => {});
})();
