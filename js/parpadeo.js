/* Portada: el ojo parpadea al hacer scroll, con cuadros reales de un video del estudio (images/ba-3-after.mp4).
   La primera imagen (<img>) es el cuadro con el ojo abierto. Encima va un <canvas> que recorre los cuadros
   de images/parpadeo/ según el scroll. Si algo falla, queda la imagen fija. */
(function () {
    'use strict';
    var arch = document.querySelector('.hero-arch');
    var img = arch && arch.querySelector('img');
    if (!img) return;

    var N = 33, SHUT0 = 14, SHUT1 = 18;      // total de cuadros; entre SHUT0 y SHUT1 el ojo está cerrado
    var BASE = '/images/parpadeo/';
    var frames = new Array(N), canvas, ctx, ready = false;
    var value = 0, target = 0, forced = null, raf = 0, last = 0, s0 = 0, s1 = 1;

    // tramo de scroll en el que parpadea: mientras el ojo cruza la parte media de la pantalla
    function measure() {
        var r = arch.getBoundingClientRect(), vh = window.innerHeight;
        var eyeY = r.top + window.scrollY + r.height * .47;
        s0 = Math.max(0, eyeY - vh * .64);
        s1 = Math.max(s0 + 260, eyeY - vh * .2);
    }
    function ease(x) { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }
    function wanted() {
        if (forced !== null) return forced;
        var p = Math.min(1, Math.max(0, (window.scrollY - s0) / (s1 - s0)));
        if (p < .42) return ease(p / .42) * SHUT0;                              // se cierra
        if (p < .58) return SHUT0 + (p - .42) / .16 * (SHUT1 - SHUT0);           // se queda cerrado un momento
        return SHUT1 + ease((p - .58) / .42) * (N - 1 - SHUT1);                  // se abre
    }

    // el cuadro pedido o, si aún no ha llegado, el más cercano que sí
    function near(i) {
        for (var d = 0; d < N; d++) {
            if (frames[i - d]) return frames[i - d];
            if (frames[i + d]) return frames[i + d];
        }
        return null;
    }
    function draw() {
        if (!ready) return;
        var i = Math.min(N - 1, Math.floor(value)), t = value - i, a = near(i), b = near(Math.min(N - 1, i + 1));
        if (!a) return;
        ctx.globalAlpha = 1; ctx.drawImage(a, 0, 0, canvas.width, canvas.height);
        if (t > .01 && b !== a) { ctx.globalAlpha = t; ctx.drawImage(b, 0, 0, canvas.width, canvas.height); }
    }
    function tick(now) {
        raf = 0;
        var dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
        target = wanted();
        value += (target - value) * (1 - Math.exp(-dt * 10));   // inercia, como un scroll suave
        if (Math.abs(target - value) < .01) value = target;
        draw();
        if (value !== target) raf = requestAnimationFrame(tick);
    }
    function kick() { if (ready && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }

    function fit() {
        var w = img.clientWidth, h = img.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (!w || !h) return;
        w = Math.round(Math.min(w * dpr, 640)); h = Math.round(w * 1.25);
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; ctx.imageSmoothingQuality = 'high'; }
        measure(); draw(); kick();
    }

    function start() {
        canvas = document.createElement('canvas');
        canvas.className = 'hero-blink'; canvas.setAttribute('aria-hidden', 'true');
        ctx = canvas.getContext('2d');
        if (!ctx) return;
        frames[0] = img; arch.appendChild(canvas); ready = true; fit();
        window.addEventListener('scroll', kick, { passive: true });
        window.addEventListener('resize', fit);
        if (window.ResizeObserver) new ResizeObserver(fit).observe(arch);
        load();
    }
    // primero uno de cada cuatro (el movimiento ya se entiende) y luego los intermedios, de a cuatro a la vez
    function load() {
        var q = [], i, step;
        for (step = 4; step >= 1; step /= 2) for (i = 1; i < N; i++) if (i % step === 0 && q.indexOf(i) < 0) q.push(i);
        function next() {
            if (!q.length) return;
            var n = q.shift(), im = new Image();
            im.src = BASE + (n < 10 ? '0' : '') + n + '.webp';
            (im.decode ? im.decode() : new Promise(function (ok, no) { im.onload = ok; im.onerror = no; }))
                .then(function () { frames[n] = im; draw(); }, function () { }).then(next);
        }
        next(); next(); next(); next();
    }

    function boot() {
        if (img.complete && img.naturalWidth) start(); else img.addEventListener('load', start, { once: true });
    }
    // no compite con la carga de la página: empieza cuando el navegador tiene un respiro
    if (window.requestIdleCallback) requestIdleCallback(boot, { timeout: 1200 }); else setTimeout(boot, 300);

    // para revisarlo a mano: moritasParpadeo(0..1) fija el momento del parpadeo; moritasParpadeo(null) vuelve al scroll
    window.moritasParpadeo = function (c) {
        forced = (c === null || c === undefined) ? null : c * (N - 1);
        if (forced !== null) value = forced;
        draw(); kick();
    };
})();
