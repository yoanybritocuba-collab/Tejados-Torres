# Tejados y Cubiertas Torres — Web + Panel de administración

Web profesional con panel de administración propio, lista para **Vercel** (alojamiento) y **Supabase** (base de datos, login y fotos).
No necesita instalar nada ni compilar: son archivos estáticos (HTML, CSS y JavaScript) más una pequeña función para el robot anti-pausa.
Guía corta: `LEEME-PRIMERO.txt`.

## Qué incluye

- **Web pública** (`index.html`): portada con 5 fotos que cambian solas (tiempo configurable) y letrero animado, servicios, método, proyectos, antes y después con rueda tipo alarma, números animados, preguntas frecuentes, footer completo, botón de contacto, WhatsApp flotante, barra superior que se encoge al bajar y menú móvil.
- **Panel de administración** (`/admin`): login con correo y contraseña, menú lateral desplegable y edición de TODA la web (textos, fotos subidas o por enlace, tiempos, colores, secciones visibles, footer, contacto y logo).
- **Robot anti-pausa**: evita que Supabase pause tu base de datos por inactividad (ver más abajo).
- **Seguridad**: reglas RLS de Supabase (solo el administrador puede cambiar datos) y cabeceras de seguridad.
- Acceso oculto al panel: escudo invisible al final de la web (5 clics o 5 toques) o la dirección `/admin`.

Posicionamiento en Google: lee **`SEO-GUIA.md`** (qué incluye ya la web y qué tienes que hacer tú: Search Console, Google Business Profile, provincia, etc.).

## Estructura

```
index.html                       Web pública
admin/index.html                 Panel de administración
404.html                         Página de error
legal/index.html                 Aviso legal, privacidad y cookies (enlazadas en el footer)
.gitignore
vercel.json                      Cabeceras, caché y tarea programada (robot)
api/keepalive.js                 Robot anti-pausa (Vercel Cron)
.github/workflows/keepalive.yml  Robot anti-pausa de respaldo (GitHub Actions)
assets/css/styles.css
assets/js/config.js              <-- AQUÍ pegas tus claves de Supabase
assets/js/defaults.js            Contenido por defecto
assets/js/site.js  admin.js  legal.js   Código de la web, del panel y de las páginas legales
assets/img/                      Logo (PNG transparente), fotos, favicon
supabase/schema.sql              Tablas, reglas de seguridad, robot y fotos
supabase/2-crear-administrador.sql   Da permisos de administrador a tu correo
```

## PASO 1 — Crear el proyecto en Supabase

1. https://supabase.com → crea cuenta → **New project** (nombre, contraseña de base de datos, región cercana, p. ej. *West EU*).
2. Espera 1–2 minutos.

## PASO 2 — Crear tablas y reglas

**SQL Editor → New query** → pega TODO `supabase/schema.sql` → **Run** (debe decir *Success*). Puedes ejecutarlo más veces sin problema.

## PASO 3 — Crear tu usuario administrador

1. **Authentication → Users → Add user → Create new user**: tu correo y una contraseña fuerte, con **Auto Confirm User** marcado.
2. **SQL Editor**: pega `supabase/2-crear-administrador.sql` (cambiando el correo por el tuyo) → **Run**.
3. Recomendado: **Authentication → Providers → Email** → desactiva *Allow new users to sign up*.

## PASO 4 — Conectar la web con Supabase

**Project Settings → API**: copia **Project URL** y la clave **anon public** y pégalas en `assets/js/config.js`.
La clave *anon* es pública por diseño. **Nunca** pegues la clave `service_role`.

## PASO 5 — Publicar en Vercel

**Con GitHub (recomendado):** sube el contenido de esta carpeta a un repositorio (con `index.html` en la raíz) → en https://vercel.com **Add New → Project** → elige el repositorio → **Framework Preset: Other**, *Build Command* y *Output Directory* vacíos → **Deploy**.
**Con terminal:** `npm i -g vercel`, y dentro de la carpeta `vercel --prod`.

## PASO 6 — Ajustes finales

1. Supabase → **Authentication → URL Configuration**: *Site URL* = tu dirección (Vercel o dominio) y en *Redirect URLs* añade `https://TU-DOMINIO/admin/` (necesario para "He olvidado mi contraseña"; la barra final `/` es importante).
2. Dominio propio: Vercel → Settings → Domains.
3. Vista previa en redes: en `index.html` cambia `content="assets/img/og-image.jpg"` por la dirección completa (p. ej. `https://cubiertastorres.com/assets/img/og-image.jpg`).
4. En el panel → *Ajustes generales* rellena "Dirección web".

## PASO 7 — Robot anti-pausa (IMPORTANTE)

Los proyectos gratuitos de Supabase se pausan si en una semana tienen muy poca actividad. Si se pausa, el panel deja de funcionar y la web muestra los textos por defecto en vez de tus cambios. El robot hace una pequeña escritura diaria para evitarlo. Puedes activar uno o los dos (recomendado: los dos).

**Robot A — Vercel Cron (se ejecuta cada día a las 07:00 UTC)**
1. Vercel → tu proyecto → **Settings → Environment Variables** y añade:
   - `SUPABASE_URL` = tu Project URL
   - `SUPABASE_ANON_KEY` = tu clave anon public
   - `CRON_SECRET` = una cadena larga aleatoria (recomendado; así solo Vercel puede activar el robot)
