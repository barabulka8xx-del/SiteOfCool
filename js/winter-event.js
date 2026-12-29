(()=>{'use strict';if(window.__scWinterEventLoaded)return;window.__scWinterEventLoaded=true;
const now=new Date();if(now<new Date('2026-12-20T00:00:00')||now>new Date('2027-01-15T23:59:59'))return;
const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const events={
'index.html':{title:'Новогодний марафон',desc:'Поймай подарки и проверь реакцию в зимнем событии.',icon:'🎁',target:'🎁',goal:10},
'roblox.html':{title:'Биржа: новогодний хайп',desc:'На бирже праздничный ажиотаж! Поймай подарки за 20 секунд.',icon:'🎁',target:'🎁',goal:12},
'cards.html':{title:'Праздничная битва мемов',desc:'Собери снежинки для праздничного стола.',icon:'❄️',target:'❄️',goal:10},
'court.html':{title:'Суд над Гринчем',desc:'Найди подарки, украденные Гринчем.',icon:'⚖️',target:'🎁',goal:10},
'gravity.html':{title:'Снежная гравитация',desc:'Собери снежинки для зимней планеты.',icon:'🪐',target:'❄️',goal:10},
'universe.html':{title:'Звёзды на ёлку',desc:'Верни звёзды на праздничную орбиту.',icon:'🌟',target:'⭐',goal:10},
'apocalypse.html':{title:'Ледяной апокалипсис',desc:'Останови ледяную волну и спаси праздник.',icon:'🧊',target:'🔥',goal:10},
'lemonade.html':{title:'Зимний лимонад',desc:'Собери ингредиенты для праздничного напитка.',icon:'🍹',target:'🍊',goal:10},
'button.html':{title:'Новогодний звонок',desc:'Разбуди праздничный колокольчик.',icon:'🔔',target:'🔔',goal:10},
'excuse.html':{title:'Дед Мороз опаздывает',desc:'Собери подарки, пока Дед Мороз ищет отмазку.',icon:'🎅',target:'🎁',goal:10}};
const cfg=events[page];if(!cfg)return;
const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,saveData=!!(navigator.connection&&navigator.connection.saveData);
if(!reduced&&!saveData){const snow=document.createElement('div');snow.className='sc-winter-snow';snow.setAttribute('aria-hidden','true');for(let i=0;i<13;i++){const f=document.createElement('span');f.className='sc-winter-flake';f.textContent=i%4===0?'❄':'·';f.style.setProperty('--x',Math.random()*100+'%');f.style.setProperty('--size',8+Math.random()*10+'px');f.style.setProperty('--opacity',.25+Math.random()*.5);f.style.setProperty('--duration',9+Math.random()*12+'s');f.style.setProperty('--delay',-Math.random()*18+'s');f.style.setProperty('--drift',Math.random()*90-45+'px');snow.append(f)}document.body.append(snow)}
let best=0;try{best=Number(localStorage.getItem('sc_winter_best_'+page))||0}catch(_){}
const banner=document.createElement(page==='index.html'?'section':'div');
if(page==='index.html'){banner.className='sc-winter-home';banner.innerHTML='<div class="sc-winter-home-icon">🎄</div><div class="sc-winter-home-copy"><div class="sc-winter-home-title">Зимний фестиваль Site Of Cool</div><div class="sc-winter-home-desc">Праздничные события уже начались во всех играх. '+cfg.goal+' подарков ждут!</div></div><button class="sc-winter-btn" type="button">Играть</button>';const title=document.querySelector('#main-app .site-title');if(title)title.insertAdjacentElement('afterend',banner);else document.body.prepend(banner)}
else{banner.className='sc-winter-pill';banner.innerHTML='<span>'+cfg.icon+' '+cfg.title+'</span><button type="button">Участвовать</button>';document.body.append(banner)}
const modal=document.createElement('div');modal.className='sc-winter-modal';modal.innerHTML='<div class="sc-winter-box" role="dialog" aria-modal="true" aria-label="Новогоднее событие"><h2>🎄 '+cfg.title+'</h2><p>'+cfg.desc+'</p><div class="sc-winter-stats"><span id="sc-winter-score">Собрано: 0/'+cfg.goal+'</span><span id="sc-winter-time">Время: 20с</span></div><div class="sc-winter-arena"><button class="sc-winter-target" type="button" aria-label="Поймать предмет">'+cfg.target+'</button></div><div class="sc-winter-result">Личный рекорд: '+best+'</div><div class="sc-winter-actions"><button class="primary" type="button" data-start>Начать</button><button type="button" data-close>Закрыть</button></div></div>';document.body.append(modal);
const arena=modal.querySelector('.sc-winter-arena'),target=modal.querySelector('.sc-winter-target'),scoreEl=modal.querySelector('#sc-winter-score'),timeEl=modal.querySelector('#sc-winter-time'),result=modal.querySelector('.sc-winter-result'),startBtn=modal.querySelector('[data-start]');let score=0,time=20,timer=null,playing=false;
function moveTarget(){target.style.left=Math.random()*Math.max(0,arena.clientWidth-62)+'px';target.style.top=Math.random()*Math.max(0,arena.clientHeight-62)+'px'}
function finish(){playing=false;clearInterval(timer);timer=null;target.disabled=true;if(score>best){best=score;try{localStorage.setItem('sc_winter_best_'+page,String(best))}catch(_){}}result.textContent=score>=cfg.goal?'🎉 Событие пройдено! Личный рекорд: '+best:'Время вышло. Результат: '+score+' · Рекорд: '+best;startBtn.textContent='Повторить';startBtn.disabled=false}
function begin(){clearInterval(timer);score=0;time=20;playing=true;target.disabled=false;scoreEl.textContent='Собрано: 0/'+cfg.goal;timeEl.textContent='Время: 20с';result.textContent='Личный рекорд: '+best;startBtn.textContent='Игра идёт…';startBtn.disabled=true;moveTarget();timer=setInterval(()=>{time--;timeEl.textContent='Время: '+time+'с';if(time<=0)finish()},1000)}
target.addEventListener('click',()=>{if(!playing)return;score++;scoreEl.textContent='Собрано: '+score+'/'+cfg.goal;moveTarget();if(score>=cfg.goal)finish()});
startBtn.addEventListener('click',begin);modal.querySelector('[data-close]').addEventListener('click',()=>{modal.classList.remove('open');playing=false;clearInterval(timer);timer=null;startBtn.disabled=false;target.disabled=true});
banner.addEventListener('click',()=>{modal.classList.add('open');startBtn.disabled=false;target.disabled=true;startBtn.textContent='Начать'});
modal.addEventListener('click',e=>{if(e.target===modal){modal.classList.remove('open');playing=false;clearInterval(timer);timer=null;startBtn.disabled=false;target.disabled=true}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open')){modal.classList.remove('open');playing=false;clearInterval(timer);timer=null;startBtn.disabled=false;target.disabled=true}});
})();