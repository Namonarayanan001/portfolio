document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch(e){}try{if(!sessionStorage.getItem('seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var R=document.documentElement;R.classList.add('intro','wait');setTimeout(function(){R.classList.remove('intro','wait')},6000)}}catch(e){}
;
/* intro: wire draws, LED lights, panels open */
(function(){const R=document.documentElement,el=document.getElementById('intro');if(!R.classList.contains('intro'))return;
 const n=document.getElementById('in');let d=false;
 function done(){if(d)return;d=true;n.textContent='100%';el.classList.add('lit');setTimeout(()=>{el.classList.add('go');setTimeout(()=>R.classList.remove('wait'),450);setTimeout(()=>{R.classList.remove('intro');el.remove()},1150);try{sessionStorage.setItem('seen',1)}catch(e){}},350)}
 const t0=performance.now();
 (function tick(t){if(d)return;const p=Math.min(1,(t-t0)/1500);n.textContent=Math.round(p*100)+'%';p<1?requestAnimationFrame(tick):done()})(t0);
 el.onclick=done;
})();
const PX={"milk-can": ["2026", "Low-cost cooling wrap for a farmer’s existing milk can.", ["As team leader, I learned to split work by each member’s strength and track it.", "Listening to every idea before deciding helped us move from a new can to a retrofit wrap.", "Explaining the problem clearly matters as much as building the solution."]], "heat-detection": ["May 2026", "Buzzer warning when temperature leaves a safe window.", ["How an NTC thermistor turns temperature into a voltage.", "Building a window detector with LM324 comparators.", "Making an intermittent alarm with the CD4093, without a microcontroller."]], "rfid-attendance": ["May 2026", "Contactless attendance using RFID tags and NodeMCU.", ["Interfacing the MFRC522 reader with an ESP8266 NodeMCU.", "Sending card data over Wi-Fi and recording it digitally.", "Testing and debugging hardware and code together."]], "steganography": ["November 2026", "Hiding secret text inside images with DCT, DWT, DST and DFT.", ["How transform-domain embedding works in MATLAB.", "Comparing methods using image quality measures such as PSNR.", "Reading a research paper and relating it to our own work."]], "civicaid": ["2026", "Helps people find welfare schemes. Currently learning.", []]};
/* ===== EDIT THESE ===== */
const CONFIG={
 photo:"img1.jpg",          // your photo, same folder as index.html
 photoFocus:"50% 15%",      // which part stays visible if the photo is cropped, e.g. "50% 0%" = top
 resumeUrl:"resume.pdf",
 instagram:"https://www.instagram.com/_.namo_28/",              // https://instagram.com/yourname
 linkedin:"https://www.linkedin.com/in/namo-narayanan-06287837a/",               // https://linkedin.com/in/yourname
 email:"namo15048@gmail.com",
 certificates:[
  /* src = image file, title = name shown, about = short note, learned = 3 points */
  {src:"BHARATH_IV.jpg",title:"Industrial Visit, BSNL",cat:"Industry",about:"An industrial visit to BSNL to see how telecom concepts from class are used in a working organisation.",learned:["How a telecom network is organised","Where communication theory meets real equipment","How engineers keep a service running"]},
  {src:"IOT4.0.jpg",title:"IoT and Industry 4.0",cat:"IoT",about:"An introduction to connected devices in modern industry.",learned:["What Industry 4.0 means","How sensors feed data to software","Why connected machines help monitoring"]},
  {src:"IOT.jpg",title:"Internet of Things",cat:"IoT",about:"The basics of building systems where devices sense and share data.",learned:["Sensor, controller and network roles","How devices communicate","Where IoT is applied"]},
  {src:"JAVA.jpg",title:"Programming in Java",cat:"Programming",about:"Core Java and object-oriented programming.",learned:["Classes, objects and methods","Inheritance and interfaces","Handling errors with exceptions"]},
  {src:"SIH.jpg",title:"Smart India Hackathon",cat:"Industry",about:"Part of my Smart India Hackathon journey, working on a real problem statement as a team.",learned:["Breaking down a problem statement","Improving a design from mentor feedback","Presenting an idea clearly"]},
  {src:"python1.jpg",title:"Python Fundamentals",cat:"Programming",about:"The building blocks of Python.",learned:["Variables, types and control flow","Writing functions","Solving small problems in code"]},
  {src:"python2.jpg",title:"Python: Data Handling",cat:"Programming",about:"Working with Python's built-in data structures.",learned:["Lists, tuples, sets and dictionaries","String processing","Reading and writing files"]},
  {src:"python3.jpg",title:"Python: Further Concepts",cat:"Programming",about:"Structuring larger Python programs.",learned:["Modules and packages","Exception handling","Object-oriented basics"]},
  {src:"DS-1.jpg",title:"Data Structures",cat:"Programming",about:"Organising data so programs can use it efficiently.",learned:["Arrays and linked lists","Stacks and queues","Choosing a structure for a task"]},
  {src:"DS-2.jpg",title:"Advanced Data Structures",cat:"Programming",about:"Non-linear structures and the algorithms around them.",learned:["Trees and graphs","Searching and sorting","Comparing time complexity"]},
  {src:"DBMS-1.jpg",title:"Database Management Systems",cat:"Database",about:"How relational databases store and protect data.",learned:["Tables, keys and relationships","Writing SQL queries","Why normalisation matters"]},
  {src:"DBMS-2.jpg",title:"Database Design and SQL",cat:"Database",about:"Going further with queries and design.",learned:["Joins and aggregate queries","Transactions","Designing a clean schema"]},
  {src:"DBMS-no sql.jpg",title:"NoSQL Databases",cat:"Database",about:"Databases beyond the relational model.",learned:["Document and key-value stores","How NoSQL differs from SQL","When each one fits"]},
  {src:"SE.jpg",title:"Software Engineering and Agile",cat:"Programming",about:"How software is planned, built and improved in teams.",learned:["The software development life cycle","Working in short sprints","Gathering and refining requirements"]}]
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* theme toggle with circular reveal */
const tb=$('#theme');
const apply=t=>{root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
tb.onclick=()=>{
 const t=root.dataset.theme==='dark'?'light':'dark';
 if(!document.startViewTransition||calm)return apply(t);
 const r=tb.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 document.startViewTransition(()=>apply(t)).ready.then(()=>root.animate(
  {clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},
  {duration:700,easing:'cubic-bezier(.22,1,.36,1)',pseudoElement:'::view-transition-new(root)'}));
};

/* nav */
const hd=$('#hd'),links=$('#links'),bg=$('#burger');
bg.onclick=()=>{const o=links.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
$$('.links a').forEach(a=>a.onclick=()=>{links.classList.remove('open');bg.setAttribute('aria-expanded',false)});
let ly=0;
addEventListener('scroll',()=>{
 const y=scrollY,h=root.scrollHeight-innerHeight;
 $('#bar').style.transform='scaleX('+(h>0?y/h:0)+')';
 hd.classList.toggle('hide',y>ly&&y>220&&!links.classList.contains('open'));ly=y;
},{passive:true});

/* links, year */
const rb=$('#rb');rb.removeAttribute('href');rb.removeAttribute('target');rb.tabIndex=0;rb.setAttribute('role','button');rb.textContent='Resume 🔒';
rb.onclick=()=>{rb.textContent='Temporarily locked';rb.classList.add('shake');setTimeout(()=>{rb.textContent='Resume 🔒';rb.classList.remove('shake')},1800)};
rb.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();rb.click()}};
$('#yr').textContent=new Date().getFullYear();

/* rotating role */
const roles=["Cloud Computing Enthusiast","ECE Undergraduate","Hardware + Software Builder"];let ri=0;
setInterval(()=>{ri=(ri+1)%roles.length;const s=$('#role');s.textContent=roles[ri];s.style.animation='none';void s.offsetWidth;s.style.animation=''},2800);

/* split text: headings by word, hero name by letter */
$$('h2.rv').forEach(h=>{const t=h.textContent.trim();h.classList.add('sp');h.setAttribute('aria-label',t);
 h.innerHTML=t.split(/\s+/).map((x,i)=>'<span class="w" aria-hidden="true"><span style="--i:'+i+'">'+x+'</span></span>').join(' ')});
$('h1').setAttribute('aria-label','Namonarayanan K.');
$$('h1 .ln>span').forEach(s=>{s.innerHTML=[...s.textContent].map(c=>'<span class="ch" aria-hidden="true">'+c+'</span>').join('')});
const chars=$$('.ch');
$$('.tl li').forEach((e,i)=>e.style.setProperty('--i',i));
$$('.facts div').forEach((e,i)=>e.style.setProperty('--i',i));

/* scroll reveal */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));

/* image finder: tries your file name in common folders and spellings (jpg/jpeg/png/webp, upper/lower case) */
const DIRS=['','images/','img/','assets/','photos/','certs/','certificates/'],hints={};
function findImg(name,key){
 const m=name.match(/^(.*?)(\.[a-z0-9]+)?$/i),b=m[1],e=m[2]||'.jpg';
 const exts=[...new Set([e,e.toLowerCase(),'.jpg','.jpeg','.png','.webp','.JPG','.PNG','.jpg.jpg','.jpeg.jpg','.png.png'])],bases=[...new Set([b,b.toLowerCase()])];
 const dirs=hints[key]!=null?[hints[key],...DIRS.filter(d=>d!==hints[key])]:DIRS;
 const list=dirs.flatMap(d=>bases.flatMap(x=>exts.map(y=>({d,u:d+x+y}))));
 return new Promise(res=>{(function go(i){if(i>=list.length){console.warn('Image not found: '+name);return res(null)}
  const im=new Image();im.onload=()=>{hints[key]=list[i].d;res({url:encodeURI(list[i].u),w:im.naturalWidth,h:im.naturalHeight})};im.onerror=()=>go(i+1);im.src=encodeURI(list[i].u)})(0)})}

/* profile photo: card takes the photo's own shape (square to 3:2), no blur */
(async()=>{for(const n of [CONFIG.photo,'img1.jpg','pic1.jpg','photo.jpg','profile.jpg']){const r=await findImg(n,'p');
 if(r){const p=$('#pic');p.src=r.url;p.style.objectPosition=CONFIG.photoFocus;p.hidden=false;$('#prof').style.aspectRatio=Math.min(1.5,Math.max(1,r.w/r.h)).toFixed(3);return}}
 const nf=document.createElement('p');nf.className='nf';nf.textContent='Photo not found. Keep img1.jpg in the same folder as this page.';$('#prof').appendChild(nf)})();

function burst(){const b=$('#led').getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2;
 for(let i=0;i<18;i++){const d=document.createElement('i');d.className='bp';d.style.left=cx+'px';d.style.top=cy+'px';document.body.appendChild(d);
  const a=i/18*Math.PI*2,r=50+Math.random()*55;
  d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*r+'px,'+Math.sin(a)*r+'px) scale(.2)',opacity:0}],{duration:700+Math.random()*300,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>d.remove()}}
/* ===== logic gate game: Y = (A XOR B) AND C ===== */
const sw=$$('.sw'),st=[0,0,0],prof=$('#prof'),lab=$('.lab');let solved=false;
function render(){
 const x=st[0]^st[1],y=x&st[2];
 $('#wA').classList.toggle('on',!!st[0]);$('#wB').classList.toggle('on',!!st[1]);
 $('#wX').classList.toggle('on',!!x);$('#wC').classList.toggle('on',!!st[2]);$('#wY').classList.toggle('on',!!y);
 sw.forEach((e,i)=>{e.classList.toggle('on',!!st[i]);e.setAttribute('aria-checked',!!st[i])});
 $('#led').classList.toggle('on',!!y);
 if(y&&!solved){solved=true;prof.classList.replace('locked','open');lab.classList.add('solved');if(!calm)burst()}
 $('#state').textContent=solved?(y?'Y = 1. Profile unlocked.':'Profile unlocked. Reset to play again.'):'Y = '+y+'. Flip the switches.';
}
sw.forEach((e,i)=>{
 const flip=()=>{st[i]^=1;render();navigator.vibrate&&navigator.vibrate(12)};
 e.onclick=flip;
 e.onkeydown=k=>{if(k.key===' '||k.key==='Enter'){k.preventDefault();flip()}};
});
$('#reset').onclick=()=>{st.fill(0);solved=false;prof.classList.replace('open','locked');lab.classList.remove('solved');render()};
render();

/* certificates: text list; the image loads only on its own page */
const certs=CONFIG.certificates,cw=$('#certs');let cat='All';
certs.forEach((c,i)=>{const a=document.createElement('a');a.className='it';a.href='#/certificate/'+(i+1);
 a.innerHTML='<small>'+String(i+1).padStart(2,'0')+'</small><b>'+c.title+'</b><span>'+c.cat+'</span><i aria-hidden="true">&rarr;</i>';c.el=a;cw.appendChild(a)});
['All',...new Set(certs.map(c=>c.cat))].forEach(k=>{const b=document.createElement('button');b.type='button';
 b.innerHTML=k+'<small>'+(k==='All'?certs.length:certs.filter(c=>c.cat===k).length)+'</small>';
 b.className=k===cat?'on':'';b.setAttribute('aria-pressed',k===cat);
 b.onclick=()=>{cat=k;[...b.parentNode.children].forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});certs.forEach(c=>c.el.hidden=!(k==='All'||c.cat===k))};
 $('#cflt').appendChild(b)});

