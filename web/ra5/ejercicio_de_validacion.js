
// ==========================================
// ELEMENTOS DEL DOM
// ==========================================

const formulario = document.querySelector("#form");

const nombre = document.querySelector("#name");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmacion = document.querySelector("#confirm");
const nacimiento = document.querySelector("#birthdate");
const telefono = document.querySelector("#phone");
const dni = document.querySelector("#dni");
const tarjeta = document.querySelector("#card");
const caducidad = document.querySelector("#expiry");
const cvc = document.querySelector("#cvc");
const condiciones = document.querySelector("#terms");

const resumen = document.querySelector("#summary");

const btnDatosValidos = document.querySelector("#fill-valid");
const btnDatosInvalidos = document.querySelector("#fill-invalid");
const btnMostrarPassword = document.querySelector("#toggle-password");

const dialogo = document.querySelector("#success");
const datosRegistro = document.querySelector("#success-data");
const btnCerrarDialogo = document.querySelector("#close-dialog");

// Vista previa de la tarjeta

const tarjetaPreview = document.querySelector("#card-preview");
const previewMarca = document.querySelector("#preview-brand");
const previewNumero = document.querySelector("#preview-number");
const previewNombre = document.querySelector("#preview-name");
const previewCaducidad = document.querySelector("#preview-expiry");
const previewCvc = document.querySelector("#preview-cvc");

const badgeTarjeta = document.querySelector("#card-badge");
const pistaCvc = document.querySelector("#cvc-hint");

const barrasPassword = document.querySelectorAll("#strength span");


// ==========================================
// CONFIGURACIÓN DE LAS RESTRICCIONES HTML
// ==========================================

const campos = [
    nombre,
    email,
    password,
    confirmacion,
    nacimiento,
    telefono,
    dni,
    tarjeta,
    caducidad,
    cvc,
    condiciones
];

formulario.noValidate = true;

// Todos los campos son obligatorios

for (const campo of campos) {
    campo.required = true;
}

// Nombre

nombre.minLength = 3;
nombre.maxLength = 60;
nombre.pattern = "[\\p{L}\\p{M} '\\u2019\\-]+";

// Email

email.type = "email";

// Contraseña

password.minLength = 8;
password.pattern = "(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).{8,}";

// Teléfono

telefono.pattern = "(?:(?:\\+34|0034) *)?(?:[0-9] *){9}";

// DNI / NIE

dni.minLength = 9;
dni.maxLength = 9;
dni.pattern = "(?:[0-9]{8}|[XYZxyz][0-9]{7})[A-Za-z]";

// Tarjeta

tarjeta.maxLength = 23;
tarjeta.pattern = "[0-9 \\-]+";

// Caducidad

caducidad.minLength = 5;
caducidad.maxLength = 5;
caducidad.pattern = "(0[1-9]|1[0-2])/[0-9]{2}";

// CVC

cvc.minLength = 3;
cvc.maxLength = 4;
cvc.pattern = "[0-9]{3,4}";


// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function crearChild(etiqueta, clase, contenido) {

    const elemento = document.createElement(etiqueta);

    if (clase) {
        elemento.className = clase;
    }

    elemento.textContent = contenido;

    return elemento;
}


function obtenerNombreCampo(campo) {

    const etiqueta = campo.labels[0];

    return etiqueta
        ? etiqueta.textContent.trim()
        : campo.name;
}


function obtenerNumeroTarjeta() {

    return tarjeta.value.replace(/[ -]/g, "");
}


// ==========================================
// VALIDACIÓN DEL NOMBRE
// ==========================================

function validarNombre() {

    const valor = nombre.value.trim();

    if (nombre.validity.valueMissing || valor === "") {
        return "El nombre es obligatorio.";
    }

    if (
        nombre.validity.tooShort ||
        nombre.validity.tooLong ||
        valor.length < 3 ||
        nombre.value.length > 60
    ) {
        return "El nombre debe tener entre 3 y 60 caracteres.";
    }

    if (
        nombre.validity.patternMismatch ||
        !/\p{L}/u.test(valor)
    ) {
        return "El nombre solo puede contener letras, espacios, guiones y apóstrofos.";
    }

    return "";
}


// ==========================================
// VALIDACIÓN DEL EMAIL
// ==========================================

function validarEmail() {

    if (email.validity.valueMissing) {
        return "El email es obligatorio.";
    }

    if (email.validity.typeMismatch) {
        return "Introduce un correo electrónico válido.";
    }

    return "";
}


