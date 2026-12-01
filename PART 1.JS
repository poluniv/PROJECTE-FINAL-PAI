
// PART 1: FORMULARI I VALIDACIONS

// SELECCIONEM ELS ELEMENTS DEL FORMULARI

let formulari = document.getElementById("formulari");
let nom = document.getElementById("nom");
let edat = document.getElementById("edat");
let codipostal = document.getElementById("codipostal");
let email = document.getElementById("email");
let email2 = document.getElementById("email2");
let contrasenya = document.getElementById("contrasenya");
let confirmacio = document.getElementById("confirmacio");
let privacitat = document.getElementById("privacitat");
let resultat = document.getElementById("resultat");


// FUNCIO PER MOSTRAR ELS ERRORS

function mostrarerrors(camp, missatge, iderror) {
    document.getElementById(iderror).textContent = missatge;
    camp.style.border = "2px solid red";
}


// FUNCIO PER INDICAR QUE UN CAMP ES CORRECTE

function campcorrecte(camp, iderror) {
    document.getElementById(iderror).textContent = "";
    camp.style.border = "2px solid green";
}


// VALIDAR NOM I COGNOMS

function validarnom() {

    let valor = nom.value.trim();

    if (valor === "") {
        mostrarerrors(nom, "Has d'introduir el nom i cognoms.", "errorNom");
        return false;
    }

    let paraules = valor.split(" ");

    if (paraules.length < 2) {
        mostrarerrors(nom, "Has d'introduir el nom i almenys un cognom.", "errorNom");
        return false;
    }

    // Posem la primera lletra de cada paraula en majuscula

    for (let i = 0; i < paraules.length; i++) {
        if (paraules[i].length > 0) {
            paraules[i] = paraules[i][0].toUpperCase() +
                paraules[i].substring(1).toLowerCase();
        }
    }

    nom.value = paraules.join(" ");

    campcorrecte(nom, "errorNom");
    return true;
}


// VALIDAR EDAT

function validaredat() {

    if (edat.value === "") {
        mostrarerrors(edat, "Has de seleccionar una edat.", "errorEdat");
        return false;
    }

    campcorrecte(edat, "errorEdat");
    return true;
}


// VALIDAR CODI POSTAL

function validarcodi() {

    let valor = codipostal.value;

    if (valor.length !== 5) {
        mostrarerrors(codipostal, "El codi postal ha de tenir 5 digits.", "errorCodi");
        return false;
    }

    for (let i = 0; i < valor.length; i++) {

        if (valor[i] < "0" || valor[i] > "9") {
            mostrarerrors(codipostal, "El codi postal nomes pot tenir numeros.", "errorCodi");
            return false;
        }
    }

    campcorrecte(codipostal, "errorCodi");
    return true;
}


// VALIDAR CORREU ELECTRONIC

function validaremail() {

    let valor = email.value;
    let arrova = valor.indexOf("@");
    let punt = valor.lastIndexOf(".");

    if (arrova < 1 || arrova !== valor.lastIndexOf("@") ||
        punt < arrova + 2 || punt === valor.length - 1) {

        mostrarerrors(email, "Introdueix un correu electronic valid.", "errorEmail");
        return false;
    }

    campcorrecte(email, "errorEmail");
    return true;
}


// VALIDAR CONFIRMACIO DEL CORREU

function validaremail2() {

    if (email2.value === "" || email2.value !== email.value) {
        mostrarerrors(email2, "Els correus electronics no coincideixen.", "errorEmail2");
        return false;
    }

    campcorrecte(email2, "errorEmail2");
    return true;
}


// VALIDAR CONTRASENYA

function validarcontrasenya() {

    let valor = contrasenya.value;
    let majuscula = false;
    let minuscula = false;
    let numeros = 0;
    let especial = false;

    if (valor.length < 8) {
        mostrarerrors(contrasenya, "Ha de tenir almenys 8 caracters.", "errorPassword");
        return false;
    }

    for (let i = 0; i < valor.length; i++) {

        let lletra = valor[i];

        if (lletra >= "A" && lletra <= "Z") {
            majuscula = true;
        }

        if (lletra >= "a" && lletra <= "z") {
            minuscula = true;
        }

        if (lletra >= "0" && lletra <= "9") {
            numeros++;
        }

        if ("!@#$%&?".includes(lletra)) {
            especial = true;
        }
    }

    if (majuscula === false) {
        mostrarerrors(contrasenya, "Necessites una lletra majuscula.", "errorPassword");
        return false;
    }

    if (minuscula === false) {
        mostrarerrors(contrasenya, "Necessites una lletra minuscula.", "errorPassword");
        return false;
    }

    if (numeros < 2) {
        mostrarerrors(contrasenya, "Necessites almenys dos numeros.", "errorPassword");
        return false;
    }

    if (especial === false) {
        mostrarerrors(contrasenya, "Necessites un caracter especial (!@#$%&?).", "errorPassword");
        return false;
    }

    campcorrecte(contrasenya, "errorPassword");
    return true;
}


