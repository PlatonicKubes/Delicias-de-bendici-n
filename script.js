// Selección de elementos del DOM 
const radioAudio = document.getElementById('radio-stream');
const btnReproducir = document.getElementById('btn-reproducir');
const ControlVolumen = document.getElementById('control-volumen');

// Estado de la reproducción 
let EstaReproduciendo = false

// Evento para reproducir / pausar
btnReproducir.addEventListener('click', () => {
    if (!EstaReproduciendo) {
        radioAudio.play();
        btnReproducir.textContent = 'Pausar'
        btnReproducir.style.backgroundColor = '#c53030'; // Cambia a rojo al sonar
        EstaReproduciendo = true 
    } else {
        radioAudio.pause();
        btnReproducir.textContent = 'Reproducir'
        btnReproducir.style.backgroundColor = '#2b6cb0'  // Regresa a azul
        EstaReproduciendo = false;
    } 
});

// Evento para ajustar el volumen 
ControlVolumen.addEventListener('input',(e) => {
    radioAudio.volume = e.target.value;
}); 