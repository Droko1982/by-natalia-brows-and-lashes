# Pendientes tras la actualización de precios y textos (1 de diciembre de 2026)

## Confirmado por Nata por WhatsApp (1 de diciembre) y ya aplicado

- Los 8 precios oficiales, sin combos ni retoque.
- La frase "Un espacio para priorizarte y sentirte linda con un servicio personalizado."
- Festivos con cita previa.
- El banner de consulta gratis se reemplaza por reseñas reales.
- Sin promo del 10 % en diciembre y sin día de puertas abiertas.

## Resuelto con los datos de la página (Nata puede corregirlo cuando quiera)

1. **Mantenimiento de extensiones.** No está en la lista oficial, así que no se ofrece en el sitio. El texto dice "cuando notes espacios, escríbenos y te asesoramos".
2. **Costo en dos meses en `/blog/lash-lifting-vs-extensiones-de-pestanas/`.** Quedó como comparación sin monto total, porque sin precio de mantenimiento no se puede calcular. La fórmula está en un comentario HTML de esa sección (`90.000 + 2×M` a `90.000 + 3×M`). Si algún día hay precio de mantenimiento, se recalcula.
3. **Lifting de $70.000.** El cuerpo de la página mantiene "incluye tinte", como ya decía; solo se quitó "con tinte" de títulos y etiquetas de precio.
4. **Henna.** La FAQ de `/diseno-de-cejas-armenia/` dice que dura "en la piel, entre una y dos semanas; en el vello, varias semanas más".
5. **Efectos.** Las descripciones nuevas de húmedo y wispy y la tabla por forma de ojo están en `/blog/efectos-de-pestanas/` y en `/extensiones-de-pestanas-armenia/`.

## Pendiente

- **Imagen de precios de Nata.** Cuando la envíe, revisar que coincida con la web. No va en la página: las imágenes con precios quedan desactualizadas.
- **Enero de 2027: promo del 10 %.** Nata la quiere para enero. Faltan las condiciones (servicios, fechas) y entonces se agrega a la web.
- **Google Business Profile.** Nata tiene que cargar ahí los precios nuevos y el horario "domingos y festivos solo con cita previa". Desde el código no se puede.
- **Reseña de "Mauricio Rodríguez".** Está entre las 8 destacadas, como se pidió. Si es del desarrollador del sitio, conviene no destacarla.
- **Después del deploy:** enviar las 11 URL del sitemap a IndexNow (clave en la raíz del sitio).

## Mantenimiento del sitio

- **Reseñas.** Se editan en `data/reviews.json` y después se ejecuta `python tools/render_reviews.py`. El script regenera el bloque y verifica que el HTML coincide letra por letra; `--check` solo verifica. Cuando cambie el número en Google, actualiza `totalReviews` (hoy 19; solo 18 reseñas tienen texto).
- **Archivos públicos.** GitHub Pages publica todo el repositorio, así que este `TODO.md`, `data/` y `tools/` también quedan accesibles por URL.
- **Inglés.** Solo existe en la home (toggle ES/EN). Las subpáginas y el blog están solo en español.
