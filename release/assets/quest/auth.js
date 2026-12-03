import {$,api,message} from './common.js';
const registering=document.body.dataset.page==='register';let csrf='';
try{csrf=(await api('team/bootstrap')).csrf;}catch(e){message(e.message,'error');}
$('#auth-form').addEventListener('submit',async event=>{
 event.preventDefault();const form=event.currentTarget,button=form.querySelector('button[type=submit]');
 if(!form.reportValidity())return;
 const data=Object.fromEntries(new FormData(form));
 if(registering&&data.password!==data.confirmPassword){message('The two passwords do not match.','error');return;}
 button.disabled=true;message(registering?'Creating your local account…':'Signing in…');
 try{
  if(registering){await api('team/register',{method:'POST',data,csrf});message('Account created. You can now sign in.','success');form.reset();$('#created-link').hidden=false;}
  else{await api('team/login',{method:'POST',data,csrf});location.assign('/quest/team/');}
 }catch(e){message(e.message,'error');}finally{button.disabled=false;}
});
