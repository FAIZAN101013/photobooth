const $=id=>document.getElementById(id);
const services=[
['Open-Air Photo Booth','Gather the group in front of an open backdrop for a shared portrait.'],
['Black & White Glam','Studio-style light and a monochrome finish give guests a classic portrait.'],
['Roaming Photo Booth','A host brings a portable booth to the dance floor or your table.'],
['Roaming Event Photography','A photographer moves through the room for candid photos, speeches and group shots.'],
['Trading Card Photo Booth','Put each guest on a collectible card with a portrait and custom details.'],
['AI Photo Booth','Turn a portrait into a themed scene with AI. Offer guests a standard photo if they prefer.'],
['360 Video Booth','Step onto a platform while a camera circles the group for a short video.'],
['Scribble Photo Booth','Guests draw or write on their photos before saving them.'],
['Digital Photo Booth','Make a digital portrait that guests can save on their phones.']];
const groups={'Weddings':[1,0,3],'Corporate events':[2,3,8],'Brand activations':[4,5,6],'Private parties & special events':[6,7,8]};
const menu=$('menu'),nav=$('links'),eventField=$('event'),service=$('service');
const header=document.querySelector('header');
const browse=$('browseToggle'), panel=$('browsePanel');
const families={'Portraits':[0,1,8],'On the move':[2,3,6],'Creative effects':[4,5,7]};
for(const [title,ids] of Object.entries(families)){
 const col=document.createElement('div');
 col.innerHTML='<a href="#experiences" data-style="'+title+'">'+title+'</a>';
 for(const id of ids){
  const button=document.createElement('button');
  button.type='button';
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML='<img src="'+(id===0?'open-air.jpg':id===3?'scene-masquerade.jpg':'experience-'+id+'.webp')+'" alt="">'+services[id][0];
  button.onclick=()=>{
   toggle(false);
   (matchMedia('(max-width:760px)').matches?menu:browse).focus({preventScroll:true});
   window.dispatchEvent(new CustomEvent('open-experience',{detail:id}));
  };
  col.append(button);
 }
 $('collections').append(col);
}
let leaveTimer;
const collection=browse.closest('.collection-nav');
const canHover=e=>e.pointerType==='mouse' && matchMedia('(min-width:761px)').matches;
browse.addEventListener('pointerenter',e=>{
 if(canHover(e))disclose(true);
});
collection.addEventListener('pointerenter',()=>clearTimeout(leaveTimer));
collection.addEventListener('pointerleave',e=>{
 if(!canHover(e))return;
 leaveTimer=setTimeout(()=>{
  if(!panel.contains(document.activeElement))disclose(false);
 },220);
});
function disclose(open){
 clearTimeout(leaveTimer);
 if(open===!panel.hidden)return;
 panel.hidden=!open;
 if(open)window.studioMotion.menu(panel);
 browse.setAttribute('aria-expanded',String(open));
}
function toggle(open){
 if(!open)disclose(false);
 nav.classList.toggle('open',open);
 header.classList.toggle('expanded',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.textContent=open?'Close':'Menu';
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
browse.onclick=e=>disclose(canHover(e)&&e.detail>0?true:panel.hidden);
header.addEventListener('click',e=>{
 const link=e.target.closest('a');
 if(!link)return;
 if(link.dataset.style)window.dispatchEvent(new CustomEvent('catalog-style',{detail:link.dataset.style}));
 toggle(false);
 if(link.dataset.style)$('results').focus({preventScroll:true});
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(!panel.hidden){disclose(false);browse.focus()}
 else if(nav.classList.contains('open')){toggle(false);menu.focus()}
});
header.addEventListener('focusout',e=>{
 if(!header.contains(e.relatedTarget)&&e.relatedTarget)toggle(false);
 else if(e.relatedTarget&&!e.relatedTarget.closest('.collection-nav'))disclose(false);
});
matchMedia('(max-width:760px)').addEventListener('change',()=>toggle(false));
function compact(){header.classList.toggle('compact',scrollY>32)}
compact();
window.addEventListener('scroll',compact,{passive:true});
services.forEach(([name])=>service.add(new Option(name,name)));
function render(type){
 window.drawCatalog(services,groups,type,i=>{
  service.value=services[i][0];refreshStrip();
  location.hash='inquiry';
  (eventField.value?service:eventField).focus({preventScroll:true});
 });
}
const eventArt=['newlyweds','colleagues','launch','celebration'];
const eventIdeas=[
 'You sneak away for a portrait together. By the third flash, the whole wedding party has squeezed in.',
 'The team finally meets in person. Our roaming booth comes to their table while everyone’s still catching up.',
 'A fan steps up for a portrait and walks away with their own trading card, complete with your team colours.',
 'Someone starts a dance move. Three friends jump in just as the camera swings around.'
];
const drawers=[];
function showEvent(index){
 drawers.forEach(({tab,body},n)=>{
  const active=n===index;
  tab.setAttribute('aria-expanded',String(active));
  body.inert=!active;
  body.setAttribute('aria-hidden',String(!active));
 });
}
Object.keys(groups).forEach((type,i)=>{
 eventField.add(new Option(type,type));
 const tab=document.createElement('button');
 tab.className='spine';
 tab.id='occasion-'+i;
 tab.setAttribute('aria-controls','ideas-'+i);
 tab.innerHTML='<span>'+['Weddings','Corporate events','Brand activations','Private parties'][i]+'</span><b aria-hidden="true">0'+(i+1)+'</b>';
 const body=document.createElement('div');
 body.className='drawer';
 body.id='ideas-'+i;
 body.setAttribute('role','region');
 body.setAttribute('aria-labelledby',tab.id);
 body.innerHTML='<div class="spread"><img alt="" loading="lazy" src="scene-'+eventArt[i]+'.jpg"><div><h3>'+type+'</h3><p>'+eventIdeas[i]+'</p><button class="pick">Explore three ideas <span aria-hidden="true">→</span></button></div></div>';
 drawers.push({tab,body});
 tab.onclick=()=>showEvent(i);
 tab.onkeydown=e=>{
  const move={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key];
  if(!move)return;
  e.preventDefault();
  const next=(i+move+drawers.length)%drawers.length;
  drawers[next].tab.focus({preventScroll:true});
  showEvent(next);
 };
 body.querySelector('button').onclick=()=>{
  eventField.value=type;$('quickEvent').value=type;service.selectedIndex=0;
  refreshStrip();render(type);location.hash='experiences';$('results').focus({preventScroll:true});
 };
 $('choices').append(tab,body);
});
showEvent(0);
eventField.addEventListener('change',()=>showEvent(Math.max(0,eventField.selectedIndex-1)));
render();
const plan=$('plan');
let optionalKeys=$('keys').checked;
function syncPlan(){
 const included=plan.value==='Premium';
 for(const id of ['keys','extra']){
  const box=$(id);
  box.disabled=included;
  box.checked=included||optionalKeys;
  box.nextElementSibling.textContent=included?'Photo keychains included in Premium':id==='keys'?'Add custom photo keychains':'Add keychains to my brief';
 }
 document.querySelectorAll('[data-plan]').forEach(link=>{
  const chosen=link.dataset.plan===plan.value;
  link.toggleAttribute('data-selected',chosen);
  link.firstChild.textContent=(chosen?'Selected · ':'Choose ')+link.dataset.plan+' ';
 });
 document.querySelector('output').textContent='';
}
for(const id of ['keys','extra'])$(id).onchange=()=>{optionalKeys=$(id).checked;syncPlan()};
plan.onchange=syncPlan;
document.querySelectorAll('[data-plan]').forEach(link=>link.onclick=()=>{
 plan.value=link.dataset.plan;syncPlan();
 plan.focus({preventScroll:true});
});
syncPlan();

const frameNames=['Open-Air','B&W Glam','Roaming','Photography','Trading Cards','AI Portraits','360 Video','Scribble','Digital'];
let page=0, lastEvent=null;
const slots=Array.from({length:3},()=>{
 const button=document.createElement('button');
 button.type='button';
 button.innerHTML='<img alt="" loading="lazy"><span></span>';
 button.onclick=()=>{
  service.selectedIndex=Number(button.dataset.index)+1;
  refreshStrip();
 };
 $('strip').append(button);
 return button;
});
function refreshStrip(browse=false){
 const index=service.selectedIndex-1;
 const picks=groups[eventField.value]||[1,0,2];
 const order=[...picks,...services.map((_,i)=>i).filter(i=>!picks.includes(i))];
 if(lastEvent!==eventField.value){page=0;lastEvent=eventField.value}
 if(browse!==true&&index>=0)page=Math.floor(order.indexOf(index)/3);
 slots.forEach((button,n)=>{
  const i=order[page*3+n];
  if(button.dataset.index!==String(i)){
   button.dataset.index=i;
   button.firstChild.src=(i===0?'open-air.jpg':i===3?'scene-masquerade.jpg':'experience-'+i+'.webp');
   button.lastChild.textContent=frameNames[i];
   button.setAttribute('aria-label','Choose '+services[i][0]);
  }
  button.setAttribute('aria-pressed',String(i===index));
 });
 $('selection').textContent=index<0?'Photos '+(page*3+1)+'–'+(page*3+3)+' of 9':'✓ '+frameNames[index]+' selected';
 if(browse!==true)document.querySelector('output').textContent='';
}
$('more-frames').onclick=()=>{page=(page+1)%3;refreshStrip(true)};
refreshStrip();
service.addEventListener('change',refreshStrip);
eventField.addEventListener('change',refreshStrip);
document.querySelector('#inquiry form').addEventListener('input',()=>document.querySelector('output').textContent='');
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggle(false)});
const today=new Date();$('date').min=new Date(today-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
document.querySelector('#inquiry form').onsubmit=e=>{
 e.preventDefault();
 const text=['Stillparty event brief',eventField.value,service.value,'Package (sample pricing): '+plan.selectedOptions[0].textContent,$('city').value.trim(),$('date').value||'Flexible date','Photo keychains: '+($('keys').checked?'Yes':'No')].join('\n');
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));link.download='Stillparty-event-brief.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
 document.querySelector('output').textContent='Your brief is ready. No booking has been made.'
};

