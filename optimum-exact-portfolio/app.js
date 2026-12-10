const builds = [
  {name:"Optimum racing",category:"Game",url:"https://apex-launchpad-cikd.vercel.app/",image:"assets/builds/optimum-racing.png"},
  {name:"Optimum cross words",category:"Event Game",url:"https://optimum-words-uffv.vercel.app/",image:"assets/builds/optimum-cross-words.png",contribution:true,contributionType:"Community game",contributionDescription:"A playful word-game experience made around the Optimum community."},
  {name:"Optimum run",category:"Game",url:"https://optimum-runn.vercel.app/",image:"assets/builds/optimum-run.png"},
  {name:"Optimum maze",category:"Game",url:"https://optimum-maze-75ta.vercel.app/",image:"assets/builds/optimum-maze.png"},
  {name:"Optimum vault",category:"Game",url:"https://optimum-vault.vercel.app/",image:"assets/builds/optimum-vault.png"},
  {name:"Community card gen",category:"Tool",url:"https://optimum-licence.vercel.app/",image:"assets/builds/community-card-gen.png",contribution:true,contributionType:"Community tool",contributionDescription:"A small utility for creating an Optimum-inspired member card."},
  {name:"Ion wake",category:"Game",url:"https://lark-raven.grok.me/",image:"assets/builds/ion-wake.png"},
  {name:"Flux",category:"Tool",url:"https://optimum-flux-guide.lovable.app/chat",image:"assets/builds/flux.png"},
  {name:"Flip and match",category:"Game",url:"https://optimum-mem-match.lovable.app/",image:"assets/builds/flip-and-match.png"},
  {name:"PFP art studio",category:"Tool",url:"https://pfp-art-studio.lovable.app/",image:"assets/builds/pfp-art-studio.png"},
  {name:"Optimum speed run",category:"Game",url:"https://ultra-pulse.lovable.app/",image:"assets/builds/optimum-speed-run.png"}
];
const artworks = [
  {image:"assets/artworks/art-30.webp",alt:"Boxing training character artwork",index:0},
  "art-7","art-20","art-13","art-21","art-22","art-29","art-23","art-3","art-14","art-15","art-24","art-5","art-10","art-4","art-2","art-17","art-25","art-19","art-28","art-18","art-8","art-9","art-11","art-1","art-26","art-27","art-12","art-6","art-16"
].map((name,i)=>({image:`assets/artworks/${name}.webp`,alt:`Optimum artwork ${name.replace("art-","")}`,index:i}));
const SOCIAL_LINKS={discord:"",x:"https://x.com/l0nw0lfx",github:"https://github.com/l0nw0lf"};
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const toast=$(".toast");
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600)}
function projectCard(project,index,featured=false){
  const a=document.createElement("a");a.className=featured?"featured-card":"build-card";a.href=project.url;a.target="_blank";a.rel="noopener noreferrer";a.setAttribute("aria-label",`Open ${project.name} in a new tab`);
  const visual=document.createElement("div");visual.className="project-image";
  const img=document.createElement("img");img.src=project.image;img.alt=`${project.name} preview`;img.loading="lazy";img.decoding="async";
  const num=document.createElement("span");num.className="project-number";num.textContent=`BUILD / ${String(index+1).padStart(2,"0")}`;
  const arrow=document.createElement("span");arrow.className="project-arrow";arrow.textContent="↗";visual.append(img,num,arrow);
  const meta=document.createElement("div");meta.className="project-meta";
  const title=document.createElement("strong");title.textContent=project.name;
  const category=document.createElement("span");category.textContent=project.category;
  meta.append(title,category);a.append(visual,meta);return a;
}
const featured=$("#featured-builds"),allBuilds=$("#all-builds-grid");
builds.slice(0,3).forEach((p,i)=>featured.append(projectCard(p,i,true)));
function renderBuilds(filter="All"){
  allBuilds.replaceChildren();
  builds.forEach((p,i)=>{if(filter==="All"||p.category===filter)allBuilds.append(projectCard(p,i,false))});
  $("#build-count").textContent=`${String(allBuilds.children.length).padStart(2,"0")} PROJECTS`;
}
renderBuilds();
$$(".filter-chip").forEach(btn=>btn.addEventListener("click",()=>{$$(".filter-chip").forEach(b=>b.classList.toggle("active",b===btn));renderBuilds(btn.dataset.filter)}));
const artGrid=$("#art-grid"),lightbox=$("#art-lightbox"),lightboxImg=$("figure img",lightbox),lightboxIndex=$("#lightbox-index");
let currentArt=0,previousFocus=null;
function openArt(index){currentArt=(index+artworks.length)%artworks.length;const art=artworks[currentArt];lightboxImg.src=art.image;lightboxImg.alt=art.alt;lightboxIndex.textContent=`${String(currentArt+1).padStart(2,"0")} / ${String(artworks.length).padStart(2,"0")}`;lightbox.hidden=false;document.body.style.overflow="hidden";previousFocus=document.activeElement;$(".lightbox-close").focus()}
function closeArt(){lightbox.hidden=true;document.body.style.overflow="";if(previousFocus)previousFocus.focus()}
artworks.forEach((art,i)=>{const b=document.createElement("button");b.type="button";b.className="art-tile";b.setAttribute("aria-label",`View artwork ${i+1}`);const img=document.createElement("img");img.src=art.image;img.alt=art.alt;img.loading=i<8?"eager":"lazy";img.decoding="async";b.append(img);b.addEventListener("click",()=>openArt(i));artGrid.append(b)});
$("#art-count").textContent=`${String(artworks.length).padStart(2,"0")} PIECES`;
const contributionBuilds=builds.filter(project=>project.contribution);
$("#build-total").textContent=String(builds.length).padStart(2,"0");
$("#art-total").textContent=String(artworks.length).padStart(2,"0");
$("#contribution-total").textContent=String(contributionBuilds.length).padStart(2,"0");
const contributionGrid=$("#contribution-grid");
contributionBuilds.forEach(project=>{
  const card=document.createElement("a");card.className="contribution-card";card.href=project.url;card.target="_blank";card.rel="noopener noreferrer";
  const image=document.createElement("img");image.src=project.image;image.alt=project.name+" preview";image.loading="lazy";
  const body=document.createElement("span");body.className="contribution-card-copy";
  const label=document.createElement("small");label.textContent=project.contributionType||"Community contribution";
  const title=document.createElement("strong");title.textContent=project.name;
  const description=document.createElement("span");description.textContent=project.contributionDescription||"A project made for the Optimum ecosystem.";
  body.append(label,title,description);const arrow=document.createElement("i");arrow.textContent="↗";card.append(image,body,arrow);contributionGrid.append(card);
});
$(".lightbox-close").addEventListener("click",closeArt);
$(".lightbox-prev").addEventListener("click",()=>openArt(currentArt-1));
$(".lightbox-next").addEventListener("click",()=>openArt(currentArt+1));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeArt()});
document.addEventListener("keydown",e=>{if(lightbox.hidden)return;if(e.key==="Escape")closeArt();if(e.key==="ArrowLeft")openArt(currentArt-1);if(e.key==="ArrowRight")openArt(currentArt+1)});
const menuButton=$(".menu-toggle"),nav=$(".main-nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close menu":"Open menu")});
$$(".nav-link").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false")}));
const navTargets=$$(".nav-link").map(a=>$(a.getAttribute("href"))).filter(Boolean);
if("IntersectionObserver"in window){const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$(".nav-link").forEach(a=>a.classList.toggle("active",a.getAttribute("href")===`#${entry.target.id}`))}}),{rootMargin:"-35% 0px -55% 0px"});navTargets.forEach(s=>navObserver.observe(s))}
const revealEls=$$(".reveal");
if("IntersectionObserver"in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target)}}),{threshold:.12});revealEls.forEach(el=>revealObserver.observe(el))}else revealEls.forEach(el=>el.classList.add("is-visible"));
const progress=$(".scroll-progress");
function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=`${max>0?(window.scrollY/max)*100:0}%`}
window.addEventListener("scroll",updateProgress,{passive:true});updateProgress();
const socials=$("#social-links");
Object.entries(SOCIAL_LINKS).forEach(([name,url])=>{if(!url)return;const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=name==="x"?"X":name.toUpperCase();a.setAttribute("aria-label",name);socials.append(a)});
if(!socials.children.length){const note=document.createElement("span");note.className="copyright";note.textContent="SOCIAL LINKS TO BE ADDED";socials.append(note)}

