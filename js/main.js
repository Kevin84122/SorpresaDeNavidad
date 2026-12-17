"use strict";
const $ = id => document.getElementById(id);
const music = $("backgroundMusic"), toggle = $("musicToggle");
const welcome = $("welcome"), opening = $("opening"), experience = $("experience");
const scene = $("scene"), book = $("book"), start = $("startButton");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
// Tiempos absolutos de la canción (segundos). Ajustables a oído.
const FIRST_NOTE = 6;
const SECOND_NOTE = 10.75;
const INTRO_END = 15.9;
const SHEET_TIME = 0.65;
const pages = [
  {chapter:"I",title:"MI ROSITA HERMOSA",text:"Hay Momentos Que Se Convierten En Recuerdos Y Personas Que Se Convierten En Hogar Y Realmente Contigo Es El Lugar Donde Siempre Quiero Estar."},
  {chapter:"II",title:"AMOR",text:"Este Libro Apenas Es El Comienzo De Ello Y Todavía Nos Quedan Muchas Páginas Por Escribir Juntos Te Amo."},
  {chapter:"CAPÍTULO I",title:"NESTRO INICIO",text:"Éramos Dos Niños Con Un Mundo Por Descubrir, Sin Imaginar Que Algún Día Nuestros Caminos Se Encontrarían Para Escribir Una Historia Juntos. Nunca Imagine El Conocerte Pero Me Alegro Mucho De Haberlo Hecho",photos:[{src:"assets/images/Imagen_Hoja1_Yo.jpeg",alt:"Fotografía de Kevin de pequeño"},{src:"assets/images/Imagen_Hoja1_Rosita.jpeg",alt:"Fotografía de Rosa de pequeña"}]},
  {"chapter": "CAPÍTULO II", "title": "ALTOS Y BAJOS", "text": "Sé Que Hemos Tenido Días Buenos Y Malos, Como Todos En Este Mundo. Hubo Un Momento En El Que Sentí Que Nuestra Historia Llegaba A Su Fin, Y Me Dolía Imaginar Un Futuro En El Que Ya No Estuvieras A Mi Lado.\n\nQuizás No Siempre He Sabido Amarte De La Manera Correcta, Pero Incluso En Nuestros Peores Momentos, Nunca Dejaste De Ser Alguien Especial Para Mí.\n\nNo Quiero Una Historia Perfecta, Quiero Una Historia Contigo, En La Que Aprendamos De Nuestros Errores, Cuidemos Nuestro Amor Y Nunca Olvidemos Lo Mucho Que Significamos El Uno Para El Otro.", "video": "assets/videos/VIDEO_PELEA_HOJA2.mp4", "poster": "assets/videos/VIDEO_PELEA_HOJA2.jpg"},
  {"chapter": "CAPÍTULO III", "title": "MOMENTOS FELICES", "text": "He Vivido Muchos Momentos Felices A Lo Largo De Mi Vida, Pero Desde Que Llegaste A Ella, Descubrí Una Forma Diferente De Ser Feliz.\n\nContigo No Necesito Grandes Planes Ni Lugares Extraordinarios, Porque Hasta El Día Más Simple Puede Convertirse En Uno De Mis Recuerdos Más Bonitos Si Estás A Mi Lado.\n\nOjalá Nunca Perdamos Esa Bonita Costumbre De Ser Felices Juntos, Incluso Cuando La Vida Nos Haga Crecer Y Cambiar.", "photos": [{"src": "assets/images/Imagen_Hoja3_Beso.jpeg", "alt": "Un momento juntos al aire libre"}, {"src": "assets/images/Imagen_Hoja3_Sonriendo.jpeg", "alt": "Un recuerdo con mascarillas faciales"}, {"src": "assets/images/Imagen_Hoja3.jpeg", "alt": "Una foto divertida juntos"}]} ,
  {"chapter": "CAPÍTULO IV", "title": "PEQUEÑOS DETALLES", "text": "A Veces No Son Los Grandes Momentos Los Que Más Se Quedan En El Corazón, Sino Esos Pequeños Detalles Que Parecen Simples, Pero Terminan Significándolo Todo. Una Mirada Tuya, Una Sonrisa, Tu Forma De Hablarme O Incluso Tu Manera De Estar Conmigo, Son Cosas Que Guardo Más De Lo Que Imaginas.\n\nContigo Entendí Que El Amor También Vive En Lo Más Pequeño: En Una Foto, En Un Video, En Un Instante O En Cualquier Cosa Solo Porque Estás Tú.\n\nMe Enamoran Esos Detalles Tuyos Que Quizás Ni Tú Misma Notas Pero Creeme Que Agradesco Y Valoro Cada Uno De Ellos Rosita.", "photos": [{"src": "assets/images/HOJA4_DETALLES.webp", "alt": "Un recuerdo juntos"}], "video": "assets/videos/Hoja4_Detalles.mp4", "poster": "assets/videos/Hoja4_Detalles.jpg"},
  {"chapter": "CAPÍTULO V", "title": "LUGARES, MOMENTOS Y TÚ", "text": "Podremos Visitar Muchos Lugares, Vivir Muchas Salidas Y Guardar Muchos Recuerdos, Pero Para Mí Ninguno Tendría El Mismo Significado Si No Fuera Contigo.\n\nQuizás Con El Paso De Los Años Olvide Algunas Fechas, El Nombre De Algunos Lugares O Incluso Los Caminos Que Recorrimos, Pero Espero Nunca Olvidar Lo Feliz Que Me Sentía Al Tenerte A Mi Lado.\n\nAún Hay Muchos Lugares Que Quiero Conocer, Atardeceres Que Quiero Contemplar Y Aventuras Que Quiero Vivir. Y Cuando Imagino Cada Uno De Esos Momentos, Siempre Estás Tú En Ellos.\n\nPorque No Importa Qué Tan Hermoso Sea El Lugar O Qué Tan Lejos Estemos De Casa, Para Mí Lo Más Bonito Siempre Será Voltear A Mi Lado Y Encontrarte Ahí, Mi Rosita, Te Amo.", "photos": [{"src": "assets/images/VIAJE_HOJA5.jpeg", "alt": "Un viaje juntos"}, {"src": "assets/images/Hoja5.jpeg", "alt": "Un recuerdo de nuestras salidas"}], "video": "assets/videos/VIDEO_HOJA5.mp4", "poster": "assets/videos/VIDEO_HOJA5.jpg", "layout": "travel"},
  {"chapter": "CAPÍTULO VI", "title": "MIS SUEÑOS A TU LADO", "text": "Tengo Muchos Sueños Por Cumplir, Metas Que Alcanzar Y Cosas Que Quiero Conseguir En Esta Vida, Pero Una De Mis Mayores Ilusiones Es Poder Compartir Cada Una De Ellas Contigo.\n\nSé Que No Todo Ha Sido Perfecto, Que Hemos Tenido Problemas, Momentos Difíciles Y Días En Los Que Parecía Que Todo Se Tambaleaba, Pero Incluso En Medio De Eso, Sigo Teniendo Claro Algo: Te Quiero A Mi Lado.\n\nPorque Más Allá De Todo Lo Que Quiero Lograr, Lo Que Realmente Le Da Sentido A Mis Sueños Es Imaginarte Formando Parte De Ellos, Acompañándome, Creciendo Conmigo Y Construyendo Juntos Todo Eso Que Anhelo.", "photos": [{"src": "assets/images/HOJA6_UNSUEÑOATULÑADO.jpeg", "alt": "Un beso en la frente"}, {"src": "assets/images/HOJA6_UnSueño.jpeg", "alt": "Un abrazo juntos"}], "layout": "dreams"},
  {"chapter": "CAPÍTULO VII", "title": "MI BONITA CASUALIDAD", "text": "De Todas Las Personas Que Pude Haber Conocido En Esta Vida, De Todos Los Caminos Que Pude Haber Tomado Y De Todos Los Lugares En Los Que Pude Haber Estado, Qué Bonita Fue Haber Coincidido Contigo.\n\nNunca Imaginé Que Aquella Persona Que Conocí Mucho Tiempo Atrás Terminaría Siendo Alguien Tan Importante Para Mí, Alguien Con Quien Compartiría Tantos Momentos, Tantas Risas Y Tantos Sueños.\n\nSi Pudiera Regresar Al Día En Que Te Conocí, Me Gustaría Volver A Vivir Esa Primera Cita, Esos Nervios De No Saber Qué Pasaría, Esos Momentos En Los Que No Dejábamos De Reír Y Esa Bonita Sensación De No Querer Que El Día Terminara.\n\nQué Bonito Haber Coincidido Contigo, Mi Rosita Hermosa.", "video": "assets/videos/HOJA7_VIDEO.mp4", "poster": "assets/videos/HOJA7_VIDEO.jpg", "layout": "casualidad"},
  {"chapter": "CAPÍTULO VIII", "title": "NUESTRA HISTORIA CONTINÚA", "text": "Sabes Que Nunca He Sido Muy Bueno Haciendo Manualidades, Creo Que Soy Un Poco Mejor Haciendo Este Tipo De Cosas, Jajaja. Aunque Para Mí Esto También Cuenta Como Una Manualidad, Porque La Hice Con Mis Propias Manos, O Bueno, Mejor Dicho, Con Mis Dedos.\n\nCada Una De Estas Páginas, Cada Fotografía, Cada Palabra Y Cada Pequeño Detalle Los Hice Pensando En Ti. Quizás No Sea El Regalo Más Bonito Del Mundo, Pero Espero Que Puedas Ver En Él Un Poquito De Todo Lo Que Siento Por Ti.\n\nQuiero Que Sepas Que, Sin Importar Lo Que Pase Entre Nosotros, Si Algún Día Estás Triste, Si Tenemos Algún Problema O Simplemente Hay Días En Los Que No Logramos Entendernos, Quiero Que Regreses Aquí Y Recuerdes Lo Mucho Que Te Amo Y Todas Las Razones Por Las Que Me Enamoré De Ti.\n\nDeseo De Todo Corazón Que Nuestra Historia Tenga Muchas Más Páginas Por Escribir, Pero Si Algún Día La Vida Decide Llevarnos Por Caminos Diferentes, Quiero Que En Este Pequeñito Rincón De Internet Quede Plasmado Para Siempre El Inmenso Amor Que Alguna Vez Sentí Por Ti, Lo Feliz Que Me Hiciste Y Lo Mucho Que Significaste En Mi Vida.\n\nDe Entre Todas Las Cosas Que He Creado, Esta Sin Duda Es Una De Mis Favoritas, Porque No La Hice Para Demostrar Lo Que Sé Hacer, Sino Para Intentar Demostrarte Lo Que Haría Por Ti. Te Amo.\n\nGracias Por Ser Parte De Mi Vida, Por Todos Los Recuerdos Que Tenemos Y Espero Que Siempre Puedas Sonreír De La Manera En Que Lo Hiciste Conmigo.\n\nTe Amo Muchísimo, Mi Rosita Hermosa.\n\nCon Mucho Amor,\nTu Kevin. ♡", "video": "assets/videos/VIDEOFINAL_HOJA8.mp4", "poster": "assets/videos/VIDEOFINAL_HOJA8_INICIO.jpg", "finalFrame": "assets/videos/VIDEOFINAL_HOJA8_FINAL.jpg", "layout": "final", "repetitions": 2}
];
// Precargar las fotos para la llegada de la tercera hoja.
const photoPreloads = pages.flatMap(p => p.photos || []).map(photo => {
  const img = new Image(); img.src = photo.src; return img;
});
let current = 0, busy = false, touchX = null, turning = false;
let intro = false, introTimer = null, audioFailed = false, session = 0;
const nav = document.querySelector(".page-nav");
function stopIntro(){ cancelAnimationFrame(introTimer); introTimer=null; intro=false; nav.style.visibility=""; $("home").style.visibility=""; }
function clock(){return music.currentTime;}
const clamp01 = n => Math.max(0,Math.min(1,n));
const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
async function until(seconds){while(clock()<seconds) await frame();}
// La animación nunca avanza por su propio reloj: se muestrea desde el MP3.
function track(el, keyframes, from, to, easing="linear"){
  if(reduced.matches) return null;
  const a=el.animate(keyframes,{duration:(to-from)*1000,easing,fill:"both"});
  a.pause(); a.currentTime=0;
  return {a,from,to};
}
function sample(tracks,t=clock()){
  for(const tr of tracks.filter(Boolean)) tr.a.currentTime=clamp01((t-tr.from)/(tr.to-tr.from))*(tr.to-tr.from)*1000;
}
async function runTracks(tracks,end){
  do{sample(tracks); if(clock()>=end)break; await frame();}while(true);
  sample(tracks,end);
}
function cancelTracks(tracks){for(const tr of tracks.filter(Boolean))tr.a.cancel();}
function syncIntro(){
  if(!intro || experience.hidden || turning) return;
  const t=clock(), lead=reduced.matches?0:SHEET_TIME;
  const target=t>=INTRO_END-lead?2:t>=SECOND_NOTE-lead?1:0;
  if(current!==target) changePage(target);
  if(t>=INTRO_END && current===2 && !turning){stopIntro();updateNavigation();syncCaptions();}
}
function beginIntro(){
  intro=true; current=0; nav.style.visibility="hidden"; $("home").style.visibility="hidden";
  renderPage();
  const tick=()=>{if(!intro)return;syncIntro();if(intro)introTimer=requestAnimationFrame(tick);};
  tick();
}
function updateMusic(){toggle.textContent=music.paused?"♫":"Ⅱ";toggle.setAttribute("aria-label",music.paused?"Reproducir música":"Pausar música");}
async function playMusic(){const token=session;try{await music.play();if(token===session)audioFailed=false;updateMusic();return true;}catch(e){if(token===session)audioFailed=true;console.info("Audio no disponible:",e.message);updateMusic();return false;}}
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
  const leaf = $("page");
  leaf.classList.toggle("memory-page", Boolean(p.photos?.length || p.video));
  leaf.classList.toggle("video-page", Boolean(p.video));
  leaf.classList.toggle("trio-page", p.photos?.length === 3);
  leaf.classList.toggle("details-page", Boolean(p.video && p.photos?.length));
  leaf.classList.toggle("travel-page", p.layout === "travel");
  leaf.classList.toggle("dreams-page", p.layout === "dreams");
  leaf.classList.toggle("casualidad-page", p.layout === "casualidad" || p.layout === "final");
  leaf.classList.toggle("final-page", p.layout === "final");
  leaf.querySelectorAll("video").forEach(v=>{v.pause();v.removeAttribute("src");v.load();});
  leaf.querySelectorAll(".details-media,.memory-gallery,.memory-dedication,.memory-video").forEach(node=>node.remove());
  if(p.photos?.length){
    const gallery=document.createElement("div"); gallery.className="memory-gallery";
    if(p.photos.length===3) gallery.classList.add("memory-trio");
    if(p.layout === "dreams") gallery.classList.add("dreams-gallery");
    p.photos.forEach(photo=>{
      const frame=document.createElement("figure"); frame.className="memory-photo";
      const img=document.createElement("img"); img.src=photo.src; if(p.layout === "travel" || p.layout === "dreams" || p.layout === "casualidad") img.addEventListener("error",()=>{const ext=img.src.split(".").pop(); if(ext==="jpeg") img.src=photo.src.replace(/\.jpeg$/, ".jpg"); else if(ext==="jpg") img.src=photo.src.replace(/\.jpeg$/, ".webp");},{ }); img.alt=photo.alt; img.decoding="async";
      frame.append(img); gallery.append(frame);
    });
    const heart=document.createElement("span"); heart.className="memory-heart"; heart.textContent="♡"; heart.setAttribute("aria-hidden","true"); if(p.photos.length!==3 && !p.video) gallery.append(heart);
    leaf.insertBefore(gallery,$("pageText"));
    if(p.dedication && !p.video){const dedication=document.createElement("div"); dedication.className="memory-dedication"; dedication.textContent=p.dedication; leaf.insertBefore(dedication,leaf.querySelector(".page-heart"));}
  }
  if(p.video){
    const frame=document.createElement("figure");frame.className="memory-video";
    const video=document.createElement("video");
    video.muted=true;video.defaultMuted=true;video.playsInline=true;video.loop=!p.repetitions;video.controls=false;video.preload="metadata";video.poster=p.poster;video.src=p.video;
    video.setAttribute("aria-label","Nuestro video juntos");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.setAttribute("controlslist", "nodownload nofullscreen noremoteplayback");
    video.disablePictureInPicture = true;
    video.disableRemotePlayback = true;
    video.tabIndex = -1;
    video.style.pointerEvents = "none";
    frame.addEventListener("contextmenu", e => e.preventDefault());
    frame.append(video);
    if(p.repetitions){
      let completed=0;
      const still=new Image();
      still.src=p.finalFrame;
      still.alt="Último fotograma de nuestro video";
      still.className="video-poster final-still";
      video.addEventListener("ended",()=>{
        if(!video.isConnected || pages[current]!==p) return;
        completed++;
        if(completed<p.repetitions){
          video.currentTime=0;
          video.play().catch(()=>{});
        }else{
          video.pause();
          const freeze=()=>{
            if(!video.isConnected || pages[current]!==p || !still.naturalWidth) return;
            video.poster=p.finalFrame;
            video.hidden=true;
            frame.append(still);
          };
          if(still.complete) freeze();
          else still.addEventListener("load",freeze,{once:true});
        }
      });
    }
    if(p.photos?.length){
      const gallery=leaf.querySelector(".memory-gallery");
      const media=document.createElement("div");media.className="details-media";
      leaf.insertBefore(media,$("pageText"));
      if(p.layout === "travel"){media.classList.add("travel-media");media.append(...Array.from(gallery.children),frame);gallery.remove();}
      else if(p.layout === "casualidad"){media.classList.add("casualidad-media");media.append(frame,gallery);}
      else media.append(frame,gallery);
    }else if(p.layout === "casualidad" || p.layout === "final"){const media=document.createElement("div");media.className="details-media casualidad-media";media.append(frame);leaf.insertBefore(media,$("pageText"));}else{leaf.insertBefore(frame,$("pageText"));}
    if(p.dedication){const d=document.createElement("div");d.className="memory-dedication";d.textContent=p.dedication;leaf.insertBefore(d,leaf.querySelector(".page-heart"));}
    if((p.repetitions || !reduced.matches) && !experience.hidden) video.play().catch(()=>{});
  }
  $("pageCount").textContent=`${current+1} / ${pages.length}`;
  updateNavigation();
}
// La hoja anterior se desliza sobre la nueva, como papel real.
function changePage(target){
  if(target===current) return;
  const el=$("page"), direction=target>current?1:-1;
  if(reduced.matches || turning){current=target;renderPage();return;}
  const old=el.cloneNode(true);
  old.querySelectorAll("video").forEach(v=>{const img=document.createElement("img");img.src=v.poster;img.alt="";img.className="video-poster";v.replaceWith(img);});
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
  if(intro && old.getAnimations && el.getAnimations){
    const animations=[...old.getAnimations(),...el.getAnimations()];
    if(animations.length){
      animations.forEach(a=>a.pause());
      const tick=()=>{
        const end=target===2?INTRO_END:SECOND_NOTE;
        const progress=clamp01((clock()-(end-SHEET_TIME))/SHEET_TIME);
        animations.forEach(a=>{a.currentTime=progress*SHEET_TIME*1000;});
        if(progress>=1){finish();return;}
        requestAnimationFrame(tick);
      };
      tick();return;
    }
  }
  old.addEventListener("animationend",finish,{once:true});
  setTimeout(finish,750);
}
start.addEventListener("click",async()=>{
  if(busy)return;
  busy=true;start.disabled=true;session++;audioFailed=false;
  music.currentTime=0;
  if(!await playMusic()){
    busy=false;start.disabled=false;
    alert("No se pudo iniciar la música. Comprueba tu conexión y vuelve a presionar Comenzar.");return;
  }
  toggle.hidden=false;
  const copy=$("coverCopy"), motes=$("motes");
  const zoomTracks=[
    track(scene,[{transform:"scale(1)"},{transform:"scale(2.65)"}],0,2.5,"cubic-bezier(.65,0,.25,1)"),
    track(copy,[{opacity:1},{opacity:0}],0,.5,"ease"),
    track(motes,[{opacity:1},{opacity:0}],0,.5,"ease")
  ];
  await runTracks(zoomTracks,2.5);
  welcome.hidden=true;cancelTracks(zoomTracks);opening.hidden=false;
  const stage=opening.querySelector(".book-stage"), cover=book.querySelector(".book-cover"), caption=opening.querySelector(".opening-caption");
  const openTracks=[
    track(stage,[{opacity:0,transform:"scale(.94) translateY(10px)"},{opacity:1,transform:"none"}],2.5,3.05,"ease-out"),
    track(book,[{transform:"rotateX(17deg) rotateZ(-5deg)"},{transform:"translateX(45%) rotateX(9deg)"}],2.65,5.3,"ease"),
    track(cover,[{transform:"translateZ(3px) rotateY(0deg)"},{transform:"translateZ(3px) rotateY(-168deg)"}],2.65,5.3,"cubic-bezier(.5,.05,.2,1)")
  ];
  await runTracks(openTracks,5.3);
  book.classList.add("open");cancelTracks(openTracks);
  const from=opening.querySelector(".first-page").getBoundingClientRect();
  opening.classList.add("opening-bridge");experience.classList.add("reader-bridge");experience.hidden=false;
  intro=true;current=0;nav.style.visibility="hidden";$("home").style.visibility="hidden";renderPage();
  const leaf=$("page"),to=leaf.getBoundingClientRect();
  const dx=from.left-to.left,dy=from.top-to.top,sx=to.width?from.width/to.width:1,sy=to.height?from.height/to.height:1;
  const bridgeTracks=[
    track(leaf,[{transform:`translate(${dx}px,${dy}px) scale(${sx},${sy})`,opacity:0},{transform:`translate(${dx*.82}px,${dy*.82}px) scale(${sx+(1-sx)*.18},${sy+(1-sy)*.18})`,opacity:1,offset:.22},{transform:"translate(0,0) scale(1)",opacity:1}],5.3,FIRST_NOTE,"cubic-bezier(.25,.65,.25,1)"),
    track(stage,[{opacity:1},{opacity:0}],5.3,FIRST_NOTE),
    track(caption,[{opacity:1},{opacity:0}],5.3,FIRST_NOTE)
  ];
  if(reduced.matches) experience.hidden=true;
  await runTracks(bridgeTracks,FIRST_NOTE);
  opening.hidden=true;opening.classList.remove("opening-bridge");experience.hidden=false;experience.classList.remove("reader-bridge");cancelTracks(bridgeTracks);
  beginIntro();leaf.focus({preventScroll:true});busy=false;
});
// V2.29: reiniciar el desplazamiento antes de cambiar la hoja.
// Evita que el navegador conserve el anclaje del botón inferior.
function resetReaderScroll(){
  const root=document.scrollingElement || document.documentElement;
  root.scrollTop=0;
  experience.scrollTop=0;
  window.scrollTo({top:0,left:0,behavior:"instant"});
}
function move(n){
  if(intro||busy||turning||experience.hidden)return;
  const next=current+n;
  if(next<0||next>=pages.length)return;
  experience.style.overflowAnchor="none";
  $("page").focus({preventScroll:true});
  resetReaderScroll();
  changePage(next);
  resetReaderScroll();
  // Esperar el nuevo layout, sin una animación de scroll que pueda cancelarse.
  requestAnimationFrame(()=>resetReaderScroll());
}
$("prev").addEventListener("click",()=>move(-1));$("next").addEventListener("click",()=>move(1));
$("page").addEventListener("touchstart",e=>{touchX=e.target.closest("video")?null:e.changedTouches[0].clientX;},{passive:true});$("page").addEventListener("touchend",e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(dx)>45)move(dx<0?1:-1);},{passive:true});
document.addEventListener("keydown",e=>{if(!experience.hidden && !e.target.closest?.("video")){if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1);}});
$("home").addEventListener("click",()=>{if(busy||turning)return;$("page").querySelectorAll("video").forEach(v=>v.pause());session++;stopIntro();music.pause();music.currentTime=0;experience.hidden=true;opening.hidden=true;toggle.hidden=true;book.classList.remove("open");scene.classList.remove("zoom");welcome.hidden=false;start.disabled=false;start.focus();});
// V2.6: subtítulos independientes del libro.
// El JSON contiene ejemplos originales, no una traducción de la canción.
const captions = document.createElement("aside");
captions.className = "song-captions";
captions.hidden = true;
captions.innerHTML = '<div class="caption-ornament" aria-hidden="true">──── ♫ ────</div><p class="song-line"></p><small>Home · Edith Whiskers</small>';
document.querySelector(".reader").append(captions);
const captionLine = captions.querySelector(".song-line");
let cues = [], shownCue = null;
let captionState = "hidden";
fetch("assets/music/subtitles.json?v=2.14", {cache:"no-store"})
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(data => { cues = data.filter(c => Number.isFinite(c.start) && Number.isFinite(c.end) && c.end > c.start && typeof c.text === "string").sort((a,b)=>a.start-b.start); syncCaptions(); })
  .catch(e => console.warn("Subtítulos no disponibles:", e));