// Reveal each photographic spread once as it reaches the viewport.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   entry.target.classList.add('exposed');
   observer.unobserve(entry.target);
  }
 }, {threshold:0.18});
 for(const id of ['keepsakes']) observer.observe($(id));
}


const hero=document.querySelector('.hero');
const portraits=hero.querySelectorAll('figure img');
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let currentLook=0,paused=motionPreference.matches,visibleHero=true,rotationTimer;
function showLook(index){
 currentLook=index;
 hero.classList.toggle('brand-look',index===1);
 portraits.forEach((image,i)=>image.setAttribute('aria-hidden',String(index!==i)));
}
function scheduleLook(){
 clearTimeout(rotationTimer);
 if(!paused && visibleHero && !document.hidden){
  rotationTimer=setTimeout(()=>{showLook(1-currentLook);scheduleLook()},7000);
 }
}
document.addEventListener('visibilitychange',scheduleLook);
motionPreference.addEventListener('change',e=>{paused=e.matches;scheduleLook()});
new IntersectionObserver(([entry])=>{visibleHero=entry.isIntersecting;scheduleLook()},{threshold:0}).observe(hero);
scheduleLook();

const quick=$('quick');
const pairs=[[$('quickEvent'),eventField],[$('quickDate'),$('date')],[$('quickCity'),$('city')]];
const shortLabels=['Wedding','Corporate','Brand activation','Private party'];
Object.keys(groups).forEach((name,i)=>$('quickEvent').add(new Option(shortLabels[i],name)));
$('quickDate').min=$('date').min;
for(const [start,end] of pairs){
 start.addEventListener('input',()=>{
  end.value=start.value;
  if(end===eventField){refreshStrip();showEvent(Math.max(0,end.selectedIndex-1))}
  document.querySelector('output').textContent='';
 });
 end.addEventListener('input',()=>{start.value=end.value});
}
quick.onsubmit=e=>{
 e.preventDefault();
 for(const [start,end] of pairs)end.value=start.value;
 refreshStrip();
 render(eventField.value);
 location.hash='inquiry';
 $('inquiry').scrollIntoView({block:'start'});
 service.focus({preventScroll:true});
};
window.studioMotion.events();

