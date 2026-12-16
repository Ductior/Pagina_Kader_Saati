// Configuración inicial del reloj
let segundos, minutos, horas;

// Función para inicializar las manecillas del reloj
function inicializarManecillas() {
    segundos = document.getElementById('segundos');
    minutos = document.getElementById('minutos');
    horas = document.getElementById('horas');
    
    // Inicializar las manecillas en la posición actual
    const ahora = new Date();
    const segundosAngulo = ahora.getSeconds() * 6; // 360 grados / 60 segundos = 6 grados por segundo
    const minutosAngulo = ahora.getMinutes() * 6;  // 360 grados / 60 minutos = 6 grados por minuto
    const horasAngulo = (ahora.getHours() % 12) * 30 + (ahora.getMinutes() * 0.5); // 360 grados / 12 horas = 30 grados por hora + 0.5 grados por minuto
    
    actualizarManecillas(minutosAngulo);
}

// Inicializar las manecillas cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', inicializarManecillas);

// Funciones del reloj
function calcularPosicion(angulo, longitud) {
    const radio = 200;
    const x = radio + Math.cos(angulo * Math.PI / 180) * longitud;
    const y = radio - Math.sin(angulo * Math.PI / 180) * longitud;
    return { x, y };
}

function calcularPuntosPoligono(angulo, longitud) {
    const pos1 = calcularPosicion(angulo, longitud - 10);
    const pos2 = calcularPosicion(angulo + 20, longitud - 70);
    const pos3 = { x: 200, y: 200 };
    const pos4 = calcularPosicion(angulo - 20, longitud - 70);
    
    return `${pos1.x},${pos1.y} ${pos2.x},${pos2.y} ${pos3.x},${pos3.y} ${pos4.x},${pos4.y} ${pos1.x},${pos1.y}`;
}

function actualizarManecillas(anguloMinutos) {
    const anguloSegundos = anguloMinutos * 12;
    const anguloHoras = (anguloMinutos-200) / 12;

    const puntosSegundos = calcularPuntosPoligono(anguloSegundos, 130);
    const puntosMinutos = calcularPuntosPoligono(anguloMinutos, 120);
    const puntosHoras = calcularPuntosPoligono(anguloHoras, 80);

    segundos.setAttribute('points', puntosSegundos);
    minutos.setAttribute('points', puntosMinutos);
    horas.setAttribute('points', puntosHoras);
}

function actualizarMinutos(e) {
    const svg = document.querySelector('svg');
    const rect = svg.getBoundingClientRect();
    
    const dx = e.clientX - rect.left - rect.width / 2;
    const dy = e.clientY - rect.top - rect.height / 2;
    const angulo = Math.atan2(-dy, dx) * 180 / Math.PI;
    
    const pos = calcularPosicion(angulo, 120);
    
    minutos.setAttribute('x2', pos.x);
    minutos.setAttribute('y2', pos.y);
    actualizarManecillas(angulo);
}

// Eventos del reloj
document.addEventListener('mousemove', function(e) {
    // Actualizar la posición del ratón para la rotación
    rotationConfig.lastMouseX = e.clientX;
    rotationConfig.lastMouseY = e.clientY;
    
    // Actualizar las manecillas basadas en la posición del ratón
    actualizarMinutos(e);
});

// Configuración de rotación
const rotationConfig = {
    angle: 0,
    lastMouseX: 0,
    lastMouseY: 0,
    speed: 0.5,
    isRotating: false,
    direction: 0
};

