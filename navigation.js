const toggle=document.querySelector('header button'), nav=document.querySelector('nav');
function changeMenu(open){
 nav.classList.toggle('open',open);
 toggle.setAttribute('aria-expanded',String(open));
}
toggle.addEventListener('click',()=>changeMenu(!nav.classList.contains('open')));
document.addEventListener('keydown',event=>{
 if(event.key==='Escape' && nav.classList.contains('open')){changeMenu(false);toggle.focus()}
});
document.addEventListener('click',event=>{if(!toggle.contains(event.target))changeMenu(false)});
