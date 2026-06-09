document.getElementById('miFormulario').addEventListener('submit', function(event) {
    // Evitamos que el formulario recargue la página al enviarse
    event.preventDefault(); 

    // 1. Limpiamos los mensajes de error previos
    document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');
    document.querySelectorAll('input').forEach(el => el.classList.remove('invalid'));
    document.getElementById('mensaje-exito').style.display = 'none';

    // 2. Obtenemos los valores de los inputs (sacando espacios en blanco a los lados)
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const dni = document.getElementById('dni').value.trim();
    const color = document.getElementById('color').value.trim();

    let esValido = true;

    // Expresiones regulares para validar letras (incluye acentos, ñ y espacios) y números
    const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    const regexNumeros = /^\d+$/;

    // 3. Validaciones

    // Validar Nombre
    if (nombre.length < 3 || !regexLetras.test(nombre)) {
        mostrarError('nombre');
        esValido = false;
    }

    // Validar Apellido
    if (apellido.length < 3 || !regexLetras.test(apellido)) {
        mostrarError('apellido');
        esValido = false;
    }

    // Validar DNI (Solo números y que no esté vacío)
    if (dni.length === 0 || !regexNumeros.test(dni)) {
        mostrarError('dni');
        esValido = false;
    }

    // Validar Color (Mínimo 3 caracteres)
    if (color.length < 3) {
        mostrarError('color');
        esValido = false;
    }

    // 4. Si todo es correcto, mostramos un mensaje de éxito
    if (esValido) {
        document.getElementById('mensaje-exito').style.display = 'block';
    }
});

// Función auxiliar para no repetir código al mostrar errores
function mostrarError(idCampo) {
    document.getElementById(`error-${idCampo}`).style.display = 'block';
    document.getElementById(idCampo).classList.add('invalid');
}