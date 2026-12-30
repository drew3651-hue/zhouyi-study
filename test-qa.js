const assert=require('node:assert/strict'), Q=require('./qa'), C=require('./core');
const data=require('./data/hexagrams.json'), stories=require('./data/story-scenes.json');
data.forEach((x,i)=>x.study=stories[i]);
const ask=(question,opts={})=>Q.answer(question,data,opts,C);
for(const x of data){
 for(const q of [x.number+'괘의 의미는?',x.study.fullReading+'의 상괘와 하괘?',x.number+'괘의 고전 이야기',x.number+'괘의 육효',x.number+'괘의 단전 원문',x.number+'괘의 호괘']){
  const a=ask(q);assert.deepEqual(a.ids,[x.number],q);assert(a.sections.length>0,q);assert(a.sections.every(s=>typeof s.body==='string'&&s.body.length>0),q);
 }
}
const scene=ask('왜 산 아래에 바람이 있나요?',{current:18});assert.deepEqual(scene.ids,[18]);assert.match(scene.sections[0].body,/상괘 艮\(간\).*산/);assert.match(scene.sections[0].body,/하괘 巽\(손\).*바람/);
assert.match(ask('고괘의 편작 이야기').sections[0].heading,/편작/);
assert.equal(ask('비괘 알려줘').kind,'clarify');
assert.deepEqual(ask('기제괘와 미제괘 비교').ids,[63,64]);
assert.equal(ask('팔괘란?',{current:18}).kind,'concept');
assert.equal(ask('괘사와 효사의 차이는?',{current:18}).kind,'concept');
assert.equal(ask('오늘 날씨?',{current:18}).kind,'unknown');
assert.deepEqual(ask('왜?',{current:18,last:24,lastType:'lines'}).ids,[24]);
assert.equal(ask('성장과 관련된 괘 추천').kind,'search');
assert.equal(ask('24괘 초효').sections[0].heading,'1효 · 初九');
console.log('PASS: 384 per-hexagram question cases, contextual follow-up, homophones, comparisons, lookups, concept and unsupported queries.');
