const productos = [
    {
        id: 1,
        nombre: "Conjunto Verano",
        precio: 180,
        imagen: "img/verano.jpg",
        descripcion: "Hermosa blusa en corte cero con un pantalón tiro alto.",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Beige", "Gris"]
    },
    {
        id: 2,
        nombre: "Vestido Floral",
        precio: 120,
        imagen: "img/vestido negro.jpg",
        descripcion: "Vestido corte en A con estampado floral, fresquito y femenino.",
        tallas: ["S", "M", "L"],
        colores: ["Negro", "Azul", "Blanco"]
    },
    {
        id: 3,
        nombre: "Pantalón Minimalista",
        precio: 69.99,
        imagen: "img/pantalon.jpg",
        descripcion: "Pantalón estilo leg pants estilo minimalista, súper cómodos y tendencia.",
        tallas: ["30", "32", "34", "38"],
        colores: ["Azul claro", "Negro", "Beige"]
    },
    {
        id: 4,
        nombre: "Remera Básica",
        precio: 50,
        imagen: "img/poleravaron.jpg",
        descripcion: "Remera 100% algodón, ideal para el día a día.",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Blanco", "Negro", "Verde"]
    },
    {
        id: 5,
        nombre: "Campera de Cuero",
        precio: 200,
        imagen: "img/chamarracuero.jpg",
        descripcion: "Campera clásica de cuero ecológico.",
        tallas: ["S", "M", "L"],
        colores: ["Negro", "Marrón"]
    },
    {
        id: 6,
        nombre: "Pantalón Cargo",
        precio: 100,
        imagen: "img/pantaloncargo.jpg",
        descripcion: "Pantalón estilo cargo de jean.",
        tallas: ["35", "36", "37", "38", "39"],
        colores: ["Negro", "Rojo", "Beige"]
    },
    {
        id: 7,
        nombre: "Aretes de Margaritas",
        precio: 50,
        imagen: "img/arete.jpg",
        descripcion: "Hermoso arete de oro en flor de margaritas.",
        tallas: ["Única"],
        colores: ["Dorado", "Plata"]
    },
    {
        id: 8,
        nombre: "Tacón en Punta",
        precio: 200,
        imagen: "img/tacon.jpg",
        descripcion: "Tacón con punta gamuzada.",
        tallas: ["35", "36", "37", "38", "39"],
        colores: ["Negro", "Rojo", "Beige"]
    },
    {
        id: 9,
        nombre: "Cinturón de Cuero",
        precio: 100,
        imagen: "img/cinturon.jpg",
        descripcion: "Cinturón de cuero para varón.",
        tallas: ["36", "37", "39", "40", "41"],
        colores: ["Negro", "Marrón", "Beige"]
    }
];

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function agregarAlCarrito(productoId, talla, color) {
    const producto = productos.find(p => p.id === productoId);
    const itemExistente = carrito.find(item => item.id === productoId && item.talla === talla && item.color === color);
    
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            talla: talla,
            color: color,
            cantidad: 1
        });
    }
    
    guardarCarrito();
    actualizarContadorCarrito();
    mostrarToast(`${producto.nombre} agregado al carrito`, "success");
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    guardarCarrito();
    actualizarContadorCarrito();
    if (document.getElementById('carrito-tbody')) {
        renderizarCarrito();
    }
}

function actualizarCantidad(index, nuevaCantidad) {
    if (nuevaCantidad < 1) return;
    carrito[index].cantidad = parseInt(nuevaCantidad);
    guardarCarrito();
    if (document.getElementById('carrito-tbody')) {
        renderizarCarrito();
    }
}

function vaciarCarrito() {
    if (confirm('¿Estás seguro de vaciar el carrito?')) {
        carrito = [];
        guardarCarrito();
        actualizarContadorCarrito();
        if (document.getElementById('carrito-tbody')) {
            renderizarCarrito();
        }
        mostrarToast("Carrito vaciado", "warning");
    }
}

function calcularTotal() {
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
}

function renderizarCarrito() {
    const tbody = document.getElementById('carrito-tbody');
    const totalElement = document.getElementById('total-carrito');
    const vacioElement = document.getElementById('carrito-vacio');
    const llenoElement = document.getElementById('carrito-lleno');
    
    if (!tbody) return;
    
    if (carrito.length === 0) {
        if (vacioElement) vacioElement.classList.remove('d-none');
        if (llenoElement) llenoElement.classList.add('d-none');
        return;
    }
    
    if (vacioElement) vacioElement.classList.add('d-none');
    if (llenoElement) llenoElement.classList.remove('d-none');
    
    tbody.innerHTML = '';
    carrito.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${item.imagen}" alt="${item.nombre}" width="50" class="rounded"></td>
            <td><strong>${item.nombre}</strong></td>
            <td>${item.talla}</td>
            <td>${item.color}</td>
            <td>
                <input type="number" min="1" value="${item.cantidad}" 
                    onchange="actualizarCantidad(${index}, this.value)" 
                    class="form-control form-control-sm" style="width: 70px;">
            </td>
            <td>Bs ${(item.precio * item.cantidad).toFixed(2)}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="eliminarDelCarrito(${index})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    if (totalElement) totalElement.textContent = `Bs ${calcularTotal().toFixed(2)}`;
}

