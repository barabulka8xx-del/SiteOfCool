(()=>{'use strict';
if(window.__scWinterEventLoaded)return;window.__scWinterEventLoaded=true;
const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const events={
'roblox.html':{id:'roblox',title:'Новогодний биржевой переполох',desc:'Отличай растущие акции от падающих котировок.',icon:'📈',target:'📈',decoy:'📉',goal:[12,13,15]},
'cards.html':{id:'cards',title:'Карточный переполох',desc:'Находи нужные карты среди ледяных подделок.',icon:'🃏',target:'🃏',decoy:'🧊',goal:[12,13,15]},
'court.html':{id:'court',title:'Дело о пропавших подарках',desc:'Ищи настоящие улики, не верь Гринчу.',icon:'⚖️',target:'📜',decoy:'🗑️',goal:[12,13,15]},
'gravity.html':{id:'gravity',title:'Гравитационный шторм',desc:'Лови звёзды и не касайся чёрных дыр.',icon:'🪐',target:'⭐',decoy:'🕳️',goal:[12,13,15]},
'universe.html':{id:'universe',title:'Спасение галактической ёлки',desc:'Собирай звёзды и уворачивайся от комет.',icon:'🌌',target:'🌟',decoy:'☄️',goal:[12,13,15]},
'apocalypse.html':{id:'apocalypse',title:'Ледяной апокалипсис',desc:'Находи источники тепла среди ледяных ловушек.',icon:'🔥',target:'🔥',decoy:'🧊',goal:[12,13,15]},
'lemonade.html':{id:'drinks',title:'Полярная кухня',desc:'Собирай цитрусы для зимнего рецепта.',icon:'🍊',target:'🍊',decoy:'🥶',goal:[12,13,15]},
'button.html':{id:'button',title:'Операция «Колокольчик»',desc:'Найди праздничный звон среди ложных сигналов.',icon:'🔔',target:'🔔',decoy:'📣',goal:[12,13,15]},
'excuse.html':{id:'excuses',title:'Секретная доставка Деда Мороза',desc:'Отбирай настоящие посылки, не хватай пустые коробки.',icon:'🎁',target:'🎁',decoy:'📦',goal:[12,13,15]}
};
const games=Object.entries(events).map(([url,cfg])=>({...cfg,url,total:cfg.goal.reduce((a,b)=>a+b,0)}));
const cfg=events[page],home=page==='index.html';if(!home&&!cfg)return;
const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,saveData=!!(navigator.connection&&navigator.connection.saveData),effects=!reduced&&!saveData;
if(effects){const snow=document.createElement('div');snow.className='sc-winter-snow';snow.setAttribute('aria-hidden','true');for(let i=0;i<18;i++){const f=document.createElement('span');f.className='sc-winter-flake';f.textContent=i%4===0?'❄':'·';f.style.setProperty('--x',Math.random()*100+'%');f.style.setProperty('--size',(8+Math.random()*10)+'px');f.style.setProperty('--opacity',(0.25+Math.random()*.5).toFixed(2));f.style.setProperty('--duration',(9+Math.random()*12)+'s');f.style.setProperty('--delay',(-Math.random()*18)+'s');f.style.setProperty('--drift',(Math.random()*90-45)+'px');snow.append(f)}document.body.append(snow)}
function fireworks(){if(!effects||document.documentElement.classList.contains('sc-effects-off'))return;const f=document.createElement('div');f.className='sc-winter-firework';f.style.left=(10+Math.random()*80)+'%';f.style.top=(12+Math.random()*42)+'%';f.textContent=['✨','🎆','🎇','💥'][Math.floor(Math.random()*4)];document.body.append(f);setTimeout(()=>f.remove(),1500)}
if(effects){setTimeout(fireworks,9000+Math.random()*10000);setInterval(()=>{if(Math.random()>.35)fireworks()},26000+Math.random()*14000)}
const modal=document.createElement('div');modal.className='sc-winter-modal';
modal.innerHTML='<div class="sc-winter-box sc-winter-roadmap" role="dialog" aria-modal="true" aria-label="Новогодний Roadmap"><div class="sc-winter-topline"><span>❄ WINTER UPDATE 2026 ❄</span><button type="button" data-close aria-label="Закрыть">✕</button></div><div class="sc-winter-hero"><div class="sc-winter-kicker">СЕЗОННОЕ СОБЫТИЕ</div><h2>🎄 Зимний Roadmap</h2><p>Выбирай игру, проходи три этапа и забирай награды. Гринч уже пытается всё испортить.</p><div class="sc-winter-meme-row"><span>🧌 Гринч на стажировке</span><span>💀 +100 ауры</span><span>☃️ Снеговик одобряет</span></div></div><div class="sc-winter-progress"><b>ТВОЙ МАРШРУТ</b><span>9 испытаний · 900 монет · секретный титул</span></div><div class="sc-winter-road-list" data-road-list></div><div class="sc-winter-road-footer"><span>🎁 За каждую игру — 100 глобальных монет</span><span>🏆 Все 9 игр — «Снежная легенда»</span></div></div>';
document.body.append(modal);
const list=modal.querySelector('[data-road-list]');
let selected=cfg?games.find(g=>g.id===cfg.id):null;
games.forEach((g,i)=>{const card=document.createElement('button');card.type='button';card.className='sc-winter-road-card'+(selected&&selected.id===g.id?' selected':'');card.dataset.game=g.id;card.innerHTML='<span class="sc-winter-road-num">'+String(i+1).padStart(2,'0')+'</span><span class="sc-winter-road-icon">'+g.icon+'</span><span class="sc-winter-road-copy"><b>'+g.title+'</b><small>'+g.desc+'</small><em>Этапы: '+g.goal.map((n,j)=>' '+(j+1)+': '+n+' целей').join(' · ')+'</em></span><span class="sc-winter-road-check">○</span>';card.addEventListener('click',()=>{selected=g;list.querySelectorAll('.sc-winter-road-card').forEach(x=>{x.classList.toggle('selected',x===card);x.querySelector('.sc-winter-road-check').textContent=x===card?'●':'○'})});list.append(card)});
const footer=document.createElement('div');footer.className='sc-winter-road-action';footer.innerHTML='<button type="button" data-go>Выбрать испытание →</button>';modal.querySelector('.sc-winter-road-footer').after(footer);
function openRoad(){modal.classList.add('open');if(cfg){selected=games.find(g=>g.id===cfg.id);list.querySelectorAll('.sc-winter-road-card').forEach(c=>{c.classList.toggle('selected',c.dataset.game===cfg.id);c.querySelector('.sc-winter-road-check').textContent=c.dataset.game===cfg.id?'●':'○'})}}
function closeRoad(){modal.classList.remove('open')}
modal.querySelector('[data-close]').addEventListener('click',closeRoad);
modal.addEventListener('click',e=>{if(e.target===modal)closeRoad()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeRoad()});
footer.querySelector('[data-go]').addEventListener('click',()=>{if(!selected)return;if(home){location.href=selected.url+'?winter=1';return}if(selected.id!==cfg.id){location.href=selected.url+'?winter=1';return}closeRoad();showGame()});
if(home){
 const banner=document.createElement('section');banner.className='sc-winter-home';banner.innerHTML='<div class="sc-winter-home-icon">🎄</div><div class="sc-winter-home-copy"><div class="sc-winter-home-title">Глобальный новогодний фестиваль</div><div class="sc-winter-home-desc">9 испытаний · 3 этапа · 100 монет за каждую игру · секретный титул.</div></div><button class="sc-winter-btn" type="button">Открыть Roadmap</button>';
 const title=document.querySelector('#main-app .site-title');if(title)title.insertAdjacentElement('afterend',banner);else document.body.prepend(banner);
 banner.querySelector('button').addEventListener('click',openRoad);
 const stickers=document.createElement('div');stickers.className='sc-winter-stickers';stickers.innerHTML='<span>🧌 Гринч украл вайб</span><span>🐸 лягушка в отпуске</span><span>🗿 sigma-снеговик</span>';banner.after(stickers);
 // Snow gathers on game icons; three taps form a throwable snowball.
 let snowCount=0,ball=null,throwMode=false;
 const snowBtn=document.createElement('button');snowBtn.type='button';snowBtn.className='sc-snowball-maker';snowBtn.textContent='☃️ Слепить снежок (0/3)';document.body.append(snowBtn);
 function updateSnow(){snowBtn.textContent=snowCount>=3?'❄️ Снежок готов — бросить!':'☃️ Слепить снежок ('+snowCount+'/3)';snowBtn.classList.toggle('ready',snowCount>=3)}
 document.addEventListener('click',e=>{const icon=e.target.closest('.game-icon,.banner-icon');if(!icon||throwMode)return;e.preventDefault();e.stopPropagation();snowCount=Math.min(3,snowCount+1);let pile=icon.parentElement.querySelector('.sc-icon-snow');if(!pile){pile=document.createElement('span');pile.className='sc-icon-snow';pile.setAttribute('aria-hidden','true');icon.parentElement.append(pile)}pile.dataset.level=String(snowCount);pile.textContent='❄'.repeat(snowCount);updateSnow()},true);
 snowBtn.addEventListener('click',()=>{if(snowCount<3){if(window.showToast)window.showToast('Нажми на игровые иконки ещё '+(3-snowCount)+' раза, чтобы собрать снег.');return}throwMode=true;snowBtn.textContent='🎯 Нажми в любое место, чтобы бросить!';document.body.classList.add('sc-throw-mode')});
 document.addEventListener('click',e=>{if(!throwMode)return;if(e.target===snowBtn)return;const b=document.createElement('span');b.className='sc-flying-snowball';b.textContent='❄️';b.style.left=(e.clientX-15)+'px';b.style.top=(e.clientY-15)+'px';document.body.append(b);setTimeout(()=>b.remove(),700);throwMode=false;snowCount=0;document.querySelectorAll('.sc-icon-snow').forEach(x=>x.remove());document.body.classList.remove('sc-throw-mode');updateSnow();if(effects)fireworks()},true);
 return;
}
const banner=document.createElement('div');banner.className='sc-winter-pill';banner.innerHTML='<span>🎄 '+cfg.title+'</span><button type="button">Roadmap</button>';
const loader=document.getElementById('loading-screen');if(loader)loader.insertAdjacentElement('afterend',banner);else document.body.insertBefore(banner,document.body.firstElementChild);
const gameModal=document.createElement('div');gameModal.className='sc-winter-modal sc-winter-play-modal';gameModal.innerHTML='<div class="sc-winter-box"><div class="sc-winter-topline"><span>❄ ВЫПОЛНЕНИЕ МИССИИ</span><button type="button" data-play-close>✕</button></div><h2>🎯 '+cfg.title+'</h2><p>'+cfg.desc+'</p><div class="sc-winter-stage-map"><div>① Разминка <b>12 целей</b></div><div>② Сложнее <b>13 целей</b></div><div>③ Финальный босс <b>15 целей</b></div></div><p>90 секунд · 3 жизни · 40 целей. Не кликай по ловушкам!</p><div class="sc-winter-stats"><span data-score>0 / 40</span><span data-time>90 сек.</span><span data-lives>❤️❤️❤️</span></div><div class="sc-winter-arena"></div><div class="sc-winter-result">🏆 Награда: <b>100 глобальных монет</b>. За все 9 игр — титул «Снежная легенда».</div><div class="sc-winter-actions"><button class="primary" type="button" data-start>Начать испытание</button><button type="button" data-roadmap>К Roadmap</button></div></div>';
document.body.append(gameModal);
const arena=gameModal.querySelector('.sc-winter-arena'),scoreEl=gameModal.querySelector('[data-score]'),timeEl=gameModal.querySelector('[data-time]'),livesEl=gameModal.querySelector('[data-lives]'),result=gameModal.querySelector('.sc-winter-result'),startBtn=gameModal.querySelector('[data-start]');
let score=0,stage=0,stageScore=0,lives=3,time=90,timer=null,playing=false;
const total=cfg.goal.reduce((a,b)=>a+b,0);
function token(){try{return localStorage.getItem('auth_token')||''}catch(_){return ''}}
async function api(path,data){const t=token();if(!t)throw new Error('Войди в аккаунт, чтобы участвовать и получать глобальные монеты.');const response=await fetch((window.SOC_API_URL||'')+path,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+t},body:JSON.stringify(data)});let body={};try{body=await response.json()}catch(_){}if(!response.ok)throw new Error(body.error||'Сервер временно недоступен');return body}
function stats(){scoreEl.textContent=score+' / '+total;timeEl.textContent=time+' сек.';livesEl.textContent='❤️'.repeat(lives)+'🖤'.repeat(3-lives)}
function position(button){button.style.left=Math.random()*Math.max(0,arena.clientWidth-64)+'px';button.style.top=Math.random()*Math.max(0,arena.clientHeight-64)+'px'}
function renderTargets(){arena.innerHTML='';const target=document.createElement('button');target.type='button';target.className='sc-winter-target';target.textContent=cfg.target;target.addEventListener('click',correct);arena.append(target);for(let i=0;i<=stage;i++){const d=document.createElement('button');d.type='button';d.className='sc-winter-decoy';d.textContent=cfg.decoy;d.addEventListener('click',wrong);arena.append(d)}[...arena.children].forEach(position)}
function correct(){if(!playing)return;score++;stageScore++;if(stageScore>=cfg.goal[stage]){if(stage===2){finishWin();return}stage++;stageScore=0;result.textContent='Этап пройден! Следующий уровень сложнее.'}stats();renderTargets()}
function wrong(){if(!playing)return;lives--;stats();if(lives<=0){finishLose('Три ошибки! Миссия провалена.');return}renderTargets()}
function stop(){playing=false;clearInterval(timer);timer=null;arena.innerHTML='';startBtn.disabled=false}
function finishLose(message){stop();result.textContent=message+' Итог: '+score+'/'+total+'. Попробуй ещё раз.';startBtn.textContent='Повторить испытание'}
async function finishWin(){stop();startBtn.disabled=true;result.textContent='Проверяем результат на сервере…';try{const reward=await api('/events/winter/claim',{gameId:cfg.id,score,misses:3-lives});result.textContent='🏆 +'+reward.reward+' глобальных монет. Баланс: '+reward.newBalance+'. Пройдено: '+reward.completedGames+'/'+reward.totalGames+(reward.titleUnlocked?' · Титул «Снежная легенда» получен!':'');startBtn.textContent='Награда получена';startBtn.disabled=true}catch(e){result.textContent=e.message;startBtn.textContent='Повторить испытание';startBtn.disabled=false}}
async function begin(){startBtn.disabled=true;result.textContent='Подключаем событие…';try{await api('/events/winter/start',{gameId:cfg.id})}catch(e){result.textContent=e.message;startBtn.disabled=false;return}score=0;stage=0;stageScore=0;lives=3;time=90;playing=true;startBtn.textContent='Испытание идёт…';stats();renderTargets();result.textContent='Вперёд! Не попадайся на ловушки.';timer=setInterval(()=>{time--;stats();if(time<=0)finishLose('Время вышло.')},1000)}
function showGame(){gameModal.classList.add('open');startBtn.disabled=false;startBtn.textContent='Начать испытание'}
banner.querySelector('button').addEventListener('click',openRoad);
startBtn.addEventListener('click',begin);
gameModal.querySelector('[data-roadmap]').addEventListener('click',()=>{stop();gameModal.classList.remove('open');openRoad()});
gameModal.querySelector('[data-play-close]').addEventListener('click',()=>{stop();gameModal.classList.remove('open')});
gameModal.addEventListener('click',e=>{if(e.target===gameModal){stop();gameModal.classList.remove('open')}});
if(new URLSearchParams(location.search).get('winter')==='1')setTimeout(openRoad,500);
})();