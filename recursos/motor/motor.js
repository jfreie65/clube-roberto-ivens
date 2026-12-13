/* Motor dos cadernos digitais do Clube Roberto Ivens.
   Lê window.CAD (conteúdos) e constrói o caderno: capa, história, atividades com áudio e diploma. */
{
const C=window.CAD,IC=window.ICONES,R=C.raiz;
const AREA={pt:['Português','#b8322a'],mat:['Matemática','#2456a6'],em:['Estudo do Meio','#2f7444'],art:['Expressões Artísticas','#d0731f'],ef:['Expressão Motora','#14857a'],cid:['Cidadania','#a07a10'],h:['História','#5b4636'],
 fps:['Formação Pessoal e Social','#a07a10'],cl:['Linguagem Oral','#b8322a'],mt:['Matemática','#2456a6'],cm:['Conhecimento do Mundo','#2f7444'],hgp:['História e Geografia de Portugal','#5b4636'],cn:['Ciências Naturais','#2f7444'],ev:['Educação Visual','#d0731f'],en:['Inglês','#7a3e9d']};
Object.assign(AREA,C.areas||{});
const NM=Object.assign({estrela:'estrela',sino:'sino',arvore:'árvore',bola:'bola',vela:'vela',tablet:'tablet',livro:'livro',avo:'avô',avo_f:'avó',menina:'menina',presente:'presente',africa:'África',casa:'casa',barco:'barco',cartas:'cartas',tv:'televisão',telemovel:'telemóvel',envelope:'carta',coracao:'coração',familia:'família',filhoses:'filhoses',lapinha:'lapinha',lampada:'lâmpada',cancao:'canção',passeio:'passeio',abraco:'abraço',mao:'mão',lupa:'lupa',bussola:'bússola',lanterna:'lanterna',mapa:'mapa',ilha:'ilha',ovo:'ovo',uva:'uva',peixe:'peixe',sol:'sol',baleia:'baleia',vaca:'vaca',chapeu:'chapéu'},C.nomes||{});
if(C.older)document.body.classList.add('older');
document.title=C.titulo;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ic=(k,c='',st='')=>`<span class="ic ${c}" role="img" aria-label="${esc(NM[k]||k)}" ${st?`style="${st}"`:''}>${IC[k]||''}</span>`;
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
const praise=C.older?['Certo!','Muito bem!','Exato!']:['Muito bem!','Boa!','Fantástico!','Isso mesmo!','Excelente!'];
const again=C.older?['Ainda não. Tenta outra vez.']:['Tenta outra vez!','Quase! Tenta outra vez.','Ainda não. Tenta outra vez!'];
let S={};try{S=JSON.parse(localStorage.getItem('cad-'+C.id)||'{}')}catch(e){}
S.done=S.done||{};if(S.auto===undefined)S.auto=!C.older;
const save=()=>{try{localStorage.setItem('cad-'+C.id,JSON.stringify(S))}catch(e){}};
const say=t=>TTS.play([{text:t}]);
const autoSay=items=>{if(S.auto)TTS.play(items)};

/* estrutura da página */
document.body.insertAdjacentHTML('afterbegin',`<header class="top"><div class="in"><img src="${R}img/logo-180.png" alt="Clube Roberto Ivens"><b>${esc(C.titulo)}</b>
<div class="sp"><button type="button" class="tb" id="auto">Ler sozinho</button><button type="button" class="tb" id="slow" aria-pressed="false">Devagar</button><button type="button" class="tb" id="stop">Parar</button><span class="stars" id="st"></span><a href="${R}#recursos">Site</a></div></div>
<div id="ttsmsg" hidden>Este browser não consegue ler em voz alta. Experimenta o Chrome ou o Edge, ou um tablet.</div></header>
<div class="wrap"><nav class="dots" id="dots" aria-label="Páginas"></nav><main class="page" id="page"></main>
<div class="nav"><button class="btn alt" type="button" id="prev">← Voltar</button><button class="btn" type="button" id="next">Seguinte →</button></div></div>`);
const $=s=>document.querySelector(s);

const P=[{id:'capa',t:'Capa',r:capa}];
if(C.historia)P.push({id:'historia',t:'História',r:historia});
C.atividades.forEach((a,i)=>P.push({id:'a'+(i+1),t:a.titulo,act:1,n:i+1,a}));
P.push({id:'dip',t:'Diploma',r:diploma});
const ACTS=P.filter(p=>p.act);let cur=0;
function stars(){const n=ACTS.filter(p=>S.done[p.id]).length;$('#st').textContent=`★ ${n}/${ACTS.length}`;dots()}
function dots(){$('#dots').innerHTML=P.map((p,i)=>`<button type="button" data-i="${i}" aria-current="${i===cur}" class="${S.done[p.id]?'ok':''}" title="${esc(p.t)}" aria-label="${esc(p.t)}">${p.act?p.n:(p.id==='capa'?'⌂':p.id==='dip'?'★':'H')}</button>`).join('');
 document.querySelectorAll('#dots button').forEach(b=>b.onclick=()=>go(+b.dataset.i))}
function done(id){if(!S.done[id]){S.done[id]=1;save();stars();confetti()}}
function go(i){TTS.stop();cur=Math.max(0,Math.min(P.length-1,i));const el=$('#page');el.innerHTML='';el.className='page';const p=P[cur];
 if(p.act)TYPES[p.a.tipo](el,p);else p.r(el);
 $('#prev').disabled=cur===0;$('#next').disabled=cur===P.length-1;$('#next').textContent=cur===0?'Começar →':'Seguinte →';dots();
 if(location.hash!=='#'+p.id)history.replaceState(null,'','#'+p.id);window.scrollTo({top:0})}
$('#prev').onclick=()=>go(cur-1);$('#next').onclick=()=>go(cur+1);
addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});