// ==========================================
// VALIDACIÓN DE LA CONTRASEÑA
// ==========================================

function validarPassword() {

    const valor = password.value;

    if (password.validity.valueMissing) {
        return "La contraseña es obligatoria.";
    }

    if (password.validity.tooShort || valor.length < 8) {
        return "La contraseña debe tener al menos 8 caracteres.";
    }

    if (!/[A-Z]/.test(valor)) {
        return "La contraseña debe incluir una mayúscula.";
    }

    if (!/[a-z]/.test(valor)) {
        return "La contraseña debe incluir una minúscula.";
    }

    if (!/[0-9]/.test(valor)) {
        return "La contraseña debe incluir un número.";
    }

    if (password.validity.patternMismatch) {
        return "La contraseña no cumple el formato requerido.";
    }

    return "";
}


// ==========================================
// VALIDACIÓN DE LA CONFIRMACIÓN
// ==========================================

function validarConfirmacion() {

    if (confirmacion.validity.valueMissing) {
        return "Debes repetir la contraseña.";
    }

    if (confirmacion.value !== password.value) {
        return "Las contraseñas no coinciden.";
    }

    return "";
}


// ==========================================
// VALIDACIÓN DE LA FECHA DE NACIMIENTO
// ==========================================

function calcularEdad(fechaNacimiento) {

    const hoy = new Date();

    const [anio, mes, dia] = fechaNacimiento
        .split("-")
        .map(Number);

    let edad = hoy.getFullYear() - anio;

    const mesActual = hoy.getMonth() + 1;
    const diaActual = hoy.getDate();

    // Comprobar si todavía no ha cumplido años

    if (
        mesActual < mes ||
        (mesActual === mes && diaActual < dia)
    ) {
        edad--;
    }

    return edad;
}


function validarNacimiento() {

    if (nacimiento.validity.badInput) {
        return "Introduce una fecha de nacimiento válida.";
    }

    if (nacimiento.validity.valueMissing) {
        return "La fecha de nacimiento es obligatoria.";
    }

    const edad = calcularEdad(nacimiento.value);

    if (!Number.isFinite(edad) || edad < 0) {
        return "La fecha de nacimiento no es válida.";
    }

    if (edad < 18) {
        return "Debes tener al menos 18 años.";
    }

    if (edad > 120) {
        return "La edad no puede superar los 120 años.";
    }

    return "";
}


// ==========================================
// VALIDACIÓN DEL TELÉFONO
// ==========================================

function validarTelefono() {

    if (
        telefono.validity.valueMissing ||
        telefono.value.trim() === ""
    ) {
        return "El teléfono es obligatorio.";
    }

    if (telefono.validity.patternMismatch) {
        return "Introduce un teléfono de 9 cifras, con prefijo +34 o 0034 opcional.";
    }

    return "";
}


// ==========================================
// VALIDACIÓN DEL DNI / NIE
// ==========================================

function validarDni() {

    let documento = dni.value.trim().toUpperCase();

    if (dni.validity.valueMissing) {
        return "El DNI o NIE es obligatorio.";
    }

    const patronDni = /^[0-9]{8}[A-Z]$/;
    const patronNie = /^[XYZ][0-9]{7}[A-Z]$/;

    if (
        dni.validity.patternMismatch ||
        (!patronDni.test(documento) &&
         !patronNie.test(documento))
    ) {
        return "Introduce un DNI o NIE con formato válido.";
    }

    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

    // Convertir el NIE en un número equivalente

    if (documento.startsWith("X")) {
        documento = "0" + documento.slice(1);
    } else if (documento.startsWith("Y")) {
        documento = "1" + documento.slice(1);
    } else if (documento.startsWith("Z")) {
        documento = "2" + documento.slice(1);
    }

    const numero = Number(documento.slice(0, -1));
    const letraIntroducida = documento.slice(-1);

    const letraCorrecta = letras[numero % 23];

    if (letraIntroducida !== letraCorrecta) {
        return "La letra de control del DNI o NIE es incorrecta.";
    }

    return "";
}


// ==========================================
// DETECTAR MARCA DE TARJETA
// ==========================================

