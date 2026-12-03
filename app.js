(function(){
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- abas ---------- */
function showTab(t){
  $$("nav.tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===t));
  $$(".view").forEach(v=>v.classList.toggle("on",v.id===t));
  LS.set("se_tab",t); window.scrollTo(0,0);
}
$$("nav.tabs button").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
showTab(LS.get("se_tab","resumo"));

/* ---------- sumário do resumo ---------- */
const toc=$("#toc"), tocList=$("#tocList");
$$("#material article.sec").forEach(a=>{
  const h=a.querySelector("h2"); const link=document.createElement("a");
  link.href="#"+a.id; link.textContent=h.textContent; tocList.appendChild(link);
  link.addEventListener("click",()=>toc.classList.remove("open"));
});
$("#tocBtn").addEventListener("click",()=>toc.classList.add("open"));
$("#tocClose").addEventListener("click",()=>toc.classList.remove("open"));
const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){$$("#tocList a").forEach(l=>l.classList.toggle("cur",l.getAttribute("href")==="#"+e.target.id))}})},{rootMargin:"-20% 0px -70% 0px"});
$$("article.sec").forEach(a=>obs.observe(a));

/* ---------- links do resumo para o material completo ---------- */
document.addEventListener("click",e=>{
  const g=e.target.closest("[data-goto]"); if(!g)return;
  showTab("material"); const t=document.getElementById(g.dataset.goto);
  if(t)setTimeout(()=>t.scrollIntoView({behavior:"smooth"}),50);
});

/* ---------- lightbox ---------- */
const lb=$("#lightbox");
document.addEventListener("click",e=>{
  const img=e.target.closest("figure img");
  if(img){$("#lightbox img").src=img.src;lb.classList.add("on");}
});
lb.addEventListener("click",()=>lb.classList.remove("on"));

/* ================= QUESTÕES ================= */
QUESTOES.forEach(q=>q.id=q.set+"-"+q.n);
const L="ABCDE";
let st=LS.get("se_q",{ans:{},self:{},done:false,set:"all",tipo:"all",show:"all",only:null});
const save=()=>LS.set("se_q",st);

const selSet=$("#fSet"), selTipo=$("#fTipo"), selShow=$("#fShow");
selSet.innerHTML='<option value="all">Todas as fontes</option>'+Object.entries(SETS).map(([k,v])=>`<option value="${k}">${esc(v.nome)}</option>`).join("");
selSet.value=st.set; selTipo.value=st.tipo; selShow.value=st.show;

function filtered(){
  return QUESTOES.filter(q=>(st.set==="all"||q.set===st.set)&&(st.tipo==="all"||(st.tipo==="obj"?q.type!=="disc":q.type==="disc"))&&(!st.only||st.only.includes(q.id)));
}
function answered(q){const a=st.ans[q.id];return q.type==="disc"?!!(a&&a.trim()):!!a;}
function status(q){ // 'ok' | 'bad' | 'pend'
  if(q.type==="disc"){return st.self[q.id]||"pend";}
  return st.ans[q.id]===q.ans?"ok":"bad";
}
function optLabel(q,i){return q.type==="vf"?(i===0?"V":"F"):L[i];}