function head(p){const a=AREA[p.a.area]||AREA.h;return `<span class="tag" style="background:${a[1]}">${a[0]}</span><h2>${p.n}. ${esc(p.a.titulo)}</h2><div class="guide"><img src="${R}natal/img/ivens-cartoon.png" alt="Roberto Ivens"><div class="bubble" id="gb">${esc(p.a.guia)}</div></div>`}
function wireGuide(el){const gb=el.querySelector('#gb');if(gb){const t=gb.textContent;gb.prepend(TTS.btn('',()=>[{text:t,el:gb}]))}}
function finish(stage,id){stage.innerHTML=`<div class="fb ok">Muito bem! Ganhaste uma estrela!</div><div style="font-size:60px;color:var(--y);text-align:center">★</div><div style="text-align:center"><button class="btn gold" type="button" id="nx">Próxima atividade →</button></div>`;
 stage.querySelector('#nx').onclick=()=>go(cur+1);say('Muito bem! Ganhaste uma estrela!');done(id)}

/* vistas e opções */
function view(v){if(!v)return '';let h='';
 if(v.icons)h+=v.icons.map(k=>ic(k,v.size||'')).join('');
 if(v.count)h+=Array.from({length:v.count[1]},()=>ic(v.count[0],v.size||'')).join('');
 if(v.plus)h+=`<span>${Array.from({length:v.plus[1]},()=>ic(v.plus[0])).join('')}</span><span class="plus">+</span><span>${Array.from({length:v.plus[2]},()=>ic(v.plus[0])).join('')}</span>`;
 if(v.seq)h+=v.seq.map(k=>ic(k)).join('')+'<span class="qbox">?</span>';
 if(v.word)h+=`<div class="word">${esc(v.word)}</div>`;
 if(v.text)h+=`<p>${esc(v.text)}</p>`;
 if(v.html)h+=v.html;return h}
function optHTML(o){
 if(o.icon)return {html:ic(o.icon,o.sz?'':'md',o.sz?`width:${o.sz}px;height:${o.sz}px`:'')+(o.label?esc(o.label):''),say:o.label||NM[o.icon]};
 if(o.sil)return {html:ic(o.sil,'md sil'),cls:'',say:''};
 if(o.color)return {html:`<span class="dotc" style="background:${o.color}"></span>${esc(o.label||'')}`,say:o.label};
 if(o.n!==undefined)return {html:String(o.n),cls:'txt',say:String(o.n)};
 if(o.txt!==undefined)return {html:esc(o.txt),cls:C.older?'':'txt',say:o.txt};
 return {html:''}}

