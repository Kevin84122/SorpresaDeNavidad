"use strict";
const $ = id => document.getElementById(id);
const music = $("backgroundMusic"), toggle = $("musicToggle");
const welcome = $("welcome"), opening = $("opening"), experience = $("experience");
const scene = $("scene"), book = $("book"), start = $("startButton");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const pages = [
  {chapter:"CAPÍTULO I",title:"Nuestra historia",text:"Hay momentos que se convierten en recuerdos y personas que se convierten en hogar. Tú eres mi lugar favorito."},
  {chapter:"CAPÍTULO II",title:"Nuestros momentos",text:"Aquí guardaremos nuestras fotografías y todos esos pequeños momentos que hacen especial nuestra historia."},
  {chapter:"CAPÍTULO III",title:"Para ti",text:"Este libro apenas comienza. Todavía nos quedan muchas páginas por escribir juntos."}
];
let current = 0, busy = false, touchX = null;
const delay = ms => new Promise(resolve => setTimeout(resolve, reduced.matches ? 0 : ms));
function updateMusic(){toggle.textContent=music.paused?"♫":"Ⅱ";toggle.setAttribute("aria-label",music.paused?"Reproducir música":"Pausar música");}
async function playMusic(){try{await music.play();}catch(e){console.info("Audio pendiente o no disponible:",e.message);}updateMusic();}
music.volume=.5;music.addEventListener("play",updateMusic);music.addEventListener("pause",updateMusic);
toggle.addEventListener("click",()=>music.paused?playMusic():music.pause());
for(let i=0;i<22;i++){const m=document.createElement("span");m.className="mote";m.textContent="✦";m.style.left=`${Math.random()*100}%`;m.style.top=`${Math.random()*100}%`;m.style.animationDelay=`${Math.random()*5}s`;$("motes").append(m);}
function renderPage(){const p=pages[current];$("chapter").textContent=p.chapter;$("pageTitle").textContent=p.title;$("pageText").textContent=p.text;$("pageCount").textContent=`${current+1} / ${pages.length}`;$("prev").disabled=current===0;$("next").disabled=current===pages.length-1;const el=$("page");el.classList.remove("turn");void el.offsetWidth;el.classList.add("turn");}
start.addEventListener("click",async()=>{if(busy)return;busy=true;start.disabled=true;playMusic();scene.classList.add("zoom");await delay(1250);welcome.hidden=true;opening.hidden=false;toggle.hidden=false;await delay(100);book.classList.add("open");await delay(2400);opening.hidden=true;experience.hidden=false;current=0;renderPage();$("page").focus();busy=false;});
function move(n){const next=current+n;if(next>=0&&next<pages.length){current=next;renderPage();}}
$("prev").addEventListener("click",()=>move(-1));$("next").addEventListener("click",()=>move(1));
$("page").addEventListener("touchstart",e=>{touchX=e.changedTouches[0].clientX;},{passive:true});$("page").addEventListener("touchend",e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(dx)>45)move(dx<0?1:-1);},{passive:true});
document.addEventListener("keydown",e=>{if(!experience.hidden){if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1);}});
$("home").addEventListener("click",()=>{if(busy)return;music.pause();music.currentTime=0;experience.hidden=true;opening.hidden=true;toggle.hidden=true;book.classList.remove("open");scene.classList.remove("zoom");welcome.hidden=false;start.disabled=false;start.focus();});
console.log("SorpresaDeNavidad V2.0");
