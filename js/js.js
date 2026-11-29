//Archivo para darle funcionalidad a la web
// Seleccionamos todas las tarjetas del HTML
const tarjetas = document.querySelectorAll('.tarjeta');

// Recorremos cada tarjeta una por una
tarjetas.forEach(function(tarjeta) {
    
    // Añadimos un evento al hacer clic en la tarjeta
    tarjeta.addEventListener('click', function() {
        
        // Primero quitamos el color resaltado de todas las tarjetas
        tarjetas.forEach(function(t) {
            t.style.backgroundColor = '#f8f9fa';
        });

        // Cambiamos el color de fondo solo de la tarjeta pulsada
        tarjeta.style.backgroundColor = '#caf0f8';

        // Obtenemos el texto del título (h3) de esa tarjeta y mostramos un aviso
        const titulo = tarjeta.querySelector('h3').textContent;
        alert('Has seleccionado: ' + titulo);
    });

});

const formularioCita = document.querySelector('#formulario-cita');
const fechaCita = document.querySelector('#fecha');
const estadoCita = document.querySelector('#estado-cita');

const ahora = new Date();
const fechaLocal = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000)
    .toISOString()
    .split('T')[0];
fechaCita.min = fechaLocal;

formularioCita.addEventListener('submit', function(event) {
    event.preventDefault();

    const datos = new FormData(formularioCita);
    const fechaSeleccionada = new Date(datos.get('fecha') + 'T00:00:00');
    const fechaFormateada = new Intl.DateTimeFormat('es-ES').format(fechaSeleccionada);

    estadoCita.textContent = 'Gracias, ' + datos.get('nombre') + '. Tu solicitud para ' +
        datos.get('servicio') + ' el ' + fechaFormateada + ' a las ' + datos.get('hora') +
        ' está lista. Esta web es una demostración y no envía la reserva; contacta con la clínica para confirmarla.';
});

formularioCita.addEventListener('input', function() {
    estadoCita.textContent = '';
});