/* Scroll-linked motion system */
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const motionTargets=[
  {selector:".hero-visual",property:"--hero-shift",factor:-.105},
  {selector:".hero-visual",property:"--hero-tilt",factor:-.0018,suffix:"deg"},
  {selector:".contribution-visual",property:"--depth-shift",factor:-.075},
  {selector:".about-image img",property:"--about-shift",factor:-.055}
];
let motionFrame=0;
function paintScrollMotion(){
  motionFrame=0;
  if(reduceMotion)return;
  const vh=window.innerHeight||1;
  motionTargets.forEach(item=>{
    document.querySelectorAll(item.selector).forEach(el=>{
      const rect=el.getBoundingClientRect();
      const progress=(rect.top+rect.height*.5-vh*.5)/vh;
      const value=progress*item.factor*vh;
      el.style.setProperty(item.property, value.toFixed(2)+(item.suffix||"px"));
    });
  });
}
function requestMotion(){if(!motionFrame)motionFrame=requestAnimationFrame(paintScrollMotion)}
window.addEventListener("scroll",requestMotion,{passive:true});
window.addEventListener("resize",requestMotion,{passive:true});
paintScrollMotion();
const artTiles=$$(".art-tile");
if("IntersectionObserver"in window&&!reduceMotion){
  const artRevealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("in-view");artRevealObserver.unobserve(entry.target)}
  }),{threshold:.08,rootMargin:"0px 0px -5% 0px"});
  artTiles.forEach((tile,i)=>{tile.style.transitionDelay=(i%4)*65+"ms";artRevealObserver.observe(tile)});
}else artTiles.forEach(tile=>tile.classList.add("in-view"));
const scrollCue=document.createElement("div");scrollCue.className="scroll-cue";scrollCue.setAttribute("aria-hidden","true");scrollCue.textContent="↓";document.body.append(scrollCue);
function cueVisibility(){scrollCue.classList.toggle("visible",window.scrollY>500&&window.innerHeight+window.scrollY<document.documentElement.scrollHeight-180)}
window.addEventListener("scroll",cueVisibility,{passive:true});cueVisibility();

