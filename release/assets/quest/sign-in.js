const status=document.querySelector('#sign-in-status'),loadButton=document.querySelector('#load-google-signin'),slot=document.querySelector('#google-signin');
let csrf='';
loadButton.addEventListener('click',async()=>{
 loadButton.disabled=true;status.textContent='Preparing secure sign-in…';
 try{
  const [a,b]=await Promise.all([fetch('/api/quest/config',{cache:'no-store'}),fetch('/api/quest/auth/config',{cache:'no-store'})]);
  const base=await a.json(),config=await b.json();if(!a.ok||!b.ok)throw Error(config.error||'Organizer sign-in is being configured.');csrf=base.csrf;
  const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;
  await new Promise((resolve,reject)=>{script.onload=resolve;script.onerror=reject;document.head.append(script);});
  window.google.accounts.id.initialize({client_id:config.clientId,nonce:config.nonce,auto_select:false,callback:async result=>{
   status.textContent='Checking organizer access…';
   try{const r=await fetch('/api/quest/auth/google',{method:'POST',headers:{'Content-Type':'application/json','X-Quest-CSRF':csrf},body:JSON.stringify({credential:result.credential})});const response=await r.json();status.dataset.issue=response.code||'';if(!r.ok||!response.ok)throw Error(response.error||'Sign-in could not be completed.');location.assign('/quest/manage/');}catch(error){status.textContent=error.message||'Sign-in failed. Reload and try again.';}
  }});
  window.google.accounts.id.renderButton(slot,{theme:'outline',size:'large',text:'continue_with',shape:'rectangular'});loadButton.hidden=true;status.textContent='Choose your approved Alnur organizer account.';
 }catch(error){status.textContent=error.message||'Could not load sign-in. Try again.';loadButton.disabled=false;}
});