function detectarMarca(numero) {

    // Visa: comienza por 4

    if (/^4/.test(numero)) {
        return "Visa";
    }

    // Mastercard: prefijos 51-55 o 2221-2720

    const prefijo2 = Number(numero.slice(0, 2));
    const prefijo4 = Number(numero.slice(0, 4));

    if (
        (numero.length >= 2 &&
         prefijo2 >= 51 && prefijo2 <= 55) ||

        (numero.length >= 4 &&
         prefijo4 >= 2221 && prefijo4 <= 2720)
    ) {
        return "Mastercard";
    }

    // American Express: comienza por 34 o 37

    if (/^3[47]/.test(numero)) {
        return "Amex";
    }

    return "";
}


// ==========================================
// ALGORITMO DE LUHN
// ==========================================

function comprobarLuhn(numero) {

    if (!/^[0-9]+$/.test(numero)) {
        return false;
    }

    let suma = 0;
    let duplicar = false;

    // Recorrer el número de derecha a izquierda

    for (let i = numero.length - 1; i >= 0; i--) {

        let digito = Number(numero[i]);

        if (duplicar) {

            digito *= 2;

            if (digito > 9) {
                digito -= 9;
            }
        }

        suma += digito;

        duplicar = !duplicar;
    }

    return suma % 10 === 0;
}


// ==========================================
// VALIDACIÓN DE LA TARJETA
// ==========================================

function validarTarjeta() {

    const numero = obtenerNumeroTarjeta();

    if (
        tarjeta.validity.valueMissing ||
        numero === ""
    ) {
        return "El número de tarjeta es obligatorio.";
    }

    if (
        tarjeta.validity.patternMismatch ||
        !/^[0-9]+$/.test(numero)
    ) {
        return "La tarjeta solo puede contener números, espacios y guiones.";
    }

    const marca = detectarMarca(numero);

    if (marca === "") {
        return "Introduce una tarjeta Visa, Mastercard o American Express.";
    }

    switch (marca) {

        case "Visa":

            if (![13, 16, 19].includes(numero.length)) {
                return "La tarjeta Visa debe tener 13, 16 o 19 cifras.";
            }

            break;

        case "Mastercard":

            if (numero.length !== 16) {
                return "La tarjeta Mastercard debe tener 16 cifras.";
            }

            break;

        case "Amex":

            if (numero.length !== 15) {
                return "La tarjeta American Express debe tener 15 cifras.";
            }

            break;
    }

    if (!comprobarLuhn(numero)) {
        return "El número de tarjeta no supera la comprobación de Luhn.";
    }

    return "";
}


// ==========================================
// VALIDACIÓN DE LA CADUCIDAD
// ==========================================

function validarCaducidad() {

    if (caducidad.validity.valueMissing) {
        return "La fecha de caducidad es obligatoria.";
    }

    const patron = /^(0[1-9]|1[0-2])\/[0-9]{2}$/;

    if (
        caducidad.validity.patternMismatch ||
        !patron.test(caducidad.value)
    ) {
        return "Introduce una fecha con formato MM/AA.";
    }

    const [mes, anioCorto] = caducidad.value
        .split("/")
        .map(Number);

    const hoy = new Date();

    const anioActual = hoy.getFullYear();
    const mesActual = hoy.getMonth() + 1;

    const sigloActual = Math.floor(anioActual / 100) * 100;

    let anio = sigloActual + anioCorto;

    // Contemplar un posible cambio de siglo

    if (anio < anioActual - 79) {
        anio += 100;
    }

    // Calcular diferencia en meses

    const diferenciaMeses =
        (anio - anioActual) * 12 +
        (mes - mesActual);

    if (diferenciaMeses < 0) {
        return "La tarjeta está caducada.";
    }

    if (diferenciaMeses > 20 * 12) {
        return "La caducidad no puede superar los 20 años.";
    }

    return "";
}


// ==========================================
// VALIDACIÓN DEL CVC
// ==========================================

function validarCvc() {

    const valor = cvc.value;

    if (cvc.validity.valueMissing) {
        return "El CVC es obligatorio.";
    }

    if (!/^[0-9]+$/.test(valor)) {
        return "El CVC solo puede contener números.";
    }

    const marca = detectarMarca(obtenerNumeroTarjeta());

    if (marca === "Amex") {

        if (valor.length !== 4) {
            return "American Express requiere un CVC de 4 cifras.";
        }

    } else if (marca === "Visa" || marca === "Mastercard") {

        if (valor.length !== 3) {
            return "El CVC debe tener 3 cifras.";
        }

    } else {

        if (valor.length !== 3 && valor.length !== 4) {
            return "El CVC debe tener 3 o 4 cifras.";
        }
    }

    return "";
}