/* projects: each one is a report */
const PJ=[
 {id:'milk-can',cat:'hw',title:'Milk Can Cooling Wrap',status:'Prototype and testing · SIH26110',
  lede:"A low-cost wrap that fits over a farmer's existing 30 to 40 L milk can, designed to slow warming without continuous electricity.",
  parts:[['Problem',"Small dairy farmers need to hold milk at 4 to 8 °C for 6 to 12 hours, using something light, cheap, food safe and easy to clean. This is the target set by the problem statement."],
   ['Approach',"We first considered a new can with electronics. We changed to a retrofit wrap, because farmers can keep the can they already own."],
   ['Design',['Sides, outside to inside: waterproof fabric, foam insulation, quilted PCM pockets, inner lining','Base: a rigid ring stack that keeps the can’s weight off the PCM pack','Top: drawstring at the shoulder and an elastic lid cover']],
   ['Testing plan',['Room temperature, with and without the pack','Outdoors, with and without the pack','Milk and ambient temperature logged every 15 to 30 minutes']],
   ['What I learned',"Adoption matters as much as engineering. Insulation slows the heat coming in, while the PCM absorbs it, so the two have to work together."]]},
 {id:'heat-detection',cat:'hw',title:'Smart Heat Detection System',status:'Completed',
  lede:'A sensor-based system that watches temperature and flags abnormal heat early.',
  parts:[['Problem','Overheating often goes unnoticed until damage is done.'],['How it works',['A sensor reads the temperature','The reading is compared with a safe limit','Crossing the limit raises a flag']],['What I learned','Choosing a sensible limit is important: too low gives false alarms, too high warns late.']]},
 {id:'rfid-attendance',cat:'hw',title:'RFID Attendance System',status:'Completed',
  lede:'Contactless attendance: scan a tag and the entry is recorded automatically.',
  parts:[['Problem','Marking attendance by hand takes time and is easy to get wrong.'],['How it works',['Each person has an RFID tag','The reader picks up the tag’s ID','The ID is matched and the entry is saved']],['What I learned','Connecting a hardware reader to stored records, and why each ID must be unique.']]},
 {id:'steganography',cat:'sw',title:'Image Steganography',status:'Completed',
  lede:'Hides a message inside an ordinary image and extracts it again.',
  parts:[['Problem','Encryption hides the meaning of a message. Steganography hides that a message exists.'],['How it works',['The message is turned into bits','Each bit replaces the lowest bit of a pixel value','The change is too small to see, and reading those bits rebuilds the message']],['Limits','Lossy compression such as JPEG destroys the hidden bits, and this method alone does not encrypt the message.']],demo:true},
 {id:'civicaid',cat:'sw',title:'CivicAid x Gram Sahayak',status:'Concept',
  lede:'One platform that helps people find the government welfare schemes they may qualify for.',
  parts:[['Problem','Many eligible people do not know which schemes exist or which documents they need.'],['Planned solution',['A web app and a WhatsApp bot','Five simple questions','Tamil and English, with voice support','Benefits, documents and apply links for each scheme']],['Next step','Build a working prototype for a hackathon.']]}
];
PJ.forEach((p,i)=>{const a=document.createElement('a');a.className='pj it rv';a.dataset.cat=p.cat;a.href='#/project/'+p.id;
 a.innerHTML='<small>'+String(i+1).padStart(2,'0')+'</small><b>'+p.title+'</b><span>'+PX[p.id][0]+' · '+p.status+'<br>'+PX[p.id][1]+'</span><i aria-hidden="true">&rarr;</i>';$('#plist').appendChild(a)});