function actualizarContadorCarrito() {
    const contadores = document.querySelectorAll('#cart-count, #cart-count-mobile');
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    contadores.forEach(contador => {
        if (contador) contador.textContent = totalItems;
    });
}

function mostrarToast(mensaje, tipo = "success") {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'position-fixed bottom-0 end-0 p-3';
        toastContainer.style.zIndex = '1100';
        document.body.appendChild(toastContainer);
    }
    
    const bgColor = tipo === "success" ? "bg-success" : "bg-warning";
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white ${bgColor} border-0 show`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">${mensaje}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

let productoSeleccionado = null;

function renderizarProductos() {
    const container = document.getElementById('productos-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    productos.forEach(producto => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        col.innerHTML = `
            <div class="card product-card h-100 border-0 shadow-sm rounded-4">
                <img src="${producto.imagen}" class="card-img-top rounded-top-4" style="height: 280px; object-fit: cover;" alt="${producto.nombre}">
                <div class="card-body">
                    <h5 class="card-title fw-bold">${producto.nombre}</h5>
                    <p class="card-text text-muted small">${producto.descripcion.substring(0, 80)}...</p>
                    <div class="price mb-3"><span class="fs-3 fw-bold text-danger">Bs ${producto.precio}</span></div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-outline-danger rounded-pill flex-grow-1" onclick="verProducto(${producto.id})"><i class="bi bi-eye"></i> Ver más</button>
                        <button class="btn btn-danger rounded-pill flex-grow-1" onclick="abrirModalAgregar(${producto.id})"><i class="bi bi-cart-plus"></i> Agregar</button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

function verProducto(productoId) {
    const producto = productos.find(p => p.id === productoId);
    const modalBody = document.getElementById('modal-body');
    if (!modalBody) return;
    
    modalBody.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${producto.imagen}" class="img-fluid rounded" alt="${producto.nombre}">
            </div>
            <div class="col-md-6">
                <h4>${producto.nombre}</h4>
                <p>${producto.descripcion}</p>
                <h5 class="text-primary">Bs ${producto.precio}</h5>
                <p><strong>Tallas disponibles:</strong> ${producto.tallas.join(', ')}</p>
                <p><strong>Colores disponibles:</strong> ${producto.colores.join(', ')}</p>
                <button class="btn btn-primary-custom w-100" onclick="abrirModalAgregar(${producto.id})">
                    Agregar al carrito
                </button>
            </div>
        </div>
    `;
    const modal = new bootstrap.Modal(document.getElementById('productoModal'));
    modal.show();
}

function abrirModalAgregar(productoId) {
    productoSeleccionado = productos.find(p => p.id === productoId);
    const modalBody = document.getElementById('modal-body');
    if (!modalBody) return;
    
    modalBody.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${productoSeleccionado.imagen}" class="img-fluid rounded" alt="${productoSeleccionado.nombre}">
            </div>
            <div class="col-md-6">
                <h4>${productoSeleccionado.nombre}</h4>
                <p>${productoSeleccionado.descripcion}</p>
                <h5 class="text-primary">Bs ${productoSeleccionado.precio}</h5>
                <div class="mb-3">
                    <label class="form-label fw-bold">Talla:</label>
                    <select id="talla-select" class="form-select">
                        ${productoSeleccionado.tallas.map(t => `<option value="${t}">${t}</option>`).join('')}
                    </select>
                </div>
                <div class="mb-3">
                    <label class="form-label fw-bold">Color:</label>
                    <select id="color-select" class="form-select">
                        ${productoSeleccionado.colores.map(c => `<option value="${c}">${c}</option>`).join('')}
                    </select>
                </div>
                <button class="btn btn-primary-custom w-100" onclick="agregarSeleccionado()">
                    <i class="bi bi-cart-check"></i> Agregar al carrito
                </button>
            </div>
        </div>
    `;
    const modal = new bootstrap.Modal(document.getElementById('productoModal'));
    modal.show();
}

function agregarSeleccionado() {
    const talla = document.getElementById('talla-select')?.value || "Única";
    const color = document.getElementById('color-select')?.value || "Único";
    agregarAlCarrito(productoSeleccionado.id, talla, color);
    const modal = bootstrap.Modal.getInstance(document.getElementById('productoModal'));
    if (modal) modal.hide();
}