// ==========================================
// VALIDACIÓN DE LAS CONDICIONES
// ==========================================

function validarCondiciones() {

    if (condiciones.validity.valueMissing) {
        return "Debes aceptar las condiciones del servicio.";
    }

    return "";
}


// ==========================================
// FUNCIÓN GENERAL DE VALIDACIÓN
// ==========================================

function validarCampo(campo) {

    // Eliminar errores personalizados anteriores

    campo.setCustomValidity("");

    let mensaje = "";

    switch (campo.id) {

        case "name":
            mensaje = validarNombre();
            break;

        case "email":
            mensaje = validarEmail();
            break;

        case "password":
            mensaje = validarPassword();
            break;

        case "confirm":
            mensaje = validarConfirmacion();
            break;

        case "birthdate":
            mensaje = validarNacimiento();
            break;

        case "phone":
            mensaje = validarTelefono();
            break;

        case "dni":
            mensaje = validarDni();
            break;

        case "card":
            mensaje = validarTarjeta();
            break;

        case "expiry":
            mensaje = validarCaducidad();
            break;

        case "cvc":
            mensaje = validarCvc();
            break;

        case "terms":
            mensaje = validarCondiciones();
            break;
    }

    // Comprobar posibles restricciones nativas
    // que no se hayan contemplado anteriormente

    if (mensaje === "" && !campo.validity.valid) {
        mensaje = "Revisa el formato o la longitud de este campo.";
    }

    // Registrar el error personalizado

    campo.setCustomValidity(mensaje);

    // Comprobar la validez final

    const valido = campo.checkValidity();

    // Obtener el elemento donde mostrar el error

    const elementoError = document.querySelector(
        `#${campo.id}-error`
    );

    elementoError.textContent = valido
        ? ""
        : campo.validationMessage;

    // Accesibilidad

    campo.setAttribute("aria-invalid", String(!valido));

    return valido;
}


// ==========================================
// VALIDAR TODOS LOS CAMPOS
// ==========================================

function validarFormulario() {

    const errores = [];

    for (const campo of campos) {

        if (!validarCampo(campo)) {
            errores.push(campo);
        }
    }

    return errores;
}


// ==========================================
// RESUMEN DE ERRORES
// ==========================================

function mostrarResumen(errores, enfocar = false) {

    resumen.replaceChildren();

    if (errores.length === 0) {

        resumen.hidden = true;

        return;
    }

    resumen.hidden = false;

    const titulo = crearChild(
        "h3",
        null,
        `Revisa los siguientes campos (${errores.length}):`
    );

    const lista = document.createElement("ul");

    for (const campo of errores) {

        const li = document.createElement("li");

        const enlace = document.createElement("a");

        enlace.href = `#${campo.id}`;

        enlace.textContent =
            `${obtenerNombreCampo(campo)}: ${campo.validationMessage}`;

        enlace.addEventListener("click", (event) => {

            event.preventDefault();

            campo.focus();
        });

        li.appendChild(enlace);

        lista.appendChild(li);
    }

    resumen.append(titulo, lista);

    if (enfocar) {
        resumen.focus();
    }
}


function actualizarResumen() {

    // Actualizar únicamente si ya se está mostrando

    if (resumen.hidden) {
        return;
    }

    const errores = campos.filter(campo =>
        campo.getAttribute("aria-invalid") === "true"
    );

    mostrarResumen(errores);
}


// ==========================================
// INDICADOR DE CONTRASEÑA
// ==========================================

function actualizarFortalezaPassword() {

    const valor = password.value;

    let puntuacion = 0;

    if (valor.length >= 8) {
        puntuacion++;
    }

    if (/[A-Z]/.test(valor)) {
        puntuacion++;
    }

    if (/[a-z]/.test(valor)) {
        puntuacion++;
    }

    if (/[0-9]/.test(valor)) {
        puntuacion++;
    }

    const colores = [
        "#d92d20",
        "#f97316",
        "#eab308",
        "#12a150"
    ];

    barrasPassword.forEach((barra, indice) => {

        if (indice < puntuacion) {

            barra.style.background =
                colores[puntuacion - 1];

        } else {

            barra.style.background = "";
        }
    });
}


// Mostrar u ocultar contraseña

