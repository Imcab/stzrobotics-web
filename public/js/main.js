// ==========================================
// 2. SCROLL ULTRA-SUAVE CON LENIS (Premium)
// ==========================================
// Inicializamos la librería con una configuración suave
const lenis = new Lenis({
    duration: 1.5 , // Qué tan lento se detiene (1.5 es súper suave y cinemático)
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Curva de aceleración estilo Apple
    smooth: true,
    smoothTouch: false, // En celulares dejamos el scroll nativo que ya es perfecto
});

// Esta función es el "motor" que mantiene el scroll actualizándose a 60 frames por segundo
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

// Arrancamos el motor
requestAnimationFrame(raf);

const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    // Si bajamos más de 50px, se comprime. Si subimos, se expande.
    if (window.scrollY > 50) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
});