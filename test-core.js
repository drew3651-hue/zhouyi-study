const assert=require('node:assert/strict');
const C=require('./core.js');
const data=require('./data/hexagrams.json');
const I=C.index(data);
assert.equal(data.length,64);assert.equal(data.reduce((n,x)=>n+x.yaoci.slice(0,6).length,0),384);
for(let i=0;i<64;i++){
 const d=data[i],b=d.bits;assert.equal(d.number,i+1);
 const u=C.trigrams.find(t=>t.name===d.trigrams.upper),l=C.trigrams.find(t=>t.name===d.trigrams.lower);
 assert.equal(C.compose(l.bits,u.bits),b);
 assert.equal(d.lineNotes.length,6);assert.equal(d.xiang.length,d.yaoci.length+1);
 for(let j=0;j<6;j++)assert.equal(d.yaoci[j].position.includes(b[j]==='1'?'九':'六'),true);
 const r=C.relations(b);assert.equal(I.has(r.nuclear),true);
 assert.equal(C.relations(r.opposite).opposite,b);assert.equal(C.relations(r.reversed).reversed,b);
 for(let mask=0;mask<64;mask++){const m=[0,1,2,3,4,5].filter(j=>mask&(1<<j));const c=C.change(b,m);assert.equal(I.has(c),true);assert.equal(C.change(c,m),b);}
}
assert.equal(I.get(C.change(data[23].bits,[0])).number,2);
assert.equal(I.get(C.relations(data[10].bits).reversed).number,12);
assert.equal(I.get(C.relations(data[0].bits).opposite).number,2);
assert.equal(I.get(C.relations(data[2].bits).nuclear).number,23);
assert.equal(data[0].yaoci[1].text.includes('見龍在田'),true);
assert.equal(data[3].guaci.includes('初筮告'),true);
console.log('PASS: 64 unique hexagrams, 384 lines, 4096 permutations, trigram composition and all relation invariants.');
