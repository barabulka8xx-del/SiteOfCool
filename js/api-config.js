/* Shared SiteOfCool API endpoint configuration. Keep the HTTPS Worker proxy here. */
(function(){
  'use strict';
  const workerUrl='https://solitary-math-e969.potapivan1999.workers.dev';
  const backendUrl='http://node.waifly.com:27490/api';
  window.SOC_API_URL=workerUrl+'/?url='+backendUrl;

  // Show a clear loading screen for API requests caused by a user's action.
  // Background polling and automatic page-load requests do not trigger it.
  const nativeFetch = window.fetch.bind(window);
  let userActionUntil = 0;
  let pendingUserRequests = 0;
  let hideTimer = null;
  let hardStopTimer = null;

  function ensureLoadingOverlay(){
    if(document.getElementById('soc-server-loading')) return;
    const style=document.createElement('style');
    style.id='soc-server-loading-style';
    style.textContent=`
      #soc-server-loading{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;padding:24px;background:rgba(4,9,16,.82);backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);font-family:Arial,sans-serif}
      #soc-server-loading .soc-loading-card{width:min(330px,100%);padding:28px 22px;border:1px solid rgba(79,172,254,.38);border-radius:20px;background:linear-gradient(145deg,#142331,#0b121c);box-shadow:0 18px 60px rgba(0,0,0,.5);text-align:center;color:#fff}
      #soc-server-loading .soc-loading-spinner{width:42px;height:42px;margin:0 auto 18px;border:4px solid rgba(79,172,254,.2);border-top-color:#4facfe;border-radius:50%;animation:socServerSpin .8s linear infinite}
      #soc-server-loading .soc-loading-title{font-size:17px;font-weight:700;margin-bottom:9px}
      #soc-server-loading .soc-loading-note{font-size:13px;line-height:1.5;color:#aab8c7}
      @keyframes socServerSpin{to{transform:rotate(360deg)}}
      @media(prefers-reduced-motion:reduce){#soc-server-loading .soc-loading-spinner{animation-duration:2s}}
    `;
    document.head.appendChild(style);
    const overlay=document.createElement('div');
    overlay.id='soc-server-loading';
    overlay.setAttribute('role','status');
    overlay.setAttribute('aria-live','polite');
    overlay.innerHTML='<div class="soc-loading-card"><div class="soc-loading-spinner"></div><div class="soc-loading-title">Подключаемся к серверу…</div><div class="soc-loading-note">Первое подключение после перерыва может занять до 30 секунд. Пожалуйста, подождите.</div></div>';
    document.body.appendChild(overlay);
  }

  function showLoading(){
    if(!document.body) return;
    ensureLoadingOverlay();
    const overlay=document.getElementById('soc-server-loading');
    if(overlay) overlay.style.display='flex';
    clearTimeout(hideTimer);
    clearTimeout(hardStopTimer);
    hardStopTimer=setTimeout(hideLoading,120000);
  }
  function hideLoading(){
    clearTimeout(hideTimer);
    clearTimeout(hardStopTimer);
    const overlay=document.getElementById('soc-server-loading');
    if(overlay) overlay.style.display='none';
  }
  function scheduleHide(){
    if(pendingUserRequests>0) return;
    clearTimeout(hideTimer);
    hideTimer=setTimeout(()=>{if(pendingUserRequests===0)hideLoading()},500);
  }

  document.addEventListener('pointerdown',()=>{userActionUntil=Date.now()+2500},true);
  document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')userActionUntil=Date.now()+2500},true);

  window.fetch=async function(input,init){
    const url=typeof input==='string'?input:(input&&input.url)||'';
    const isApiRequest=url.includes(workerUrl)||url.includes('/api/');
    const isUserAction=isApiRequest&&Date.now()<userActionUntil;
    if(isUserAction){pendingUserRequests++;showLoading()}
    try{
      return await nativeFetch(input,init);
    }finally{
      if(isUserAction){pendingUserRequests=Math.max(0,pendingUserRequests-1);scheduleHide()}
    }
  };
})();