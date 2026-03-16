// ===== BASE DE DATOS DE PRODUCTOS MEJORADA =====
const productos = [
    // AROS - con variedad de colores
    { 
        id: 'ARO01', 
        nombre: 'Aros de oro laminado', 
        categoria: 'aros', 
        precio: 45.90, 
        color: 'dorado',
        material: 'Oro 18k laminado',
        descripcion: 'Elegantes aros de oro laminado de 18k, diseño clásico y atemporal. Perfectos para el día a día o para ocasiones especiales.',
        detalles: ['Cierre de presión', 'Libre de níquel', 'Brillo duradero'],
        imagen: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1630019852942-f89202989c59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado']
    },
    { 
        id: 'ARO02', 
        nombre: 'Aros aro perforado', 
        categoria: 'aros', 
        precio: 29.90, 
        color: 'plateado',
        material: 'Plata esterlina 925',
        descripcion: 'Aros de plata esterlina con diseño perforado moderno. Ligeros y cómodos para uso diario.',
        detalles: ['Cierre a presión', 'Hipoalergénico', 'Acabado pulido'],
        imagen: 'https://images.unsplash.com/photo-1629224316810-9d8805b95e3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1629224316810-9d8805b95e3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['plateado']
    },
    { 
        id: 'ARO03', 
        nombre: 'Aros de plata con perla', 
        categoria: 'aros', 
        precio: 59.90, 
        color: 'plateado',
        material: 'Plata esterlina 925 con perla cultivada',
        descripcion: 'Aros de plata con perlas cultivadas de agua dulce. Elegancia y sofisticación en cada detalle.',
        detalles: ['Perla 8mm', 'Cierre de rosca', 'Caja de regalo incluida'],
        imagen: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['plateado']
    },
    { 
        id: 'ARO04', 
        nombre: 'Aros aro medianos', 
        categoria: 'aros', 
        precio: 34.90, 
        color: 'dorado',
        material: 'Acero quirúrgico bañado en oro',
        descripcion: 'Aros medianos de acero quirúrgico con baño de oro. Resistentes, hipoalergénicos y con brillo duradero.',
        detalles: ['Cierre de bisagra', 'Baño de oro 14k', 'Acero quirúrgico'],
        imagen: 'https://images.unsplash.com/photo-1630019852942-f89202989c59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1630019852942-f89202989c59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado']
    },
    
    // COLLARES - con opciones de color
    { 
        id: 'COL01', 
        nombre: 'Collar cadena eslabones', 
        categoria: 'collares', 
        precio: 89.90, 
        color: 'dorado',
        material: 'Oro 18k',
        descripcion: 'Collar de cadena de eslabones en oro 18k. Diseño clásico y versátil que combina con todo.',
        detalles: ['Largo: 45cm', 'Cierre lobster', 'Grosor: 2mm'],
        imagen: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado', 'plateado']
    },
    { 
        id: 'COL02', 
        nombre: 'Collar con dije inicial', 
        categoria: 'collares', 
        precio: 67.50, 
        color: 'rosado',
        material: 'Oro rosado 14k',
        descripcion: 'Collar personalizado con dije de inicial en oro rosado. El regalo perfecto para alguien especial.',
        detalles: ['Cadena 40cm', 'Dije 12mm', 'Personalizable'],
        imagen: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado', 'rosado', 'plateado']
    },
    { 
        id: 'COL03', 
        nombre: 'Collar gargantilla oro', 
        categoria: 'collares', 
        precio: 120.00, 
        color: 'dorado',
        material: 'Oro 18k',
        descripcion: 'Elegante gargantilla de oro 18k. Diseño moderno que realza el escote.',
        detalles: ['Largo: 38cm', 'Ancho: 5mm', 'Cierre oculto'],
        imagen: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1611085583191-a3b181a88401?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado']
    },
    
    // ANILLOS
    { 
        id: 'ANI01', 
        nombre: 'Anillo compromiso oro', 
        categoria: 'anillos', 
        precio: 199.90, 
        color: 'dorado',
        material: 'Oro 18k con zirconia',
        descripcion: 'Anillo de compromiso con zirconia cúbica en engaste de oro 18k. Diseño clásico y elegante.',
        detalles: ['Talla: 7-9', 'Zirconia 1ct', 'Garantía incluida'],
        imagen: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado', 'plateado']
    },
    { 
        id: 'ANI02', 
        nombre: 'Anillo fino plata', 
        categoria: 'anillos', 
        precio: 45.00, 
        color: 'plateado',
        material: 'Plata esterlina 925',
        descripcion: 'Anillo fino de plata esterlina. Sutil y elegante, ideal para usar solo o combinar.',
        detalles: ['Ancho: 2mm', 'Talla ajustable', 'Acabado brillante'],
        imagen: 'https://images.unsplash.com/photo-1611651897-1a9c1b4d1c5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1611651897-1a9c1b4d1c5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['plateado']
    },
    { 
        id: 'ANI03', 
        nombre: 'Anillo con zirconia', 
        categoria: 'anillos', 
        precio: 78.90, 
        color: 'plateado',
        material: 'Plata esterlina con zirconias',
        descripcion: 'Anillo de plata con zirconias cúbicas. Brillo y elegancia en un diseño contemporáneo.',
        detalles: ['Zirconias 3mm', 'Talla fija', 'Caja incluida'],
        imagen: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1589674781759-c21c37956a44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['plateado', 'dorado']
    },
    { 
        id: 'ANI04', 
        nombre: 'Anillo ajustable', 
        categoria: 'anillos', 
        precio: 22.50, 
        color: 'dorado',
        material: 'Acero quirúrgico bañado en oro',
        descripcion: 'Anillo ajustable de acero quirúrgico con baño de oro. Práctico y versátil.',
        detalles: ['Talla única ajustable', 'Hipoalergénico', 'Baño de oro 14k'],
        imagen: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado', 'plateado', 'rosado']
    },
    
    // TRABAS
    { 
        id: 'TRA01', 
        nombre: 'Trabas pelo doradas', 
        categoria: 'trabas', 
        precio: 15.90, 
        color: 'dorado',
        material: 'Metal bañado en oro',
        descripcion: 'Trabas para el pelo con baño de oro. El detalle perfecto para peinados elegantes.',
        detalles: ['Pack x2', 'Sujeción segura', 'Acabado brillante'],
        imagen: 'https://images.unsplash.com/photo-1583846783214-7229c91f98f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1583846783214-7229c91f98f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado']
    },
    { 
        id: 'TRA02', 
        nombre: 'Trabas con perlas', 
        categoria: 'trabas', 
        precio: 24.90, 
        color: 'plateado',
        material: 'Metal con perlas cultivadas',
        descripcion: 'Trabas decoradas con perlas cultivadas. Un toque de elegancia para cualquier ocasión.',
        detalles: ['Pack x2', 'Perlas 6mm', 'Cómodas de usar'],
        imagen: 'https://images.unsplash.com/photo-1600683787710-4c644b8adbfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1600683787710-4c644b8adbfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['plateado']
    },
    
    // RELOJES
    { 
        id: 'REL01', 
        nombre: 'Reloj pulsera dorado', 
        categoria: 'relojes', 
        precio: 145.00, 
        color: 'dorado',
        material: 'Acero inoxidable bañado en oro',
        descripcion: 'Elegante reloj de pulsera con baño de oro. Diseño clásico con movimiento de cuarzo.',
        detalles: ['Movimiento japonés', 'Resistente al agua', 'Correa de acero'],
        imagen: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado', 'plateado']
    },
    { 
        id: 'REL02', 
        nombre: 'Reloj plateado acero', 
        categoria: 'relojes', 
        precio: 135.00, 
        color: 'plateado',
        material: 'Acero inoxidable',
        descripcion: 'Reloj de acero inoxidable con esfera plateada. Moderno, elegante y resistente.',
        detalles: ['Movimiento suizo', 'Cristal zafiro', 'Correa de acero'],
        imagen: 'https://images.unsplash.com/photo-1548171915-e5b4d0c6d7b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1548171915-e5b4d0c6d7b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['plateado']
    },
    
    // ANTEOJOS
    { 
        id: 'ANT01', 
        nombre: 'Anteojos sol cat eye', 
        categoria: 'anteojos', 
        precio: 89.90, 
        color: 'dos-tonos',
        material: 'Acetato',
        descripcion: 'Anteojos de sol estilo cat eye en acetato. Protección UV400 y diseño retro.',
        detalles: ['Filtro UV400', 'Polarizados', 'Estuche incluido'],
        imagen: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado', 'plateado', 'rosado', 'dos-tonos']
    },
    { 
        id: 'ANT02', 
        nombre: 'Anteojos carey', 
        categoria: 'anteojos', 
        precio: 79.90, 
        color: 'dos-tonos',
        material: 'Acetato',
        descripcion: 'Anteojos de sol estilo carey. Diseño clásico y atemporal.',
        detalles: ['Protección UV400', 'Lentes polarizados', 'Incluye estuche'],
        imagen: 'https://images.unsplash.com/photo-1511499767150-a48a237f0080?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1511499767150-a48a237f0080?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dos-tonos']
    },
    { 
        id: 'ANT03', 
        nombre: 'Anteojos rectangulares', 
        categoria: 'anteojos', 
        precio: 69.90, 
        color: 'dorado',
        material: 'Metal',
        descripcion: 'Anteojos de sol rectangulares con marco metálico. Estilo moderno y sofisticado.',
        detalles: ['Marco de acero', 'Protección UV400', 'Incluye estuche'],
        imagen: 'https://images.unsplash.com/photo-1613323593608-abc90fec84ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1613323593608-abc90fec84ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado', 'plateado']
    },
    
    // OTROS ACCESORIOS
    { 
        id: 'OTR01', 
        nombre: 'Traba corbatero', 
        categoria: 'otros', 
        precio: 12.90, 
        color: 'plateado',
        material: 'Acero inoxidable',
        descripcion: 'Traba corbatero elegante de acero inoxidable. El detalle perfecto para ocasiones formales.',
        detalles: ['Largo: 5cm', 'Diseño clásico', 'Incluye caja'],
        imagen: 'https://images.unsplash.com/photo-1588857635859-54c1e8e8f5f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1588857635859-54c1e8e8f5f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['plateado', 'dorado']
    },
    { 
        id: 'OTR02', 
        nombre: 'Set de argollas', 
        categoria: 'otros', 
        precio: 27.90, 
        color: 'dorado',
        material: 'Acero quirúrgico bañado en oro',
        descripcion: 'Set de 3 argollas para diferentes usos. Versátiles y elegantes.',
        detalles: ['Pack x3', 'Tamaños variados', 'Acabado brillante'],
        imagen: 'https://images.unsplash.com/photo-1611186871348-b2d5f8e1a9c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        imagenes_adicionales: [
            'https://images.unsplash.com/photo-1611186871348-b2d5f8e1a9c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        colores_disponibles: ['dorado', 'plateado']
    },
];

