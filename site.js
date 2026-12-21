(() => {
  const root=document.documentElement;
  const params=new URLSearchParams(location.search);
  const stored=(()=>{try{return localStorage.getItem('fa-site-language')}catch{return null}})();
  const setLanguage=(lang,save=false)=>{
    lang=lang==='tr'?'tr':'en';
    root.lang=lang;
    if(save){try{localStorage.setItem('fa-site-language',lang)}catch{}}
    document.querySelectorAll('[data-switch]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.switch===lang)));
    document.querySelectorAll('[data-title-en]').forEach(el=>{if(el.tagName==='TITLE')el.textContent=el.dataset['title'+(lang==='tr'?'Tr':'En')];});
  };
  setLanguage(params.get('lang')||stored||(navigator.language.toLowerCase().startsWith('tr')?'tr':'en'));
  document.querySelectorAll('[data-switch]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.switch,true)));
})();