function updateCaptionMotion(cue,t){
  const progress=cue&&!reduced.matches?clamp01((t-cue.start)/.45):1;
  captionLine.style.opacity=String(progress);captionLine.style.transform=`translateY(${4*(1-progress)}px)`;
}
function syncCaptions(){
  const t = music.currentTime;
  // Después de la introducción, conservar el espacio incluso al repetirse el MP3.
  const visible = !experience.hidden && !intro && !busy && !audioFailed;
  const cue = visible ? cues.find(c => t >= c.start && t < c.end) || null : null;
  const state = !visible ? "hidden" : cue ? "voice" : "instrumental";
  if (state !== captionState || cue !== shownCue) {
    captionState = state;
    shownCue = cue;
    captions.hidden = !visible;
    captions.classList.toggle("instrumental", state === "instrumental");
    captions.querySelector(".caption-ornament").style.visibility = state === "instrumental" ? "hidden" : "";
    captionLine.textContent = cue ? cue.text : visible ? "♪ ♫ ♪" : "";
  }
  updateCaptionMotion(cue,t);
}
["timeupdate","seeked","play","pause","ended"].forEach(e=>music.addEventListener(e,syncCaptions));
// También observa el desbloqueo al terminar de deslizar la tercera hoja.
function captionFrame(){syncCaptions();requestAnimationFrame(captionFrame);}
requestAnimationFrame(captionFrame);
$("home").addEventListener("click",syncCaptions);
console.log("SorpresaDeNavidad V2.29");
