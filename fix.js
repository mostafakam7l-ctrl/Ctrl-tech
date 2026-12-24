
(function(){
 const s=document.createElement('style');
 s.textContent=`h1{font-size:clamp(28px,7vw,42px)!important;line-height:1.25!important;margin:8px 0!important}section{padding-top:14px!important;padding-bottom:14px!important}`;
 document.head.appendChild(s);
 function txt(t){return [...document.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()===t)}
 function fix(){
  // اللوجو الكبير: الحاوية اللي فيها SSD/RAM
  txt('SSD / RAM').forEach(badge=>{
    let el=badge;
    for(let i=0;i<6&&el;i++){
      const r=el.getBoundingClientRect();
      if(r.width>260&&r.height>240&&r.height<700){
        el.style.setProperty('transform','scale(.58)','important');
        el.style.setProperty('transform-origin','center top','important');
        el.style.setProperty('margin-bottom',(-r.height*0.36)+'px','important');
        el.style.setProperty('margin-top','-10px','important');
        break;
      }
      el=el.parentElement;
    }
  });
  // EN فوق جنب القايمة
  txt('EN').forEach(el=>{
    let btn=el.closest('button,a')||el;
    btn.style.setProperty('position','absolute','important');
    btn.style.setProperty('top','86px','important');
    btn.style.setProperty('left','14px','important');
    btn.style.setProperty('z-index','9999','important');
    btn.style.setProperty('padding','4px 14px','important');
    btn.style.setProperty('font-size','13px','important');
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
 setTimeout(fix,600); setTimeout(fix,1500);
})();