/* Vertical scroll drives the horizontal featured-work reel on larger screens */
const showcase=$("#build-showcase"),showcaseSticky=$(".build-showcase-sticky"),showcaseTrack=$("#featured-builds"),showcaseRail=$(".showcase-rail-line i"),showcaseCounter=$("#showcase-counter");
let showcaseDistance=0,showcaseStart=0,showcaseEnd=0,showcaseFrame=0;
function measureShowcase(){
  if(!showcase||!showcaseTrack)return;
  if(window.innerWidth<=720||reduceMotion){showcase.style.height="auto";showcaseTrack.style.transform="";showcaseDistance=0;return}
  showcaseDistance=Math.max(0,showcaseTrack.scrollWidth-showcaseSticky.clientWidth+1);
  const stickyTop=parseFloat(getComputedStyle(showcaseSticky).top)||82;
  showcase.style.height=(window.innerHeight-stickyTop+showcaseDistance)+"px";
  showcaseStart=showcase.getBoundingClientRect().top+window.scrollY;
  showcaseEnd=showcaseStart+showcase.offsetHeight-showcaseSticky.offsetHeight;
  updateShowcase();
}
function updateShowcase(){
  if(window.innerWidth<=720||reduceMotion||!showcaseDistance)return;
  const progress=Math.max(0,Math.min(1,(window.scrollY-showcaseStart)/Math.max(1,showcaseEnd-showcaseStart)));
  showcaseTrack.style.transform=`translate3d(${-showcaseDistance*progress}px,0,0)`;
  if(showcaseRail)showcaseRail.style.width=(progress*100)+"%";
  if(showcaseCounter){const total=Math.max(1,showcaseTrack.children.length);const active=Math.min(total,Math.floor(progress*(total-1))+1);showcaseCounter.textContent=String(active).padStart(2,"0")+" — "+String(total).padStart(2,"0")}
}
function scheduleShowcase(){if(!showcaseFrame)showcaseFrame=requestAnimationFrame(()=>{showcaseFrame=0;updateShowcase()})}
window.addEventListener("scroll",scheduleShowcase,{passive:true});
window.addEventListener("resize",measureShowcase);
if("ResizeObserver"in window&&showcaseTrack)new ResizeObserver(measureShowcase).observe(showcaseTrack);
measureShowcase();
const contributionSection=$(".contribution-section");
if(contributionSection&&"IntersectionObserver"in window){const contributionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>contributionSection.classList.toggle("is-active",entry.isIntersecting)),{threshold:.25});contributionObserver.observe(contributionSection)}
