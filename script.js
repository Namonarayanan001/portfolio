/* ===== EDIT THESE ===== */
const CONFIG={
 photo:"img1.jpg",          // your photo, same folder as index.html
 resumeUrl:"resume.pdf",
 github:"",                 // https://github.com/yourname
 linkedin:"",               // https://linkedin.com/in/yourname
 email:"namo15048@gmail.com",
 certificates:[
  {src:"BHARATH_IV.jpg",title:"IV at BSNL"},{src:"IOT4.0.jpg",title:"IOT4.0"},{src:"IOT.jpg",title:"IOT"},
  {src:"JAVA.jpg",title:"Programming in Java"},{src:"SIH.jpg",title:"SIH"},{src:"python1.jpg",title:"Python 1"},
  {src:"python2.jpg",title:"Python 2"},{src:"python3.jpg",title:"Python 3"},{src:"DS-1.jpg",title:"Data Structures"},
  {src:"DS-2.jpg",title:"Data Structures 2"},{src:"DBMS-1.jpg",title:"DBMS"},{src:"DBMS-2.jpg",title:"DBMS 2"},
  {src:"DBMS-no sql.jpg",title:"NoSQL in databases"},{src:"SE.jpg",title:"Software engineering and agile development"}]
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
$('#rb').href=CONFIG.resumeUrl;
if(CONFIG.github){$('#gh').href=CONFIG.github;$('#gh').hidden=false}
if(CONFIG.linkedin){$('#li').href=CONFIG.linkedin;$('#li').hidden=false}
$('#yr').textContent=new Date().getFullYear();

/* rotating role */
const roles=["Cloud Computing Enthusiast","ECE Undergraduate","Hardware + Software Builder"];let ri=0;
setInterval(()=>{ri=(ri+1)%roles.length;const s=$('#role');s.textContent=roles[ri];s.style.animation='none';void s.offsetWidth;s.style.animation=''},2800);

/* skills marquee */
const sk=["C","Python","SQL","Cloud Computing","RFID","Sensors","Steganography","PCM Cooling","Tamil","Telugu","English"];
$('#mq').innerHTML=[...sk,...sk].map(s=>'<span>'+s+'</span>').join('');

/* scroll reveal */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));

/* photo: tries your file name, then common variants */
(function(){const list=[...new Set([CONFIG.photo,'img1.jpg','img1.jpeg','img1.png','img1.webp','img1.JPG','img1.JPEG','img1.PNG','pic1.jpg','photo.jpg'])],pic=$('#pic');
 (function go(i){if(i>=list.length)return;const t=new Image();t.onload=()=>{pic.src=list[i];pic.hidden=false};t.onerror=()=>go(i+1);t.src=list[i]})(0)})();

/* ===== logic gate game: Y = (A XOR B) AND C ===== */
const sw=$$('.sw'),st=[0,0,0],prof=$('#prof'),lab=$('.lab');let solved=false;
function render(){
 const x=st[0]^st[1],y=x&st[2];
 $('#wA').classList.toggle('on',!!st[0]);$('#wB').classList.toggle('on',!!st[1]);
 $('#wX').classList.toggle('on',!!x);$('#wC').classList.toggle('on',!!st[2]);$('#wY').classList.toggle('on',!!y);
 sw.forEach((e,i)=>{e.classList.toggle('on',!!st[i]);e.setAttribute('aria-checked',!!st[i])});
 $('#led').classList.toggle('on',!!y);
 if(y&&!solved){solved=true;prof.classList.replace('locked','open');lab.classList.add('solved')}
 $('#state').textContent=solved?(y?'Y = 1. Profile unlocked.':'Profile unlocked. Reset to play again.'):'Y = '+y+'. Flip the switches.';
}
sw.forEach((e,i)=>{
 const flip=()=>{st[i]^=1;render();navigator.vibrate&&navigator.vibrate(12)};
 e.onclick=flip;
 e.onkeydown=k=>{if(k.key===' '||k.key==='Enter'){k.preventDefault();flip()}};
});
$('#reset').onclick=()=>{st.fill(0);solved=false;prof.classList.replace('open','locked');lab.classList.remove('solved');render()};
render();

/* certificates + lightbox */
const cw=$('#certs'),lb=$('#lb'),lim=lb.querySelector('img'),shown=CONFIG.certificates.filter(c=>c.src);let cur=0;
const openLb=i=>{cur=(i+shown.length)%shown.length;lim.src=shown[cur].src;lim.alt=shown[cur].title;$('#lbc').textContent=shown[cur].title+'  ·  '+(cur+1)+' / '+shown.length;lb.classList.add('on')};
CONFIG.certificates.forEach(c=>{
 const d=document.createElement('button');d.type='button';d.className='cert has';d.setAttribute('aria-label','View '+c.title);
 const im=new Image();im.alt=c.title;im.loading='lazy';im.src=c.src;d.appendChild(im);
 im.onerror=()=>{d.className='cert';d.textContent=c.title;d.onclick=null};
 d.onclick=()=>openLb(shown.indexOf(c));cw.appendChild(d)});
lb.onclick=e=>{if(e.target===lb||e.target.id==='lbx')lb.classList.remove('on')};
$('#lbp').onclick=e=>{e.stopPropagation();openLb(cur-1)};$('#lbn').onclick=e=>{e.stopPropagation();openLb(cur+1)};
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowRight')openLb(cur+1);if(e.key==='ArrowLeft')openLb(cur-1)});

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
$$('.pj').forEach(p=>{const b=p.querySelector('.ph');b.onclick=()=>{const o=p.classList.toggle('open');b.setAttribute('aria-expanded',o)}});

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
   const p=e.target.closest&&e.target.closest('.pj');
   if(p){const r=p.getBoundingClientRect();p.style.setProperty('--mx',(e.clientX-r.left)+'px');p.style.setProperty('--my',(e.clientY-r.top)+'px')}
  })});
 document.addEventListener('pointerleave',()=>{lab.style.setProperty('--rx','0deg');lab.style.setProperty('--ry','0deg')});
}

/* swipe in certificate preview */
let tx=0;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)openLb(cur+(d<0?1:-1))});