btnMostrarPassword.addEventListener("click", () => {

    const mostrar = password.type === "password";

    password.type = mostrar
        ? "text"
        : "password";

    btnMostrarPassword.textContent = mostrar
        ? "🙈"
        : "👁️";

    btnMostrarPassword.setAttribute(
        "aria-label",
        mostrar
            ? "Ocultar contraseña"
            : "Mostrar contraseña"
    );

    btnMostrarPassword.setAttribute(
        "aria-pressed",
        String(mostrar)
    );
});


// ==========================================
// VISTA PREVIA DE LA TARJETA
// ==========================================

function actualizarTarjetaPreview() {

    const numero = obtenerNumeroTarjeta();
    const marca = detectarMarca(numero);

    previewNombre.textContent =
        nombre.value.trim() || "Tu nombre";

    previewCaducidad.textContent =
        caducidad.value || "MM/AA";

    // Mostrar el CVC oculto

    previewCvc.textContent =
        "•".repeat(cvc.value.length || 3);

    // Mostrar únicamente las últimas 4 cifras

    const numeroOculto = numero
        .replace(/[0-9](?=[0-9]{4})/g, "•");

    const numeroFormateado = numeroOculto
        .match(/.{1,4}/g);

    previewNumero.textContent = numeroFormateado
        ? numeroFormateado.join(" ")
        : "•••• •••• •••• ••••";

    previewMarca.textContent =
        marca || "TARJETA";

    badgeTarjeta.textContent = marca;

    badgeTarjeta.classList.toggle(
        "is-visible",
        marca !== ""
    );

    const colores = {
        Visa: ["#2563eb", "#172554"],
        Mastercard: ["#ea580c", "#7c2d12"],
        Amex: ["#0891b2", "#164e63"]
    };

    const color = colores[marca] ||
        ["#334155", "#0f172a"];

    tarjetaPreview.style.setProperty(
        "--card-from",
        color[0]
    );

    tarjetaPreview.style.setProperty(
        "--card-to",
        color[1]
    );

    badgeTarjeta.style.setProperty(
        "--badge",
        color[0]
    );

    pistaCvc.textContent = marca === "Amex"
        ? "4 dígitos en American Express."
        : "3 dígitos en Visa y Mastercard.";
}


// Girar la tarjeta al entrar en el CVC

cvc.addEventListener("focus", () => {

    tarjetaPreview.classList.add("is-flipped");
});


// Volver a mostrar la parte delantera

cvc.addEventListener("blur", () => {

    tarjetaPreview.classList.remove("is-flipped");
});


// ==========================================
// EVENTOS DE VALIDACIÓN
// ==========================================

function gestionarCambio(campo) {

    validarCampo(campo);

    // Si cambia la contraseña,
    // volver a validar su confirmación

    if (campo === password) {

        actualizarFortalezaPassword();

        if (
            confirmacion.value !== "" ||
            confirmacion.hasAttribute("aria-invalid")
        ) {
            validarCampo(confirmacion);
        }
    }

    // Si cambia la tarjeta,
    // puede cambiar la longitud requerida del CVC

    if (campo === tarjeta) {

        if (
            cvc.value !== "" ||
            cvc.hasAttribute("aria-invalid")
        ) {
            validarCampo(cvc);
        }
    }

    actualizarTarjetaPreview();

    actualizarResumen();
}


// Añadir eventos a todos los campos

for (const campo of campos) {

    if (
        campo.type === "checkbox" ||
        campo.type === "date"
    ) {

        campo.addEventListener("change", (event) => {

            gestionarCambio(event.target);
        });

    } else {

        campo.addEventListener("input", (event) => {

            gestionarCambio(event.target);
        });
    }

    // Validar también cuando el usuario sale del campo

    campo.addEventListener("blur", (event) => {

        gestionarCambio(event.target);
    });
}


// ==========================================
// NORMALIZAR DNI / NIE
// ==========================================

dni.addEventListener("input", () => {

    dni.value = dni.value.toUpperCase();
});


// ==========================================
// MOSTRAR REGISTRO CORRECTO
// ==========================================

function mostrarRegistroCorrecto() {

    datosRegistro.replaceChildren();

    const numero = obtenerNumeroTarjeta();
    const marca = detectarMarca(numero);

    const datos = [
        ["Nombre", nombre.value.trim()],
        ["Email", email.value],
        ["Edad", calcularEdad(nacimiento.value) + " años"],
        ["Tarjeta", `${marca} •••• ${numero.slice(-4)}`],
        ["Importe simulado", "9,99 €"]
    ];

    for (const [etiqueta, valor] of datos) {

        const dt = crearChild("dt", null, etiqueta);
        const dd = crearChild("dd", null, valor);

        datosRegistro.append(dt, dd);
    }

    dialogo.showModal();
}


