import React,{useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import FadeContent from './FadeContent';
const root=createRoot(document.getElementById('catalog'));
const titles=['Open-Air','Black & White Glam','Roaming Booth','Event Photography','Trading Cards','AI Portraits','360 Video','Scribble','Digital Booth'];
const filters={'All experiences':[0,1,2,3,4,5,6,7,8],'Portraits':[0,1,8],'On the move':[2,3,6],'Creative effects':[4,5,7]};
const stories={
 'Weddings':['Start with a quiet black and white portrait of the two of you.','Pull your friends into the frame, bouquets and all.','Catch the look on your parents’ faces during the speeches.'],
 'Corporate events':['Bring the booth to the table for a relaxed team portrait.','Capture the applause when a colleague takes the stage.','Give guests a new profile photo to save on their phone.'],
 'Brand activations':['Let fans put their name and number on a trading card.','Place guests inside the world of your campaign.','Film a full spin around guests as they try out your product.'],
 'Private parties & special events':['Get the birthday crew together for a slow spin.','Let friends write a birthday wish right on the photo.','Send everyone home with a group shot on their phone.']
};
const headings=['At your wedding','With your team','At your activation','At your party'];
function Catalog({services,groups,event,choose}){
 const [filter,setFilter]=useState(event||'All experiences');
 React.useEffect(()=>{
  const change=e=>setFilter(e.detail);
  window.addEventListener('catalog-style',change);
  return ()=>window.removeEventListener('catalog-style',change);
 },[]);
 const [active,setActive]=useState(null);
 const modal=useRef(null);
 React.useEffect(()=>{
  function openPreview(e){
   setFilter('All experiences');
   setActive(e.detail);
   modal.current.showModal();
   modal.current.scrollTop=0;
  }
  window.addEventListener('open-experience',openPreview);
  return ()=>window.removeEventListener('open-experience',openPreview);
 },[]);
 const items=groups[filter]||filters[filter];
 const story=stories[filter];
 React.useLayoutEffect(()=>{
  document.getElementById('results').textContent=story?headings[Object.keys(groups).indexOf(filter)]:'How will your guests join in?';
 },[filter,groups,story]);
 const options=[...(event?[event]:[]),...Object.keys(filters)];
 function step(delta){
  setActive(current=>items[(items.indexOf(current)+delta+items.length)%items.length]);
  modal.current.scrollTop=0;
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 return <>
 <div className="catalog-bar">

 <div role="group" aria-label="Browse by style">{options.map(f=><button key={f} aria-pressed={f===filter} onClick={()=>setFilter(f)}><span className="full-style">{f}</span><span className="short-style">{({"All experiences":"All","On the move":"Motion","Creative effects":"Effects"})[f]||f}</span></button>)}</div><span aria-live="polite">{items.length} experiences</span></div>
 <div className={story?"proofs story-frames":"proofs"}>{items.map((i,n)=>{
 const tile=<button className="proof" aria-haspopup="dialog" onClick={()=>{setActive(i);modal.current.showModal();modal.current.scrollTop=0}} aria-label={'View '+services[i][0]+(story?'. '+story[n]:'')}>
 <span className="photo"><img src={(i===0?'open-air.jpg':i===3?'scene-masquerade.jpg':'experience-'+i+'.webp')} alt="" width="414" height="414"/></span>
 <span className="title"><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{titles[i]}</span>{story&&<span className="frame-copy">{story[n]}</span>}</button>;
 return reduced?<div key={i}>{tile}</div>:<FadeContent key={filter+i} duration={0.42} initialOpacity={0.85} delay={n%3*.055} threshold={0.01}>{tile}</FadeContent>
 })}</div>
 <dialog ref={modal} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}}} aria-labelledby="detail-title" onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
 <div className="detail"><button className="dismiss" aria-label="Close details" onClick={()=>modal.current.close()}>×</button>
 {active!==null&&<><img alt="" src={(active===0?'open-air.jpg':active===3?'scene-masquerade.jpg':'experience-'+active+'.webp')}/><div><div className="browse"><button aria-label="Previous experience" onClick={()=>step(-1)}>←</button><span>{items.indexOf(active)+1} / {items.length}</span><button aria-label="Next experience" onClick={()=>step(1)}>→</button></div><h3 aria-live="polite" id="detail-title">{services[active][0]}</h3><p>{services[active][1]}</p><button className="cta" onClick={()=>{modal.current.close();choose(active)}}>Add to event brief</button></div></>}
 </div></dialog></>
}
window.drawCatalog=(services,groups,event,choose)=>root.render(<Catalog key={event||'all'} {...{services,groups,event,choose}}/>);

gsap.registerPlugin(ScrollTrigger);
const allowMotion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
window.studioMotion={
 menu(panel){
  if(allowMotion())gsap.fromTo(panel.querySelectorAll('#collections>div'),{opacity:.5,y:10},{opacity:1,y:0,stagger:.045,duration:.32,ease:'power3.out',overwrite:true,clearProps:'transform,opacity'});
 },
 events(){
  gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
   gsap.fromTo('#keepsakes figure img',{scale:1.09},{scale:1,ease:'none',scrollTrigger:{trigger:'#keepsakes',start:'top bottom',end:'center center',scrub:.5}});
  });
 }
};
