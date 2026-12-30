const $ = id => document.getElementById(id);

const notes=JSON.parse(localStorage.getItem('shifra.notes')||'[]');
const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
const rec=Speech ? new Speech() : null;
for(let i=0;i<14;i++){
  const ring=document.createElement('i');
  ring.style.setProperty('--a',i*13+'deg');
  document.querySelector('.orb').append(ring);
}
function reply(message){
  $('reply').textContent=message;
  $('state').textContent='Shifra · Reply';
  if($('talk').checked && window.speechSynthesis){
    speechSynthesis.cancel();
    speechSynthesis.speak(new SpeechSynthesisUtterance(message));
  }
}
function persist(){localStorage.setItem('shifra.notes',JSON.stringify(notes))}
function submit(raw){
  const s=raw.trim();
  $('prompt').value='';
  const math=s.match(/^(-?[0-9.]+)\s*([+*/×÷-])\s*(-?[0-9.]+)$/);
  if(/^note .+/i.test(s)){
    notes.push(s.slice(5,185));persist();reply('Saved to your notes.');
  }else if(/notes/i.test(s)) reply(notes.join(' · ')||'No notes yet.');
  else if(/time/i.test(s)) reply(new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}));
  else if(/date|day/i.test(s)) reply(new Date().toLocaleDateString(undefined,{dateStyle:'full'}));
  else if(math){
    const a=Number(math[1]),b=Number(math[3]);
    const n={'+':a+b,'-':a-b,'*':a*b,'×':a*b,'/':a/b,'÷':a/b}[math[2]];
    reply(Number.isFinite(n)?String(+n.toPrecision(12)):'Check the numbers.');
  }else reply('Try “time”, “date”, “48 / 6” or “note Buy coffee”.');
}
document.querySelector('form').onsubmit=e=>{e.preventDefault();submit($('prompt').value)};
document.querySelectorAll('.chips button').forEach(btn=>btn.onclick=()=>submit(btn.textContent));
$('clear').onclick=()=>{notes.length=0;persist();reply('Notes cleared.')};
$('talk').disabled=!window.speechSynthesis;
$('talk').onchange=()=>{if(!$('talk').checked) speechSynthesis.cancel()};
if(!rec){$('mic').hidden=true;$('tip').textContent='Use text commands in this browser.'}
else{
  rec.lang='en-IN';
  rec.onresult=e=>submit(e.results[0][0].transcript);
  rec.onerror=()=>{$('state').textContent='Voice unavailable · type a command'};
  rec.onend=()=>{
    document.body.classList.remove('listening');
    $('mic').disabled=false;
    if($('state').textContent==='Listening…')$('state').textContent='Try again';
  };
  $('mic').onclick=()=>{
    try{rec.start();$('mic').disabled=true;$('state').textContent='Listening…';document.body.classList.add('listening')}
    catch{$('state').textContent='Use text commands instead'}
  };
}

