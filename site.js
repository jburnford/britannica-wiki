(function(){
  const root=document.documentElement; let saved=null;
  try{saved=localStorage.getItem('tube-mode')}catch(e){}
  if(saved==='dark'||(!saved&&matchMedia('(prefers-color-scheme: dark)').matches)) root.classList.add('dark');
  addEventListener('DOMContentLoaded',()=>{
    const btn=document.getElementById('mode'); if(!btn) return;
    const sync=()=>{const d=root.classList.contains('dark'); btn.textContent=d?'Light mode':'Dark mode'; btn.setAttribute('aria-pressed',d)};
    btn.onclick=()=>{const d=root.classList.toggle('dark'); try{localStorage.setItem('tube-mode',d?'dark':'light')}catch(e){} sync()};
    sync();
  });
})();