/* contact form -> email */
$('#form').onsubmit=async e=>{
 e.preventDefault();const f=e.target,m=$('#msg'),b=$('#send');
 b.disabled=true;b.textContent='Sending...';m.textContent='';
 try{
  const r=await fetch('https://formsubmit.co/ajax/'+CONFIG.email,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
   body:JSON.stringify({name:f.name.value,email:f.email.value,message:f.message.value,_subject:'Portfolio message from '+f.name.value,_replyto:f.email.value,_honey:f._honey.value})});
  const j=await r.json();
  if(r.ok&&(j.success===true||j.success==='true')){m.style.color='var(--at)';m.textContent='Message sent. I will reply soon.';f.reset()}else throw 0;
 }catch(x){m.style.color='#ff7a7a';m.innerHTML='Could not send. Email me at <a href="mailto:'+CONFIG.email+'"><u>'+CONFIG.email+'</u></a>.'}
 b.disabled=false;b.textContent='Send message';
};

/* keys 1/2/3 flip the switches */
addEventListener('keydown',e=>{if(/^[123]$/.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!/input|textarea/i.test(e.target.tagName))sw[e.key-1].dispatchEvent(new Event('click'))});

/* projects accordion */


/* scrollspy */
const spy=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)$$('.links a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+x.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>spy.observe(s));

/* pointer reactions (mouse only) */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!calm){
 const top=$('#top');let raf=0;
 addEventListener('pointermove',e=>{
  if(raf)return;raf=requestAnimationFrame(()=>{raf=0;
   const t=top.getBoundingClientRect();
   if(t.bottom>0){top.style.setProperty('--hx',(e.clientX-t.left)+'px');top.style.setProperty('--hy',(e.clientY-t.top)+'px');
    const r=lab.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,near=Math.abs(x)<1&&Math.abs(y)<1;
    lab.style.setProperty('--rx',near?(-y*6).toFixed(2)+'deg':'0deg');lab.style.setProperty('--ry',near?(x*6).toFixed(2)+'deg':'0deg')}
   chars.forEach(c=>{const r=c.getBoundingClientRect(),d=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2));c.style.setProperty('--k',Math.max(0,1-d/130).toFixed(2))});
     })});
 document.addEventListener('pointerleave',()=>{lab.style.setProperty('--rx','0deg');lab.style.setProperty('--ry','0deg');chars.forEach(c=>c.style.setProperty('--k',0))});
}

