
function validarNombre() {
    var valor = document.getElementById("nombre").value;
    var errorDiv = document.getElementById("error-nombre");

    if (valor.length < 3) {
        errorDiv.innerHTML = "Mínimo 3 caracteres.";
        return false;
    }
    if (!/^[a-zA-ZÀ-ú\s]+$/.test(valor)) {
        errorDiv.innerHTML = "Solo letras.";
        return false;
    }
    errorDiv.innerHTML = "";
    return true;
}


function validarApellido() {
    var valor = document.getElementById("apellido").value;
    var errorDiv = document.getElementById("error-apellido");

    if (valor.length < 3) {
        errorDiv.innerHTML = "Mínimo 3 caracteres.";
        return false;
    }
    if (!/^[a-zA-ZÀ-ú\s]+$/.test(valor)) {
        errorDiv.innerHTML = "Solo letras.";
        return false;
    }
    errorDiv.innerHTML = "";
    return true;
}


function validarDNI() {
    var valor = document.getElementById("dni").value;
    var errorDiv = document.getElementById("error-dni");

    if (valor.length != 8) {
        errorDiv.innerHTML = "8 dígitos, sin puntos.";
        return false;
    }
    if (isNaN(valor)) {
        errorDiv.innerHTML = "Solo números.";
        return false;
    }
    errorDiv.innerHTML = "";
    return true;
}


function validarFecha() {
    var valor = document.getElementById("fechanacimiento").value;
    var errorDiv = document.getElementById("error-fechanacimiento");

    if (valor == "") {
        errorDiv.innerHTML = "Ingresá una fecha.";
        return false;
    }
    var fechaNac = new Date(valor);
    var hoy = new Date();
    var edad = hoy.getFullYear() - fechaNac.getFullYear();
    var mes = hoy.getMonth() - fechaNac.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
        edad = edad - 1;
    }
    if (edad < 18) {
        errorDiv.innerHTML = "Tenés que ser mayor de 18.";
        return false;
    }
    errorDiv.innerHTML = "";
    return true;
}


function registrarFormulario() {
    var divExito = document.getElementById("exito");
    divExito.innerHTML = "";

    var nombre = validarNombre();
    var apellido = validarApellido();
    var dni = validarDNI();
    var fecha = validarFecha();

    if (nombre && apellido && dni && fecha) {
        divExito.innerHTML = "¡Registro exitoso!";
    }
}


function preguntas() {
    var caja = document.getElementById("respuestas");

    var nacionalidad = prompt("¿Cuál es tu nacionalidad?");
    if (nacionalidad == null || nacionalidad == "") {
        nacionalidad = "No respondió";
    }
    var nivel = prompt("Nivel de programación? (Básico / Intermedio / Avanzado)");
    if (nivel == null || nivel == "") {
        nivel = "No respondió";
    }
    var carrera = prompt("¿Por qué elegiste esta carrera?");
    if (carrera == null || carrera == "") {
        carrera = "No respondió";
    }

    caja.innerHTML = 
                    `<p><strong>Pregunta 1:</strong> ${nacionalidad}</p>
                    <p><strong>Pregunta 2:</strong> ${nivel}</p>
                    <p><strong>Pregunta 3:</strong> ${carrera}</p>`;
}