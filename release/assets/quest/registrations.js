import {$,el,api,formatTime} from './common.js';
import {readForm,showErrors,clearErrors,localErrors} from './form-utils.js';
export function createRegistrationDesk({csrf,user,onError}){
 const rows=$('#registration-rows'),search=$('#registration-search'),filter=$('#status-filter'),status=$('#desk-message'),dialog=$('#edit-dialog'),form=$('#edit-form'),errors=$('#edit-errors');
 let records=[],editing=null;
 const node=(tag,text,className)=>el(tag,className?{class:className}:{},text);
 function draw(){
  rows.replaceChildren();const query=search.value.trim().toLowerCase();
  const shown=records.filter(r=>(filter.value==='all'||r.status===filter.value)&&[r.participant_name,r.guardian_name,r.guardian_phone,r.guardian_email,r.id].join(' ').toLowerCase().includes(query));
  for(const r of shown){
   const tr=node('tr'),participant=node('td');participant.append(node('strong',r.participant_name),node('small','Age '+r.age+' · '+r.id.slice(0,8).toUpperCase()));
   const guardian=node('td');guardian.append(node('span','Parent / guardian','quest-cell-label'),node('strong',r.guardian_name),el('a',{href:'tel:'+r.guardian_phone},r.guardian_phone));
   guardian.append(r.guardian_email?el('a',{href:'mailto:'+r.guardian_email,class:'quest-cell-email'},r.guardian_email):node('small','Email: not recorded'));
   guardian.append(node('small',r.guardian_whatsapp===null?'WhatsApp: not recorded':r.guardian_whatsapp?'Phone is on WhatsApp':'Phone is not on WhatsApp'));
   const availability=node('td');availability.append(node('span','November 21','quest-cell-label'),node('span',r.trip_availability==='yes'?'Available':r.trip_availability==='no'?'Unavailable':'Unsure'));
   const chart=node('td');chart.append(node('span','Masjid chart','quest-cell-label'),node('span',r.name_display_policy==='full_name_v2'?'Full name + stars':r.display_consent?'First name + stars (earlier choice)':'Keep private (earlier choice)'));
   const action=node('td'),edit=el('button',{type:'button',class:'button small secondary','aria-label':'Edit '+r.participant_name},'Edit');edit.addEventListener('click',()=>openEdit(r));action.append(node('small',r.status==='active'?'Active':'Withdrawn'),edit);tr.append(participant,guardian,availability,chart,action);rows.append(tr);
  }
  $('#empty-list').hidden=shown.length>0;const active=records.filter(r=>r.status==='active');$('#registration-counts').replaceChildren(...[[active.length,'active'],[active.filter(r=>r.trip_availability==='yes').length,'available Nov 21'],[active.filter(r=>r.trip_availability==='unsure').length,'unsure']].map(([n,label])=>el('span',{},el('strong',{},n),label)));
  status.textContent=shown.length+' registration'+(shown.length===1?'':'s')+' shown.';
 }
 async function load(){
  status.textContent='Loading registrations…';
  try{const [result,history]=await Promise.all([api('team/registrations'),api('team/registrations/history')]);records=result.records;$('#organizer-identity').textContent='Signed in as '+user.username+'. Family contacts are visible to admins only.';draw();$('#registration-history').replaceChildren(...history.events.map(e=>el('p',{},el('strong',{},e.registration_id.slice(0,8).toUpperCase()),' · '+e.actor_email+' · '+formatTime(e.created_at)+' Eastern · '+e.action.replaceAll('_',' '))));}
  catch(e){records=[];rows.replaceChildren();$('#registration-counts').replaceChildren();$('#registration-history').replaceChildren();status.textContent=e.message;onError(e);}
 }
 function openEdit(record){
  editing=record;clearErrors(form,errors);
  for(const[name,value]of Object.entries({participantName:record.participant_name,age:String(record.age),guardianName:record.guardian_name,guardianPhone:record.guardian_phone,guardianEmail:record.guardian_email||'',guardianWhatsapp:record.guardian_whatsapp===null?'unknown':record.guardian_whatsapp?'yes':'no',tripAvailability:record.trip_availability,displayConsent:record.display_consent?'yes':'no',status:record.status}))form.elements.namedItem(name).value=value;
  const full=record.name_display_policy==='full_name_v2';form.querySelector('[data-legacy-chart]').hidden=full;$('#edit-chart-policy').textContent=full?'Full name + stars on the chart inside the masjid, under the program notice at signup. The separate online display decision is unchanged.':'This registration keeps its earlier chart choice. Do not convert it to full-name display. The separate online display decision is unchanged.';dialog.showModal();
 }
 $('#close-edit').addEventListener('click',()=>dialog.close());
 form.addEventListener('submit',async event=>{
  event.preventDefault();const issues=localErrors(form);if(Object.keys(issues).length){showErrors(form,errors,'Check the edited details.',issues);return;}
  const button=form.querySelector('[type=submit]');button.disabled=true;button.textContent='Saving changes…';
  try{await api('team/registrations/'+editing.id,{method:'PATCH',data:{...readForm(form),updatedAt:editing.updated_at},csrf});dialog.close();await load();}
  catch(e){showErrors(form,errors,e.message,e.fields);if(e.status===401)onError(e);}
  finally{button.disabled=false;button.textContent='Save changes';}
 });
 search.addEventListener('input',draw);filter.addEventListener('change',draw);$('#refresh-list').addEventListener('click',load);
 return {load};
}