2. **Deployments → Redeploy** para que tome las variables.
3. Comprueba: Vercel → **Settings → Cron Jobs** debe mostrar `/api/keepalive`; pulsa **Run** y mira el resultado (debe ser 200).
   Nota: en el plan gratuito de Vercel las tareas programadas están limitadas a una por día, que es suficiente.

**Robot B — GitHub Actions (respaldo, cada 2 días)**
1. GitHub → tu repositorio → **Settings → Secrets and variables → Actions → New repository secret**: crea `SUPABASE_URL` y `SUPABASE_ANON_KEY`.
2. Pestaña **Actions** → "Mantener Supabase activo" → **Run workflow** para probarlo (debe salir en verde).
   GitHub puede desactivar las tareas programadas de repositorios públicos sin actividad durante mucho tiempo; si pasa, vuelve a activarlas en la pestaña Actions.

Para comprobar que funciona: el **Dashboard del panel** muestra el último latido en verde si fue hace menos de 48 horas (también puedes verlo en Supabase → Table Editor → `keepalive`). Si actualizas desde una versión anterior, **vuelve a ejecutar `supabase/schema.sql` completo** para que el panel pueda leer ese dato.
Solución definitiva: pasar el proyecto a un plan de pago (los proyectos de pago no se pausan).

## Funciones del panel y de la web (resumen)

- **Entrada con animación:** al abrir la web, el logo se forma como una cinta que entra por un lado, se queda visible unos segundos y sale por el otro. Solo ocurre al entrar (una vez por visita; no se repite al recargar). Se puede tocar la pantalla para saltarla. Se activa/desactiva y se ajustan los segundos en *Ajustes generales*. Se salta sola para Google y herramientas de medición.
- **Acceso al panel:** campos de correo y contraseña siempre vacíos, con un ojo para mostrar u ocultar la contraseña.
- **Cierre automático de sesión:** en *Seguridad y cuenta* eliges el **tiempo total de inactividad** (minutos) y los **segundos de cuenta atrás**. Al llegar a ese momento aparece una cuenta atrás gigante en rojo; mover el ratón o tocar la pantalla la cancela y reinicia el tiempo; si llega a 0 se cierra la sesión (los cambios sin guardar se pierden).
- **Footer, área por área:** *Footer* en el panel tiene cinco áreas (marca y redes, columna Servicios, columna Contacto, datos de contacto y línea legal) con títulos y líneas que puedes mostrar u ocultar.
- **Estado del robot:** el *Dashboard* muestra el último latido del robot anti-pausa y avisa si lleva días sin ejecutarse.

## Cómo se usa

- **Entrar al panel:** `https://TU-DOMINIO/admin` (o 5 clics/toques en el escudo oculto del final).
- **Cambiar contenido:** elige la sección, edita y pulsa **Guardar cambios**; se ve al instante.
- **Fotos:** en cada campo de foto puedes subir un archivo (se comprime solo) o pegar un enlace `https://…`.
- **Tiempo de las fotos de portada:** Ajustes generales → "Segundos entre fotos de la portada".
- **Cambiar contraseña:** Panel → Seguridad y cuenta.

## Lista de comprobación tras publicar

- [ ] La web carga y se ven las fotos y el logo.
- [ ] `/admin` permite entrar con tu correo y contraseña.
- [ ] Cambias un texto, guardas y se ve en la web.
- [ ] Los enlaces legales del footer abren sus páginas y muestran tus datos reales (no los de ejemplo).
- [ ] El robot (`/api/keepalive`, botón *Run* en Vercel) responde 200 y `keepalive.last_ping` se actualiza.
- [ ] Sustituyes los datos de ejemplo: email, dirección, CIF y fotos de antes y después.

## Tipografías

Títulos: **Barlow Condensed**. Texto: **Manrope**. Citas: **Playfair Display**. Se cargan desde Google Fonts (enlaces en `index.html`). Para no depender de Google (RGPD), descarga los `.woff2` de https://gwfh.mranftl.com/fonts, guárdalos en `assets/fonts/`, decláralos con `@font-face` en `assets/css/styles.css` y borra los enlaces de Google Fonts.

## Datos de ejemplo que debes sustituir

Email (`tu email`), dirección, CIF, horario y las fotos de "antes y después". Todo se cambia desde el panel. **Páginas legales:** el footer enlaza a `/legal/` (aviso legal, privacidad y cookies). Se rellenan solas con tus datos de Contacto y Footer (nombre, CIF, dirección, email), pero son **textos orientativos**: haz que un asesor legal los revise antes de publicar. Si más adelante añades analítica, publicidad o formularios que guarden datos, habrá que actualizarlos (y pedir consentimiento de cookies si procede).

## Preguntas frecuentes

- **No se ve el contenido que guardé:** revisa `config.js`, que ejecutaste todo `schema.sql` y que tu correo está en `admins` (paso 3). Si el proyecto está pausado, entra en Supabase y pulsa *Resume project*.
- **"Esta cuenta no tiene permisos":** falta el paso 3.2.
- **No puedo subir fotos:** el bucket `site-media` lo crea `schema.sql`; vuelve a ejecutarlo.
- **El robot da error 500:** faltan las variables de entorno del paso 7.
- **El robot da 502 / 404:** no ejecutaste `schema.sql` completo (falta la función `keepalive_ping`).
- **Copias de seguridad:** Supabase → Database → Backups; o exporta la tabla `site_content`.
- **Sin Supabase configurado** la web funciona con el contenido de `defaults.js`; solo se desactiva el panel.