// ==========================================
// EVENTO SUBMIT DEL FORMULARIO
// ==========================================

formulario.addEventListener("submit", (event) => {

    // Evitar el envío real del formulario

    event.preventDefault();

    // Validar todos los campos

    const errores = validarFormulario();

    // Comprobación general mediante la API

    const formularioValido = formulario.checkValidity();

    if (!formularioValido) {

        mostrarResumen(errores, true);

        return;
    }

    // Ocultar el resumen si no hay errores

    mostrarResumen([]);

    // Mostrar confirmación

    mostrarRegistroCorrecto();
});


// ==========================================
// LIMPIAR FORMULARIO
// ==========================================

function limpiarFormulario() {

    formulario.reset();

    for (const campo of campos) {

        campo.setCustomValidity("");

        campo.removeAttribute("aria-invalid");

        document.querySelector(
            `#${campo.id}-error`
        ).textContent = "";
    }

    password.type = "password";

    btnMostrarPassword.textContent = "👁️";

    btnMostrarPassword.setAttribute(
        "aria-label",
        "Mostrar contraseña"
    );

    btnMostrarPassword.setAttribute(
        "aria-pressed",
        "false"
    );

    resumen.replaceChildren();
    resumen.hidden = true;

    datosRegistro.replaceChildren();

    tarjetaPreview.classList.remove("is-flipped");

    actualizarFortalezaPassword();

    actualizarTarjetaPreview();
}


// Evento cerrar diálogo

btnCerrarDialogo.addEventListener("click", () => {

    dialogo.close();

    limpiarFormulario();

    nombre.focus();
});


// ==========================================
// DATOS DE PRUEBA
// ==========================================

function generarCaducidadValida() {

    const hoy = new Date();

    const mes = String(
        hoy.getMonth() + 1
    ).padStart(2, "0");

    const anio = String(
        hoy.getFullYear() + 3
    ).slice(-2);

    return `${mes}/${anio}`;
}


function generarFechaNacimiento(edad) {

    const fecha = new Date();

    fecha.setFullYear(
        fecha.getFullYear() - edad
    );

    const anio = fecha.getFullYear();

    const mes = String(
        fecha.getMonth() + 1
    ).padStart(2, "0");

    const dia = String(
        fecha.getDate()
    ).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}


function rellenarFormulario(datos) {

    limpiarFormulario();

    nombre.value = datos.nombre;
    email.value = datos.email;
    password.value = datos.password;
    confirmacion.value = datos.confirmacion;
    nacimiento.value = datos.nacimiento;
    telefono.value = datos.telefono;
    dni.value = datos.dni;
    tarjeta.value = datos.tarjeta;
    caducidad.value = datos.caducidad;
    cvc.value = datos.cvc;
    condiciones.checked = datos.condiciones;

    actualizarFortalezaPassword();

    actualizarTarjetaPreview();

    const errores = validarFormulario();

    mostrarResumen(errores);
}


// Evento rellenar datos válidos

btnDatosValidos.addEventListener("click", () => {

    rellenarFormulario({

        nombre: "Ana García López",
        email: "ana@example.com",
        password: "Aurora2026",
        confirmacion: "Aurora2026",
        nacimiento: generarFechaNacimiento(25),
        telefono: "+34 612 345 678",
        dni: "12345678Z",
        tarjeta: "4242 4242 4242 4242",
        caducidad: generarCaducidadValida(),
        cvc: "123",
        condiciones: true
    });
});


// Evento rellenar datos incorrectos

btnDatosInvalidos.addEventListener("click", () => {

    rellenarFormulario({

        nombre: "A1",
        email: "correo-incorrecto",
        password: "abc",
        confirmacion: "abcd",
        nacimiento: generarFechaNacimiento(15),
        telefono: "12345",
        dni: "12345678A",
        tarjeta: "4242 4242 4242 4243",
        caducidad: "01/20",
        cvc: "1234",
        condiciones: false
    });
});


// ==========================================
// INICIALIZACIÓN
// ==========================================

// Los mensajes ya están relacionados con los
// campos mediante aria-describedby en el HTML.

for (const campo of campos) {

    const elementoError = document.querySelector(
        `#${campo.id}-error`
    );

    elementoError.setAttribute("aria-live", "polite");
}

actualizarFortalezaPassword();

actualizarTarjetaPreview();