/* view counter: counts up from 0 (free public counter services; a browser counts once per 24h) */
function countUp(n){const el=$('#vn');$('#vc').hidden=false;el.textContent='0';const t0=performance.now();
 (function f(t){const p=Math.min(1,(t-t0)/1300);el.textContent=Math.round(n*(1-Math.pow(1-p,4))).toLocaleString();if(p<1)requestAnimationFrame(f)})(t0)}
(async()=>{
 const NS='namonarayanan-portfolio',KEY='visits';let last=0;try{last=+localStorage.getItem('vt')||0}catch(e){}
 const hit=Date.now()-last>864e5;
 const apis=[['https://abacus.jasoncameron.dev/'+(hit?'hit':'get')+'/'+NS+'/'+KEY,j=>j.value],['https://api.counterapi.dev/v1/'+NS+'/'+KEY+'/'+(hit?'up':''),j=>j.count]];
 for(const [u,pick] of apis){try{const r=await fetch(u);if(!r.ok)continue;const n=pick(await r.json());
  if(typeof n==='number'){if(hit)try{localStorage.setItem('vt',Date.now())}catch(e){}setTimeout(()=>countUp(n),root.classList.contains('wait')?1800:0);return}}catch(e){}}
})();

/* magnetic buttons */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!calm)$$('.btn,.mini,.ib').forEach(b=>{
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--bx',((e.clientX-r.left-r.width/2)*.22).toFixed(1)+'px');b.style.setProperty('--by',((e.clientY-r.top-r.height/2)*.22).toFixed(1)+'px')});
 b.addEventListener('pointerleave',()=>{b.style.removeProperty('--bx');b.style.removeProperty('--by')})});

