// PART 4 - WEB SOBRE EL RECICLATGE

// Agafem la zona on apareixerà la informació.
var resultat = document.getElementById("resultatReciclatge");

// Botó de paper i cartró
document.getElementById("botoPaper").addEventListener("click", function () {
    resultat.innerHTML =
        "<h3>Contenidor blau</h3>" +
        "<p>Paper i cartró nets, com caixes i diaris.</p>";
});

// Botó d'envasos
document.getElementById("botoEnvasos").addEventListener("click", function () {
    resultat.innerHTML =
        "<h3>Contenidor groc</h3>" +
        "<p>Envasos de plàstic, llaunes i brics.</p>";
});

// Botó de vidre
document.getElementById("botoVidre").addEventListener("click", function () {
    resultat.innerHTML =
        "<h3>Contenidor verd</h3>" +
        "<p>Envasos de vidre, com ampolles i pots.</p>";
});

// Botó de residus orgànics
document.getElementById("botoOrganica").addEventListener("click", function () {
    resultat.innerHTML =
        "<h3>Contenidor marró</h3>" +
        "<p>Restes de menjar i altres residus orgànics.</p>";
});

// Botó de rebuig
document.getElementById("botoRebuig").addEventListener("click", function () {
    resultat.innerHTML =
        "<h3>Contenidor gris</h3>" +
        "<p>Residus que no es poden reciclar en els altres contenidors.</p>";
});