function validarFormularioContacto(event) {
    if (event) event.preventDefault();
    
    const nombre = document.getElementById('nombre')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const telefono = document.getElementById('telefono')?.value.trim();
    const mensaje = document.getElementById('mensaje')?.value.trim();
    
    if (!nombre) {
        mostrarToast("Por favor ingresa tu nombre", "warning");
        return false;
    }
    
    if (!email) {
        mostrarToast("Por favor ingresa tu email", "warning");
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mostrarToast("Ingresa un email válido", "warning");
        return false;
    }
    
    if (telefono && !/^\d{7,15}$/.test(telefono.replace(/\s/g, ''))) {
        mostrarToast("Ingresa un teléfono válido (solo números)", "warning");
        return false;
    }
    
    if (!mensaje) {
        mostrarToast("Por favor ingresa tu mensaje", "warning");
        return false;
    }
    
    mostrarToast("¡Mensaje enviado con éxito! Te contactaremos pronto.", "success");
    if (event) event.target.reset();
    return true;
}

function abrirGaleria(imagenSrc, titulo) {
    const modalBody = document.getElementById('modal-body');
    if (!modalBody) return;
    
    modalBody.innerHTML = `
        <div class="text-center">
            <img src="${imagenSrc}" class="img-fluid rounded" alt="${titulo}">
            <p class="mt-3">${titulo}</p>
        </div>
    `;
    const modal = new bootstrap.Modal(document.getElementById('productoModal'));
    modal.show();
}

document.addEventListener('DOMContentLoaded', () => {
    actualizarContadorCarrito();
    
    if (document.getElementById('productos-container')) {
        renderizarProductos();
    }
    
    if (document.getElementById('carrito-tbody')) {
        renderizarCarrito();
    }
    
    const formContacto = document.getElementById('form-contacto');
    if (formContacto) {
        formContacto.addEventListener('submit', validarFormularioContacto);
    }
    
    const añoElement = document.getElementById('año-actual');
    if (añoElement) {
        añoElement.textContent = new Date().getFullYear();
    }
    
    const revealElements = document.querySelectorAll('.fade-in-up');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => observer.observe(el));
});

window.agregarAlCarrito = agregarAlCarrito;
window.eliminarDelCarrito = eliminarDelCarrito;
window.actualizarCantidad = actualizarCantidad;
window.vaciarCarrito = vaciarCarrito;
window.verProducto = verProducto;
window.abrirModalAgregar = abrirModalAgregar;
window.agregarSeleccionado = agregarSeleccionado;
window.validarFormularioContacto = validarFormularioContacto;
window.abrirGaleria = abrirGaleria;
// Función para inicializar la navegación después de cargar el navbar
function inicializarNavegacion() {
    // Obtener la página actual
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Actualizar clase active en los enlaces del navbar
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
        
        // Asegurar que los enlaces funcionen correctamente
        link.addEventListener('click', function(e) {
            // Dejar que el enlace funcione normalmente
            // No prevenir el evento por defecto
        });
    });
    
    // Actualizar contador del carrito
    if (typeof actualizarContadorCarrito === 'function') {
        actualizarContadorCarrito();
    }
}

// Modificar la función que carga el navbar y footer
async function cargarNavbarFooter() {
    try {
        // Cargar navbar
        const navbarResponse = await fetch('components/navbar.html');
        const navbarHtml = await navbarResponse.text();
        const navbarPlaceholder = document.getElementById('navbar-placeholder');
        if (navbarPlaceholder) {
            navbarPlaceholder.innerHTML = navbarHtml;
        }
        
        // Cargar footer
        const footerResponse = await fetch('components/footer.html');
        const footerHtml = await footerResponse.text();
        const footerPlaceholder = document.getElementById('footer-placeholder');
        if (footerPlaceholder) {
            footerPlaceholder.innerHTML = footerHtml;
            const añoElement = document.getElementById('año-actual');
            if (añoElement) añoElement.textContent = new Date().getFullYear();
        }
        
        // Inicializar navegación después de cargar
        inicializarNavegacion();
        
    } catch (error) {
        console.error('Error cargando componentes:', error);
    }
}


document.addEventListener('DOMContentLoaded', async () => {
    // Cargar navbar y footer primero
    await cargarNavbarFooter();
    
    // Luego renderizar el resto de la página
    if (document.getElementById('productos-container')) {
        if (typeof renderizarProductos === 'function') renderizarProductos();
    }
    
    if (document.getElementById('carrito-tbody')) {
        if (typeof renderizarCarrito === 'function') renderizarCarrito();
    }
    
    const formContacto = document.getElementById('form-contacto');
    if (formContacto && typeof validarFormularioContacto === 'function') {
        formContacto.addEventListener('submit', validarFormularioContacto);
    }
});