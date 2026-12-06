/* Páginas legales (aviso legal, privacidad, cookies). Usan los datos de la empresa del panel (Contacto y Footer).
   NOTA: son textos orientativos. Revísalos con un asesor legal antes de publicar la web. */
(function(){"use strict";
const CFG=window.TT_CONFIG||{},clone=o=>JSON.parse(JSON.stringify(o));
const E=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mg=(a,b)=>{for(const k in b){a[k]=b[k]&&typeof b[k]=="object"&&!Array.isArray(b[k])&&a[k]&&typeof a[k]=="object"&&!Array.isArray(a[k])?mg(a[k],b[k]):b[k]}return a};
let C=clone(window.TT_DEFAULTS);
async function load(){if(!CFG.SUPABASE_URL||/TU-PROYECTO/.test(CFG.SUPABASE_URL)||!window.supabase)return;
try{const sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
const r=await Promise.race([sb.from("site_content").select("data").eq("id","main").maybeSingle(),new Promise(r=>setTimeout(()=>r(null),3500))]);
if(r&&r.data&&r.data.data)C=mg(clone(window.TT_DEFAULTS),r.data.data)}catch(e){}}
const val=x=>{x=String(x||"").trim();return x&&!/ejemplo/i.test(x)?E(x):"<i>(pendiente de completar en el panel de administración)</i>"};
function docs(b){const n=E(b.marca1+" "+b.marca2),cif=val((C.footer&&C.footer.cif)||b.cif),dir=val(b.direccion),em=val(b.email),tel=E(b.telTxt);
const datos=`<ul><li><b>Titular:</b> ${n}</li><li><b>CIF/NIF:</b> ${cif}</li><li><b>Domicilio:</b> ${dir}</li><li><b>Correo electrónico:</b> ${em}</li><li><b>Teléfono:</b> ${tel}</li></ul>`;
return{
aviso:{t:"Aviso legal",h:`<p>En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los datos del titular de este sitio web:</p>${datos}
<h2>Objeto</h2><p>Este sitio web ofrece información sobre los servicios de limpieza, reparación, eliminación de goteras y construcción de tejados y cubiertas de ${n}.</p>
<h2>Propiedad intelectual</h2><p>Los textos, imágenes, logotipos y el diseño de este sitio pertenecen a su titular o se utilizan con autorización. No pueden reproducirse, distribuirse ni transformarse sin permiso previo.</p>
<h2>Responsabilidad</h2><p>El titular procura que la información sea exacta y esté actualizada, pero no garantiza la ausencia de errores. Los presupuestos y plazos son orientativos hasta su confirmación por escrito.</p>
<h2>Enlaces</h2><p>Este sitio puede incluir enlaces a páginas de terceros (por ejemplo, redes sociales). El titular no se responsabiliza de su contenido.</p>
<h2>Legislación aplicable</h2><p>Este aviso legal se rige por la legislación española.</p>`},
privacidad:{t:"Política de privacidad",h:`<h2>Responsable del tratamiento</h2>${datos}
<h2>Finalidad</h2><p>Atender las consultas y solicitudes de presupuesto que nos envíes por teléfono, WhatsApp, correo electrónico o mediante el formulario de contacto de la web (que abre tu aplicación de WhatsApp con el mensaje preparado), y gestionar, en su caso, la relación comercial posterior. Este sitio no guarda en sus servidores los datos que escribes en el formulario de contacto.</p>
<h2>Legitimación</h2><p>Tu consentimiento y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b del RGPD).</p>
<h2>Destinatarios</h2><p>No cedemos tus datos a terceros salvo obligación legal. Utilizamos proveedores de alojamiento (Vercel y Supabase). Si nos escribes por WhatsApp, esa plataforma tratará tus datos conforme a su propia política de privacidad.</p>
<h2>Conservación</h2><p>Durante el tiempo necesario para atender tu solicitud y, después, durante los plazos legales aplicables.</p>
<h2>Derechos</h2><p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${em}. Si consideras que no se han atendido correctamente, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).</p>`},
cookies:{t:"Política de cookies",h:`<p>Esta web no utiliza cookies de seguimiento, publicidad ni analítica.</p>
<h2>Almacenamiento técnico</h2><p>Solo se usa almacenamiento técnico estrictamente necesario: en la zona de administración (accesible únicamente a los administradores) se guarda la sesión de acceso.</p>
<h2>Tipografías externas</h2><p>Las tipografías se cargan desde Google Fonts, por lo que Google puede recibir tu dirección IP al visitar la web.</p>
<h2>Cambios</h2><p>Si en el futuro se añaden herramientas de analítica o publicidad, se actualizará esta política y se solicitará tu consentimiento cuando sea necesario.</p>
<h2>Contacto</h2><p>Para cualquier duda: ${em}.</p>`}}}
function render(){const b=C.contacto,A=C.ajustes,k=new URLSearchParams(location.search).get("d"),D=docs(b),key=D[k]?k:"aviso",d=D[key];
document.documentElement.dataset.theme=({oscuro:"dark",claro:"light"})[A.tema]||"";if(/^#[0-9a-f]{6}$/i.test(A.acento))document.documentElement.style.setProperty("--rd",A.acento);
document.title=d.t+" · "+b.marca1+" "+b.marca2;const lg=b.logo&&/^(assets\/|https:\/\/)/.test(b.logo)?(b.logo.startsWith("assets/")?"/"+b.logo:b.logo):"/assets/img/logo.png";
document.getElementById("app").innerHTML=`<header class=lgh><a href="/"><img width=900 height=527 src="${E(lg)}" alt="${E(b.marca1+" "+b.marca2)}"></a><a class=btn href="/">Volver a la web</a></header><main class=lgm><h1>${E(d.t)}</h1>${d.h}<nav class=lgn aria-label="Más información legal">${Object.keys(D).filter(x=>x!==key).map(x=>`<a href="/legal/?d=${x}">${E(D[x].t)}</a>`).join("")}</nav></main>
<footer><div class="w lg"><span>${E(C.footer.legal)}</span></div></footer>`}
(async()=>{await load();render()})();
})();