/* hero card drifts slower than the page */
if(!calm)addEventListener('scroll',()=>{const y=scrollY;if(y<innerHeight*1.2)lab.style.translate='0 '+(-y*.07).toFixed(1)+'px'},{passive:true});

/* back to top */
(function(){const u=$('#up');addEventListener('scroll',()=>u.classList.toggle('show',scrollY>700),{passive:true});
 u.onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'})})();

/* stats count up when visible */
$('#nc').dataset.n=CONFIG.certificates.length;
const cio=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;cio.unobserve(x.target);const el=x.target,n=+el.dataset.n,t0=performance.now();
 if(calm){el.textContent=n;return}
 (function f(t){const p=Math.min(1,(t-t0)/1200);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('.stats b[data-n]').forEach(b=>cio.observe(b));

/* project filter */
const pjs=$$('.pj');
$$('#projects .flt button').forEach(b=>b.onclick=()=>{
 $$('#projects .flt button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
 pjs.forEach(p=>{const ok=b.dataset.f==='all'||p.dataset.cat===b.dataset.f;p.classList.toggle('gone',!ok);if(ok){p.classList.remove('fx');void p.offsetWidth;p.classList.add('fx')}})});

/* copy buttons */
const toast=document.createElement('div');toast.id='toast';toast.setAttribute('role','status');document.body.appendChild(toast);let tt;
$$('.cp').forEach(b=>b.onclick=async()=>{const v=b.dataset.c;
 try{await navigator.clipboard.writeText(v)}catch(e){const t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(_){}t.remove()}
 say('Copied: '+v)});
function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),1800)}

/* skills by category: [name, note, project index] */
const SK={
 Programming:[['C','Learned in 2023.'],['Python','Learned in 2023.']],
 Database:[['SQL','Learned in 2026.'],['DBMS','Relational and NoSQL concepts.']],
 Cloud:[['Cloud Computing','Learned in 2026. Looking for an internship in it.'],['Cloud Certifications','Collecting since 2026.']],
 Electronics:[['RFID','RFID Attendance System','rfid-attendance'],['Sensors','Smart Heat Detection System','heat-detection'],['Thermal Design','Milk Can Cooling Wrap','milk-can']],
 Languages:[['Tamil','Spoken language.'],['Japanese','Spoken language.'],['English','Spoken language.']]
};
const tabs=$('#tabs'),panel=$('#panel');
function pick(k){
 [...tabs.children].forEach(t=>{const on=t.dataset.k===k;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});
 panel.setAttribute('aria-label',k);panel.textContent='';
 SK[k].forEach(([n,note,p],i)=>{const link=p!==undefined,r=document.createElement(link?'button':'div');r.className='row-s';r.style.setProperty('--i',i);
  r.innerHTML='<b>'+n+'</b><span>'+(link?'Used in '+note:note)+'</span><i aria-hidden="true">'+(link?'&rarr;':'')+'</i>';
  if(link){r.type='button';r.onclick=()=>location.hash='#/project/'+p}
  panel.appendChild(r)});
}
Object.keys(SK).forEach(k=>{const t=document.createElement('button');t.type='button';t.setAttribute('role','tab');t.dataset.k=k;t.innerHTML=k+'<small>'+SK[k].length+'</small>';t.onclick=()=>{pick(k);arm()};tabs.appendChild(t)});
tabs.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const a=[...tabs.children],t=a[(a.indexOf(document.activeElement)+d+a.length)%a.length];t.focus();t.click()};
pick('Programming');
/* auto switch: the progress line drives it, so pausing the line pauses the switch */
const sbox=$('#sbox');
function arm(){if(calm)return;sbox.classList.remove('auto');void sbox.offsetWidth;sbox.classList.add('auto')}
tabs.addEventListener('animationend',e=>{if(e.animationName!=='fill')return;const k=Object.keys(SK),cur=tabs.querySelector('[aria-selected=true]').dataset.k;pick(k[(k.indexOf(cur)+1)%k.length])});
sbox.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')sbox.classList.add('hold')});
sbox.addEventListener('pointerleave',()=>sbox.classList.remove('hold'));
sbox.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))sbox.classList.add('hold')});
sbox.addEventListener('focusout',()=>sbox.classList.remove('hold'));
new IntersectionObserver(es=>es[0].isIntersecting?arm():sbox.classList.remove('auto'),{threshold:.3}).observe(sbox);
/* moving skill strip: two identical halves for a seamless loop */
(function(){const n=Object.entries(SK).filter(([k])=>k!=='Languages').flatMap(([,v])=>v.map(x=>x[0])).filter(x=>x!=='Cloud Certifications');
 const ul='<ul>'+[...n,...n].map(x=>'<li>'+x+'</li>').join('')+'</ul>';$('#track').innerHTML=ul+ul})();

