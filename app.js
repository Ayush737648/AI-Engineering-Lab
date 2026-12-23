const $=id=>document.getElementById(id);
const all=phases.flatMap((p,pi)=>p.items.map((t,ti)=>({p,pi,ti,t,id:pi+'-'+ti})));
let state={done:{},notes:{},current:0};
try{const saved=JSON.parse(localStorage.getItem('ai-lab-v1')||'null');if(saved&&saved.done&&saved.notes)state={...state,...saved};}catch(e){}
let index=Number.isInteger(state.current)&&state.current>=0&&state.current<all.length?state.current:0;
const save=()=>{try{localStorage.setItem('ai-lab-v1',JSON.stringify(state));return true}catch(e){return false}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderNav(){
 const term=$('search').value.trim().toLowerCase();const current=all[index];
 const expanded=new Set([...$('roadmap').querySelectorAll('details[open]')].map(d=>Number(d.dataset.phase)));
 $('roadmap').innerHTML=phases.map((p,pi)=>{
 const list=all.filter(a=>a.pi===pi&&(!term||(p.title+' '+a.t[0]+' '+a.t[2]).toLowerCase().includes(term)));
 if(!list.length)return '';
 const count=all.filter(a=>a.pi===pi&&state.done[a.id]).length;
 return '<details class="group" data-phase="'+pi+'" '+((term||pi===current.pi||expanded.has(pi))?'open':'')+'><summary><span class="'+(count===p.items.length?'finished':'')+'">'+esc(p.title)+'</span><small>'+count+'/'+p.items.length+'</small></summary>'+list.map(a=>'<button data-index="'+all.indexOf(a)+'" class="topic '+(a.id===current.id?'active ':'')+(state.done[a.id]?'done':'')+'" '+(a.id===current.id?'aria-current="page"':'')+'><span class="status">'+(state.done[a.id]?'✓':'')+'</span><span>'+esc(a.t[0])+'</span></button>').join('')+'</details>';
 }).join('')||'<p class="muted">No matching topics.</p>';
 $('roadmap').querySelectorAll('button[data-index]').forEach(b=>b.onclick=()=>select(+b.dataset.index));
 const n=all.filter(a=>state.done[a.id]).length;
 $('progressLabel').textContent=n+' / '+all.length+' lessons completed';$('progressBar').style.width=(n/all.length*100)+'%';
}
state.subtopics ??= {};
function checklist(a){
 const topics=a.t[2].split(', ').map(s=>s.replace(/\.$/,''));
 return '<ul class="checklist" aria-label="What to learn">'+topics.map((name,i)=>{
   const key=a.id+'-'+i;
   return '<li><label><input type="checkbox" data-subtopic="'+key+'"'+(state.subtopics[key]?' checked':'')+'><span>'+esc(name)+'</span></label></li>';
 }).join('')+'</ul><small id="checkStatus" role="status"></small>';
}
$('lesson').addEventListener('change',event=>{
 const box=event.target,key=box.dataset.subtopic;
 if(!key)return;
 if(box.checked)state.subtopics[key]=true;
 else delete state.subtopics[key];
 $('checkStatus').textContent=save()?'':'Could not save this change on this device.';
});
function render(){
 const a=all[index],t=a.t;state.current=index;save();renderNav();
 $('lesson').classList.toggle('done',Boolean(state.done[a.id]));
 $('lesson').innerHTML='<div class="eyebrow">'+esc(a.p.title)+'</div><h1>'+esc(t[0])+'</h1><span class="label">'+esc(a.p.desc)+'</span><span class="label">Lesson '+(index+1)+' of '+all.length+'</span><span class="label">'+(state.done[a.id]?'Completed':'Not completed')+'</span><p class="lead">'+esc(t[1])+'</p><div class="block"><h2>What to learn</h2>'+checklist(a)+'</div><div class="block"><h2>Real-world example</h2><div class="example"><p>'+esc(t[3])+'</p></div></div><div class="block practice"><h2>Hands-on practice</h2><p>'+esc(t[4])+'</p></div><div class="block"><h2>Learn from a resource</h2><a class="resource" href="'+esc(t[10])+'" target="_blank" rel="noopener">Open learning resource</a></div>';
 $('notes').value=state.notes[a.id]||'';$('saved').textContent='Notes save on this device.';
 const answers=[t[6],t[7],t[8]];const shift=index%3;const ordered=[...answers.slice(shift),...answers.slice(0,shift)];
 $('coach').innerHTML='<div class="hint">Focus on '+esc(t[0])+'. Finish the practice task before moving to the next topic.</div><h3>Check your understanding</h3><p class="question">'+esc(t[5])+'</p>'+ordered.map(s=>'<button class="opt" data-answer="'+esc(s)+'">'+esc(s)+'</button>').join('')+'<p id="quizFeedback" role="status"></p><button id="explain" style="width:100%">Show explanation</button>';
 $('coach').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{for(const opt of $('coach').querySelectorAll('.opt'))opt.classList.remove('correct','wrong');const ok=b.dataset.answer===t[6];b.classList.add(ok?'correct':'wrong');$('quizFeedback').textContent=ok?'Correct! '+t[9]:'Not quite. Try again.';});
 $('explain').onclick=()=>{$('quizFeedback').textContent=t[9];$('coach').querySelectorAll('.opt').forEach(b=>{if(b.dataset.answer===t[6])b.classList.add('correct')})};
 $('prev').disabled=index===0;$('next').disabled=index===all.length-1;$('complete').textContent=state.done[a.id]?'Mark incomplete':'Mark complete & continue';
 $('feedback').textContent='';
 $('question').value='';
}
function select(i){if(i<0||i>=all.length)return;index=i;render();openPage()}
$('search').oninput=renderNav;$('prev').onclick=()=>select(index-1);$('next').onclick=()=>select(index+1);
$('resume').onclick=()=>{const n=all.findIndex(a=>!state.done[a.id]);select(n<0?index:n)};
$('complete').onclick=()=>{const id=all[index].id;if(state.done[id]){delete state.done[id];save();render()}else{state.done[id]=true;save();select(index<all.length-1?index+1:index)}};
$('notes').oninput=()=>{state.notes[all[index].id]=$('notes').value;$('saved').textContent=save()?'Saved on this device.':'Unable to save locally.'};
$('copy').onclick=async()=>{const q=$('question').value.trim()||'Teach me this topic from scratch with examples and check my understanding step by step.';const msg='I am an AI and Data Science student following an AI system design roadmap. My current stage is '+all[index].p.title+' and topic is '+all[index].t[0]+'. '+q+' Please explain simply in English, one step at a time.';try{await navigator.clipboard.writeText(msg);$('feedback').textContent='Question copied. Open ChatGPT and paste it.'}catch(e){$('question').value=msg;$('question').select();$('feedback').textContent='Select and copy the prepared question manually.'}};
render();
