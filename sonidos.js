(()=>{
const v=document.querySelector('model-viewer'), marker=document.querySelector('a-marker');
const q=new URLSearchParams(location.search);let ctx,timer,enabled=false;
const b=document.createElement('button');b.textContent='🔇 Activar sonido';b.setAttribute('aria-pressed','false');document.querySelector('.controles')?.append(b);
function tipo(){
 const m=q.get("modelo"),grado=Number(q.get("grado"));
 const rutas=[v?.src,v?.getAttribute("src"),document.querySelector("[gltf-model]")?.dataset.exploraArchivo,document.querySelector("[gltf-model]")?.getAttribute("gltf-model"),window.modeloExplora?.(m,grado),m];
 for(const ruta of rutas){
  const match=String(ruta||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").match(/(corazon|pulmones|volcan|leon|perro|ciclo-agua)/);
  if(match)return match[1];
 }
 return "";
}
function tone(f,d,vol,delay=0,end=f){const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+d);}
function noise(d,vol,f,delay=0){const t=ctx.currentTime+delay,buf=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*d),ctx.sampleRate),a=buf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;const o=ctx.createBufferSource(),g=ctx.createGain(),filter=ctx.createBiquadFilter();o.buffer=buf;filter.type='lowpass';filter.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.3,d/3));g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(filter).connect(g).connect(ctx.destination);o.start(t);}
// Latido doble con armónicos audibles en parlantes pequeños.
// Envolvente suave, pico normalizado, sin superar la amplitud digital máxima.
let bufferLatido;
function latido(){
 if(!bufferLatido){
  const sr=ctx.sampleRate;
  bufferLatido=ctx.createBuffer(1,Math.ceil(sr*.49),sr);
  const a=bufferLatido.getChannelData(0);
  let ruido=0,peak=0,semilla=2026;
  const pulso=(t,offset,vol,f)=>{
   const d=t-offset;
   if(d<0||d>.22)return 0;
   const env=(1-Math.exp(-d/.007))*Math.exp(-d/.075)*Math.min(1,(.22-d)/.035);
   const phase=2*Math.PI*(f*d-72*d*d);
   return vol*env*(.43*Math.sin(phase)+.34*Math.sin(phase*2)+.16*Math.sin(phase*3)+.07*ruido);
  };
  for(let i=0;i<a.length;i++){
   semilla=(Math.imul(1664525,semilla)+1013904223)>>>0;
   ruido=.62*ruido+.38*(semilla/2147483648-1);
   const t=i/sr;
   a[i]=pulso(t,0,1,180)+pulso(t,.24,.82,155);
   peak=Math.max(peak,Math.abs(a[i]));
  }
  if(peak>0)for(let i=0;i<a.length;i++)a[i]*=.82/peak;
 }
 const playback=ctx.createBufferSource();
 playback.buffer=bufferLatido;
 playback.connect(ctx.destination);
 playback.start();
}

let next=0;function tick(){if(!enabled||document.hidden||(window.ExploraNarrador?.reproduciendo?.()||window.speechSynthesis?.speaking)||(v&&(!v.loaded||(v.availableAnimations?.length&&v.paused)))||(marker&&(!marker.object3D?.visible||document.querySelector("#modelo3d [gltf-model]")?.__exploraMixer?.timeScale===0))||ctx.currentTime<next)return;switch(tipo()){case 'corazon':latido();next=ctx.currentTime+.85;break;case 'pulmones':noise(1.5,.16,1200);noise(1.7,.1,650,1.6);next=ctx.currentTime+3.5;break;case 'volcan':noise(2,.22,180);next=ctx.currentTime+2;break;case 'ciclo-agua':noise(2,.12,3500);next=ctx.currentTime+1.9;break;case 'perro':tone(190,.22,.1,0,85);noise(.2,.2,900);next=ctx.currentTime+1.5;break;case 'leon':tone(85,.9,.13,0,45);noise(.9,.2,400);next=ctx.currentTime+2;break;}}
b.onclick=async()=>{if(enabled){enabled=false;clearInterval(timer);await ctx.suspend();b.textContent='🔇 Activar sonido';}else{if(!tipo()){alert('Este modelo no tiene efecto sonoro.');return;}try{ctx??=new (window.AudioContext||window.webkitAudioContext)();await ctx.resume();enabled=true;next=0;timer=setInterval(tick,100);b.textContent='🔊 Silenciar sonido';}catch(e){alert('Sonido no disponible.');}}b.setAttribute('aria-pressed',String(enabled));};window.addEventListener('pagehide',()=>{clearInterval(timer);ctx?.close();});
})();
