/* Portada: el ojo de la foto parpadea al hacer scroll.
   La foto (<img>) no se toca: encima va un <canvas> WebGL que solo se ve mientras el párpado se mueve
   y solo pinta la zona del ojo. Con el ojo abierto el lienzo es transparente y queda la foto original.
   Datos trazados sobre images/gallery-3.webp (900x1125); la textura auxiliar gallery-3-parpadeo.webp
   trae la piel sin pestañas (mitad izquierda) y la zona de pestañas (mitad derecha). */
(function () {
    'use strict';
    var arch = document.querySelector('.hero-arch');
    var img = arch && arch.querySelector('img');
    if (!img || !window.WebGL2RenderingContext) return;

    var VERT = '#version 300 es\nin vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
    var FRAG = [
        '#version 300 es',
        'precision highp float;',
        'uniform sampler2D uP,uX;uniform float uC,uAA;uniform vec4 uFit;in vec2 v;out vec4 o;',
        'const vec2 SZ=vec2(900.,1125.);',
        'const vec2 I=vec2(170.,436.);',                      // lagrimal
        'const vec2 EA=vec2(.88134,.47247);',                 // eje del ojo (lagrimal -> comisura)
        'const vec2 NB=vec2(.47247,-.88134);',                // perpendicular, hacia la ceja
        'const float L=440.236;',                             // largo del ojo
        'const vec4 CU=vec4(773.281,-1806.089,3397.360,-2110.714);',  // borde del párpado superior
        'const vec4 CL=vec4(20.761,-726.210,1059.252,-586.086);',     // borde del párpado inferior
        'const vec3 K=vec3(.075,.07,.075);',                  // color de la pestaña
        'const float A=262.;',                                // hasta dónde se estira la piel (bajo la ceja)
        'float crv(vec4 c,float a){float x=clamp(a/L,0.,1.);return x*(1.-x)*(c.x+x*(c.y+x*(c.z+x*c.w)));}',
        'vec2 im(float a,float b){return I+a*EA+b*NB;}',
        'vec3 ph(vec2 p){return texture(uP,p/SZ).rgb;}',
        'vec3 sk(vec2 p){vec2 u=clamp(p/SZ,.004,.996);return texture(uX,vec2(u.x*.5,u.y)).rgb;}',
        'float wz(vec2 p){vec2 u=clamp(p/SZ,.004,.996);return texture(uX,vec2(.5+u.x*.5,u.y)).r;}',
        // cuánta luz dejan pasar las pestañas en un punto de la foto (1 = no hay pestaña)
        'vec3 lash(float a,float b){vec2 p=im(a,b);',
        '  float g=wz(p)*mix(smoothstep(-3.,1.5,b-crv(CU,a)),1.,smoothstep(L-14.,L+6.,a));',
        '  vec3 r=clamp((ph(p)-K)/max(sk(p)-K,vec3(.05)),0.,1.5);',
        '  return mix(vec3(1.),r,g);}',
        // la foto sin pestañas superiores
        'vec3 bare(float a,float b){vec2 p=im(a,b);vec3 t=lash(a,b);',
        '  vec3 f=(ph(p)-(1.-t)*K)/max(t,vec3(.05));',
        '  return mix(sk(p),f,smoothstep(.22,.55,min(t.r,min(t.g,t.b))));}',
        'void main(){',
        '  vec2 q=(v*uFit.xy+uFit.zw)*SZ;vec2 d=q-I;float a=dot(d,EA),b=dot(d,NB);',
        '  float U=crv(CU,a),Lo=crv(CL,a),c=uC;',
        '  float E=mix(U,Lo-3.-7.*smoothstep(L-90.,L-15.,a),c);',                           // borde del párpado en este instante
        // párpado: la piel entre la ceja y el borde se estira hacia abajo
        '  float bs=b;if(b<A){float r=(A-b)/(A-U),dl=(U-E)/(A-U);bs=A-(2.*r/(1.+sqrt(1.+4.*dl*r)))*(A-U);}',
        '  bs=max(bs,U+9.*c*smoothstep(L-70.,L-15.,a));',      // no estira el rojo de la comisura
        '  vec3 lid=bare(a,bs);',
        // textura de piel real (grano de la mejilla de la misma foto) donde el relleno es liso
        '  vec2 ck=vec2(494.-abs(a-480.)*.8,1050.-bs*.95);lid+=(ph(ck)-sk(ck))*1.15*wz(im(a,bs))*smoothstep(0.,.3,c);',
        '  float span=smoothstep(-10.,60.,a)*smoothstep(L+30.,L-60.,a);',
        '  float h=b-E;',
        '  float x=clamp(a/L,0.,1.),dome=smoothstep(0.,1.,4.*x*(1.-x));',
        '  float cr=b-(mix(U,Lo,c*.45)+30.+44.*dome);',                     // pliegue del párpado
        '  lid*=1.-c*dome*(.035*exp(-cr*cr/60.)+.06*exp(-cr*cr/900.));',
        '  lid*=1.-.24*c*span*exp(-max(h,0.)/30.);',           // volumen: sombra suave junto a la línea de pestañas
        '  lid*=1.+.13*c*dome*exp(-pow((h-66.)/40.,2.));',     // y un brillo leve en el centro del párpado
        '  vec3 eye=bare(a,b)*(1.-.42*span*smoothstep(.0,.2,c)*exp(-max(-h,0.)/15.));',  // sombra del párpado sobre el ojo
        '  vec3 base=mix(eye,lid,smoothstep(-uAA,uAA,h));',
        // pestañas: pegadas al borde; al cerrar se acortan, giran y terminan apuntando hacia abajo
        '  float s=1.-1.62*smoothstep(.04,1.,c);const float M=.30;',
        '  float w=clamp(.5+s/(2.*M),0.,1.);',
        // más allá de la comisura la raíz sigue el borde de abajo del abanico, para que al girar no haga gancho
        '  float ex=smoothstep(L-26.,L+58.,a),Ux=U-46.*ex,hx=b-(E-ex*mix(46.,10.,c)-c*.00045*pow(max(a-L,0.),2.));',
        '  vec3 tu=max(lash(a,Ux+hx/max(s,M)),vec3(.002)),td=max(lash(a,Ux+hx/min(s,-M)),vec3(.002));',
        '  vec3 t=pow(tu,vec3(w))*pow(td,vec3(1.-w));',
        '  vec3 col=t*base+(1.-t)*K;',
        // solo se pinta la zona del ojo; fuera queda la foto original
        '  float z=smoothstep(-70.,-30.,a)*smoothstep(730.,690.,a)*smoothstep(-250.,-215.,b)*smoothstep(275.,255.,b);',
        '  float al=z*smoothstep(0.,.02,c);',
        '  o=vec4(clamp(col,0.,1.)*al,al);',
        '}'
    ].join('\n');

    // Motor de dibujo. Va suelto (sin usar nada de afuera) porque se ejecuta dentro de un Web Worker:
    // así preparar WebGL y compilar no congela la página. Si el navegador no puede, corre aquí mismo.
    function engine(canvas, vert, frag, photo, aux, lost) {
        var gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
        if (!gl) return null;
        var prog = gl.createProgram();
        [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]].forEach(function (d) {
            var sh = gl.createShader(d[0]); gl.shaderSource(sh, d[1]); gl.compileShader(sh); gl.attachShader(prog, sh);
        });
        gl.bindAttribLocation(prog, 0, 'p');
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        [photo, aux].forEach(function (source, unit) {
            gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
            gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
            gl.generateMipmap(gl.TEXTURE_2D);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        });
        var u = {}; ['uP', 'uX', 'uC', 'uAA', 'uFit'].forEach(function (n) { u[n] = gl.getUniformLocation(prog, n); });
        gl.uniform1i(u.uP, 0); gl.uniform1i(u.uX, 1);
        canvas.addEventListener('webglcontextlost', lost);
        return function (f) {     // f = [ancho, alto, encuadre x4, suavizado, cierre]
            if (canvas.width !== f[0] || canvas.height !== f[1]) { canvas.width = f[0]; canvas.height = f[1]; }
            gl.viewport(0, 0, f[0], f[1]);
            gl.uniform4f(u.uFit, f[2], f[3], f[4], f[5]); gl.uniform1f(u.uAA, f[6]); gl.uniform1f(u.uC, f[7]);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
    }

    var canvas, paint = null, frame = null, ready = false;
    var value = 0, target = 0, forced = null, raf = 0, last = 0, s0 = 0, s1 = 1;

    // mismo encuadre que object-fit: cover + object-position de la foto
    function fit() {
        var cw = img.clientWidth, ch = img.clientHeight;
        if (!cw || !ch) return false;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var pos = getComputedStyle(img).objectPosition.split(' ');
        var px = parseFloat(pos[0]) / 100, py = parseFloat(pos[1]) / 100;
        if (isNaN(px)) px = .5; if (isNaN(py)) py = .5;
        var sc = Math.max(cw / 900, ch / 1125), dw = 900 * sc, dh = 1125 * sc;
        frame = [Math.round(cw * dpr), Math.round(ch * dpr), cw / dw, ch / dh, -(cw - dw) * px / dw, -(ch - dh) * py / dh, Math.max(.8, .9 / (sc * dpr)), 0];
        return true;
    }

    // tramo de scroll en el que parpadea: mientras el ojo cruza la parte media de la pantalla
    function measure() {
        var r = arch.getBoundingClientRect(), vh = window.innerHeight;
        var eyeY = r.top + window.scrollY + r.height * .47;
        s0 = Math.max(0, eyeY - vh * .64);
        s1 = Math.max(s0 + 240, eyeY - vh * .2);
    }
    function ease(e0, e1, x) { x = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return x * x * (3 - 2 * x); }
    function wanted() {
        if (forced !== null) return forced;
        var p = (window.scrollY - s0) / (s1 - s0);
        if (p <= 0 || p >= 1) return 0;
        return ease(0, .44, p) - ease(.56, 1, p);      // se cierra, se queda un instante y se abre
    }

    function draw() {
        if (!ready || !frame) return;
        frame[7] = value; paint(frame);
        canvas.style.opacity = value > .0005 ? '1' : '0';
    }
    function tick(now) {
        raf = 0;
        var dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
        target = wanted();
        value += (target - value) * (1 - Math.exp(-dt * 11));   // inercia, como un scroll suave
        if (Math.abs(target - value) < .0008) value = target;
        draw();
        if (value !== target) raf = requestAnimationFrame(tick);
    }
    function kick() { if (ready && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }

    function off() { ready = false; if (canvas) canvas.style.opacity = '0'; }
    function go() {
        if (!fit()) return;
        ready = true; measure(); draw(); kick();
        window.addEventListener('scroll', kick, { passive: true });
        var refit = function () { if (fit()) { measure(); draw(); kick(); } };
        window.addEventListener('resize', refit);
        if (window.ResizeObserver) new ResizeObserver(refit).observe(arch);
    }
    function start(aux) {
        canvas = document.createElement('canvas');
        canvas.className = 'hero-blink'; canvas.setAttribute('aria-hidden', 'true');
        arch.appendChild(canvas);
        if (canvas.transferControlToOffscreen && window.createImageBitmap && window.Worker) {
            var opt = { colorSpaceConversion: 'none' };
            Promise.all([createImageBitmap(img, opt), createImageBitmap(aux, opt)]).then(function (b) {
                var src = 'var E=' + engine + ',P;onmessage=function(e){var d=e.data;if(d.f){P&&P(d.f);return;}' +
                    'try{P=E(d.c,d.v,d.g,d.p,d.x,function(){postMessage(0)});}catch(_){P=null;}postMessage(P?1:0);};';
                var url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
                var w = new Worker(url), oc = canvas.transferControlToOffscreen();
                paint = function (f) { w.postMessage({ f: f }); };
                w.onmessage = function (e) { URL.revokeObjectURL(url); if (e.data) go(); else off(); };
                w.onerror = off;
                w.postMessage({ c: oc, v: VERT, g: FRAG, p: b[0], x: b[1] }, [oc, b[0], b[1]]);
            }).catch(off);
        } else {
            try { paint = engine(canvas, VERT, FRAG, img, aux, off); } catch (e) { paint = null; }
            if (paint) go();
        }
    }

    var auxSrc = '/images/gallery-3-parpadeo.webp';
    function boot() {
        var next = function () {
            var aux = new Image();
            aux.onload = function () { start(aux); };
            aux.src = auxSrc;
        };
        if (img.complete && img.naturalWidth) next(); else img.addEventListener('load', next, { once: true });
    }
    // no espera al resto de la página (mapa, videos): arranca en cuanto el navegador tiene un respiro
    if (window.requestIdleCallback) requestIdleCallback(boot, { timeout: 1200 }); else setTimeout(boot, 300);

    // para revisar el efecto a mano: moritasParpadeo(0..1) fija el cierre; moritasParpadeo(null) vuelve al scroll
    window.moritasParpadeo = function (c) { forced = (c === null || c === undefined) ? null : +c; if (forced !== null) { value = forced; } kick(); if (ready) draw(); };
})();