if(window.flatpickr){
 const pickers=[];
 for(const field of [$('quickDate'),$('date')]){
  const picker=flatpickr(field,{
   minDate:'today',dateFormat:'Y-m-d',altInput:true,altFormat:'M j, Y',
   position(instance){
    const box=instance.calendarContainer;
    const rect=instance.altInput.getBoundingClientRect();
    const width=document.documentElement.clientWidth;
    const w=box.offsetWidth,h=box.offsetHeight;
    let x=rect.left,y=rect.bottom+14;
    if(y+h>innerHeight-10){
     if(rect.top>h+20)y=rect.top-h-12;
     else{
      if(rect.right+w+36<width)x=rect.right+24;
      else if(rect.left>w+36)x=rect.left-w-24;
      else x=(width-w)/2;
      y=(innerHeight-h)/2;
     }
    }
    box.style.left=Math.max(6,Math.min(x,width-w-8))+scrollX+'px';
    box.style.top=Math.max(8,Math.min(y,innerHeight-h-8))+scrollY+'px';
   },
   disableMobile:true,monthSelectorType:'static',ariaDateFormat:'F j, Y',
   onReady(_,value,instance){
    instance.altInput.placeholder='Select date';
    instance.altInput.setAttribute('aria-label','Event date (optional)');
    instance.altInput.setAttribute('aria-haspopup','dialog');
    instance.calendarContainer.setAttribute('role','dialog');
    instance.calendarContainer.setAttribute('aria-label','Choose event date');
    const clear=document.createElement('button');
    clear.type='button';clear.className='flex-date';clear.textContent='My date is flexible';
    clear.onclick=()=>{instance.clear();instance.close()};
    instance.calendarContainer.append(clear);
    for(const [control,text] of [[instance.prevMonthNav,'Previous month'],[instance.nextMonthNav,'Next month']]){
     control.setAttribute('role','button');control.setAttribute('aria-label',text);control.tabIndex=0;
     control.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();control.click()}});
    }
   },
   onOpen(_,v,instance){instance.altInput.setAttribute('aria-expanded','true')},
   onClose(_,v,instance){instance.altInput.setAttribute('aria-expanded','false')},
   onChange(dates,v,instance){
    for(const other of pickers)if(other!==instance)other.setDate(dates,false);
    document.querySelector('output').textContent='';
   }
  });
  pickers.push(picker);
 }
}


