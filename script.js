const menuButton=document.querySelector('.menu-toggle');const navigation=document.querySelector('.primary-nav');menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));menuButton.setAttribute('aria-label',open?'Menu openen':'Menu sluiten');navigation.classList.toggle('open',!open)});navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Menu openen');navigation.classList.remove('open')}));document.querySelector('#year').textContent=new Date().getFullYear();document.querySelectorAll('.faq-list details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)document.querySelectorAll('.faq-list details').forEach(other=>{if(other!==detail)other.open=false})}));const signup=document.querySelector('#signup-form');
const feedback=document.querySelector('#form-feedback');
const submitButton=signup.querySelector('button[type="submit"]');
signup.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!signup.reportValidity())return;
  if(signup.querySelector('[name="_honey"]').value)return;
  const originalButtonText=submitButton.innerHTML;
  submitButton.disabled=true;
  submitButton.textContent='Verzenden…';
  feedback.textContent='Je aanmelding wordt veilig verzonden. Een moment geduld…';
  try{
    const response=await fetch('https://formsubmit.co/ajax/info@bendemen.nl',{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(Object.fromEntries(new FormData(signup).entries()))
    });
    const result=await response.json();
    if(!response.ok||result.success!==true&&result.success!=='true'){
      throw new Error(result.message||'De verzending is niet gelukt.');
    }
    feedback.textContent='Bedankt! Je aanmelding is verzonden. We nemen zo snel mogelijk contact met je op.';
    signup.reset();
  }catch(error){
    feedback.textContent='Verzenden is helaas niet gelukt. Controleer je internetverbinding en probeer het opnieuw. Blijft dit gebeuren? Mail dan rechtstreeks naar info@bendemen.nl.';
  }finally{
    submitButton.disabled=false;
    submitButton.innerHTML=originalButtonText;
  }
});

// Cookie notice: this site stores only the visitor's acknowledgement locally.
const cookieNotice=document.querySelector('#cookie-notice');
const cookieConfirm=document.querySelector('#cookie-confirm');
const cookieStorageKey='bendemen-city-soccer-cookie-notice-v1';
const openCookieNotice=()=>{cookieNotice.hidden=false;cookieConfirm.focus()};
const closeCookieNotice=()=>{try{localStorage.setItem(cookieStorageKey,'acknowledged')}catch(error){}cookieNotice.hidden=true};
try{if(localStorage.getItem(cookieStorageKey)!=='acknowledged')openCookieNotice()}catch(error){openCookieNotice()}
cookieConfirm.addEventListener('click',closeCookieNotice);
document.querySelector('[data-open-cookie-settings]').addEventListener('click',openCookieNotice);

// Clean section routes: use the browser's native element scrolling.
const sectionRoutes={main:'/main',home:'/',over:'/over',samen:'/samen',vragen:'/vragen',aanmelden:'/aanmelden'};
const routeTargets={'/':'home','/main':'main','/over':'over','/samen':'samen','/vragen':'vragen','/aanmelden':'aanmelden'};
function routeSection(path){
  const clean=path.replace(/\/+$/,'')||'/';
  return document.getElementById(routeTargets[clean]||'home');
}
function scrollToRoute(path){
  const target=routeSection(path);
  if(!target)return;
  target.scrollIntoView({behavior:'auto',block:'start'});
}
function restoreRoute(){
  scrollToRoute(location.pathname);
  requestAnimationFrame(()=>scrollToRoute(location.pathname));
  setTimeout(()=>scrollToRoute(location.pathname),300);
}
document.addEventListener('click',event=>{
  const link=event.target.closest?.('a[data-scroll-target]');
  if(!link)return;
  const section=link.getAttribute('data-scroll-target');
  const path=sectionRoutes[section];
  if(!path)return;
  event.preventDefault();
  if(location.pathname!==path)history.pushState({},'',path);
  const target=document.getElementById(section);
  if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
});
window.addEventListener('popstate',restoreRoute);
window.addEventListener('pageshow',restoreRoute);
window.addEventListener('load',restoreRoute);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',restoreRoute,{once:true});
else restoreRoute();
