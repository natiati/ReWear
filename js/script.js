function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("active");
}

// Cierra el menú al hacer clic en cualquier enlace
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        const menu = document.getElementById("menu");
        menu.classList.remove("active");
    });
});

// Cierra el menú al hacer clic fuera de él
document.addEventListener("click", (e) => {
    const menu = document.getElementById("menu");
    const menuIcon = document.querySelector(".menu-icon");

    if (!menu.contains(e.target) && !menuIcon.contains(e.target)) {
        menu.classList.remove("active");
    }
});

// ANIMACIONES AL SCROLL
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        } else {
            entry.target.classList.remove("visible"); // esto resetea al salir
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".anim").forEach(el => observer.observe(el));

// FRANJA IMPACTO — frases rotativas
const frases = [
    "\"ReWear nació para cambiar eso.\"",
    "\"Cada prenda que cuidas es un paso menos de contaminación al planeta.\"",
    "\"Ahorra hasta un 70% comprando ropa en excelente estado.\"",
    "\"Más de 100 estudiantes ya forman parte de la comunidad ReWear.\"",
    "\"Dale una segunda vida a tu ropa y genera un impacto real.\""
];

function cambiarFrase(index, elemento) {
    const frase = document.getElementById("impacto-frase");
    const items = document.querySelectorAll(".impacto-item");

    items.forEach(i => i.classList.remove("active"));

    frase.classList.add("fade");

    setTimeout(() => {
        frase.textContent = frases[index];
        frase.classList.remove("fade");
        elemento.classList.add("active");
    }, 350);
}

// Rotación automática cada 4 segundos
let fraseActual = 0;
setInterval(() => {
    fraseActual = (fraseActual + 1) % frases.length;
    const items = document.querySelectorAll(".impacto-item");
    cambiarFrase(fraseActual, items[fraseActual]);
}, 5000);

// CONTADOR ANIMADO
function animarContador(elemento, inicio, fin, duracion, sufijo) {
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progreso = Math.min((timestamp - startTime) / duracion, 1);
        // Efecto ease-out
        const valor = Math.floor(progreso * (fin - inicio) + inicio);
        elemento.textContent = valor + sufijo;
        if (progreso < 1) {
            requestAnimationFrame(step);
        } else {
            elemento.textContent = fin + sufijo;
        }
    }

    requestAnimationFrame(step);
}

// Observer para disparar cuando entra en pantalla
const contadores = document.querySelectorAll(".bn-numero");

const contadorObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const meta = el.dataset.meta;       // número final
            const sufijo = el.dataset.sufijo || ""; // +, etc
            animarContador(el, 0, parseInt(meta), 2000, sufijo);
        }
    });
}, { threshold: 0.5 });

contadores.forEach(c => contadorObserver.observe(c));