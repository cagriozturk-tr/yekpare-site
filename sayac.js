/* Ziyaret sayımı (0079, D-008): kişi kaydı yok (IP, çerez, kimlik tutulmaz); yalnız gün + sayfa + olay + kaynak başına bir sayı, kendi veritabanımızda.
   Ziyaret, sekme oturumunda sayfa başına bir kez sayılır. İletişim tıklamaları sayfa adına kanal eklenerek ayrılır (ör. ihracat.whatsapp).
   28.12.2026'dan önceki "index" kayıtları Randevu sayfasına aittir; ana sayfa "ana-sayfa" adıyla sayılır. */
(function(){
if(location.hostname!=='yekpare.co')return;
/* Botlar (Meta reklam incelemesi meta-externalads vb.) sayılmaz. */
if(/bot|crawl|spider|externalads|externalhit|headless|lighthouse/i.test(navigator.userAgent||''))return;
var API='https://vvrsmicxkakfoprihorp.supabase.co/rest/v1/rpc/site_olay',A='sb_publishable_Tdrenv1t7daOEJEUpsHXzg_zGshYREZ';
var sayfa=location.pathname.replace(/index\.html$|\.html$/,'').replace(/^\/+|\/+$/g,'').replace(/\//g,'-')||'ana-sayfa',v=null;
try{
 /* Kaynak: önce bağlantıdaki etiket, yoksa LinkedIn'den gelen ziyaret; aynı sekmede sonraki sayfalara taşınır. */
 var p=new URLSearchParams(location.search),s=p.get('utm_source'),u=navigator.userAgent||'';
 if(s==='instagram'||s==='facebook')s=/Instagram/.test(u)?'instagram':/FBAN|FBAV|FB_IAB/.test(u)?'facebook':s;
 if(!s&&(/^(https?:\/\/([^\/]+\.)?(linkedin\.com|lnkd\.in)|android-app:\/\/com\.linkedin\.)/.test(document.referrer)||(!document.referrer&&/LinkedInApp/.test(u))))s='linkedin';
 if(s)sessionStorage.setItem('yk_utm',JSON.stringify({s:s,k:p.get('utm_campaign')}));
 v=JSON.parse(sessionStorage.getItem('yk_utm')||'null');
}catch(x){}
function gonder(o,kanal){try{return fetch(API,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:A,Authorization:'Bearer '+A},body:JSON.stringify({p_sayfa:sayfa+(kanal?'.'+kanal:''),p_olay:o,p_kaynak:v&&v.s,p_kampanya:v&&v.k})}).catch(function(){})}catch(x){return Promise.resolve()}}
try{if(!sessionStorage.getItem('yk_z_'+sayfa))gonder('ziyaret');sessionStorage.setItem('yk_z_'+sayfa,'1')}catch(x){}
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 var h=a.href,kanal=/^https:\/\/wa\.me\//.test(h)?'whatsapp':/^tel:/.test(h)?'telefon':/^mailto:/.test(h)?'eposta':null;
 if(kanal){gonder('iletisim',kanal);return}
 if(!/^https:\/\/app\.yekpare\.xyz/.test(h))return;
 var o=/[?&]kayit=1/.test(h)?'kayit':'giris';
 if(a.target==='_blank'||e.ctrlKey||e.metaKey||e.shiftKey||e.button){gonder(o);return}
 e.preventDefault();var git=function(){location.href=h};Promise.race([gonder(o),new Promise(function(r){setTimeout(r,400)})]).then(git,git);
});
})();
