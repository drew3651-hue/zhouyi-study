// Optional, user-initiated model. Executed in a dedicated worker, not the page.
// No API key, LocalStorage access, uploads of questions, or external inference API.
let engine=null;
self.onmessage=async e=>{
 const d=e.data||{};
 try{
 if(d.type==='init'){
  if(!navigator.gpu)throw new Error('WebGPU not available in this worker');
  const adapter=await navigator.gpu.requestAdapter();
  if(!adapter)throw new Error('No WebGPU adapter');
  const model='Qwen2.5-0.5B-Instruct-'+(adapter.features.has('shader-f16')?'q4f16':'q4f32')+'_1-MLC';
  self.postMessage({type:'progress',text:'AI 실행 엔진을 불러오는 중…'});
  const {CreateMLCEngine}=await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/+esm');
  engine=await CreateMLCEngine(model,{initProgressCallback:r=>self.postMessage({type:'progress',text:'모델 준비 중 · '+Math.max(0,Math.min(100,Math.round((r.progress||0)*100)))+'%'} )});
  self.postMessage({type:'ready'});
 }else if(d.type==='ask'&&engine){
  const reply=await engine.chat.completions.create({messages:[{role:'system',content:'당신은 주역 입문 학습 도우미입니다. 제공된 서재 자료만 참고하여 한국어로 쉽고 짧게 설명하세요. 한문 원문을 지어내지 말고, 자료에 없는 사실은 모른다고 답하세요. 원전과 학습용 해석을 구분하세요. 점술 예언을 하지 마세요.'},{role:'user',content:'서재에서 찾은 자료:\n'+String(d.context)+'\n\n질문: '+String(d.question)}],temperature:0.2,max_tokens:320,stream:false});
  self.postMessage({type:'answer',id:d.id,text:reply.choices?.[0]?.message?.content||''});
 }
 }catch(e){self.postMessage({type:'error',text:String(e?.message||e).slice(0,300)})}
};
