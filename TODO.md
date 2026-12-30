# Pendientes del sitio (actualizado el 29 de diciembre de 2026)

## Lo que se hizo el 6 de diciembre para conseguir más citas

- **Agendar en un toque.** Cada tarjeta de servicio y cada fila de precios tiene su botón "Agendar", que abre WhatsApp con el servicio y el precio ya escritos. Las tarjetas de precio de las subpáginas también.
- **Formulario de reserva** en la home (`/#reservar`) y en `/novias-y-eventos/`: nombre, servicio, día y hora preferidos. Abre WhatsApp con el mensaje listo; no guarda datos en ningún servidor.
- **Botones flotantes.** En móvil, la barra "Agendar Cita Ahora" aparece cuando la clienta pasa los botones de la portada, y el globo de chat ya no se muestra (duplicaba la barra). En escritorio, el globo aparece a los 4 segundos o al bajar, y si la clienta cierra el chat no se vuelve a abrir solo durante 7 días.
- **Medición GA4** (en `js/moritas.js`, compartido por todas las páginas): `generate_lead` con `method` (whatsapp o formulario), `service`, `placement` (precios, portada, barra_fija, chat…), `page_path` y `utm_*`; además `booking_form_submit`, `directions_click` (`map`: google o waze), `review_click`, `instagram_click` y `phone_click`. GA se carga con la primera interacción o 3,5 s después de cargar la página, para que la página abra más rápido.
- **Confianza.** Se quitaron frases que no se pueden demostrar ("el mejor centro", "preferido de Armenia", "bioseguridad certificada", "técnicas certificadas", "pocas citas disponibles esta semana", "en línea"). Una sola cifra: "500+ procedimientos realizados". Nuevas preguntas frecuentes: cambiar o cancelar la cita, alergias y piel sensible, embarazo y lactancia.
- **Reseñas.** El número total ya no se muestra, porque crece cada semana y quedaba desactualizado. Se muestran la calificación, las reseñas copiadas de Google y el enlace "Ver todas en Google", que siempre está al día.
- **Páginas nuevas:** `/novias-y-eventos/` y tres guías: precios en Armenia, laminado o henna, y cómo prepararte para tu cita. Están en el sitemap, en `llms.txt`, en el blog y en el pie de todas las páginas.
- **Cómo llegar:** botón de Waze junto al de Google Maps.
- **Enlace corto para pedir reseñas:** `cejasypestanasarmenia.com/resena` lleva directo a escribir la reseña en Google. Sirve para mandarlo por WhatsApp después de cada cita.
- **Reseñas destacadas:** la de "Mauricio Rodríguez" salió de las 8 destacadas y en su lugar quedó la de Alexandra Ospina (la de Mauricio sigue en "Ver las 18 reseñas").
- **Velocidad:** las secciones de abajo de la home se diagraman solo cuando la clienta se acerca (`content-visibility`), las formas animadas de la portada ya no se repintan en cada cuadro, el pulso del botón de WhatsApp se quitó, las fotos de servicios en móvil bajan la versión pequeña y los videos de antes y después tienen imagen de portada.

## Lo que se hizo el 8 de diciembre (respuestas de Nata)

