const buttons = document.querySelectorAll(".btn");
//passage d'un ongle a l'autre
// On stocke les références vers les contenus de chaque onglet on crre un objet

const tabs = {
    aire: document.getElementById("content-aire"),//aire va vers div aire
    longueur: document.getElementById("content-longueur"),
    temperature: document.getElementById("content-temperature"),
    volume: document.getElementById("content-volume")
};

function switchTab(tabName) {
        //ici on prend toutes les section et on les caches
    //ici on utilise Object.values pour récupérer les éléments de l'objet tabs et on itère dessus pour ajouter la classe hidden à chacune d'elles
    Object.values(tabs).forEach(function(t){t.classList.add("hidden")});
    // selectionne tous les boutons dans le header
    document.querySelectorAll("header button").forEach(function(btn){
        // on retire la classe active-tab de tous les boutons et on ajoute la classe text-gray-600 pour les styliser comme inactifs{
        btn.classList.remove("active-tab");
        btn.classList.add("text-gray-600");
    });
// ici on affiche la section correspondante à l'onglet cliqué
    tabs[tabName].classList.remove("hidden");
// ici on stylise le bouton actif
    const activeBtn = document.getElementById(`tab-${tabName}`);//tab-aire
    activeBtn.classList.add("active-tab");
    activeBtn.classList.remove("text-gray-600");
}
// On attache les gestionnaires d'événements aux boutons des onglets
// Activation des clics sur les boutons des onglets
document.getElementById("tab-aire").onclick = () => switchTab("aire");
document.getElementById("tab-longueur").onclick = () => switchTab("longueur");
document.getElementById("tab-temperature").onclick = () => switchTab("temperature");
document.getElementById("tab-volume").onclick = () => switchTab("volume");


//facteur de conversion


// Aire = m² on convertit tout en m²
const aireUnits = {
    "Acres": 4046.8564224,
    "Mètres carrés": 1,
    "Hectares": 10000,
    "Pieds carrés": 0.092903,
    "Kilomètres carrés": 1000000
};

// Longueur = m on convertit tout en m
const longueurUnits = {
    "Mètres": 1,
    "Centimètres": 0.01,
    "Kilomètres": 1000,
    "Pieds": 0.3048,
    "Pouces": 0.0254
};

// Volume = litres  on convertit tout en litres
const volumeUnits = {
    "Litres": 1,
    "Millilitres": 0.001,
    "Mètres cubes": 1000,
    "Gallons": 3.78541,
    "Pintes": 0.473176
};




// permet de  lire les valeurs entres les unites convertir et afficher le resultat
function convertGeneric(containerId, units, resultId) {
    // containerId : id du conteneur  Récupération des éléments HTML
    const container = document.getElementById(containerId);
    // select recupere les deux menus déroulants
    const selects = container.querySelectorAll("select");
    // input recupere le champ de saisie
    const input = container.querySelector("input");
    // result recupere la zone de résultat
    const result = document.getElementById(resultId);
    // Ici on définit la fonction de mise à jour qui sera appelée à chaque changement d'unité ou de valeur
    function update() {
        // parseFloat convertit la valeur saisie en nombre à virgule flottante, et || 0 permet de gérer les cas où l'entrée n'est pas un nombre valide (comme une chaîne vide), en utilisant 0 comme valeur par défaut.
        const value = parseFloat(input.value) || 0;
        // on récupère les unités sélectionnées dans les menus déroulants
        const from = selects[0].value;// from : unité de départ
        const to = selects[1].value;// to : unité d'arrivée
        // on convertit la valeur d'entrée en unité de base (m², m ou litres) en multipliant par le facteur de conversion de l'unité de départ
        const base = value * units[from];
        // on convertit la valeur de base en unité cible en divisant par le facteur de conversion de l'unité d'arrivée
        const converted = base / units[to];
        // on affiche le résultat dans la zone de résultat en formatant le nombre avec des séparateurs de milliers et en limitant le nombre de décimales à 8
        result.textContent = converted.toLocaleString("fr-FR", {
            maximumFractionDigits: 8
        });
    }
    //
    selects.forEach(function(s){ 
        // on ajoute un écouteur d'événement "change" à chaque menu déroulant pour appeler la fonction update à chaque fois que l'utilisateur change une unité
        s.addEventListener("change", update);
    });
    // on ajoute un écouteur d'événement "input" au champ de saisie pour appeler la fonction update à chaque fois que l'utilisateur modifie la valeur
    input.addEventListener("input", update);  

    update();
}

// Conversion de la température (Celsius, Fahrenheit, Kelvin)

function convertTemperature() {

    const container = document.getElementById("content-temperature");

    const selects = container.querySelectorAll("select");
    const input = container.querySelector("input");
    const result = document.getElementById("temperature-result");

    function update() {

        let value = parseFloat(input.value) || 0;

        const from = selects[0].value;
        const to = selects[1].value;

        // vers Celsius
        if (from === "Fahrenheit") value = (value - 32) * 5/9;
        if (from === "Kelvin") value -= 273.15;

        // vers cible
        let output = value;
        if (to === "Fahrenheit") output = value * 9/5 + 32;
        if (to === "Kelvin") output = value + 273.15;

        result.textContent = output.toLocaleString("fr-FR", {
            maximumFractionDigits: 6
        });
    }

    selects.forEach(function(s){ s.addEventListener("change", update)});
    input.addEventListener("input", update);

    update();
}


// Initialisation des convertisseurs

convertGeneric("content-aire", aireUnits, "aire-result");
convertGeneric("content-longueur", longueurUnits, "longueur-result");
convertGeneric("content-volume", volumeUnits, "volume-result");
convertTemperature();



// retourne l'input visible (onglet actif)
function inputVisible() {

    const sectionVisible = Object.values(tabs)
    // trouve le premier onglet qui n'a pas la classe hidden (celui qui est visible) et le retourne
    .find(function(tab) {
        return !tab.classList.contains("hidden");
    });
    //retourne le champde saisie de l'actif
    return sectionVisible.querySelector("input");
}


// clic sur les boutons
buttons.forEach(function(btn){

    btn.addEventListener("click", function() {

        const input = inputVisible();
        let value = input.value;

        const text = btn.textContent.trim();

        // chiffres
        if (/^[0-9]$/.test(text)) {
            input.value += text;
        }

        // +/- inversion signe
        else if (text === "+/-") {

            input.value = value.startsWith("-")
                ? value.slice(1)
                : "-" + value;
        }

        // suppression (image)
        else if (btn.querySelector("img")) {

            input.value = value.slice(0, -1);
        }

        // point décimal
        if (text === ",") {
            if (!input.value.includes(",")) {
                input.value += ",";
            }
            return;
        }

        // déclenche conversion
        input.dispatchEvent(new Event("input"));

    });

});
