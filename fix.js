
(function(){
  const style=document.createElement('style');
  style.textContent=`
    header{padding-top:8px!important;padding-bottom:8px!important}
    h1{font-size:clamp(28px,7vw,44px)!important;line-height:1.25!important;margin:10px 0!important}
    section{padding-top:18px!important;padding-bottom:18px!important}
  `;
  document.head.appendChild(style);

  function fix(){
    // تصغير أي لوجو كبير في أول الصفحة
    document.querySelectorAll('img').forEach(img=>{
      const r=img.getBoundingClientRect();
      const top=window.scrollY+r.top;
      if(top<900 && r.width>220){
        img.style.setProperty('width','min(210px,52vw)','important');
        img.style.setProperty('height','auto','important');
        img.style.setProperty('margin','8px auto','important');
      }
    });
    // زرار EN يدخل جوه الهيدر
    document.querySelectorAll('button,a').forEach(el=>{
      if(el.textContent.trim()==='EN'){
        el.style.setProperty('position','static','important');
        el.style.setProperty('margin','6px','important');
        const header=document.querySelector('header');
        if(header && !header.contains(el)) header.appendChild(el);
      }
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',fix); else fix();
  setTimeout(fix,500);
})();
