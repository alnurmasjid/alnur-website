import {readForm,clearErrors,showErrors,localErrors} from './form-utils.js';
const form=document.querySelector('#quest-form');
const summary=document.querySelector('#form-errors');
const button=form.querySelector('button[type=submit]');
const connection=document.querySelector('#connection');
const retry=document.querySelector('#retry-config');
const success=document.querySelector('#registration-success');
let csrf='',attemptId=crypto.randomUUID(),busy=false;

async function configure(){
 button.disabled=true;connection.hidden=false;connection.textContent='Connecting to registration…';retry.hidden=true;
 try{
  const response=await fetch('/api/quest/config',{cache:'no-store'});
  if(!response.ok)throw Error();
  const config=await response.json();csrf=config.csrf;
  document.querySelector('#preview-banner').hidden=!config.preview;
  if(config.open){connection.hidden=true;button.disabled=false;return;}
  connection.textContent=config.state==='closed'
   ?'Initial registration has closed. Contact secretary@alnurmasjid.org about joining.'
   :config.state==='upcoming'
   ?'Registration has not opened yet. Please check back soon.'
   :'Registration is being prepared. Please check back or contact secretary@alnurmasjid.org.';
  if(config.state==='unavailable')retry.hidden=false;
 }catch{
  connection.textContent='We couldn’t connect. Your details have not been submitted.';
  retry.hidden=false;
 }
}
retry.addEventListener('click',configure);

form.addEventListener('submit',async event=>{
 event.preventDefault();if(busy||button.disabled)return;
 clearErrors(form,summary);
 const errors=localErrors(form);
 if(Object.keys(errors).length){showErrors(form,summary,'Please check these details.',errors);return;}
 busy=true;button.disabled=true;button.textContent='Saving registration…';
 try{
  const response=await fetch('/api/quest/register',{
   method:'POST',headers:{'Content-Type':'application/json','X-Quest-CSRF':csrf},
   body:JSON.stringify({...readForm(form),attemptId}),
  });
  const result=await response.json();
  if(!response.ok||!result.ok){showErrors(form,summary,result.error||'Registration was not saved. Please try again.',result.fields);return;}
  const value=readForm(form);
  success.querySelector('h2').textContent=result.alreadyRegistered?'Already registered.':'You’re on the list.';
  document.querySelector('#success-name').textContent=result.alreadyRegistered
   ?value.participantName+' already has a registration on file. Changes to contact details or chart settings have not been saved. Please contact secretary@alnurmasjid.org to make a correction.'
   :'Thanks for registering '+value.participantName+'.';
  document.querySelector('#success-reference').textContent=result.reference.slice(0,8).toUpperCase();
  form.hidden=true;document.querySelector('.quest-form-top').hidden=true;
  success.hidden=false;success.focus();form.reset();
 }catch{
  showErrors(form,summary,'We couldn’t confirm the save. Your details are still here. Try again; a retry will not create another registration.');
 }finally{
  busy=false;button.disabled=false;
  button.innerHTML='Register participant <span aria-hidden="true">↗</span>';
 }
});

document.querySelector('#register-another').addEventListener('click',()=>{
 attemptId=crypto.randomUUID();success.hidden=true;
 document.querySelector('.quest-form-top').hidden=false;form.hidden=false;
 clearErrors(form,summary);configure();document.querySelector('#participantName').focus();
});
configure();
