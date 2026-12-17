/* Anonymous visit stats for rakeshbahardar.github.io/portfolio
   - no cookies, no names, no IP addresses; a random id lives in this browser only
   - skipped when the browser sends Do Not Track / Global Privacy Control
   - skipped for the owner (open the site once with ?notrack=1 to switch tracking off in your own browser)
   - if anything here fails, the portfolio keeps working */
(function(){
'use strict';
var URL_='https://rlghnramnokuxildvhtz.supabase.co/rest/v1/events';
var KEY='sb_publishable_A4ve0i4ISArqtEXTN-12fg_sfTe2VDK';
try{
  if(/[?&]notrack=1/.test(location.search))localStorage.setItem('rb-owner','1');
  if(/[?&]notrack=0/.test(location.search))localStorage.removeItem('rb-owner');
  if(localStorage.getItem('rb-owner')==='1')return;
}catch(e){}
if(location.hostname!=='rakeshbahardar.github.io')return;          // not on previews, localhost or the claude.ai copy
if(window.claude||navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl)return;

var rnd=function(){try{var a=new Uint8Array(9);crypto.getRandomValues(a);return Array.prototype.map.call(a,function(b){return('0'+b.toString(16)).slice(-2)}).join('')}catch(e){return String(Math.random()).slice(2,20)}};
var vid,ret=false,sid;
try{vid=localStorage.getItem('rb-vid');if(vid)ret=true;else{vid=rnd();localStorage.setItem('rb-vid',vid)}}catch(e){vid=rnd()}
try{sid=sessionStorage.getItem('rb-sid');var fresh=!sid;if(fresh){sid=rnd();sessionStorage.setItem('rb-sid',sid)}}catch(e){sid=rnd();fresh=true}

var q=[],sent=0,MAX=300,lastClickLabel='',sec={},sess=0,lastAct=Date.now(),modal=null;
var cut=function(s,n){return String(s||'').replace(/\s+/g,' ').trim().slice(0,n||70)};
function push(type,target,ms,meta){
  if(sent+q.length>=MAX)return;
  var e={vid:vid,sid:sid,type:type,target:target?cut(target,80):null,ms:Math.max(0,Math.min(3600000,Math.round(ms||0))),meta:meta||null};   // every row needs the same keys, or the batch is refused
  q.push(e);
}
function flush(){
  // turn the running counters into events, then send everything in one request
  for(var k in sec){if(sec[k]>=1000){push('view','section:'+k,sec[k]);}sec[k]=0}
  if(sess>=1000){push('dwell','session',sess);sess=0}
  if(modal&&modal.ms>=1000){push('dwell',modal.target,modal.ms);modal.ms=0}
  if(!q.length)return;
  var batch=q.splice(0,q.length);sent+=batch.length;
  try{fetch(URL_,{method:'POST',keepalive:true,headers:{'apikey':KEY,'Content-Type':'application/json','Prefer':'return=minimal'},body:JSON.stringify(batch)}).catch(function(){})}catch(e){}
}

/* the visit itself */
if(fresh){
  var ref='direct';
  try{var h=new URL(document.referrer).hostname.replace(/^www\./,'');if(h&&h!==location.hostname)ref=h}catch(e){}
  var utm=(/[?&]utm_source=([\w.-]{1,30})/.exec(location.search)||[])[1];if(utm)ref=utm.toLowerCase();
  var w=Math.min(screen.width||innerWidth,screen.height||innerHeight)||innerWidth;
  var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  push('visit','session',0,{ref:cut(ref,40),tz:cut(tz,40),lang:cut(navigator.language,10),dev:w<600?'mobile':(w<1000?'tablet':'desktop'),w:innerWidth,ret:ret});
}

/* attention: which section is under the middle of the screen, or which modal is open */
['pointermove','scroll','keydown','touchstart','click'].forEach(function(t){addEventListener(t,function(){lastAct=Date.now()},{passive:true,capture:true})});
function currentSection(){
  try{var el=document.elementFromPoint(innerWidth/2,innerHeight/2);var s=el&&el.closest('section');if(s)return s.id||(s.classList.contains('hero')?'hero':'other');if(scrollY<200)return 'hero'}catch(e){}
  return 'other';
}
setInterval(function(){
  if(document.hidden||Date.now()-lastAct>45000)return;
  sess+=1000;
  if(modal)modal.ms+=1000;else{var s=currentSection();sec[s]=(sec[s]||0)+1000}
},1000);
setInterval(flush,15000);
document.addEventListener('visibilitychange',function(){if(document.hidden)flush()});
addEventListener('pagehide',flush);

/* project, gallery and reel windows */
function watch(el,namer){
  if(!el)return;
  var was=false;
  new MutationObserver(function(){
    var open=el.classList.contains('open');
    if(open&&!was){was=true;setTimeout(function(){modal={target:namer(),ms:0}},200)}
    else if(!open&&was){was=false;if(modal&&modal.ms>=1000)push('dwell',modal.target,modal.ms);modal=null}
  }).observe(el,{attributes:true,attributeFilter:['class']});
}
watch(document.getElementById('modal'),function(){
  var bar=(document.getElementById('mBar')||{}).textContent||'',t=(document.getElementById('mTitle')||{}).textContent||'';
  return /sketch|photo/i.test(bar)&&!t?'gallery:'+bar:'project:'+(t||bar);
});
watch(document.getElementById('rmod'),function(){return 'reel:'+(lastClickLabel||'unknown')});

/* what gets clicked */
function labelOf(el){
  var a=el.getAttribute('aria-label')||'';
  if(!a){var h=el.querySelector&&el.querySelector('h3,h4,b,strong');a=h?h.textContent:el.textContent}
  return cut(a,60);
}
document.addEventListener('click',function(ev){
  try{
    var t=ev.target;if(!t||!t.closest)return;
    if(t.closest('#ed,.ed,.masc'))return;                      // not the owner editor, not the mascot
    var el=t.closest('a,button,[role=button],.card');if(!el)return;
    var s=el.closest('section'),where=s?(s.id||(s.classList.contains('hero')?'hero':'page')):'page',label=labelOf(el);
    if(!label)return;
    lastClickLabel=label;
    var href=el.getAttribute&&el.getAttribute('href')||'';
    if(el.id==='cvBtn'){push('download','CV',0);return}
    if(/^mailto:/.test(href)||el.id==='qMail'){push('enquiry','email',0);return}
    if(/^tel:/.test(href)){push('enquiry','phone',0);return}
    if(el.id==='qCopy'){push('enquiry','copied message',0);return}
    if(el.id==='mClose'||el.id==='rClose')return;
    push('click',where+': '+label,0);
  }catch(e){}
},true);
document.addEventListener('rb-enquiry-sent',function(){try{push('enquiry','form sent',0)}catch(e){}});
})();
