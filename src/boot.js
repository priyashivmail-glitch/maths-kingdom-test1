/* ---------- start ---------- */
(function boot(){loadAll();OCLS=(S.profile&&S.profile.cls)||3;route();
  use('tts').then(t=>{TTS=t});use('sample').then(s=>{SAMPLE=s;const am=$('#aimode');if(am&&s)am.textContent='Pip uses Claude to give hints'});
  use('dictation').then(d=>{if(!d)return;DICT=d;document.querySelectorAll('.mic').forEach(b=>b.hidden=false);
    d.onFinal(({text})=>{const el=dictTarget&&document.getElementById(dictTarget);if(el)el.value=(el.value+' '+text).trim()});
    d.onState(({state})=>document.querySelectorAll('.mic').forEach(b=>{b.textContent=state==='listening'?'Listening…':'Speak'}))});
  bootDB();
  setInterval(()=>{sweep();if(['classes','sessions','tday','map'].includes(VIEW)&&!(document.activeElement&&document.activeElement.closest('form,select,textarea')))render()},60000)})();
