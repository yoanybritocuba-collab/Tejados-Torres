/* Tejados y Cubiertas Torres - panel de administración (Supabase Auth + RLS) */
(function(){"use strict";
const CFG=window.TT_CONFIG||{},DEF=window.TT_DEFAULTS,root=document.getElementById("app");
const $=s=>document.querySelector(s),E=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const clone=o=>JSON.parse(JSON.stringify(o));
const mg=(a,b)=>{for(const k in b){a[k]=b[k]&&typeof b[k]=="object"&&!Array.isArray(b[k])&&a[k]&&typeof a[k]=="object"&&!Array.isArray(a[k])?mg(a[k],b[k]):b[k]}return a};
const fdate=d=>new Date(d).toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit",year:"numeric"});
let sb,C,sec="dash",dirty=false,sbo=innerWidth>860;

if(!window.supabase||!CFG.SUPABASE_URL||/TU-PROYECTO/.test(CFG.SUPABASE_URL)){
  root.innerHTML=`<div class=ad style="align-items:center;justify-content:center;padding:24px"><div class=card style="max-width:520px"><h2>Falta configurar Supabase</h2><p>Abre el archivo <b>assets/js/config.js</b> y pega tu <b>Project URL</b> y tu clave <b>anon public</b> de Supabase. Los pasos están en el README.</p><a class=btn href="/">← Volver a la web</a></div></div>`;return}
sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
sb.auth.onAuthStateChange(ev=>{if(ev==="PASSWORD_RECOVERY")recovery()});
addEventListener("beforeunload",e=>{if(dirty){e.preventDefault();e.returnValue=""}});
(async()=>{const {data}=await sb.auth.getSession();if(location.hash.includes("type=recovery"))return;data.session?enter():login()})();

/* ---------- acceso ---------- */
function shell(inner){root.innerHTML=`<div class=ad style="align-items:center;justify-content:center;padding:24px"><div class=card style="max-width:420px;width:100%;border-top:5px solid var(--rd)"><img src="/assets/img/logo.png" alt="" style="height:90px;display:block;margin:0 auto 10px">${inner}</div></div>`}
function login(msg){
  shell(`<h2 style="text-align:center">Panel de administración</h2>
  <form id=lf style="display:grid;gap:10px">
    <label>Correo<input type=email name=e required autocomplete="username"></label>
    <label>Contraseña
      <div style="position:relative;display:flex;align-items:center">
        <input type=password name=p required autocomplete="new-password" style="width:100%;padding-right:40px">
        <button type="button" id="togglePass" style="position:absolute;right:10px;background:none;border:none;cursor:pointer;font-size:18px;padding:0;color:#666;outline:none">👁️</button>
      </div>
    </label>
    <button class=btn>Entrar</button>
  </form>
  <p id=lm class=rmsg style="color:#ff6b6b">${E(msg||"")}</p>
  <p><a href="#" id=fp style="color:#9a948c">He olvidado mi contraseña</a> · <a href="/" style="color:#9a948c">← Volver a la web</a></p>`);
  setTimeout(()=>{const tp=document.getElementById("togglePass");if(tp){tp.onclick=()=>{const inp=document.querySelector('input[name="p"]');if(inp){inp.type=inp.type==="password"?"text":"password";tp.textContent=inp.type==="password"?"👁️":"🙈"}}}},50);
  $("#lf").onsubmit=async ev=>{ev.preventDefault();const f=ev.target,b=f.querySelector("button"),btnPass=document.getElementById("togglePass");b.disabled=true;if(btnPass)btnPass.disabled=true;$("#lm").textContent="";const {error}=await sb.auth.signInWithPassword({email:f.e.value.trim(),password:f.p.value});b.disabled=false;if(btnPass)btnPass.disabled=false;if(error)$("#lm").textContent="Correo o contraseña incorrectos.";else enter()};
  $("#fp").onclick=async e=>{e.preventDefault();const v=$("#lf").e.value.trim();if(!v){$("#lm").textContent="Escribe tu correo arriba y vuelve a pulsar.";return}await sb.auth.resetPasswordForEmail(v,{redirectTo:location.origin+"/admin/"});$("#lm").style.color="#43d17a";$("#lm").textContent="Si el correo existe, recibirás un enlace para crear una contraseña nueva."}
}
function recovery(){shell(`<h2 style="text-align:center">Nueva contraseña</h2><form id=rf style="display:grid;gap:10px"><label>Nueva contraseña (mínimo 8)<input type=password name=p minlength=8 required autocomplete=new-password></label><button class=btn>Guardar</button></form><p id=lm style="color:#ff6b6b"></p>`);
$("#rf").onsubmit=async ev=>{ev.preventDefault();const {error}=await sb.auth.updateUser({password:ev.target.p.value});if(error)$("#lm").textContent="No se pudo cambiar: "+error.message;else{history.replaceState(null,"",location.pathname);enter()}}}
async function enter(){const {data:ok}=await sb.rpc("is_admin");if(!ok){await sb.auth.signOut();return login("Esta cuenta no tiene permisos de administración.")}
const {data}=await sb.from("site_content").select("data").eq("id","main").maybeSingle();C=mg(clone(DEF),(data&&data.data)||{});panel()}

/* ---------- formularios genéricos ---------- */
const S=[["dash","Dashboard"],["ajustes","Ajustes generales"],["secciones","Mostrar / ocultar secciones"],["hero","Hero y portada"],["marquesina","Cinta de texto"],["servicios","Servicios"],["sobre","Sobre nosotros (texto para Google)"],["metodo","Nuestro método"],["proyectos","Proyectos"],["trabajos","Trabajos (antes y después)"],["numeros","Números"],["faq","Preguntas"],["cta","Llamada a la acción"],["contacto","Contacto y logo"],["footer","Footer"],["seg","Seguridad y cuenta"]];
const L={titulo:"Título",sub:"Subtítulo",texto:"Texto",img:"Foto",antes:"Foto ANTES",despues:"Foto DESPUÉS",tel:"Teléfono (solo dígitos, sin prefijo)",telTxt:"Teléfono (como se muestra)",marca1:"Nombre empresa",marca2:"Marca destacada",logo:"Logo (cabecera y footer)",items:"Elementos",slides:"Fotos de portada",cta:"Texto del botón principal",valor:"Valor",etiqueta:"Etiqueta",lugar:"Lugar",nombre:"Nombre",zona:"Zona de trabajo (se usa para Google)",horario:"Horario",legal:"Texto legal",resalte:"Palabra resaltada en rojo",boton:"Texto del botón Contacto",direccion:"Dirección",cif:"CIF / datos fiscales",facebook:"Enlace Facebook (https://…)",instagram:"Enlace Instagram (https://…)",aviso:"Aviso legal",privacidad:"Privacidad",cookies:"Cookies",email:"Email",web_titulo:"Título de la web (pestaña y Google). Escribe {provincia} para insertar tu provincia",descripcion:"Descripción para Google",segundos:"Segundos entre fotos de la portada",zoom:"Efecto zoom en la portada",acento:"Color principal",tema:"Tema de colores (oscuro, claro o según el móvil)",prefijo:"Prefijo del país para teléfono/WhatsApp (34 = España)",mensaje_whatsapp:"Mensaje inicial del botón de WhatsApp",boton_whatsapp:"Botón flotante de WhatsApp",url:"Dirección web (https://cubiertastorres.com)",provincia:"Provincia o localidad (se usa en títulos y textos de Google)",horario_google:"Horario para Google (formato Mo-Sa 08:00-19:00)",texto2:"Segundo párrafo",zonas:"Municipios donde trabajas (separados por comas)",sobre:"Sobre nosotros",servicios:"Servicios",metodo:"Método",proyectos:"Proyectos",trabajos:"Trabajos antes/después",numeros:"Números",faq:"Preguntas frecuentes"};
const LB={servicios:"Servicios",metodo:"Nuestro método",proyectos:"Proyectos",trabajos:"Antes y después",numeros:"Franja de números",faq:"Preguntas frecuentes",cta:"Llamada final a la acción"};
const IM=k=>["img","antes","despues","logo"].includes(k),SEL={tema:["oscuro","claro","auto"],zoom:["si","no"],boton_whatsapp:["si","no"]},TA=["texto","texto2","zonas","sub","descripcion","mensaje_whatsapp","invitacion"];
function mark(){dirty=true;const s=$("#sv");if(s){s.textContent="Cambios sin guardar";s.style.color="#ffb347"}}
async function upload(file,keep){let blob=file,type=file.type||"image/jpeg",ext=(file.name.split(".").pop()||"jpg").toLowerCase();
if(!keep){const bmp=await createImageBitmap(file),sc=Math.min(1,1920/Math.max(bmp.width,bmp.height)),cv=document.createElement("canvas");cv.width=Math.round(bmp.width*sc);cv.height=Math.round(bmp.height*sc);cv.getContext("2d").drawImage(bmp,0,0,cv.width,cv.height);blob=await new Promise(r=>cv.toBlob(r,"image/jpeg",.85));type="image/jpeg";ext="jpg"}
const path="img/"+Date.now()+"-"+Math.random().toString(36).slice(2,8)+"."+ext,{error}=await sb.storage.from("site-media").upload(path,blob,{contentType:type,cacheControl:"31536000"});if(error)throw error;return sb.storage.from("site-media").getPublicUrl(path).data.publicUrl}
function form(o){const f=mk("div");for(const k in o){const v=o[k],l=mk("label",0,L[k]||k);
if(typeof v=="boolean"){l.textContent="";l.style.cssText="display:flex;gap:10px;align-items:center;font-size:15px;color:#e8e2da";const c=mk("input");c.type="checkbox";c.checked=v;c.style.width="auto";c.onchange=()=>{o[k]=c.checked;mark()};l.append(c,LB[k]||L[k]||k);f.append(l)}
else if(typeof v=="string"&&IM(k)){const im=new Image,w=mk("small");w.style.cssText="color:#ffb347;display:block";im.className="th";im.style.background=k=="logo"?"#000":"#222";im.src=v.startsWith("assets/")?"/"+v:v;im.onerror=()=>{w.textContent="⚠ No se puede mostrar esta imagen. Comprueba el enlace o sube un archivo."};im.onload=()=>{w.textContent=""};
const fi=mk("input");fi.type="file";fi.accept="image/*";fi.onchange=async()=>{const fl=fi.files[0];if(!fl)return;w.style.color="#9a948c";w.textContent="Subiendo…";try{o[k]=await upload(fl,k=="logo");im.src=o[k];w.textContent="";mark()}catch(e){w.style.color="#ffb347";w.textContent="No se pudo subir: "+(e.message||e)}};
const ur=mk("input");ur.placeholder="…o pega un enlace de imagen (https://…)";ur.style.marginTop="6px";ur.onchange=()=>{if(/^https:\/\//.test(ur.value)){o[k]=ur.value.trim();im.src=o[k];mark()}else if(ur.value)alert("El enlace debe empezar por https://")};l.append(im,fi,ur,w);f.append(l)}
else if(typeof v=="string"&&SEL[k]){const s=mk("select");SEL[k].forEach(x=>{const op=mk("option",0,x);op.value=x;s.append(op)});s.value=v;s.onchange=()=>{o[k]=s.value;mark()};l.append(s);f.append(l)}
else if(typeof v=="string"){const i=mk(TA.includes(k)?"textarea":"input");if(k=="acento")i.type="color";if(k=="segundos"){i.type="number";i.min=2;i.max=60}i.value=v;i.oninput=()=>{o[k]=i.value;mark()};l.append(i);f.append(l)}
else if(Array.isArray(v)){const h=mk("h3",0,L[k]||k);h.style.margin="22px 0 8px";f.append(h);v.forEach((it,ix)=>{const c=mk("div","card");c.append(form(it));const d=mk("button","btn x","Eliminar");d.type="button";d.style.marginTop="12px";d.onclick=()=>{if(!confirm("¿Eliminar este elemento?"))return;v.splice(ix,1);mark();panel()};c.append(d);f.append(c)});const a=mk("button","btn","+ Añadir");a.type="button";a.onclick=()=>{const n=clone(v[v.length-1]||{texto:""});for(const q in n)if(!IM(q))n[q]="";v.push(n);mark();panel()};f.append(a)}
else if(v&&typeof v=="object"){f.append(form(v))}}return f}
async function save(){const st=$("#sv");st.style.color="#9a948c";st.textContent="Guardando…";const {error}=await sb.from("site_content").upsert({id:"main",data:C,updated_at:new Date().toISOString()});
if(error){st.style.color="#ff6b6b";st.textContent="Error al guardar: "+error.message}else{dirty=false;st.style.color="#43d17a";st.textContent="✓ Guardado y publicado"}}

/* ---------- panel ---------- */
function panel(){const m=S.find(x=>x[0]==sec)||S[0];
root.innerHTML=`<div class="ad${sbo?" so":""}" id=adx><aside class=sb><h6>PANEL DE ADMINISTRACIÓN</h6>${S.map(x=>`<button class="${x[0]==sec?"on":""}" data-s=${x[0]}>${x[1]}</button>`).join("")}<button class=go id=gw>Ver la web</button><button class=out id=lo>Cerrar sesión</button></aside><div class=ov2 id=ov2></div><main class=mn><div class=bar><div style="display:flex;gap:12px;align-items:center"><button class=hm id=hm aria-label="Mostrar u ocultar menú">☰</button><h2>${m[1]}</h2></div><span id=sv class=sv></span><button class=btn id=pb>Guardar cambios</button></div><div id=ed></div></main></div>`;
const tg=()=>{sbo=!sbo;$("#adx").classList.toggle("so",sbo)};$("#hm").onclick=tg;$("#ov2").onclick=tg;
document.querySelectorAll(".sb [data-s]").forEach(b=>b.onclick=()=>{sec=b.dataset.s;if(innerWidth<=860)sbo=false;panel()});
$("#gw").onclick=()=>open("/","_blank");$("#pb").onclick=save;$("#lo").onclick=async()=>{if(dirty&&!confirm("Tienes cambios sin guardar. ¿Cerrar sesión igualmente?"))return;dirty=false;await sb.auth.signOut();login()};
if(dirty)mark();const e=$("#ed");
if(sec=="dash"){e.innerHTML=`<div class=g>${S.slice(1,-1).map(x=>`<div class=card><h3 style="font-size:17px;margin:0 0 10px">${x[1]}</h3><button class=btn data-s=${x[0]}>Editar</button></div>`).join("")}</div><div class=card><b>Cómo funciona:</b> edita lo que quieras y pulsa <b>Guardar cambios</b>. La web se actualiza para todos los visitantes al instante.</div>`;e.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{sec=b.dataset.s;panel()})}
else if(sec=="seg")seg(e);
else{e.append(form(C[sec]));if(sec=="contacto"||sec=="ajustes"){const r=mk("button","btn x","Restaurar valores originales de TODA la web");r.style.marginTop="26px";r.onclick=()=>{if(confirm("Se perderán tus textos y fotos actuales. ¿Continuar?")){C=clone(DEF);mark();panel()}};e.append(r)}}}

/* ---------- seguridad ---------- */
async function seg(e){
  const {data}=await sb.auth.getUser();
  e.innerHTML=`<div class=card>
    <h3>Tu cuenta</h3>
    <p>Sesión iniciada como <b>${E(data.user.email)}</b>.</p>
    <form id=pf style="display:grid;gap:8px;max-width:360px">
      <label>Nueva contraseña (mínimo 8 caracteres)
        <div style="position:relative;display:flex;align-items:center">
          <input type=password name=p minlength=8 required autocomplete="new-password" style="width:100%;padding-right:40px">
          <button type="button" id="togglePass2" style="position:absolute;right:10px;background:none;border:none;cursor:pointer;font-size:18px;padding:0;color:#666;outline:none">👁️</button>
        </div>
      </label>
      <button class=btn>Cambiar contraseña</button>
    </form>
    <p id=pm></p>
  </div>
  <div class=card>
    <h3>Cómo se protege la web</h3>
    <p>Solo las cuentas dadas de alta como administrador pueden cambiar contenido y fotos (reglas RLS de Supabase). Los visitantes solo pueden leer la web.</p>
    <p>Acceso al panel: escudo oculto al final de la web (5 clics o toques) o la dirección <b>/admin</b>.</p>
  </div>`;
  
  setTimeout(()=>{const tp2=document.getElementById("togglePass2");if(tp2){tp2.onclick=()=>{const inp=document.querySelector('#pf input[name="p"]');if(inp){inp.type=inp.type==="password"?"text":"password";tp2.textContent=inp.type==="password"?"👁️":"🙈"}}}},50);

  $("#pf").onsubmit=async ev=>{ev.preventDefault();const {error}=await sb.auth.updateUser({password:ev.target.p.value});$("#pm").style.color=error?"#ff6b6b":"#43d17a";$("#pm").textContent=error?"No se pudo cambiar: "+error.message:"✓ Contraseña cambiada";if(!error)ev.target.reset()}
}
})();