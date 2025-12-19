document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // NAVEGACIÓN RESPONSIVA
    // ============================================
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // ============================================
    // CARRUSEL DE IMÁGENES
    // ============================================
    const carouselTrack = document.querySelector('.carousel-track');
    const carouselSlides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const indicators = document.querySelectorAll('.indicator');
    const carouselCounter = document.querySelector('.carousel-counter');
    
    let currentSlide = 0;
    const totalSlides = carouselSlides.length;
    
    // Función para actualizar el carrusel
    function updateCarousel() {
        // Mover el track
        carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Actualizar slides activos
        carouselSlides.forEach((slide, index) => {
            if (index === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
        
        // Actualizar indicadores
        indicators.forEach((indicator, index) => {
            if (index === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
        
        // Actualizar contador
        if (carouselCounter) {
            carouselCounter.textContent = `${currentSlide + 1} / ${totalSlides}`;
        }
    }
    
    // Event listeners para botones
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        });
    }
    
    // Event listeners para indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            currentSlide = index;
            updateCarousel();
        });
    });
    
    // Auto-avance del carrusel
    let carouselInterval = setInterval(function() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }, 5000);
    
    // Pausar auto-avance al interactuar
    const carouselSection = document.querySelector('.carousel-section');
    if (carouselSection) {
        carouselSection.addEventListener('mouseenter', function() {
            clearInterval(carouselInterval);
        });
        
        carouselSection.addEventListener('mouseleave', function() {
            carouselInterval = setInterval(function() {
                currentSlide = (currentSlide + 1) % totalSlides;
                updateCarousel();
            }, 5000);
        });
    }
    
    // ============================================
    // EFECTOS ESPECIALES RETRO
    // ============================================
    
    // Efecto de chispa en capacitador de flujo
    const fluxCapacitor = document.querySelector('.flux-capacitor');
    if (fluxCapacitor) {
        fluxCapacitor.addEventListener('click', function() {
            // Crear chispa adicional
            const spark = document.createElement('div');
            spark.classList.add('flux-spark');
            spark.style.backgroundColor = getRandomNeonColor();
            spark.style.left = `${Math.random() * 80 + 10}%`;
            spark.style.top = `${Math.random() * 80 + 10}%`;
            fluxCapacitor.appendChild(spark);
            
            // Remover después de animación
            setTimeout(() => {
                spark.remove();
            }, 1000);
        });
    }
    
    // Función para obtener color neón aleatorio
    function getRandomNeonColor() {
        const neonColors = [
            '#ff00ff', // rosa neón
            '#00ffff', // cian neón
            '#39ff14', // verde neón
            '#ffff00', // amarillo neón
            '#ff5e00'  // naranja neón
        ];
        return neonColors[Math.floor(Math.random() * neonColors.length)];
    }
    
    // Efecto de texto parpadeante
    const neonTexts = document.querySelectorAll('.neon-text');
    neonTexts.forEach(text => {
        // Añadir efecto de parpadeo aleatorio
        setInterval(() => {
            if (Math.random() > 0.7) {
                text.style.opacity = '0.7';
                setTimeout(() => {
                    text.style.opacity = '1';
                }, 100);
            }
        }, 1000);
    });
    
    // ============================================
    // EFECTO DE MAQUINA DE ESCRIBIR
    // ============================================
    const typewriterElements = document.querySelectorAll('.typewriter');
    
    typewriterElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        // Iniciar efecto cuando el elemento es visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeWriter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(element);
    });
    
    // ============================================
    // INICIALIZAR CARRUSEL
    // ============================================
    if (carouselSlides.length > 0) {
        updateCarousel();
    }
    
    // ============================================
    // EFECTO DE SONIDO AL HACER CLIC
    // ============================================
    const interactiveElements = document.querySelectorAll('.carousel-btn, .nav-menu a, .flux-capacitor, .featured-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('click', function() {
            // Crear elemento de audio para efecto de sonido
            const audio = new Audio();
            audio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YQ';
            audio.volume = 0.1;
            
            // Intentar reproducir (puede fallar sin interacción previa)
            audio.play().catch(e => console.log("Audio no disponible sin interacción previa"));
        });
    });
    
    // ============================================
    // ACTUALIZAR AÑO EN FOOTER
    // ============================================
    const copyrightElements = document.querySelectorAll('.copyright');
    const currentYear = new Date().getFullYear();
    
    copyrightElements.forEach(element => {
        if (element.textContent.includes('1985')) {
            element.textContent = element.textContent.replace('1985', `1985-${currentYear}`);
        }
    });
});