function updateRotation() {
    const { lastMouseX, lastMouseY } = rotationConfig;
    const svg = document.querySelector('svg');
    const rect = svg.getBoundingClientRect();
    
    const distanciaSuperior = lastMouseY;
    const distanciaIzquierda = lastMouseX;
    
    if (distanciaSuperior < 80 && distanciaIzquierda < 80) {
        rotationConfig.direction = 0;
    } else if (distanciaSuperior < 60 && distanciaIzquierda < 280) {
        rotationConfig.direction = 2;
    } else if (distanciaIzquierda < 60 && distanciaSuperior < 280) {
        rotationConfig.direction = -2;
    } else {
        rotationConfig.direction = 0;
    }
    
    if (rotationConfig.direction !== 0) {
        const previousAngle = rotationConfig.angle;
        rotationConfig.angle += rotationConfig.direction * rotationConfig.speed;
        
        // Normalizar el ángulo sin hacer saltos bruscos
        if (Math.abs(rotationConfig.angle - previousAngle) > 180) {
            if (rotationConfig.angle > previousAngle) {
                rotationConfig.angle -= 360;
            } else {
                rotationConfig.angle += 360;
            }
        }
        
        const palabrasSVG = document.getElementById('palabras');
        const gearSVG = document.querySelector('.gear-container svg');
        palabrasSVG.style.transform = `rotate(${rotationConfig.angle % 360}deg)`;
        // Girar el engranaje en dirección opuesta a la misma velocidad
        gearSVG.style.transform = `rotate(${-rotationConfig.angle % 360}deg)`;
    }
    
    requestAnimationFrame(updateRotation);
}

// Eventos de rotación
document.addEventListener('mousemove', (e) => {
    rotationConfig.lastMouseX = e.clientX;
    rotationConfig.lastMouseY = e.clientY;
});

// Evento de rotación de 180 grados en 90 pasos de 2 grados
document.addEventListener('click', (e) => {
    const distanciaSuperior = e.clientY;
    const distanciaIzquierda = e.clientX;
    
    if (distanciaSuperior < 80 && distanciaIzquierda < 80) {
        const palabrasSVG = document.getElementById('palabras');
        palabrasSVG.classList.add('animate-180');
        
        // Función para realizar la rotación gradual
        function rotarGradualmente(pasos) {
            if (pasos > 0) {
                const previousAngle = rotationConfig.angle;
                rotationConfig.angle += 2; // Ahora rota 2 grados por paso
                
                // Normalizar el ángulo sin hacer saltos bruscos
                if (Math.abs(rotationConfig.angle - previousAngle) > 180) {
                    if (rotationConfig.angle > previousAngle) {
                        rotationConfig.angle -= 360;
                    } else {
                        rotationConfig.angle += 360;
                    }
                }
                
                const palabrasSVG = document.getElementById('palabras');
                const gearSVG = document.querySelector('.gear-container svg');
                palabrasSVG.style.transform = `rotate(${rotationConfig.angle % 360}deg)`;
                // Girar el engranaje en dirección opuesta a la misma velocidad
                gearSVG.style.transform = `rotate(${-rotationConfig.angle % 360}deg)`;
                setTimeout(() => rotarGradualmente(pasos - 1), 10); // 10ms entre cada paso
            } else {
                palabrasSVG.classList.remove('animate-180');
            }
        }
        
        rotarGradualmente(90); // Iniciar la rotación de 180 grados en 90 pasos de 2 grados
    }
});

// Inicializar rotación
updateRotation();

// Funcionalidad de la navbar
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const navIndicator = document.querySelector('.nav-indicator');
    const navContainer = document.querySelector('.navbar-container');
    let activeLink = document.querySelector('.nav-link.active');
    
    function updateIndicator(link) {
        const linkRect = link.getBoundingClientRect();
        const containerRect = navContainer.getBoundingClientRect();
        
        const indicatorWidth = linkRect.width + 16;
        const indicatorLeft = linkRect.left - containerRect.left - 8;
        
        navIndicator.style.width = `${indicatorWidth}px`;
        navIndicator.style.left = `${indicatorLeft}px`;
    }
    
    if (activeLink) {
        updateIndicator(activeLink);
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            activeLink = link;
            updateIndicator(link);
        });
    });
    
    window.addEventListener('resize', () => {
        if (activeLink) {
            updateIndicator(activeLink);
        }
    });
});