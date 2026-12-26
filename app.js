import {renderArt,sparkle,flake} from './art.js';

const $=id=>document.getElementById(id);
const templates=[
 {id:'parcel',name:'Ribbon Parcel',paper:'#681b26',ink:'#d7b572',hero:'gift',decor:['gift','stars']},
 {id:'fir',name:'Evergreen',paper:'#173e36',ink:'#e1c68b',hero:'tree',decor:['tree','snow','stars']},
 {id:'santa',name:'Santa’s Letter',paper:'#172b48',ink:'#e4c58b',hero:'santa',decor:['santa','stars','snow']}
];
const palettes=[
 {name:'Cranberry gold',paper:'#681b26',ink:'#d7b572'},
 {name:'Forest gold',paper:'#173e36',ink:'#e1c68b'},
 {name:'Midnight gold',paper:'#172b48',ink:'#e4c58b'},
 {name:'Rose champagne',paper:'#8a3946',ink:'#f2d3aa'},
 {name:'Ivory ink',paper:'#f2e4c9',ink:'#75343b'}
];
const motifs=[
 {id:'gift',name:'Parcel',icon:'gift'},{id:'tree',name:'Tree',icon:'tree'},
 {id:'stars',name:'Stars',icon:'spark'},{id:'snow',name:'Snowflakes',icon:'snow'},
 {id:'santa',name:'Santa',icon:'santa'}
];
const key='noel-card-studio-v1';
const initial=()=>({template:'parcel',paper:templates[0].paper,ink:templates[0].ink,
 opening:'MERRY',title:'Christmas',closing:'AND A HAPPY NEW YEAR',
 message:'May your days be merry and bright.',signature:'With love',
 decor:[...templates[0].decor]});
