const LANG = {
  en: { home:"Home", imei:"IMEI Services", tools:"Tool Activations", dashboard:"Dashboard", balance:"Your Balance", addFunds:"Add Funds", search:"Search Service...", orderNow:"Order Now", login:"Login" },
  ar: { home:"الرئيسية", imei:"خدمات IMEI", tools:"تفعيلات التولات", dashboard:"لوحة التحكم", balance:"رصيدك", addFunds:"اشحن رصيدك", search:"ابحث عن خدمة...", orderNow:"اطلب الآن", login:"دخول" }
};
function setLang(l){
  localStorage.setItem('lang', l);
  document.querySelectorAll('[data-lang]').forEach(el=>{
    const k = el.getAttribute('data-lang');
    if(LANG[l][k]) el.innerText = LANG[l][k];
  });
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
}
window.onload = ()=> setLang(localStorage.getItem('lang')||'en');