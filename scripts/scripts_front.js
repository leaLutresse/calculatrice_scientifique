const moon = document.getElementById("lune");
const sun = document.getElementById("soleil");
const body = document.getElementById("body");

const btn_math = document.getElementById("btn_math");
const btn_autre = document.getElementById("btn_autre");
const btn_retour = document.getElementById("btn_retour");
const btn_clock = document.getElementById("btn_clock");

const btn = document.querySelectorAll(".btn");

const zone = document.getElementById("zone");
const zone_plus = document.getElementById("plus");
const zone_plus_encore = document.getElementById("plus_encore");

const ftn = document.getElementById("fonction");
const historique = document.getElementById("historique");

// const racine = document.getElementById("racine");
const pi = document.getElementById("pi");
const autre = document.getElementById("autre");
const retour=document.getElementById("retour");
const ruler = document.getElementById("ruler");
const clock = document.getElementById("clock");
const square = document.getElementById("square");


console.log()
//la fonction qui permet de verifier s'il s'agit bel et bien du mobile
// function is_mobile() {
//     return window.matchMedia("(max-width: 767px)").matches;
// }
// le mode sombre nuit et clair
// tableau de code tailwind
const activeClasses_lune = [
    "bg-white/90",
    "opacity-100",
    "shadow-[0_6px_12px_rgba(0,0,0,0.25),inset_0_1px_2px_rgba(255,255,255,0.8)]"
];

const activeClasses_soleil = [
    "bg-[#42526c]",
    "opacity-100",
    "shadow-xl/20"
];

const inactiveClasses = [
    "opacity-60",
    "bg-transparent",
    "shadow-none"
];


function setActive_lune(active, inactive) {
    // ... (spread operator), transforme le tableau en plusieurs arguments pour add().
    active.classList.add(...activeClasses_lune);
    active.classList.remove(...inactiveClasses);

    inactive.classList.remove(...activeClasses_soleil);
    inactive.classList.add(...inactiveClasses);

}
function setActive_soleil(active, inactive) {
    // ... (spread operator), transforme le tableau en plusieurs arguments pour add().
    active.classList.add(...activeClasses_soleil);
    active.classList.remove(...inactiveClasses);

    inactive.classList.remove(...activeClasses_lune);
    inactive.classList.add(...inactiveClasses);
}

moon.addEventListener("click", function (){
    setActive_lune(moon, sun);
    body.classList.remove("bg-white","text-[#42526c]");
    body.classList.add("bg-[#42526c]","text-white");
    btn.forEach(function(element){
        element.classList.remove("shadow-[4px_4px_8px_rgba(255,255,255,0.15),-6px_-5px_8px_rgba(0,0,0,0.2)]")
        element.classList.add("shadow-[6px_-6px_8px_rgba(255,255,255,0.15),-6px_5px_8px_rgba(0,0,0,0.2)]")
    })
    //modifier la source des differentes images quand le mode passe au sombre
    // racine.src="./assets/icons/radical_blanc.png";
    pi.src="./assets/icons/pi_blanc.png";
    autre.src="./assets/icons/arrow-left-right_blanc.png";
    retour.src="./assets/icons/arrow-right-left_blanc.png";
    ruler.src="./assets/icons/ruler_blanc.png";
    clock.src="./assets/icons/clock _blanc.png";
    square.src="./assets/icons/square-radical_blanc.png";

    //modifier la couleur du trait
    ftn.classList.remove("border-[#42526c]");
    ftn.classList.add("border-white");
    //modifier le fond de lhistorique
    historique.classList.remove("bg-white","border-[#42526c]");
    historique.classList.add("bg-[#42526c]","border-white");
    
});
sun.addEventListener("click", function (){
    setActive_soleil(sun, moon),
    body.classList.add("bg-white","text-[#42526c]")
    body.classList.remove("bg-[#42526c]","text-white")
    btn.forEach(function(element){
        element.classList.remove("shadow-[6px_-6px_8px_rgba(255,255,255,0.15),-6px_5px_8px_rgba(0,0,0,0.2)]")
        element.classList.add("shadow-[4px_4px_8px_rgba(255,255,255,0.15),-6px_-5px_8px_rgba(0,0,0,0.2)]")
        
    })
    // racine.src="./assets/icons/radical.png";
    pi.src="./assets/icons/pi.png";
    autre.src="./assets/icons/arrow-left-right.png";
    ruler.src="./assets/icons/ruler.png";
    clock.src="./assets/icons/clock.png";
    square.src="./assets/icons/square-radical.png";

    //modifier la couleur du trait
    ftn.classList.remove("border-white");
    ftn.classList.add("border-[#42526c]");

    //modifier le fond de lhistorique
    historique.classList.add("bg-white","border-[#42526c]");
    historique.classList.remove("bg-[#42526c]","border-white");
    
});

// if (is_mobile()) {
    //au niveau du bouton math
    btn_math.addEventListener("click", function() {

        //si la zone est cache il faut l'afficher
        if (zone.classList.contains("hidden")) {
            zone.classList.remove("hidden")

            setTimeout(() => {
                zone.classList.remove("opacity-0", "translate-y-4");
                zone.classList.add("opacity-100", "translate-y-0");
            }, );

            btn.forEach(function(element) {
                
                element.classList.remove("h-15");
                element.classList.add("h-8");
            });
            ftn.classList.remove("mb-10");
            ftn.classList.add("mb-5")

        } else {//une fois la zone visible il faut cacher
            
                // animation uniquement
            zone.classList.remove("opacity-100", "translate-y-0");
            zone.classList.add("opacity-0", "translate-y-4");

            //  attendre la fin de l’animation
            setTimeout(() => {
                zone.classList.add("hidden");

                //  MAINTENANT seulement on change les tailles
                btn.forEach(function(element) {
                    element.classList.add("h-15");
                    element.classList.remove("h-8");
                });

                ftn.classList.add("mb-10");
                ftn.classList.remove("mb-5");

                // reset contenu
                zone_plus.classList.remove("hidden");
                zone_plus_encore.classList.add("hidden");

            }, 100); // même durée que Tailwind
        }

    });


    // changer le contenu des bouttons de math
    btn_autre.addEventListener("click", () => {
        zone_plus.classList.add("hidden");
        zone_plus_encore.classList.remove("hidden");
    });

    btn_retour.addEventListener("click", () => {
        zone_plus_encore.classList.add("hidden");
        zone_plus.classList.remove("hidden");
    });

    // au niveau de l'historique
    btn_clock.addEventListener("click", function(){
        // si desktop → on ne fait RIEN
        if (window.matchMedia("(min-width: 768px)").matches) {
            return;
        }
        if (historique.classList.contains("hidden")) {
            // ===== OUVERTURE =====
            historique.classList.remove("hidden");

            // laisser le temps au navigateur d’appliquer display:block
            requestAnimationFrame(() => {
                historique.classList.remove("opacity-0", "-translate-x-2");
                historique.classList.add("opacity-100", "translate-x-0");
            });
        } else {
        // ===== FERMETURE =====
            historique.classList.remove("opacity-100", "translate-x-0");
            historique.classList.add("opacity-0", "-translate-x-2");

            // attendre la fin de l’animation AVANT hidden
            setTimeout(() => {
                historique.classList.add("hidden");
            }, 300); // même durée que Tailwind
        }
    })
// }
//animation des bouttons
btn.forEach(function(button) {
    button.addEventListener("click", () => {
        button.classList.add("scale-90");
        setTimeout(function() {
            button.classList.remove("scale-90");
        }, 100);
    });
});