- **Abono y cambios.** Abono de $30.000 por transferencia a Bancolombia o Llave (Bre-B); los datos se envían por WhatsApp. Se descuenta del total y el saldo se paga al terminar (efectivo, Bancolombia o Llave; ya no se menciona Nequi ni Daviplata). Avisando con mínimo **12 horas**, la cita se pasa a otro día del mismo mes (o después si se acuerda con Natalia) y el abono sigue vigente; con menos de 12 horas o sin aviso, se pierde. Espera máxima: 10 minutos.
- **Citas solo presenciales y una persona por cita.** No hay domicilio. Cejas: 30 min a 1 h 30; pestañas: 1 h 30 a 3 h (las extensiones ahora dicen "entre hora y media y tres horas"). Novias ya no pregunta cuántas personas ni dónde.
- **Prueba de alergia** si la clienta la pide (pregunta de alergias de la home y términos).
- **Referidas.** 1 amiga nueva que asiste = 10 % en las 2 citas siguientes; 2 amigas o más = 10 % en las 3 siguientes (máximo 3); 2 meses para usarlas; no acumulable. En `/terminos/#referidas`, pregunta frecuente de la home, `llms.txt` y plantilla 5.
- **Sin promociones en la página.** Nata las anuncia en sus historias. El bloque `PROMO` de `js/moritas.js` quedó apagado y sin texto; los términos dicen que las promociones se anuncian en las historias.
- **Términos y condiciones** que protegen al negocio y a quien hizo el sitio, con "Página hecha con amor por FastLab" al final.
- **Portada en iPhone.** Con el texto agrandado de Safari el contenido se corría a la derecha y las cifras (500+, 1:1, 100%) se salían; ahora la columna no puede ser más ancha que la pantalla. El sello ya no tapa la foto en celular ni en tablet. Revisado de 300 a 1440 px en todas las páginas.
- **Fotos reales de Nata** en cada servicio: laminado con color y con sombreado, extensiones efecto húmedo, anime, natural y pestañina, lifting con laminado, diseño con medición y sin color, y su foto nueva en "Sobre nosotras". La foto de la chica de blusa amarilla ya no aparece como laminado (era de extensiones). Galería de efectos reales en la guía de efectos.
- **Sección "Nuestro espacio"** después de "Sobre nosotras": espacio limpio, herramientas desinfectadas e insumos de calidad, con el video del estudio (se reproduce sin sonido al llegar a él), Nata trabajando y la fachada. Los videos con gorro de Navidad no se usaron porque se ven viejos después de diciembre; están en la carpeta `dic 2026` del cliente.

## Lo que se hizo el 10 de diciembre: SEO por anillos

El sitio ahora apunta a tres niveles de búsqueda, en este orden de importancia:

1. **Armenia y todo el Quindío (lo principal).** `/cejas-y-pestanas-quindio/` ahora tiene una sección «Municipio por municipio» con los 12 municipios, barrios del norte, centro y sur de Armenia, los corregimientos (El Caimo, Barcelona, La Virginia, Quebrada Negra, Pueblo Tapao) y un enlace «Ver ruta» de Google Maps para cada uno. Además, 4 preguntas frecuentes nuevas, entre ellas la de que no hay domicilio. El título nombra «los 12 municipios».
2. **Eje Cafetero (segundo nivel).** Página nueva `/cejas-y-pestanas-eje-cafetero/` para Pereira, Dosquebradas, Santa Rosa de Cabal, Cartago, Alcalá, Ulloa, Caicedonia, Sevilla, Cajamarca, Ibagué y Manizales. Dice claramente que solo hay un estudio, en Armenia. Los tiempos son rangos aproximados, porque las fuentes no coinciden, y cada ciudad tiene «Ver ruta» con el tiempo real.
3. **Personas de visita desde todo el país (tercer nivel).** Página nueva `/de-visita-en-el-quindio/` para turistas y para quienes visitan a su familia: qué servicio dura todo el viaje, cómo agendar antes de llegar, tiempos desde el terminal, Salento, Filandia y los parques, cuidados con piscina y termales, precios y un resumen en inglés.

Además, en todo el sitio:
- **Datos estructurados.** La zona de atención (`areaServed`) ahora es la misma en todas las páginas: los 12 municipios del Quindío, Risaralda, el norte del Valle, Cajamarca, el Eje Cafetero y Colombia.
- **Preguntas frecuentes.** En las 4 páginas de servicio, la pregunta de otros municipios nombra los 12 municipios, el Eje Cafetero y a las visitantes, con enlaces. La portada tiene una pregunta nueva sobre clientas de otros municipios y ciudades.
- **Portada.** Bloque «Zona de atención» en Ubicación, textos de la introducción ampliados (en español y en inglés) y enlaces nuevos en la introducción y en el pie de página.
- **Pie de página** de todas las subpáginas, **sitemap** y **llms.txt** actualizados con las dos páginas nuevas.

