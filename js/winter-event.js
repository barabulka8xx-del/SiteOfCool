(()=>{'use strict';
if(window.__scWinterEventLoaded)return;window.__scWinterEventLoaded=true;
const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const events={
'index.html':{home:true},
'roblox.html':{id:'roblox',title:'Новогодний биржевой переполох',desc:'Отличай растущие акции от падающих котировок. Ошибка стоит жизни.',icon:'📈',target:'📈',decoy:'📉',goal:[12,13,15]},
'cards.html':{id:'cards',title:'Карточный переполох',desc:'Находи нужные карты среди ледяных подделок и ложных мастей.',icon:'🃏',target:'🃏',decoy:'🧊',goal:[8,9,10]},
'court.html':{id:'court',title:'Дело о пропавших подарках',desc:'Ищи настоящие улики. Поддельные доказательства от Гринча отнимают жизни.',icon:'⚖️',target:'📜',decoy:'🗑️',goal:[8,9,10]},
'gravity.html':{id:'gravity',title:'Гравитационный шторм',desc:'Лови звёзды на орбите и не касайся чёрных дыр.',icon:'🪐',target:'⭐',decoy:'🕳️',goal:[8,9,10]},
'universe.html':{id:'universe',title:'Спасение галактической ёлки',desc:'Собирай звёзды и уворачивайся от комет.',icon:'🌌',target:'🌟',decoy:'☄️',goal:[8,9,10]},
'apocalypse.html':{id:'apocalypse',title:'Ледяной апокалипсис',desc:'Находи источники тепла среди ледяных ловушек.',icon:'🔥',target:'🔥',decoy:'🧊',goal:[8,9,10]},
'lemonade.html':{id:'drinks',title:'Полярная кухня',desc:'Собирай правильные цитрусы для зимнего рецепта, избегай испорченных ингредиентов.',icon:'🍊',target:'🍊',decoy:'🥶',goal:[8,9,10]},
'button.html':{id:'button',title:'Операция «Колокольчик»',desc:'Найди праздничный звон среди ложных сигналов.',icon:'🔔',target:'🔔',decoy:'📣',goal:[8,9,10]},
'excuse.html':{id:'excuses',title:'Секретная доставка Деда Мороза',desc:'Отбирай настоящие посылки, не хватай пустые коробки.',icon:'🎁',target:'🎁',decoy:'📦',goal:[8,9,10]}
};
const cfg=events[page];if(!cfg)return;
const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,saveData=!!(navigator.connection&&navigator.connection.saveData);
if(!reduced&&!saveData){const snow=document.createElement('div');snow.className='sc-winter-snow';snow.setAttribute('aria-hidden','true');for(let i=0;i<15;i++){const f=document.createElement('span');f.className='sc-winter-flake';f.textContent=i%4===0?'❄':'·';f.style.setProperty('--x',Math.random()*100+'%');f.style.setProperty('--size',(8+Math.random()*10)+'px');f.style.setProperty('--opacity',(0.25+Math.random()*.5).toFixed(2));f.style.setProperty('--duration',(9+Math.random()*12)+'s');f.style.setProperty('--delay',(-Math.random()*18)+'s');f.style.setProperty('--drift',(Math.random()*90-45)+'px');snow.append(f)}document.body.append(snow)}
const modal=document.createElement('div');modal.className='sc-winter-modal';
if(cfg.home){
 const banner=document.createElement('section');banner.className='sc-winter-home';banner.innerHTML='<div class="sc-winter-home-icon">🎄</div><div class="sc-winter-home-copy"><div class="sc-winter-home-title">Глобальный новогодний фестиваль</div><div class="sc-winter-home-desc">9 разных испытаний · 3 этапа в каждом · 100 глобальных монет за каждую игру · титул за полный фестиваль.</div></div><button class="sc-winter-btn" type="button">Выбрать игру</button>';
 const title=document.querySelector('#main-app .site-title');if(title)title.insertAdjacentElement('afterend',banner);else document.body.prepend(banner);
 banner.querySelector('button').addEventListener('click',()=>{const grid=document.querySelector('#games-grid,.games-grid,#game-grid,.games-container');if(grid)grid.scrollIntoView({behavior:'smooth',block:'start'});else location.href='roblox.html'});
 return;
}
const banner=document.createElement('div');banner.className='sc-winter-pill';banner.innerHTML='<span>🎄 '+cfg.title+'</span><button type="button">Начать рейд</button>';
const loader=document.getElementById('loading-screen');if(loader)loader.insertAdjacentElement('afterend',banner);else document.body.insertBefore(banner,document.body.firstElementChild);
modal.innerHTML='<div class="sc-winter-box" role="dialog" aria-modal="true" aria-label="Новогодний фестиваль"><h2>🎄 '+cfg.title+'</h2><p>'+cfg.desc+'</p><p><b>3 этапа</b> · 27 целей · 90 секунд · только 3 ошибки.</p><div class="sc-winter-stats"><span data-score>0 / 27</span><span data-time>90 сек.</span><span data-lives>❤️❤️❤️</span></div><div class="sc-winter-stage">Этап 1 из 3 · 8 целей</div><div class="sc-winter-arena"></div><div class="sc-winter-result">Награда: <b>100 глобальных монет</b>. За все 9 игр — титул «Снежная легенда».</div><div class="sc-winter-actions"><button class="primary" type="button" data-start>Начать испытание</button><button type="button" data-close>Закрыть</button></div><p class="sc-winter-auth" data-auth></p></div>';
document.body.append(modal);
const arena=modal.querySelector('.sc-winter-arena'),scoreEl=modal.querySelector('[data-score]'),timeEl=modal.querySelector('[data-time]'),livesEl=modal.querySelector('[data-lives]'),stageEl=modal.querySelector('.sc-winter-stage'),result=modal.querySelector('.sc-winter-result'),startBtn=modal.querySelector('[data-start]'),authEl=modal.querySelector('[data-auth]');
let score=0,stage=0,stageScore=0,lives=3,time=90,timer=null,playing=false,apiToken='';
const total=cfg.goal.reduce((a,b)=>a+b,0);
function token(){try{return localStorage.getItem('auth_token')||''}catch(_){return ''}}
async function api(path,data){const t=token();if(!t)throw new Error('Войди в аккаунт, чтобы участвовать и получать глобальные монеты.');const response=await fetch((window.SOC_API_URL||'')+path,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+t},body:JSON.stringify(data)});let body={};try{body=await response.json()}catch(_){}if(!response.ok)throw new Error(body.error||'Сервер временно недоступен');return body}
function stats(){scoreEl.textContent=score+' / '+total;timeEl.textContent=time+' сек.';livesEl.textContent='❤️'.repeat(lives)+'🖤'.repeat(3-lives);stageEl.textContent='Этап '+(stage+1)+' из 3 · '+cfg.goal[stage]+' целей'}
function position(button){const x=Math.random()*Math.max(0,arena.clientWidth-64),y=Math.random()*Math.max(0,arena.clientHeight-64);button.style.left=x+'px';button.style.top=y+'px'}
function renderTargets(){arena.innerHTML='';const target=document.createElement('button');target.type='button';target.className='sc-winter-target';target.textContent=cfg.target;target.setAttribute('aria-label','Правильная цель');target.style.width=(stage===0?58:stage===1?50:43)+'px';target.style.height=target.style.width;target.addEventListener('click',correct);arena.append(target);const decoys=stage+1;for(let i=0;i<decoys;i++){const d=document.createElement('button');d.type='button';d.className='sc-winter-decoy';d.textContent=cfg.decoy;d.setAttribute('aria-label','Ловушка');d.style.width=(stage===2?48:54)+'px';d.style.height=d.style.width;d.addEventListener('click',wrong);arena.append(d)}[...arena.children].forEach(position)}
function correct(){if(!playing)return;score++;stageScore++;if(stageScore>=cfg.goal[stage]){if(stage===2){finishWin();return}stage++;stageScore=0;result.textContent='Этап пройден! Следующий быстрее — ловушек больше.'}stats();renderTargets()}
function wrong(){if(!playing)return;lives--;stats();if(lives<=0){finishLose('Слишком много ошибок. Осторожнее с ловушками!');return}renderTargets()}
function stop(){playing=false;clearInterval(timer);timer=null;arena.innerHTML='';startBtn.disabled=false}
function finishLose(message){stop();result.textContent=message+' Итог: '+score+'/'+total+'. Попробуй ещё раз.';startBtn.textContent='Повторить рейд'}
async function finishWin(){stop();startBtn.disabled=true;result.textContent='Проверяем результат на сервере…';try{const reward=await api('/events/winter/claim',{gameId:cfg.id,score,misses:3-lives});result.textContent='🏆 Испытание пройдено! +'+reward.reward+' глобальных монет. Баланс: '+reward.newBalance+'. Фестивалей пройдено: '+reward.completedGames+'/'+reward.totalGames+(reward.titleUnlocked?' · Получен титул «Снежная легенда»!':'');startBtn.textContent='Награда получена';startBtn.disabled=true}catch(e){result.textContent=e.message;startBtn.textContent='Повторить рейд';startBtn.disabled=false}}
async function begin(){startBtn.disabled=true;result.textContent='Подключаем событие…';try{await api('/events/winter/start',{gameId:cfg.id})}catch(e){result.textContent=e.message;startBtn.disabled=false;return}score=0;stage=0;stageScore=0;lives=3;time=90;playing=true;startBtn.textContent='Испытание идёт…';stats();renderTargets();result.textContent='Не нажимай на ловушки!';timer=setInterval(()=>{time--;stats();if(time<=0)finishLose('Время вышло.')},1000)}
startBtn.addEventListener('click',begin);
banner.querySelector('button').addEventListener('click',()=>{modal.classList.add('open');startBtn.disabled=false;startBtn.textContent='Начать испытание'});
modal.querySelector('[data-close]').addEventListener('click',()=>{stop();modal.classList.remove('open');startBtn.textContent='Начать испытание';startBtn.disabled=false});
modal.addEventListener('click',e=>{if(e.target===modal){stop();modal.classList.remove('open');startBtn.disabled=false}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open')){stop();modal.classList.remove('open');startBtn.disabled=false}});
})();