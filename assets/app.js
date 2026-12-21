(() => {
  'use strict';
  const data = window.COMPETITIONS || [];
  const key = 'comptrain:favorites:v1';
  let favorites = new Set(), category = '全部賽事', onlyFavorites = false;
  try { const value=JSON.parse(localStorage.getItem(key)||'[]'); if(Array.isArray(value)) favorites=new Set(value.filter(x=>typeof x==='string')); } catch { document.querySelector('#storage-note').textContent='此瀏覽器無法讀取收藏，仍可正常瀏覽賽事。'; }
  const element=(tag,text,className)=>{const node=document.createElement(tag); if(text) node.textContent=text; if(className) node.className=className; return node;};
  const filters=document.querySelector('#filters');
  ['全部賽事',...new Set(data.map(x=>x.category))].forEach(name=>{const b=element('button',name); b.type='button'; b.setAttribute('aria-pressed',String(name===category)); b.onclick=()=>{category=name; [...filters.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();}; filters.append(b);});
  function render(){
    const q=document.querySelector('#search').value.trim().toLocaleLowerCase();
    const shown=data.filter(x=>(category==='全部賽事'||x.category===category)&&(!onlyFavorites||favorites.has(x.id))&&[x.name,x.description,...x.tags].join(' ').toLocaleLowerCase().includes(q));
    document.querySelector('#count').textContent=`共 ${shown.length} 個賽事方向`;
    document.querySelector('#empty').hidden=shown.length>0;
    const cards=document.querySelector('#cards');cards.replaceChildren();
    shown.forEach(x=>{const card=element('article',null,`card ${x.color}`);const cover=element('div',null,'cover');const icon=element('span',x.symbol,'card-icon');icon.setAttribute('aria-hidden','true');cover.append(icon,element('span',x.category,'category'));const star=element('button',favorites.has(x.id)?'★':'☆','star');star.type='button';star.setAttribute('aria-label',`收藏${x.name}`);star.setAttribute('aria-pressed',String(favorites.has(x.id)));star.onclick=()=>{favorites.has(x.id)?favorites.delete(x.id):favorites.add(x.id);try{localStorage.setItem(key,JSON.stringify([...favorites]));}catch{document.querySelector('#storage-note').textContent='無法儲存收藏；本次收藏會在關閉頁面後消失。';}render();};cover.append(star);const body=element('div',null,'card-body');body.append(element('span','訓練內容建置中','status'),element('h3',x.name),element('p',x.description));const tags=element('div',null,'tags');x.tags.forEach(t=>tags.append(element('span',t)));const link=element('a','查看訓練方向 ↗','card-link');link.href=x.url;body.append(tags,link);card.append(cover,body);cards.append(card);});
  }
  document.querySelector('#search').addEventListener('input',render);
  document.querySelector('#favorite-filter').onclick=e=>{onlyFavorites=!onlyFavorites;e.currentTarget.setAttribute('aria-pressed',String(onlyFavorites));render();};render();
})();