function renderQ(){
  const list=filtered(), box=$("#qlist");
  const total=list.length, nAns=list.filter(answered).length;
  $("#qprog i").style.width=(total?nAns/total*100:0)+"%";
  $("#qprogTxt").textContent=`${nAns} de ${total} respondidas`;
  $("#btnCorrigir").disabled=st.done||nAns<total||!total;
  $("#btnCorrigirJa").style.display=(!st.done&&nAns<total&&nAns>0)?"":"none";
  $("#btnRefazer").style.display=st.done?"":"none";
  $("#btnErradas").style.display=st.done?"":"none";
  $("#showWrap").style.display=st.done?"":"none";
  $("#onlyInfo").style.display=st.only?"":"none";

  // placar
  const sc=$("#score");
  if(st.done){
    const obj=list.filter(q=>q.type!=="disc"), disc=list.filter(q=>q.type==="disc");
    const ok=obj.filter(q=>status(q)==="ok").length;
    const dOk=disc.filter(q=>status(q)==="ok").length, dBad=disc.filter(q=>status(q)==="bad").length, dPend=disc.length-dOk-dBad;
    const pct=obj.length?Math.round(ok/obj.length*100):0;
    sc.style.display="";
    sc.innerHTML=`<div class="big">${obj.length?pct+"%":"—"}</div><div>nas objetivas e V/F</div>
      <div class="row"><span class="pill ok">✔ ${ok} certas</span><span class="pill bad">✘ ${obj.length-ok} erradas</span>
      ${disc.length?`<span class="pill neu">Discursivas: ${dOk} certas · ${dBad} erradas · ${dPend} para autoavaliar</span>`:""}</div>
      <p style="margin:10px 0 0;color:var(--muted);font-size:.9rem">Cada questão abaixo mostra a resposta certa, o motivo e onde está no material. Nas discursivas, compare com a resposta do material e marque se acertou.</p>`;
  } else sc.style.display="none";

  let html="", lastSet=null;
  list.forEach(q=>{
    const s=st.done?status(q):null;
    if(st.done&&st.show!=="all"){ if(st.show==="bad"&&s!=="bad")return; if(st.show==="ok"&&s!=="ok")return; }
    if(q.set!==lastSet){lastSet=q.set;html+=`<h3 class="groupttl">${esc(SETS[q.set].nome)} <small style="color:var(--muted);font-weight:400;font-size:.8rem">— ${esc(SETS[q.set].fonte)}</small></h3>`;}
    const tipoTag=q.type==="mc"?"Múltipla escolha":q.type==="vf"?"Verdadeiro ou falso":"Discursiva";
    const pri=q.pri?`<span class="tag ${q.pri}">prioridade ${q.pri==="media"?"média":q.pri}</span>`:"";
    html+=`<div class="q" id="q_${esc(q.id)}"><div class="meta"><span class="tag">Questão ${esc(q.n)}</span><span class="tag">${tipoTag}</span>${pri}</div>`;
    if(q.note)html+=`<div class="note">${esc(q.note)}</div>`;
    html+=`<div class="stem">${esc(q.stem)}</div>`;
    if(q.code)html+=`<pre class="qcode"><code>${esc(q.code)}</code></pre>`;
    if(q.stem2)html+=`<div class="stem">${esc(q.stem2)}</div>`;
    if(q.type==="disc"){
      html+=`<textarea data-q="${esc(q.id)}" placeholder="Escreva sua resposta…" ${st.done?"readonly":""}>${esc(st.ans[q.id]||"")}</textarea>`;
    } else {
      const opts=q.type==="vf"?["Verdadeiro","Falso"]:q.opts;
      html+=`<div class="${q.type==="vf"?"vf":""}">`;
      opts.forEach((o,i)=>{
        const v=optLabel(q,i), chosen=st.ans[q.id]===v;
        let cls="opt"+(chosen?" sel":"");
        if(st.done){ if(v===q.ans)cls="opt right"; else if(chosen)cls="opt wrong"; }
        html+=`<label class="${cls}"><input type="radio" name="r_${esc(q.id)}" value="${v}" ${chosen?"checked":""} ${st.done?"disabled":""}><span>${q.type==="vf"?"":"<b>"+v+")</b> "}${esc(o)}</span></label>`;
      });
      html+=`</div>`;
      if(q.justify)html+=`<div class="note" style="margin-top:8px">Na prova: ${esc(q.justify)}</div>`;
    }
    if(st.done){
      const gab=q.gab==="prof"?"Gabarito pela correção do professor na prova":q.gab==="mat"?"Prova sem correção visível — resposta indicada pelo material":"Gabarito do próprio documento";
      if(q.type==="disc"){
        const cls=s==="ok"?"ok":s==="bad"?"bad":"neu";
        html+=`<div class="res ${cls}"><h5>${s==="ok"?"✔ Você marcou como certa":s==="bad"?"✘ Você marcou como errada":"Compare sua resposta com a do material"}</h5>
          <div style="white-space:pre-line">${esc(q.model)}</div>
          ${q.comp?`<div class="comp">${esc(q.comp)}</div>`:""}
          <div class="where"><b>Onde está no material:</b> ${esc(q.where)}</div>
          <div class="selfgrade"><button class="btn" data-self="ok" data-q="${esc(q.id)}">✔ Acertei</button><button class="btn" data-self="bad" data-q="${esc(q.id)}">✘ Errei</button></div></div>`;
      } else {
        const lbl=q.type==="vf"?(q.ans==="V"?"Verdadeiro":"Falso"):q.ans;
        const mine=st.ans[q.id]?(q.type==="vf"?(st.ans[q.id]==="V"?"Verdadeiro":"Falso"):st.ans[q.id]):"(sem resposta)";
        html+=`<div class="res ${s}"><h5>${s==="ok"?"✔ Certa":"✘ Errada — você marcou "+esc(mine)+"; a correta é "+esc(lbl)}</h5>
          <div style="white-space:pre-line">${s==="ok"?"":"<b>Por quê:</b> "}${esc(q.why)}</div>
          ${q.comp?`<div class="comp">${esc(q.comp)}</div>`:""}
          <div class="where"><b>Onde está no material:</b> ${esc(q.where)}<br><small>${gab}</small></div></div>`;
      }
    }
    html+=`</div>`;
  });
  if(!html)html=`<p class="hint">Nenhuma questão para mostrar com esse filtro.</p>`;
  box.innerHTML=html;
}

