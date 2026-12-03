import {$,el,api,message,formatTime} from './common.js';
let me=null,csrf='',overview=null,entries=[],editing=null,pendingAction=null,saveReference=null,savePayload=null;
const form=$('#award-form');
function flagError(e){if(e.status===401){location.assign('/quest/team/sign-in/');return;}message(e.message,'error');}
function option(value,label){return el('option',{value},label);}
function taskLabel(code){return [...(overview?.tasks||[]),...(overview?.retiredTasks||[])].find(t=>t.code===code)?.label||'Previous activity';}
function friendly(action){return action.replaceAll('_',' ');}
function memberLabel(m){return m.name+(m.number?' · #'+String(m.number).padStart(2,'0'):'');}
async function load(){
 try{
  const result=await api('team/me');me=result.user;csrf=result.csrf;
  $('#signed-in').replaceChildren(el('span',{},me.username),el('small',{},me.role==='admin'?'Administrator':'Volunteer'));
  if(me.mustChange){$('#app-loading').hidden=true;$('#password-section').hidden=false;return;}
  overview=await api('team/overview');csrf=overview.csrf;$('#people-tab').hidden=me.role!=='admin';$('#registrations-tab').hidden=me.role!=='admin';
  const real=el('optgroup',{label:overview.realReadonly?'Real participants · read only in review':'Registered participants'}),demo=el('optgroup',{label:'Demo participants · practice only'});
  for(const [i,m] of overview.members.entries()){m.number=i+1;const o=option(m.id,memberLabel(m)+(m.demo?' [DEMO]':''));if(!m.demo&&overview.realReadonly)o.disabled=true;(m.demo?demo:real).append(o);$('#log-member').append(option(m.id,memberLabel(m)+(m.demo?' [DEMO]':'')));}
  $('#award-member').replaceChildren(real,...(demo.children.length?[demo]:[]));$('#award-member').value=overview.members.find(m=>m.demo)?.id||overview.members[0]?.id||'';
  $('#award-task').replaceChildren(...overview.tasks.map(t=>option(t.code,t.label+' · '+(t.code==='P1'?'1 / 2 / 3':t.points)+(t.points===1?' point':' points'))));
  for(const prayer of ['Fajr','Dhuhr / Jumuah','Asr','Maghrib','Isha'])$('#prayer-options').append(el('label',{},el('input',{type:'checkbox',name:'prayer',value:prayer}),prayer));
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());form.elements.completionDate.value=today<overview.start?overview.start:today>overview.end?overview.end:today;
  await refreshEntries();updateTask();$('#app-loading').hidden=true;$('#workspace').hidden=false;if(me.role==='admin'&&new URLSearchParams(location.search).get('view')==='registrations')chooseTab('registrations');
 }catch(e){$('#app-loading').hidden=true;flagError(e);}
}
async function refreshEntries(){entries=(await api('team/entries')).entries;renderSelected();}
function updateTask(){
 const task=[...overview.tasks,...(overview.retiredTasks||[])].find(t=>t.code===$('#award-task').value),code=task?.code;
 $('#prayer-field').hidden=code!=='P1';$('#referral-field').hidden=code!=='R1';
 const notes={P1:'Record the different prayers actually witnessed. The daily total rises to at most 3; it is never 1 + 2 + 3.',L1:'Each different approved full class or halaqah can earn 2 points. Name the session and share a checked takeaway. The same session counts once; all tasks share the 6-point daily cap.',L2:'A new agreed starting goal and a demonstrated outcome. Once per Monday–Sunday week.',C1:'Approved preparation and witnessed reminder delivery. Once per Monday–Sunday week, with genuinely new content.',Q1:'Previous task, closed to new awards. An admin may correct its historical record; existing points are preserved.',A1:'An authorized scheduled adhan slot, witnessed by an approved adult.',S1:'One complete useful small job, agreed and checked. Do not split one job into multiple awards.',S2:'A complete agreed event or masjid assignment, verified by its supervisor.',S3:'A substantial approved service project. A multi-day project earns its award once, when complete.',U1:'Agree on a useful new result before starting. Organizers may accept genuinely useful unplanned work after checking it. Record the approval and result; no repeated output.',W1:'A complete assigned welcome shift, checked by its adult supervisor.',F1:'One point for a completed approved fundraiser helper shift. No donation points and no second service award for the same work.',R1:'The new family directly names the referrer. One referrer per new signup, maximum 3 referral awards total. October 26–27 referrals credit on October 28; later referrals use the new signup day.',H1:'A specific useful family job checked by the registered parent. Direct parent confirmation is enough; record the job, actual date, parent and how they confirmed. No printed form is required.'};
 $('#task-explanation').replaceChildren(el('strong',{},task.label),el('p',{},notes[code]),el('a',{href:'/quest/tasks/#'+code,target:'_blank',rel:'noopener'},'Full task details and examples'));
 const selected=overview.members.find(m=>m.id===$('#award-member').value);
 $('#referral-member').replaceChildren(option('','Choose the new participant'),...overview.members.filter(m=>m.id!==selected?.id&&m.demo===selected?.demo).map(m=>option(m.id,memberLabel(m)+(m.demo?' [DEMO]':''))));
 renderSelected();
}
function renderSelected(){if(!overview)return;const m=overview.members.find(m=>m.id===$('#award-member').value);if(!m)return;const date=form.elements.completionDate.value,active=entries.filter(e=>e.member_id===m.id&&!e.voided),day=active.filter(e=>e.completion_date===date).reduce((n,e)=>n+e.credited_points,0),total=active.reduce((n,e)=>n+e.credited_points,0);$('#selected-summary').replaceChildren(el('h3',{},memberLabel(m)),el('p',{},total+' total points · '+day+' / 6 on '+date),el('p',{class:'hint'},m.demo?'Demo practice only. These points never appear on the real board.':overview.realReadonly?'Read-only real participant. The review build cannot award or correct this participant’s points.':'Record the actual completion date and required adult verification. Maximum six credited points each day.'));}
let registrationDesk=null;
async function loadRegistrations(){try{if(!registrationDesk)registrationDesk=(await import('./registrations.js')).createRegistrationDesk({csrf,user:me,onError:flagError});await registrationDesk.load();}catch(e){flagError(e);}}
function chooseTab(name){if(['people','registrations'].includes(name)&&me?.role!=='admin')return;for(const button of document.querySelectorAll('[data-tab]'))button.setAttribute('aria-selected',String(button.dataset.tab===name));for(const section of ['award','log','people','registrations'])$('#tab-'+section).hidden=section!==name;if(name==='log')loadLog();if(name==='people')loadPeople();if(name==='registrations')loadRegistrations();}
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>chooseTab(b.dataset.tab)));
$('#award-task').addEventListener('change',updateTask);$('#award-member').addEventListener('change',()=>{cancelEdit();updateTask();});form.elements.completionDate.addEventListener('change',renderSelected);
function cancelEdit(){editing=null;for(const o of [...$('#award-task').options])if(o.dataset.retired)o.remove();$('#award-heading').textContent='Record verified work.';$('#save-award').textContent='Save points';$('#correction-reason').hidden=true;form.elements.reason.required=false;$('#cancel-correction').hidden=true;saveReference=null;savePayload=null;}
$('#cancel-correction').addEventListener('click',()=>{form.reset();cancelEdit();updateTask();});
form.addEventListener('submit',async event=>{
 event.preventDefault();if(!form.reportValidity())return;
 const values=Object.fromEntries(new FormData(form));const data={memberId:values.memberId,task:values.task,completionDate:values.completionDate,description:values.description,verifier:values.verifier,proof:values.proof,prayers:[...form.querySelectorAll('input[name=prayer]:checked')].map(x=>x.value),referralMemberId:values.referralMemberId||null,verified:form.elements.verified.checked,distinctWork:form.elements.distinctWork.checked,...(editing?{expectedRevision:editing.revision,reason:values.reason}:{})};
 const fingerprint=JSON.stringify(data);if(!saveReference||fingerprint!==savePayload){saveReference=crypto.randomUUID();savePayload=fingerprint;}data.requestId=saveReference;
 $('#save-award').disabled=true;message('Saving verified activity…');
 try{
  const result=await api('team/entries'+(editing?'/'+editing.id:''),{method:editing?'PATCH':'POST',data,csrf});
  message('Saved '+result.entry.credited_points+' credited point'+(result.entry.credited_points===1?'':'s')+'. '+(result.capAdjusted?'The daily cap reduced the '+result.entry.normal_points+'-point task. ':'')+'Day total: '+result.dayTotal+' / 6. Challenge total: '+result.total+'.'+(result.qualified?' Qualification target reached.':''),'success');
  const member=form.elements.memberId.value,date=form.elements.completionDate.value,verifier=form.elements.verifier.value;form.reset();cancelEdit();form.elements.memberId.value=member;form.elements.completionDate.value=date;form.elements.verifier.value=verifier;updateTask();await refreshEntries();
 }catch(e){flagError(e);}finally{$('#save-award').disabled=false;}
});
async function loadLog(){try{const member=$('#log-member').value;const result=await api('team/entries'+(member?'?member='+encodeURIComponent(member):''));const history=await api('team/history'+(member?'?member='+encodeURIComponent(member):''));renderEntries(result.entries);renderHistory(history.events);}catch(e){flagError(e);}}
$('#log-member').addEventListener('change',loadLog);$('#refresh-log').addEventListener('click',loadLog);
function renderEntries(rows){
 $('#entry-list').replaceChildren();if(!rows.length){$('#entry-list').append(el('p',{class:'muted'},'No recorded activities yet.'));return;}
 for(const e of rows){const box=el('article',{class:'activity'+(e.voided?' voided':'')});
  const title=el('div',{},el('strong',{},e.member_name),e.is_demo?el('span',{class:'demo-badge'},'DEMO'):null,el('p',{},taskLabel(e.task)+' · '+e.completion_date),el('small',{},e.voided?'Removed; original history retained':e.credited_points+' credited / '+e.normal_points+' normal points'));
  box.append(el('div',{class:'activity-top'},title,el('strong',{},e.voided?'VOID':e.credited_points+' pts')),el('p',{},e.description),el('small',{},'Verified by '+e.verifier+' · Entered by '+e.entered_by+' · '+formatTime(e.created_at)+' Eastern'),el('pre',{},'Proof: '+e.proof));
  if(me.role==='admin'&&!e.voided){const edit=el('button',{class:'button small secondary',type:'button'},'Correct');edit.addEventListener('click',()=>editEntry(e));const remove=el('button',{class:'button small secondary',type:'button'},'Remove with reason');remove.addEventListener('click',()=>openAction({kind:'void',entry:e}));box.append(el('div',{class:'actions'},edit,remove));}
  $('#entry-list').append(box);
 }
}
function renderHistory(rows){
 $('#audit-list').replaceChildren();if(!rows.length){$('#audit-list').append(el('p',{class:'muted'},'No changes yet.'));return;}
 for(const e of rows){const box=el('article',{class:'audit-event'},el('h3',{},friendly(e.action)),el('p',{},e.actor_username+' · '+formatTime(e.created_at)+' Eastern'),e.member_name?el('p',{},memberLabel(overview.members.find(m=>m.id===e.member_id)||{name:e.member_name})+(e.is_demo?' [DEMO]':'')):null,el('p',{},e.reason||''));
  if(e.entry_id){let a,b;try{a=e.before_json?JSON.parse(e.before_json):null;b=e.after_json?JSON.parse(e.after_json):null;}catch{}box.append(el('pre',{},'Before: '+(a?taskLabel(a.task)+' / '+a.completion_date+' / '+a.credited_points+' credited'+(a.voided?' / removed':''):'No award')+'\nAfter: '+(b?taskLabel(b.task)+' / '+b.completion_date+' / '+b.credited_points+' credited'+(b.voided?' / removed':''):'No award')));}
  $('#audit-list').append(box);
 }
}
function editEntry(e){
 editing=e;chooseTab('award');if(!overview.tasks.some(t=>t.code===e.task)&&!$('#award-task').querySelector('option[value="'+e.task+'"]')){const legacy=(overview.retiredTasks||[]).find(t=>t.code===e.task);if(legacy){const o=option(legacy.code,legacy.label+' · historical award');o.dataset.retired='true';$('#award-task').append(o);}}form.elements.memberId.value=e.member_id;form.elements.task.value=e.task;updateTask();for(const [name,value]of Object.entries({completionDate:e.completion_date,description:e.description,verifier:e.verifier,proof:e.proof,referralMemberId:e.referral_member_id||''}))form.elements[name].value=value;
 for(const c of form.querySelectorAll('input[name=prayer]'))c.checked=JSON.parse(e.prayers).includes(c.value);
 form.elements.verified.checked=false;form.elements.distinctWork.checked=false;form.elements.reason.value='';form.elements.reason.required=true;$('#correction-reason').hidden=false;$('#cancel-correction').hidden=false;$('#award-heading').textContent='Correct recorded activity.';$('#save-award').textContent='Save correction';form.scrollIntoView({behavior:'smooth',block:'start'});renderSelected();
}
async function loadPeople(){
 try{const result=await api('team/people');$('#people-list').replaceChildren();$('#invite-list').replaceChildren();
  for(const u of result.users){const content=el('div',{},el('strong',{},u.username),el('p',{class:'hint'},u.role+' · '+u.status+(u.must_change?' · must change password':''))),actions=el('div',{class:'actions'});
   if(u.role==='volunteer'&&u.status==='active')for(const [kind,label]of [['reset-password','Reset password'],['revoke','Revoke access']]){const b=el('button',{type:'button',class:'button small secondary'},label);b.addEventListener('click',()=>openAction({kind,user:u}));actions.append(b);}
   $('#people-list').append(el('div',{class:'account-row'},content,actions));
  }
  for(const invite of result.invites){const content=el('div',{},el('strong',{},invite.label),el('p',{class:'hint'},invite.uses+' / '+invite.max_uses+' uses · '+(invite.revoked?'revoked':'expires '+formatTime(invite.expires_at))));const row=el('div',{class:'account-row'},content);if(!invite.revoked){const b=el('button',{type:'button',class:'button small secondary'},'Revoke code');b.addEventListener('click',()=>openAction({kind:'invite',invite}));row.append(b);}$('#invite-list').append(row);}
 }catch(e){flagError(e);}
}
function showSecret(label,value){const box=$('#secret-result');box.hidden=false;box.replaceChildren(el('strong',{},label),el('p',{},el('code',{},value)),el('p',{},'Shown only in this response. Copy it privately; it is not written to the activity history.'));box.scrollIntoView({block:'nearest'});}
$('#invite-form').addEventListener('submit',async event=>{event.preventDefault();const button=event.currentTarget.querySelector('button');button.disabled=true;try{const data=Object.fromEntries(new FormData(event.currentTarget));const r=await api('team/invites',{method:'POST',data,csrf});showSecret('New one-time volunteer code',r.code);await loadPeople();message('One-time volunteer code created.','success');}catch(e){flagError(e);}finally{button.disabled=false;}});
function openAction(action){pendingAction=action;const isVoid=action.kind==='void';$('#void-reason-label').hidden=!isVoid;$('#action-form').elements.reason.required=isVoid;$('#action-form').elements.reason.value='';$('#action-title').textContent=isVoid?'Remove this activity?':action.kind==='invite'?'Revoke this access code?':action.kind==='revoke'?'Revoke volunteer access?':'Reset volunteer password?';$('#action-description').textContent=isVoid?'The activity will stop counting, but its original record and your reason stay in history. The daily cap will be recalculated.':action.kind==='invite'?'This stops future signups using this code. It does not revoke existing team accounts.':action.kind==='revoke'?'Existing sessions will end immediately. This volunteer will no longer be able to sign in.':'Existing sessions will end immediately. A temporary password will be shown once, and the volunteer must replace it at next sign-in.';$('#action-dialog').showModal();}
$('#cancel-action').addEventListener('click',()=>{$('#action-dialog').close();pendingAction=null;});
$('#action-form').addEventListener('submit',async event=>{
 event.preventDefault();const a=pendingAction;if(!a||!event.currentTarget.reportValidity())return;$('#confirm-action').disabled=true;
 try{
  if(a.kind==='void'){await api('team/entries/'+a.entry.id,{method:'DELETE',data:{requestId:crypto.randomUUID(),expectedRevision:a.entry.revision,reason:event.currentTarget.elements.reason.value},csrf});await refreshEntries();await loadLog();message('Activity removed from the total; its history was preserved.','success');}
  else if(a.kind==='invite'){await api('team/invites/'+a.invite.id,{method:'DELETE',data:{},csrf});await loadPeople();message('Access code revoked. Existing accounts were not changed.','success');}
  else{const r=await api('team/people/'+a.user.id+'/'+a.kind,{method:'POST',data:{},csrf});if(r.temporaryPassword)showSecret('Temporary password for '+a.user.username,r.temporaryPassword);await loadPeople();message(a.kind==='revoke'?'Volunteer access revoked; sessions ended.':'Password reset; existing sessions ended.','success');}
  $('#action-dialog').close();pendingAction=null;
 }catch(e){flagError(e);}finally{$('#confirm-action').disabled=false;}
});
$('#sign-out').addEventListener('click',async()=>{try{await api('team/logout',{method:'POST',data:{},csrf});location.assign('/quest/team/sign-in/');}catch(e){flagError(e);}});
$('#change-password').addEventListener('click',()=>{$('#workspace').hidden=true;$('#password-section').hidden=false;$('#cancel-password').hidden=false;$('#password-intro').textContent='Choose a new password with at least 4 characters. Your other sessions will be signed out.';});
$('#cancel-password').addEventListener('click',()=>{$('#password-section').hidden=true;$('#workspace').hidden=false;});
$('#password-form').addEventListener('submit',async event=>{event.preventDefault();const data=Object.fromEntries(new FormData(event.currentTarget));if(data.newPassword!==data.confirmPassword){message('The new passwords do not match.','error');return;}const button=event.currentTarget.querySelector('button[type=submit]');button.disabled=true;try{await api('team/password',{method:'POST',data,csrf});location.reload();}catch(e){flagError(e);}finally{button.disabled=false;}});
await load();