Publicado el 10 de diciembre y revisado en vivo (sin errores en celular ni en escritorio). Las URL nuevas y las cambiadas ya se enviaron por IndexNow. Pendiente: pedir en Search Console (Inspección de URL → Solicitar indexación) las dos páginas nuevas.

## Lo que se hizo el 18 de diciembre: ampliación de SEO y revisión de errores

- **6 guías nuevas** (en `/blog/`): pestañas pelo a pelo o volumen, depilación de cejas con hilo o cera, cuidados del lash lifting y del laminado, henna para cejas, forma de cejas según tu rostro y glosario de cejas y pestañas. Solo usan datos que ya estaban en el sitio (precios, duraciones y cuidados).
- **Página en inglés** `/en/`: servicios, precios, cómo agendar, ubicación, tiempos desde Salento y Filandia y preguntas frecuentes. La portada y `/en/` se enlazan entre sí con `hreflang`.
- **Portada:** título más corto (el anterior tenía 104 caracteres y Google lo cortaba), preguntas frecuentes de los datos estructurados con tildes y signos (antes decían «Cuanto», «pestanas», «danan») e iguales a las que se ven, fila «Más guías» y enlace «English» en el pie. Se quitaron de `keywords` las dos frases con «mejor».
- **Descripciones** de Quindío, Eje Cafetero, De visita, Precios y Términos recortadas a menos de 160 caracteres para que Google no las corte.
- **Enlaces internos:** cada página de servicio enlaza sus guías nuevas; el pie de las 4 páginas de servicio ahora enlaza Eje Cafetero y De visita (no lo hacía); todos los pies enlazan «English»; el blog tiene la sección «Más guías» y datos estructurados con la lista de guías.
- **Imagen para compartir** (`twitter:image`) en todas las subpáginas, **sitemap** con las 7 URL nuevas (24 en total) y **llms.txt** con las guías nuevas, la página en inglés y una sección de sinónimos (pelo a pelo = clásicas, lifting = lash lifting, etc.).
- **Revisión de errores:** sin enlaces ni imágenes rotas, sin anclas rotas, HTML bien cerrado, 76 scripts sin errores de sintaxis, datos estructurados válidos, reseñas iguales a `data/reviews.json`, sin errores de consola en Chrome. En el sitio publicado: todas las URL del sitemap responden 200, `http` y `www` redirigen bien y el 404 funciona.

Publicado el 18 de diciembre y revisado en vivo (las 24 URL del sitemap responden 200); las 24 se enviaron por IndexNow. Pendiente: pedir indexación en Search Console (las 7 nuevas y las dos del 10 de diciembre).

## Lo que se hizo el 29 de diciembre: portada para celular

Objetivo: más citas por WhatsApp desde el celular. No se tocaron precios, abono, condiciones, URL, títulos, canonical, datos estructurados, `/en/` ni el diseño de escritorio (la portada mide lo mismo que antes a 1280 px: 12.922 px).

- **Primera pantalla (hasta 768 px):** título, frase corta, «★★★★★ 5,0 en Google · Ver reseñas» (enlace a la ficha), botón «Agendar Cita» y después la foto. A 390 px el botón termina a 398 px (antes empezaba a 757 px). Instagram quedó como enlace pequeño. La foto es la misma, sin recortar.
- **Portada más corta en celular:** de 17.238 px a 9.882 px a 390 px de ancho (360 px: 17.816 → 10.246; 768 px: 19.126 → 9.578). Servicios, proceso, guías, galería, espacio y sellos de confianza van en carruseles; precios en una fila por servicio con su botón; «Sobre nosotras» y el texto de introducción muestran 3 líneas con «Leer más»; preguntas frecuentes en `<details>` (5 a la vista y «Ver las 17 preguntas»). Nada se borró del HTML.
- **Orden en celular:** inicio, servicios, precios, resultados, reseñas, reserva, ubicación y luego el resto. Se hace con CSS (`order`), así que el HTML y el escritorio conservan su orden.
- **Preguntas frecuentes:** al pasar a `<details>` se corrigió un error viejo: las respuestas largas (cambiar o cancelar la cita) se cortaban a 300 px de alto.
- **Reseñas:** la de «Mauricio Rodríguez» ya no sale en la portada (`"hidden": true` en `data/reviews.json`; `tools/render_reviews.py` la omite). Quedan 17.
- **Blog:** bloque «¿Estás en Armenia o de visita en el Quindío?» en la guía de efectos de pestañas (después de la tabla de formas de ojo), con precio desde $90.000, botón de WhatsApp y enlace a la página de extensiones. Enlaces a las páginas de servicio en «Cómo prepararte» (no tenía ninguno), glosario (texto de enlace descriptivo) y henna.
- **Eventos:** verificado en el navegador que cada acción envía un solo `generate_lead` (portada, servicio, precio, barra fija, cierre y formulario), con servicio y ubicación y sin datos personales. No hubo que cambiar `js/moritas.js`. La calificación de la portada envía `review_read`; el bloque nuevo del blog envía `placement: blog_local`.

