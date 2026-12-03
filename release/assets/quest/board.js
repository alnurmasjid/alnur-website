import {$,el,api,formatTime} from './common.js';

let previous='';
let openedFrom=null;
let latestData=null;
const dialog=$('#star-detail');
const formatDay=value=>new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',month:'long',day:'numeric',year:'numeric'}).format(new Date(value+'T12:00:00Z'));

function starIcon(value,key){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.classList.add('star-symbol');
 const ns=svg.namespaceURI,defs=document.createElementNS(ns,'defs'),gradient=document.createElementNS(ns,'linearGradient');
 const gradientId='star-metal-'+key;
 gradient.setAttribute('id',gradientId);gradient.setAttribute('x1','0');gradient.setAttribute('y1','0');gradient.setAttribute('x2','1');gradient.setAttribute('y2','1');
 const palette=[[],['#ffffff','#a4ddff','#f8fdff','#167cbe'],['#ffffff','#d1e1ec','#ffffff','#647f98'],['#fffbd0','#f9cc51','#fff7b6','#ad761a']][value];
 [0,38,49,100].forEach((offset,i)=>{const stop=document.createElementNS(ns,'stop');stop.setAttribute('offset',offset+'%');stop.setAttribute('stop-color',palette[i]);gradient.append(stop);});
 defs.append(gradient);svg.append(defs);
 const shape=document.createElementNS(svg.namespaceURI,'path');
 shape.setAttribute('d','M12 2.3 15 8.4 21.7 9.4 16.8 14.1 18 20.8 12 17.6 6 20.8 7.2 14.1 2.3 9.4 9 8.4Z');
 shape.setAttribute('fill','url(#'+gradientId+')');shape.setAttribute('stroke','currentColor');shape.setAttribute('stroke-width','.8');
 const glint=document.createElementNS(ns,'path');glint.classList.add('star-icon-glint');glint.setAttribute('d','M17 2 18.2 5.8 22 7 18.2 8.2 17 12 15.8 8.2 12 7 15.8 5.8Z');glint.setAttribute('fill','#fff');
 svg.append(shape,glint);return svg;
}

function showStar(participant,detail,button){
 openedFrom=button;
 $('#star-detail-title').textContent=detail.activity||detail.task+' — specific activity not recorded';
 $('#star-detail-participant').textContent=participant.name;
 $('#star-detail-date').textContent=formatDay(detail.date);
 $('#star-detail-points').textContent=detail.points+' '+(detail.points===1?'point':'points');
 const prayers=$('#star-detail-prayers');prayers.hidden=!detail.prayers?.length;prayers.textContent=detail.prayers?.join(' · ')||'';
 dialog.showModal();
}

dialog.addEventListener('close',()=>{
 const restore=openedFrom;openedFrom=null;
 if(latestData)paint(latestData);
 if(restore?.isConnected)restore.focus();
 else if(restore){const replacement=[...document.querySelectorAll('.star')].find(b=>b.getAttribute('aria-label')===restore.getAttribute('aria-label'));(replacement||$('#refresh-board')).focus();}
});

function displayStars(participant){
 return participant.stars.flatMap((value,index)=>{
  const detail=participant.starDetails?.[index];
  if(detail?.task!=='Prayer Peaks'||detail.points!==value||![1,2,3].includes(value)||!/^\d{4}-\d{2}-\d{2}$/.test(detail.date))return [{value,detail}];
  // A daily prayer entry enforces the cap; every credited prayer gets its own badge.
  const prayers=[...new Set((detail.prayers||[]).filter(p=>['Fajr','Dhuhr / Jumuah','Asr','Maghrib','Isha'].includes(p)))];
  return Array.from({length:value},(_,creditIndex)=>{
   const prayer=prayers[creditIndex];
   return {value:1,detail:{...detail,points:1,prayers:prayer?[prayer]:[],activity:prayer?'Prayed '+prayer+' in congregation at the masjid.':null}};
  });
 });
}

function makeStar(participant,value,index,detail){
 const usable=detail&&detail.points===value&&/^\d{4}-\d{2}-\d{2}$/.test(detail.date);
 const label=participant.name+': '+value+' '+(value===1?'point':'points')+(usable?' — '+(detail.activity||detail.task+' (specific activity not recorded)')+', '+formatDay(detail.date):' — refresh to load task details');
 const button=el('button',{class:'star','data-value':value,type:'button','aria-label':label,'aria-haspopup':'dialog','aria-controls':'star-detail'},starIcon(value,participant.key+'-'+index),el('span',{'aria-hidden':'true'},value));
 if(usable)button.addEventListener('click',()=>showStar(participant,detail,button));
 else button.disabled=true;
 return button;
}

function paint(data){
 latestData=data;
 // Keep focus in the native modal; apply any refreshed rows when it closes.
 if(dialog.open)return;
 const participants=[...data.participants].sort((a,b)=>b.points-a.points||a.number-b.number);
 const signature=JSON.stringify(participants);$('#board-updated').textContent='Updated '+formatTime(data.updatedAt)+' Eastern';
 $('#roster-status').textContent=data.roster.status==='current'?'New registrations refresh automatically.':data.roster.status==='saved-snapshot'?'Review roster checked '+formatTime(data.roster.snapshotAt)+' Eastern. Local review signups appear automatically.':'Roster refresh is temporarily unavailable; showing the last saved registrations.';
 if(signature===previous)return;previous=signature;
 $('#participant-count').textContent=participants.length;$('#qualified-count').textContent=participants.filter(p=>p.qualified).length;$('#board-rows').replaceChildren();
 let shineIndex=0;
 for(const p of participants){
  const shown=displayStars(p);
  const stars=shown.length?shown.map(({value,detail},i)=>{const star=makeStar(p,value,i,detail);star.setAttribute('data-shine',shineIndex++%11);return star;}):el('span',{class:'zero-stars'},'No stars yet');
  $('#board-rows').append(el('div',{class:'board-row',role:'row'},el('div',{class:'board-name',role:'cell'},el('strong',{},p.name),el('span',{class:'board-number'},'Participant '+String(p.number).padStart(2,'0'))),el('div',{class:'board-stars',role:'cell'},stars),el('div',{class:'board-points',role:'cell','aria-label':p.points+' points'},p.points),el('div',{class:'qualified '+(p.qualified?'yes':''),role:'cell'},p.qualified?'Qualified':p.points+' / 30')));
 }
 if(!participants.length)$('#board-rows').append(el('p',{},'No active registrations to display yet.'));
}
async function refresh(){try{paint(await api('board'));$('#board-error').hidden=true;}catch{const error=$('#board-error');error.hidden=false;error.textContent='The board could not refresh. Please try again shortly.';}}
$('#refresh-board').addEventListener('click',refresh);await refresh();setInterval(()=>{if(!document.hidden)refresh();},30000);