let displayMembers=[];
async function loadDisplay(){if(me?.role!=='admin')return;displayMembers=(await api('team/display')).members;$('#display-member').replaceChildren(option('','Choose a participant'),...displayMembers.map((m,i)=>option(m.id,m.name+' · #'+String(i+1).padStart(2,'0'))));showDisplay();}
function showDisplay(){const m=displayMembers.find(m=>m.id===$('#display-member').value);$('#display-current').textContent=m?('Original masjid chart: '+(m.name_display_policy==='full_name_v2'?'full name under program notice':m.display_consent?'first name approved':'keep private')+'. Online: '+(m.choice==='named'?'first name + last initial approved':m.choice==='private'?'participant number chosen':'no online decision recorded; participant number only')+'.'):'';}
$('#display-member').addEventListener('change',showDisplay);
$('#display-form').addEventListener('submit',async event=>{event.preventDefault();const f=event.currentTarget;if(!f.reportValidity())return;const b=f.querySelector('button');b.disabled=true;try{await api('team/display/'+f.elements.member.value,{method:'PATCH',data:{choice:f.elements.choice.value,evidence:f.elements.evidence.value,confirmed:f.elements.confirmed.checked},csrf});f.reset();await loadDisplay();message('Parent online-display decision recorded. Original chart choices are unchanged.','success');}catch(e){flagError(e);}finally{b.disabled=false;}});
document.querySelector('[data-tab="people"]').addEventListener('click',()=>loadDisplay().catch(flagError));
