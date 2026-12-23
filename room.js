const names=['Foundations','System Design','AI Architecture','Infrastructure','Inference','AI Safety','Evaluation','AI Economics','Capstone'];
const palette=['#dec18c','#f3e1bc','#d7cead','#c79273','#f7e7c7','#b9c5a6','#d4b382','#f2dcb4','#c8a07a'];
let phase=all[index].pi;
const reader=$('reader'),mobile=()=>innerWidth<=730;
function openPage(){
 if(!reader.open)reader.showModal();
 reader.classList.remove('index');
 document.querySelectorAll('main,.coach,#spread').forEach(e=>e.scrollTop=0);
 phase=all[index].pi;paint();intro();
}
function listing(){
 if(!reader.open)reader.showModal();
 reader.classList.add('index');$('spread').scrollTop=0;$('search').focus()
}
$('list').onclick=$('print').onclick=$('contents').onclick=listing;
$('study').onclick=()=>{reader.classList.remove('index');if(mobile())$('spread').scrollTop=document.querySelector('main').offsetHeight;else document.querySelector('.coach').scrollTop=0};
$('back').onclick=()=>reader.close();
reader.onclose=()=>{$('search').value='';renderNav();paint();intro()};
reader.onclick=e=>{if(e.target===reader)reader.close()};
$('zoom').onclick=()=>{$('zoom').textContent=document.body.classList.toggle('zoom')?'Zoom out':'Zoom in'};
$('lamp').onclick=$('light').onclick=()=>{$('light').textContent=document.body.classList.toggle('dim')?'☾':'☼'};
const items=p=>all.filter(x=>x.pi===p);
function first(p){let a=items(p);return all.indexOf(a.find(x=>!state.done[x.id])||a[0])}
function intro(p,lesson){
 const home=p===undefined&&!lesson;
 $('kicker').textContent=home?'Interactive library':lesson?'Lesson '+(all.indexOf(lesson)+1)+' of 28':'Volume 0'+(p+1)+'  /  '+items(p).length+' lessons';
 $('title').textContent=home?'AI Engineering':lesson?lesson.t[0]:names[p];
 $("title").classList.toggle("long",!!lesson || $("title").textContent.length>14);
 $('description').textContent=home?'Choose a volume to explore its lessons, or pick up where you left off.':lesson?lesson.t[1]:items(p).map(a=>a.t[0]).slice(0,3).join(' · ');
 $('resume').textContent=home?(Object.values(state.done).some(Boolean)||index?'Continue learning':'Start learning'):lesson?'Open lesson':'Open volume';
 $('resume').onclick=()=>select(home?(state.done[all[index].id]?Math.max(0,all.findIndex(a=>!state.done[a.id])):index):lesson?all.indexOf(lesson):first(p))
}
function book(name,i,color,h,done){
 let b=document.createElement('button');b.className=done?'book done':'book';b.style.setProperty('--cloth',color);b.style.height=h+'%';b.setAttribute('aria-label',name+(done?', completed':''));b.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b><span>'+esc(name)+'</span><i>'+(done?'✓':'✦')+'</i>';previewCard(b,i+(color[1]==="2"?4:0));return b
}
let picked=false;
function rest(){intro(picked?phase:undefined)}
function paint(){
 $('volumes').replaceChildren();$('titles').replaceChildren();
 names.forEach((name,i)=>{
 let b=book(name,i,palette[i],[86,91,88,83,90,86,92,84,88][i],items(i).every(a=>state.done[a.id]));
 if(i===phase)b.classList.add('chosen');
 b.onmouseenter=b.onfocus=()=>intro(i);b.onmouseleave=b.onblur=rest;
 b.onclick=()=>{if(picked&&phase===i){select(first(i));return}phase=i;picked=true;paint();intro(i);if(!document.body.classList.contains('zoom')&&innerWidth>innerHeight*1.1)$('zoom').click()};
 $('volumes').append(b)
 });
 items(phase).forEach((a,i)=>{
 let b=book(a.t[0],i,['#283b39','#6c3827','#353532','#2d3d44','#684431'][i%5],80+i*7%14,state.done[a.id]);
 b.onmouseenter=b.onfocus=()=>intro(phase,a);b.onmouseleave=b.onblur=rest;b.onclick=()=>{picked=true;select(all.indexOf(a))};$('titles').append(b)
 })
}
$('all').onclick=()=>{picked=false;phase=all[index].pi;if(document.body.classList.contains('zoom'))$('zoom').click();paint();intro()};
function time(){let d=new Date();document.querySelector('.clock i').style.transform='rotate('+d.getMinutes()*6+'deg)';document.querySelector('.clock b').style.transform='rotate('+(d.getHours()*30+d.getMinutes()/2)+'deg)'}time();setInterval(time,15000);
const ctx=id=>$(id).getContext('2d');
let c=ctx('hills'),sky=c.createLinearGradient(0,0,0,730);['#56788a','#9fb5bd','#ffc68e','#d98d62'].forEach((v,i)=>sky.addColorStop(i/3,v));c.fillStyle=sky;c.fillRect(0,0,600,1000);
function disk(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
disk(322,447,52,'#fff4c8');
['#9e776b','#78636a','#48495a','#303f4b','#203336','#142829'].forEach((v,i)=>{c.fillStyle=v;c.beginPath();c.moveTo(0,1000);for(let x=0;x<=600;x++)c.lineTo(x,550+i*72+60*Math.cos(x/118+i*3)+24*Math.sin(x/39+i)+6*Math.sin(x/10)+Math.random()*7);c.lineTo(600,1000);c.fill()});
c=ctx('plant');for(let j=0;j<11;j++){let x=55+j*38,y=55+Math.abs(j-5)*31+35*Math.sin(j*4);c.strokeStyle='#3d4227';c.lineWidth=4;c.beginPath();c.moveTo(260,410);c.quadraticCurveTo(247,y,x,y);c.stroke();for(let k=0;k<3;k++){c.save();c.translate(x+(250-x)*k*.22,y+k*39);c.rotate((j-5)*.21+(k%2?1:-1)*.75);c.fillStyle=['#273724','#495634','#34442b'][k];c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-43,-57,2,-93);c.quadraticCurveTo(38,-37,0,0);c.fill();c.restore()}}
c=ctx('poster');c.fillStyle='#efdbb1';c.fillRect(0,0,360,460);disk(180,186,129,'#c15a32');for(let i=0;i<11;i++){c.fillStyle='#1c4643';c.beginPath();c.ellipse(180,270-i*13,141-i*7,34-i*2,-.39,0,7);c.strokeStyle='#efdbb1';c.lineWidth=3;c.fill();c.stroke()}c.fillStyle='#28332c';c.font='30px Georgia';c.fillText('Lesson Index',28,414);
paint();intro();
function previewCard(b,n){
 let card=document.createElement('canvas');card.width=300;card.height=220;let g=card.getContext('2d');
 const colors=['#233949','#cc5835','#42615b','#364796','#e3a24b','#623849','#66939c','#132925','#ba7143'];
 g.fillStyle='#f9eed6';g.fillRect(0,0,300,220);
 for(let i=0;i<6;i++){
 g.save();g.translate(8+95*(i%3),8+102*Math.floor(i/3));g.beginPath();g.rect(0,0,93,100);g.clip();g.fillStyle=colors[(n+i)%9];g.fillRect(0,0,95,101);g.strokeStyle=g.fillStyle=i%2?'#ffecc6':'#fff8e7';g.lineWidth=3;
 for(let j=0;j<7;j++){g.beginPath();let a=(n+i)%5;if(a===0)g.arc(46,52,6*j+3,0,Math.PI*2);if(a===1)g.rect(6+j*6,6+j*6,76-j*9,76-j*9);if(a===2)g.ellipse(47,48,11,43,j*.45,0,Math.PI*2);if(a===3){g.moveTo(-10,10+j*12);g.bezierCurveTo(65,88+j*10,37,-50+j*10,104,12+j*12)}if(a===4){g.arc(15+j%3*30,17+Math.floor(j/3)*32,12,0,Math.PI*2);g.fill()}g.stroke()}g.restore()}
 b.appendChild(card)
}