const guideImages=['booth.webp','scene-camera.jpg','scene-reception.jpg','scene-shore.jpg'];
const guidePhoto=document.querySelector('#faq img');
document.querySelectorAll('#faq details').forEach((row,i)=>{
 row.addEventListener('toggle',()=>{
  if(!row.open||guidePhoto.getAttribute('src')===guideImages[i])return;
  guidePhoto.src=guideImages[i];
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   guidePhoto.animate([{opacity:.55,transform:'scale(1.04)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'ease-out'});
 });
});

// Compare one package at a time on small screens.
const phonePricing=matchMedia('(max-width:760px)');
const priceCards=[...document.querySelectorAll('.plans article')];
const priceTabs=document.createElement('div');
priceTabs.className='price-tabs';
priceTabs.setAttribute('role','tablist');
priceTabs.setAttribute('aria-label','Compare packages');
document.querySelector('.plans').before(priceTabs);
let visiblePlan=plan.selectedIndex>0?plan.selectedIndex-1:1;
function showPrice(index){
 visiblePlan=index;
 priceCards.forEach((card,i)=>{
  const tab=priceTabs.children[i],active=i===index;
  tab.setAttribute('aria-selected',String(active));
  tab.tabIndex=active?0:-1;
  card.hidden=phonePricing.matches&&!active;
  if(phonePricing.matches){
   card.setAttribute('role','tabpanel');
   card.setAttribute('aria-labelledby',tab.id);
  }else{
   card.removeAttribute('role');
   card.removeAttribute('aria-labelledby');
  }
 });
}
priceCards.forEach((card,i)=>{
 const tab=document.createElement('button');
 tab.type='button';
 tab.id='price-tab-'+i;
 card.id='price-panel-'+i;
 tab.textContent=card.querySelector('h3').textContent;
 tab.setAttribute('role','tab');
 tab.setAttribute('aria-controls',card.id);
 tab.onclick=()=>showPrice(i);
 tab.onkeydown=e=>{
  const n=priceCards.length;
  const next={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key];
  if(next===undefined)return;
  e.preventDefault();showPrice(next);priceTabs.children[next].focus();
 };
 priceTabs.append(tab);
 card.querySelector('a').addEventListener('click',()=>showPrice(i));
});
plan.addEventListener('change',()=>showPrice(plan.selectedIndex?plan.selectedIndex-1:1));
phonePricing.addEventListener('change',()=>showPrice(visiblePlan));
showPrice(visiblePlan);
