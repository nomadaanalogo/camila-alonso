document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. MENÚ MÓVIL (Nuevo) ---
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Cambiar icono de hamburguesa a cruz (opcional)
            const icon = mobileBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Cerrar menú al hacer clic en un enlace (para móviles)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileBtn.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // --- 2. MANEJADOR WHATSAPP ---
    const contactForm = document.getElementById('whatsapp-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const nombre = document.getElementById('nombre').value;
            const pedido = document.getElementById('pedido').value;
            const phone = "5492994381508"; 

            const mensaje = `Hola Camila! Soy ${nombre}. Me gustaría consultar por: ${pedido}`;
            const wpUrl = `https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`;

            const btn = event.target.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Abriendo WhatsApp...';
            btn.style.opacity = "0.8";

            setTimeout(() => {
                window.open(wpUrl, '_blank');
                btn.innerHTML = originalText;
                btn.style.opacity = "1";
            }, 800);
        });
    }

    // --- 3. ANIMACIONES AL SCROLLEAR (Observer) ---
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Seleccionamos elementos clave para animar
    const elementsToAnimate = document.querySelectorAll('.hero-text, .icon-card, .cta-container, .contact-info, .contact-form-wrapper');
    
    elementsToAnimate.forEach(el => {
        el.style.opacity = "0"; // Estado inicial invisible
        el.style.transform = "translateY(20px)";
        el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(el);
    });

    // Inyectamos la clase de animación dinámicamente
    const style = document.createElement('style');
    style.innerHTML = `
        .fade-in-up {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});