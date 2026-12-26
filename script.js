const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],WA="201014994070";
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer=matchMedia("(hover: hover) and (pointer: fine)").matches;
const P={
social:[{n:"باقة أساسية",p:"2,500",u:"جنيه / شهرياً",f:["إدارة منصات التواصل","تصميمات جذابة","مونتاج فيديوهات","نشر محتوى منتظم"]},{n:"باقة ستاندرد",p:"3,500",u:"جنيه / شهرياً",f:["إدارة منصات التواصل","تصميمات احترافية","مونتاج احترافي","متابعة التفاعل والنتائج"]},{n:"باقة بريميوم",p:"5,000",u:"جنيه / شهرياً",h:1,f:["إدارة شاملة لجميع المنصات","تصميمات إبداعية متميزة","مونتاج احترافي للفيديوهات","صناعة محتوى متكامل","تطوير الهوية البصرية"]},{n:"باقة مخصصة",p:"حسب هدفك",u:"",f:["حلول تسويقية مخصصة","تصميمات مبتكرة","استراتيجية محتوى مناسبة","أفكار إبداعية جديدة"]}],
stores:[{n:"Starter",p:"500",u:"جنيه",f:["فيديو واحد","تصوير احترافي","مونتاج احترافي"]},{n:"Basic",p:"1,350",u:"جنيه",f:["3 فيديوهات","تصوير احترافي","مونتاج احترافي"]},{n:"Pro",p:"2,000",u:"جنيه",f:["5 فيديوهات","تصوير احترافي","مونتاج احترافي","تصحيح ألوان وإضاءة"]},{n:"Premium",p:"4,000",u:"جنيه",f:["10 فيديوهات","تصوير احترافي","مونتاج احترافي","محتوى جاهز للنشر"]}],
teachers:[{n:"ساعة تصوير",p:"300",u:"جنيه",f:["ساعة تصوير في الشركة","تصوير احترافي"]},{n:"6 ساعات تصوير",p:"1,500",u:"جنيه",f:["6 ساعات تصوير فقط","تصوير احترافي"]},{n:"6 ساعات + 3 ريلز",p:"2,500",u:"جنيه",h:1,f:["6 ساعات تصوير","2 ريلز في الشركة","1 ريلز في الحصة","محتوى يليق بطلابك"]}],
content:[{n:"Starter",p:"600",u:"جنيه",f:["تصوير فيديو واحد","مونتاج احترافي","تصحيح ألوان وإضاءة"]},{n:"Basic",p:"1,500",u:"جنيه",f:["تصوير 3 فيديوهات","مونتاج احترافي لكل فيديو","تصحيح ألوان وصوت","إضافة مؤثرات وانتقالات"]},{n:"Pro",p:"2,750",u:"جنيه",h:1,f:["تصوير 5 فيديوهات","مونتاج احترافي","تنويع زوايا التصوير","معالجة ألوان وصوت","إضافة عناوين وحركات"]},{n:"Premium",p:"5,000",u:"جنيه",f:["تصوير 10 فيديوهات","مونتاج احترافي بالكامل","تنويع الأفكار وزوايا التصوير","معالجة ألوان وصوت","محتوى جاهز للنشر"]},{n:"Elite",p:"5,700",u:"جنيه",f:["تصوير 12 فيديو","مونتاج احترافي","أفكار متنوعة للمحتوى","معالجة ألوان وصوت","جرافيك وعناوين احترافية"]}],
podcast:[{n:"Starter",p:"1,200",u:"جنيه",f:["مدة التصوير: ساعة ونصف","تجهيز الشركة للتسجيل","تجربة الصوت قبل بداية التسجيل"]},{n:"Standard",p:"1,500",u:"جنيه",f:["مدة التصوير: ساعتين","تجهيز الشركة","تجربة الصوت والإضاءة","وقت إضافي للمحتوى والحلقات"]},{n:"Professional",p:"2,100",u:"جنيه",f:["مدة التصوير: 3 ساعات","تجهيز كامل للشركة","مناسبة لتسجيل أكثر من حلقة","مرونة أكبر في التصوير"]},{n:"Premium",p:"2,700",u:"جنيه",h:1,f:["مدة التصوير: 4 ساعات","تجهيز كامل للشركة","مناسبة لصناعة المحتوى والبرامج","وقت كافٍ لتسجيل عدة حلقات"]}]};
const CN={social:"إدارة السوشيال ميديا",stores:"تصوير المحلات التجارية",teachers:"تصوير المدرسين",content:"صناعة المحتوى",podcast:"البودكاست"};
const ICONS={
chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
store:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v10h16V10M3 6l1.5-3h15L21 6c0 1.7-1.3 3-3 3-1.2 0-2.2-.7-2.7-1.7C14.8 8.3 13.5 9 12 9s-2.8-.7-3.3-1.7C8.2 8.3 7.2 9 6 9 4.3 9 3 7.7 3 6zM9.5 20v-6h5v6"/></svg>',
book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6c-1.5-1.5-4-2-8-2v14c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2V4c-4 0-6.5.5-8 2zm0 0v14"/></svg>',
play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg>',
mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/></svg>'};
const S=[["chart","إدارة السوشيال ميديا","إدارة المنصات، تخطيط المحتوى، التصميم، النشر ومتابعة التفاعل."],["store","تصوير المحلات التجارية","فيديوهات تبرز منتجاتك وتفاصيل المكان."],["book","تصوير المدرسين","تصوير احترافي للحصص والريلز والمحتوى التعليمي."],["play","صناعة المحتوى","أفكار وتصوير ومونتاج فيديوهات جاهزة للنشر."],["mic","البودكاست","تجهيز الصوت والإضاءة والمساحة لحلقات بجودة مميزة."],["spark","حلول مخصصة","عرض يناسب هدفك واحتياجات مشروعك وميزانيتك."]];
$("#sg").innerHTML=S.map((s,i)=>`<article class="sv tilt rv"><span class="glare"></span><em>0${i+1}</em><div class="ic">${ICONS[s[0]]}</div><div><h3>${s[1]}</h3><p>${s[2]}</p></div></article>`).join("");
const words=["تصوير","محتوى","سوشيال ميديا","بودكاست","هوية بصرية","مونتاج"];
const half=`<div class="mq-half">${words.map(w=>`<span>${w}</span>`).join("")}</div>`;
$("#mq").innerHTML=half+half;
$("#bars").innerHTML=[30,45,38,60,52,72,66,88,100].map((h,i)=>`<i style="height:${h}%;animation-delay:${.4+i*.08}s"></i>`).join("");
$("#wave").innerHTML=Array.from({length:22},(_,i)=>`<i style="height:${10+Math.abs(Math.sin(i))*30}px;animation-delay:${i*.07}s"></i>`).join("");

const grid=$("#pgrid"),sv=$("#sv"),pk=$("#pk");
function bindTilt(scope=document){
  if(!finePointer||reduced)return;
  scope.querySelectorAll(".tilt:not([data-tilt])").forEach(el=>{
    el.dataset.tilt="1";
    el.addEventListener("pointermove",e=>{
      const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      el.style.setProperty("--mx",(x*100)+"%");el.style.setProperty("--my",(y*100)+"%");
      el.style.transform=`rotateX(${((.5-y)*7).toFixed(2)}deg) rotateY(${((x-.5)*9).toFixed(2)}deg) translateY(-4px)`;
    });
    el.addEventListener("pointerleave",()=>{el.style.transform=""});
  });
}
function render(c){
  grid.innerHTML=P[c].map((p,i)=>`<article class="pc tilt ${p.h?"f":""}" style="animation-delay:${i*.06}s"><span class="glare"></span>${p.h?'<span class="pop">الأكثر طلباً</span>':""}<h3>${p.n}</h3><div class="pr">${p.p}${p.u?` <small>${p.u}</small>`:""}</div><ul class="ft">${p.f.map(f=>`<li>${f}</li>`).join("")}</ul><button class="cp" type="button" data-n="${p.n}">اطلب الباقة ←</button></article>`).join("");
  grid.querySelectorAll(".cp").forEach(b=>b.onclick=()=>{sv.value=CN[c];opts();pk.value=b.dataset.n;$("#ferr").textContent="";$("#contact").scrollIntoView({behavior:reduced?"auto":"smooth"})});
  bindTilt(grid);
}
function opts(){
  const k=Object.keys(CN).find(k=>CN[k]===sv.value);
  pk.innerHTML='<option value="">اختر الباقة</option>';
  (k?P[k].map(p=>p.n):["باقة مخصصة"]).forEach(n=>{const o=document.createElement("option");o.value=o.textContent=n;pk.appendChild(o)});
}
sv.onchange=opts;
$$(".tab").forEach(t=>t.onclick=()=>{$$(".tab").forEach(x=>{x.classList.remove("on");x.setAttribute("aria-selected","false")});t.classList.add("on");t.setAttribute("aria-selected","true");render(t.dataset.p)});
render("social");
bindTilt();

/* hero 3d follows pointer / gentle idle on touch */
const scene=$("#scene"),stage=$("#stage");
if(scene&&stage&&!reduced){
  if(finePointer){
    scene.addEventListener("pointermove",e=>{
      const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      stage.style.transform=`rotateY(${(x*14).toFixed(2)}deg) rotateX(${(-y*10).toFixed(2)}deg)`;
    });
    scene.addEventListener("pointerleave",()=>{stage.style.transform=""});
  }else{
    let t0=performance.now();
    (function idle(now){const t=(now-t0)/1000;stage.style.transform=`rotateY(${(Math.sin(t*.55)*7).toFixed(2)}deg) rotateX(${(Math.cos(t*.45)*4).toFixed(2)}deg)`;requestAnimationFrame(idle)})(t0);
  }
}

$("#form").onsubmit=e=>{
  e.preventDefault();
  const n=$("#nm").value.trim();
  let phone=$("#ph").value.replace(/[\s-]/g,"");
  if(phone.startsWith("+20"))phone="0"+phone.slice(3);
  if(phone.startsWith("0020"))phone="0"+phone.slice(4);
  const err=$("#ferr");
  if(!n){err.textContent="اكتب اسمك الأول عشان نعرف نتواصل معاك.";$("#nm").focus();return}
  if(!/^01[0125][0-9]{8}$/.test(phone)){err.textContent="اكتب رقم موبايل مصري صحيح من 11 رقم يبدأ بـ 01.";$("#ph").focus();return}
  if(!sv.value){err.textContent="اختر الخدمة المطلوبة.";sv.focus();return}
  err.textContent="";
  const m=["مرحباً X TREND COMPANY، أريد إرسال طلب حجز مبدئي.",`الاسم: ${n}`,`رقم الهاتف: ${phone}`,`الخدمة: ${sv.value}`,`الباقة: ${pk.value||"لم يتم التحديد"}`,`تفاصيل إضافية: ${$("#dt").value.trim()||"لا يوجد"}`].join("\n");
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(m)}`,"_blank","noopener");
};

$("#yr").textContent=new Date().getFullYear();
const hidePre=()=>$("#pre").classList.add("off");
addEventListener("load",()=>setTimeout(hidePre,450));
setTimeout(hidePre,2600);
const nav=$("#nav"),bar=$("#bar"),up=$("#up");
addEventListener("scroll",()=>{const h=document.documentElement,y=h.scrollTop,max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?y/max*100:0)+"%";nav.classList.toggle("sc",y>40);up.classList.toggle("show",y>600)},{passive:true});
up.onclick=()=>scrollTo({top:0,behavior:reduced?"auto":"smooth"});
const bg=$("#burger"),mob=$("#mob");
function tg(o){bg.classList.toggle("x",o);mob.classList.toggle("open",o);bg.setAttribute("aria-expanded",String(o));bg.setAttribute("aria-label",o?"إغلاق القائمة":"فتح القائمة");document.body.style.overflow=o?"hidden":""}
bg.onclick=()=>tg(!mob.classList.contains("open"));
$$("#mob a").forEach(a=>a.onclick=()=>tg(false));
const lb=$("#lb");
function openLb(c){$("#lbt").textContent=c.dataset.lb;lb.classList.add("open");$("#lbx").focus()}
$$(".wk").forEach(c=>{c.addEventListener("click",()=>openLb(c));c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openLb(c)}})});
$("#lbx").onclick=()=>lb.classList.remove("open");
lb.onclick=e=>{if(e.target===lb)lb.classList.remove("open")};
addEventListener("keydown",e=>{if(e.key==="Escape"){if(mob.classList.contains("open"))tg(false);lb.classList.remove("open")}});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.12});
$$(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%3)*.08+"s";io.observe(el)});
const cio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;cio.unobserve(e.target);
  $$("#stats b").forEach(b=>{const t=+b.dataset.n,suf=b.dataset.s||"",t0=performance.now();
    if(reduced){b.textContent=t+suf;return}
    (function f(now){const k=Math.min((now-t0)/1600,1);b.textContent=Math.round(t*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(f)})(t0)});
}),{threshold:.4});
cio.observe($("#stats"));

const rot=$("#rot");let ri=0;
if(!reduced)setInterval(()=>{ri=(ri+1)%rot.children.length;rot.style.transform=`translateY(-${ri*1.15}em)`},2400);

$$(".fq-q").forEach(q=>q.onclick=()=>{const i=q.parentElement,o=i.classList.contains("open");$$(".fi").forEach(x=>{x.classList.remove("open");x.querySelector(".fq-q").setAttribute("aria-expanded","false")});if(!o){i.classList.add("open");q.setAttribute("aria-expanded","true")}});

/* ===== Real 3D hero: Three.js + procedural textures ===== */
(function initGL(){
  if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect){
    CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h);return this};
  }
  const canvas=$("#gl");
  if(!canvas||!window.THREE)return;
  let renderer;
  try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true})}catch(e){return}
  document.body.classList.add("gl-on");
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));
  const scene3=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(45,1,.1,100);camera.position.z=9.5;
  const group=new THREE.Group();scene3.add(group);

  function makeTexture(w,h,draw){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    draw(c.getContext("2d"),w,h);
    const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;
  }
  const metalTex=makeTexture(512,512,(g,w,h)=>{
    const gr=g.createLinearGradient(0,0,w,h);
    gr.addColorStop(0,"#8b96ff");gr.addColorStop(.38,"#4d5bff");gr.addColorStop(.72,"#232a6e");gr.addColorStop(1,"#d4ff3a");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.strokeStyle="rgba(255,255,255,.16)";g.lineWidth=1;
    for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}
    for(let i=0;i<900;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.14})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}
    g.fillStyle="rgba(255,255,255,.20)";g.beginPath();g.moveTo(0,h);g.lineTo(w*.55,0);g.lineTo(w*.8,0);g.lineTo(w*.25,h);g.closePath();g.fill();
  });
  const chartTex=makeTexture(512,320,(g,w,h)=>{
    g.fillStyle="#10131f";g.fillRect(0,0,w,h);
    g.strokeStyle="rgba(255,255,255,.12)";for(let i=0;i<w;i+=42){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke()}
    g.fillStyle="#9aa1b5";g.font="600 25px Space Grotesk, sans-serif";g.fillText("ENGAGEMENT",28,44);
    g.fillStyle="#d4ff3a";g.font="700 62px Space Grotesk, sans-serif";g.fillText("+248%",26,112);
    [70,105,88,140,122,168,205].forEach((bh,i)=>{g.fillStyle=i>4?"#d4ff3a":"#5a68ff";const bw=44,x=30+i*66;g.beginPath();g.roundRect(x,h-28-bh,bw,bh,9);g.fill()});
  });
  const recTex=makeTexture(512,320,(g,w,h)=>{
    g.fillStyle="#10131f";g.fillRect(0,0,w,h);
    g.fillStyle="#ff3b4e";g.beginPath();g.arc(52,58,17,0,7);g.fill();
    g.fillStyle="#eef0f6";g.font="700 40px Space Grotesk, sans-serif";g.fillText("REC · STUDIO",86,72);
    for(let i=0;i<30;i++){const bh=26+Math.abs(Math.sin(i*1.4))*120;g.fillStyle=i%5?"#d4ff3a":"#7b86ff";g.beginPath();g.roundRect(28+i*16,190-bh/2,8,bh,4);g.fill()}
  });
  const brandTex=makeTexture(512,320,(g,w,h)=>{
    const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,"#1a1f4a");gr.addColorStop(1,"#0c0e15");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.strokeStyle="rgba(255,255,255,.10)";for(let i=0;i<w;i+=36){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke()}
    g.lineWidth=34;g.lineCap="round";
    g.strokeStyle="#7b86ff";g.beginPath();g.moveTo(70,70);g.lineTo(210,210);g.stroke();
    g.strokeStyle="#d4ff3a";g.beginPath();g.moveTo(210,70);g.lineTo(70,210);g.stroke();
    g.fillStyle="#eef0f6";g.font="700 54px Space Grotesk, sans-serif";g.fillText("X TREND",52,282);
  });

  const metal=new THREE.MeshStandardMaterial({map:metalTex,metalness:.72,roughness:.28,emissive:0x1a2060,emissiveIntensity:.35});
  const barGeo=new THREE.BoxGeometry(4.5,.86,.86);
  [0.75,-0.75].forEach((rz,i)=>{
    const bar=new THREE.Mesh(barGeo,metal);
    bar.rotation.z=rz;bar.position.z=i?-.18:.18;group.add(bar);
    const edge=new THREE.LineSegments(new THREE.EdgesGeometry(barGeo),
      new THREE.LineBasicMaterial({color:i?0xd4ff3a:0x9aa6ff,transparent:true,opacity:.75}));
    edge.rotation.copy(bar.rotation);edge.position.copy(bar.position);group.add(edge);
  });
  const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.58,1),
    new THREE.MeshStandardMaterial({color:0xd4ff3a,metalness:.5,roughness:.25,emissive:0x4a5c00,emissiveIntensity:.7,flatShading:true}));
  core.position.z=.75;group.add(core);
  const coreWire=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(.78,1)),
    new THREE.LineBasicMaterial({color:0x7b86ff,transparent:true,opacity:.55}));
  coreWire.position.z=.75;group.add(coreWire);

  function panel(tex,x,y,z,ry,sc){
    const m=new THREE.Mesh(new THREE.BoxGeometry(2,.125*10,.12),
      [new THREE.MeshStandardMaterial({color:0x161a2c,metalness:.6,roughness:.35}),
       new THREE.MeshStandardMaterial({color:0x161a2c,metalness:.6,roughness:.35}),
       new THREE.MeshStandardMaterial({color:0x161a2c,metalness:.6,roughness:.35}),
       new THREE.MeshStandardMaterial({color:0x161a2c,metalness:.6,roughness:.35}),
       new THREE.MeshStandardMaterial({map:tex,metalness:.25,roughness:.32,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.38}),
       new THREE.MeshStandardMaterial({color:0x10131f,metalness:.6,roughness:.4})]);
    m.position.set(x,y,z);m.rotation.y=ry;m.scale.setScalar(sc||1);m.userData.baseY=y;group.add(m);return m;
  }
  const panels=[panel(chartTex,-2.75,1.55,-.9,.52,1),panel(recTex,2.65,-1.5,-.7,-.48,.92),panel(brandTex,2.85,1.8,-1.5,-.55,.8)];

  [[3.05,.035,0xd4ff3a,1.22],[2.45,.028,0x7b86ff,1.08]].forEach(r=>{
    const ring=new THREE.Mesh(new THREE.TorusGeometry(r[0],r[1],16,160),
      new THREE.MeshStandardMaterial({color:r[2],metalness:.7,roughness:.25,emissive:r[2],emissiveIntensity:.28}));
    ring.rotation.x=r[3];ring.userData.spin=.12+Math.random()*.1;group.add(ring);panels.push(ring);
  });

  function points(n,color,size,spread){
    const pos=new Float32Array(n*3);
    for(let i=0;i<n*3;i++)pos[i]=(Math.random()-.5)*spread;
    const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
    const pts=new THREE.Points(geo,new THREE.PointsMaterial({color,size,transparent:true,opacity:.85}));
    scene3.add(pts);return pts;
  }
  const dust1=points(420,0x7b86ff,.035,15),dust2=points(160,0xd4ff3a,.045,12);

  const grid=new THREE.GridHelper(16,32,0x4d5bff,0x1a1f3a);
  grid.position.y=-2.75;grid.material.transparent=true;grid.material.opacity=.32;group.add(grid);

  scene3.add(new THREE.AmbientLight(0xffffff,.75));
  const key=new THREE.DirectionalLight(0xffffff,1.25);key.position.set(4,6,7);scene3.add(key);
  const blue=new THREE.PointLight(0x4d5bff,2.2,22);blue.position.set(-6,3,4);scene3.add(blue);
  const lime=new THREE.PointLight(0xd4ff3a,1.6,20);lime.position.set(6,-3,4);scene3.add(lime);

  let mx=0,my=0,tx=0,ty=0,visible=true;
  addEventListener("pointermove",e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
  function resize(){
    const hero=$("#home"),w=hero.clientWidth,h=hero.clientHeight;
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
    if(w>1024){group.position.set(-2.35,0,0);group.scale.setScalar(1)}
    else if(w>700){group.position.set(0,-.5,0);group.scale.setScalar(.92)}
    else{group.position.set(0,-1.25,0);group.scale.setScalar(.74)}
    if(reduced)renderer.render(scene3,camera);
  }
  resize();addEventListener("resize",resize);
  new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe($("#home"));
  if(reduced){group.rotation.y=-.35;renderer.render(scene3,camera);return}
  const clock=new THREE.Clock();
  (function loop(){
    requestAnimationFrame(loop);
    if(!visible||document.hidden)return;
    const t=clock.getElapsedTime();
    mx+=(tx-mx)*.045;my+=(ty-my)*.045;
    const scrollRot=Math.min(scrollY,900)*.0009;
    group.rotation.y=Math.sin(t*.32)*.34+mx*.85+scrollRot;
    group.rotation.x=Math.cos(t*.26)*.10-my*.5;
    group.position.y=(innerWidth>1024?0:innerWidth>700?-.5:-1.25)+Math.sin(t*.9)*.13;
    core.rotation.y=t*.9;core.rotation.x=t*.55;
    coreWire.rotation.y=-t*.6;coreWire.rotation.z=t*.4;
    panels.forEach((o,i)=>{if(o.userData.baseY!==undefined)o.position.y=o.userData.baseY+Math.sin(t*1.1+i*1.7)*.14;
      if(o.userData.spin)o.rotation.z=t*o.userData.spin});
    dust1.rotation.y=t*.018;dust2.rotation.y=-t*.026;
    renderer.render(scene3,camera);
  })();
})();
