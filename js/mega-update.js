/* SiteOfCool global update: search, favourites and lightweight UI feedback */
(()=>{'use strict';
if(window.__scMegaUpdateLoaded)return;
window.__scMegaUpdateLoaded=true;
const read=(key,fallback)=>{try{const value=JSON.parse(localStorage.getItem(key)||'null');return value??fallback}catch(_){return fallback}};
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch(_){}};
const root=document.documentElement;
const lowMotion=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)||!!(navigator.connection&&navigator.connection.saveData);
let effectsSaved=null;try{effectsSaved=localStorage.getItem('soc_effects_enabled')}catch(_){}
if(effectsSaved==='false'||lowMotion)root.classList.add('sc-effects-off');
const app=document.getElementById('main-app');
if(app){
 const list=app.querySelector('.games-list');
 if(list&&!app.querySelector('.sc-mega-tools')){
  const tools=document.createElement('section');
  tools.className='sc-mega-tools';
  tools.innerHTML='<input class="sc-mega-search" type="search" placeholder="🔎 Найти игру..." aria-label="Поиск игр" autocomplete="off"><div class="sc-mega-tool-row"><button type="button" class="sc-mega-tool active" data-filter="all">🎮 Все игры</button><button type="button" class="sc-mega-tool" data-filter="fav">⭐ Избранное</button><button type="button" class="sc-mega-tool" data-filter="effects">✨ Эффекты: '+(root.classList.contains('sc-effects-off')?'выкл':'вкл')+'</button></div>';
  list.parentNode.insertBefore(tools,list);
  const search=tools.querySelector('input'),buttons=[...tools.querySelectorAll('[data-filter]')];
  let filter='all',favorites=new Set(read('soc_game_favorites',[]));
  const cards=[...list.querySelectorAll('.game-card')];
  cards.forEach((card,index)=>{
   const title=card.querySelector('.game-title')?.textContent?.trim()||'Игра';
   const desc=card.querySelector('.game-desc')?.textContent?.trim()||'';
   card.dataset.search=(title+' '+desc).toLocaleLowerCase('ru');
   const key=card.dataset.game||title||String(index);
   card.dataset.gameKey=key;
   if(!card.querySelector('.sc-fav-toggle')){
    const fav=document.createElement('button');fav.type='button';fav.className='sc-fav-toggle'+(favorites.has(key)?' active':'');
    fav.textContent=favorites.has(key)?'★':'☆';fav.setAttribute('aria-label',favorites.has(key)?'Убрать из избранного':'Добавить в избранное');fav.title=fav.getAttribute('aria-label');card.append(fav);
   }
  });
  const apply=()=>{
   const q=search.value.trim().toLocaleLowerCase('ru');let visible=0;
   cards.forEach(card=>{const show=(!q||card.dataset.search.includes(q))&&(filter!=='fav'||favorites.has(card.dataset.gameKey));card.hidden=!show;if(show)visible++});
   let empty=list.querySelector('.sc-mega-empty');
   if(!visible&&!empty){empty=document.createElement('div');empty.className='sc-mega-empty';empty.textContent='Ничего не найдено. Попробуй другой запрос.';list.append(empty)}
   else if(visible&&empty)empty.remove();
  };
  search.addEventListener('input',apply);
  buttons.forEach(button=>button.addEventListener('click',()=>{
   const mode=button.dataset.filter;
   if(mode==='effects'){
    const off=!root.classList.contains('sc-effects-off');root.classList.toggle('sc-effects-off',off);
    try{localStorage.setItem('soc_effects_enabled',String(!off))}catch(_){}
    button.textContent='✨ Эффекты: '+(off?'выкл':'вкл');return;
   }
   filter=mode;buttons.forEach(item=>item.classList.toggle('active',item===button));apply();
  }));
  list.addEventListener('click',event=>{
   const target=event.target instanceof Element?event.target:null;
   const fav=target?.closest('.sc-fav-toggle');if(!fav)return;
   event.preventDefault();event.stopPropagation();
   const card=fav.closest('.game-card'),key=card.dataset.gameKey;
   if(favorites.has(key)){favorites.delete(key);fav.classList.remove('active');fav.textContent='☆';fav.title='Добавить в избранное';fav.setAttribute('aria-label','Добавить в избранное')}
   else{favorites.add(key);fav.classList.add('active');fav.textContent='★';fav.title='Убрать из избранного';fav.setAttribute('aria-label','Убрать из избранного')}
   write('soc_game_favorites',[...favorites]);apply();
   if(window.showToast)window.showToast(favorites.has(key)?'Добавлено в избранное ⭐':'Убрано из избранного');
  },true);
  apply();
 }
}
if(!lowMotion)document.addEventListener('pointerdown',event=>{
 const target=event.target instanceof Element?event.target.closest('button,.game-card,.banner'):null;
 if(!target||target.disabled)return;
 target.classList.add('sc-mega-pressed');setTimeout(()=>target.classList.remove('sc-mega-pressed'),130);
},{passive:true});
window.SCMega={toast:message=>{if(window.showToast)window.showToast(message)},setEffects:enabled=>{root.classList.toggle('sc-effects-off',!enabled);try{localStorage.setItem('soc_effects_enabled',String(enabled))}catch(_){}}};
})();