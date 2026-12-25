(()=>{
"use strict";
const letter=document.currentScript.dataset.build;
const label=({A:'Unity 6.3',B:'Babylon + Havok',C:'Three + Rapier'})[letter];
const options=new URLSearchParams(location.search);
const canvas=document.querySelector('#unity-canvas');
const style=document.createElement('style');style.textContent=`
.g911{font:500 13px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums;color:#f5f8fa;position:fixed;z-index:90;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.g911[hidden],.g911 [hidden]{display:none!important}.g911 button{color:inherit;font:inherit;font-weight:650;cursor:pointer;min-height:42px;border-radius:10px;border:1px solid #ffffff36;background:#182530d9;padding:0 15px;touch-action:manipulation}.g911 button:active{transform:scale(.97)}
#compare911{top:50%;transform:translateY(-46%);left:max(12px,env(safe-area-inset-left));width:min(172px,25vw);border-radius:14px;background:#0a141bf2;box-shadow:0 4px 24px #0005;padding:11px 12px;border:1px solid #ffffff22}
#compare911 header{display:flex;gap:9px;align-items:center;margin-bottom:10px;font-weight:670}#compare911 header strong{font:750 16px/28px system-ui;color:#142930;background:#94ead3;border-radius:7px;width:28px;text-align:center;letter-spacing:0}
#compare911 header small,.g911 small{display:block;color:#aab8bf;font-size:10px;text-transform:uppercase;letter-spacing:.13em}
#compare911 button{width:100%;font-size:13px;border-color:#94ead357;color:#b5ffed;background:#204037}
#read911{top:calc(env(safe-area-inset-top) + 4px);left:50%;transform:translateX(-50%);white-space:nowrap;pointer-events:none;background:#07131dd9;padding:4px 9px;border-radius:6px;color:#eaefef;font:550 clamp(9px,1.26vw,13px)/1.2 ui-monospace,monospace}
#live911{bottom:max(5px,env(safe-area-inset-bottom));right:max(10px,env(safe-area-inset-right));display:flex;align-items:center;gap:10px;border-radius:10px;background:#0a141bf2;padding:4px 6px 4px 12px}#live911 button{min-width:42px;padding:0 10px}
#progress911{position:fixed;height:3px;background:#87f4d0;left:0;bottom:0;transform-origin:left center;width:100vw}
#results911{inset:0;display:grid;place-items:center;background:#060c13cd;overflow:auto;touch-action:pan-y;padding:10px max(16px,env(safe-area-inset-right)) 10px max(16px,env(safe-area-inset-left))}#results911 section{max-width:560px;width:100%;background:#101d26;border-radius:16px;border:1px solid #ffffff2a;padding:clamp(13px,3.8vh,26px);box-shadow:0 30px 60px #0006}
#results911 header{display:flex;justify-content:space-between;align-items:center}#results911 h2{margin:8px 0 2px;letter-spacing:-.03em;font-size:clamp(21px,5vh,28px)}#results911 p{color:#c5d0d5;margin:6px 0 12px;font-size:clamp(11px,3vh,14px)}
#grid911{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:12px 0;border-block:1px solid #ffffff21}#grid911 b{font-size:clamp(18px,4.7vh,26px);font-weight:550;letter-spacing:-.035em;color:#a4f6df}#results911 footer{display:flex;gap:9px;margin-top:8px}#results911 footer button:first-child{color:#0e2725;background:#9debd5}#results911 footer button{font-size:13px}#results911 textarea{width:100%;background:#0d1921;color:white}

#compare911 button+button{margin-top:5px;color:#d4dfeb;background:#22303b;border-color:#94bad540;font-weight:550;min-height:36px;font-size:12px}
#shield911{inset:0;touch-action:none;z-index:87}
#results911 section{max-width:615px}
#results911 nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0}
#results911 a{display:block;color:#cadde4;text-decoration:none;padding:7px 10px;background:#1a2934;border-radius:8px;font-size:12px;border:1px solid #ffffff0f;font-variant-numeric:tabular-nums}
#results911 a[aria-current]{background:#16322e;border-color:#8dedcb6b;color:#b1fae1}
#results911 nav span{display:block;font-size:11px;opacity:.86;margin-top:3px}
#results911 small{line-height:1.26}
#results911 footer button{flex-grow:1;padding:0 6px}
@media(max-height:390px){#results911 section{padding:10px 16px}#grid911{padding:6px 0}#compare911{padding:8px}#results911 h2{margin:4px 0}#results911 p{margin:4px 0 7px}#results911 nav{margin:7px 0}}
@media(max-width:775px){#compare911{width:min(150px,25vw);padding:8px}#compare911 header{margin-bottom:5px}#compare911 button{padding:0 8px}#compare911 header div{font-size:11px}}
@media(max-width:520px){#grid911{grid-template-columns:1fr 1fr}#results911 nav{grid-template-columns:1fr}#results911 nav span{display:inline;padding-left:9px}}

@media(max-height:345px){#results911 section{padding:10px}#grid911{padding:5px 0}#compare911{zoom:.88;width:min(165px,26vw)}}
`;
document.head.appendChild(style);
function card(tag,html){let el=document.createElement('div');el.className='g911';el.id=tag+'911';el.innerHTML=html;el.hidden=true;document.body.appendChild(el);for(const n of ['touchstart','touchend','mousedown','mouseup','pointerdown','pointerup','click'])el.addEventListener(n,e=>e.stopPropagation());return el}
const shield=card('shield','');
const panel=card('compare','<header><strong>'+letter+'</strong><div><small>G37 · 9.11</small>'+label+'</div></header><button id="run911">Сравнить · 90 с</button><button id="long911">Долгий · 21 мин</button>');
const read=card('read','');
const live=card('live','<span></span><button aria-label="Остановить тест">×</button><div id="progress911"></div>');
const result=card('results','<section><header><small>Garage 37 · V9.11-'+letter+' / '+label+'</small><small id="meta911"></small></header><h2></h2><p></p><div id="grid911"></div><p id="context911"></p><nav aria-label="Последние результаты на этом устройстве"></nav><footer><button>В меню</button><button>Повторить</button><button>Скопировать</button></footer></section>');
const now=()=>performance.now();const fmt=(x,n=1)=>Number(x).toFixed(n).replace('.',',');
const percentile=(v,p)=>v[Math.max(0,Math.ceil(p*v.length)-1)]||0;
let state=-1,q=1,last=0,slot=0,nextStamp=0,cmd=0,tick=-1,phase=0,history=new Float32Array(240),filled=0;
let first=0,begin=0,prev=0,raw=[],samples=[],faults=[],lastWave=-1,events=[0,0,0,0],previousQ=-1;
let runNow=options.get('bench')==='1',beginAt=11925;
let bootTime=0,passes=1,rounds=[],totals=[],duration=0,loops=0;
const observe=new MutationObserver(()=>{if(document.documentElement.dataset.unity==='ready'){bootTime=now();observe.disconnect()}});
observe.observe(document.documentElement,{attributes:true,attributeFilter:['data-unity']});
let wakeToken=0,screenLock=null;
function releaseScreen(){
 wakeToken++;const hold=screenLock;screenLock=null;meter.wake='off';
 if(hold)hold.release().catch(()=>{});
}
async function requestScreen(){
 if(document.hidden||!navigator.wakeLock?.request||navigator.maxTouchPoints<1){meter.wake='unavailable';return}
 const token=++wakeToken;
 try{
  const hold=await navigator.wakeLock.request('screen');
  if(token!==wakeToken||document.hidden||!phase||phase===3){await hold.release();return}
  screenLock=hold;meter.wake='on';
  hold.addEventListener('release',()=>{if(screenLock===hold){screenLock=null;meter.wake='unavailable'}},{once:true});
 }catch{if(token===wakeToken)meter.wake='unavailable'}
}
window.addEventListener('pagehide',releaseScreen);
const dataKey='garage911.'+letter+'.last';
function flag(x){if(phase&&phase<3&&!faults.includes(x))faults.push(x)}
function displaySeries(box,stats){
 box.replaceChildren();const peers=[];
 for(const x of ['A','B','C']){
  const a=document.createElement('a'),caption=document.createElement('span'),path=new URL('../9.11-'+x.toLowerCase()+'/',location.href);
  if(options.has('pixels'))path.searchParams.set('pixels',options.get('pixels'));
  a.href=path.href;a.textContent=x+' · '+({A:'Unity',B:'Babylon',C:'Three.js'})[x];
  if(x===letter)a.setAttribute('aria-current','page');
  let saved=null;try{saved=x===letter?stats:JSON.parse(localStorage.getItem('garage911.'+x+'.last'+(passes>1?'.long':'')))}catch{}
  let valid=saved?.valid&&saved?.series===passes&&saved?.version==='9.11';
  caption.textContent=!valid?x===letter?'Нет результата':'Открыть тест ↗':saved.buffer?.join('×')!==stats.buffer.join('×')||saved.quality!==stats.quality?'Другой экран или Q':fmt(saved.fps)+' FPS · P95 '+fmt(saved.p95);
  if(valid&&x!==letter&&saved.buffer?.join('×')===stats.buffer.join('×')&&saved.quality===stats.quality)peers.push(x+' · '+fmt(saved.fps)+' FPS · P95 '+fmt(saved.p95)+' · P99 '+fmt(saved.p99)+' · пик '+fmt(saved.peak)+' · >50 '+saved.slow50+' · >100 '+saved.slow100);
  a.appendChild(caption);box.appendChild(a)
 }
 return peers.length&&stats.valid?'\nПоследние на этом экране и Q'+stats.quality+'\n'+peers.join('\n'):'';
}
function nextRound(){
 raw=[];meter.raw=raw;prev=begin=0;lastWave=-1;nextStamp=0;tick=-1;filled=slot=0;samples=[];meter.phase=phase=1
}
const done=(t,w,k,h,n,d)=>{
 const span=begin?now()-begin:0,roundEnd=raw.slice().sort((a,b)=>a-b);
 rounds.push({fps:span?raw.length*1000/span:0,p95:percentile(roundEnd,.95),p99:percentile(roundEnd,.99),slow50:raw.filter(x=>x>50).length,ms:span,peak:roundEnd.at(-1)||0,steps:t,ok:d===1,intervals:raw.length,heap:performance.memory?.usedJSHeapSize||null});
 duration+=span;loops++;for(const frameMs of raw)totals.push(frameMs);
 if(d===1&&!faults.length&&loops<passes){
  live.querySelector('span').textContent='Круг '+(loops+1)+' / '+passes+' · подготовка';
  nextRound();cmd=3;return
 }
 shield.hidden=false;
 releaseScreen();meter.phase=3;
 phase=3;live.hidden=panel.hidden=read.hidden=true;
 const sorted=totals.slice().sort((a,b)=>a-b),ms=Math.max(1,duration);
 const stats={build:letter,engine:label,version:'9.11',series:passes,rounds,tick:t,kills:k,hp:h,wave:w,valid:d===1&&!faults.length,verified:d===1,faults,elapsed:+ms.toFixed(1),frames:totals.length,fps:totals.length*1000/ms,p50:percentile(sorted,.5),p95:percentile(sorted,.95),p99:percentile(sorted,.99),peak:sorted.at(-1)||0,slow50:totals.filter(x=>x>50).length,slow100:totals.filter(x=>x>100).length,buffer:[canvas.width,canvas.height],quality:q+1,readyMs:Math.round(bootTime||first),samples,events,loss:meter.loss};
 meter.result=stats;
 if(stats.valid)try{localStorage.setItem(dataKey+(passes>1?'.long':''),JSON.stringify(stats))}catch{}
 const peers=displaySeries(result.querySelector('nav'),stats);
 const trend=passes>1?' · круги '+loops+'/'+passes+' · P95 '+fmt(rounds[0].p95)+' → '+fmt(rounds.at(-1).p95)+' мс':'';
 const conclusion=stats.valid?'OK':faults.join(', ')||'расхождение';
 const txt=letter+' · '+label+' · '+stats.buffer.join('×')+' Q'+(q+1)+' · '+fmt(ms/1000)+' с · '+fmt(stats.fps)+' FPS · P50/95/99 '+[stats.p50,stats.p95,stats.p99].map(x=>fmt(x)).join('/')+' мс · пик '+fmt(stats.peak)+' · >50 '+stats.slow50+' · >100 '+stats.slow100+' · '+k+' / '+h+' HP · '+t+' · '+conclusion+trend+' · до меню '+fmt(stats.readyMs/1000)+' с'+peers;
 result.querySelector('h2').textContent=stats.valid?(passes===1?'Тест завершён':'Длительный тест завершён'):d===-1?'Проверить прохождение':'Тест прерван';
 result.querySelector('p').textContent='Волна '+w+'  ·  '+k+' убийств  ·  '+h+' HP  ·  '+fmt(ms/1000)+' с  ·  '+(passes>1?trend.substring(3):t+' шагов');
 result.querySelector('#meta911').textContent=stats.buffer.join('×')+'  Q'+(q+1);
 result.querySelector('#grid911').innerHTML=[['Кадров/с',fmt(stats.fps)],['P95, мс',fmt(stats.p95)],['P99, мс',fmt(stats.p99)],['Дольше 50 мс',stats.slow50]].map(([a,b])=>'<div><small>'+a+'</small><b>'+b+'</b></div>').join('');
 result.querySelector('#context911').textContent='Пик '+fmt(stats.peak)+' мс  ·  Паузы >100 мс  '+stats.slow100+'  ·  До меню '+fmt(stats.readyMs/1000)+' с'+(faults.length?'  ·  '+faults.join(', '):'');
 const buttons=result.querySelectorAll('button');const reset=b=>{const u=new URL(location);if(b&&passes>1)u.searchParams.set('rounds',passes);else u.searchParams.delete('rounds');if(b)u.searchParams.set('bench',1);else u.searchParams.delete('bench');if(u.href===location.href)location.reload();else location.replace(u.href)};
 buttons[0].onclick=()=>reset(false);buttons[1].onclick=()=>reset(true);buttons[2].onclick=async()=>{try{await navigator.clipboard.writeText(txt);buttons[2].textContent='Скопировано'}catch{let t=document.createElement('textarea');t.value=txt;result.firstChild.appendChild(t);t.select()}};
 result.hidden=false;console.log('G37 COMPLETE',JSON.stringify(stats))
};
function request(n=1){if(phase||state!==0)return;passes=n;loops=duration=0;totals=[];rounds=[];faults=[];events=[0,0,0,0];nextRound();cmd=1;requestScreen();shield.hidden=false;live.querySelector('span').textContent='Подготовка…';panel.hidden=true;live.hidden=false;canvas.focus({preventScroll:true});window.g911sound?.()}
panel.querySelector('#run911').onclick=()=>request();panel.querySelector('#long911').onclick=()=>request(14);
live.querySelector('button').onclick=()=>{releaseScreen();cmd=2;meter.phase=phase=0;live.hidden=shield.hidden=true;prev=0;raw=[];faults=[];samples=[];events=[0,0,0,0];lastWave=-1;begin=0;tick=-1;nextStamp=0;canvas.focus({preventScroll:true})};
const meter=window.g911={loss:0, state:-1,phase:0,raw,step(t,w,k,h,n,d){
 tick=t;this.tick=t;this.phase=phase;this.wave=w;this.kills=k;this.hp=h;this.actors=n;
 if(d&&phase!==3){done(t,w,k,h,n,d);return 0}
 if(phase===1&&t>=beginAt&&state===6){phase=2;prev=begin=now();previousQ=q;this.actualSize=[canvas.width,canvas.height];}
 if(phase===2&&w!==lastWave){samples.push([t,w,k,h,n]);lastWave=w}
 const a=cmd;cmd=0;return a
}};
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){flag('вкладка скрыта');releaseScreen()}});
canvas.addEventListener('webglcontextlost',()=>{meter.loss++;flag('контекст WebGL потерян');if(phase===1||phase===2)done(tick,meter.wave,meter.kills,meter.hp,meter.actors,-2)});
canvas.garageMeasure=(s,quality,clock,e)=>{
 const t=now();if(!first)first=t;
 const dt=last?t-last:0;last=t;
 if(state!==s){filled=slot=0;nextStamp=0}
 state=s;q=quality;meter.state=s;meter.quality=q+1;meter.story=clock;
 if(phase===2&&s===7){flag('пауза');done(tick,meter.wave,meter.kills,meter.hp,meter.actors,-2);return}
 if(phase===2&&faults.length&&innerHeight>innerWidth){done(tick,meter.wave,meter.kills,meter.hp,meter.actors,-2);return}
 if(phase===2&&prev){
  const v=t-prev;raw.push(v);for(let i=0;i<4;i++)if(e&(1<<i))events[i]=Math.max(events[i],v);prev=t;
  if(s!==6)flag('пауза');if(previousQ!==quality)flag('изменилось качество');if(canvas.width!==meter.actualSize[0]||canvas.height!==meter.actualSize[1])flag('поворот экрана');
 }
 if(dt>0){history[slot]=dt;slot=(slot+1)%240;filled=Math.min(240,filled+1)}
 if(t>=nextStamp){
  nextStamp=t+300;
  panel.hidden=!bootTime||phase!==0||s!==0||innerHeight>innerWidth;
  const lab=s>=100,big=innerWidth/innerHeight>=2.12;
  read.style.top=lab?(big?'calc(24vh + env(safe-area-inset-top))':'calc(34vh + env(safe-area-inset-top))'):s===5?'calc(13vh + env(safe-area-inset-top))':'calc(4px + env(safe-area-inset-top))';
  read.style.left=lab?'auto':'50%';read.style.right=lab?'max(10px,env(safe-area-inset-right))':'auto';read.style.transform=lab?'none':'translateX(-50%)';
  read.hidden=phase===3||innerHeight>innerWidth||(!phase&&s===0&&options.get('perf')!=='1');
  if(runNow&&s===0&&bootTime&&t-bootTime>650&&innerWidth>innerHeight){runNow=false;request(Math.min(14,Math.max(1,parseInt(options.get('rounds'),10)||1)))}
  if(!read.hidden){
   const b=history.slice(0,filled).sort();const sum=b.reduce((x,y)=>x+y,0);
   read.textContent=letter+'  '+(sum?Math.round(filled*1000/sum):'—')+' FPS  ·  P95 '+fmt(percentile(b,.95))+' мс  ·  '+canvas.width+'×'+canvas.height+'  Q'+(q+1);
  }
  if(phase===1||phase===2){
   live.querySelector('span').textContent=(passes>1?(loops+1)+'/'+passes+' · ':'')+(phase===1?'Подготовка…':'Волна '+meter.wave+' · '+Math.max(0,Math.ceil((17325-tick)/60))+' с');
   live.querySelector('#progress911').style.transform='scaleX('+Math.min(1,(loops+Math.max(0,(tick-beginAt)/5400))/passes)+')';
  }
 }
};
// These pages contain only the player and its overlay. Sample browser vsync once, service the whole queue at the selected cadence.
const frame=window.requestAnimationFrame.bind(window),queue=new Map();let ticket=0,pending=false,next=0,prior=0;
function dispatch(t){
 pending=false;
 const rate=state<0?0:phase===3?5:(!phase&&(state===0||state===7||state===8))?30:60;
 if(prior!==rate){prior=rate;next=0}
 if(rate===0||t+.45>=next){
  const period=1000/(rate||60);
  next=t>=next+period?t+period:next+period;
  const batch=Array.from(queue.keys());
  for(const id of batch){let cb=queue.get(id);queue.delete(id);if(cb)try{cb(t)}catch(e){setTimeout(()=>{throw e})}}
 }
 if(queue.size&&!pending){pending=true;frame(dispatch)}
}
window.requestAnimationFrame=cb=>{queue.set(++ticket,cb);if(!pending){pending=true;frame(dispatch)}return ticket};
window.cancelAnimationFrame=id=>{queue.delete(id)};
})();
