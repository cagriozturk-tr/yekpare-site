function chooseDeal(i){document.querySelectorAll('#crm-ornek .choices button')[i].click()}
function pick(btn,j){
const box=btn.parentElement;
Array.from(box.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===j));
Array.from(box.nextElementSibling.children).forEach((d,k)=>d.hidden=k!==j)
}

if(document.querySelector(".film")){const film=document.querySelector('.film video'),playButton=document.querySelector('.startfilm');
playButton.onclick=()=>{film.controls=true;playButton.hidden=true;film.play().catch(()=>{playButton.hidden=false})}
film.onended=()=>{playButton.hidden=false;film.controls=false;film.currentTime=0}
}
const launch=document.getElementById('launch'),demoFrame=document.getElementById('salonDemo');

if(launch)launch.onclick=()=>{
 demoFrame.hidden=!demoFrame.hidden;
 if(!demoFrame.hasAttribute('src'))demoFrame.src='/ornek-salon.html'+(innerWidth<760?'#mobil':'');
 launch.setAttribute('aria-expanded',!demoFrame.hidden);
 launch.textContent=demoFrame.hidden?'Salonu başlat →':'Demoyu kapat ×';
 if(!demoFrame.hidden)demoFrame.scrollIntoView({block:'center'});
}
