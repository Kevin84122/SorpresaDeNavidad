"use strict";
const $ = id => document.getElementById(id);
const music = $("backgroundMusic"), toggle = $("musicToggle");
const welcome = $("welcome"), opening = $("opening"), experience = $("experience");
const scene = $("scene"), book = $("book"), start = $("startButton");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
// Tiempos absolutos de la canción (segundos). Ajustables a oído.
const SECOND_NOTE = 8.5;
const INTRO_END = 12;
const pages = [
  {chapter:"NOTA I",title:"Nuestra historia",text:"Hay momentos que se convierten en recuerdos y personas que se convierten en hogar. Tú eres mi lugar favorito."},
  {chapter:"NOTA II",title:"Para ti",text:"Este libro apenas comienza. Todavía nos quedan muchas páginas por escribir juntos."},
  {chapter:"CAPÍTULO I",title:"Nuestros momentos",text:"Aquí guardaremos nuestras fotografías y todos esos pequeños momentos que hacen especial nuestra historia."}
];
let current = 0, busy = false, touchX = null;
let intro = false, introTimer = null, audioFailed = false, startedAt = 0, session = 0;
const nav = document.querySelector(".page-nav");
function stopIntro(){ clearInterval(introTimer); introTimer=null; intro=false; nav.style.visibility=""; $("home").style.visibility=""; }
function syncIntro(){
  if(!intro || experience.hidden) return;
  const t = audioFailed ? (performance.now()-startedAt)/1000 : music.currentTime;
  if(t>=INTRO_END){ stopIntro(); current=1; renderPage(); return; }
  const target=t>=SECOND_NOTE?1:0;
  if(current!==target){current=target;renderPage();}
}
function beginIntro(){
  intro=true; current=0; nav.style.visibility="hidden"; $("home").style.visibility="hidden";
  renderPage(); syncIntro();
  if(intro) introTimer=setInterval(syncIntro,100);
}
const delay = ms => new Promise(resolve => setTimeout(resolve, reduced.matches ? 0 : ms));
function updateMusic(){toggle.textContent=music.paused?"♫":"Ⅱ";toggle.setAttribute("aria-label",music.paused?"Reproducir música":"Pausar música");}
async function playMusic(){const token=session;try{await music.play();if(token===session)audioFailed=false;}catch(e){if(token===session)audioFailed=true;console.info("Audio pendiente o no disponible:",e.message);}updateMusic();}
music.volume=.5;music.addEventListener("play",updateMusic);music.addEventListener("pause",updateMusic);
toggle.addEventListener("click",()=>music.paused?playMusic():music.pause());
for(let i=0;i<22;i++){const m=document.createElement("span");m.className="mote";m.textContent="✦";m.style.left=`${Math.random()*100}%`;m.style.top=`${Math.random()*100}%`;m.style.animationDelay=`${Math.random()*5}s`;$("motes").append(m);}
function renderPage(){const p=pages[current];$("chapter").textContent=p.chapter;$("pageTitle").textContent=p.title;$("pageText").textContent=p.text;$("pageCount").textContent=`${current+1} / ${pages.length}`;$("prev").disabled=intro||current===0;$("next").disabled=intro||current===pages.length-1;const el=$("page");el.classList.remove("turn");void el.offsetWidth;el.classList.add("turn");}
start.addEventListener("click",async()=>{if(busy)return;busy=true;start.disabled=true;session++;audioFailed=false;startedAt=performance.now();music.currentTime=0;playMusic();scene.classList.add("zoom");await delay(1600);welcome.hidden=true;opening.hidden=false;toggle.hidden=false;await delay(150);book.classList.add("open");await delay(3450);opening.hidden=true;experience.hidden=false;beginIntro();$("page").focus();busy=false;});
function move(n){if(intro||busy||experience.hidden)return;const next=current+n;if(next>=0&&next<pages.length){current=next;renderPage();}}
$("prev").addEventListener("click",()=>move(-1));$("next").addEventListener("click",()=>move(1));
$("page").addEventListener("touchstart",e=>{touchX=e.changedTouches[0].clientX;},{passive:true});$("page").addEventListener("touchend",e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(dx)>45)move(dx<0?1:-1);},{passive:true});
document.addEventListener("keydown",e=>{if(!experience.hidden){if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1);}});
$("home").addEventListener("click",()=>{if(busy)return;session++;stopIntro();music.pause();music.currentTime=0;experience.hidden=true;opening.hidden=true;toggle.hidden=true;book.classList.remove("open");scene.classList.remove("zoom");welcome.hidden=false;start.disabled=false;start.focus();});
console.log("SorpresaDeNavidad V2.2");
