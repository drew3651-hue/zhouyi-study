/* Line order is bottom-to-top: 1 = yang, 0 = yin. Pure functions, also usable in Node tests. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.YiCore=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const trigrams=[{name:'乾',ko:'건',symbol:'☰',bits:'111',nature:'하늘',meaning:'강건함'},{name:'兌',ko:'태',symbol:'☱',bits:'110',nature:'못',meaning:'기쁨'},{name:'離',ko:'리',symbol:'☲',bits:'101',nature:'불',meaning:'밝음'},{name:'震',ko:'진',symbol:'☳',bits:'100',nature:'우레',meaning:'움직임'},{name:'巽',ko:'손',symbol:'☴',bits:'011',nature:'바람',meaning:'스며듦'},{name:'坎',ko:'감',symbol:'☵',bits:'010',nature:'물',meaning:'위험'},{name:'艮',ko:'간',symbol:'☶',bits:'001',nature:'산',meaning:'멈춤'},{name:'坤',ko:'곤',symbol:'☷',bits:'000',nature:'땅',meaning:'수용'}];
function valid(bits){if(!/^[01]{6}$/.test(bits))throw new Error('6개의 음양효가 필요합니다.');return bits}
function change(bits,moving=[]){valid(bits);const set=new Set(moving);if([...set].some(i=>!Number.isInteger(i)||i<0||i>5))throw new Error('효의 위치는 0~5');return [...bits].map((b,i)=>set.has(i)?(b==='1'?'0':'1'):b).join('')}
function relations(bits,moving=[]){valid(bits);return {base:bits,changed:change(bits,moving),nuclear:bits.slice(1,4)+bits.slice(2,5),opposite:change(bits,[0,1,2,3,4,5]),reversed:[...bits].reverse().join('')}}
function compose(lower,upper){return valid(lower+upper)}
function index(data){let map=new Map(data.map(x=>[valid(x.bits),x]));if(map.size!==64||data.length!==64)throw new Error('64괘 데이터 불완전');return map}
function positions(bits){return [...valid(bits)].map((v,i)=>({i,position:i===0?'초':i===5?'상':String(i+1),type:v==='1'?'양':'음',central:i===1||i===4,correct:(i%2===0)===(v==='1')}))}
function dayNumber(d=new Date()){const utc=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());return ((Math.floor(utc/86400000)%64)+64)%64+1}
return{trigrams,change,relations,compose,index,positions,dayNumber};
});
