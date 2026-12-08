# Pendientes del sitio (actualizado el 8 de diciembre de 2026)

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

## Lo que se hizo el 8 de diciembre (decisiones de Nata)

- **Abono y cambios.** Abono de $30.000 para separar la cita, que se descuenta del total; el saldo se paga al terminar. Avisando con mínimo 6 horas se cambia la cita para otro día y el abono pasa a la nueva fecha; con menos de 6 horas o sin aviso, el abono no se devuelve. Está en `/terminos/#citas`, en la pregunta frecuente de la home (también en inglés y en el JSON-LD), en los puntos del formulario de reserva, en `/novias-y-eventos/`, en la guía "Cómo prepararte" y en `llms.txt`.
- **Abono por Nequi** al mismo número donde se agenda (302 838 6938). La cita cambiada debe quedar dentro del mismo mes; una fecha posterior solo si se acuerda con Natalia.
- **Referidas.** La clienta que trae una amiga nueva (que dice su nombre al agendar y asiste) tiene 10 % en sus próximas 3 citas; no acumulable. En `/terminos/#referidas`, pregunta frecuente de la home, `llms.txt` y plantilla 5.
- **Domicilio.** En Armenia y todo el Quindío, solo con reserva previa; el desplazamiento tiene un cargo extra que se acuerda directamente con Natalia. Nueva pregunta frecuente en la home y en Novias, sección en Novias y campo "¿Dónde?" en su formulario.
- **Promo de enero de 2027 activada.** 10 % en todos los servicios de la lista para citas del 1 al 31 de enero de 2027; no acumulable y no aplica al desplazamiento. La franja sale sola en todas las páginas esas fechas (`js/moritas.js`, bloque `PROMO`) con enlace a `/terminos/#promociones`. Probada con fechas simuladas: no sale el 31 de diciembre ni el 1 de febrero.
- **Términos y condiciones** reescritos para proteger al negocio y al desarrollador del sitio: abono, cambios, domicilio, promociones, salud (declaración de la clienta, menores con acudiente), datos (formulario y Google Analytics), responsabilidad (quienes hicieron el sitio no prestan los servicios) y, al final, "Página hecha con amor por FastLab".

## Datos que faltan de Nata (no se inventaron)

Las preguntas abiertas están en `Preguntas para Nata.txt`, en la carpeta del cliente. La sección de equipo se deja para después.


1. **Quién te atiende** (para después). Foto, nombre y formación o cursos, para una sección de equipo.
2. **Prueba de sensibilidad.** ¿Hace prueba de parche antes de extensiones o lifting?
3. **Puntualidad.** Cuántos minutos de tolerancia da si la clienta llega tarde.
4. **Domicilio.** Qué servicios hace a domicilio.
5. **Grupos.** Cuántas personas puede atender para un mismo evento.
6. **Referidas.** Si se suman (2 amigas = 6 citas) y si tienen fecha límite.
7. **Confirmar** lo que se escribió por ella: pérdida del abono con menos de 6 horas, condiciones de la promo de enero, menores con acudiente, y las respuestas sobre alergias y embarazo.

## Para hacer una vez en Google Analytics 4

- Administrar → Eventos: marcar `generate_lead` como **evento clave**.
- Administrar → Definiciones personalizadas: crear dimensiones de evento `service`, `placement`, `method` y `map`.
- Usar enlaces con UTM para saber de dónde llegan las clientas:
  - Biografía de Instagram: `https://cejasypestanasarmenia.com/?utm_source=instagram&utm_medium=bio`
  - Sitio web del perfil de Google: `https://cejasypestanasarmenia.com/?utm_source=google&utm_medium=perfil`
  - Estados de WhatsApp: `https://cejasypestanasarmenia.com/?utm_source=whatsapp&utm_medium=estado`

## Google Business Profile (solo Nata puede cambiarlo)

- Cargar los precios nuevos y el horario "domingos y festivos solo con cita previa".
- Mover el pin al nuevo local (Carrera 15 # 2N-09).
- Poner como sitio web el enlace con UTM de arriba.
- Pedir reseñas después de cada cita con el enlace corto o con el QR impreso.

## Mantenimiento del sitio

- **Promo.** Para cambiar la de enero o crear otra: bloque `PROMO` de `js/moritas.js` (texto y fechas) y sección 4 de `/terminos/`. Siempre las dos.
- **Precios.** Aparecen en `index.html` (tarjetas, filas, formulario y JSON-LD), en cada subpágina, en `/blog/precios-cejas-y-pestanas-armenia/`, en la tabla y el formulario de `/novias-y-eventos/` y en `llms.txt`. Si cambian, hay que cambiarlos en todos.
- **Reseñas.** Para agregar reseñas nuevas, se copian tal cual en `data/reviews.json` y se ejecuta `python tools/render_reviews.py` (con `--check` solo verifica). Si la calificación deja de ser 5,0, se cambia `averageRating`. Mostrar las reseñas automáticamente necesitaría una clave de la API de Google Places con facturación; por ahora no vale la pena.
- **IndexNow.** Después de cada despliegue con páginas nuevas o cambiadas, enviar las URL (clave en la raíz del sitio).
- **Archivos públicos.** GitHub Pages publica todo el repositorio, así que este `TODO.md`, `data/`, `js/` y `tools/` también quedan accesibles por URL.
- **Inglés.** Solo existe en la home (botón ES/EN). Las subpáginas y el blog están solo en español.

## Ya resuelto antes (1 de diciembre)

- Los 8 precios oficiales, sin combos ni retoque; la frase de marca; festivos con cita previa; reseñas reales en lugar del banner de consulta gratis; sin promo en diciembre ni día de puertas abiertas.
- Mantenimiento de extensiones: no se ofrece con precio; el texto dice "cuando notes espacios, escríbenos y te asesoramos".