Publicado el 29 de diciembre y revisado en vivo: a 390 px la portada mide 9.867 px y el botón «Agendar Cita» termina a 398 px; a 1280 px mide 12.922 px, igual que antes; las 24 URL del sitemap responden 200 y no hay errores de consola. La portada y las 4 guías que cambiaron se enviaron por IndexNow.

Decisiones para confirmar:
- **Número de reseñas.** El encargo pedía «56 reseñas»; no se puso el número porque el 6 de diciembre se decidió no mostrarlo (se desactualiza). Si se quiere, va en el enlace `.hero-rating` de `index.html`.
- **Nombres de ubicación en GA4.** Se conservaron `portada`, `precios`, `barra_fija`, `boton_flotante`, etc. (no `hero`) para no partir los datos que hay desde el 6 de diciembre.

Mantenimiento: el «5,0» de la portada (`.hero-rating`) está escrito a mano; si la calificación cambia en Google, se cambia ahí y en `averageRating` de `data/reviews.json`. Todo lo de celular vive en un solo bloque de `index.html`: `MÓVIL COMPACTO`.

## Portada con parpadeo (30 de diciembre)

- La primera imagen es un cuadro del video del estudio (`images/parpadeo/`) y `js/parpadeo.js` hace un parpadeo completo con el scroll.
- La ceja y las pestañas con el ojo cerrado llevan retoque: usarla como portada, no como foto de antes y después.
- **Volver a la foto fija:** la portada anterior es el commit `289c1a7` (foto `images/gallery-3.webp`). Quitar el script `parpadeo.js` y devolver las rutas de la imagen y del `preload`; la descripción para Google se queda.
- La descripción de la portada vuelve a nombrar los servicios y el teléfono.

## SEO del 30 de diciembre

- 6 preguntas nuevas (visibles y en datos estructurados) con los nombres que usa la gente: volumen ruso, hawaiano, 3D, lifting y levantamiento de pestañas, cejas laminadas, alisado, planchado, perfilado, quinceañeras y grados.
- Las 6 guías nuevas quedaron en el pie de 23 páginas (antes tenían entre 5 y 8 enlaces internos).
- `sitemap.xml` incluye las fotos propias de cada página. Si se cambia una foto, se cambia también ahí.
- 6 preguntas de la portada igualadas con sus datos estructurados.
- **Pendiente:** la guía de precios dice «2026» en el título. Cuando Nata confirme los precios de 2027, actualizar título, descripción, H1 y fecha.

## Datos que faltan de Nata (no se inventaron)

1. **Quién te atiende** (se discute después). Foto, nombre y formación o cursos, para una sección de equipo.

Resuelto el 10 de diciembre: se hacen pruebas de alergia antes del servicio (la clienta la pide al agendar); si está en embarazo debe informarlo para ajustar los materiales y hacer pruebas adicionales (pregunta de la home en español e inglés, términos, lash lifting, guía "Cómo prepararte", Novias y `llms.txt`). Daviplata no, por ahora.

## Para hacer una vez en Google Analytics 4

