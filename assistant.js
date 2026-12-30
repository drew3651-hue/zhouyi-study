(function(){
'use strict';
const el=id=>document.getElementById(id),dialog=el('qaDialog'),messages=el('qaMessages'),input=el('qaInput'),context=el('qaContext');
let data=[],last=null,lastType=null,routeId=undefined,worker=null,modelState='off',serial=0,loadingTimer=null,pending=null,openBefore=null;
const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const safeLink=href=>typeof href==='string'&&(/^#(?:gua\/\d{1,2}(?:\/[a-z-]+)?|lab|philosophy|sources)$/.test(href)||/^https:\/\/zh\.wikisource\.org\/wiki\//.test(href));
function scroll(){messages.scrollTop=messages.scrollHeight}
function addMessage(role,text){
 const item=make('article',undefined,'qa-message '+(role==='user'?'qa-user':'qa-answer'));
 item.append(make('div',role==='user'?'나':'서재 문답','qa-speaker'));
 if(text)item.append(make('p',text));
 messages.append(item);scroll();return item
}
function intro(){
 messages.replaceChildren();
 addMessage('bot','무엇이 궁금하세요? 보고 있는 괘의 이름, 괘상, 효사, 고전 이야기를 질문해 보세요. 64괘 전체를 비교하거나 기초 개념을 물어볼 수도 있어요.');
}
function getRoute(){const m=location.hash.match(/^#gua\/(\d+)(?:\/|$)/);return m&&+m[1]>=1&&+m[1]<=64?+m[1]:null;}
function syncRoute(){
 const n=getRoute();if(n===routeId)return;
 routeId=n;context.value=n?String(n):'';last=null;lastType=null;suggestions();
}
function suggestions(){
 const list=el('qaSuggestions');list.replaceChildren();
 const prompts=context.value?['이 괘의 의미는?','상괘와 하괘의 의미는?','고전 이야기 설명','육효의 흐름은?']:['주역이란 무엇인가?','산풍고의 자연 장면은?','팔괘란?','기제괘와 미제괘 비교'];
 for(const q of prompts){const b=make('button',q);b.type='button';b.addEventListener('click',()=>ask(q));list.append(b)}
}
function updateMode(){
 el('qaModeLabel').textContent=modelState==='ready'?'기기 내 AI + 자료 근거':modelState==='loading'?'AI 준비 중 · 자료 기반 답변':'자료 기반 답변';
 el('qaModelToggle').textContent=modelState==='ready'?'기기 내 AI 끄기':modelState==='loading'?'AI 중지':'기기 내 AI 사용';
}
function close(){if(dialog.open)dialog.close();}
function open(){
 if(dialog.open)return;
 openBefore=document.activeElement;syncRoute();dialog.showModal();el('qaOpen').setAttribute('aria-expanded','true');
 el('qaClose').focus();scroll()
}
el('qaOpen').addEventListener('click',open);el('qaClose').addEventListener('click',close);
dialog.addEventListener('close',()=>{el('qaOpen').setAttribute('aria-expanded','false');openBefore?.focus()});
dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
context.addEventListener('change',()=>{last=null;lastType=null;suggestions()});
window.addEventListener('hashchange',syncRoute);
el('qaReset').addEventListener('click',()=>{last=null;lastType=null;if(pending)stopModel('AI 답변을 중단했습니다.');intro();suggestions()});
function appendResult(item,res){
 item.append(make('h3',res.title));
 for(const s of res.sections){const sec=make('section');sec.append(make('strong',s.heading),make('p',s.body));item.append(sec)}
 if(res.links.length){const area=make('div',undefined,'qa-links');for(const l of res.links){if(!safeLink(l.href))continue;const a=make('a',l.label);a.href=l.href;if(l.href.startsWith('#'))a.addEventListener('click',()=>{close();if(location.hash===l.href&&l.href.includes('/')){const id=l.href.split('/')[2];document.getElementById(id)?.scrollIntoView({block:'start'})}});else{a.target='_blank';a.rel='noopener noreferrer'}area.append(a)}item.append(area)}
 if(res.kind==='answer')item.append(make('p','자체 학습용 해설 · 원전과 해석을 구분해 읽어 주세요.','qa-note'));
 scroll()
}
function ask(q){
 q=String(q||'').trim().slice(0,800);if(!q)return;
 input.value='';addMessage('user',q);
 const item=addMessage('bot');if(!data.length){item.append(make('p','학습 자료를 불러오는 중입니다. 잠시 후 다시 질문해 주세요.'));return;}
 const res=YiQA.answer(q,data,{current:+context.value||null,last,lastType},YiCore);
 if(res.ids.length===1){last=res.ids[0];lastType=res.type;}else if(res.ids.length>1){last=null;lastType=null;}
 appendResult(item,res);
 // Only public source extracts + the explicit current question leave the page,
 // and only to this same-origin worker. The worker has no LocalStorage access.
 if(modelState==='ready'&&['answer','concept','search'].includes(res.kind)){
  if(pending){item.append(make('p','기존 AI 답변이 끝나면 다시 질문해 주세요. 위 자료는 바로 읽을 수 있어요.','qa-note'));return}
  const box=make('div',undefined,'qa-ai');box.append(make('strong','기기 내 AI의 추가 설명 (실험)'));const p=make('p','답변을 작성하는 중…');box.append(p);item.append(box);
  const id=++serial;pending={id,p};worker.postMessage({type:'ask',id,question:q,context:res.title+'\n'+res.sections.map(s=>s.heading+'\n'+s.body).join('\n\n').slice(0,2900)});
  pending.timer=setTimeout(()=>stopModel('AI 응답 시간이 길어 중단했습니다. 위 자료 기반 답변을 이용해 주세요.'),120000);scroll()
 }
}
el('qaForm').addEventListener('submit',e=>{e.preventDefault();ask(input.value)});
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();ask(input.value)}});
function clearPending(msg){if(!pending)return;clearTimeout(pending.timer);pending.p.textContent=msg;pending=null;scroll()}
function stopModel(msg='기기 내 AI를 껐습니다. 자료 기반 문답을 계속 이용할 수 있습니다.'){
 clearTimeout(loadingTimer);clearPending(msg);if(worker)worker.terminate();worker=null;modelState='off';updateMode();
 el('qaModelStart').disabled=false;el('qaModelStatus').textContent=msg;el('qaModelInfo').hidden=false;
}
el('qaModelToggle').addEventListener('click',()=>{if(modelState!=='off')stopModel();else {el('qaModelInfo').hidden=!el('qaModelInfo').hidden;el('qaModelStatus').textContent='';}});
el('qaModelCancel').addEventListener('click',()=>{if(modelState!=='off')stopModel();el('qaModelInfo').hidden=true});
el('qaModelStart').addEventListener('click',()=>{
 if(modelState!=='off')return;
 if(!('gpu' in navigator)||typeof Worker!=='function'){el('qaModelStatus').textContent='이 브라우저에서는 WebGPU 또는 작업자 기능을 사용할 수 없습니다. 자료 기반 문답을 이용해 주세요.';return;}
 modelState='loading';updateMode();el('qaModelStart').disabled=true;el('qaModelStatus').textContent='기기의 AI 실행 환경을 확인하는 중…';
 try{worker=new Worker('./qa-worker.js?v=3',{type:'module'});}catch(e){stopModel('이 브라우저에서 기기 내 AI를 시작할 수 없습니다.');return}
 worker.onmessage=e=>{const d=e.data||{};if(d.type==='progress')el('qaModelStatus').textContent=d.text;
  else if(d.type==='ready'){clearTimeout(loadingTimer);modelState='ready';updateMode();el('qaModelInfo').hidden=true;}
  else if(d.type==='error'){stopModel('기기 내 AI를 실행하지 못했습니다. 메모리, WebGPU, 네트워크 또는 모델 파일 지원 여부를 확인해 주세요. 자료 기반 답변은 정상적으로 사용할 수 있습니다.');}
  else if(d.type==='answer'&&pending&&pending.id===d.id){clearPending(d.text||'AI 답변을 생성하지 못했습니다. 위 자료를 참고해 주세요.');}
 };
 worker.onerror=()=>stopModel('모델 파일을 불러오거나 실행하지 못했습니다. 자료 기반 답변은 계속 사용할 수 있습니다.');
 loadingTimer=setTimeout(()=>stopModel('AI 준비 시간이 길어 중단했습니다. 필요하면 Wi-Fi에서 다시 시도해 주세요.'),600000);
 worker.postMessage({type:'init'});
});
window.YiAssistant={setData(d){data=d;const old=context.value;context.replaceChildren(make('option','64괘 전체'));context.firstChild.value='';for(const x of d){const o=make('option',x.number+'괘 · '+x.study.fullReading+' '+x.name_full);o.value=x.number;context.append(o)}context.value=old||String(getRoute()||'');syncRoute();suggestions()}};
intro();suggestions();
})();