const TYPES={
 escolhe(el,p){const a=p.a,items=a.itens;let i=0;
  el.innerHTML=head(p)+`<div id="stage"></div>`;wireGuide(el);const stage=el.querySelector('#stage');
  const show=first=>{if(i>=items.length)return finish(stage,p.id);
   const it=items[i];let opts=it.opts.map((o,j)=>Object.assign({j},o,optHTML(o)));if(a.shuffle!==false&&it.shuffle!==false)opts=shuffle(opts);
   stage.innerHTML=`<div class="prog">${i+1} de ${items.length}</div><div class="prompt"><span id="pq">${esc(it.p)}</span></div><div class="view">${view(it.view)}</div><div class="opts">${opts.map(o=>`<button type="button" class="opt ${o.cls||''}" data-j="${o.j}" ${o.say?`aria-label="${esc(o.say)}"`:''}>${o.html}</button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"></div>`;
   const pq=stage.querySelector('#pq'),spk=it.speak||it.p;
   const readOpts=C.older&&opts.every(o=>o.txt!==undefined)?[{text:'As opções são: '+opts.map(o=>o.txt).join('; ')+'.'}]:[];
   pq.before(TTS.btn('',()=>[{text:spk,el:pq},...readOpts]));
   stage.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,fb=stage.querySelector('#fb');
    if(j===it.ok){b.classList.add('ok');stage.querySelectorAll('.opt').forEach(x=>x.disabled=true);const m=pickOne(praise);fb.className='fb ok';fb.textContent=m+(it.exp?' '+it.exp:'');say(m+(it.exp?' '+it.exp:''));setTimeout(()=>{i++;show()},it.exp?3200:1300)}
    else{b.classList.add('no');b.disabled=true;const m=pickOne(again);fb.className='fb no';fb.textContent=m;say(m)}});
   autoSay(first?[{text:a.guia,el:el.querySelector('#gb')},{text:spk,el:pq}]:[{text:spk,el:pq}]);
  };show(true)},
 formar(el,p){const a=p.a;let i=0;el.innerHTML=head(p)+`<div id="stage"></div>`;wireGuide(el);const stage=el.querySelector('#stage');
  const show=first=>{if(i>=a.itens.length)return finish(stage,p.id);
   const [k,w]=a.itens[i];let pos=0;let L=shuffle([...w]);if(L.join('')===w)L.reverse();
   stage.innerHTML=`<div class="prog">${i+1} de ${a.itens.length}</div><div class="prompt"><span id="pq">Forma a palavra</span></div><div class="view">${ic(k,'xl')}</div>
   <div class="opts" id="slots" style="margin-bottom:12px">${[...w].map(()=>'<span class="qbox" style="width:70px;height:80px"></span>').join('')}</div><div class="opts">${L.map(c=>`<button type="button" class="opt txt" style="min-width:76px;min-height:84px;font-size:42px" data-c="${c}">${c}</button>`).join('')}</div><div class="fb" id="fb"></div>`;
   const pq=stage.querySelector('#pq'),spk=`Forma a palavra ${w.toLowerCase()}.`;pq.before(TTS.btn('',()=>[{text:spk,el:pq}]));
   stage.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const fb=stage.querySelector('#fb');
    if(b.dataset.c===w[pos]){stage.querySelectorAll('#slots .qbox')[pos].textContent=b.dataset.c;b.disabled=true;b.style.opacity=.3;pos++;fb.textContent='';
     if(pos===w.length){fb.className='fb ok';fb.textContent=w;say(w.toLowerCase()+'! Muito bem!');setTimeout(()=>{i++;show()},1600)}}
    else{fb.className='fb no';fb.textContent='Essa não. Tenta outra letra!';say('Essa não. Tenta outra letra.')}});
   autoSay(first?[{text:a.guia},{text:spk,el:pq}]:[{text:spk,el:pq}]);
  };show(true)},
 multi(el,p){const a=p.a,got=new Set(),need=a.need||3;
  el.innerHTML=head(p)+`<div class="cards">${shuffle(a.itens).map(f=>`<button type="button" class="opt" data-k="${f[0]}" data-bad="${f[2]?1:''}">${ic(f[0],'md')}<span>${esc(f[1])}</span></button>`).join('')}</div><div class="fb" id="fb"></div>`;wireGuide(el);
  el.querySelectorAll('.cards .opt').forEach(b=>b.onclick=()=>{const fb=el.querySelector('#fb'),lbl=b.querySelector('span').textContent;
   if(b.dataset.bad){b.classList.add('no');fb.className='fb no';fb.textContent=a.nao||'Essa não!';say(`${lbl}? ${a.nao||'Essa não!'}`);return}
   if(got.has(b.dataset.k))return;got.add(b.dataset.k);b.classList.add('ok');fb.className='fb ok';
   if(got.size>=need){fb.textContent='Ganhaste uma estrela!';say(`${lbl}. Muito bem! Ganhaste uma estrela!`);done(p.id)}else{fb.textContent=`${got.size} de ${need}`;say(`${lbl}. Boa escolha!`)}});
  autoSay([{text:a.guia,el:el.querySelector('#gb')}])},
 memoria(el,p){const a=p.a;let deck=shuffle([...a.pares,...a.pares]),open=[],got=0,lock=false;const cols=deck.length<=6?3:4;
  el.innerHTML=head(p)+`<div class="mem" style="grid-template-columns:repeat(${cols},auto)">${deck.map((k,i)=>`<button type="button" class="card" data-i="${i}" aria-label="carta"><span class="back">?</span>${ic(k)}</button>`).join('')}</div><div class="fb" id="fb"></div>`;wireGuide(el);
  el.querySelectorAll('.card').forEach(c=>c.onclick=()=>{if(lock||c.classList.contains('open')||c.classList.contains('got'))return;c.classList.add('open');const k=deck[c.dataset.i];say(NM[k]||k);open.push(c);
   if(open.length===2){lock=true;const [x,y]=open;if(deck[x.dataset.i]===deck[y.dataset.i]){setTimeout(()=>{x.classList.replace('open','got');y.classList.replace('open','got');open=[];lock=false;got++;
     if(got===a.pares.length){const fb=el.querySelector('#fb');fb.className='fb ok';fb.textContent='Encontraste todos os pares! Ganhaste uma estrela!';say('Encontraste todos os pares! Ganhaste uma estrela!');done(p.id)}else say('Um par! Muito bem!')},600)}
    else setTimeout(()=>{x.classList.remove('open');y.classList.remove('open');open=[];lock=false},1300)}});
  autoSay([{text:a.guia,el:el.querySelector('#gb')}])},
 pinta(el,p){const a=p.a;
  el.innerHTML=head(p)+`<div class="pal" id="pal"></div><div class="draw" id="dw"><canvas id="cv"></canvas>${a.livre?'':`<img src="${R}natal/img/ivens-colorir.png" alt="">`}</div>
  <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:14px"><button class="btn alt" type="button" id="clr">Apagar</button><button class="btn" type="button" id="ok">Terminei!</button></div><div class="fb" id="fb"></div>`;wireGuide(el);
  const cols=['#b8322a','#f2c230','#f2a430','#2f7444','#7fc48f','#2456a6','#8fc0ea','#7a3e9d','#7a4a24','#e8c39e','#1f2a23','#ffffff'];let col=cols[3],used=false,dr=false,last=null;
  const pal=el.querySelector('#pal');pal.innerHTML=cols.map(c=>`<button type="button" class="sw${c===col?' on':''}" style="background:${c}" data-c="${c}" aria-label="cor"></button>`).join('');
  pal.querySelectorAll('.sw').forEach(b=>b.onclick=()=>{col=b.dataset.c;pal.querySelectorAll('.sw').forEach(x=>x.classList.toggle('on',x===b))});
  const cv=el.querySelector('#cv'),ctx=cv.getContext('2d'),dw=el.querySelector('#dw');const r=dw.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle='#fff';ctx.fillRect(0,0,r.width,r.height);
  const pos=e=>{const b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};const sz=()=>Math.max(12,r.width/42);
  cv.onpointerdown=e=>{dr=true;last=pos(e);cv.setPointerCapture(e.pointerId);ctx.fillStyle=col;ctx.beginPath();ctx.arc(last[0],last[1],sz()/2,0,7);ctx.fill();used=true};
  cv.onpointermove=e=>{if(!dr)return;const q=pos(e);ctx.strokeStyle=col;ctx.lineWidth=sz();ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...last);ctx.lineTo(...q);ctx.stroke();last=q};
  cv.onpointerup=cv.onpointercancel=()=>dr=false;
  el.querySelector('#clr').onclick=()=>{ctx.fillStyle='#fff';ctx.fillRect(0,0,r.width,r.height)};
  el.querySelector('#ok').onclick=()=>{const fb=el.querySelector('#fb');if(used){fb.className='fb ok';fb.textContent='Que bonito! Ganhaste uma estrela!';say('Que bonito! Ganhaste uma estrela!');done(p.id)}else{fb.className='fb no';fb.textContent='Primeiro pinta!';say('Primeiro pinta!')}};
  autoSay([{text:a.guia,el:el.querySelector('#gb')}])},
 mexe(el,p){const a=p.a,need=a.need||5;let n=0,last=-1;
  el.innerHTML=head(p)+`<div class="order" id="or">Pronto?</div><div style="text-align:center"><button class="btn red" type="button" id="b" style="font-size:26px;min-height:72px">O Roberto diz…</button></div><div class="prog" id="c" style="margin-top:12px;text-align:center">0 de ${need}</div><div class="fb" id="fb"></div>`;wireGuide(el);
  el.querySelector('#b').onclick=()=>{let j;do{j=Math.floor(Math.random()*a.ordens.length)}while(j===last&&a.ordens.length>1);last=j;const t=a.ordens[j],o=el.querySelector('#or');o.textContent=t;TTS.play([{text:'O Roberto diz: '+t,el:o}]);n++;el.querySelector('#c').textContent=`${Math.min(n,need)} de ${need}`;
   if(n===need){el.querySelector('#fb').className='fb ok';el.querySelector('#fb').textContent='Ganhaste uma estrela!';setTimeout(()=>done(p.id),2500)}};
  autoSay([{text:a.guia,el:el.querySelector('#gb')}])},
 texto(el,p){const a=p.a;
  el.innerHTML=head(p)+`<div class="reading-txt">${a.titulo2?`<h3>${esc(a.titulo2)}</h3>`:''}<div id="lb"></div>${a.paragrafos.map(t=>`<p>${esc(t)}</p>`).join('')}</div>${a.vocab?`<div class="note" style="background:var(--tint);border-radius:14px;padding:12px 16px;margin-top:12px;font-size:16px"><b>Vocabulário</b><br>${a.vocab.map(v=>`<b>${esc(v[0])}</b>: ${esc(v[1])}`).join('<br>')}</div>`:''}
  <div style="margin-top:16px"><button class="btn" type="button" id="ok">Já li o texto</button></div>`;wireGuide(el);
  const ps=[...el.querySelectorAll('.reading-txt p')];el.querySelector('#lb').append(Object.assign(TTS.btn('Ouvir o texto',()=>ps.map(x=>({text:x.textContent,el:x})),'big'),{style:'margin-bottom:12px'}));
  el.querySelector('#ok').onclick=()=>{done(p.id);go(cur+1)}},
 ordenar(el,p){const a=p.a;let o=shuffle(a.frases.map((t,i)=>i));if(o.every((v,i)=>v===i))o.reverse();
  el.innerHTML=head(p)+`<ul class="list" id="lst"></ul><div style="margin-top:14px"><button class="btn" type="button" id="ck">Verificar</button></div><div class="fb" id="fb"></div>`;wireGuide(el);
  const draw=()=>{el.querySelector('#lst').innerHTML=o.map((v,i)=>`<li><b>${i+1}</b><span>${esc(a.frases[v])}</span><button type="button" class="sm" data-u="${i}" aria-label="Subir">↑</button><button type="button" class="sm" data-d="${i}" aria-label="Descer">↓</button></li>`).join('');
   el.querySelectorAll('#lst li').forEach(li=>{const s=li.querySelector('span');li.querySelector('b').after(TTS.btn('',()=>[{text:s.textContent,el:s}]))});
   el.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const i=+b.dataset.u;if(i>0){[o[i-1],o[i]]=[o[i],o[i-1]];draw()}});
   el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const i=+b.dataset.d;if(i<o.length-1){[o[i+1],o[i]]=[o[i],o[i+1]];draw()}})};draw();
  el.querySelector('#ck').onclick=()=>{const fb=el.querySelector('#fb'),n=o.filter((v,i)=>v===i).length;
   if(n===o.length){fb.className='fb ok';fb.textContent='Ordem certa! Ganhaste uma estrela.';say('Ordem certa! Ganhaste uma estrela.');done(p.id)}else{fb.className='fb no';fb.textContent=`${n} de ${o.length} no lugar certo. Tenta outra vez!`;say(`${n} de ${o.length} no lugar certo. Tenta outra vez.`)}};
  autoSay([{text:a.guia,el:el.querySelector('#gb')}])},
 numeros(el,p){const a=p.a;
  el.innerHTML=head(p)+a.itens.map((q,i)=>`<div style="background:var(--bg);border:3px solid var(--line);border-radius:16px;padding:14px 16px;margin-bottom:12px;text-align:left"><p class="qq" style="font-weight:700">${i+1}. ${esc(q[0])}</p><label style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">Resposta: <input type="number" step="any" inputmode="decimal" data-i="${i}"> ${esc(q[2]||'')}</label><div class="fb" data-m="${i}" style="font-size:18px;min-height:0"></div></div>`).join('')+`<button class="btn" type="button" id="ck">Verificar</button>`;wireGuide(el);
  el.querySelectorAll('.qq').forEach(q=>q.prepend(TTS.btn('',()=>[{text:q.textContent,el:q}])));
  el.querySelector('#ck').onclick=()=>{let n=0;el.querySelectorAll('input').forEach(inp=>{const i=+inp.dataset.i,m=el.querySelector(`[data-m="${i}"]`),ok=inp.value!==''&&Math.abs(+inp.value-a.itens[i][1])<1e-9;
   m.className='fb '+(ok?'ok':'no');m.textContent=ok?('Certo! '+(a.itens[i][3]||'')):(inp.value===''?'Falta responder.':'Ainda não. Volta a fazer a conta.');if(ok)n++});
   if(n===a.itens.length){say('Todas certas! Ganhaste uma estrela.');done(p.id)}};
  autoSay([{text:a.guia,el:el.querySelector('#gb')}])}
};

