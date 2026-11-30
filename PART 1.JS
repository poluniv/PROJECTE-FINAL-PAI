// PART 1:
// SELECCIONAM ELS ELEMENTS DEL FORMULARI:

let formulari= document.getElementById("Formulari");
let nom= document.getElementById("Nom");
let edat= document.getElementById("Edat");
let codipostal= document.getElementById("Codipostal");  
let email= document.getElementById("Email");
let constr= document.getElementById("Constrasenya");
let confirmacio= document.getElementById("Confirmacio");
let privacitat= document.getElementById("Privacitat");
let resultat= document.getElementById("Resultat");

// FUNCIÓ PER MOSTRAR ELS ERRORS:
function mostrarerrors(camp,missatge, iderror) {
    document.getElementById(iderror). textContent=missatge;
    camp.style.border="2px solid red";
}

// FUNCIÓ PER DIR SI UN CAMP ÉS CORRECTE:
function campcorrecte(camp, iderror) {
    document.getElementById(iderror).textContent = "";
    camp.style.border = "2px solid green";
}
// VALIDAR NOMS I COGNOMS:
function validarnom(){
    let valor= nom.ariaValueMax.trim();

    if( valor===""){
        mostrarerrors(nom, "Has d'introduir el nom i cognoms.", "errornom");
        return false;
    }
// // Posem la primera lletra de cada paraula en majúscula
//     let paraules = valor.split(" ");

//     for (let i = 0; i < paraules.length; i++) {
//         if (paraules[i].length > 0) {
//             paraules[i] = paraules[i][0].toUpperCase() +
//                 paraules[i].substring(1);
//         }
//     }

//     nom.value = paraules.join(" ");

//     campcorrecte(nom, "errorNom");
//     return true;
}
// -----------------------------
// VALIDAR EDAT:
function validarEdat() {
    if (edat.value === "") {
        mostrarerrors(edat, "Has de seleccionar un rang d'edat.", "errorEdat");
        return false;
    }
    campcorrecte(edat, "errorEdat");
    return true;
}
// -----------------------------
// VALIDAR EL CODI POSTAL:
function validarcodi() {
    let valor = codiPostal.value;

    if (valor.length != 5) {
        mostrarerrors(codiPostal, "El codi postal ha de tenir 5 dígits.", "errorCodi");
        return false;
    }
    if (isNaN(valor)) {
        mostrarerrors(codiPostal, "El codi postal només pot tenir números.", "errorCodi");
        return false;
    }
    campcorrecte(codiPostal, "errorCodi");
    return true;
}
// VALIDAR EMAIL:
function validaremail() {

    let valor = email.value;

    if (!valor.includes("@") || !valor.includes(".")) {
        mostrarerrors(email, "El correu ha de contenir una @ i un punt.", "errorEmail");
        return false;
    }

    campcorrecte(email, "errorEmail");
    return true;
}
// VALIDAR CONTRASENYA:
function validarcontrasenya() {

    let valor = contrasenya.value;

    if (valor.length < 8) {
        mostrarerrors(contrasenya, "La contrasenya ha de tenir mínim 8 caràcters.", "errorPassword");
        return false;
    }
    if (!valor.match(/[A-Z]/)) {
        mostrarerrors(contrasenya, "Falta una majúscula.", "errorPassword");
        return false;
    }
    if (!valor.match(/[a-z]/)) {
        mostrarerrors(contrasenya, "Falta una minúscula.", "errorPassword");
        return false;
    }
    if (!valor.match(/[0-9].*[0-9]/)) {
        mostrarerrors(contrasenya, "Necessites dos números.", "errorPassword");
        return false;
    }
    if (!valor.match(/[!@#$%&?]/)) {
        mostrarerrors(contrasenya, "Falta un signe especial.", "errorPassword");
        return false;
    }
    campcorrecte(contrasenya, "errorPassword");
    return true;
}
// VALIDAR CONFIRMACIÓ DE CONTRASENYA:
function validarconfirmacio() {

    if (confirmacio.value != contrasenya.value || confirmacio.value == "") {
        mostrarerrors(confirmacio, "Les contrasenyes no coincideixen.", "errorConfirmacio");
        return false;
    }
    campcorrecte(confirmacio, "errorConfirmacio");
    return true;
}
// VALIDAR PRIVACITAT:
function validarprivacitat() {

    if (privacitat.checked == false) {
        document.getElementById("errorPrivacitat").textContent = "Has d'acceptar la política de privacitat.";
        return false;
    }
    document.getElementById("errorPrivacitat").textContent = "";
    return true;
}

// VALIDACIÓ PROGRESSIVA

// Cada camp es valida quan l'usuari el modifica o en surt
nom.addEventListener("blur", validarNom);
edat.addEventListener("change", validarEdat);
codiPostal.addEventListener("blur", validarCodi);
email.addEventListener("blur", validarEmail);
contrasenya.addEventListener("blur", validarPassword);
confirmacio.addEventListener("blur", validarConfirmacio);
privacitat.addEventListener("change", validarPrivacitat);


// Comprovem els camps mentre s'escriu
nom.addEventListener("input", validarNom);
codiPostal.addEventListener("input", validarCodi);
email.addEventListener("input", validarEmail);
contrasenya.addEventListener("input", validarPassword);
confirmacio.addEventListener("input", validarConfirmacio);


// Impedim passar a un altre camp si l'anterior no és correcte
const camps = [
    { element: nom, validar: validarNom },
    { element: edat, validar: validarEdat },
    { element: codiPostal, validar: validarCodi },
    { element: email, validar: validarEmail },
    { element: contrasenya, validar: validarPassword },
    { element: confirmacio, validar: validarConfirmacio },
    { element: privacitat, validar: validarPrivacitat }
];

for (let i = 1; i < camps.length; i++) {
    camps[i].element.addEventListener("focus", function() {

        if (!camps[i - 1].validar()) {
            camps[i].element.blur();
            camps[i - 1].element.focus();
        }

    });
}


// 8. MOSTRAR O OCULTAR CONTRASENYES

document.getElementById("mostrarPassword").addEventListener("click", function() {

    if (contrasenya.type === "password") {
        contrasenya.type = "text";
        this.textContent = "Ocultar";
    } else {
        contrasenya.type = "password";
        this.textContent = "Mostrar";
    }

});

document.getElementById("mostrarConfirmacio").addEventListener("click", function() {

    if (confirmacio.type === "password") {
        confirmacio.type = "text";
        this.textContent = "Ocultar";
    } else {
        confirmacio.type = "password";
        this.textContent = "Mostrar";
    }

});


// 9. ENVIAR FORMULARI

formulari.addEventListener("submit", function(event) {

    // Evitem que la pàgina es recarregui
    event.preventDefault();

    // Comprovem tots els camps
    let correcte = validarNom() &&
        validarEdat() &&
        validarCodi() &&
        validarEmail() &&
        validarPassword() &&
        validarConfirmacio() &&
        validarPrivacitat();

    if (correcte) {

        // Mostrem un resum de les dades
        resultat.innerHTML =
            "<h3>Registre completat correctament!</h3>" +
            "<p><strong>Nom:</strong> " + nom.value + "</p>" +
            "<p><strong>Edat:</strong> " + edat.value + "</p>" +
            "<p><strong>Codi postal:</strong> " + codiPostal.value + "</p>" +
            "<p><strong>Correu:</strong> " + email.value + "</p>" +
            "<p><strong>Privacitat:</strong> Acceptada</p>";

    } else {
        resultat.textContent = "Revisa els camps que contenen errors.";
    }

});

// 10. ESBORRAR FORMULARI

formulari.addEventListener("reset", function() {

    // Esborrem els missatges d'error
    let errors = document.querySelectorAll("small");

    for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }

    // Esborrem els estils dels camps
    let campsFormulari = formulari.querySelectorAll("input, select");

    for (let i = 0; i < campsFormulari.length; i++) {
        campsFormulari[i].classList.remove("correcte", "incorrecte");
    }

    // Restablim els botons de contrasenya
    contrasenya.type = "password";
    confirmacio.type = "password";

    document.getElementById("mostrarPassword").textContent = "Mostrar";
    document.getElementById("mostrarConfirmacio").textContent = "Mostrar";

    // Esborrem el resultat
    resultat.textContent = "";

});

