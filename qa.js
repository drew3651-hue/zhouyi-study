(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.YiQA=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const norm=s=>String(s||'').toLowerCase().replace(/[\s·・]/g,'');
const name=x=>x.number+'괘 '+x.study.fullReading+' ('+x.name_full+')';
const link=(x,section='')=>({label:name(x)+(section==='classic-story'?' · 고전 이야기':' · 상세 읽기'),href:'#gua/'+x.number+(section?'/'+section:'')});
function targets(q,data,current,last){
 const t=norm(q), ids=new Set(); let ambiguous=[];
 for(const m of t.matchAll(/(?:제)?(\d{1,2})(?:번)?괘|(?:제)?(\d{1,2})번(?!\d)/g)){let n=+(m[1]||m[2]);if(n>=1&&n<=64)ids.add(n)}
 for(const x of data)if(t.includes(norm(x.study.fullReading))||t.includes(x.name_full))ids.add(x.number);
 // A single-character name is considered only when explicitly followed by 괘,
 // or when it is the entire question. Do not guess between homophones.
 const groups=new Map();for(const x of data){for(const k of [x.korean,x.name]){if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x.number)}}
 for(const [k,ns] of groups){if(t===k||t===k+'?'||t.includes(k+'괘')){
  if(data.some(x=>ids.has(x.number)&&(x.korean===k||x.name===k)))continue;
  if(ns.length===1)ids.add(ns[0]);else ambiguous.push(ns);
 }}
 if(ambiguous.length){for(const ns of ambiguous){if(ns.some(n=>ids.has(n)))continue;return {ambiguous:ns}}}
 return {ids:[...ids],fallback:last||current||null};
}
const concepts=[
 [/^(?:주역|역경)(?:이란|이뭐|은뭐|이란무엇|이란뭐|뜻|이란무엇인가)|^주역(은)?(뭐야|무엇|이해|설명)|주역.*(점술서|철학서)/,'주역이란?','주역은 64괘와 각 괘의 효사를 중심으로 변화하는 상황과 판단을 탐구하는 고전입니다. 경문은 고대 점복과 관련되고, 단전·상전 등 후대의 전(傳)은 이를 윤리와 천지의 변화라는 관점으로 해석합니다. 철학적 읽기는 역사적 점복 맥락을 없애는 것이 아니라 구분하여 살피는 방법입니다.','#philosophy'],
 [/^(?:팔괘|8괘)(?:가|는|란|의|란무엇|이|$)|팔괘.*(종류|뜻|구성|설명)/,'팔괘와 64괘','팔괘는 음효와 양효 세 개로 이루어진 여덟 조합입니다. 위 세 효(상괘)와 아래 세 효(하괘)를 겹치면 8×8=64가지가 됩니다. 건·하늘, 곤·땅, 진·우레, 손·바람/나무, 감·물, 리·불, 간·산, 태·못은 대표 상징입니다.','#lab'],
 [/^(?:음효|양효|음양효|효)(?:는|란|가|의|란무엇|이|$)|음효.*양효|양효.*음효/,'음효와 양효','끊어진 선(⚋)을 음효, 이어진 선(⚊)을 양효라고 합니다. 괘의 여섯 효는 아래에서부터 초효, 2효, 3효, 4효, 5효, 상효로 읽습니다. 효사의 六은 음, 九는 양을 표시합니다.','#lab'],
 [/^(?:호괘|착괘|종괘|본괘|지괘)(?:는|란|가|의|란무엇|이|$)|괘.*변환.*규칙/,'괘의 변화와 관계','본괘는 처음 괘, 지괘는 선택된 동효를 뒤집은 괘입니다. 호괘는 2~4효를 하괘로, 3~5효를 상괘로 구성합니다. 착괘는 여섯 효 모두 반전하고 종괘는 아래위 순서를 뒤집습니다.','#lab'],
 [/^(?:괘사|효사|단전|상전|대상전|소상전)(?:는|란|가|의|란무엇|이|$)|괘사.*효사.*차이/,'경문과 전(傳)','괘사는 한 괘 전체의 상황과 판단을 말하고, 효사는 각 효의 자리와 판단을 말합니다. 단전은 괘사를 해석하며, 대상전은 상·하괘의 상에서 군자의 행동 등을 이끌어 냅니다. 소상전은 각각의 효사를 해석합니다. 원문과 후대의 주석, 현대적 연결을 구별해 읽는 것이 좋습니다.','#sources']
];
function intent(t){
 if(/(?:초[육구효]|상[육구효]|[육구][이삼사오]|제?[1-6]번째효|[1-6]효|육효|효사|효의흐름|효별)/.test(t))return 'lines';
 if(/비교|차이|공통점|다른점/.test(t))return 'compare';
 if(/상괘|하괘|괘상|자연|산아래|산밑|바람|풍경|위쪽|아래쪽|무슨산|무슨물/.test(t))return 'scene';
 if(/이야기|일화|고전|편작|인물|유래/.test(t))return 'story';
 if(/단전|彖/.test(t))return 'tuan';
 if(/상전|象傳/.test(t))return 'xiang';
 if(/괘사|직역|독음|원문|한문/.test(t))return 'text';
 if(/호괘|착괘|종괘|지괘|관련괘|관계|변화|반대괘/.test(t))return 'relations';
 if(/한자|글자|음과뜻|단어/.test(t))return 'words';
 if(/역사|배경|문화/.test(t))return 'context';
 if(/생활|직장|인간관계|적용|성찰|어떻게살|교훈|실천|배울점/.test(t))return 'apply';
 return 'overview';
}
function answer(q, data, opts={}, core){
 const t=norm(q).replace(/[?？!！。.]$/g,'');const r=targets(q,data,opts.current,opts.last);
 const result=(title,sections=[],links=[],ids=[],kind='answer')=>({title,sections,links,ids,kind});
 const sec=(heading,body)=>({heading,body});
 if(!t)return result('질문을 입력해 주세요.');
 if(r.ambiguous){let a=r.ambiguous.map(n=>data[n-1]);return result('어느 괘를 뜻하는지 골라 주세요.',[sec('같은 독음의 다른 괘',a.map(name).join('\n'))],a.map(x=>link(x)),[],'clarify')}
 let ids=r.ids;let type=intent(t);
 const general=concepts.find(([pattern])=>pattern.test(t));
 const generalExplicit=/란무엇|란뭐|는뭐|이뭐|무슨뜻|정의|개념|뭐야|무엇인가|뜻이뭐/.test(t);
 if(!ids.length&&general&&(!r.fallback||generalExplicit||/^(?:주역|역경|팔괘|8괘|음효|양효|음양효|효|호괘|착괘|종괘|본괘|지괘|괘사|효사|단전|상전|대상전|소상전)(?:란|은|는|의뜻)?$/.test(t)||/괘사.*효사.*차이/.test(t))){
  return result(general[1],[sec('기초 개념',general[2])],[{label:'서재에서 더 읽기',href:general[3]}],[],'concept');
 }
 if(!ids.length&&(/어떤괘|무슨괘|관련된괘|관련괘추천|괘추천|괘를추천|괘찾아/.test(t)||!r.fallback)){
  const terms=[...new Set(q.replace(/[?？!.,]/g,' ').split(/\s+/).map(v=>v.replace(/(?:에는|에대한|에서|으로|과|와|의|을|를|이|가|은|는|도|에)$/,'')).filter(v=>v.length>=2&&!/^(어떤|무슨|괘|관련|관련된|추천|설명|알려줘|있어|있나요|찾아줘|대해|관한|이야기|뜻|있을까|추천해줘)$/.test(v)))];
  let hits=data.map(x=>({x,score:terms.reduce((s,k)=>s+([x.study.story.title,x.theme,x.tags.join(' ')].some(v=>v.includes(k))?5:([x.story,x.study.story.body,x.study.interpretation,x.context].some(v=>v.includes(k))?1:0)),0)})).filter(v=>v.score>0).sort((a,b)=>b.score-a.score||a.x.number-b.x.number).slice(0,4);
  if(hits.length)return result('관련 자료를 찾았어요.',hits.map(({x})=>sec(name(x),x.theme+' — '+x.story)),hits.map(({x})=>link(x)),[],'search');
  if(!r.fallback||/어떤괘|무슨괘|괘추천/.test(t))return result('해당 질문의 근거를 서재 자료에서 찾지 못했어요.',[sec('이렇게 물어보세요','“산풍고의 뜻은?”, “24괘의 초효”, “팔괘란?”, “성장과 관련된 괘 추천”처럼 괘 이름, 번호 또는 학습 키워드를 지정해 주세요.')],[],[],'unknown');
 }
 if(!ids.length&&r.fallback)ids=[r.fallback];
 if(!ids.length)return result('괘를 먼저 지정해 주세요.');
 if(!r.ids.length&&!/괘|효|주역|단전|상전|한자|왜|어떻게|뜻|의미|설명|쉽게|이야기|이해|비교|차이|교훈|원문|독음|그럼|그래서|배경|관계|적용|실천|산|바람|물|땅|하늘|불|우레|못|^더/.test(t))return result('서재의 자료만으로 답하기 어려운 질문이에요.',[sec('질문 범위','현재 괘의 뜻, 괘상, 원전, 효사, 고전 이야기, 관계를 물어보세요. 일반 상식이나 외부 자료 검색은 지원하지 않습니다.')],[],[],'unknown');
 const arr=ids.slice(0,4).map(n=>data[n-1]).filter(Boolean),x=arr[0],s=x.study;
 if(arr.length>1){
  return result('괘를 함께 비교하기',arr.map(y=>sec(name(y),y.theme+'\n상괘 '+y.upper[0]+' · '+y.upper[1]+' / 하괘 '+y.lower[0]+' · '+y.lower[1]+'\n'+y.study.scene+'\n'+y.story)),arr.map(y=>link(y,'scene')),arr.map(y=>y.number));
 }
 if(type==='compare')type='scene';
 if(type==='overview'&&opts.last===x.number&&/^(왜|그럼|그래서|좀더|더쉽게|더자세히|무슨뜻)/.test(t)&&opts.lastType)type=opts.lastType;
 const sections=[],links=[];const push=(h,b)=>sections.push(sec(h,b));
 function source(section){links.push(link(x,section));}
 if(type==='scene'||type==='overview'){
  push('괘상 · 위와 아래','상괘 '+x.trigrams.upper+'('+x.upper[0]+') — '+x.upper[1]+' · '+x.upper[2]+'\n하괘 '+x.trigrams.lower+'('+x.lower[0]+') — '+x.lower[1]+' · '+x.lower[2]+'\n'+s.scene);
  push('자연 장면의 의미',s.interpretation);push('대상전 원문',x.xiang[0]);source('scene');
  if(type==='overview'){push('쉽게 이해하기',x.story);push('함께 읽는 고전 일화',s.story.title+' — '+s.story.connection);source('classic-story');}
 }else if(type==='story'){
  const y=s.story;push(y.title,y.body);push('괘와 연결하기 (학습용 해석)',y.connection);push('출처 · '+y.genre,y.book+' · '+y.passage+'\n고전 일화와 주역 본문의 관계는 해설에서 구분합니다.');source('classic-story');links.push({label:y.book+' 원문',href:y.source});
 }else if(type==='lines'){
  const ko=['초','이','삼','사','오','상'];const i=ko.findIndex((k,i)=>new RegExp(i===0?'초[효육구]|1번째효|1효':i===5?'상[효육구]|6번째효|6효':'[육구]'+k+'|'+(i+1)+'번째효|'+(i+1)+'효').test(t));
  const indices=i>=0?[i]:[0,1,2,3,4,5];for(const j of indices)push((j+1)+'효 · '+x.yaoci[j].position,x.yaoci[j].text+'\n'+x.lineNotes[j]+(i>=0?'\n소상전: '+x.xiang[j+1]:''));
  push('흐름을 읽는 법','초효에서 상효까지 아래에서 위로 읽습니다. 각 효의 해설은 자체 학습용 초벌 해석입니다.');source('lines');
 }else if(type==='text'){push('괘사 원문',x.guaci);push('독음',x.reading);push('직역 초안',x.literal);push('맥락',x.story);source('text');}
 else if(type==='tuan'){push('단전 원문',x.tuan);push('단전 해설 초안',x.tuanNote);source('wings');}
 else if(type==='xiang'){push('대상전 원문',x.xiang[0]);push('상전 해설 초안',x.xiangNote);source('wings');}
 else if(type==='relations'){
  const z=core.relations(x.bits);for(const [k,label,desc] of [['nuclear','호괘','내부 효로 다시 구성'],['opposite','착괘','모든 음양효를 반전'],['reversed','종괘','위아래 순서를 반전']]){const y=data.find(v=>v.bits===z[k]);push(label+' · '+name(y),desc+' — '+y.theme);links.push(link(y))}
  push('지괘','바꿀 효를 정해야 지괘가 결정됩니다. 괘 변화 연구실에서 효를 눌러 보세요.');links.push({label:'괘 변화 연구실',href:'#lab'});
 }else if(type==='words'){push('주요 한자',x.words.join('\n'));source('text')}
 else if(type==='context'){push('역사·문화 맥락',x.context);source('story')}
 else if(type==='apply'){push('현대적 연결 (자체 해설)',x.story+'\n'+s.story.connection);push('성찰 질문',x.question);source('reflection')}
 if(['text','tuan','xiang','lines','scene','overview'].includes(type))links.push({label:'주역 원전 대조',href:x.sourceUrl});
 const out=result(name(x)+' · '+x.theme,sections,links,[x.number]);out.type=type;return out;
}
return {answer,targets,intent};
});