/* social links */
[['li','linkedin'],['ig','instagram']].forEach(([id,k])=>{const a=$('#'+id);
 if(CONFIG[k])a.href=CONFIG[k];else{a.href='#contact';a.removeAttribute('target');a.classList.add('off');a.onclick=e=>{e.preventDefault();say('Link not added yet')}}});

/* steganography demo (shown on its report page) */
const demo=document.createElement('div');demo.className='sg';
(function(){const d=demo;
 d.innerHTML='<input maxlength="60" placeholder="Type a secret message" aria-label="Secret message"><canvas width="240" height="120" role="img" aria-label="Demo picture that carries the message"></canvas><button type="button">Hide in image</button><button type="button">Extract</button><p aria-live="polite"></p>';
 const c=d.querySelector('canvas'),x=c.getContext('2d',{willReadFrequently:true}),inp=d.querySelector('input'),out=d.querySelector('p'),[h,e]=d.querySelectorAll('button');
 const g=x.createLinearGradient(0,0,240,120);g.addColorStop(0,'#1f2a44');g.addColorStop(1,'#e8c268');x.fillStyle=g;x.fillRect(0,0,240,120);let done=false;
 h.onclick=()=>{const m=new TextEncoder().encode(inp.value);if(!m.length){out.textContent='Type a message first.';return}
  if(m.length>255){out.textContent='Message is too long.';return}
  const bits=[m.length,...m].map(n=>n.toString(2).padStart(8,'0')).join(''),im=x.getImageData(0,0,240,120);
  [...bits].forEach((b,i)=>im.data[i*4]=(im.data[i*4]&254)|+b);x.putImageData(im,0,0);done=true;inp.value='';out.textContent='Hidden. The picture looks the same. Press Extract.'};
 e.onclick=()=>{if(!done){out.textContent='Hide a message first.';return}
  const px=x.getImageData(0,0,240,120).data,byte=k=>{let v=0;for(let i=0;i<8;i++)v=v*2+(px[(k*8+i)*4]&1);return v};
  out.textContent='Message: '+new TextDecoder().decode(new Uint8Array(byte(0)).map((_,i)=>byte(i+1)))};
})();