- Administrar → Eventos: marcar `generate_lead` como **evento clave**.
- Administrar → Definiciones personalizadas: crear dimensiones de evento `service`, `placement`, `method` y `map`.
- Usar enlaces con UTM para saber de dónde llegan las clientas:
  - Biografía de Instagram: `https://cejasypestanasarmenia.com/?utm_source=instagram&utm_medium=bio`
  - Sitio web del perfil de Google: `https://cejasypestanasarmenia.com/?utm_source=google&utm_medium=perfil`
  - Estados de WhatsApp: `https://cejasypestanasarmenia.com/?utm_source=whatsapp&utm_medium=estado`

## Google Business Profile (solo Nata puede cambiarlo)

- Cargar los precios nuevos y el horario "domingos y festivos solo con cita previa".
- Pin en el nuevo local (Carrera 15 # 2N-09): ya aparece bien en la ficha pública (revisado el 30 de diciembre).
- Poner como sitio web el enlace con UTM de arriba.
- Pedir reseñas después de cada cita con el enlace corto o con el QR impreso.

## Mantenimiento del sitio

- **Promo.** Para cambiar la de enero o crear otra: bloque `PROMO` de `js/moritas.js` (texto y fechas) y sección 4 de `/terminos/`. Siempre las dos.
- **Precios.** Aparecen en `index.html` (tarjetas, filas, formulario y JSON-LD), en cada subpágina, en `/blog/precios-cejas-y-pestanas-armenia/`, en la tabla y el formulario de `/novias-y-eventos/`, en la tabla de precios y el resumen en inglés de `/de-visita-en-el-quindio/`, en las tarjetas y textos de `/cejas-y-pestanas-quindio/` y `/cejas-y-pestanas-eje-cafetero/` en `/en/`, en las guías nuevas del blog (pelo a pelo o volumen, hilo o cera, cuidados del lifting y el laminado, henna, cejas según tu rostro y glosario) y en `llms.txt`. Si cambian, hay que cambiarlos en todos.
- **Reseñas.** Para agregar reseñas nuevas, se copian tal cual en `data/reviews.json` y se ejecuta `python tools/render_reviews.py` (con `--check` solo verifica). Si la calificación deja de ser 5,0, se cambia `averageRating`. Mostrar las reseñas automáticamente necesitaría una clave de la API de Google Places con facturación; por ahora no vale la pena.
- **IndexNow.** Después de cada despliegue con páginas nuevas o cambiadas, enviar las URL (clave en la raíz del sitio).
- **Archivos públicos.** GitHub Pages publica todo el repositorio, así que este `TODO.md`, `data/`, `js/` y `tools/` también quedan accesibles por URL.
- **Inglés.** La home tiene el botón ES/EN y existe la página `/en/` (resumen completo en inglés, con precios, horario y dirección: si cambian, hay que cambiarlos allí también). Las demás subpáginas y el blog están solo en español.

## Ya resuelto antes (1 de diciembre)

- Los 8 precios oficiales, sin combos ni retoque; la frase de marca; festivos con cita previa; reseñas reales en lugar del banner de consulta gratis; sin promo en diciembre ni día de puertas abiertas.
- Mantenimiento de extensiones: no se ofrece con precio; el texto dice "cuando notes espacios, escríbenos y te asesoramos".

## Parpadeo rehecho y revisión del 30 de diciembre (tarde)

- **Parpadeo nuevo, aprobado y publicado:** los 17 cuadros salen de la misma foto nítida (el ojo ya no se corre ni se deforma), con ritmo de parpadeo real y desenfoque de movimiento. Los programas para rehacerlo están en la carpeta del cliente, `herramientas parpadeo`.
- **Revisión:** 26 páginas, 0 errores en la auditoría y 0 problemas al cargarlas en vivo a 390 y 1280 px. Portada reenviada por IndexNow.
- **Gemini y otras IA:** el sitio está abierto y completo; lo que falta está fuera del sitio (perfil de Google, reseñas, fichas en directorios). El paso a paso está en `Fichas para IA y directorios.txt` (secciones 7 y 8) en la carpeta del cliente.
