/* Portada: el ojo parpadea cuando se hace scroll, con cuadros reales de un video del estudio (images/ba-4-after.mp4).
   La primera imagen (<img>) es el ojo abierto. Encima va un <canvas> con los cuadros de images/parpadeo/:
   00 = ojo abierto, 01-08 = se cierra, 09 = ojo cerrado, 10-16 = se abre, y vuelve a 00.
   El scroll dispara un parpadeo completo a velocidad natural: así nunca queda detenido a medias.
   Si algo falla, queda la imagen fija. */
(function () {
    'use strict';
    var arch = document.querySelector('.hero-arch');
    var img = arch && arch.querySelector('img');
    if (!img) return;

    var N = 17;
    // [milisegundos, cuadro]: se cierra, asienta, se queda cerrado un instante y se abre
    var KEYS = [[0, 0], [130, 2], [230, 3], [480, 8], [540, 9], [800, 9], [880, 10], [1300, 16], [1560, 17]];
    var END = KEYS[KEYS.length - 1][0], TRAVEL = 70, REST = 900;   // px de scroll que lo disparan y pausa entre parpadeos
    var BASE = '/images/parpadeo/';
    var frames = new Array(N), canvas, ctx, ready = false, loaded = 0;
    var value = 0, forced = null, raf = 0, t0 = 0, playing = false, ended = -1e9, lastY = window.scrollY, travel = 0;

    function at(ms) {
        for (var k = 1; k < KEYS.length; k++) if (ms <= KEYS[k][0]) {
            var a = KEYS[k - 1], b = KEYS[k];
            return a[1] + (b[1] - a[1]) * (ms - a[0]) / (b[0] - a[0]);
        }
        return N;
    }
    function visible() {
        var r = arch.getBoundingClientRect(), y = r.top + r.height * .45;
        return y > 90 && y < window.innerHeight - 40;
    }

    // el cuadro pedido o, si aún no ha llegado, el más cercano que sí
    function near(i) {
        i = i % N;                       // después del último vuelve al ojo abierto
        for (var d = 0; d < N; d++) {
            if (frames[i - d]) return frames[i - d];
            if (frames[i + d]) return frames[i + d];
        }
        return null;
    }
    function draw() {
        if (!ready) return;
        var i = Math.floor(value), t = value - i, a = near(i), b = near(i + 1);
        if (!a) return;
        ctx.globalAlpha = 1; ctx.drawImage(a, 0, 0, canvas.width, canvas.height);
        if (t > .01 && b !== a) { ctx.globalAlpha = t; ctx.drawImage(b, 0, 0, canvas.width, canvas.height); }
    }
    function tick(now) {
        raf = 0;
        if (!playing) return;
        var ms = now - t0;
        if (ms >= END) { playing = false; ended = now; value = 0; travel = 0; draw(); return; }
        value = at(Math.max(0, ms)); draw();
        raf = requestAnimationFrame(tick);
    }
    function onScroll() {
        var y = window.scrollY; travel += Math.abs(y - lastY); lastY = y;
        if (playing || forced !== null || travel < TRAVEL || loaded < N - 1 || !visible()) return;
        if (performance.now() - ended < REST) return;
        playing = true; t0 = performance.now(); raf = requestAnimationFrame(tick);
    }

    function fit() {
        var w = img.clientWidth, h = img.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (!w || !h) return;
        w = Math.round(Math.min(w * dpr, 960)); h = Math.round(w * 1.25);
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; ctx.imageSmoothingQuality = 'high'; }
        draw();
    }

    function start() {
        canvas = document.createElement('canvas');
        canvas.className = 'hero-blink'; canvas.setAttribute('aria-hidden', 'true');
        ctx = canvas.getContext('2d');
        if (!ctx) return;
        frames[0] = img; arch.appendChild(canvas); ready = true; fit();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', fit);
        if (window.ResizeObserver) new ResizeObserver(fit).observe(arch);
        load();
    }
    // baja los cuadros de a cuatro; hasta tenerlos todos no parpadea, para que no salte
    function load() {
        var n = 0;
        function next() {
            if (++n >= N) return;
            var k = n, im = new Image();
            im.src = BASE + (k < 10 ? '0' : '') + k + '.webp';
            (im.decode ? im.decode() : new Promise(function (ok, no) { im.onload = ok; im.onerror = no; }))
                .then(function () { frames[k] = im; loaded++; }, function () { }).then(next);
        }
        next(); next(); next(); next();
    }

    function boot() {
        if (img.complete && img.naturalWidth) start(); else img.addEventListener('load', start, { once: true });
    }
    // no compite con la carga de la página: empieza cuando el navegador tiene un respiro
    if (window.requestIdleCallback) requestIdleCallback(boot, { timeout: 1200 }); else setTimeout(boot, 300);

    // para revisarlo a mano: moritasParpadeo(9) fija un cuadro; moritasParpadeo() vuelve a lo normal
    window.moritasParpadeo = function (c) {
        playing = false; forced = c === undefined ? null : +c; value = forced || 0; draw();
        return loaded;
    };
})();