const validColor=c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c);
function load(){
 try{
  const s=JSON.parse(localStorage.getItem(key)),d=initial();
  if(!s||!templates.some(t=>t.id===s.template))return d;
  for(const k of ['paper','ink'])if(validColor(s[k]))d[k]=s[k];
  for(const [k,max] of Object.entries({opening:22,title:24,closing:28,message:110,signature:30}))
   if(typeof s[k]==='string')d[k]=s[k].slice(0,max);
  d.template=s.template;
  if(Array.isArray(s.decor))d.decor=motifs.filter(m=>s.decor.includes(m.id)).map(m=>m.id);
  return d;
 }catch{return initial()}
}
let state=load(),previous=null,shimmer=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const measure=document.createElement('canvas').getContext('2d');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon=id=>'<svg aria-hidden="true"><use href="#i-'+id+'"/></svg>';
const mix=(hex,target,amount)=>{
 const a=hex.slice(1).match(/../g).map(v=>parseInt(v,16));
 const b=target.slice(1).match(/../g).map(v=>parseInt(v,16));
 return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*amount).toString(16).padStart(2,'0')).join('');
};
function textWidth(s,font){measure.font=font;return measure.measureText(s).width}
function fit(s,font,size,max){
 let n=size;while(n>28&&textWidth(s,n+'px '+font)>max)n-=2;
 return n;
}
function wrap(s,font,max){
 const lines=[];let line='';
 for(const word of s.trim().split(/\s+/).filter(Boolean)){
  if(textWidth((line?line+' ':'')+word,font)<=max){line+=(line?' ':'')+word;continue}
  if(line){lines.push(line);line=''}
  let part='';
  for(const c of word){
   if(part&&textWidth(part+c,font)>max){lines.push(part);part=''}
   part+=c;
  }
  line=part;
 }
 if(line)lines.push(line);return lines;
}
function layout(){
 const titleSize=fit(state.title,'NoelScript',130,510);
 const signSize=fit(state.signature,'NoelScript',46,420);
 const messageFont='italic 23px Georgia';
 let lines=wrap(state.message,messageFont,490);
 let msgSize=23;
 while(lines.length>3&&msgSize>17){msgSize--;lines=wrap(state.message,'italic '+msgSize+'px Georgia',490)}
 return {titleSize,signSize,lines:lines.slice(0,3),msgSize};
}
function corner(x,y,rot){
 return '<g transform="translate('+x+' '+y+') rotate('+rot+')" fill="none" stroke-width="1.2">'+
 '<path d="M0 25V0h25 M4 19V4h15 M0 12q12 0 12-12 M6 12q6 0 6-6"/>'+
 '<path d="m17 0 3 3-3 3-3-3Z" fill="currentColor" stroke="none"/></g>';
}
function frame(){
 return '<g stroke="currentColor" color="var(--card-ink)" fill="none" opacity=".62">'+
 '<rect x="23" y="23" width="554" height="794" rx="1" stroke-width="1"/>'+
 '<rect x="30" y="30" width="540" height="780" rx="1" stroke-width=".6" opacity=".6"/>'+
 corner(36,36,0)+corner(564,36,90)+corner(564,804,180)+corner(36,804,270)+'</g>';
}
// Standalone ornaments used around the central illustration.
function accents(ink){
 let s='';
 if(state.decor.includes('stars')){
  for(const [x,y,r] of [[75,300,13],[523,304,17],[90,525,10],[510,568,12],[122,352,5],[473,367,6],[465,636,5],[104,624,6]])
   s+=sparkle(x,y,r);
 }
 if(state.decor.includes('snow')){
  for(const [x,y,r] of [[70,377,15],[529,427,14],[103,598,11],[496,626,12]])s+=flake(x,y,r);
 }
 return '<g fill="none" stroke="'+ink+'" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity=".85">'+s+'</g>';
}
function illustration(){
 const preferred=templates.find(t=>t.id===state.template).hero;
 const subjects=['gift','tree','santa'].filter(x=>state.decor.includes(x));
 const hero=subjects.includes(preferred)?preferred:subjects[0]||
  (state.decor.includes('snow')?'snow':state.decor.includes('stars')?'stars':null);
 let s='';
 if(hero){
  s='<g transform="translate(50 286)">'+renderArt(hero,state.paper,state.ink)+'</g>';
  if(subjects.length>1){
   const others=subjects.filter(x=>x!==hero);
   others.forEach((id,i)=>{
    const x=i?439:42;
    s+='<g transform="translate('+x+' 312) scale(.23)" opacity=".92">'+renderArt(id,state.paper,state.ink)+'</g>';
   });
  }
 }
 return s+accents(state.ink);
}
function artSvg(){
 const light=mix(state.paper,'#ffffff',.09),dark=mix(state.paper,'#100508',.18);
 return '<defs><linearGradient id="paper-gradient" x1="0" y1="0" x2="1" y2="1">'+
 '<stop stop-color="'+light+'"/><stop offset=".52" stop-color="'+state.paper+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient>'+
 '<pattern id="paper-grain" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="1" cy="2" r=".55" fill="'+state.ink+'" opacity=".12"/><circle cx="6" cy="6" r=".4" fill="'+state.ink+'" opacity=".08"/></pattern></defs>'+
 '<rect width="600" height="840" fill="url(#paper-gradient)"/><rect width="600" height="840" fill="url(#paper-grain)"/>'+
 frame().replaceAll('var(--card-ink)',state.ink)+
 '<g fill="none" stroke="'+state.ink+'" stroke-width="1.2" opacity=".85" transform="translate(300 61)">'+
 '<path d="M0-13 12 0 0 13-12 0Z M0-8 7 0 0 8-7 0Z M0-5V5M-5 0H5"/></g>'+
 illustration()+
 '<g stroke="'+state.ink+'" stroke-width="1" fill="none" opacity=".65"><path d="M230 670h53m34 0h53"/><path d="m300 664 6 6-6 6-6-6Z"/></g>';
}
function label(text,y,size,family,attrs=''){
 return '<text x="300" y="'+y+'" text-anchor="middle" font-family="'+family+'" font-size="'+size+'" '+attrs+'>'+esc(text)+'</text>';
}
function textSvg(l){
 return '<g fill="'+state.ink+'">'+
 label(state.opening.toUpperCase(),110,15,'Arial','letter-spacing="6"')+
 label(state.title,210,l.titleSize,'NoelScript')+
 label(state.closing.toUpperCase(),249,12,'Arial','letter-spacing="3.7"')+
 l.lines.map((s,i)=>label(s,710+i*(l.msgSize+4),l.msgSize,'Georgia','font-style="italic"')).join('')+
 label(state.signature,795,l.signSize,'NoelScript')+'</g>';
}
function renderCard(){
 const l=layout();
 $('card').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 840" role="img" aria-label="'+esc(state.title+' greeting card')+'">'+artSvg()+textSvg(l)+'</svg>';
}
function thumb(t){
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">'+
 '<rect width="180" height="130" fill="'+t.paper+'"/><rect x="5" y="5" width="170" height="120" fill="none" stroke="'+t.ink+'" stroke-width=".7" opacity=".6"/>'+
 '<text x="90" y="30" font-family="NoelScript" font-size="25" text-anchor="middle" fill="'+t.ink+'">Christmas</text>'+
 '<g transform="translate(26 35) scale(.255)">'+renderArt(t.hero,t.paper,t.ink)+'</g></svg>';
}
function buildControls(){
 $('templates').innerHTML=templates.map(t=>'<button type="button" class="template" data-template="'+t.id+'" aria-pressed="false"><span class="thumb">'+thumb(t)+'</span>'+esc(t.name)+'</button>').join('');
 $('palettes').innerHTML=palettes.map((p,i)=>'<button type="button" class="palette" data-palette="'+i+'" aria-label="'+p.name+'" title="'+p.name+'" style="--p:'+p.paper+';--i:'+p.ink+'" aria-pressed="false"><span></span></button>').join('');
 $('decorations').innerHTML=motifs.map(m=>'<button type="button" class="decoration" data-decor="'+m.id+'" aria-pressed="false">'+icon(m.icon)+m.name+'</button>').join('');
 document.querySelectorAll('[data-template]').forEach(b=>b.onclick=()=>{
  const t=templates.find(x=>x.id===b.dataset.template);
  Object.assign(state,{template:t.id,paper:t.paper,ink:t.ink,decor:[...t.decor]});
  update('Template selected');
 });
 document.querySelectorAll('[data-palette]').forEach(b=>b.onclick=()=>{
  const p=palettes[Number(b.dataset.palette)];state.paper=p.paper;state.ink=p.ink;update('Colour palette selected');
 });
 document.querySelectorAll('[data-decor]').forEach(b=>b.onclick=()=>{
  const id=b.dataset.decor;
  state.decor=state.decor.includes(id)?state.decor.filter(x=>x!==id):[...state.decor,id];
  update('Decorations updated');
 });
}
function sync(){
 for(const k of ['paper','ink','opening','title','closing','message','signature'])if($(k).value!==state[k])$(k).value=state[k];
 document.querySelectorAll('[data-template]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.template===state.template)));
 document.querySelectorAll('[data-palette]').forEach(b=>{
  const p=palettes[Number(b.dataset.palette)];
  b.setAttribute('aria-pressed',String(p.paper===state.paper&&p.ink===state.ink));
 });
 document.querySelectorAll('[data-decor]').forEach(b=>b.setAttribute('aria-pressed',String(state.decor.includes(b.dataset.decor))));
}
function status(message,undo=false){
 const el=$('status');el.textContent=message;
 if(undo){
  const b=document.createElement('button');b.type='button';b.className='undo-reset';b.textContent='Undo reset';
  b.onclick=()=>{if(previous){state=previous;previous=null;update('Card restored')}};
  el.append(' ',b);
 }
}
function update(message,undo=false){
 sync();renderCard();
 try{localStorage.setItem(key,JSON.stringify(state));status(message||'Changes are saved on this device.',undo)}
 catch{status('Local saving is unavailable in this browser.')}
}
for(const k of ['paper','ink','opening','title','closing','message','signature']){
 $(k).addEventListener('input',()=>{state[k]=$(k).value;update('Changes saved on this device.')});
}
$('reset').onclick=()=>{previous=JSON.parse(JSON.stringify(state));state=initial();update('Card reset.',true)};
function setMotion(){
 $('card').classList.toggle('shimmer',shimmer);
 $('motion').setAttribute('aria-pressed',String(shimmer));
 $('motion').querySelector('span').textContent=shimmer?'Shimmer on':'Shimmer off';
}
$('motion').onclick=()=>{shimmer=!shimmer;setMotion()};
$('help').onclick=()=>$('guide').showModal();
$('close-guide').onclick=()=>$('guide').close();
function tracked(ctx,text,y,font,spacing){
 ctx.font=font;const widths=[...text].map(c=>ctx.measureText(c).width);
 let x=300-(widths.reduce((a,b)=>a+b,0)+Math.max(0,widths.length-1)*spacing)/2;
 ctx.textAlign='left';[...text].forEach((c,i)=>{ctx.fillText(c,x,y);x+=widths[i]+spacing});
}
async function download(){
 const btn=$('download');btn.disabled=true;status('Preparing your card…');
 let url;
 try{
  await document.fonts.load('130px NoelScript');await document.fonts.ready;
  const l=layout();
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="600" height="840" viewBox="0 0 600 840">'+artSvg()+'</svg>';
  url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
  const img=new Image();img.src=url;await img.decode();
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1680;
  const ctx=canvas.getContext('2d');ctx.scale(2,2);ctx.drawImage(img,0,0,600,840);ctx.fillStyle=state.ink;
  tracked(ctx,state.opening.toUpperCase(),110,'15px Arial',6);
  ctx.textAlign='center';ctx.font=l.titleSize+'px NoelScript';ctx.fillText(state.title,300,210);
  tracked(ctx,state.closing.toUpperCase(),249,'12px Arial',3.7);
  ctx.textAlign='center';ctx.font='italic '+l.msgSize+'px Georgia';
  l.lines.forEach((s,i)=>ctx.fillText(s,300,710+i*(l.msgSize+4)));
  ctx.font=l.signSize+'px NoelScript';ctx.fillText(state.signature,300,795);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!blob)throw Error('Image export failed');
  const link=document.createElement('a'),href=URL.createObjectURL(blob);
  link.href=href;link.download='Noel-Christmas-Card.png';link.click();
  setTimeout(()=>URL.revokeObjectURL(href),1000);status('Your Christmas card has been downloaded.');
 }catch{status('The card could not be downloaded. Please try again.')}
 finally{if(url)URL.revokeObjectURL(url);btn.disabled=false}
}
$('download').onclick=download;
buildControls();setMotion();update();
document.fonts.load('130px NoelScript').then(()=>{renderCard()}).catch(()=>{});

