/**
 * Zenon - app.js
 * Interactividad UT4: precarga, validación de formulario, menú hamburguesa,
 * carrusel de clips, filtros y modal.
 */
document.addEventListener('DOMContentLoaded', function () {

    /* ---------- Precarga (solo inicio) ---------- */
    var precarga = document.getElementById('precarga');
    if (precarga) {
        window.setTimeout(function () {
            precarga.classList.add('precarga-oculta');
            window.setTimeout(function () {
                precarga.style.display = 'none';
            }, 500);
        }, 2000);
    }

    /* ---------- Validacion de formulario ---------- */
    var form = document.querySelector('.formulario-busqueda');
    var campo = document.getElementById('campo-codigo-partida');
    var error = document.getElementById('error-codigo-partida');

    function mostrarError(mensaje) {
        if (!error || !campo) return;
        error.textContent = mensaje;
        campo.setAttribute('aria-invalid', 'true');
    }

    function limpiarError() {
        if (!error || !campo) return;
        error.textContent = '';
        campo.removeAttribute('aria-invalid');
    }

    function validarCampo() {
        if (!campo) return true;
        var valor = campo.value.trim();
        var patronSteam = /^\d{17}$/;
        var patronCodigo = /^CSGO-[A-Za-z0-9]{5}-[A-Za-z0-9]{5}-[A-Za-z0-9]{5}-[A-Za-z0-9]{5}-[A-Za-z0-9]{5}$/;

        if (!valor) {
            mostrarError('Introduce un Steam ID o un código de partida para continuar.');
            return false;
        }
        if (valor.length < 5) {
            mostrarError('El código es demasiado corto. Revisa el Steam ID o el código de partida.');
            return false;
        }
        // Acepta SteamID64 o código CSGO; si no coincide con formatos conocidos, avisa pero no envía.
        if (!patronSteam.test(valor) && !patronCodigo.test(valor)) {
            mostrarError('Formato no reconocido. Ejemplo: 76561198000000000 o CSGO-ABCDE-12345-FGHIJ-67890-KLMNO.');
            return false;
        }
        limpiarError();
        return true;
    }

    if (form && campo) {
        campo.addEventListener('input', function () {
            if (campo.value.trim() === '') {
                limpiarError();
            } else {
                validarCampo();
            }
        });

        form.addEventListener('submit', function (e) {
            if (!validarCampo()) {
                e.preventDefault();
                campo.focus();
            }
        });
    }

    /* ---------- Menu hamburguesa ---------- */
    var botonMenu = document.querySelector('.boton-menu');
    var navegacion = document.getElementById('menu-principal');

    function abrirMenu() {
        if (!botonMenu || !navegacion) return;
        botonMenu.setAttribute('aria-expanded', 'true');
        botonMenu.setAttribute('aria-label', 'Cerrar menú de navegación');
        navegacion.classList.add('menu-abierto');
        botonMenu.classList.add('menu-abierto');
    }

    function cerrarMenu() {
        if (!botonMenu || !navegacion) return;
        botonMenu.setAttribute('aria-expanded', 'false');
        botonMenu.setAttribute('aria-label', 'Abrir menú de navegación');
        navegacion.classList.remove('menu-abierto');
        botonMenu.classList.remove('menu-abierto');
    }

    if (botonMenu && navegacion) {
        botonMenu.addEventListener('click', function () {
            var abierto = botonMenu.getAttribute('aria-expanded') === 'true';
            if (abierto) {
                cerrarMenu();
            } else {
                abrirMenu();
            }
        });

        navegacion.addEventListener('click', function (e) {
            if (e.target && e.target.classList.contains('enlace-navegacion')) {
                cerrarMenu();
            }
        });

        document.addEventListener('click', function (e) {
            var abierto = botonMenu.getAttribute('aria-expanded') === 'true';
            if (!abierto) return;
            if (!navegacion.contains(e.target) && !botonMenu.contains(e.target)) {
                cerrarMenu();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && botonMenu.getAttribute('aria-expanded') === 'true') {
                cerrarMenu();
                botonMenu.focus();
            }
        });
    }

    /* ---------- Carrusel de clips ---------- */
    var carrusel = document.querySelector('[data-carrusel]');
    if (carrusel) {
        var slides = carrusel.querySelectorAll('[data-slide]');
        var indicadores = carrusel.querySelectorAll('[data-carrusel-indicador]');
        var botonPrev = carrusel.querySelector('[data-carrusel-prev]');
        var botonNext = carrusel.querySelector('[data-carrusel-next]');
        var textoActual = carrusel.querySelector('[data-carrusel-actual]');
        var textoTotal = carrusel.querySelector('[data-carrusel-total]');
        var indice = 0;

        if (textoTotal) textoTotal.textContent = String(slides.length);

        function pausarVideos(contenedor) {
            var videos = contenedor.querySelectorAll('video');
            for (var i = 0; i < videos.length; i++) {
                videos[i].pause();
            }
        }

        function mostrarSlide(nuevo) {
            if (!slides.length) return;
            pausarVideos(carrusel);
            indice = (nuevo + slides.length) % slides.length;
            for (var i = 0; i < slides.length; i++) {
                var activa = i === indice;
                slides[i].classList.toggle('activa', activa);
                slides[i].setAttribute('aria-hidden', activa ? 'false' : 'true');
            }
            for (var j = 0; j < indicadores.length; j++) {
                var activo = j === indice;
                indicadores[j].classList.toggle('activo', activo);
                if (activo) {
                    indicadores[j].setAttribute('aria-current', 'true');
                } else {
                    indicadores[j].removeAttribute('aria-current');
                }
            }
            if (textoActual) textoActual.textContent = String(indice + 1);
        }

        if (botonPrev) {
            botonPrev.addEventListener('click', function () { mostrarSlide(indice - 1); });
        }
        if (botonNext) {
            botonNext.addEventListener('click', function () { mostrarSlide(indice + 1); });
        }
        for (var k = 0; k < indicadores.length; k++) {
            (function (pos) {
                indicadores[pos].addEventListener('click', function () {
                    mostrarSlide(pos);
                });
            })(k);
        }

        carrusel.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                mostrarSlide(indice - 1);
            }
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                mostrarSlide(indice + 1);
            }
        });

        mostrarSlide(0);
    }

    /* ---------- Filtros de clips ---------- */
    var botonesFiltro = document.querySelectorAll('[data-filtro]');
    var tarjetasClip = document.querySelectorAll('.tarjeta-clip[data-categoria]');

    function aplicarFiltro(filtro) {
        for (var i = 0; i < botonesFiltro.length; i++) {
            var activo = botonesFiltro[i].getAttribute('data-filtro') === filtro;
            botonesFiltro[i].classList.toggle('activo', activo);
            botonesFiltro[i].setAttribute('aria-pressed', activo ? 'true' : 'false');
        }
        for (var j = 0; j < tarjetasClip.length; j++) {
            var categoria = tarjetasClip[j].getAttribute('data-categoria');
            var visible = filtro === 'todos' || categoria === filtro;
            tarjetasClip[j].classList.toggle('oculta', !visible);
        }
    }

    for (var f = 0; f < botonesFiltro.length; f++) {
        botonesFiltro[f].addEventListener('click', function (e) {
            aplicarFiltro(e.currentTarget.getAttribute('data-filtro'));
        });
    }

    /* ---------- Modal de clip ---------- */
    var modal = document.getElementById('modal-clip');
    var modalTitulo = document.getElementById('modal-clip-titulo');
    var modalCategoria = document.getElementById('modal-clip-categoria');
    var modalDescripcion = document.getElementById('modal-clip-descripcion');
    var modalVideo = document.getElementById('modal-clip-video');
    var modalWebm = document.getElementById('modal-clip-webm');
    var modalMp4 = document.getElementById('modal-clip-mp4');
    var modalAviso = document.getElementById('modal-clip-aviso');
    var botonesVerClip = document.querySelectorAll('.boton-ver-clip');

    function cerrarModal() {
        if (!modal) return;
        if (modalVideo) {
            modalVideo.pause();
            modalVideo.removeAttribute('src');
            if (modalWebm) modalWebm.removeAttribute('src');
            if (modalMp4) modalMp4.removeAttribute('src');
            modalVideo.load();
        }
        if (modal.open) modal.close();
    }

    function abrirModal(datos) {
        if (!modal) return;
        if (modalTitulo) modalTitulo.textContent = datos.titulo || 'Clip';
        if (modalCategoria) {
            modalCategoria.textContent = datos.categoria || '';
            modalCategoria.className = 'etiqueta-categoria ' + (datos.categoria === 'Error táctico' ? 'categoria-error' : 'categoria-buena');
        }
        if (modalDescripcion) modalDescripcion.textContent = datos.descripcion || '';

        var tieneVideo = !!(datos.mp4 || datos.webm);
        if (modalVideo) {
            modalVideo.poster = datos.poster || 'recursos/audiovisual/poster-clip.jpg';
            if (datos.webm) { modalWebm.setAttribute('src', datos.webm); } else { modalWebm.removeAttribute('src'); }
            if (datos.mp4) { modalMp4.setAttribute('src', datos.mp4); } else { modalMp4.removeAttribute('src'); }
            modalVideo.load();
            modalVideo.classList.toggle('oculto', !tieneVideo);
        }
        if (modalAviso) {
            modalAviso.hidden = tieneVideo;
        }

        if (typeof modal.showModal === 'function') {
            modal.showModal();
        } else {
            modal.setAttribute('open', 'open');
        }
    }

    for (var b = 0; b < botonesVerClip.length; b++) {
        botonesVerClip[b].addEventListener('click', function (e) {
            var btn = e.currentTarget;
            abrirModal({
                titulo: btn.getAttribute('data-titulo'),
                categoria: btn.getAttribute('data-categoria'),
                descripcion: btn.getAttribute('data-descripcion'),
                poster: btn.getAttribute('data-poster'),
                webm: btn.getAttribute('data-video-webm'),
                mp4: btn.getAttribute('data-video-mp4')
            });
        });
    }

    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                cerrarModal();
            }
        });
        var botonesCerrar = modal.querySelectorAll('[data-modal-cerrar]');
        for (var c = 0; c < botonesCerrar.length; c++) {
            botonesCerrar[c].addEventListener('click', cerrarModal);
        }
        modal.addEventListener('close', function () {
            if (modalVideo) {
                modalVideo.pause();
            }
        });
    }

});