$("#qlist").addEventListener("change",e=>{
  const r=e.target; if(r.type==="radio"){st.ans[r.name.slice(2)]=r.value;save();renderQ();}
});
$("#qlist").addEventListener("input",e=>{
  const t=e.target; if(t.tagName==="TEXTAREA"){st.ans[t.dataset.q]=t.value;save();
    const list=filtered(),n=list.filter(answered).length;
    $("#qprog i").style.width=(list.length?n/list.length*100:0)+"%";$("#qprogTxt").textContent=`${n} de ${list.length} respondidas`;
    $("#btnCorrigir").disabled=n<list.length;$("#btnCorrigirJa").style.display=(n<list.length&&n>0)?"":"none";}
});
$("#qlist").addEventListener("click",e=>{
  const b=e.target.closest("button[data-self]"); if(!b)return;
  st.self[b.dataset.q]=b.dataset.self; save(); const y=window.scrollY; renderQ(); window.scrollTo(0,y);
});
function corrigir(){st.done=true;st.show="all";selShow.value="all";save();renderQ();$("#score").scrollIntoView({behavior:"smooth"});}
$("#btnCorrigir").addEventListener("click",corrigir);
$("#btnCorrigirJa").addEventListener("click",corrigir);
$("#btnRefazer").addEventListener("click",()=>{
  filtered().forEach(q=>{delete st.ans[q.id];delete st.self[q.id];});
  st.done=false;st.only=null;save();renderQ();window.scrollTo(0,0);
});
$("#btnErradas").addEventListener("click",()=>{
  const wrong=filtered().filter(q=>status(q)==="bad").map(q=>q.id);
  if(!wrong.length){alertBox("Nenhuma questão errada para refazer.");return;}
  wrong.forEach(id=>{delete st.ans[id];delete st.self[id];});
  st.only=wrong;st.done=false;save();renderQ();window.scrollTo(0,0);
});
$("#btnTodas").addEventListener("click",()=>{st.only=null;save();renderQ();});
function alertBox(msg){const s=$("#score");s.style.display="";s.innerHTML=`<p>${esc(msg)}</p>`;}
selSet.addEventListener("change",()=>{st.set=selSet.value;st.done=false;st.only=null;save();renderQ();});
selTipo.addEventListener("change",()=>{st.tipo=selTipo.value;st.done=false;st.only=null;save();renderQ();});
selShow.addEventListener("change",()=>{st.show=selShow.value;save();renderQ();});
renderQ();

