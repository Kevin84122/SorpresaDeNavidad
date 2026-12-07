"use strict";
const $ = id => document.getElementById(id);
const music = $("backgroundMusic"), toggle = $("musicToggle");
const welcome = $("welcome"), opening = $("opening"), experience = $("experience");
const scene = $("scene"), book = $("book"), start = $("startButton");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
// Tiempos absolutos de la canción (segundos). Ajustables a oído.
const FIRST_NOTE = 6;
const SECOND_NOTE = 10.75;
const INTRO_END = 15.5;
const SHEET_TIME = 0.65;
const pages = [
  {chapter:"I",title:"Mi Rosita Hermosa",text:"Hay momentos que se convierten en recuerdos y personas que se convierten en hogar y realmente contigo es el lugar donde siempre quiero estar."},
  {chapter:"II",title:"AMOR",text:"Este libro apenas es el comienzo de ello Y Todavía nos quedan muchas páginas por escribir juntos Te Amo."},
  {chapter:"CAPÍTULO I",title:"Nuestros momentos",text:"Aquí guardaremos nuestras fotografías y todos esos pequeños momentos que hacen especial nuestra historia."}
];
let current = 0, busy = false, touchX = null, turning = false;
let intro = false, introTimer = null, audioFailed = false, startedAt = 0, session = 0;
const nav = document.querySelector(".page-nav");
function stopIntro(){ clearInterval(introTimer); introTimer=null; intro=false; nav.style.visibility=""; $("home").style.visibility=""; }
function clock(){return audioFailed ? (performance.now()-startedAt)/1000 : music.currentTime;}
function syncIntro(){
  if(!intro || experience.hidden || turning) return;
  const t=clock();
  const target=t>=INTRO_END-(reduced.matches?0:SHEET_TIME)?2:t>=SECOND_NOTE?1:0;
  if(current!==target) changePage(target);
  if(t>=INTRO_END && current===2 && !turning){stopIntro();updateNavigation();syncCaptions();}
}
function beginIntro(){
  intro=true; current=0; nav.style.visibility="hidden"; $("home").style.visibility="hidden";
  renderPage(); syncIntro();
  if(intro) introTimer=setInterval(syncIntro,25);
}
const delay = ms => new Promise(resolve => setTimeout(resolve,ms));
async function until(seconds){while(clock()<seconds) await delay(20);}
function updateMusic(){toggle.textContent=music.paused?"♫":"Ⅱ";toggle.setAttribute("aria-label",music.paused?"Reproducir música":"Pausar música");}
async function playMusic(){const token=session;try{await music.play();if(token===session)audioFailed=false;}catch(e){if(token===session){if(!audioFailed)startedAt=performance.now()-music.currentTime*1000;audioFailed=true;}console.info("Audio pendiente o no disponible:",e.message);}updateMusic();}
music.volume=.5;music.addEventListener("play",updateMusic);music.addEventListener("pause",updateMusic);
toggle.addEventListener("click",()=>music.paused?playMusic():music.pause());
for(let i=0;i<22;i++){const m=document.createElement("span");m.className="mote";m.textContent="✦";m.style.left=`${Math.random()*100}%`;m.style.top=`${Math.random()*100}%`;m.style.animationDelay=`${Math.random()*5}s`;$("motes").append(m);}
function updateNavigation(){
  $("prev").disabled=intro||turning||current===0;
  $("next").disabled=intro||turning||current===pages.length-1;
}
function renderPage(){
  const p=pages[current];
  $("chapter").textContent=p.chapter; $("pageTitle").textContent=p.title;
  $("pageText").textContent=p.text;
  $("pageCount").textContent=`${current+1} / ${pages.length}`;
  updateNavigation();
}
// La hoja anterior se desliza sobre la nueva, como papel real.
function changePage(target){
  if(target===current) return;
  const el=$("page"), direction=target>current?1:-1;
  if(reduced.matches || turning){current=target;renderPage();return;}
  const old=el.cloneNode(true);
  old.removeAttribute("id"); old.removeAttribute("tabindex");
  old.querySelectorAll("[id]").forEach(node=>node.removeAttribute("id"));
  old.setAttribute("aria-hidden","true"); old.inert=true;
  old.classList.add("sliding-sheet",direction>0?"sheet-forward":"sheet-backward");
  old.style.width=`${el.offsetWidth}px`; old.style.height=`${el.offsetHeight}px`;
  old.style.left=`${el.offsetLeft}px`; old.style.top=`${el.offsetTop}px`;
  el.parentElement.appendChild(old);
  turning=true; current=target; renderPage();
  el.classList.add(direction>0?"reveal-forward":"reveal-backward");
  let finished=false;
  function finish(){
    if(finished)return; finished=true; old.remove();
    el.classList.remove("reveal-forward","reveal-backward");
    turning=false;
    if(intro) syncIntro();
    updateNavigation();
  }
  old.addEventListener("animationend",finish,{once:true});
  setTimeout(finish,750);
}
start.addEventListener("click",async()=>{
  if(busy)return;
  busy=true;start.disabled=true;session++;audioFailed=false;
  startedAt=performance.now();music.currentTime=0;playMusic();
  scene.classList.add("zoom");
  await until(2.5);
  welcome.hidden=true;opening.hidden=false;toggle.hidden=false;
  opening.classList.add("opening-arrive");
  await until(2.65);
  book.classList.add("open");
  await until(FIRST_NOTE);
  // Superponer escenas para que la primera hoja nazca del libro abierto.
  opening.classList.remove("opening-arrive");
  opening.classList.add("opening-depart");
  experience.classList.add("reader-arrive");
  experience.hidden=false;
  beginIntro();
  await delay(reduced.matches?0:700);
  opening.hidden=true;opening.classList.remove("opening-depart");
  experience.classList.remove("reader-arrive");
  $("page").focus({preventScroll:true});busy=false;
});
function move(n){if(intro||busy||turning||experience.hidden)return;const next=current+n;if(next>=0&&next<pages.length){changePage(next);}}
$("prev").addEventListener("click",()=>move(-1));$("next").addEventListener("click",()=>move(1));
$("page").addEventListener("touchstart",e=>{touchX=e.changedTouches[0].clientX;},{passive:true});$("page").addEventListener("touchend",e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(dx)>45)move(dx<0?1:-1);},{passive:true});
document.addEventListener("keydown",e=>{if(!experience.hidden){if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1);}});
$("home").addEventListener("click",()=>{if(busy||turning)return;session++;stopIntro();music.pause();music.currentTime=0;experience.hidden=true;opening.hidden=true;toggle.hidden=true;book.classList.remove("open");scene.classList.remove("zoom");welcome.hidden=false;start.disabled=false;start.focus();});
// V2.6: subtítulos independientes del libro.
// El JSON contiene ejemplos originales, no una traducción de la canción.
const captions = document.createElement("aside");
captions.className = "song-captions";
captions.hidden = true;
captions.innerHTML = '<div class="caption-ornament" aria-hidden="true">──── ♫ ────</div><p class="song-line"></p><small>Home · Edith Whiskers</small>';
document.querySelector(".reader").append(captions);
const captionLine = captions.querySelector(".song-line");
let cues = [], shownCue = null;
fetch("assets/music/subtitles.json?v=2.6")
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(data => { cues = data.filter(c => Number.isFinite(c.start) && Number.isFinite(c.end) && c.end > c.start && typeof c.text === "string").sort((a,b)=>a.start-b.start); syncCaptions(); })
  .catch(e => console.warn("Subtítulos no disponibles:", e));
function syncCaptions(){
  const t = music.currentTime;
  const cue = !experience.hidden && !intro && t >= INTRO_END && !audioFailed
    ? cues.find(c => t >= c.start && t < c.end) || null : null;
  if(cue === shownCue) return;
  shownCue = cue;
  captions.hidden = !cue;
  captionLine.textContent = cue ? cue.text : "";
  if(cue && !reduced.matches && captionLine.animate) captionLine.animate([{opacity:0,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],{duration:450,easing:"ease-out"});
}
["timeupdate","seeked","play","pause","ended"].forEach(e=>music.addEventListener(e,syncCaptions));
// También observa el desbloqueo al terminar de deslizar la tercera hoja.
setInterval(syncCaptions,100);
$("home").addEventListener("click",syncCaptions);
console.log("SorpresaDeNavidad V2.9");
