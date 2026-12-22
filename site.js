const get=s=>document.querySelector(s);
const menu=get('.menu'), claims=get('.research button'), nav=get('nav');
function expand(button,value){
  button.setAttribute('aria-expanded',String(value));
  document.getElementById(button.getAttribute('aria-controls')).classList.toggle('open',value);
}
function closeNav(){expand(menu,false);expand(claims,false)}
menu.onclick=()=>{expand(claims,false);expand(menu,!nav.classList.contains('open'))};
claims.onclick=()=>expand(claims,claims.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{
  if(!e.target.closest('.research'))expand(claims,false);
  if(!e.target.closest('header')||e.target.closest('a'))closeNav();
});
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.research'))expand(claims,false);
 if(!e.target.closest('header'))closeNav();
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(get('#authors').classList.contains('open')){expand(claims,false);claims.focus()}
 else if(nav.classList.contains('open')){closeNav();menu.focus()}
});
window.addEventListener('pageshow',closeNav);
const viewer=get('dialog'), canvas=get('.canvas'), image=get('.canvas img'), toggle=get('#magnify');
function zoom(large){
 canvas.classList.toggle('large',large);
 toggle.textContent=large?'Fit image':'Zoom in';
 canvas.scrollTo(0,0);
}
document.querySelectorAll('.zoom').forEach(button=>{
 const img=button.querySelector('img');
 button.setAttribute('aria-label','Enlarge image — '+img.alt);
 button.onclick=()=>{
   image.src=img.src;image.alt=img.alt;viewer.querySelector('p').textContent=img.alt;
   viewer.showModal();zoom(false);
 };
});
toggle.onclick=image.onclick=()=>zoom(!canvas.classList.contains('large'));
get('#dismiss').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};

const station=get('.station');
if(station){
 const pins=[...station.querySelectorAll('.pin')];
 const detail=get('#station-detail');
 let current=0;
 function selectPin(index){
  pins[current].setAttribute('aria-pressed','false');
  current=index;
  const pin=pins[current];
  pin.setAttribute('aria-pressed','true');
  detail.querySelector('strong').textContent=pin.textContent+'. '+pin.dataset.name;
  detail.querySelector('span').textContent=pin.dataset.detail;
 }
 pins.forEach((pin,index)=>{
  pin.onclick=()=>selectPin(index);
  pin.onkeydown=event=>{
   const step={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[event.key];
   if(!step)return;
   event.preventDefault();
   selectPin((index+step+pins.length)%pins.length);
   pins[current].focus();
  }
 });
 get('.station-tools button').onclick=()=>selectPin((current+1)%pins.length);
}
