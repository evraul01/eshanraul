const page=document.body.dataset.page||"home",headerMount=document.querySelector("[data-site-header]"),footerMount=document.querySelector("[data-site-footer]");
const navGroups=[
["home","Home","index.html",[]],
["research","Research","research.html",[["research.html#projects","Projects"],["research.html#publications","Publications"],["research.html#presentations","Presentations"]]],
["outreach","Outreach","outreach.html",[["outreach.html#communication","Press"],["outreach.html#public-engagement","Public Events"],["outreach.html#teaching","Teaching"]]],
["about","About Me","about.html",[["about.html#education","Path"],["about.html#interests","Other Interests"],["assets/Eshan_Raul_Curriculum_Vitae.pdf","Curriculum Vitae","external"]]],
["contact","Contact","contact.html",[]]
];
const hasUnfinishedContent=document.body.dataset.wip!=="off"&&Boolean(document.querySelector(".media-placeholder,.testimonial-placeholder,.hero-headshot-slot")),statusBadge=hasUnfinishedContent?'<span class="site-status" aria-label="Website under construction">Work in Progress 🚧</span>':"";
const groups=navGroups.map(g=>'<div class="nav-group '+(g[0]===page?"is-current":"")+(g[3].length?' has-dropdown':'')+'"><a class="nav-trigger" href="'+g[2]+'">'+g[1]+(g[3].length?'<span aria-hidden="true">⌄</span>':'')+'</a>'+(g[3].length?'<div class="dropdown-menu">'+g[3].map(i=>'<a href="'+i[0]+'"'+(i[2]?' target="_blank" rel="noreferrer"':'')+'>'+i[1]+'</a>').join("")+'</div>':'')+'</div>').join("");
headerMount.innerHTML='<a class="skip-link" href="#main-content">Skip to content</a><header class="site-header"><a class="brand" href="index.html" aria-label="Eshan Raul home"><span class="brand-mark" aria-hidden="true"></span><span>ESHAN RAUL</span>'+statusBadge+'</a><nav class="site-nav" id="site-nav" aria-label="Main navigation">'+groups+'</nav><div class="header-actions"><span class="motion-hint" aria-hidden="true">Website slow?</span><button class="animation-toggle" type="button" aria-pressed="false">Stop animation</button><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span class="sr-only">Toggle navigation</span></button></div></header>';
footerMount.innerHTML='<footer class="site-footer"><p>© <span data-year></span> Eshan Raul</p><p class="footer-build">Starfield: JavaScript &amp; Canvas · Research graphics: SVG · Life path: HTML &amp; SVG · Site layout: HTML &amp; CSS</p><div class="footer-links"><a href="https://ui.adsabs.harvard.edu/search/q=author:%22Raul%2C%20Eshan%22&sort=date%20desc%2C%20bibcode%20desc" target="_blank" rel="noreferrer"><svg class="profile-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.4" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="4.5" fill="none" stroke="currentColor" stroke-width="1.5" transform="rotate(-24 12 12)"/><circle cx="19.3" cy="8.6" r="1.1" fill="currentColor"/></svg><span>NASA ADS</span></a><a href="https://orcid.org/0009-0002-2380-6683" target="_blank" rel="noreferrer"><svg class="profile-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8" cy="8" r="1.1" fill="currentColor"/><path d="M8 11v6M11.5 8v9M11.5 11h2.2a3 3 0 0 1 0 6h-2.2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span>ORCID</span></a><a href="https://www.linkedin.com/in/eshanraul/" target="_blank" rel="noreferrer"><svg class="profile-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8" cy="9" r="1.2" fill="currentColor"/><path d="M8 12v5M12 17v-5M12 14.2a3 3 0 0 1 6 0V17" fill="none" stroke="currentColor" stroke-width="1.7"/></svg><span>LinkedIn</span></a></div></footer>';
document.querySelector("[data-year]").textContent=new Date().getFullYear();
const header=document.querySelector(".site-header"),menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".site-nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}});
function scrollFromTopTo(hash){const target=document.querySelector(hash);scrollTo({top:0,behavior:"auto"});setTimeout(()=>requestAnimationFrame(()=>{target?.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"start"});history.replaceState(null,"",location.pathname+location.search+hash)}),500)}
document.addEventListener("click",e=>{const link=e.target.closest("a[href]");if(!link||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const url=new URL(link.href,location.href),dropdownLink=link.closest(".dropdown-menu");if(dropdownLink&&url.origin===location.origin&&url.hash){e.preventDefault();nav.classList.remove("open");menu.setAttribute("aria-expanded","false");if(url.pathname===location.pathname){scrollFromTopTo(url.hash)}else{try{sessionStorage.setItem("eshan-section-target",url.hash)}catch(error){}location.assign(url.pathname+url.search)}return}if(url.origin===location.origin&&url.pathname===location.pathname&&!url.hash){e.preventDefault();history.replaceState(null,"",url.pathname+url.search);scrollTo({top:0,behavior:reduceMotion?"auto":"smooth"})}nav.classList.remove("open");menu.setAttribute("aria-expanded","false")});
addEventListener("resize",()=>{if(innerWidth>980){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}});
function updateHeader(){header.classList.toggle("scrolled",scrollY>18)}addEventListener("scroll",updateHeader,{passive:true});updateHeader();
const systemReduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches,motionButton=document.querySelector(".animation-toggle"),canvas=document.querySelector("#starfield"),ctx=canvas.getContext("2d");let reduceMotion=systemReduceMotion,stars=[],vw=0,vh=0,pointerX=0,pointerY=0,starFrame=0,lastStarFrame=0,techFrame=0,resizeTimer=0;try{const savedMotion=localStorage.getItem("eshan-motion-v1");if(savedMotion)reduceMotion=savedMotion==="reduced"}catch(e){}let motionPausedAt=reduceMotion?performance.now():0,motionPausedTotal=0;document.documentElement.dataset.motion=reduceMotion?"reduced":"full";
function resizeCanvas(){const dpr=Math.min(devicePixelRatio||1,1.5);vw=innerWidth;vh=innerHeight;canvas.width=Math.round(vw*dpr);canvas.height=Math.round(vh*dpr);canvas.style.width=vw+"px";canvas.style.height=vh+"px";ctx.setTransform(dpr,0,0,dpr,0,0);const n=Math.min(Math.max(Math.floor(vw*vh/6200),96),220);stars=Array.from({length:n},(_,i)=>{const d=.2+Math.random()*.8,r=Math.random(),tone=r>.92?"red":r>.84?"blue":"white";return{x:Math.random()*vw,y:Math.random()*vh,r:.45+d*1.15,a:.34+Math.random()*.55,t:.004+Math.random()*.009,dir:i%2?1:-1,d,tone}})}
function drawStars(time=performance.now()){starFrame=0;if(!reduceMotion&&time-lastStarFrame<40){starFrame=requestAnimationFrame(drawStars);return}lastStarFrame=time;ctx.clearRect(0,0,vw,vh);const shift=scrollY*.11;stars.forEach(s=>{const x=(s.x+pointerX*s.d+vw)%vw,y=(s.y+shift*s.d+pointerY*s.d+vh)%vh;ctx.beginPath();ctx.arc(x,y,s.r,0,Math.PI*2);ctx.fillStyle=s.tone==="blue"?"rgba(20,177,201,"+Math.min(s.a+.12,1)+")":s.tone==="red"?"rgba(255,100,88,"+Math.min(s.a+.08,1)+")":"rgba(225,238,255,"+s.a+")";ctx.fill();if(!reduceMotion){s.a+=s.t*.72*s.dir;if(s.a>.92||s.a<.28)s.dir*=-1}});if(!reduceMotion&&document.visibilityState==="visible")starFrame=requestAnimationFrame(drawStars)}
function startStars(){if(starFrame)cancelAnimationFrame(starFrame);starFrame=0;if(reduceMotion)drawStars();else if(document.visibilityState==="visible")starFrame=requestAnimationFrame(drawStars)}
const techScene=document.querySelector("[data-tech-scene]"),techPlanets=techScene?[...techScene.querySelectorAll("[data-tech-planet]")]:[],techShips=techScene?[...techScene.querySelectorAll("[data-tech-ship]")]:[],techTrails=techScene?[...techScene.querySelectorAll("[data-tech-trail]")]:[];
if(techScene&&techPlanets[0])techShips.forEach(ship=>techScene.insertBefore(ship,techPlanets[0]));
function techPlanetState(index,time){const planet=techPlanets[index],radius=Number(planet.dataset.radius),period=Number(planet.dataset.period),phase=Number(planet.dataset.phase),direction=Number(planet.dataset.direction||1),angle=phase+direction*time*Math.PI*2/period;return{x:610+Math.cos(angle)*radius,y:260+Math.sin(angle)*radius,radius,angle}}
function shortestAngle(from,to){let delta=(to-from+Math.PI)%(Math.PI*2)-Math.PI;if(delta< -Math.PI)delta+=Math.PI*2;return delta}
function techTransferPoint(route,progress){const angle=route.start.angle+route.delta*progress,radius=route.start.radius+(route.end.radius-route.start.radius)*progress+32*Math.sin(Math.PI*progress);return{x:610+Math.cos(angle)*radius,y:260+Math.sin(angle)*radius}}
function smoothstep(edge0,edge1,value){const t=Math.max(0,Math.min(1,(value-edge0)/(edge1-edge0)));return t*t*(3-2*t)}
const techClockOrigin=reduceMotion?motionPausedAt:performance.now();
function motionSeconds(now){
  const clock=reduceMotion&&motionPausedAt?motionPausedAt:now;
  return Math.max(0,(clock-motionPausedTotal-techClockOrigin)/1000);
}
function drawTechScene(time=performance.now()){
  techFrame=0;
  if(!techScene)return;
  const seconds=motionSeconds(time);
  techPlanets.forEach((planet,index)=>{
    const point=techPlanetState(index,seconds);
    planet.setAttribute("transform",`translate(${point.x} ${point.y})`);
  });
  techShips.forEach((ship,index)=>{
    const trail=techTrails[index],firstDeparture=Number(ship.dataset.launchDelay);
    if(seconds<firstDeparture){
      ship.style.opacity="0";
      if(trail)trail.style.opacity="0";
      return;
    }
    const duration=Number(ship.dataset.duration);
    const trailFade=1.8,cycle=duration+2.3;
    const trip=Math.floor((seconds-firstDeparture)/cycle);
    const departure=firstDeparture+trip*cycle;
    const local=seconds-departure,arrival=departure+duration;
    // Only the opening trip has a shared origin. Subsequent trips use the original routes.
    const from=trip===0?1:Number(ship.dataset.from);
    const to=Number(trip===0?(ship.dataset.openingTo??ship.dataset.to):ship.dataset.to);
    const start=techPlanetState(from,departure),end=techPlanetState(to,arrival);
    const route={start,end,delta:shortestAngle(start.angle,end.angle)};
    const flying=local<duration,progress=Math.min(local/duration,1);
    const point=techTransferPoint(route,progress),ahead=techTransferPoint(route,Math.min(progress+.012,1));
    const angle=Math.atan2(ahead.y-point.y,ahead.x-point.x)*180/Math.PI;
    ship.setAttribute("transform",`translate(${point.x} ${point.y}) rotate(${angle})`);
    ship.style.opacity=flying?"1":"0";
    if(!trail)return;
    const trailAge=Math.max(0,local-duration);
    if(flying||trailAge<trailFade){
      const head=flying?progress:1,tail=flying?Math.max(0,head-.28):Math.min(1,.72+.28*trailAge/trailFade);
      const parts=[];
      for(let step=0;step<=11;step++){
        const sample=techTransferPoint(route,tail+(head-tail)*step/11);
        parts.push((step?"L":"M")+sample.x.toFixed(1)+" "+sample.y.toFixed(1));
      }
      trail.setAttribute("d",parts.join(""));
      trail.style.opacity=String(flying?Math.min(1,progress*6):Math.max(0,1-trailAge/trailFade));
    }else{
      trail.setAttribute("d","");
      trail.style.opacity="0";
    }
  });
  if(!reduceMotion&&document.visibilityState==="visible")techFrame=requestAnimationFrame(drawTechScene);
}
function startTechScene(){if(techFrame)cancelAnimationFrame(techFrame);techFrame=0;if(!techScene)return;if(reduceMotion)drawTechScene();else if(document.visibilityState==="visible")techFrame=requestAnimationFrame(drawTechScene)}
function setSvgPaused(paused){document.querySelectorAll("svg").forEach(svg=>{try{if(paused&&svg.pauseAnimations)svg.pauseAnimations();else if(!paused&&svg.unpauseAnimations)svg.unpauseAnimations()}catch(e){}})}
function finishRescale(){resizeTimer=0;resizeCanvas();document.documentElement.classList.remove("is-rescaling");setSvgPaused(reduceMotion);startStars();startTechScene();requestAnimationFrame(()=>{if(typeof updateLifePath==="function")updateLifePath()})}
function scheduleRescale(){document.documentElement.classList.add("is-rescaling");if(starFrame)cancelAnimationFrame(starFrame);if(techFrame)cancelAnimationFrame(techFrame);starFrame=0;techFrame=0;setSvgPaused(true);clearTimeout(resizeTimer);resizeTimer=setTimeout(finishRescale,220)}
function setMotion(reduced,persist=true){const now=performance.now();if(reduced&&!reduceMotion)motionPausedAt=now;else if(!reduced&&reduceMotion&&motionPausedAt){motionPausedTotal+=now-motionPausedAt;motionPausedAt=0}reduceMotion=reduced;document.documentElement.dataset.motion=reduced?"reduced":"full";motionButton.textContent=reduced?"Resume animation":"Stop animation";motionButton.setAttribute("aria-pressed",String(reduced));setSvgPaused(reduced||document.documentElement.classList.contains("is-rescaling"));if(persist)try{localStorage.setItem("eshan-motion-v1",reduced?"reduced":"full")}catch(e){}startStars();startTechScene()}
motionButton.addEventListener("click",()=>setMotion(!reduceMotion));setMotion(reduceMotion,false);
let pendingSection="";try{pendingSection=sessionStorage.getItem("eshan-section-target")||"";sessionStorage.removeItem("eshan-section-target")}catch(error){}if(pendingSection&&document.querySelector(pendingSection))scrollFromTopTo(pendingSection);
addEventListener("pointermove",e=>{pointerX=(e.clientX/vw-.5)*-33.75;pointerY=(e.clientY/vh-.5)*-22.5},{passive:true});addEventListener("resize",scheduleRescale,{passive:true});document.addEventListener("visibilitychange",()=>{if(document.hidden){if(starFrame)cancelAnimationFrame(starFrame);if(techFrame)cancelAnimationFrame(techFrame);starFrame=0;techFrame=0}else{startStars();startTechScene()}});resizeCanvas();startStars();startTechScene();
document.querySelectorAll(".section-toc").forEach(toc=>{const links=[...toc.querySelectorAll('a[href^="#"]')],sections=links.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);if(!sections.length)return;let tocFrame=0;const updateToc=()=>{tocFrame=0;const focusLine=innerHeight*.32;let active=sections[0];sections.forEach(section=>{if(section.getBoundingClientRect().top<=focusLine)active=section});links.forEach(link=>{const selected=link.getAttribute("href")==="#"+active.id;link.classList.toggle("is-active",selected);if(selected)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current")})};const scheduleToc=()=>{if(!tocFrame)tocFrame=requestAnimationFrame(updateToc)};addEventListener("scroll",scheduleToc,{passive:true});addEventListener("resize",scheduleToc,{passive:true});updateToc()});
const reveals=document.querySelectorAll(".reveal");if("IntersectionObserver"in window&&!reduceMotion){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.1});reveals.forEach((el,i)=>{el.style.transitionDelay=Math.min(i%3,2)*80+"ms";observer.observe(el)})}else reveals.forEach(el=>el.classList.add("visible"));
const animationZones=document.querySelectorAll(".stellar-system,.field-scene");if("IntersectionObserver"in window){const motionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle("is-paused",!entry.isIntersecting)),{rootMargin:"120px"});animationZones.forEach(zone=>motionObserver.observe(zone))}
const modeButtons=[...document.querySelectorAll("[data-research-mode]")];function setMode(mode){document.documentElement.dataset.researchMode=mode;document.querySelectorAll("[data-mode-prompt],.mode-panel strong").forEach(prompt=>{prompt.textContent=mode==="simple"?"Want a more academic explanation?":"Want a simpler explanation?"});modeButtons.forEach(b=>{const active=b.dataset.researchMode===mode;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});try{localStorage.setItem("eshan-research-mode-v3",mode)}catch(e){}}
if(modeButtons.length){let saved="scientific";try{saved=localStorage.getItem("eshan-research-mode-v3")||"scientific"}catch(e){}setMode(saved==="simple"?"simple":"scientific");modeButtons.forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.researchMode)))}
const lifePath=document.querySelector(".life-path"),lifePathSvg=lifePath?.querySelector(".life-path-line"),lifePathCurve=lifePathSvg?.querySelector("path");
function updateLifePath(){if(!lifePath||!lifePathSvg||!lifePathCurve||innerWidth<=760)return;const events=[...lifePath.querySelectorAll(".life-event")].sort((a,b)=>a.offsetTop-b.offsetTop),width=lifePath.clientWidth,height=lifePath.scrollHeight,points=events.map(event=>({x:event.offsetLeft+event.offsetWidth/2,y:event.offsetTop+11}));if(points.length<2)return;lifePathSvg.setAttribute("viewBox",`0 0 ${width} ${height}`);let path=`M ${points[0].x} ${points[0].y}`;for(let i=1;i<points.length;i++){const previous=points[i-1],current=points[i],bend=Math.max((current.y-previous.y)*.44,38),sway=(i%2?1:-1)*Math.min(width*.055,54);path+=` C ${previous.x+sway} ${previous.y+bend}, ${current.x-sway} ${current.y-bend}, ${current.x} ${current.y}`}lifePathCurve.setAttribute("d",path)}
if(lifePath){requestAnimationFrame(updateLifePath);addEventListener("load",updateLifePath,{once:true})}
document.querySelectorAll("[data-testimonial-carousel]").forEach(carousel=>{const slides=[...carousel.querySelectorAll("[data-testimonial]")],counter=carousel.querySelector("[data-testimonial-count]");let index=0;function show(next){index=(next+slides.length)%slides.length;slides.forEach((slide,i)=>{slide.hidden=i!==index;slide.classList.toggle("is-active",i===index)});if(counter)counter.textContent=`${index+1} / ${slides.length}`}carousel.querySelector("[data-testimonial-prev]")?.addEventListener("click",()=>show(index-1));carousel.querySelector("[data-testimonial-next]")?.addEventListener("click",()=>show(index+1));show(0)});
// 2026-12-18: click-to-zoom for content images that are not already links.
(()=>{if(document.querySelector("[data-image-lightbox]"))return;const candidates=[...document.querySelectorAll("main img")].filter(img=>!img.closest("a")&&!img.hasAttribute("data-no-zoom"));if(!candidates.length)return;const lightbox=document.createElement("div");lightbox.className="image-lightbox";lightbox.dataset.imageLightbox="";lightbox.hidden=true;lightbox.innerHTML='<button class="image-lightbox-close" type="button" aria-label="Close enlarged image">×</button><figure><img alt=""><figcaption></figcaption></figure>';document.body.appendChild(lightbox);const enlarged=lightbox.querySelector("img"),caption=lightbox.querySelector("figcaption"),close=lightbox.querySelector(".image-lightbox-close");let returnFocus=null;function openImage(img){returnFocus=img;enlarged.src=img.currentSrc||img.src;enlarged.alt=img.alt||"";caption.textContent=img.alt||"";lightbox.hidden=false;document.body.classList.add("image-lightbox-open");close.focus()}function closeImage(){lightbox.hidden=true;document.body.classList.remove("image-lightbox-open");enlarged.removeAttribute("src");if(returnFocus)returnFocus.focus({preventScroll:true})}candidates.forEach(img=>{img.classList.add("zoomable-image");img.tabIndex=0;img.setAttribute("role","button");img.setAttribute("aria-label",img.alt?`Enlarge image: ${img.alt}`:"Enlarge image");img.addEventListener("click",()=>openImage(img));img.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openImage(img)}})});close.addEventListener("click",closeImage);lightbox.addEventListener("click",event=>{if(event.target===lightbox)closeImage()});document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!lightbox.hidden)closeImage()})})();
