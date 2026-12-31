// Jejak Samawi - visitor settings ("Tetapan") and background music.
// JsSet (in <head> of index.html) holds the choices and keeps them in this browser only.
// Nothing here needs the site data, so both work before the data arrives.
{
const $=id=>document.getElementById(id);

// --- Background music: off by default; the chosen track loops until turned off ---
const TRACKS={'dari-adam':{name:'Dari Adam'},'musafir-zaman':{name:'Musafir Zaman'}};
const btn=$('mus'), lbl=$('musT'), menu=$('musMenu'), off=$('musOff'), items=[...menu.querySelectorAll('[data-track]')];
let ctx=null, cur=null, seq=0, note='';
// 50% on the slider is the loudness the site has always had (0.35).
const level=()=>.7*JsSet.get('vol')/100;
const fade=(tr,to,sec)=>{ const g=tr.gain.gain,t=ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value,t); g.linearRampToValueAtTime(to,t+sec); };
function openMenu(v){ menu.hidden=!v; btn.setAttribute('aria-expanded',v); }
function show(text=''){
  note=text;
  items.forEach(b=>b.setAttribute('aria-pressed',b.dataset.track===cur));
  off.hidden=!cur; btn.setAttribute('aria-pressed',!!cur);
  btn.setAttribute('aria-label',cur?`Muzik latar: ${TRACKS[cur].name}. Tukar atau matikan`:'Pilih muzik latar');
  lbl.textContent=text||(cur?TRACKS[cur].name:'Muzik latar');
  sync();
}
function quiet(id){ const tr=TRACKS[id]; if(!tr||!tr.el) return; fade(tr,0,1.2); clearTimeout(tr.timer); tr.timer=setTimeout(()=>tr.el.pause(),1300); }
function load(id){
  const tr=TRACKS[id]; if(tr.el) return tr;
  tr.el=new Audio(`/assets/${id}.mp3`); tr.el.loop=true; tr.el.preload='auto';
  tr.gain=ctx.createGain(); tr.gain.gain.value=0; ctx.createMediaElementSource(tr.el).connect(tr.gain).connect(ctx.destination);
  return tr;
}
async function play(id){
  if(id===cur) return;
  const my=++seq, prev=cur;
  try{
    if(!ctx) ctx=new (window.AudioContext||window.webkitAudioContext)();
    const tr=load(id); clearTimeout(tr.timer); if(prev) quiet(prev);
    cur=id; show('Memuatkan…'); tr.el.currentTime=0;
    // both calls stay inside the click so mobile browsers allow sound
    await Promise.all([ctx.resume(),tr.el.play()]);
    if(my!==seq) return;
    fade(tr,level(),2.5); show();
  }catch(e){ if(my!==seq) return; if(TRACKS[id].el&&ctx) quiet(id); cur=null; show('Tidak dapat dimainkan'); }
}
function stop(){ seq++; if(cur) quiet(cur); cur=null; show(); }
btn.addEventListener('click',()=>openMenu(menu.hidden));
items.forEach(b=>b.addEventListener('click',()=>{ JsSet.set({lagu:b.dataset.track}); play(b.dataset.track); openMenu(false); btn.focus(); }));
off.addEventListener('click',()=>{ stop(); openMenu(false); btn.focus(); });
document.addEventListener('click',e=>{ if(!menu.hidden&&!menu.contains(e.target)&&!btn.contains(e.target)) openMenu(false); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!menu.hidden){ openMenu(false); btn.focus(); } });

// --- Settings panel ---
const dlg=$('ttDlg'), f=$('ttForm'), say=$('ttSay'), reset=$('ttReset'), playBtn=$('ttPlay'), KEPT='Pilihan anda disimpan dalam peranti ini sahaja.';
let undo=null;
function sync(){
  f.elements.teks.value=JsSet.get('teks'); f.elements.tema.value=JsSet.get('tema'); f.elements.kurang.checked=JsSet.calm(); f.elements.lagu.value=JsSet.get('lagu');
  f.elements.vol.value=JsSet.get('vol'); $('ttVolO').textContent=JsSet.get('vol')+'%';
  playBtn.textContent=note==='Memuatkan…'?note:cur?'Hentikan muzik':'Mainkan muzik';
  $('ttMusSay').textContent=note==='Tidak dapat dimainkan'?'Muzik tidak dapat dimainkan. Sila cuba sekali lagi.':'';
  reset.textContent=undo?'Buat asal':'Kembalikan tetapan asal'; reset.disabled=!undo&&JsSet.isDefault();
}
// Bring the sound in line with the settings.
function sound(){ if(!cur) return; if(cur!==JsSet.get('lagu')) play(JsSet.get('lagu')); else if(!note) fade(TRACKS[cur],level(),.15); }
f.addEventListener('submit',e=>e.preventDefault());
f.addEventListener('input',e=>{ const {name,type,checked,value}=e.target; if(name==='bahasa') return;
  undo=null; say.textContent=KEPT; JsSet.set({[name]:type==='checkbox'?checked:type==='range'?+value:value}); sound(); sync(); });
playBtn.addEventListener('click',()=>cur?stop():play(JsSet.get('lagu')));
reset.addEventListener('click',()=>{ const was=JsSet.all(); JsSet.replace(undo||{}); undo=undo?null:was;
  say.textContent=undo?'Tetapan asal telah dikembalikan.':'Pilihan anda telah dipulihkan.'; sound(); sync(); });
$('ttGear').addEventListener('click',()=>{ undo=null; say.textContent=KEPT; openMenu(false); sync(); if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open',''); dlg.scrollTop=0; });
// Browsers without <dialog> support (iOS before 15.4) still get a plain panel.
const shut=()=>dlg.close?dlg.close():dlg.removeAttribute('open');
$('ttX').addEventListener('click',shut);
dlg.addEventListener('click',e=>{ if(e.target===dlg) shut(); });
addEventListener('js-calm',sync);
sync();
}
