
document.addEventListener('DOMContentLoaded', function() {

    // ==================== Año dinámico en footer ====================
    function mostrarAnioActual() {
        const copyrightElement = document.getElementById('copyright');
        if (copyrightElement) {
            const anioActual = new Date().getFullYear();
            copyrightElement.innerHTML = `© ${anioActual} AgroCasanare Digital - Todos los derechos reservados`;
        }
    }
    mostrarAnioActual();

    // ==================== Mensaje de bienvenida personalizado ====================
    function mostrarMensajeBienvenida() {
        const mensajeDiv = document.createElement('div');
        mensajeDiv.className = 'mensaje-bienvenida';
        mensajeDiv.textContent = '🌾 ¡Bienvenido a AgroCasanare Digital! Donde la Calidad y tradición es del campo yopalense.';
        document.body.appendChild(mensajeDiv);
        
        setTimeout(() => {
            mensajeDiv.style.opacity = '0';
            mensajeDiv.style.transition = 'opacity 0.5s';
            setTimeout(() => {
                if (mensajeDiv.parentNode) {
                    mensajeDiv.remove();
                }
            }, 500);
        }, 5000);
    }
    mostrarMensajeBienvenida();

    // ==================== Menú hamburguesa  ====================
    function inicializarMenuHamburguesa() {
        const menuBtn = document.getElementById('menuHamburguesa');
        const navMenu = document.getElementById('navPrincipal');
        
        if (menuBtn && navMenu) {
            const listaMenu = navMenu.querySelector('.menu-navegacion');
            
            menuBtn.addEventListener('click', function() {
                if (listaMenu) {
                    listaMenu.classList.toggle('mostrar');
                }
            });
            
            // Cerrar menu al hacer clic en un enlace para los dispositivos moviles
            const enlaces = document.querySelectorAll('.nav-link');
            enlaces.forEach(enlace => {
                enlace.addEventListener('click', function() {
                    if (window.innerWidth <= 600 && listaMenu) {
                        listaMenu.classList.remove('mostrar');
                    }
                });
            });
        }
    }
    inicializarMenuHamburguesa();

    // ==================== boton de Cotizar ahora ====================
    function inicializarBotonCotizarAhora() {
        const btnCotizarAhora = document.getElementById('btnCotizarAhora');
        if (btnCotizarAhora) {
            btnCotizarAhora.addEventListener('click', function() {
                const seccionCotizador = document.getElementById('cotizador');
                if (seccionCotizador) {
                    seccionCotizador.scrollIntoView({ behavior: 'smooth' });
                    const nombreInput = document.getElementById('nombreCliente');
                    if (nombreInput) {
                        setTimeout(() => nombreInput.focus(), 500);
                    }
                }
            });
        }
    }
    inicializarBotonCotizarAhora();

    // ==================== botones de cotizacion en tarjetas de producto ====================
    function inicializarBotonesCotizarProducto() {
        const botonesProducto = document.querySelectorAll('.btn-cotizar-producto');
        botonesProducto.forEach(boton => {
            boton.addEventListener('click', function() {
                const producto = this.getAttribute('data-producto');
                const precio = this.getAttribute('data-precio');
                
                const seccionCotizador = document.getElementById('cotizador');
                if (seccionCotizador) {
                    seccionCotizador.scrollIntoView({ behavior: 'smooth' });
                }
                
                const selectProducto = document.getElementById('productoCotizar');
                if (selectProducto && producto && precio) {
                    for (let i = 0; i < selectProducto.options.length; i++) {
                        if (selectProducto.options[i].text.includes(producto)) {
                            selectProducto.selectedIndex = i;
                            break;
                        }
                    }
                    const cantidadInput = document.getElementById('cantidadProducto');
                    if (cantidadInput) {
                        cantidadInput.focus();
                    }
                }
            });
        });
    }
    inicializarBotonesCotizarProducto();

    // ==================== Cotizador con IVA 19% ====================
    function inicializarCotizador() {
        const formCotizador = document.getElementById('formCotizador');
        const resultadoDiv = document.getElementById('resultado');
        
        if (!formCotizador || !resultadoDiv) return;
        
        formCotizador.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const nombreCliente = document.getElementById('nombreCliente').value.trim();
            const productoSelect = document.getElementById('productoCotizar');
            const cantidad = parseInt(document.getElementById('cantidadProducto').value);
            
            let errores = [];
            
            if (nombreCliente === '') {
                errores.push('❌ Por favor ingrese su nombre completo.');
            }
            
            const valorSeleccionado = productoSelect.value;
            if (valorSeleccionado === '') {
                errores.push('❌ Por favor seleccione un producto.');
            }
            
            if (isNaN(cantidad) || cantidad < 1) {
                errores.push('❌ La cantidad debe ser un número entero mayor a 0.');
            }
            
            if (errores.length > 0) {
                mostrarMensajeError(errores, resultadoDiv);
                return;
            }
            
            // Procesar cotización
            const [precioUnitario, nombreProducto] = valorSeleccionado.split('|');
            const precio = parseFloat(precioUnitario);
            const subtotal = precio * cantidad;
            const iva = subtotal * 0.19;
            const total = subtotal + iva;
            
            const formatearCOP = (valor) => {
                return new Intl.NumberFormat('es-CO', { 
                    style: 'currency', 
                    currency: 'COP', 
                    minimumFractionDigits: 0 
                }).format(valor);
            };
            
            resultadoDiv.style.display = 'block';
            resultadoDiv.innerHTML = `
                <p><strong>👤 Cliente:</strong> ${escapeHTML(nombreCliente)}</p>
                <p><strong>📦 Producto:</strong> ${escapeHTML(nombreProducto)}</p>
                <p><strong>🔢 Cantidad:</strong> ${cantidad} unidad(es)</p>
                <p><strong>💰 Subtotal:</strong> ${formatearCOP(subtotal)}</p>
                <p><strong>📊 IVA (19%):</strong> ${formatearCOP(iva)}</p>
                <hr>
                <p class="total"><strong>💵 TOTAL APROXIMADO:</strong> ${formatearCOP(total)}</p>
                <p style="font-size: 0.8rem; margin-top: 10px;">*Nuestro equipo le contactará para confirmar disponibilidad.</p>
            `;
            
            resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }
    
    // esta funcion es para mostrar mensajes de error
    function mostrarMensajeError(errores, contenedor) {
        contenedor.style.display = 'block';
        contenedor.innerHTML = `
            <div class="mensaje-error">
                ${errores.map(err => `<p>${err}</p>`).join('')}
            </div>
        `;
        
        setTimeout(() => {
            contenedor.style.opacity = '0';
            contenedor.style.transition = 'opacity 0.5s';
            setTimeout(() => {
                contenedor.style.display = 'none';
                contenedor.style.opacity = '1';
            }, 500);
        }, 4000);
    }
    
    // esta funcion es para escapar HTML y evitar inyeccion
    function escapeHTML(str) {
        if (!str) return '';
        return str.replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }
    
    inicializarCotizador();

    // ====================  Scroll suave para enlaces de navegación ====================
    function inicializarScrollSuave() {
        const enlacesNav = document.querySelectorAll('.nav-link');
        enlacesNav.forEach(enlace => {
            enlace.addEventListener('click', function(event) {
                const href = this.getAttribute('href');
                if (href && href.startsWith('#')) {
                    event.preventDefault();
                    const seccionDestino = document.querySelector(href);
                    if (seccionDestino) {
                        const offsetTop = seccionDestino.offsetTop - 70;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }
    inicializarScrollSuave();

    // ==================== Navegacion por hash ====================
    function manejarNavegacionHash() {
        const hash = window.location.hash;
        if (hash && hash !== '#') {
            const seccionDestino = document.querySelector(hash);
            if (seccionDestino) {
                setTimeout(() => {
                    const offsetTop = seccionDestino.offsetTop - 70;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }, 100);
            }
        }
    }
    manejarNavegacionHash();
    
    window.addEventListener('hashchange', manejarNavegacionHash);
    
});