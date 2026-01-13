/**
 * Lógica de Registro y Redirección
 * Proyecto: ASIR - Gestión de Usuarios
 */

// 1. Esperamos a que el DOM (HTML) esté totalmente cargado
document.addEventListener('DOMContentLoaded', () => {
    
    const formulario = document.getElementById('formulario-registro');

    // Verificamos si el formulario existe en la página actual
    if (formulario) {
        
        // 2. Escuchamos el evento 'submit' (cuando el usuario pulsa el botón)
        formulario.addEventListener('submit', (evento) => {
            
            // Evitamos que la página se recargue por defecto
            evento.preventDefault();

            // 3. Capturamos los valores de los inputs
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // 4. Simulamos el guardado en una "Base de Datos" local (localStorage)
            // Guardamos solo nombre y mail (por seguridad la pass no se suele mostrar)
            localStorage.setItem('usuarioNombre', nombre);
            localStorage.setItem('usuarioEmail', email);

            console.log("Datos guardados temporalmente en el navegador.");

            // 5. Redirigimos a la página de usuario
            // Nota: Ajusta la ruta según dónde crees el archivo user.html
            window.location.href = 'user.html';
        });
    }
});
// Si estamos en la página de usuario, personalizamos el mensaje
const titulo = document.querySelector('.hero-header h1');
const nombreGuardado = localStorage.getItem('usuarioNombre');

if (titulo && nombreGuardado) {
    titulo.textContent = `¡Bienvenido, ${nombreGuardado}!`;
}

