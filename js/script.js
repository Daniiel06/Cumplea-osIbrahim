// Configura la fecha aquí (Año, Mes -1, Día, Hora, Minutos)
// Nota: Enero es 0, Febrero es 1, etc.
const fechaFiesta = new Date('March 12, 2026 14:00:00').getTime();

const countdown = setInterval(() => {
    const ahora = new Date().getTime();
    const distancia = fechaFiesta - ahora;

    // Cálculos de tiempo
    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    // Inyectar en el HTML
    document.getElementById('days').innerText = dias.toString().padStart(2, '0');
    document.getElementById('hours').innerText = horas.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = minutos.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = segundos.toString().padStart(2, '0');

    // Si la fecha ya pasó
    if (distancia < 0) {
        clearInterval(countdown);
        document.getElementById('countdown').innerHTML = "<h3>¡ES HOY! 💦</h3>";
    }
}, 1000);

document.addEventListener('DOMContentLoaded', () => {
    const ballContainer = document.getElementById('beach-ball-container');
    const ballInner = ballContainer.querySelector('.beach-ball-pro');

    function startBallExperience() {
        // Paso 1: Inicia la caída y el rebote
        ballContainer.classList.remove('oculto');
        ballContainer.classList.add('ball-entrance');

        // Paso 2: Esperamos a que el rebote termine (2.5 segundos)
        setTimeout(() => {
            // Importante: Quitamos la animación de entrada para liberar el movimiento
            ballContainer.classList.remove('ball-entrance');
            
            // Fijamos la posición donde quedó tras el rebote
            ballContainer.style.top = '68vh';
            ballContainer.style.left = '10%';

            // Paso 3: Dejamos la pelota ahí un momento (3 segundos) para que la vean
            setTimeout(() => {
                // Activamos rodar (en el contenedor) y girar (en la pelota)
                ballContainer.classList.add('ball-exit');
                ballInner.classList.add('ball-spinning');

                // Paso 4: Cuando ya salió de la pantalla, la borramos para no estorbar
                setTimeout(() => {
                    ballContainer.style.display = 'none';
                }, 2200); // Sincronizado con rollAway de 2.2s
            }, 3000);
        }, 2500);
    }

    // Iniciamos la animación 1 segundo después de cargar para que el usuario esté atento
    setTimeout(startBallExperience, 1000);
});

document.addEventListener('DOMContentLoaded', () => {
    const musica = document.getElementById('musicaBabyShark');

    // Función para intentar reproducir
    const playMusic = () => {
        musica.volume = 0.5; // Volumen al 50%
        musica.play().then(() => {
            console.log("¡Música sonando!");
        }).catch(error => {
            // Si el navegador bloquea, sonará al primer toque del usuario en la pantalla
            console.log("Esperando interacción del usuario...");
        });
    };

    // 1. Intentar sonar apenas carga
    playMusic();

    // 2. Por si acaso el navegador es estricto, sonar al primer toque
    document.body.addEventListener('click', () => {
        playMusic();
    }, { once: true }); // Solo se ejecuta una vez
});
