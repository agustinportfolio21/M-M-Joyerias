// ===== BASE DE DATOS DE PRODUCTOS (sin backend) =====
const productos = [
    // AROS
    { id: 'ARO01', nombre: 'Aros de oro laminado', categoria: 'aros', precio: 45.90, imagen: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'ARO02', nombre: 'Aros aro perforado', categoria: 'aros', precio: 29.90, imagen: 'https://images.unsplash.com/photo-1629224316810-9d8805b95e3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'ARO03', nombre: 'Aros de plata con perla', categoria: 'aros', precio: 59.90, imagen: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'ARO04', nombre: 'Aros aro medianos', categoria: 'aros', precio: 34.90, imagen: 'https://images.unsplash.com/photo-1630019852942-f89202989c59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    
    // COLLARES
    { id: 'COL01', nombre: 'Collar cadena eslabones', categoria: 'collares', precio: 89.90, imagen: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'COL02', nombre: 'Collar con dije inicial', categoria: 'collares', precio: 67.50, imagen: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'COL03', nombre: 'Collar gargantilla oro', categoria: 'collares', precio: 120.00, imagen: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    
    // ANILLOS
    { id: 'ANI01', nombre: 'Anillo compromiso oro', categoria: 'anillos', precio: 199.90, imagen: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'ANI02', nombre: 'Anillo fino plata', categoria: 'anillos', precio: 45.00, imagen: 'https://images.unsplash.com/photo-1611651897-1a9c1b4d1c5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'ANI03', nombre: 'Anillo con zirconia', categoria: 'anillos', precio: 78.90, imagen: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'ANI04', nombre: 'Anillo ajustable', categoria: 'anillos', precio: 22.50, imagen: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    
    // TRABAS
    { id: 'TRA01', nombre: 'Trabas pelo doradas', categoria: 'trabas', precio: 15.90, imagen: 'https://images.unsplash.com/photo-1583846783214-7229c91f98f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'TRA02', nombre: 'Trabas con perlas', categoria: 'trabas', precio: 24.90, imagen: 'https://images.unsplash.com/photo-1600683787710-4c644b8adbfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    
    // RELOJES
    { id: 'REL01', nombre: 'Reloj pulsera dorado', categoria: 'relojes', precio: 145.00, imagen: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'REL02', nombre: 'Reloj plateado acero', categoria: 'relojes', precio: 135.00, imagen: 'https://images.unsplash.com/photo-1548171915-e5b4d0c6d7b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    
    // ANTEOJOS
    { id: 'ANT01', nombre: 'Anteojos sol cat eye', categoria: 'anteojos', precio: 89.90, imagen: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'ANT02', nombre: 'Anteojos carey', categoria: 'anteojos', precio: 79.90, imagen: 'https://images.unsplash.com/photo-1511499767150-a48a237f0080?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'ANT03', nombre: 'Anteojos rectangulares', categoria: 'anteojos', precio: 69.90, imagen: 'https://images.unsplash.com/photo-1613323593608-abc90fec84ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    
    // OTROS ACCESORIOS
    { id: 'OTR01', nombre: 'Traba corbatero', categoria: 'otros', precio: 12.90, imagen: 'https://images.unsplash.com/photo-1588857635859-54c1e8e8f5f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 'OTR02', nombre: 'Set de argollas', categoria: 'otros', precio: 27.90, imagen: 'https://images.unsplash.com/photo-1611186871348-b2d5f8e1a9c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];

// ===== ESPERAR A QUE EL DOM ESTÉ COMPLETAMENTE CARGADO =====
document.addEventListener('DOMContentLoaded', function() {
    
    // Referencias a elementos del DOM
    const productsGrid = document.getElementById('productsGrid');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const noResults = document.getElementById('noResults');
    
    // Variables de estado
    let currentCategory = 'all';
    let currentSearchTerm = '';

    // ===== FUNCIÓN PARA RENDERIZAR PRODUCTOS =====
    function renderizarProductos(productosAMostrar) {
        if (!productsGrid) return;
        
        productsGrid.innerHTML = '';
        
        if (productosAMostrar.length === 0) {
            noResults.style.display = 'block';
            productsGrid.style.display = 'none';
            return;
        }
        
        noResults.style.display = 'none';
        productsGrid.style.display = 'grid';
        
        productosAMostrar.forEach(prod => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.setAttribute('data-id', prod.id);
            card.setAttribute('data-category', prod.categoria);
            
            card.innerHTML = `
                <div class="product-image">
                    <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy">
                    <span class="product-badge">${prod.id}</span>
                </div>
                <div class="product-info">
                    <div class="product-id">${prod.id}</div>
                    <div class="product-name">${prod.nombre}</div>
                    <div class="product-category">${prod.categoria}</div>
                    <div class="product-footer">
                        <span class="product-price">$${prod.precio.toFixed(2)}</span>
                        <button class="whatsapp-btn" onclick="comprarPorWhatsApp('${prod.id}', '${prod.nombre}', ${prod.precio})" title="Comprar por WhatsApp">
                            <i class="fab fa-whatsapp"></i>
                        </button>
                    </div>
                </div>
            `;
            
            productsGrid.appendChild(card);
        });
    }

    // ===== FILTRADO Y BÚSQUEDA =====
    function filtrarProductos() {
        let filtrados = [...productos];
        
        // Filtrar por categoría
        if (currentCategory !== 'all') {
            filtrados = filtrados.filter(p => p.categoria === currentCategory);
        }
        
        // Filtrar por término de búsqueda (nombre o ID)
        if (currentSearchTerm.trim() !== '') {
            const term = currentSearchTerm.toLowerCase().trim();
            filtrados = filtrados.filter(p => 
                p.nombre.toLowerCase().includes(term) || 
                p.id.toLowerCase().includes(term)
            );
        }
        
        renderizarProductos(filtrados);
    }

    // ===== MANEJADORES DE EVENTOS =====
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            currentSearchTerm = searchInput.value;
            filtrarProductos();
        });
    }

    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                currentSearchTerm = searchInput.value;
                filtrarProductos();
            }
        });
    }

    // Botones de filtro por categoría
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Actualizar clase active
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentCategory = btn.dataset.category;
            filtrarProductos();
        });
    });

    // ===== CARRUSEL =====
    // Obtener elementos del carrusel
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const carousel = document.querySelector('.hero-carousel');
    
    let currentSlide = 0;
    let autoplayInterval;

    function showSlide(index) {
        if (!slides.length) return;
        
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(ind => ind.classList.remove('active'));
        
        currentSlide = (index + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Iniciar autoplay
    function startAutoplay() {
        if (autoplayInterval) clearInterval(autoplayInterval);
        autoplayInterval = setInterval(nextSlide, 5000);
    }

    // Event listeners para controles (solo si existen)
    if (prevBtn && nextBtn && slides.length > 0) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            prevSlide();
            clearInterval(autoplayInterval);
            startAutoplay();
        });
        
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            nextSlide();
            clearInterval(autoplayInterval);
            startAutoplay();
        });
    }

    // Click en indicadores
    if (indicators.length > 0) {
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', (e) => {
                e.preventDefault();
                showSlide(index);
                clearInterval(autoplayInterval);
                startAutoplay();
            });
        });
    }

    // Pausar autoplay al hacer hover
    if (carousel) {
        carousel.addEventListener('mouseenter', () => {
            clearInterval(autoplayInterval);
        });

        carousel.addEventListener('mouseleave', () => {
            startAutoplay();
        });
    }

    // Inicializar carrusel si hay slides
    if (slides.length > 0) {
        showSlide(0);
        startAutoplay();
    }

    // ===== INICIALIZAR PRODUCTOS =====
    renderizarProductos(productos);
    
    // Año en footer
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Búsqueda desde URL
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get('buscar');
    if (searchParam && searchInput) {
        searchInput.value = searchParam;
        currentSearchTerm = searchParam;
        filtrarProductos();
    }

});

// ===== FUNCIÓN GLOBAL PARA WHATSAPP (fuera del DOMContentLoaded para que sea accesible globalmente) =====
window.comprarPorWhatsApp = function(id, nombre, precio) {
    // Número de WhatsApp (reemplazar con el número real)
    const numeroWhatsApp = '543865331586'; // <--- CAMBIAR POR TU NÚMERO
    
    // Crear mensaje personalizado
    const mensaje = `Hola! Me interesa comprar:%0A%0A` +
                    `🔹 Producto: ${nombre}%0A` +
                    `🔹 ID: ${id}%0A` +
                    `🔹 Precio: $${precio.toFixed(2)}%0A%0A` +
                    `Quedo atento a la disponibilidad. Gracias!`;
    
    // Abrir WhatsApp
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensaje}`, '_blank');
};

// ===== MANEJADOR DEL FORMULARIO DE CONTACTO =====
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular envío del formulario
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';
            
            // Resetear después de 5 segundos (opcional)
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'flex';
                formSuccess.style.display = 'none';
            }, 5000);
        });
    }
});