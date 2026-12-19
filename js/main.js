(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ART={gold:'<i class="gem"></i><i class="sp s1"></i><i class="sp s2"></i><i class="sp s3"></i>',py:'<div class="win"><b></b><b></b><b></b><u style="width:72%"></u><u style="width:48%"></u><u style="width:62%"></u></div><span class="bub">Hi!</span>',pet:'<i class="paw"><s></s><s></s><s></s><s></s><em></em></i>',uni:'<svg viewBox="0 0 200 120" width="220" height="132"><g stroke="#60a5fa" stroke-width="2" fill="none"><path d="M100 22L55 62M100 22L145 62M55 62L30 100M55 62L80 100M145 62L120 100M145 62L170 100"/></g><g fill="#a78bfa"><circle class="nd" cx="100" cy="22" r="9"/><circle class="nd" cx="55" cy="62" r="8"/><circle class="nd" cx="145" cy="62" r="8"/><circle class="nd" cx="30" cy="100" r="7"/><circle class="nd" cx="80" cy="100" r="7"/><circle class="nd" cx="120" cy="100" r="7"/><circle class="nd" cx="170" cy="100" r="7"/></g></svg>'};
const chips=a=>a.map(x=>`<span class="chip">${esc(x)}</span>`).join("");
// ---- render content
$("#skillGrid").innerHTML=Object.entries(C.skills).map(([k,v])=>`<article class="glass card reveal tilt"><h3>${esc(k)}</h3><div class="chips">${v.map(x=>`<span class="chip big"><em>${esc(x[0])}</em>${esc(x)}</span>`).join("")}</div></article>`).join("");
$("#projectGrid").innerHTML=C.projects.map((p,i)=>`<article class="glass card proj reveal tilt"><div class="art ${p.art}" aria-hidden="true">${ART[p.art]}</div><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="chips">${chips(p.tech)}</div><div class="btns"><button class="btn primary sm" data-p="${i}">View Details</button>${p.github?`<a class="btn sm" href="${p.github}" target="_blank" rel="noopener">GitHub</a>`:""}${p.demo?`<a class="btn sm" href="${p.demo}" target="_blank" rel="noopener">Live Demo</a>`:""}</div></article>`).join("");
const tl=a=>a.map(e=>`<div class="tl reveal"><i></i><div class="glass"><h3>${esc(e.t)}</h3><b>${esc(e.s)}</b>${e.n?`<p class="muted">${esc(e.n)}</p>`:""}${e.f?`<ul>${e.f.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</div></div>`).join("");
$("#eduTl").innerHTML=tl(C.edu);$("#expTl").innerHTML=tl(C.exp);
const c=C.conf;$("#conf").innerHTML=`<div><p class="eyebrow">International Conference · ${esc(c.cat)}</p><h3>${esc(c.name)}</h3><p class="muted">${esc(c.uni)} · ${esc(c.date)}</p><blockquote>${esc(c.title)}</blockquote><p><b>Authors:</b></p><div class="chips">${chips(c.authors)}</div></div><div class="cyber" aria-hidden="true"><div class="orbitr"><i></i><i></i><i></i><i></i></div><div class="orbitr o2"><i></i><i></i><i></i></div><div class="shieldv"><span>ICyDD</span><small>2026</small></div></div>`;
$("#certGrid").innerHTML=C.certs.map(x=>`<article class="glass card cert reveal tilt"><div class="seal${x.sh?" shield":""}" aria-hidden="true">${esc(x.ic)}</div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></article>`).join("");
$("#yr").textContent=new Date().getFullYear();
// ---- modal
const m=$("#modal");let lastFocus;
document.addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;const p=C.projects[b.dataset.p];lastFocus=b;
 $("#mbody").innerHTML=`<div class="art ${p.art}" aria-hidden="true">${ART[p.art]}</div><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><h4>Highlights</h4><ul>${p.f.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="chips">${chips(p.tech)}</div>`;m.hidden=false;$("#close").focus();});
const closeM=()=>{m.hidden=true;lastFocus&&lastFocus.focus();};
$("#close").onclick=closeM;m.onclick=e=>{if(e.target===m)closeM()};addEventListener("keydown",e=>{if(e.key==="Escape"&&!m.hidden)closeM()});
// ---- loader, nav
addEventListener("load",()=>setTimeout(()=>$("#loader").classList.add("done"),reduce?0:600));
const burger=$("#burger"),menu=$("#menu");
burger.onclick=()=>{const o=menu.classList.toggle("open");burger.classList.toggle("open",o);burger.setAttribute("aria-expanded",o)};
$$("#menu a").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");burger.classList.remove("open");burger.setAttribute("aria-expanded",false)}));
const links=$$("#menu a"),ind=$("#ind");
function moveInd(a){if(!a||innerWidth<=860)return;ind.style.width=a.offsetWidth+"px";ind.style.transform=`translateX(${a.offsetLeft}px)`}
const secs=links.map(a=>$(a.getAttribute("href")));
function spy(){const y=scrollY+innerHeight*.35;let cur=0;secs.forEach((s,i)=>{if(s.offsetTop<=y)cur=i});links.forEach((a,i)=>a.classList.toggle("active",i===cur));moveInd(links[cur])}
// ---- scroll effects
const prog=$("#progress"),top=$("#top");
addEventListener("scroll",()=>{const h=document.documentElement;prog.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+"%";top.classList.toggle("show",scrollY>600);$("#nav").classList.toggle("solid",scrollY>40);spy()},{passive:true});
addEventListener("resize",spy);spy();top.onclick=()=>scrollTo({top:0,behavior:reduce?"auto":"smooth"});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const sib=[...e.target.parentElement.children].indexOf(e.target);e.target.style.transitionDelay=reduce?"0s":Math.min(sib,6)*80+"ms";e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>io.observe(el));
// ---- typewriter
const tp=$("#typed");
if(reduce){tp.textContent=C.roles.join(" · ")}else{let r=0,i=0,del=false;(function t(){const w=C.roles[r];tp.textContent=w.slice(0,i);if(!del&&i===w.length){del=true;return setTimeout(t,1300)}if(del&&i===0){del=false;r=(r+1)%C.roles.length}i+=del?-1:1;setTimeout(t,del?35:80)})()}
// ---- tilt, magnetic, cursor (desktop, motion allowed)
if(fine&&!reduce){
 $$(".tilt").forEach(el=>{el.addEventListener("pointermove",e=>{const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`});el.addEventListener("pointerleave",()=>el.style.transform="")});
 $$(".mag").forEach(el=>{el.addEventListener("pointermove",e=>{const b=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-b.left-b.width/2)*.2}px,${(e.clientY-b.top-b.height/2)*.3}px)`});el.addEventListener("pointerleave",()=>el.style.transform="")});
 const cur=$("#cursor");cur.style.display="block";addEventListener("pointermove",e=>cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`,{passive:true});
}
// ---- particles
let mx=-999,my=-999;const mg=$(".mglow");
addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;if(fine&&!reduce)mg.style.transform=`translate(${mx}px,${my}px)`;const c=e.target.closest&&e.target.closest(".glass");if(c){const b=c.getBoundingClientRect();c.style.setProperty("--cx",e.clientX-b.left+"px");c.style.setProperty("--cy",e.clientY-b.top+"px")}},{passive:true});
$$("section").forEach(s=>io.observe($(".title",s)||s));
const cv=$("#bg"),cx=cv.getContext("2d");let W,H,P=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(innerWidth<700?28:60,Math.floor(W*H/22000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()*1.8+.4}))}
function draw(){cx.clearRect(0,0,W,H);P.forEach((p,i)=>{const dx=p.x-mx,dy=p.y-my,dd=dx*dx+dy*dy;let ox=0,oy=0;if(dd<14400&&dd>1){const f=(1-dd/14400)*2/Math.sqrt(dd);ox=dx*f;oy=dy*f}p.x=(p.x+p.vx+ox+W)%W;p.y=(p.y+p.vy+oy+H)%H;cx.fillStyle="rgba(167,139,250,.7)";cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill();for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<110){cx.strokeStyle=`rgba(99,102,241,${.18*(1-d/110)})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}});if(!reduce&&!document.hidden)requestAnimationFrame(draw)}
size();addEventListener("resize",size);draw();document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!reduce)draw()});
// ---- contact form
const f=$("#form"),st=$("#status");
f.addEventListener("submit",async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));const say=(t,ok)=>{st.textContent=t;st.className=ok?"ok":"err"};
 if(!d.name.trim()||!d.subject.trim()||!d.message.trim())return say("Please fill in every field.");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))return say("Please enter a valid email address.");
 if(!FORM_ENDPOINT){location.href=`mailto:ghaniakhan47816@gmail.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message+"\n\n— "+d.name+" ("+d.email+")")}`;return say("Form service not configured yet, so your email app was opened instead. See README to enable direct sending.",true)}
 try{const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify(d)});if(!r.ok)throw 0;f.reset();say("Thank you! Your message has been sent.",true)}catch{say("Sorry, the message could not be sent. Please email me directly.")}});
})();
