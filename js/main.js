// JavaScript source code
document.getElementById('experiencia-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const titulo = document.getElementById('titulo').value.trim();
    const descripcion = document.getElementById('descripcion').value.trim();
    const erroresDiv = document.getElementById('errores');
    const mensajeExito = document.getElementById('mensaje-exito');

    erroresDiv.innerHTML = '';
    mensajeExito.innerHTML = '';

    let errores = [];

    if (!titulo) errores.push('El campo "Título" es obligatorio.');
    if (!descripcion) errores.push('El campo "Descripción" es obligatorio.');

    if (errores.length > 0) {
        erroresDiv.innerHTML = errores.map(err => `<p>${err}</p>`).join('');
        return;
    }

    // Simulación de guardado como borrador
    const experiencia = {
        titulo,
        descripcion,
        ubicacion: document.getElementById('ubicacion').value,
        precio: document.getElementById('precio').value,
        estado: 'borrador'
    };

    console.log('Experiencia guardada como borrador:', experiencia);

    mensajeExito.innerText = '¡La experiencia se guardó como borrador!';
    document.getElementById('experiencia-form').reset();
});