/* ================= FLASHCARDS ================= */
const selDeck=$("#fcDeck");
selDeck.innerHTML='<option value="all">Todos os baralhos ('+CARDS.length+')</option>'+Object.entries(DECKS).map(([k,v])=>`<option value="${k}">${esc(v)} (${CARDS.filter(c=>c.d===k).length})</option>`).join("")+'<option value="rev">Só os marcados "Revisar"</option>';
let fs=LS.get("se_fc",{deck:"all",i:0,mark:{},order:null});
CARDS.forEach((c,i)=>c.id=i);
selDeck.value=fs.deck;
function deckCards(){
  let arr=CARDS.filter(c=>fs.deck==="all"||c.d===fs.deck||(fs.deck==="rev"&&fs.mark[c.id]==="rev"));
  if(fs.order){const pos=new Map(fs.order.map((id,i)=>[id,i]));arr=arr.slice().sort((a,b)=>(pos.get(a.id)??0)-(pos.get(b.id)??0));}
  return arr;
}
function renderFC(){
  const arr=deckCards(); const fc=$("#fc"); fc.classList.remove("flip");
  if(!arr.length){$("#fcFront").textContent="Nenhum cartão neste baralho.";$("#fcBack").textContent="";$("#fcCount").textContent="";$("#fcFrom").textContent="";return;}
  if(fs.i>=arr.length)fs.i=0; if(fs.i<0)fs.i=arr.length-1;
  const c=arr[fs.i];
  $("#fcFront").textContent=c.f; $("#fcBack").textContent=c.b; $("#fcFrom").textContent=DECKS[c.d]; $("#fcFrom2").textContent=DECKS[c.d];
  const nSei=arr.filter(x=>fs.mark[x.id]==="sei").length, nRev=arr.filter(x=>fs.mark[x.id]==="rev").length;
  const m=fs.mark[c.id];
  $("#fcCount").textContent=`Cartão ${fs.i+1} de ${arr.length} · ${nSei} "sei" · ${nRev} "revisar"${m?" · este: "+(m==="sei"?"sei ✔":"revisar ↺"):""}`;
  LS.set("se_fc",fs);
}
$("#fc").addEventListener("click",()=>$("#fc").classList.toggle("flip"));
$("#fcPrev").addEventListener("click",()=>{fs.i--;renderFC();});
$("#fcNext").addEventListener("click",()=>{fs.i++;renderFC();});
$("#fcSei").addEventListener("click",()=>{const c=deckCards()[fs.i];if(c){fs.mark[c.id]="sei";if(fs.deck!=="rev")fs.i++;}renderFC();});
$("#fcRev").addEventListener("click",()=>{const c=deckCards()[fs.i];if(c){fs.mark[c.id]="rev";fs.i++;}renderFC();});
$("#fcShuffle").addEventListener("click",()=>{const ids=CARDS.map(c=>c.id);for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}fs.order=ids;fs.i=0;renderFC();});
$("#fcOrder").addEventListener("click",()=>{fs.order=null;fs.i=0;renderFC();});
$("#fcReset").addEventListener("click",()=>{fs.mark={};fs.i=0;renderFC();});
selDeck.addEventListener("change",()=>{fs.deck=selDeck.value;fs.i=0;renderFC();});
document.addEventListener("keydown",e=>{
  if(!$("#flashcards").classList.contains("on")||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  if(e.key===" "){e.preventDefault();$("#fc").classList.toggle("flip");}
  if(e.key==="ArrowRight"){fs.i++;renderFC();} if(e.key==="ArrowLeft"){fs.i--;renderFC();}
});
let tx=null; $("#fc").addEventListener("touchstart",e=>{tx=e.touches[0].clientX},{passive:true});
$("#fc").addEventListener("touchend",e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>60){fs.i+=dx<0?1:-1;renderFC();}tx=null;});
renderFC();
})();
