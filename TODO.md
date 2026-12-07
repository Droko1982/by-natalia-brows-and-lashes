# Pendientes del sitio (actualizado el 6 de diciembre de 2026)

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

## Datos que faltan de Nata (no se inventaron)

1. **Quién te atiende.** Foto, nombre y formación o cursos, para una sección de equipo. Sin esos datos no se publicó nada.
2. **Prueba de sensibilidad.** ¿Hace prueba de parche antes de extensiones o lifting? Si sí, se agrega a la pregunta de alergias.
3. **Abono y cancelación.** ¿Pide abono para apartar la cita? ¿Cuánto y con cuántas horas hay que avisar? Hoy el sitio solo dice "avísanos con la mayor anticipación posible".
4. **Novias y eventos.** Confirmar que atiende a varias personas para un mismo evento (la página lo dice como "organizamos los horarios según la disponibilidad") y si quiere ofrecer servicio a domicilio (hoy no se ofrece).
5. **Promo de enero de 2027.** Con las condiciones definidas, se activa en `js/moritas.js` (bloque `PROMO`: `activa: true`, texto y fechas) y sale una franja en todas las páginas.
6. **Preguntas de salud.** Que lea las respuestas sobre alergias y embarazo y diga si quiere cambiar algo.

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

- **Precios.** Aparecen en `index.html` (tarjetas, filas, formulario y JSON-LD), en cada subpágina, en `/blog/precios-cejas-y-pestanas-armenia/`, en la tabla y el formulario de `/novias-y-eventos/` y en `llms.txt`. Si cambian, hay que cambiarlos en todos.
- **Reseñas.** Para agregar reseñas nuevas, se copian tal cual en `data/reviews.json` y se ejecuta `python tools/render_reviews.py` (con `--check` solo verifica). Si la calificación deja de ser 5,0, se cambia `averageRating`. Mostrar las reseñas automáticamente necesitaría una clave de la API de Google Places con facturación; por ahora no vale la pena.
- **IndexNow.** Después de cada despliegue con páginas nuevas o cambiadas, enviar las URL (clave en la raíz del sitio).
- **Archivos públicos.** GitHub Pages publica todo el repositorio, así que este `TODO.md`, `data/`, `js/` y `tools/` también quedan accesibles por URL.
- **Inglés.** Solo existe en la home (botón ES/EN). Las subpáginas y el blog están solo en español.

## Ya resuelto antes (1 de diciembre)

- Los 8 precios oficiales, sin combos ni retoque; la frase de marca; festivos con cita previa; reseñas reales en lugar del banner de consulta gratis; sin promo en diciembre ni día de puertas abiertas.
- Mantenimiento de extensiones: no se ofrece con precio; el texto dice "cuando notes espacios, escríbenos y te asesoramos".