const PG={"heat-detection": ["reports/heat-detection-01.jpg", "reports/heat-detection-02.jpg", "reports/heat-detection-03.jpg", "reports/heat-detection-04.jpg", "reports/heat-detection-05.jpg", "reports/heat-detection-06.jpg", "reports/heat-detection-07.jpg", "reports/heat-detection-08.jpg", "reports/heat-detection-09.jpg", "reports/heat-detection-10.jpg", "reports/heat-detection-11.jpg", "reports/heat-detection-12.jpg", "reports/heat-detection-13.jpg"], "rfid-attendance": ["reports/rfid-attendance-01.jpg", "reports/rfid-attendance-02.jpg", "reports/rfid-attendance-03.jpg", "reports/rfid-attendance-04.jpg", "reports/rfid-attendance-05.jpg", "reports/rfid-attendance-06.jpg", "reports/rfid-attendance-07.jpg", "reports/rfid-attendance-08.jpg", "reports/rfid-attendance-09.jpg", "reports/rfid-attendance-10.jpg", "reports/rfid-attendance-11.jpg", "reports/rfid-attendance-12.jpg", "reports/rfid-attendance-13.jpg", "reports/rfid-attendance-14.jpg", "reports/rfid-attendance-15.jpg", "reports/rfid-attendance-16.jpg", "reports/rfid-attendance-17.jpg"], "steganography": ["reports/steganography-01.jpg", "reports/steganography-02.jpg", "reports/steganography-03.jpg", "reports/steganography-04.jpg", "reports/steganography-05.jpg", "reports/steganography-06.jpg", "reports/steganography-07.jpg", "reports/steganography-08.jpg", "reports/steganography-09.jpg", "reports/steganography-10.jpg", "reports/steganography-11.jpg", "reports/steganography-12.jpg", "reports/steganography-13.jpg", "reports/steganography-14.jpg", "reports/steganography-15.jpg", "reports/steganography-16.jpg", "reports/steganography-17.jpg", "reports/steganography-18.jpg", "reports/steganography-19.jpg", "reports/steganography-20.jpg", "reports/steganography-21.jpg", "reports/steganography-22.jpg", "reports/steganography-23.jpg", "reports/steganography-24.jpg", "reports/steganography-25.jpg", "reports/steganography-26.jpg", "reports/steganography-27.jpg", "reports/steganography-28.jpg", "reports/steganography-29.jpg", "reports/steganography-30.jpg", "reports/steganography-31.jpg", "reports/steganography-32.jpg"]};
function split(it){
 const d=PX[it.id],h=(t,b)=>'<h2>'+t+'</h2>'+b,info=it.parts.filter(p=>p[0]!=='What I learned').map(([t,b])=>h(t,list(b))).join('');
 const head='<p class="eb">'+d[0]+' · '+it.status+'</p><h1>'+it.title+'</h1><p class="lede">'+it.lede+'</p>';
 if(it.id==='civicaid')return head+'<div class="split"><div class="side">'+info+'</div><div class="side"><h2>Status</h2><p>Learning.</p></div></div>';
 let left;
 if(PG[it.id])left='<div class="view" tabindex="0" aria-label="Project report">'+PG[it.id].map((u,i)=>'<img loading="lazy" src="'+u+'" alt="Report page '+(i+1)+'">').join('')+'</div><p><a class="btn" href="reports/'+it.id+'.pdf" target="_blank" rel="noopener">Open full report</a></p>';
 else left='<div class="deck">'+[['SIH 2026',it.title]].concat(it.parts.filter(p=>p[0]!=='What I learned')).map(([t,b],i)=>'<div class="slide"'+(i?' hidden':'')+'><h3>'+t+'</h3>'+list(b)+'</div>').join('')+'<div class="nv"><button type="button" class="btn" data-s="-1">Previous</button><span></span><button type="button" class="btn" data-s="1">Next</button></div></div>';
 const right=(PG[it.id]?info:h('About',list(it.lede))+h('My role','<p>Team leader of our Smart India Hackathon team.</p>'))+h('What I learned',list(d[2]))+(it.id==='steganography'?h('Reference','<p><a class="paper" href="reports/base-paper.pdf" target="_blank" rel="noopener">Base paper</a></p>'):'');
 return head+'<div class="split"><div>'+left+'</div><div class="side">'+right+'</div></div>';
}
function deck(){const s=[...page.querySelectorAll('.slide')];if(!s.length)return;let n=0;const c=page.querySelector('.nv span'),show=k=>{n=(k+s.length)%s.length;s.forEach((e,i)=>e.hidden=i!==n);c.textContent=(n+1)+' / '+s.length};
 page.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>show(n+ +b.dataset.s));show(0)}
