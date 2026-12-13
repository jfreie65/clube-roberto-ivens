/* Leitura em voz alta (Web Speech API) para os cadernos de Natal.
   Usa uma voz de português de Portugal quando existe; se não, outra voz portuguesa. */
(function(){
const SS=window.speechSynthesis;
let voices=[],rate=0.9,cur=null,queue=[],onEnd=null;
const pick=lang=>{
  const v=voices;
  if(lang.startsWith('en'))return v.find(x=>/^en[-_]GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null;
  return v.find(x=>/^pt[-_]PT/i.test(x.lang))||v.find(x=>/portugal/i.test(x.name))||v.find(x=>/^pt/i.test(x.lang))||null;
};
const load=()=>{if(SS)voices=SS.getVoices()};
if(SS){load();SS.onvoiceschanged=load}
function clearMark(){document.querySelectorAll('.reading').forEach(e=>e.classList.remove('reading'));document.querySelectorAll('.say.on').forEach(e=>e.classList.remove('on'))}
function stop(){queue=[];if(SS)SS.cancel();clearMark();cur=null}
/* items: [{text, el, lang}] lidos por ordem */
function play(items,btn){
  if(!SS){TTS.warn();return}
  stop();load();
  queue=items.flatMap(it=>String(it.text).replace(/\s+/g,' ').trim().split(/(?<=[.!?…:])\s+/).filter(Boolean).map((s,i,a)=>({text:s.replace(/^—\s*/,''),el:it.el,lang:it.lang||'pt-PT',last:i===a.length-1})));
  if(btn)btn.classList.add('on');
  next();
}
function next(){
  clearMarkKeep();
  const it=queue.shift();if(!it){clearMark();return}
  const u=new SpeechSynthesisUtterance(it.text);
  const v=pick(it.lang);if(v){u.voice=v;u.lang=v.lang}else u.lang=it.lang;
  u.rate=it.lang.startsWith('en')?Math.min(rate,0.85):rate;u.pitch=1.05;
  if(it.el)it.el.classList.add('reading');
  u.onend=u.onerror=()=>{if(it.el&&it.last)it.el.classList.remove('reading');next()};
  cur=u;SS.speak(u);
}
function clearMarkKeep(){}
const SPK='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
/* botão de ouvir: getItems devolve a lista a ler */
function btn(label,getItems,cls=''){
  const b=document.createElement('button');b.type='button';b.className='say '+cls;
  b.innerHTML=SPK+(label?`<span>${label}</span>`:'');b.setAttribute('aria-label',label||'Ouvir');
  b.onclick=e=>{e.stopPropagation();if(b.classList.contains('on')){stop();return}play(getItems(),b)};
  return b;
}
window.TTS={play,stop,btn,SPK,
  get rate(){return rate},set rate(r){rate=r},
  available:()=>!!SS,
  hasPT:()=>{load();return !!pick('pt-PT')},
  say:(text,lang)=>play([{text,lang}]),
  warn:()=>{const m=document.getElementById('ttsmsg');if(m){m.hidden=false}}
};
addEventListener('beforeunload',stop);
})();
