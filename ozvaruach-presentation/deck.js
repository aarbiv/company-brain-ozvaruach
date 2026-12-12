'use strict';
const slides=[...document.querySelectorAll('.slide')];
const $=q=>document.querySelector(q);
const findSlide=()=>slides.findIndex(s=>'#'+s.id===(location.hash==='#train'?'#news':location.hash));
let i=Math.max(0,findSlide());
let soundOn=true,introRun=0,revealTimer;
const introAudio=$('#intro-audio');
function stopIntro(){
 ++introRun;
 clearTimeout(revealTimer);
 introAudio.pause();
 if(introAudio.readyState>0)introAudio.currentTime=0;
}
function intro(){
 stopIntro();
 const run=introRun,g=$('#cast-grid'),hint=$('#intro-hint');
 hint.hidden=true;g.classList.remove('play');g.classList.add('waiting');
 const reveal=()=>{
  if(run!==introRun)return;
  clearTimeout(revealTimer);
  g.classList.remove('waiting');
  if(!g.classList.contains('play')){void g.offsetWidth;g.classList.add('play');}
 };
 if(!soundOn){reveal();return;}
 if(introAudio.readyState>0)introAudio.currentTime=0;
 revealTimer=setTimeout(reveal,750);
 introAudio.play().then(reveal,()=>{if(run===introRun){hint.hidden=false;reveal();}});
}
function go(n,{focus=false,setURL=true}={}){
 i=Math.min(slides.length-1,Math.max(0,n));
 slides.forEach((s,j)=>{s.hidden=j!==i;s.classList.toggle('active',j===i)});
 $('#counter').textContent=String(i+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
 $('#bar').style.width=(100*(i+1)/slides.length)+'%';$('#prev').disabled=i===0;$('#next').disabled=i===slides.length-1;
 if(setURL){history.replaceState(null,'','#'+slides[i].id)}
 if(focus){slides[i].querySelector('h1,h2').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
 if(slides[i].id==='team')intro();
 else stopIntro();
}
$('#prev').onclick=()=>go(i-1,{focus:true});$('#next').onclick=()=>go(i+1,{focus:true});
window.addEventListener('hashchange',()=>{const n=findSlide();if(n>=0)go(n,{setURL:false,focus:true})});
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();go(i+1,{focus:true})}if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(i-1,{focus:true})}if(e.key===' '&&!e.target.closest('button,a,input,select,textarea')){e.preventDefault();go(i+1,{focus:true})}});
$('#show-notes').onclick=e=>e.currentTarget.setAttribute('aria-pressed',document.body.classList.toggle('notes-on'));
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else $('#full').textContent='Use browser full screen';}catch{$('#full').textContent='Use browser full screen';}};
document.addEventListener('fullscreenchange',()=>{$('#full').textContent=document.fullscreenElement?'Exit full screen':'Full screen'});
$('#replay').onclick=intro;
$('#sound').onclick=e=>{const b=e.currentTarget;soundOn=!soundOn;b.textContent=soundOn?'Sound on':'Sound off';b.setAttribute('aria-pressed',soundOn);intro();};
let pizzaStep=0;
$('#pizza-next').onclick=e=>{
 pizzaStep=(pizzaStep+1)%6;
 document.querySelectorAll('[data-pizza]').forEach(el=>el.hidden=Number(el.dataset.pizza)>pizzaStep);
 $('#pizza-take').hidden=pizzaStep!==5;
 e.currentTarget.textContent=pizzaStep===5?'Replay conversation':pizzaStep===4?'Show the takeaway':'Next message';
};
let revealed=false;
$('#aws-reveal').onclick=e=>{revealed=!revealed;$('#aws-score').textContent=revealed?'9 invoices':'?';$('#aws-explain').textContent=revealed?'With the overdue rule, the agent gave the right count and showed its source.':'What changes if the agent knows which rule applies?';e.currentTarget.textContent=revealed?'Hide the second result':'Reveal the second result'};
const layers={
 surface:['WORKSPACES','Use the tools you already know','An assistant in a chat, a business app or another authorized interface can draw on the same business knowledge. What a person sees or does still depends on their access.'],
 skill:['SKILLS, PLAYBOOKS AND WORKFLOWS','Turn knowledge into repeatable work','A skill captures a repeatable task. A playbook describes which steps to take and when. An approved workflow can act in a source system, for example by updating a record, if the policy and permissions allow it.'],
 knowledge:['SHARED KNOWLEDGE','The same terms mean the same thing','The Brain connects data to approved definitions, relationships and rules, including knowledge from documents and people. A tool can retrieve the definition and its evidence without creating its own version.'],
 data:['GOVERNED DATA FACTORY','Connect analytical and operational evidence','Analytical data shows patterns over time. Operational data shows current state. Source context explains how the systems produced the records and how they relate.']
};
document.querySelectorAll('[data-layer]').forEach(b=>b.onclick=()=>{const [k,t,c]=layers[b.dataset.layer];$('#arch-kicker').textContent=k;$('#arch-title').textContent=t;$('#arch-copy').textContent=c;document.querySelectorAll('[data-layer]').forEach(x=>x.setAttribute('aria-pressed',x===b));});
go(i,{setURL:false});
