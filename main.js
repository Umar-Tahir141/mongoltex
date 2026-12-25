const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const menu=$('header button');
menu.onclick=()=>menu.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// page transitions
document.addEventListener('click',e=>{const a=e.target.closest('a');if(calm||!a||e.ctrlKey||e.metaKey||e.shiftKey||a.pathname===location.pathname||!a.getAttribute('href').includes('.html'))return;e.preventDefault();document.body.classList.add('leave');setTimeout(()=>location=a.href,300)});
addEventListener('pageshow',()=>document.body.classList.remove('leave'));
// cursor
const c=$('.cursor');
addEventListener('pointermove',e=>{c.style.translate=`${e.clientX}px ${e.clientY}px`;c.classList.toggle('on',!!e.target.closest('a,button,summary'))});
// inquiry form (no backend: opens an email draft)
const form=$('form');
if(form){const p=new URLSearchParams(location.search).get('product');if(p)form.product.value=p;
form.onsubmit=e=>{e.preventDefault();const body=[...new FormData(form)].map(([k,v])=>k+': '+v).join('\n');window.open('https://wa.me/923217800278?text='+encodeURIComponent('New inquiry\n'+body),'_blank','noopener');location.href='mailto:Info@mongoltex.com?subject=Inquiry&body='+encodeURIComponent(body);form.querySelector('[role=status]').textContent='WhatsApp and your email app should open with your inquiry. Press send to deliver it.'}}
if(window.gsap&&!calm){
gsap.registerPlugin(ScrollTrigger);
const reveal=(s,from)=>$$(s).forEach(el=>gsap.from(el,{...from,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
gsap.from('.hero h1,.hero p,.hero .btn',{y:60,opacity:0,stagger:.12,duration:1});
reveal('[data-r]',{y:40,opacity:0});
reveal('.split .media',{clipPath:'inset(100% 0 0 0)'});
$$('.cards,.blog').forEach(g=>gsap.from(g.children,{y:60,opacity:0,stagger:.1,scrollTrigger:{trigger:g,start:'top 85%'}}));
$$('.hero .bg,.split .media img').forEach(el=>gsap.fromTo(el,{yPercent:-6,scale:1.14},{yPercent:6,scale:1.14,ease:'none',scrollTrigger:{trigger:el.closest('section'),scrub:true}}));
$$('[data-n]').forEach(el=>gsap.from(el,{textContent:0,snap:{textContent:1},duration:1.6,scrollTrigger:{trigger:el,start:'top 90%'}}));
gsap.matchMedia().add('(min-width:901px) and (min-height:600px)',()=>{
document.body.classList.add('pin');
// products: horizontal showcase (created first, as it sits higher on the page)
const t=$('.track');
if(t){const d=()=>t.scrollWidth-innerWidth;gsap.to(t,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:'.rail',pin:true,scrub:1,end:()=>'+='+d(),invalidateOnRefresh:true}})}
// fibre-to-shipment frames
const f=$$('.story article');
if(f.length){const tl=gsap.timeline({scrollTrigger:{trigger:'.story',pin:true,scrub:1,end:'+='+(f.length-1)*100+'%'}});
f.slice(1).forEach(a=>tl.fromTo(a,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)'}).to({}, {duration:.4}))}
return()=>document.body.classList.remove('pin')});
addEventListener('load',()=>ScrollTrigger.refresh())}

// catalogue tabs
if($('.tabs')){const box=$('#catalogue'),show=id=>{$$('.tab').forEach(t=>t.classList.toggle('on',t.id===id));$$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===id));window.ScrollTrigger&&ScrollTrigger.refresh()};
const fromHash=()=>{const id=location.hash.slice(1);if($$('.tab').some(t=>t.id===id)){show(id);box.scrollIntoView()}};
box.classList.add('js-tabs');show('tshirts');$$('[data-tab]').forEach(b=>b.onclick=()=>show(b.dataset.tab));
addEventListener('hashchange',fromHash);addEventListener('load',()=>setTimeout(fromHash,300))}

// hide navbar on scroll down past 120px
let lastY=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-lastY)<6&&y>120)return;$('header').classList.toggle('nav-hide',y>120&&y>lastY&&!$('#nav').classList.contains('open'));lastY=y},{passive:true});
if(location.hash==='#process')addEventListener('load',()=>setTimeout(()=>$('#process')?.scrollIntoView(),300));
