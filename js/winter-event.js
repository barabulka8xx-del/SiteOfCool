(()=>{'use strict';
if(window.__scWinterEventLoaded)return;window.__scWinterEventLoaded=true;
const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const events={
'roblox.html':{id:'roblox',title:'Биржевой переполох',desc:'Новогодняя биржа сошла с ума. Находи растущие котировки 📈 и не кликай по падающим 📉.',objective:'Найди 40 растущих котировок за 90 секунд. Ложные сигналы отнимают жизни.',target:'📈',decoy:'📉',goal:[12,13,15],image:0,reward:'100 глобальных монет'},
'cards.html':{id:'cards',title:'Карточный переполох',desc:'Мемные карты перемешались с ледяными ловушками. Проверь реакцию и внимательность.',objective:'Собери 40 правильных карт. Ледяная карта — ошибка.',target:'🃏',decoy:'🧊',goal:[12,13,15],image:1,reward:'100 глобальных монет'},
'court.html':{id:'court',title:'Дело о пропавших подарках',desc:'Из хранилища исчезли подарки. Находи настоящие улики и отбрасывай мусорные зацепки.',objective:'Найди 40 улик 📜. Не нажимай на ложные улики 🗑️.',target:'📜',decoy:'🗑️',goal:[12,13,15],image:0,reward:'100 глобальных монет'},
'gravity.html':{id:'gravity',title:'Гравитационный шторм',desc:'Звёздный пояс нестабилен: собирай звёзды, обходи чёрные дыры.',objective:'Собери 40 звёзд ⭐. Чёрные дыры — ловушки.',target:'⭐',decoy:'🕳️',goal:[12,13,15],image:1,reward:'100 глобальных монет'},
'universe.html':{id:'universe',title:'Спасение галактической ёлки',desc:'Космическая ёлка теряет свет. Верни звёзды на место, избегая комет.',objective:'Собери 40 звёзд 🌟. Не трогай кометы ☄️.',target:'🌟',decoy:'☄️',goal:[12,13,15],image:1,reward:'100 глобальных монет'},
'apocalypse.html':{id:'apocalypse',title:'Ледяной апокалипсис',desc:'Мороз накрыл базу. Ищи источники тепла, пока всё не замёрзло.',objective:'Собери 40 огней 🔥. Ледяные ловушки отнимают жизни.',target:'🔥',decoy:'🧊',goal:[12,13,15],image:0,reward:'100 глобальных монет'},
'lemonade.html':{id:'drinks',title:'Полярная кухня',desc:'Нужно приготовить зимний напиток. Отбирай свежие цитрусы и пропускай испорченные ингредиенты.',objective:'Собери 40 апельсинов 🍊. Замороженные продукты — ловушки.',target:'🍊',decoy:'🥶',goal:[12,13,15],image:0,reward:'100 глобальных монет'},
'button.html':{id:'button',title:'Операция «Колокольчик»',desc:'Среди десятков ложных сигналов спрятан настоящий праздничный звон.',objective:'Найди 40 колокольчиков 🔔. Не нажимай на громкоговорители 📣.',target:'🔔',decoy:'📣',goal:[12,13,15],image:1,reward:'100 глобальных монет'},
'excuse.html':{id:'excuses',title:'Секретная доставка',desc:'Посылки Деда Мороза перепутали. Найди подарки и оставь пустые коробки.',objective:'Собери 40 подарков 🎁. Пустые коробки — ловушки.',target:'🎁',decoy:'📦',goal:[12,13,15],image:0,reward:'100 глобальных монет'}
};
const games=Object.entries(events).map(([url,cfg])=>({...cfg,url,total:40}));
const cfg=events[page],home=page==='index.html';if(!home&&!cfg)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,saveData=!!(navigator.connection&&navigator.connection.saveData),motion=!reduced&&!saveData;
const photos=[
'https://images.unsplash.com/photo-1763393434891-2a0c38d4e5a1?auto=format&fit=crop&w=1200&q=82',
'https://images.unsplash.com/photo-1772550609948-0a9aa2f8b04f?auto=format&fit=crop&w=1200&q=82'
];
function addAtmosphere(){
 const layer=document.createElement('div');layer.className='sc-winter-atmosphere';layer.setAttribute('aria-hidden','true');
 const canvas=document.createElement('canvas');canvas.className='sc-winter-particle-canvas';layer.append(canvas);document.body.append(layer);
 const ctx=canvas.getContext('2d');let w=0,h=0,flakes=[],raf=0;
 function resize(){const d=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(d,0,0,d,0,0);flakes=Array.from({length:Math.min(110,Math.floor(w/5))},()=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*2.6,v:.45+Math.random()*1.25,drift:(Math.random()-.5)*.6,a:.25+Math.random()*.65}))}
 function draw(){ctx.clearRect(0,0,w,h);for(const p of flakes){p.y+=p.v;p.x+=p.drift+Math.sin(p.y*.012)*.25;if(p.y>h+5){p.y=-5;p.x=Math.random()*w}if(p.x>w+5)p.x=-5;if(p.x< -5)p.x=w+5;ctx.beginPath();ctx.fillStyle='rgba(238,249,255,'+p.a+')';ctx.shadowColor='rgba(175,225,255,.65)';ctx.shadowBlur=5;ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}ctx.shadowBlur=0;raf=requestAnimationFrame(draw)}
 if(motion){resize();draw();addEventListener('resize',resize,{passive:true})}
 const icons=[...document.querySelectorAll('.game-card,.banner')];
 icons.forEach((box,i)=>{box.classList.add('sc-snow-surface');box.style.setProperty('--snow-delay',(i*.6)+'s')});
 let depth=0;const snowTimer=setInterval(()=>{if(!document.body.contains(layer)){clearInterval(snowTimer);return}depth=Math.min(5,depth+1);icons.forEach((box,i)=>{box.style.setProperty('--snow-height',(Math.min(5,Math.max(0,depth-Math.floor(i/4)))*5)+'px')})},2500);
 return {layer,icons};
}
function makeFirework(x,y){if(!motion)return;const c=document.querySelector('.sc-winter-particle-canvas'),ctx=c&&c.getContext('2d');if(!ctx)return;const d=Math.min(devicePixelRatio||1,1.5),particles=Array.from({length:64},(_,i)=>({x,y,vx:Math.cos(i*Math.PI*2/64)*(1.3+Math.random()*3.3),vy:Math.sin(i*Math.PI*2/64)*(1.3+Math.random()*3.3),life:1,r:1+Math.random()*2,h:Math.floor(Math.random()*55+30)}));let frame=0;function tick(){frame++;particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.985;p.vy*=.985;p.life-=.018;if(p.life>0){ctx.beginPath();ctx.fillStyle='hsla('+p.h+',100%,70%,'+p.life+')';ctx.shadowColor='hsla('+p.h+',100%,70%,.9)';ctx.shadowBlur=12;ctx.arc(p.x,p.y,p.r*p.life,0,Math.PI*2);ctx.fill()}});if(frame<65)requestAnimationFrame(tick)}tick()}
function scheduleFireworks(){if(!motion)return;const launch=()=>{if(document.visibilityState!=='visible')return;makeFirework(innerWidth*(.18+Math.random()*.64),innerHeight*(.12+Math.random()*.38))};setTimeout(launch,7000+Math.random()*9000);setInterval(()=>{if(Math.random()<.72)launch()},24000+Math.random()*16000)}
if(home){const fx=addAtmosphere();scheduleFireworks();
 const banner=document.createElement('section');banner.className='sc-winter-home';banner.innerHTML='<div class="sc-winter-home-icon">❄</div><div class="sc-winter-home-copy"><div class="sc-winter-home-title">Зимний фестиваль</div><div class="sc-winter-home-desc">9 сюжетных испытаний · 3 этапа · награды за прохождение</div></div><button class="sc-winter-btn" type="button">Открыть Roadmap</button>';
 const title=document.querySelector('#main-app .site-title');if(title)title.insertAdjacentElement('afterend',banner);
 const roadmap=document.createElement('div');roadmap.className='sc-winter-modal';roadmap.innerHTML='<div class="sc-winter-box sc-winter-roadmap" role="dialog" aria-modal="true"><header class="sc-winter-road-head"><div><small>СЕЗОННОЕ СОБЫТИЕ · 2026</small><h2>Зимний маршрут</h2><p>Выбери испытание. Перед стартом откроется его описание и правила.</p></div><button type="button" data-close>✕</button></header><div class="sc-winter-road-grid" data-grid></div><div class="sc-winter-road-foot">Награда за первое прохождение каждой игры: <b>100 глобальных монет</b>. Все 9 заданий открывают титул «Снежная легенда».</div></div>';
 document.body.append(roadmap);const grid=roadmap.querySelector('[data-grid]');
 const detail=document.createElement('div');detail.className='sc-winter-detail-modal';detail.innerHTML='<article class="sc-winter-detail"><button class="sc-winter-detail-close" type="button">✕</button><div class="sc-winter-detail-photo"></div><div class="sc-winter-detail-body"><div class="sc-winter-detail-label">ЗАДАНИЕ ROADMAP</div><h2></h2><p class="sc-winter-detail-desc"></p><div class="sc-winter-detail-rule"></div><div class="sc-winter-detail-objective"></div><div class="sc-winter-detail-stages"></div><div class="sc-winter-detail-reward"></div><button type="button" class="sc-winter-detail-start">Перейти к заданию →</button></div></article>';
 document.body.append(detail);let chosen=null;
 function showDetail(g){chosen=g;const article=detail.querySelector('.sc-winter-detail');article.querySelector('.sc-winter-detail-photo').style.backgroundImage='linear-gradient(0deg,rgba(5,14,25,.65),transparent 70%),url("'+photos[g.image]+'")';article.querySelector('h2').textContent=g.title;article.querySelector('.sc-winter-detail-desc').textContent=g.desc;article.querySelector('.sc-winter-detail-objective').textContent='Цель: '+g.objective;article.querySelector('.sc-winter-detail-stages').innerHTML='<span>Этап 1 · 12 целей</span><span>Этап 2 · 13 целей</span><span>Финал · 15 целей</span><small>90 секунд · 3 жизни · за каждую ошибку теряется жизнь</small>';article.querySelector('.sc-winter-detail-reward').textContent='Награда: '+g.reward+' · однократно';detail.classList.add('open')}
 games.forEach((g,i)=>{const card=document.createElement('button');card.type='button';card.className='sc-winter-quest-card';card.innerHTML='<span class="sc-winter-quest-photo" style="background-image:linear-gradient(90deg,rgba(5,15,27,.2),rgba(5,15,27,.72)),url(&quot;'+photos[g.image]+'&quot;)"></span><span class="sc-winter-quest-number">'+String(i+1).padStart(2,'0')+'</span><span class="sc-winter-quest-icon">'+g.target+'</span><span class="sc-winter-quest-info"><b>'+g.title+'</b><small>'+g.desc+'</small><em>Открыть описание и правила →</em></span></button>';card.addEventListener('click',()=>showDetail(g));grid.append(card)});
 function closeRoad(){roadmap.classList.remove('open')}function closeDetail(){detail.classList.remove('open')}
 banner.querySelector('button').addEventListener('click',()=>roadmap.classList.add('open'));roadmap.querySelector('[data-close]').addEventListener('click',closeRoad);roadmap.addEventListener('click',e=>{if(e.target===roadmap)closeRoad()});detail.querySelector('.sc-winter-detail-close').addEventListener('click',closeDetail);detail.addEventListener('click',e=>{if(e.target===detail)closeDetail()});
 detail.querySelector('.sc-winter-detail-start').addEventListener('click',()=>{if(chosen)location.href=chosen.url+'?winter=1'});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDetail();closeRoad()}});
 // Snow gathering: rub the snow caps on cards to build a real draggable snowball.
 const snowball=document.createElement('div');snowball.className='sc-hand-snowball';snowball.setAttribute('aria-hidden','true');document.body.append(snowball);
 let gathering=false,dragging=false,charge=0,lastX=0,lastY=0,originX=0,originY=0,ballX=0,ballY=0,trail=[];
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 function positionBall(x,y){ballX=x;ballY=y;snowball.style.left=x+'px';snowball.style.top=y+'px';snowball.style.setProperty('--ball-size',(24+charge*.42)+'px');snowball.classList.toggle('formed',charge>=100)}
 function collectAt(x,y){const hit=document.elementFromPoint(x,y);const card=hit&&hit.closest('.game-card.sc-snow-surface,.banner.sc-snow-surface');if(!card)return false;const r=card.getBoundingClientRect();if(y>r.top+58)return false;return true}
 function pointerDown(e){
   if(charge>=100&&Math.hypot(e.clientX-ballX,e.clientY-ballY)<58){dragging=true;originX=e.clientX;originY=e.clientY;lastX=e.clientX;lastY=e.clientY;snowball.classList.add('held');e.preventDefault();return}
   if(!collectAt(e.clientX,e.clientY))return;
   gathering=true;lastX=e.clientX;lastY=e.clientY;positionBall(e.clientX,e.clientY);snowball.classList.add('visible','gathering');e.preventDefault();
 }
 function pointerMove(e){
   if(gathering){
     const dx=e.clientX-lastX,dy=e.clientY-lastY,dist=Math.hypot(dx,dy);
     if(collectAt(e.clientX,e.clientY)){charge=clamp(charge+dist*.9,0,100);positionBall(e.clientX,e.clientY);for(let i=0;i<Math.min(3,Math.ceil(dist/8));i++){const p=document.createElement('i');p.className='sc-snow-gather-particle';p.style.left=(e.clientX+(Math.random()-.5)*24)+'px';p.style.top=(e.clientY+(Math.random()-.5)*16)+'px';document.body.append(p);setTimeout(()=>p.remove(),450)}}
     lastX=e.clientX;lastY=e.clientY;e.preventDefault();return;
   }
   if(dragging){positionBall(e.clientX,e.clientY);lastX=e.clientX;lastY=e.clientY;e.preventDefault()}
 }
 function pointerUp(e){
   if(gathering){gathering=false;snowball.classList.remove('gathering');if(charge>=100)snowball.classList.add('formed');return}
   if(!dragging)return;dragging=false;snowball.classList.remove('held');
   const dx=e.clientX-originX,dy=e.clientY-originY;
   if(Math.hypot(dx,dy)>18){
     const ball=document.createElement('div');ball.className='sc-thrown-snowball';ball.style.left=(ballX-((24+charge*.42)/2))+'px';ball.style.top=(ballY-((24+charge*.42)/2))+'px';ball.style.width=ball.style.height=(24+charge*.42)+'px';document.body.append(ball);
     const endX=clamp(e.clientX,0,innerWidth),endY=clamp(e.clientY,0,innerHeight);
     ball.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+(endX-ballX)+'px,'+(endY-ballY)+'px) scale(.35)',opacity:.15}],{duration:520,easing:'cubic-bezier(.18,.72,.25,1)'});
     for(let i=0;i<22;i++){const p=document.createElement('i');p.className='sc-snow-particle';p.style.left=endX+'px';p.style.top=endY+'px';p.style.setProperty('--tx',((Math.random()-.5)*100)+'px');p.style.setProperty('--ty',((Math.random()-.5)*100)+'px');document.body.append(p);setTimeout(()=>p.remove(),700)}
     setTimeout(()=>ball.remove(),550);charge=0;snowball.classList.remove('visible','formed');
   }
 }
 document.addEventListener('pointerdown',pointerDown,{passive:false});
 document.addEventListener('pointermove',pointerMove,{passive:false});
 document.addEventListener('pointerup',pointerUp,{passive:false});
 document.addEventListener('pointercancel',pointerUp,{passive:false});
 document.querySelectorAll('.sc-snowball-hud,.sc-snowball-status').forEach(el=>el.remove());
 return;
}
addAtmosphere();scheduleFireworks();
const road=document.createElement('div');road.className='sc-winter-pill';road.innerHTML='<span>Зимнее испытание: '+cfg.title+'</span><button type="button">Описание задания</button>';document.body.prepend(road);
const detail=document.createElement('div');detail.className='sc-winter-detail-modal';detail.innerHTML='<article class="sc-winter-detail"><button class="sc-winter-detail-close" type="button">✕</button><div class="sc-winter-detail-photo"></div><div class="sc-winter-detail-body"><div class="sc-winter-detail-label">ЗАДАНИЕ ROADMAP</div><h2>'+cfg.title+'</h2><p class="sc-winter-detail-desc">'+cfg.desc+'</p><div class="sc-winter-detail-objective">Цель: '+cfg.objective+'</div><div class="sc-winter-detail-stages"><span>Этап 1 · 12 целей</span><span>Этап 2 · 13 целей</span><span>Финал · 15 целей</span><small>90 секунд · 3 жизни</small></div><div class="sc-winter-detail-reward">Награда: 100 глобальных монет</div><button type="button" class="sc-winter-detail-start">Начать испытание →</button></div></article>';document.body.append(detail);
 detail.querySelector('.sc-winter-detail-photo').style.backgroundImage='linear-gradient(0deg,rgba(5,14,25,.65),transparent 70%),url("'+photos[cfg.image]+'")';
 const play=document.createElement('div');play.className='sc-winter-modal';play.innerHTML='<div class="sc-winter-box sc-winter-play"><div class="sc-winter-play-head"><b>МИССИЯ</b><button type="button" data-close>✕</button></div><h2>'+cfg.title+'</h2><p>'+cfg.objective+'</p><div class="sc-winter-stage-track"><span>12 целей</span><span>13 целей</span><span>15 целей</span></div><div class="sc-winter-stats"><span data-score>0 / 40</span><span data-time>90 сек.</span><span data-lives>♥ ♥ ♥</span></div><div class="sc-winter-arena"></div><div class="sc-winter-result">100 глобальных монет за первое прохождение.</div><button class="sc-winter-play-start" type="button" data-start>Начать</button></div>';document.body.append(play);
 const arena=play.querySelector('.sc-winter-arena'),scoreEl=play.querySelector('[data-score]'),timeEl=play.querySelector('[data-time]'),livesEl=play.querySelector('[data-lives]'),result=play.querySelector('.sc-winter-result'),start=play.querySelector('[data-start]');let score=0,stage=0,stageScore=0,lives=3,time=90,timer=null,playing=false;
 function token(){try{return localStorage.getItem('auth_token')||''}catch(_){return ''}}
 async function api(path,data){const t=token();if(!t)throw new Error('Сначала войди в аккаунт, чтобы участвовать и получать награду.');const r=await fetch((window.SOC_API_URL||'')+path,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+t},body:JSON.stringify(data)});let b={};try{b=await r.json()}catch(_){}if(!r.ok)throw new Error(b.error||'Сервер временно недоступен');return b}
 function stats(){scoreEl.textContent=score+' / 40';timeEl.textContent=time+' сек.';livesEl.textContent='♥ '.repeat(lives)+'♡ '.repeat(3-lives)}
 function place(el){el.style.left=Math.random()*Math.max(0,arena.clientWidth-62)+'px';el.style.top=Math.random()*Math.max(0,arena.clientHeight-62)+'px'}
 function targets(){arena.innerHTML='';const a=document.createElement('button');a.className='sc-winter-target';a.type='button';a.textContent=cfg.target;a.addEventListener('click',hit);arena.append(a);for(let i=0;i<stage+1;i++){const b=document.createElement('button');b.className='sc-winter-decoy';b.type='button';b.textContent=cfg.decoy;b.addEventListener('click',miss);arena.append(b)}[...arena.children].forEach(place)}
 function hit(){if(!playing)return;score++;stageScore++;if(stageScore>=cfg.goal[stage]){if(stage===2){win();return}stage++;stageScore=0;result.textContent='Этап пройден. Следующий быстрее!'}stats();targets()}
 function miss(){if(!playing)return;lives--;stats();if(lives<=0){lose('Все жизни потрачены.');return}targets()}
 function stop(){playing=false;clearInterval(timer);timer=null;arena.innerHTML='';start.disabled=false}
 function lose(msg){stop();result.textContent=msg+' Результат: '+score+'/40. Попробуй ещё раз.';start.textContent='Повторить'}
 async function win(){stop();start.disabled=true;result.textContent='Проверяем прохождение…';try{const b=await api('/events/winter/claim',{gameId:cfg.id,score,misses:3-lives});result.textContent='Зачислено: +'+b.reward+' монет. Баланс: '+b.newBalance+'. Испытаний пройдено: '+b.completedGames+'/'+b.totalGames+(b.titleUnlocked?' · Титул «Снежная легенда» открыт!':'');start.textContent='Награда получена'}catch(e){result.textContent=e.message;start.disabled=false;start.textContent='Повторить'}}
 async function begin(){start.disabled=true;result.textContent='Запускаем испытание…';try{await api('/events/winter/start',{gameId:cfg.id})}catch(e){result.textContent=e.message;start.disabled=false;return}score=0;stage=0;stageScore=0;lives=3;time=90;playing=true;start.textContent='Испытание идёт';stats();targets();timer=setInterval(()=>{time--;stats();if(time<=0)lose('Время вышло.')},1000)}
 function openPlay(){play.classList.add('open');start.disabled=false;start.textContent='Начать'}
 road.querySelector('button').addEventListener('click',()=>detail.classList.add('open'));
 detail.querySelector('.sc-winter-detail-close').addEventListener('click',()=>detail.classList.remove('open'));
 detail.querySelector('.sc-winter-detail-start').addEventListener('click',()=>{detail.classList.remove('open');openPlay()});
 play.querySelector('[data-close]').addEventListener('click',()=>{stop();play.classList.remove('open')});start.addEventListener('click',begin);
 if(new URLSearchParams(location.search).get('winter')==='1')setTimeout(()=>detail.classList.add('open'),500);
})();