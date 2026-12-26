// Original line illustrations for the Noël card collection.
const group=(body,attrs='')=>'<g '+attrs+'>'+body+'</g>';
const path=(d,attrs='')=>'<path d="'+d+'" '+attrs+'/>';
const circle=(x,y,r,attrs='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+attrs+'/>';
const n=v=>Math.round(v*10)/10;

export function sparkle(x,y,r=10){
 return group(path('M0 '+(-r)+' Q1 -1 '+r+' 0 Q1 1 0 '+r+' Q-1 1 '+(-r)+' 0 Q-1 -1 0 '+(-r)+'Z')+
  path('M0 '+(-r*.63)+'V'+(r*.63)+' M'+(-r*.63)+' 0H'+(r*.63),'opacity=".55"'),
  'transform="translate('+x+' '+y+')"');
}
export function flake(x,y,r=15){
 let s='';
 for(let i=0;i<6;i++)s+=path('M0 0V'+(-r)+' M0 '+(-r*.58)+' l'+(-r*.26)+' '+(-r*.24)+' M0 '+(-r*.58)+' l'+(r*.26)+' '+(-r*.24),
  'transform="rotate('+(i*60)+')"');
 return group(s,'transform="translate('+x+' '+y+')" stroke-width="1.2"');
}
function gift(){
 let s='';
 // Lid, sides and the slightly offset edges of the paper.
 s+=path('M64 155 289 126 440 164 208 206Z','fill="@P@"');
 s+=path('M64 155v140l144 54V206Z','fill="@P@"');
 s+=path('M208 206v143l232-47V164Z','fill="@P@"');
 s+=path('M70 169v121l132 50 M215 211v130l218-44 M70 155l139 44 224-37','opacity=".55"');
 s+=path('M57 145 284 114 447 154 211 195Z','fill="@P@"');
 s+=path('M57 145v19l154 51 236-42v-19 M211 195v20','fill="@P@"');
 s+=path('M63 149l148 44 230-40 M64 160l142 48 M217 209l222-40','opacity=".55"');
 // Two broad ribbon bands wrap continuously over the lid and box.
 s+=path('M140 134 291 175 291 333 269 338 269 179 118 137 M291 175l23-4 0 157-23 5','fill="@P@"');
 s+=path('M120 137 269 179 M274 184v147 M308 177v146','opacity=".55"');
 s+=path('M188 127 348 169 348 319 369 315 369 165 211 124 M188 127 99 150v21l22 7v-21l89-32','fill="@P@"');
 s+=path('M101 150l87-22 M124 158l81-31 M354 174v139','opacity=".55"');
 // The bow is drawn in overlapping fine curves.
 s+=path('M249 126C226 102 164 91 159 53c-5-35 29-47 57-24 23 19 32 58 33 97Z','fill="@P@"');
 s+=path('M246 121c-20-30-48-63-72-78 6 28 30 55 72 78 M164 52c2-27 27-36 47-21','opacity=".65"');
 s+=path('M250 127c19-31 53-73 88-81 28-7 49 6 45 26-6 29-76 45-133 55Z','fill="@P@"');
 s+=path('M255 123c30-25 79-46 116-53-15 23-65 40-116 53 M343 49c24-6 38 5 38 18','opacity=".65"');
 s+=path('M248 128c-19-15-50-29-68-17-20 14-8 28 14 26 19-1 37-6 54-9Z','fill="@P@"');
 s+=path('M242 129c-20-7-44-12-63-6 M250 130c-21 17-28 43-19 66 5 13 17 25 33 34-11-18-16-33-13-50 3-17 9-33 9-45Z','fill="@P@"');
 s+=path('M251 131c15 19 28 46 55 52 14 3 29 0 39-5-17 0-31-4-42-13-13-10-22-25-43-38Z','fill="@P@"');
 s+=path('M244 140c-12 28-12 53 7 76 M265 138c18 24 34 38 62 41','opacity=".55"');
 s+=path('M240 121q8-8 17-2l6 9q-10 7-20 1Z','fill="@P@"');
 return group(s,'stroke-width="1.9"');
}
function tree(){
 let s=path('M235 300v37h30v-37 M214 336q36-11 72 0l8 14q-44 13-88 0Z','fill="@P@"');
 s+=path('M209 342q41 10 82 0','opacity=".6"');
 for(let k=7;k>=0;k--){
  const y=35+k*32,w=24+k*19,base=y+55;
  let d='M250 '+n(y-16)+' Q'+n(250-w*.36)+' '+n(y+15)+' '+n(250-w)+' '+n(base-8);
  for(let j=0;j<6;j++){
   const x=250-w+(w*2)*(j+1)/6;
   const yy=base+(j<3?3:-2);
   d+=' Q'+n(x-w/6)+' '+n(yy+12)+' '+n(x)+' '+n(yy-3);
  }
  d+=' Q'+n(250+w*.38)+' '+n(y+15)+' 250 '+n(y-16)+'Z';
  s+=path(d,'fill="@P@" stroke-width="1.65"');
  for(const side of [-1,1]){
   for(let b=1;b<=4;b++){
    const end=250+side*w*b/4,ey=base-4-(4-b)*4;
    const start=250+side*w*(b-1)/6,sy=y+8+b*2;
    s+=path('M'+n(start)+' '+n(sy)+' Q'+n((start+end)/2)+' '+n(ey-5)+' '+n(end)+' '+n(ey),'opacity=".82" stroke-width="1.1"');
    for(let q=1;q<5;q++){
     const t=q/5,x=start+(end-start)*t,py=sy+(ey-sy)*t;
     s+=path('M'+n(x)+' '+n(py)+' l'+n(side*(4+k*.45))+' '+n(-6-k*.4)+
      ' M'+n(x)+' '+n(py)+' l'+n(side*(5+k*.45))+' '+n(3+k*.25),'opacity=".65" stroke-width=".85"');
    }
   }
  }
 }
 for(let j=0;j<17;j++){
  const y=83+j*14.5,w=(y-35)*.45,x=250+Math.sin(j*2.4)*w;
  s+=circle(n(x),n(y),3.9,'fill="@P@" stroke-width="1.4"')+path('M'+n(x)+' '+n(y-4)+'v-3','stroke-width="1"');
 }
 s+=sparkle(250,17,14);
 return group(s,'stroke-width="1.5"');
}
function santa(){
 let s='';
 // Hat, face, curls and beard in a vintage engraved style.
 s+=path('M163 125c9-44 47-81 96-91 43-9 70 9 85 38 9 17 12 37 21 49l-23 10c-14-20-26-38-42-44-27 16-47 27-80 35Z','fill="@P@"');
 s+=path('M194 106c24-30 53-52 86-59 28-6 48 5 61 24 M299 85c18-6 30-2 39 12','opacity=".7"');
 s+=circle(365,131,15,'fill="@P@"')+path('M353 127q11-13 23 2m-20 8q8 6 17 0','opacity=".6"');
 s+=path('M157 119q78-30 162 3l-3 25q-85-29-163 0Z','fill="@P@"');
 s+=path('M160 126q77-27 153 2 M158 140q80-25 155 1','opacity=".6"');
 s+=path('M172 145c-7 28-2 61 16 80 15 18 35 27 55 27 26 0 51-17 65-44 8-16 11-38 7-61q-73-27-143-2Z','fill="@P@"');
 s+=path('M170 159c-17-12-23 12-11 24q6 7 17 4 M315 157c17-9 21 13 9 25q-4 5-12 5','fill="@P@"');
 s+=path('M183 156q17-13 34-2 M262 152q17-13 33 1 M188 164q13-8 26 0 M264 163q13-8 26 0','stroke-width="2"');
 s+=circle(202,165,2,'fill="@I@"')+circle(276,164,2,'fill="@I@"');
 s+=path('M234 159q-2 13-8 22c-5 11 11 18 23 10 7-5 6-10 1-14','fill="@P@"');
 s+=path('M174 184c-11 16-5 30 5 38-3 18 7 32 20 39 2 22 19 43 42 59 25-17 44-33 50-54 18-9 27-25 24-42 11-12 12-30-1-42-12 25-29 33-44 33l-30-7-31 6c-15 0-25-11-35-30Z','fill="@P@"');
 s+=path('M236 197c-12-12-24-12-36 1-8 8-18 13-28 8 8 17 28 20 43 10 10-6 17-12 23-14 10 6 17 14 31 18 17 5 34-2 41-18-13 7-25 2-35-8-12-11-27-10-39 3Z','fill="@P@"');
 s+=path('M222 226q17 9 34-1 M187 225q0 22 17 29 M202 229q-1 31 19 53 M216 237q-2 30 18 62 M236 241q-6 41 6 68 M251 242q3 34-5 60 M266 234q6 28-10 54 M280 226q7 23-9 42 M298 215q3 20-11 32','opacity=".75"');
 s+=path('M191 254c-23 8-48 22-61 44l-16 42h253l-15-42c-10-22-36-35-61-44 M152 300l-13 40 M329 300l15 40','fill="@P@"');
 s+=path('M202 270q-10 20-24 32l18 10-9 28 M280 271q12 20 25 31l-18 10 10 28 M218 304q20 12 44 0 M239 316v24','opacity=".7"');
 return group(s,'stroke-width="1.8"');
}
function constellation(){
 let s=path('M98 222Q157 109 251 78Q342 107 403 224 M125 249Q251 191 378 250','opacity=".4" stroke-dasharray="3 6"');
 const points=[[98,222,13],[145,157,19],[197,111,12],[251,78,29],[310,113,13],[365,165,20],[403,224,13],[180,238,11],[251,203,18],[320,238,11]];
 for(const [x,y,r] of points)s+=sparkle(x,y,r);
 s+=path('M98 222 145 157 197 111 251 78 310 113 365 165 403 224','opacity=".5" stroke-width="1"');
 return s;
}
export function renderArt(hero,paper,ink){
 let art=hero==='gift'?gift():hero==='tree'?tree():hero==='santa'?santa():hero==='snow'?
  flake(250,178,115)+flake(105,95,32)+flake(393,245,40)+sparkle(384,78,18):constellation();
 return group(art,'fill="none" stroke="@I@" stroke-linecap="round" stroke-linejoin="round"')
  .replaceAll('@P@',paper).replaceAll('@I@',ink);
}