// ===== FUNCIONES PRINCIPALES =====
document.addEventListener('DOMContentLoaded', function() {
    
    // Referencias a elementos del DOM
    const productsGrid = document.getElementById('productsGrid');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const colorBtns = document.querySelectorAll('.color-btn');
    const noResults = document.getElementById('noResults');
    
    // Variables de estado
    let currentCategory = 'all';
    let currentColor = 'all';
    let currentSearchTerm = '';

    // ===== FUNCIÓN PARA RENDERIZAR PRODUCTOS =====
    function renderizarProductos(productosAMostrar) {
        if (!productsGrid) return;
        
        productsGrid.innerHTML = '';
        
        if (productosAMostrar.length === 0) {
            if (noResults) noResults.style.display = 'block';
            if (productsGrid) productsGrid.style.display = 'none';
            return;
        }
        
        if (noResults) noResults.style.display = 'none';
        if (productsGrid) productsGrid.style.display = 'grid';
        
        productosAMostrar.forEach(prod => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.setAttribute('data-id', prod.id);
            card.setAttribute('data-category', prod.categoria);
            card.setAttribute('data-color', prod.color);
            
            // Indicador de color
            const colorClass = `color-indicator-${prod.color}`;
            
            card.innerHTML = `
                <div class="product-image">
                    <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy">
                    <span class="product-badge">${prod.id}</span>
                    <span class="product-color-badge ${colorClass}">${prod.color}</span>
                </div>
                <div class="product-info">
                    <div class="product-id">${prod.id}</div>
                    <div class="product-name">${prod.nombre}</div>
                    <div class="product-category">${prod.categoria}</div>
                    <div class="product-footer">
                        <span class="product-price">$${prod.precio.toFixed(2)}</span>
                        <button class="details-btn" onclick="verDetalle('${prod.id}')" title="Ver detalles">
                            <i class="fas fa-eye"></i>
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
        
        // Filtrar por color
        if (currentColor !== 'all') {
            filtrados = filtrados.filter(p => p.color === currentColor);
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
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentCategory = btn.dataset.category;
            filtrarProductos();
        });
    });

    // Botones de filtro por color
    if (colorBtns.length > 0) {
        colorBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                colorBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                currentColor = btn.dataset.color;
                filtrarProductos();
            });
        });
    }

    // ===== CARRUSEL =====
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
        if (indicators.length) indicators.forEach(ind => ind.classList.remove('active'));
        
        currentSlide = (index + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        if (indicators.length) indicators[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoplay() {
        if (autoplayInterval) clearInterval(autoplayInterval);
        autoplayInterval = setInterval(nextSlide, 5000);
    }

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

    if (carousel) {
        carousel.addEventListener('mouseenter', () => {
            clearInterval(autoplayInterval);
        });

        carousel.addEventListener('mouseleave', () => {
            startAutoplay();
        });
    }

    if (slides.length > 0) {
        showSlide(0);
        startAutoplay();
    }

    // ===== INICIALIZAR =====
    renderizarProductos(productos);
    
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get('buscar');
    if (searchParam && searchInput) {
        searchInput.value = searchParam;
        currentSearchTerm = searchParam;
        filtrarProductos();
    }

    // ===== PÁGINA DE DETALLE DE PRODUCTO =====
    if (window.location.pathname.includes('producto.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        
        if (productId) {
            cargarDetalleProducto(productId);
        }
    }

});

// ===== FUNCIÓN PARA VER DETALLE =====
window.verDetalle = function(id) {
    window.location.href = `producto.html?id=${id}`;
};

// ===== CARGAR DETALLE DE PRODUCTO =====
function cargarDetalleProducto(id) {
    const producto = productos.find(p => p.id === id);
    const container = document.getElementById('productDetail');
    
    if (!producto || !container) return;
    
    // Generar opciones de color
    const opcionesColor = producto.colores_disponibles.map(color => {
        const selected = color === producto.color ? 'selected' : '';
        return `<option value="${color}" ${selected}>${color.charAt(0).toUpperCase() + color.slice(1)}</option>`;
    }).join('');
    
    // Generar miniaturas
    const miniaturas = producto.imagenes_adicionales.map((img, index) => {
        const activeClass = index === 0 ? 'active' : '';
        return `<img src="${img}" alt="Vista ${index + 1}" class="thumbnail ${activeClass}" onclick="cambiarImagenPrincipal(this)">`;
    }).join('');
    
    const html = `
        <div class="product-detail-container">
            <div class="back-link">
                <a href="index.html"><i class="fas fa-arrow-left"></i> Volver al catálogo</a>
            </div>
            
            <div class="product-detail-grid">
                <!-- Galería de imágenes -->
                <div class="product-gallery">
                    <div class="main-image">
                        <img src="${producto.imagen}" alt="${producto.nombre}" id="mainProductImage">
                    </div>
                    <div class="thumbnail-gallery">
                        ${miniaturas}
                    </div>
                </div>
                
                <!-- Información del producto -->
                <div class="product-info-detail">
                    <div class="product-header-detail">
                        <span class="product-id-detail">${producto.id}</span>
                        <h1>${producto.nombre}</h1>
                        <div class="product-category-detail">${producto.categoria}</div>
                    </div>
                    
                    <div class="product-price-detail">
                        <span class="price">$${producto.precio.toFixed(2)}</span>
                    </div>
                    
                    <div class="product-description">
                        <p>${producto.descripcion}</p>
                    </div>
                    
                    <div class="product-material">
                        <strong>Material:</strong> ${producto.material}
                    </div>
                    
                    <!-- Selector de color -->
                    <div class="color-selector">
                        <label><strong>Color / Metal:</strong></label>
                        <select id="colorSelect" onchange="cambiarColorProducto('${producto.id}', this.value)">
                            ${opcionesColor}
                        </select>
                    </div>
                    
                    <!-- Detalles adicionales -->
                    <div class="product-details-list">
                        <h3>Características:</h3>
                        <ul>
                            ${producto.detalles.map(d => `<li><i class="fas fa-check"></i> ${d}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <!-- Botón de compra -->
                    <div class="purchase-section">
                        <button class="buy-whatsapp-btn" onclick="comprarPorWhatsApp('${producto.id}', '${producto.nombre}', ${producto.precio})">
                            <i class="fab fa-whatsapp"></i> Comprar por WhatsApp
                        </button>
                        <p class="shipping-info">Envíos a todo el país · Consultá por tu talla</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
}

// ===== CAMBIAR COLOR DE PRODUCTO =====
window.cambiarColorProducto = function(id, color) {
    // Aquí podrías cargar la versión del producto en ese color
    // Por ahora solo mostramos un mensaje
    alert(`Seleccionaste color ${color}. En una implementación real, cargaríamos la imagen y precio correspondientes.`);
    
    // Simular cambio de imagen según color
    const mainImage = document.getElementById('mainProductImage');
    if (mainImage) {
        // Cambiar tonalidad de la imagen o mostrar imagen diferente según color
        if (color === 'dorado') {
            mainImage.style.filter = 'sepia(0.5) hue-rotate(0deg)';
        } else if (color === 'plateado') {
            mainImage.style.filter = 'grayscale(0.8)';
        } else if (color === 'rosado') {
            mainImage.style.filter = 'sepia(0.3) hue-rotate(320deg)';
        } else {
            mainImage.style.filter = 'none';
        }
    }
};

// ===== CAMBIAR IMAGEN PRINCIPAL =====
window.cambiarImagenPrincipal = function(thumbnail) {
    const mainImage = document.getElementById('mainProductImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    if (mainImage && thumbnail) {
        mainImage.src = thumbnail.src;
        
        thumbnails.forEach(t => t.classList.remove('active'));
        thumbnail.classList.add('active');
    }
};

// ===== FUNCIÓN PARA WHATSAPP =====
window.comprarPorWhatsApp = function(id, nombre, precio, color) {
    const colorSeleccionado = document.getElementById('colorSelect')?.value || 'estándar';
    const numeroWhatsApp = '543865418043'; // <--- CAMBIAR POR TU NÚMERO
    
    const mensaje = `Hola! Me interesa comprar:%0A%0A` +
                    `🔹 Producto: ${nombre}%0A` +
                    `🔹 ID: ${id}%0A` +
                    `🔹 Color: ${colorSeleccionado}%0A` +
                    `🔹 Precio: $${precio.toFixed(2)}%0A%0A` +
                    `Quedo atento a la disponibilidad. Gracias!`;
    
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensaje}`, '_blank');
};

// ===== MANEJADOR DEL FORMULARIO DE CONTACTO =====
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            contactForm.style.display = 'none';
            if (formSuccess) formSuccess.style.display = 'block';
            
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'flex';
                if (formSuccess) formSuccess.style.display = 'none';
            }, 5000);
        });
    }
});

// ===== MEJORA PARA MÓVIL: Prevenir zoom en doble tap =====
document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });

// ===== DETECTAR SI ES MÓVIL Y AJUSTAR COMPORTAMIENTO =====
function isMobile() {
    return window.innerWidth <= 768;
}

// Ajustar el tamaño de fuente del precio en móvil
window.addEventListener('resize', function() {
    if (isMobile()) {
        document.querySelectorAll('.product-price').forEach(el => {
            el.style.fontSize = '1rem';
        });
    }
});