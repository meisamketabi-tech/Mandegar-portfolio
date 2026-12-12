const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".main-nav");
if(menuButton&&navigation){
  menuButton.addEventListener("click",()=>{
    const open=navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
  });
  navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
  }));
}
const header=document.querySelector(".site-header");
const progress=document.querySelector(".page-progress");
const heroImage=document.querySelector(".hero-image");
let ticking=false;
function updateScroll(){
  const y=window.scrollY;
  if(header) header.classList.toggle("scrolled",y>35);
  if(progress){
    const max=document.documentElement.scrollHeight-window.innerHeight;
    progress.style.width=(max>0?y/max*100:0)+"%";
  }
  if(heroImage&&window.matchMedia("(min-width:801px)").matches){
    heroImage.style.transform="scale(1.035) translateY("+Math.min(y*.12,85)+"px)";
  }
  ticking=false;
}
window.addEventListener("scroll",()=>{
  if(!ticking){window.requestAnimationFrame(updateScroll);ticking=true;}
},{passive:true});
updateScroll();
const revealItems=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  revealItems.forEach(item=>observer.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add("is-visible"));
}
const projectTitles={"zanjan-residential":"ساختمان مسکونی شهرک کارمندان | ماندگار"};
const projectId=new URLSearchParams(window.location.search).get("id");
if(projectId&&projectTitles[projectId])document.title=projectTitles[projectId];