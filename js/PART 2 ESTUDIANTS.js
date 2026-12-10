// JO

/*
  Treballa amb la variable global obj, que conté un array d'objectes amb els
  accidents carregats. No modifiquis el contingut de js/script.js.

  Després de completar una funció, crea l'esdeveniment corresponent sobre
  l'enllaç del menú. Aquesta connexió també forma part de l'exercici.
*/


/* PART 2 - ANALISI D'ACCIDENTS DE BARCELONA */

// Exercici 2.1
// Mostra el nombre total d'accidents

function exercici01() {
    const resultats = document.getElementById("resultats");
    resultats.innerHTML = "";

    if (obj.length === 0) {
        resultats.textContent = "Carrega primer el fitxer CSV.";
        return;
    }

    const titol = document.createElement("h3");
    titol.textContent = "Nombre total d'accidents";

    const text = document.createElement("p");
    text.textContent = "Total d'accidents: " + obj.length;

    resultats.appendChild(titol);
    resultats.appendChild(text);
}


// Exercici 2.2
// Calcula quin dia de la setmana hi ha mes accidents

function exercici02() {
    const resultats = document.getElementById("resultats");
    resultats.innerHTML = "";

    if (obj.length === 0) {
        resultats.textContent = "Carrega primer el fitxer CSV.";
        return;
    }

    let dies = {};

    // Comptem els accidents de cada dia
    for (let i = 0; i < obj.length; i++) {
        let dia = obj[i].diaSet;

        if (dies[dia] === undefined) {
            dies[dia] = 1;
        } else {
            dies[dia]++;
        }
    }

    // Busquem el dia amb mes accidents
    let diaMajor = "";
    let totalMajor = 0;

    for (let dia in dies) {
        if (dies[dia] > totalMajor) {
            totalMajor = dies[dia];
            diaMajor = dia;
        }
    }

    const titol = document.createElement("h3");
    titol.textContent = "Dia amb mes accidents";

    const text = document.createElement("p");
    text.textContent = diaMajor + ": " + totalMajor + " accidents";

    resultats.appendChild(titol);
    resultats.appendChild(text);
}


// Exercici 2.3
// Mostra els accidents de cada districte

function exercici03() {
    const resultats = document.getElementById("resultats");
    resultats.innerHTML = "";

    if (obj.length === 0) {
        resultats.textContent = "Carrega primer el fitxer CSV.";
        return;
    }

    let districtes = {};

    // Comptem els accidents per codi de districte
    for (let i = 0; i < obj.length; i++) {
        let codi = obj[i].nDist;

        if (districtes[codi] === undefined) {
            districtes[codi] = 1;
        } else {
            districtes[codi]++;
        }
    }

    const titol = document.createElement("h3");
    titol.textContent = "Accidents per districte";

    const llista = document.createElement("ul");
    llista.className = "llista-districtes";

    // Creem una llista HTML
    for (let codi in districtes) {
        let nom = "";

        for (let i = 0; i < obj.length; i++) {
            if (obj[i].nDist == codi) {
                nom = obj[i].districte;
                break;
            }
        }

        if (codi == -1) {
            nom = "Districte desconegut";
        }

        const element = document.createElement("li");
        element.textContent = nom + ": " + districtes[codi];

        llista.appendChild(element);
    }

    resultats.appendChild(titol);
    resultats.appendChild(llista);
}


// Exercici 2.4
// Mostra els accidents del districte seleccionat

function exercici04() {
    const resultats = document.getElementById("resultats");

    // Creem el selector del professor
    creaFormulari();

    const selector = document.getElementById("districtes");

    if (selector === null) {
        return;
    }

    selector.addEventListener("change", function() {
        let seleccionat = selector.value;
        let total = 0;

        // Comptem els accidents del districte escollit
        for (let i = 0; i < obj.length; i++) {
            if (obj[i].districte === seleccionat) {
                total++;
            }
        }

        let text = document.getElementById("totalDistricte");

        if (text === null) {
            text = document.createElement("p");
            text.id = "totalDistricte";
            resultats.appendChild(text);
        }

        text.textContent = "Accidents del districte: " + total;
    });

    // Mostrem el resultat inicial del selector
    selector.dispatchEvent(new Event("change"));
}


// Connectem els exercicis amb el menu

document.getElementById("exer01").addEventListener("click", function(event) {
    event.preventDefault();
    exercici01();
});

document.getElementById("exer02").addEventListener("click", function(event) {
    event.preventDefault();
    exercici02();
});

document.getElementById("exer03").addEventListener("click", function(event) {
    event.preventDefault();
    exercici03();
});

document.getElementById("exer04").addEventListener("click", function(event) {
    event.preventDefault();
    exercici04();
});