function capa(el){el.classList.add('cover');
 el.innerHTML=`<img class="logo" src="${R}img/logo-520.png" alt="Logótipo do Clube Roberto Ivens"><h1>${esc(C.titulo)}</h1><p class="lema">${esc(C.lema||'')}</p><p style="color:var(--soft)">${esc(C.subtitulo)}</p>
 <div id="cb" style="margin:10px 0 16px"></div><label style="font-weight:800;display:block;margin-bottom:16px">O meu nome:<br><input type="text" id="nome" maxlength="30" value="${esc(S.nome||'')}"></label>
 <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center" class="noprint"><button class="btn red" type="button" id="go1">${C.historia?'Ouvir a história':'Começar'}</button>${C.pdf?`<a class="btn alt" href="${C.pdf}" download>Versão em PDF</a>`:''}</div>`;
 el.querySelector('#cb').append(TTS.btn('Ouvir',()=>[{text:`${C.titulo}. ${C.lema||''}. ${C.intro||''}`}],'big'));
 el.querySelector('#nome').oninput=e=>{S.nome=e.target.value;save()};el.querySelector('#go1').onclick=()=>go(1)}
function historia(el){let k=0;
 const show=()=>{const h=C.historia[k];
  el.innerHTML=`<span class="tag" style="background:${AREA.h[1]}">A história</span><h2>${esc(C.tituloHistoria||C.titulo)}</h2><div class="prog">Parte ${k+1} de ${C.historia.length}</div>
  <div class="view">${(h.img||[]).map(x=>ic(x,'xl')).join('')}</div><p class="storytxt" id="tx">${esc(h.t)}</p><div id="sb" style="text-align:center;margin:8px 0 14px"></div>
  ${k===C.historia.length-1&&C.nota?`<p style="font-size:15px;color:var(--soft);max-width:60ch;margin:0 auto 12px">${esc(C.nota)}</p>`:''}
  <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><button class="btn alt" type="button" id="pb" ${k===0?'disabled':''}>◀ Antes</button><button class="btn" type="button" id="nb">${k===C.historia.length-1?'Ir para as atividades ▶':'Depois ▶'}</button></div>`;
  const tx=el.querySelector('#tx');el.querySelector('#sb').append(TTS.btn('Ouvir',()=>[{text:h.t,el:tx}],'big'));
  el.querySelector('#pb').onclick=()=>{k--;show()};el.querySelector('#nb').onclick=()=>{if(k<C.historia.length-1){k++;show()}else go(cur+1)};
  autoSay([{text:h.t,el:tx}])};show()}
