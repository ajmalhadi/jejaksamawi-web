// Jejak Samawi - visitor settings ("Tetapan") and background music.
// JsSet (in <head> of index.html) holds the choices and keeps them in this browser only.
// Nothing here needs the site data, so both work before the data arrives.
{
const $=id=>document.getElementById(id);

// --- Background music: off by default; the chosen track loops until turned off ---
// A new song needs its MP3 in /assets/, a line here and its id in JsSet (index.html).
const TRACKS={
  'dari-adam':{name:'Dari Adam',mood:'Tenang, renungan',len:'1:36'},
  'musafir-zaman':{name:'Musafir Zaman',mood:'Epik, perjalanan',len:'3:09'},
  'merentas-langit':{name:'Merentas Langit',mood:'Gembira, harapan',len:'2:52'},
  'yang-pergi':{name:'Yang Pergi',mood:'Sedih, kehilangan',len:'2:43'},
  'menunggu-pulang':{name:'Menunggu Pulang',mood:'Melankolik, rindu',len:'2:39'},
  'sebelum-ribut':{name:'Sebelum Ribut',mood:'Tegang, ancaman',len:'2:25'},
  'pertolongan-tiba':{name:'Pertolongan Tiba',mood:'Agung, kemenangan',len:'2:49'},
  'dodoi':{name:'Dodoi',mood:'Kasih sayang, keluarga',len:'2:42'},
};
const gear=$('ttGear'), pick=$('ttPick'), list=$('ttSongs'), GEAR=gear.getAttribute('aria-label')||'Tetapan';
list.innerHTML=Object.entries(TRACKS).map(([id,t])=>`<button type="button" data-track="${id}"><span><b>${t.name}</b><small>${t.mood}</small></span><small>${t.len}</small></button>`).join('');
let ctx=null, cur=null, seq=0, note='';
// 50% on the slider is the loudness the site has always had (0.35).
const level=()=>.7*JsSet.get('vol')/100;
const fade=(tr,to,sec)=>{ const g=tr.gain.gain,t=ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value,t); g.linearRampToValueAtTime(to,t+sec); };
function openList(v){ list.hidden=!v; pick.setAttribute('aria-expanded',v); }
function show(text=''){
  note=text;
  // the gear turns lime while music plays, so visitors know where to stop it
  gear.classList.toggle('tt-sound',!!cur); gear.setAttribute('aria-label',cur?`${GEAR}. Muzik sedang dimainkan: ${TRACKS[cur].name}`:GEAR);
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
pick.addEventListener('click',()=>{ openList(list.hidden); if(!list.hidden) list.scrollIntoView({block:'nearest'}); });
list.addEventListener('click',e=>{ const b=e.target.closest('[data-track]'); if(!b) return;
  undo=null; say.textContent=KEPT; JsSet.set({lagu:b.dataset.track}); play(b.dataset.track); openList(false); sync(); pick.focus(); });

// --- Settings panel ---
const dlg=$('ttDlg'), f=$('ttForm'), say=$('ttSay'), reset=$('ttReset'), playBtn=$('ttPlay'), KEPT='Pilihan anda disimpan dalam peranti ini sahaja.';
let undo=null;
function sync(){
  f.elements.teks.value=JsSet.get('teks'); f.elements.tema.value=JsSet.get('tema'); f.elements.kurang.checked=JsSet.calm();
  const song=JsSet.get('lagu'); $('ttSong').textContent=TRACKS[song].name; for(const b of list.children) b.setAttribute('aria-pressed',b.dataset.track===song);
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
gear.addEventListener('click',()=>{ undo=null; say.textContent=KEPT; openList(false); sync(); if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open',''); dlg.scrollTop=0; });
// Browsers without <dialog> support (iOS before 15.4) still get a plain panel.
const shut=()=>dlg.close?dlg.close():dlg.removeAttribute('open');
$('ttX').addEventListener('click',shut);
dlg.addEventListener('click',e=>{ if(e.target===dlg) shut(); });
addEventListener('js-calm',sync);
sync();
}
