(()=>{const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(calm)return;
if(matchMedia('(pointer: fine)').matches)document.documentElement.classList.add('cur');
if(!window.gsap)return;
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis){const l=new Lenis();l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0);document.documentElement.style.scrollBehavior='auto'}
if(!document.querySelector('.fx'))return;
document.body.classList.add('go');
const full='inset(0% 0%)';
const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.fx',start:'top top',end:'+=400%',pin:true,pinSpacing:false,scrub:true}});
tl.fromTo('.fx-bg',{scale:1.4},{scale:1,duration:.5},0)
.to('.fx-rev',{clipPath:'inset(0% 49.5%)',duration:.2},0).to('.fx-rev',{clipPath:full,duration:.2},.2);
gsap.utils.toArray('.fx-imgs>div').forEach((el,i)=>tl.fromTo(el,{scale:0},{scale:1,duration:.16},.38+i*.06));
tl.to('.out',{scale:1,duration:.14},.56)
.set('.fx-bg,.fx-copy,.fx-rev,.fx-imgs',{autoAlpha:0},.72).set('.fx',{backgroundColor:'transparent'},.72)
.to('.out.l',{xPercent:-55,duration:.28},.72).to('.out.r',{xPercent:55,duration:.28},.72);
})();
