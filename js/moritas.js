/* Moritas Estudio de Belleza: medición (GA4), UTM, formulario de reserva por WhatsApp y aviso de promoción.
   Se carga en todas las páginas con <script src="/js/moritas.js" defer></script>.
   Sin datos personales: el formulario no envía nada a ningún servidor, solo arma el mensaje y abre WhatsApp. */
(function () {
    'use strict';

    var WA_NUMBER = '573028386938';

    /* ===== PROMOCIÓN =====
       Activa: la franja sale sola en todas las páginas del 1 al 31 de enero de 2027 (fecha del dispositivo).
       Condiciones completas en /terminos/#promociones; si cambian, cambiar las dos partes. */
    var PROMO = {
        activa: true,
        desde: '2027-01-01',
        hasta: '2027-01-31',
        texto: '🫐 Enero en Moritas: 10 % de descuento en todos los servicios de cejas y pestañas, para citas del 1 al 31 de enero.',
        boton: 'Quiero la promo',
        mensaje: 'Hola Moritas 🫐 vi la promoción de enero (10 % de descuento) en la página web y quiero agendar.',
        condiciones: '/terminos/#promociones'
    };

    var PAGE_SERVICE = {
        '/extensiones-de-pestanas-armenia/': 'Extensiones de pestañas',
        '/lash-lifting-armenia/': 'Lash lifting',
        '/laminado-de-cejas-armenia/': 'Laminado de cejas',
        '/diseno-de-cejas-armenia/': 'Diseño de cejas',
        '/novias-y-eventos/': 'Novias y eventos'
    };

    var PLACES = [
        ['.sticky-cta', 'barra_fija'],
        ['.wa-popup', 'chat'],
        ['.wa-float, #waFloat', 'boton_flotante'],
        ['.promo-band', 'promo'],
        ['.navbar, .site-header, .mobile-menu', 'menu'],
        ['.hero, .page-hero', 'portada'],
        ['.pricing, .price-card, .card', 'precios'],
        ['.services', 'servicios'],
        ['.cta, .cta-band', 'cierre'],
        ['.faq, .faq-list', 'preguntas'],
        ['#ubicacion, .location', 'ubicacion'],
        ['footer', 'pie']
    ];

    /* ===== UTM: se guarda la primera fuente de la sesión ===== */
    var utm = {};
    try {
        var q = new URLSearchParams(location.search);
        ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) {
            if (q.get(k)) utm[k] = q.get(k).slice(0, 100);
        });
        if (Object.keys(utm).length) sessionStorage.setItem('moritas_utm', JSON.stringify(utm));
        else utm = JSON.parse(sessionStorage.getItem('moritas_utm') || '{}');
    } catch (e) { utm = {}; }

    function serviceOf(el) {
        var s = el && el.closest('[data-service]');
        return s ? s.getAttribute('data-service') : (PAGE_SERVICE[location.pathname] || 'general');
    }

    function placeOf(el) {
        var own = el.closest('[data-place]');
        if (own) return own.getAttribute('data-place');
        for (var i = 0; i < PLACES.length; i++) if (el.closest(PLACES[i][0])) return PLACES[i][1];
        return 'contenido';
    }

    function track(name, el, extra) {
        if (typeof window.gtag !== 'function') return;
        var p = { page_path: location.pathname };
        if (el) {
            p.service = serviceOf(el);
            p.placement = placeOf(el);
            p.link_text = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
        }
        for (var k in utm) p[k] = utm[k];
        for (k in extra || {}) p[k] = extra[k];
        window.gtag('event', name, p);
    }
    window.moritasTrack = track;

    /* ===== Clics: WhatsApp, Instagram, cómo llegar, reseñas, llamadas ===== */
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href]');
        if (!a) return;
        var h = a.href;
        if (h.indexOf('wa.me/') > -1) track('generate_lead', a, { method: 'whatsapp' });
        else if (h.indexOf('writereview') > -1 || /\/resena\/?$/.test(a.pathname)) track('review_click', a);
        else if (h.indexOf('/maps/dir/') > -1 || h.indexOf('/maps/search/') > -1) track('directions_click', a, { map: 'google' });
        else if (h.indexOf('waze.com/') > -1) track('directions_click', a, { map: 'waze' });
        else if (h.indexOf('instagram.com') > -1) track('instagram_click', a);
        else if (h.indexOf('tel:') === 0) track('phone_click', a);
    }, true);

    /* ===== Formulario de reserva: arma el mensaje y abre WhatsApp ===== */
    function fechaLarga(v) {
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
        if (!m) return v;
        var d = new Date(+m[1], +m[2] - 1, +m[3]);
        var opts = { weekday: 'long', day: 'numeric', month: 'long' };
        if (d.getFullYear() !== new Date().getFullYear()) opts.year = 'numeric';
        try { return d.toLocaleDateString('es-CO', opts); }
        catch (e) { return v; }
    }

    function hoyISO(offsetDays) {
        var d = new Date();
        d.setDate(d.getDate() + (offsetDays || 0));
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    document.querySelectorAll('form[data-booking]').forEach(function (form) {
        form.querySelectorAll('input[type="date"]').forEach(function (inp) {
            inp.min = hoyISO(0);
            inp.max = hoyISO(365);
            var hint = form.querySelector('[data-sunday-hint]');
            if (hint) inp.addEventListener('change', function () {
                var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(inp.value);
                hint.hidden = !(m && new Date(+m[1], +m[2] - 1, +m[3]).getDay() === 0);
            });
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (form.reportValidity && !form.reportValidity()) return;
            var lines = [form.getAttribute('data-intro') || 'Hola Moritas 🫐 quiero agendar una cita.'];
            var service = 'general';
            form.querySelectorAll('[data-label]').forEach(function (f) {
                var v = (f.value || '').trim();
                if (!v) return;
                if (f.type === 'date') v = fechaLarga(v);
                if (f.tagName === 'SELECT') v = f.options[f.selectedIndex].getAttribute('data-wa') || f.options[f.selectedIndex].text;
                if (f.hasAttribute('data-service-field')) service = v;
                lines.push(f.getAttribute('data-label') + ': ' + v);
            });
            lines.push('(Enviado desde la página web)');
            var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
            track('generate_lead', null, { method: 'formulario', service: service, placement: form.getAttribute('data-place') || 'formulario' });
            track('booking_form_submit', null, { service: service });
            var w = window.open(url, '_blank');
            if (w) { try { w.opener = null; } catch (err) {} }
            else location.href = url;
        });
    });

    /* ===== Aviso de promoción (solo si está activa y dentro de las fechas) ===== */
    (function () {
        var hoy = hoyISO(0);
        if (!PROMO.activa || !PROMO.texto || hoy < PROMO.desde || hoy > PROMO.hasta) return;
        var anchor = document.querySelector('section.hero, section.page-hero');
        if (!anchor) return;
        var band = document.createElement('div');
        band.className = 'promo-band';
        band.setAttribute('style', 'background:linear-gradient(135deg,#8E3F72,#50283F);color:#fff;text-align:center;padding:14px 20px;font-weight:600;line-height:1.5');
        var span = document.createElement('span');
        span.textContent = PROMO.texto + ' ';
        var a = document.createElement('a');
        a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(PROMO.mensaje);
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = PROMO.boton + ' →';
        a.setAttribute('style', 'color:#fff;text-decoration:underline;white-space:nowrap');
        band.appendChild(span);
        band.appendChild(a);
        if (PROMO.condiciones) {
            var c = document.createElement('a');
            c.href = PROMO.condiciones;
            c.textContent = 'Ver condiciones';
            c.setAttribute('style', 'color:#fff;opacity:.85;font-weight:400;font-size:.9em;margin-left:14px;text-decoration:underline;white-space:nowrap');
            band.appendChild(c);
        }
        anchor.parentNode.insertBefore(band, anchor.nextSibling);
    })();
})();
