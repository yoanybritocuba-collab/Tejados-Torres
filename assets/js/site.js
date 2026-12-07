/* Tejados y Cubiertas Torres - web pública (sin dependencias de compilación) */
(function(){"use strict";
const CFG=window.TT_CONFIG||{};
const clone=o=>JSON.parse(JSON.stringify(o));
const mg=(a,b)=>{for(const k in b){a[k]=b[k]&&typeof b[k]=="object"&&!Array.isArray(b[k])&&a[k]&&typeof a[k]=="object"&&!Array.isArray(a[k])?mg(a[k],b[k]):b[k]}return a};
const tk=o=>{const p=JSON.stringify(String((o.ajustes&&o.ajustes.provincia)||"").trim()||"la provincia").slice(1,-1);return JSON.parse(JSON.stringify(o).split("{provincia}").join(p))};
let C=clone(window.TT_DEFAULTS),sb=null,slide=0,timer;
const $=s=>document.querySelector(s),E=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const U=u=>/^(data:image\/|assets\/|https:\/\/)/.test(u||"")?E(u):"",H=u=>/^https:\/\//.test(u||"")?E(u):"";
const real=s=>{s=String(s||"").trim();return s&&!/ejemplo/i.test(s)?s:""};
const IC=['<path d="M4 20l6-6M14 4l6 6-8 8-6-6z"/>','<path d="M14 6a4 4 0 015 5l-9 9-4-4 9-9z"/><path d="M4 20l3-3"/>','<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z"/>','<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>'];
const WAI='<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.600 15L2 22l5.200-1.400A10 10 0 1012 2zm5.800 14.200c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.100-1.900-.1-.4-.2-1-.3-1.700-.7-3-1.300-5-4.300-5.100-4.500-.2-.2-1.200-1.600-1.200-3s.8-2.100 1-2.400c.3-.3.600-.3.800-.3h.600c.2 0 .4 0 .6.500l.9 2.200c.1.200.1.400 0 .6l-.4.600-.4.500c-.2.200-.3.400-.1.700.2.300.800 1.300 1.700 2.100 1.200 1 2.200 1.300 2.500 1.500.3.100.5.100.7-.1l1-1.200c.2-.3.400-.2.700-.1l2 1c.3.100.5.200.6.300.1.200.1.800-.1 1.500z"/></svg>';
function openMd(){$("#md").classList.add("on")}
function site(){clearInterval(timer);const c=C,T=C.trabajos.items.length?C.trabajos.items:[{}],b=c.contacto,f=c.footer,A=c.ajustes,pf=E(A.prefijo),wa="https://wa.me/"+pf+E(b.tel),sl=c.hero.slides||[];
const hd=(k,o)=>`<div class="k rv">${k}</div><h2 class=rv>${E(o.titulo)}</h2><p class="sub rv">${E(o.sub||"")}</p>`;
document.documentElement.dataset.theme=({oscuro:"dark",claro:"light"})[A.tema]||"";if(/^#[0-9a-f]{6}$/i.test(A.acento))document.documentElement.style.setProperty("--rd",A.acento);document.title=A.web_titulo;let dm=document.querySelector("meta[name=description]");if(!dm){dm=document.createElement("meta");dm.name="description";document.head.append(dm)}dm.content=A.descripcion;
let ci=0;const LT=s=>String(s||"").split(" ").map(w=>`<span class=wd>${[...w].map(ch=>`<span class="ch ${ci%2?"r":"l"}" style="animation-delay:${(.2+ci++*.07).toFixed(2)}s">${E(ch)}</span>`).join("")}</span>`).join(" ");
$("#app").innerHTML=`<div class=pg id=pg></div><header class=nav><a class=logo href="#"><img class=lgi width=900 height=527 src="${U(b.logo||LG)}" alt="${E(b.marca1)} ${E(b.marca2)}"></a><nav><a href="#servicios">Servicios</a><a href="#metodo">Método</a><a href="#proyectos">Proyectos</a><a href="#trabajos">Antes y después</a><a href="#faq">Dudas</a><a href="#" class=mc id=nc2>${E(b.boton)}</a><a class=mc href="tel:+${pf}${E(b.tel)}">Llamar ${E(b.telTxt)}</a></nav><button class=btn id=nc>${E(b.boton)}</button><button class=bg id=bg aria-label="Menú" aria-expanded=false><i></i><i></i><i></i></button></header>
<section class="hero${A.zoom=="no"?" nz":""}" style="--sec:${Math.max(2,+A.segundos||8)}s">${sl.map((x,i)=>`<div class="sl${i?"":" on"}" aria-hidden=true style="background-image:url('${U(x.img)}')"></div>`).join("")}<div class=ov><div class=sign><i class=ln1></i><h1 class=ht aria-label="${E(c.hero.titulo+" "+c.hero.resalte)}"><span>${LT(c.hero.titulo)}</span><span class=hl>${LT(c.hero.resalte)}</span></h1><i class=ln1></i></div><div class=row><button class=btn id=h1>${E(c.hero.cta)}</button><a class="btn o" href="tel:+${pf}${E(b.tel)}">Llamar ahora</a></div></div><div class=dots>${sl.map((_,i)=>`<i data-i=${i} class="${i?"":"on"}"></i>`).join("")}</div></section>
<div class=mq><div>${E(c.marquesina.texto).repeat(6)}</div></div>
<section class=s id=servicios><div class=w>${hd("Servicios",c.servicios)}<div class=g>${c.servicios.items.map((x,i)=>`<div class="c rv"><div class=ic><svg viewBox="0 0 24 24">${IC[i%4]}</svg></div><h3>${E(x.titulo)}</h3><p>${E(x.texto)}</p></div>`).join("")}</div></div></section>
<section class="s a sob" id=nosotros><div class=w><div class=sbg><div>${hd("Sobre nosotros",c.sobre)}<p class=rv>${E(c.sobre.texto)}</p><p class=rv>${E(c.sobre.texto2)}</p></div>${String(c.sobre.zonas||"").split(",").map(z=>z.trim()).filter(Boolean).length?`<div class="zc rv"><h3>Municipios donde trabajamos</h3><div class=zn>${String(c.sobre.zonas).split(",").map(z=>z.trim()).filter(Boolean).map(z=>`<span>${E(z)}</span>`).join("")}</div></div>`:""}</div></div></section>
<section class="s mt" id=metodo><div class=w>${hd("Cómo trabajamos",c.metodo)}<div class=g>${c.metodo.items.map((x,i)=>`<div class="c rv"><div class=nb>0${i+1}</div><h3>${E(x.titulo)}</h3><p>${E(x.texto)}</p></div>`).join("")}</div></div></section>
<section class="s pjs" id=proyectos><div class=w>${hd("Proyectos",c.proyectos)}<div class=g>${c.proyectos.items.map(x=>`<div class="c pj rv"><img class=pji loading=lazy decoding=async alt="${E(x.titulo)}" src="${U(x.img)}"><div><h3>${E(x.titulo)}</h3><p>${E(x.texto)}</p></div></div>`).join("")}</div></div></section>
<section class="s a" id=trabajos><div class=w>${hd("Trabajos realizados",c.trabajos)}<div class="wh rv"><div class=bw2><div class=ba id=bax><img id=bd alt="${E(T[0].titulo)} - después" src="${U(T[0].despues)}"><img class=t id=bb alt="${E(T[0].titulo)} - antes" src="${U(T[0].antes)}"><em style="left:12px">ANTES</em><em style="right:12px">DESPUÉS</em><u></u><input type=range min=0 max=100 value=50 aria-label="Comparar antes y después"></div><div class=cap><h3 id=bt>${E(T[0].titulo)}</h3><p id=bl>${E(T[0].lugar)}</p></div></div><div><div class=wp><div class=wl id=wl>${T.map((x,i)=>`<button class="wi${i?"":" on"}"><img alt="" loading=lazy decoding=async src="${U(x.despues)}"><span>${E(x.titulo)}<small>${E(x.lugar)}</small></span></button>`).join("")}</div><i class=wm></i></div><p class=wt>Gira desde la tarjeta marcada · fuera de ella la página sigue con normalidad</p></div></div></div></section>
<section class=nums><div class=w><div class=g>${c.numeros.items.map(x=>`<div><b>${E(x.valor)}</b><span>${E(x.etiqueta)}</span></div>`).join("")}</div></div></section>
<section class=s id=faq><div class="w fq">${hd("FAQ",c.faq)}<div style="margin-top:30px">${c.faq.items.map(x=>`<details class=rv><summary>${E(x.titulo)}</summary><p>${E(x.texto)}</p></details>`).join("")}</div></div></section>
<section class=cta><div class=w><h2>${E(c.cta.titulo)}</h2><p class=sub style="margin:auto">${E(c.cta.texto)}</p><div class=row><button class=btn id=h2>${E(c.hero.cta)}</button><a class="btn o" href="tel:+${pf}${E(b.tel)}">${E(b.telTxt)}</a></div></div></section>
<footer><div class="w fg"><div><img class=lgi width=900 height=527 style="height:96px;margin-bottom:14px" src="${U(b.logo||LG)}" alt="${E(b.marca1)} ${E(b.marca2)}"><p>${E(f.texto)}</p><p>${H(f.facebook)?`<a href="${H(f.facebook)}" target=_blank rel=noopener>Facebook</a> `:""}${H(f.instagram)?`<a href="${H(f.instagram)}" target=_blank rel=noopener>Instagram</a>`:""}</p></div>
${f.mostrar_servicios===false?"":`<div><h3 class=fh>${E(f.titulo_servicios||"Servicios")}</h3>${c.servicios.items.map(x=>`<p><a href="#servicios">${E(x.titulo)}</a></p>`).join("")}</div>`}
<div><h3 class=fh>${E(f.titulo_contacto||"Contacto")}</h3>${f.mostrar_telefono===false?"":`<p>📞 <a href="tel:+${pf}${E(b.tel)}">${E(b.telTxt)}</a></p>`}${f.mostrar_whatsapp===false?"":`<p>💬 <a href="${wa}" target=_blank rel=noopener>${E(f.texto_whatsapp||"WhatsApp")}</a></p>`}${f.mostrar_email!==false&&real(b.email)?`<p>✉️ <a href="mailto:${E(real(b.email))}">${E(real(b.email))}</a></p>`:""}${f.mostrar_direccion!==false&&real(b.direccion)?`<p>📍 ${E(real(b.direccion))}</p>`:""}${f.mostrar_horario===false?"":`<p>🕗 ${E(b.horario)}</p>`}</div>
</div>
<div class="w lg"><span>${E(f.legal)}${real(f.cif)?" · "+E(real(f.cif)):""}</span><span><a href="/legal/?d=aviso">${E(f.aviso)}</a> · <a href="/legal/?d=privacidad">${E(f.privacidad)}</a> · <a href="/legal/?d=cookies">${E(f.cookies)}</a></span></div><div class=sh><button id=shd tabindex=-1 aria-hidden=true><svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/></svg></button></div></footer>
${A.boton_whatsapp=="no"?"":`<a class=wa href="${wa}?text=${encodeURIComponent(A.mensaje_whatsapp)}" target=_blank rel=noopener aria-label="WhatsApp">${WAI}</a>`}
<div class=md id=md><div class=mb><button class=x id=cx aria-label=Cerrar>×</button><h2>${E(b.titulo)}</h2><p class=sub>${E(b.sub)}</p><div class=cl><a href="tel:+${pf}${E(b.tel)}">📞<span>${E(b.telTxt)}<small>Llamar ahora</small></span></a><a href="${wa}" target=_blank rel=noopener>💬<span>WhatsApp<small>Respuesta rápida</small></span></a>${real(b.email)?`<a href="mailto:${E(real(b.email))}">✉️<span>${E(real(b.email))}<small>${E(b.horario)}</small></span></a>`:`<a href="#" style="pointer-events:none">🕗<span>${E(b.horario)}</span></a>`}</div><form id=qf><input name=n placeholder="Tu nombre" required><input name=t placeholder="Tu teléfono" required><select name=s>${c.servicios.items.map(x=>`<option>${E(x.titulo)}</option>`).join("")}</select><textarea name=m rows=3 placeholder="Cuéntanos qué necesitas"></textarea><button class=btn>Enviar por WhatsApp</button></form></div></div>`;
{const nv=$(".nav"),sc=()=>{nv.classList.toggle("sm",scrollY>40);$("#pg").style.transform="scaleX("+(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)).toFixed(4)+")"};if(window.__ns)removeEventListener("scroll",window.__ns);window.__ns=sc;addEventListener("scroll",sc,{passive:true});sc();
$("#bg").onclick=()=>{const o=nv.classList.toggle("open");$("#bg").setAttribute("aria-expanded",o)};document.querySelectorAll(".nav nav a").forEach(a=>a.addEventListener("click",()=>{nv.classList.remove("open")}));$("#nc2").onclick=e=>{e.preventDefault();nv.classList.remove("open");openMd()}}
const SEC={servicios:"#servicios",sobre:"#nosotros",metodo:"#metodo",proyectos:"#proyectos",trabajos:"#trabajos",numeros:".nums",faq:"#faq",cta:".cta"};for(const k in SEC)if(c.secciones[k]===false)document.querySelector(SEC[k])?.remove();
document.querySelectorAll('.nav nav a[href^="#"]:not(#nc2),footer a[href^="#"]').forEach(a=>{const h=a.getAttribute("href");if(h.length>1&&!document.querySelector(h))a.remove()});
const sls=[...document.querySelectorAll(".sl")],ds=[...document.querySelectorAll(".dots i")],go=i=>{slide=(i+sls.length)%sls.length;sls.forEach((s,j)=>{s.classList.remove("on");if(j==slide){void s.offsetWidth;s.classList.add("on")}});ds.forEach((s,j)=>s.classList.toggle("on",j==slide))};
if(sls.length>1)timer=setInterval(()=>go(slide+1),Math.max(2,+A.segundos||8)*1000);ds.forEach(d=>d.onclick=()=>{go(+d.dataset.i);clearInterval(timer)});
document.querySelectorAll(".ba input").forEach(r=>r.oninput=()=>r.parentNode.style.setProperty("--p",r.value+"%"));
const wl=$("#wl");if(wl){let cur=0;const its=[...wl.children],V=u=>/^(data:image\/|assets\/|https:\/\/)/.test(u||"")?u:"";const set=i=>{if(i==cur)return;cur=i;its.forEach((b,j)=>b.classList.toggle("on",j==i));const x=T[i];$("#bd").src=V(x.despues);$("#bb").src=V(x.antes);$("#bd").alt=(x.titulo||"")+" - después";$("#bb").alt=(x.titulo||"")+" - antes";$("#bt").textContent=x.titulo;$("#bl").textContent=x.lugar;$("#bax").style.setProperty("--p","50%");$("#bax input").value=50};wl.onscroll=()=>set(Math.max(0,Math.min(its.length-1,Math.round(wl.scrollTop/64))));its.forEach((b,i)=>b.onclick=()=>wl.scrollTo({top:i*64,behavior:"smooth"}));wheelCtl(wl,wl.parentNode.querySelector(".wm"),()=>Math.round(wl.scrollTop/64)*64,()=>64)}
["nc","h1","h2"].forEach(i=>$("#"+i).onclick=openMd);$("#cx").onclick=()=>$("#md").classList.remove("on");$("#md").onclick=e=>{if(e.target.id=="md")e.target.classList.remove("on")};
$("#qf").onsubmit=e=>{e.preventDefault();const f=e.target;open(wa+"?text="+encodeURIComponent(`Hola, soy ${f.n.value} (${f.t.value}). Necesito: ${f.s.value}. ${f.m.value}`),"_blank")};
let k=0,kt;$("#shd").onclick=()=>{k++;clearTimeout(kt);kt=setTimeout(()=>k=0,2500);if(k>=5){k=0;location.href="admin/"}};
if(!matchMedia("(hover:hover)").matches){const cs=[...document.querySelectorAll(".c,.bw2")];let rq=0;const up=()=>{rq=0;if(!cs[0]||!cs[0].isConnected)return;let b=null,d=1e9;cs.forEach(x=>{const r=x.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const dd=Math.abs((r.top+r.bottom)/2-innerHeight/2);if(dd<d){d=dd;b=x}});cs.forEach(x=>x.classList.toggle("lit",x===b&&d<innerHeight*.4))};if(window.__lq)removeEventListener("scroll",window.__lq);window.__lq=()=>{if(!rq)rq=requestAnimationFrame(up)};addEventListener("scroll",window.__lq,{passive:true});up()}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){const el=x.target;el.classList.add("in");io.unobserve(el);setTimeout(()=>el.classList.remove("rv","in"),1700+(parseFloat(el.style.getPropertyValue("--d"))||0)*1000)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".g").forEach(g=>[...g.children].forEach((x,i)=>{x.classList.add("rv");x.style.setProperty("--d",((i%4)*.13).toFixed(2)+"s")}));
document.querySelectorAll(".rv").forEach(x=>io.observe(x));
const co=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const b=x.target;co.unobserve(b);const m=b.textContent.match(/^(\D*)(\d[\d.,]*)(.*)$/);if(!m)return;const n=parseInt(m[2].replace(/[.,]/g,""),10);if(!n||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const t0=performance.now(),f=v=>(n>=1000?v.toLocaleString("es-ES"):v);const st=now=>{const k=Math.min(1,(now-t0)/1600),e=1-Math.pow(1-k,3);b.textContent=m[1]+f(Math.round(n*e))+m[3];if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}),{threshold:.6});
document.querySelectorAll(".nums b").forEach(b=>co.observe(b));
if(matchMedia("(hover:hover)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches)document.querySelectorAll(".c").forEach(c=>{c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--ry",(((e.clientX-r.left)/r.width-.5)*7).toFixed(2)+"deg");c.style.setProperty("--rx",(-((e.clientY-r.top)/r.height-.5)*7).toFixed(2)+"deg")});c.addEventListener("pointerleave",()=>{c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")})});
}

/* Rueda: solo gira al tocar/arrastrar/girar sobre la zona central; fuera de ella la página se desplaza con normalidad */
function wheelCtl(sc,hit,snapFn,step){if(!sc||!hit)return;let drag=false,y0=0,t0=0,v=0,ly=0,lt=0,sn;
const sched=()=>{clearTimeout(sn);sn=setTimeout(()=>{if(drag)return;const g=snapFn();if(Math.abs(g-sc.scrollTop)>2)sc.scrollTo({top:g,behavior:"smooth"})},150)};
sc.addEventListener("scroll",sched,{passive:true});
hit.addEventListener("wheel",e=>{const mx=sc.scrollHeight-sc.clientHeight,d=e.deltaY;if((d>0&&sc.scrollTop<mx-1)||(d<0&&sc.scrollTop>1)){e.preventDefault();sc.scrollTop+=d*1.1}},{passive:false});
hit.addEventListener("pointerdown",e=>{drag=true;y0=ly=e.clientY;t0=sc.scrollTop;lt=performance.now();v=0;try{hit.setPointerCapture(e.pointerId)}catch(x){}hit.classList.add("dr")});
hit.addEventListener("pointermove",e=>{if(!drag)return;sc.scrollTop=t0-(e.clientY-y0);const n=performance.now();v=(e.clientY-ly)/Math.max(1,n-lt);ly=e.clientY;lt=n});
const end=()=>{if(!drag)return;drag=false;hit.classList.remove("dr");sc.scrollBy({top:-v*150,behavior:"smooth"});sched()};
hit.addEventListener("pointerup",end);hit.addEventListener("pointercancel",end);
hit.tabIndex=0;hit.addEventListener("keydown",e=>{if(e.key=="ArrowDown"||e.key=="ArrowUp"){e.preventDefault();sc.scrollBy({top:(e.key=="ArrowDown"?1:-1)*step(),behavior:"smooth"})}})}
function toast(t){const d=document.createElement("div");d.className="toast";d.textContent=t;document.body.append(d);setTimeout(()=>d.classList.add("on"),30);setTimeout(()=>{d.classList.remove("on");setTimeout(()=>d.remove(),500)},5200)}
async function loadContent(){try{const {data}=await sb.from("site_content").select("data").eq("id","main").maybeSingle();if(data&&data.data)C=mg(clone(window.TT_DEFAULTS),data.data)}catch(e){}}
function seo(){const b=C.contacto,A=C.ajustes,c=C,u=String(A.url||"").trim().replace(/\/$/,""),base=(/^https:\/\/[^\s]+$/.test(u)?u:location.origin)+"/";
const meta=(sel,attr,val,mk)=>{let m=document.querySelector(sel);if(!m){m=document.createElement(mk||"meta");const [k,v]=attr;m.setAttribute(k,v);document.head.append(m)}return m};
const link=meta("link[rel=canonical]",["rel","canonical"],0,"link");link.href=base;
[["og:url",base],["og:title",A.web_titulo],["og:description",A.descripcion],["og:image",base+"assets/img/og-image.jpg"]].forEach(([p,v])=>{meta(`meta[property='${p}']`,["property",p]).setAttribute("content",v)});
[["twitter:title",A.web_titulo],["twitter:description",A.descripcion],["twitter:image",base+"assets/img/og-image.jpg"]].forEach(([n,v])=>{meta(`meta[name='${n}']`,["name",n]).setAttribute("content",v)});
const sameAs=[b.facebook,c.footer.facebook,c.footer.instagram].filter(x=>/^https:\/\//.test(x||""));
const o={"@context":"https://schema.org","@type":"RoofingContractor","@id":base+"#empresa",name:b.marca1+" "+b.marca2,description:A.descripcion,url:base,telephone:"+"+A.prefijo+b.tel,email:real(b.email)||undefined,image:base+"assets/img/og-image.jpg",logo:base+"assets/img/logo.png",areaServed:A.provincia||b.zona,openingHours:b.horario_google||undefined,sameAs:sameAs.length?sameAs:undefined,
address:/ejemplo/i.test(b.direccion||"")||!b.direccion?undefined:{"@type":"PostalAddress",streetAddress:b.direccion,addressRegion:A.provincia||undefined,addressCountry:"ES"},
hasOfferCatalog:{"@type":"OfferCatalog",name:"Servicios",itemListElement:c.servicios.items.map(x=>({"@type":"Offer",itemOffered:{"@type":"Service",name:x.titulo,description:x.texto}}))}};
const put=(id,obj)=>{let s=document.getElementById(id);if(!obj){s&&s.remove();return}if(!s){s=document.createElement("script");s.type="application/ld+json";s.id=id;document.head.append(s)}s.textContent=JSON.stringify(obj)};
put("ld",o);
put("ldfaq",c.secciones.faq!==false&&c.faq.items.length?{"@context":"https://schema.org","@type":"FAQPage",mainEntity:c.faq.items.map(x=>({"@type":"Question",name:x.titulo,acceptedAnswer:{"@type":"Answer",text:x.texto}}))}:null)}
addEventListener("keydown",e=>{if(e.key==="Escape")document.getElementById("md")?.classList.remove("on")});
/* Cinta continua estilo serpiente: dibuja el tejado, forma el logo y vuelve por su recorrido */
function runIntro(sp,logo,hold){
  sp.classList.add("intro");
  sp.querySelector("i")?.remove();
  const L=String(logo||"/assets/img/logo.png");
  const stage=document.createElement("div");stage.className="intro-stage";
  const img=document.createElement("img");img.className="intro-logo";img.src=L;img.alt="Logotipo Tejados y Cubiertas Torres";
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("class","intro-roof");svg.setAttribute("viewBox","0 0 900 240");svg.setAttribute("aria-hidden","true");
  svg.innerHTML='<defs><linearGradient id="roofRibbonGradient" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#fff"/><stop offset="39%" stop-color="#fff"/><stop offset="51%" stop-color="#ff252d"/><stop offset="72%" stop-color="#ff252d"/><stop offset="100%" stop-color="#fff"/></linearGradient></defs><path id="roofRibbonPath" d="M 34 210 L 239 62 L 350 132 L 440 10 L 622 119 L 640 82 L 866 215"/><circle class="ribbon-head" r="18" cx="0" cy="0"/>';
  stage.append(img,svg);sp.append(stage);document.documentElement.style.overflow="hidden";
  const path=svg.querySelector("#roofRibbonPath"),head=svg.querySelector(".ribbon-head"),length=path.getTotalLength();
  head.style.offsetPath='path("M 34 210 L 239 62 L 350 132 L 440 10 L 622 119 L 640 82 L 866 215")';head.style.offsetAnchor="center";head.style.offsetRotate="auto";
  path.style.strokeDasharray=String(length);path.style.strokeDashoffset=String(length);
  const duration=4300,reverseDuration=3000,wait=Math.max(1200,Math.min(8000,(+hold||2)*1000));
  let res,finished=false;const done=new Promise(r=>res=r);
  const finish=()=>{if(finished)return;finished=true;document.documentElement.style.overflow="";res()};
  const moveHead=(reverse=false)=>{
    const a=path.animate([{strokeDashoffset:reverse?0:length},{strokeDashoffset:reverse?length:0}],{duration:reverse?reverseDuration:duration,easing:reverse?"cubic-bezier(.65,0,.8,.25)":"cubic-bezier(.2,.75,.2,1)",fill:"forwards"});
    const headAnim=head.animate([{offsetDistance:reverse?"100%":"0%"},{offsetDistance:reverse?"0%":"100%"}],{duration:reverse?reverseDuration:duration,easing:"linear",fill:"forwards"});
    return Promise.all([a.finished.catch(()=>{}),headAnim.finished.catch(()=>{})]);
  };
  (async()=>{
    await moveHead(false);stage.classList.add("logo-ready");head.style.opacity="0";
    await new Promise(r=>setTimeout(r,wait));head.style.opacity="1";
    await moveHead(true);stage.classList.remove("logo-ready");
    await new Promise(r=>setTimeout(r,220));finish();
  })();
  const timeout=setTimeout(finish,duration+wait+reverseDuration+2500);
  sp.addEventListener("click",()=>{clearTimeout(timeout);finish()},{once:true});
  return{done};
}
async function boot(){const sp=document.getElementById("splash"),app=document.getElementById("app");
let cache={};try{cache=JSON.parse(localStorage.getItem("tt_cfg")||"{}")}catch(e){}
let seen=false;try{seen=sessionStorage.getItem("tt_intro")==="1"}catch(e){}
const robot=/googlebot|bingbot|\bbot\b|crawler|spider|lighthouse|pagespeed|gtmetrix/i.test(navigator.userAgent||"");
const on=!!sp&&cache.intro!=="no"&&!seen&&!robot&&!matchMedia("(prefers-reduced-motion:reduce)").matches;
let intro=null;
if(on){try{sessionStorage.setItem("tt_intro","1")}catch(e){}app.classList.add("hold");const lg=/^https:\/\//.test(cache.logo||"")?cache.logo:"/assets/img/logo.png";intro=runIntro(sp,lg,Math.max(0,Math.min(8,+cache.hold>=0&&cache.hold!==undefined&&cache.hold!==""?+cache.hold:2)))}
if(CFG.SUPABASE_URL&&!/TU-PROYECTO/.test(CFG.SUPABASE_URL)&&window.supabase){try{sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});await Promise.race([loadContent(),new Promise(r=>setTimeout(r,2200))])}catch(e){}}
C=tk(C);
await new Promise(r=>{const i=new Image;i.onload=i.onerror=r;i.src=(C.hero.slides[0]||{}).img||"";setTimeout(r,1500)});
site();seo();
try{localStorage.setItem("tt_cfg",JSON.stringify({logo:C.contacto.logo,intro:C.ajustes.intro,hold:C.ajustes.intro_segundos}))}catch(e){}
if(intro)await intro.done;
app.classList.remove("hold");if(sp){sp.classList.add("off");setTimeout(()=>sp.remove(),800)}
if(location.hash&&location.hash.length>1)setTimeout(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView(),150)}
boot();
})();
