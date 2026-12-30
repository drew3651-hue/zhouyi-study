const assert=require('node:assert/strict');
const C=require('./core.js'), hex=require('./data/hexagrams.json'), story=require('./data/story-scenes.json');
assert.equal(story.length,64);
assert.equal(new Set(story.map(x=>x.story.title)).size,64);
for(const [i,v] of story.entries()){
 const h=hex[i];
 assert.equal(v.number,h.number);assert.equal(v.bits,h.bits);assert.equal(v.nameFull,h.name_full);
 for(const field of ['fullReading','scene','interpretation'])assert.ok(v[field]?.length>=3);
 for(const field of ['title','genre','book','passage','source','body','connection'])assert.ok(v.story[field]?.length>3);
 assert.equal(new URL(v.story.source).hostname,'zh.wikisource.org');
 assert.equal(C.trigrams.find(t=>t.bits===v.bits.slice(3)).name,h.trigrams.upper);
 assert.equal(C.trigrams.find(t=>t.bits===v.bits.slice(0,3)).name,h.trigrams.lower);
}
assert.equal(story[17].fullReading,'산풍고');assert.equal(story[17].bits.slice(3),C.trigrams.find(t=>t.name==='艮').bits);assert.equal(story[17].bits.slice(0,3),C.trigrams.find(t=>t.name==='巽').bits);
assert.ok(story[17].scene.includes('산 아래에 바람'));assert.ok(story[17].story.title.includes('편작'));
for(const n of [28,46,48,50,53])assert.ok(story[n-1].interpretation.includes('나무'));
console.log('PASS: 64 unique stories, required content fields, 64 scene/name/upper/lower pair checks and wood symbolism checks.');
