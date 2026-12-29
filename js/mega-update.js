/* SiteOfCool Mega Update — search, favourites and lightweight interaction polish */
(()=>{'use strict';
const safeRead=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key)||'null');return v??fallback}catch(_){return fallback}};
const safeWrite=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch(_){}};
const lowMotion=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)||!!(navigator.connection&&navigator.connection.saveData);
const root=document.documentElement;
const effectsSaved=localStorage.getItem('soc_effects_enabled');
if(effectsSaved==='false'||lowMotion)root.classList.add('sc-effects-off');
const app=document.getElementById('main-app');
if(app){
 const list=app.querySelector('.games-list');
 if(list){
  const tools=document.createElement('section');tools.className='sc-mega-tools';tools.innerHTML='<input class="sc-mega-search" type="search" placeholder="🔎 Найти игру..." aria-label="Поиск игр" autocomplete="off"><div class="sc-mega-tool-row"><button type="button" class="sc-mega-tool active" data-filter="all">🎮 Все игры</button><button type="button" class="sc-mega-tool" data-filter="fav">⭐ Избранное</button><button type="button" class="sc-mega-tool" data-filter="effects">✨ Эффекты: '+(root.classList.contains('sc-effects-off')?'выкл':'вкл')+'</button></div>';
  list.parentNode.insertBefore(tools,list);
  const search=tools.querySelector('input'),filterButtons=[...tools.querySelectorAll('[data-filter]')];
  let filter='all',favorites=new Set(safeRead('soc_game_favorites',[]));
  const cards=[...list.querySelectorAll('.game-card')];
  cards.forEach((card,index)=>{
   const title=card.querySelector('.game-title')?.textContent?.trim()||'Игра';
   const description=card.querySelector('.game-desc')?.textContent?.trim()||'';
   card.dataset.search=(title+' '+description).toLocaleLowerCase('ru');
   const key=card.dataset.game||card.querySelector('.game-title')?.textContent?.trim()||String(index);
   card.dataset.gameKey=key;
   const fav=document.createElement('button');fav.type='button';fav.className='sc-fav-toggle'+(favorites.has(key)?' active':'');fav.textContent=favorites.has(key)?'★':'☆';fav.setAttribute('aria-label',favorites.has(key)?'Убрать из избранного':'Добавить в избранное');fav.title=fav.getAttribute('aria-label');card.append(fav);
  });
  const apply=()=>{
   const q=search.value.trim().toLocaleLowerCase('ru');let visible=0;
   cards.forEach(card=>{const show=(!q||card.dataset.search.includes(q))&&(filter!=='fav'||favorites.has(card.dataset.gameKey));card.hidden=!show;if(show)visible++});
   let empty=list.querySelector('.sc-mega-empty');if(!visible){if(!empty){empty=document.createElement('div');empty.className='sc-mega-empty';empty.textContent='Ничего не найдено. Попробуй другой запрос.';list.append(empty)}}else if(empty)empty.remove();
  };
  search.addEventListener('input',apply);
  filterButtons.forEach(btn=>btn.addEventListener('click',()=>{
   const mode=btn.dataset.filter;
   if(mode==='effects'){const off=!root.classList.contains('sc-effects-off');root.classList.toggle('sc-effects-off',off);try{localStorage.setItem('soc_effects_enabled',String(!off))}catch(_){}btn.textContent='✨ Эффекты: '+(off?'выкл':'вкл');return}
   filter=mode;filterButtons.forEach(b=>b.classList.toggle('active',b===btn));apply();
  }));
  list.addEventListener('click',event=>{
   const fav=event.target.closest('.sc-fav-toggle');if(!fav)return;
   event.preventDefault();event.stopPropagation();const card=fav.closest('.game-card'),key=card.dataset.gameKey;
   if(favorites.has(key)){favorites.delete(key);fav.classList.remove('active');fav.textContent='☆';fav.title='Добавить в избранное';fav.setAttribute('aria-label','Добавить в избранное')}
   else{favorites.add(key);fav.classList.add('active');fav.textContent='★';fav.title='Убрать из избранного';fav.setAttribute('aria-label','Убрать из избранного')}
   safeWrite('soc_game_favorites',[...favorites]);apply();
   if(window.showToast)window.showToast(favorites.has(key)?'Добавлено в избранное ⭐':'Убрано из избранного');
  },true);
  apply();
 }
}
// Tiny press feedback; no animation loop, canvas or background polling.
if(!lowMotion)document.addEventListener('pointerdown',event=>{
 const target=event.target.closest('button,.game-card,.banner');if(!target||target.disabled)return;
 target.classList.add('sc-mega-pressed');setTimeout(()=>target.classList.remove('sc-mega-pressed'),130);
},{passive:true});
window.SCMega={toast:message=>{if(window.showToast)window.showToast(message);},setEffects:enabled=>{root.classList.toggle('sc-effects-off',!enabled);try{localStorage.setItem('soc_effects_enabled',String(enabled))}catch(_){}}};
})();