/* detail pages: #/project/id and #/certificate/number */
const page=$('#page'),main=$('#main'),title=document.title;let homeY=0;
const list=a=>Array.isArray(a)?'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'<p>'+a+'</p>';
const jump=y=>scrollTo({top:y,behavior:'instant'});
function pn(type,i,L,key){const a=L[(i-1+L.length)%L.length],b=L[(i+1)%L.length];
 return '<div class="pn"><a href="#/'+type+'/'+key(a,(i-1+L.length)%L.length)+'">&larr; '+a.title+'</a><a style="text-align:right" href="#/'+type+'/'+key(b,(i+1)%L.length)+'">'+b.title+' &rarr;</a></div>'}
function route(){
 const m=location.hash.match(/^#\/(project|certificate)\/(.+)$/);
 if(!m){if(page.hidden)return;page.hidden=true;main.hidden=false;document.title=title;
  const t=location.hash.length>1&&document.getElementById(location.hash.slice(1));
  t?t.scrollIntoView({behavior:'instant'}):jump(homeY);return}
 const isP=m[1]==='project',i=isP?PJ.findIndex(p=>p.id===m[2]):+m[2]-1,it=(isP?PJ:certs)[i];
 if(!it){location.hash='';return}
 if(page.hidden)homeY=scrollY;
 const back='<a class="back" href="#'+(isP?'projects':'certificates')+'">&larr; All '+(isP?'projects':'certificates')+'</a>';
 if(isP){page.innerHTML=back+split(it)+pn('project',i,PJ,a=>a.id);deck();
  if(it.demo){const x=document.createElement('div');x.innerHTML='<h2>Try it</h2>';x.appendChild(demo);page.querySelector('.side').appendChild(x)}}
 else{page.innerHTML=back+'<div class="dl"><div class="shot">Loading…</div><div><p class="eb">'+it.cat+'</p><h1>'+it.title+'</h1><h2>About</h2><p>'+it.about+'</p><h2>What I learned</h2>'+list(it.learned)+'</div></div>'+pn('certificate',i,certs,(a,n)=>n+1);
  const box=page.querySelector('.shot');
  findImg(it.src,'c').then(r=>{if(!box.isConnected)return;box.innerHTML=r?'<a href="'+r.url+'" target="_blank" rel="noopener" aria-label="Open full size"><img src="'+r.url+'" alt="'+it.title+' certificate"></a>':'Certificate image not found.<br>Expected file: '+it.src})}
 main.hidden=true;page.hidden=false;document.title=it.title+' | Namonarayanan K';hd.classList.remove('hide');jump(0);
}
addEventListener('hashchange',route);route();

/* local time */
(function(){const t=()=>{$('#tm').textContent='Tenkasi · '+new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'}).toUpperCase()+' IST'};t();setInterval(t,30000)})();