function diploma(el){const n=ACTS.filter(p=>S.done[p.id]).length;
 el.innerHTML=`<div class="diploma"><img src="${R}img/logo-180.png" alt="" style="width:120px"><h1 style="font-size:clamp(28px,5vw,42px)">${esc(C.diploma||'Diploma de Pequeno Explorador')}</h1><p>O Clube Roberto Ivens dá este diploma a</p><p class="nm" id="dn">${esc(S.nome||'')||'&nbsp;'}</p>
 <p style="margin-top:12px">${esc(C.diplomaTxt||'por ter completado as atividades com Roberto Ivens.')}</p><p style="font:800 34px 'Baloo 2';color:var(--y);margin:6px 0">${'★'.repeat(n)}<span style="opacity:.25">${'★'.repeat(ACTS.length-n)}</span></p>
 <img src="${R}natal/img/ivens-cartoon.png" alt="" style="width:110px"></div>
 <div class="noprint" style="margin-top:16px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center"><label style="font-weight:800">Nome: <input type="text" id="nm" maxlength="30" value="${esc(S.nome||'')}"></label><button class="btn red" type="button" id="pr">Imprimir</button></div>`;
 el.querySelector('#nm').oninput=e=>{S.nome=e.target.value;save();el.querySelector('#dn').textContent=S.nome||' '};
 el.querySelector('#pr').onclick=()=>{try{window.print()}catch(e){}};
 autoSay([{text:`Parabéns${S.nome?', '+S.nome:''}! Ganhaste ${n} estrela${n===1?'':'s'}.`}])}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='confetti';document.body.append(c);c.width=innerWidth;c.height=innerHeight;const x=c.getContext('2d');
 const ps=Array.from({length:90},()=>({x:Math.random()*c.width,y:-20-Math.random()*200,v:2+Math.random()*4,r:4+Math.random()*6,c:['#f2c230','#b8322a','#2f7444','#2456a6'][Math.floor(Math.random()*4)],s:Math.random()*6}));let t=0;
 const f=()=>{x.clearRect(0,0,c.width,c.height);ps.forEach(q=>{q.y+=q.v;q.x+=Math.sin((t+q.s*20)/15);x.fillStyle=q.c;x.fillRect(q.x,q.y,q.r,q.r*1.6)});if(++t<160)requestAnimationFrame(f);else c.remove()};f()}

$('#stop').onclick=()=>TTS.stop();
const setAuto=v=>{S.auto=v;save();$('#auto').setAttribute('aria-pressed',v)};setAuto(S.auto);$('#auto').onclick=()=>{setAuto(!S.auto);if(!S.auto)TTS.stop()};
$('#slow').onclick=()=>{const on=$('#slow').getAttribute('aria-pressed')!=='true';$('#slow').setAttribute('aria-pressed',on);TTS.rate=on?0.7:0.9;S.slow=on;save()};
if(S.slow){$('#slow').setAttribute('aria-pressed','true');TTS.rate=0.7}
if(!TTS.available())$('#ttsmsg').hidden=false;
const st=P.findIndex(p=>'#'+p.id===location.hash);stars();go(st<0?0:st);
}