// VALIDAR CONFIRMACIO DE LA CONTRASENYA

function validarconfirmacio() {

    if (confirmacio.value === "" || confirmacio.value !== contrasenya.value) {
        mostrarerrors(confirmacio, "Les contrasenyes no coincideixen.", "errorConfirmacio");
        return false;
    }

    campcorrecte(confirmacio, "errorConfirmacio");
    return true;
}


// VALIDAR POLITICA DE PRIVACITAT

function validarprivacitat() {

    if (privacitat.checked === false) {
        document.getElementById("errorPrivacitat").textContent =
            "Has d'acceptar la politica de privacitat.";
        return false;
    }

    document.getElementById("errorPrivacitat").textContent = "";
    return true;
}


// VALIDACIO PROGRESSIVA

nom.addEventListener("blur", validarnom);
edat.addEventListener("change", validaredat);
codipostal.addEventListener("blur", validarcodi);
email.addEventListener("blur", validaremail);
email2.addEventListener("blur", validaremail2);
contrasenya.addEventListener("blur", validarcontrasenya);
confirmacio.addEventListener("blur", validarconfirmacio);
privacitat.addEventListener("change", validarprivacitat);


// VALIDAR QUAN ES MODIFIQUEN ELS CAMPS

nom.addEventListener("input", validarnom);
codipostal.addEventListener("input", validarcodi);
email.addEventListener("input", validaremail);
email2.addEventListener("input", validaremail2);
contrasenya.addEventListener("input", validarcontrasenya);
confirmacio.addEventListener("input", validarconfirmacio);


// MOSTRAR I AMAGAR LA CONTRASENYA

let mostrarPassword = document.getElementById("mostrarPassword");

mostrarPassword.addEventListener("click", function() {

    if (contrasenya.type === "password") {
        contrasenya.type = "text";
        mostrarPassword.textContent = "Amagar";
    } else {
        contrasenya.type = "password";
        mostrarPassword.textContent = "Mostrar";
    }
});


// MOSTRAR I AMAGAR LA CONFIRMACIO

let mostrarConfirmacio = document.getElementById("mostrarConfirmacio");

mostrarConfirmacio.addEventListener("click", function() {

    if (confirmacio.type === "password") {
        confirmacio.type = "text";
        mostrarConfirmacio.textContent = "Amagar";
    } else {
        confirmacio.type = "password";
        mostrarConfirmacio.textContent = "Mostrar";
    }
});


// ENVIAR EL FORMULARI

formulari.addEventListener("submit", function(event) {

    event.preventDefault();

    let correcte = true;

    if (!validarnom()) correcte = false;
    if (!validaredat()) correcte = false;
    if (!validarcodi()) correcte = false;
    if (!validaremail()) correcte = false;
    if (!validaremail2()) correcte = false;
    if (!validarcontrasenya()) correcte = false;
    if (!validarconfirmacio()) correcte = false;
    if (!validarprivacitat()) correcte = false;

    if (correcte === true) {

        resultat.textContent =
            "REGISTRE COMPLETAT CORRECTAMENT! " +
            "Nom: " + nom.value +
            " | Edat: " + edat.value +
            " | Codi postal: " + codipostal.value +
            " | Correu: " + email.value;

    } else {

        resultat.textContent = "Revisa els camps que contenen errors.";
    }
});


// ESBORRAR EL FORMULARI

formulari.addEventListener("reset", function() {

    let errors = document.querySelectorAll("small");

    for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }

    let camps = formulari.querySelectorAll("input, select");

    for (let i = 0; i < camps.length; i++) {
        camps[i].style.border = "";
    }

    resultat.textContent = "";

    contrasenya.type = "password";
    confirmacio.type = "password";

    mostrarPassword.textContent = "Mostrar";
    mostrarConfirmacio.textContent = "Mostrar";
});
