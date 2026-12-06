# Guía de SEO — cubiertastorres.com

Nadie puede garantizar el primer puesto en Google. Esta guía separa lo que **ya hace la web** de lo que **tienes que hacer tú**, que es donde se gana el posicionamiento local.

## 1. Lo que ya incluye la web

- **Dominio y HTTPS:** todo apunta a `https://cubiertastorres.com/` (canonical, Open Graph, sitemap, datos estructurados). `www.cubiertastorres.com` redirige automáticamente al dominio sin www (hay que añadir ambos en Vercel).
- **Etiquetas:** título y descripción únicos (se rellenan con tu provincia), idioma `es`, metaetiquetas para redes y favicons.
- **Datos estructurados (JSON-LD):** ficha de negocio de tejados (`RoofingContractor`) con nombre, teléfono, horario, zona, servicios y redes, y preguntas frecuentes (`FAQPage`). La dirección y el email solo se publican cuando los rellenas con datos reales; los datos de ejemplo nunca salen.
- **Estructura de contenido:** un solo H1, títulos H2/H3 ordenados, más de 600 palabras de texto útil (servicios, sobre nosotros, método, 8 preguntas frecuentes) y todas las imágenes con texto alternativo.
- **Rastreo:** `robots.txt`, `sitemap.xml` (con la dirección ya puesta), `noindex` en el panel y en las páginas legales, página 404 propia.
- **Velocidad y móvil:** diseño adaptado a móvil, imágenes optimizadas y con carga diferida, la primera imagen se precarga, tipografías con `display=swap`, caché larga en las imágenes.
- **Contenido real editable:** desde el panel cambias títulos, textos, provincia, municipios, horario y fotos.

## 2. Lo que tienes que hacer tú (por orden de importancia)

1. **Rellena el panel con datos reales y completos** (Ajustes generales, Sobre nosotros, Contacto y Footer):
   - **Provincia o localidad principal** (p. ej. Zaragoza). Es lo más importante: Google necesita saber dónde trabajas. Se usa en el título, los textos y los datos estructurados.
   - **Municipios donde trabajas** (separados por comas): cada uno es una oportunidad de aparecer en búsquedas locales.
   - Teléfono, email corporativo (`info@cubiertastorres.com` cuando lo crees), dirección si atiendes en local, CIF y horario para Google (formato `Mo-Sa 08:00-19:00`).
   - Enlaces de Facebook e Instagram, si los tienes.
2. **Conecta el dominio en Vercel:** Settings → Domains → añade `cubiertastorres.com` y `www.cubiertastorres.com`, y pon los registros DNS que Vercel te indique en tu proveedor de dominio. Después, en Supabase (Authentication → URL Configuration) cambia el *Site URL* a `https://cubiertastorres.com` y añade `https://cubiertastorres.com/admin/` en *Redirect URLs*.
3. **Google Search Console** (https://search.google.com/search-console):
   - Añade la propiedad **Dominio** `cubiertastorres.com` y verifícala con el registro DNS TXT que te dé.
   - En *Sitemaps* envía `https://cubiertastorres.com/sitemap.xml`.
   - En *Inspección de URL* pega la portada y pulsa *Solicitar indexación*.
4. **Ficha de Google Business Profile** (https://business.google.com) — la pieza que más pesa en búsquedas locales como "reparación de tejados en tu ciudad":
   - Categoría principal: contratista/servicio de tejados. Añade el resto de servicios.
   - Si no atiendes en local, configura **área de servicio** con tus municipios.
   - Nombre, teléfono, web y horario **idénticos** a los de la web (Google compara esos datos).
   - Sube fotos reales de trabajos (antes y después) y actualízalas con frecuencia.
   - Verifica la ficha (te enviarán un código o harán videollamada).
5. **Reseñas en Google:** pide a cada cliente satisfecho que deje su reseña en tu ficha (puedes enviarle el enlace corto de la ficha) y responde a todas. Las reseñas reales son un factor muy importante en local. Nunca compres ni inventes reseñas.
6. **Presencia en otros sitios** con los mismos datos (nombre, teléfono y web): Páginas Amarillas, Habitissimo y similares, Facebook, Instagram. Que enlacen a `cubiertastorres.com`.
7. **Contenido nuevo con regularidad:** sube trabajos terminados con una descripción real (qué problema había, qué se hizo, en qué municipio). Las fotos de "antes y después" con texto son lo que más ayuda.

## 3. Comprobaciones tras publicar

- Rich Results Test: https://search.google.com/test/rich-results (pega tu URL; deben salir *negocio local* y *preguntas frecuentes* sin errores).
- PageSpeed Insights: https://pagespeed.web.dev (revisa móvil).
- Prueba de optimización para móviles y cobertura de indexación en Search Console.
- Busca `site:cubiertastorres.com` en Google pasados unos días.

## 4. Plazos y cosas a evitar

- La indexación suele tardar de unos días a un par de semanas; subir posiciones en local lleva **semanas o meses** y depende de la competencia de tu zona.
- Evita: comprar enlaces, reseñas falsas, esconder texto, repetir palabras clave a la fuerza, o publicar datos distintos en cada sitio.

## 5. Limitaciones de esta versión (para tener en cuenta)

- El contenido que editas en el panel se muestra mediante JavaScript. Google lo ejecuta, pero la copia estática que ve un rastreador sin JavaScript (bloque `noscript` de `index.html`) es la original. Si cambias el teléfono o los servicios, actualiza también ese bloque.
- Las tipografías vienen de Google Fonts. Para mejorar velocidad y privacidad puedes alojarlas en el proyecto (ver README).
- La web no incluye analítica (Google Analytics). Si la añades, hará falta un aviso de cookies con consentimiento y actualizar la política de cookies.
