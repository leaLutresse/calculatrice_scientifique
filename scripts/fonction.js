// ===== ZONES =====
const display_calcul = document.getElementById("display_calcul");
const display_result = document.getElementById("display_result");
const historique_zone = document.getElementById("historique");
const calcul=document.getElementById("calcul")
// Tous les boutons
const buttons = document.querySelectorAll(".btn");
const buttons1 = document.querySelectorAll(".btn1");
const mode = document.getElementById("mode");
//Stockage de l’expression entreer au clavier
let expression = "";

// affichage de l'expression
function update_calcul() {
    display_calcul.value =expression || "0" ;
}
//affichage du resultat
function update_resultat(value) {
    display_result.value = value;
}
//effacer un caractere
function effacer_caractere(){
    if (expression.length>0) {
        // slice(début, fin)//retire  1 eleement a chaque fois
        expression=expression.slice(0,-1);
        update_calcul();
    }
    
}
function add_history(expr, res) {
    // cree un bloc vide
    const item = document.createElement("div");
    item.className = "mb-2 text-right text-sm opacity-80";
    item.innerHTML = `
        <div>${expr}</div>
        <div class="font-semibold text-red-500">${res}</div>
        <hr class="my-1 opacity-30">
    `;
    // Le calcul le plus récent apparaît en haut
    historique_zone.querySelector(".flex-1").prepend(item);
}
//factoriel
function factoriel(n) {
    if (n < 0 || !Number.isInteger(n)) {
        return "erreur chiffre";
    }
    let result=1
    for (let index = 1; index <= n; index++) {
        result *=index;
        
    }
    return result;
}
 
// convertir certains operateurs
function convertisseur_symbole(expr) {
    return expr
        .replace(/X/g, "*")
        .replace(/%/g, "/100");
        // .replace(/h/g, "/100");
        // .replace(//)
}
// le boutton effacer
buttons1.forEach(function(btn) {
    btn.addEventListener("click", function() {
        //gommerè_
       if (btn.id === "gomme") {
            effacer_caractere();
            return;
        }
    });
});

let Deg = true; // Par défaut en degrés
// Fonction pour convertir en radians si on est en degrés
function toRadians(value) {
    return Deg ? (value * Math.PI) / 180 : value;
}
function toDegrees(value) {
    return Deg ? value * 180 / Math.PI : value;
}

// les bouttons
buttons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        //recupere le text ecirt sur le bouton trim permet d'enlever les espaces ←, 1, + 
        const value = btn.innerText.trim();

        // effacer
        if (value === "C") {
            expression = "";
            update_calcul();
            update_resultat("");
            return;
        }
        


        //egalite
        if (value === "=") {
            try {
                const symbole= 
                convertisseur_symbole(expression);
                const result = Function(`return ${symbole}`)();

                update_resultat(result);
                add_history(expression, result);
                //continuer avec le résultat
                expression = result.toString();
            } catch {
                update_resultat("Erreur revoir vos calculs");
            }
            return;
        }

        // pourcentage
        if (value === "%") {
            expression += "%";
            update_calcul();
            return;
        }
        // factoriel
        if (value === "x!") {
            //recupere espression entrer au clavier
            const n= Number(expression);
            if (isNaN(n)) {
                update_resultat("Erreur");
                return;
            }
  
            const exprAffiche = `${n}!`;
            const result = factoriel(n);

            //afficher l'expression
            expression = exprAffiche;
            update_calcul();

            update_resultat(result);
            add_history(exprAffiche, result);
            expression = result.toString();
            return;
        }

        // plus ou moins
        if (value === "±") {
            if (expression) {
                //si l'espression commence par moin
                expression = expression.startsWith("-")
                    ? expression.slice(1)//enleve le moin
                    : "-" + expression;
                update_calcul();
            }
            return;
        }

        // decimal
        if (value === ".") {
            if(!expression.includes(".")) {
                expression += ".";
            }
            
            update_calcul();
            return;
        }
        // if (value === "√") {
        //     expression += "√(";
        //     update_calcul();
        //     return;
        // }

        // operateurs
        if (["+", "-", "X", "/"].includes(value)) {
            expression += ` ${value} `;
            update_calcul();
            return;
        }

        // 
        // verifie si value est un nombre
        if (!isNaN(value)) {
            expression += value;
            update_calcul();
        }

        
        //valeur absolue
        if (value === "|x|") {
            if (expression === "") return;

            const exprAvant = expression; 
            if (isNaN(exprAvant)) {
                update_resultat("Erreur");
                return;
            } 
            const exprAffiche = `|${exprAvant}|`;

            const result = Math.abs(exprAvant);

            //afficher l'expression
            expression = exprAffiche;
            update_calcul();

            // afficher le résultat
            update_resultat(result);

            // historique
            add_history(exprAffiche, result);

            //permettre de continuer avec le résultat
            expression = result.toString();
            return;
        }
        //inverse
        if (value === "1/x") {
            if (expression === "") return;

            const exprAvant = Number(expression);
            if (isNaN(exprAvant)) {
                update_resultat("Erreur");
                return;
            }

            if (exprAvant=== 0) {
                update_resultat("Division par 0");
                return;
            }

            const exprAffiche = `1/${expression}`;
            const result = 1 / exprAvant;

            // afficher l'expression
            expression = exprAffiche;
            update_calcul();

            // afficher le résultat
            update_resultat(result);

            // historique
            add_history(exprAffiche, result);

            // continuer avec le résultat
            expression = result.toString();
            return;
        }

        //x eleve au carre
        if (btn.id==="x2") {
            if (expression === "") {
                return;
            }
            const exprAvant = Number(expression);
            if (isNaN(exprAvant)) {
                update_resultat("Erreur");
                return;
            }
            const exprAffiche = `${exprAvant}^2`;
            const result = exprAvant *exprAvant;

            // afficher l'expression
            expression = exprAffiche;
            update_calcul();

            // afficher le résultat
            update_resultat(result);

            // historique
            add_history(exprAffiche, result);

            // continuer avec le résultat
            expression = result.toString();
        }
        //x eleve au carre
        if (btn.id ==="xn") {
            if (expression === "") {
                return;
            }
            const exprAvant = Number(expression);
            if (isNaN(exprAvant)) {
                update_resultat("Erreur");
                return;
            }
            const n=prompt("Entrer la valeur de n");
            if (isNaN(n)) {
                update_resultat("Erreur");
                return;
            }
            const exprAffiche = `${exprAvant}^${n}`;
            const result = Math.pow(exprAvant, n);

            // afficher l'expression
            expression = exprAffiche;
            update_calcul();

            // afficher le résultat
            update_resultat(result);

            // historique
            add_history(exprAffiche, result);

            // continuer avec le résultat
            expression = result.toString();
        }
        //2 fois x
        if (btn.id ==="2x") {
            if (expression === "") {
                return;
            }
            const exprAvant = Number(expression);
            if (isNaN(exprAvant)) {
                update_resultat("Erreur");
                return;
            }
            
            const exprAffiche = `2^${exprAvant}`;
            const result = 2*exprAvant;

            // afficher l'expression
            expression = exprAffiche;
            update_calcul();

            // afficher le résultat
            update_resultat(result);

            // historique
            add_history(exprAffiche, result);

            // continuer avec le résultat
            expression = result.toString();
        }

        //logarithme
        if (value === "ln") {
            if (expression === "") {
                return;
            }
            const exprAvant= Number(expression);
            if (isNaN(exprAvant) || exprAvant <=0) {
                update_resultat("erreur (x > 0)");
                return;
            }
            const exprAffiche = `ln(${expression})`;
            const result = Math.log(exprAvant);

            // afficher l'expression
            expression = exprAffiche;
            update_calcul();

            // afficher le résultat
            update_resultat(result);

            // historique
            add_history(exprAffiche, result);

            // continuer avec le résultat
            expression = result.toString();
            return;

        }
        //pi 
        if (value === "π") {
            const exprAvant = Math.PI.toString();
            const exprAffiche='π'
            //affichage
            expression = exprAffiche
            update_calcul();
            //calcul
            const result= exprAvant
            update_resultat(result);
            // historique
            add_history(exprAffiche, result);

            expression = result.toString();

            return;
        }
        // logarithme
        if (value === "log") {
            if (expression === "") {
                return;
            }
            const exprAvant= Number(expression);
            if (isNaN(exprAvant) || exprAvant <=0) {
                update_resultat("erreur (x > 0)");
                return;
            }
            const exprAffiche = `log(${expression})`;
            const result = Math.log10(exprAvant);

            // afficher l'expression
            expression = exprAffiche;
            update_calcul();

            // afficher le résultat
            update_resultat(result);

            // historique
            add_history(exprAffiche, result);

            // continuer avec le résultat
            expression = result.toString();
            return;

        }
        // exponenetiel
        if (value === "e") {
            const exprAvant = Math.E.toString();
            const exprAffiche='e'
            //affichage
            expression = exprAffiche
            update_calcul();
            //calcul
            const result= exprAvant
            update_resultat(result);
            
            expression = result.toString();

            return;
        }
        //exponentiel de x
        if (value === "eˣ") {
            if (expression === `e<sup>x</sup>`) return;

            const exprAvant= Number(expression);
            if (isNaN(exprAvant)) {
                update_resultat("Erreur");
                return;
            }

            const exprAffiche = `e<sup>${exprAvant}</sup>`;
            const result = Math.exp(exprAvant);

            // afficher l'expression
            expression = exprAffiche;
            update_calcul();

            // afficher le résultat
            update_resultat(result);

            // historique
            add_history(exprAffiche, result);

            // continuer avec le résultat
            expression = result.toString();
            return;
        }
       




        if (value === "√") {
            if (expression === "") return;

            const exprAvant = expression;  
            const exprAffiche = `√(${exprAvant})`;

            const result = Math.sqrt(Number(exprAvant));

            //afficher l'expression
            expression = exprAffiche;
            update_calcul();

            // afficher le résultat
            update_resultat(result);

            // historique
            add_history(exprAffiche, result);

            //permettre de continuer avec le résultat
            expression = result.toString();
            return;
        }
        //canine cubique
        if (value === "∛") {
            //verifie que la zone de calcul est vide
            if (expression === "") return;
            const exprAvant = expression;  
            const exprAffiche = `∛(${exprAvant})`;
            //ici je transforme  le texte en nombre je calcule la racine cubique
            const result = Math.cbrt(Number(exprAvant));
            //affichage
            expression = exprAffiche;
            update_calcul();
            //resultat
            update_resultat(result);
            add_history(exprAffiche, result);
                
            expression = result.toString();
            
            return;
        }
        // racine nieme
        
        if (value === "ⁿ√x") {
            
            const n = Number( prompt("Entrer la valeur de n"));

            if (!Number.isInteger(n) || isNaN(n)) {
                update_resultat("Erreur");
                return;
            }
            //verifie que la zone de calcul est vide
            if (expression === "") return;

            const exprAvant = expression;  
            const exprAffiche = `${n}√(${expression})`;
            
            const result = Math.pow(Number(exprAvant), 1 / Number(n));
            expression = exprAffiche;
            update_calcul();

            update_resultat(result);
            add_history(exprAffiche , result);
            //continuer avec l'expression
            expression = result.toString();
                
            return;
        }

        //combinaison
        if (value === "Cₙᵏ") {
            
            const n = Number(prompt("Entrer la valeur de n"));
            const k = Number(prompt("Entrer la valeur de k"));

            if (!Number.isInteger(n) || isNaN(n)) {
                update_resultat("Erreur type1");
                return;
            }
            if (!Number.isInteger(k) || isNaN(k)) {
                update_resultat("Erreur type1");
                return;
            }
            if (k > n || n < 0 || k < 0) {
                update_resultat("erreur type2");
                return;
            }

            try {
               
                const exprAffiche = `C(${n},${k})`;

                const result = factoriel(n)/(factoriel(k)*factoriel(n-k));
                expression = exprAffiche;
                update_calcul();

                console.log(result);
                update_resultat(result);
                add_history(`C<sub>${n}</sub>,<sup>${k}</sup>`, result);
                
                expression = result.toString();
    
            } catch {
                update_resultat("Erreur final");
            }
            return;
        }

        //arrangement
        if (value === "Aₙᵏ") {
            //verifie que la zone de calcul est vide
            if (expression === "") return;
            const n = Number(prompt("Entrer la valeur de n"));
            const k = Number(prompt("Entrer la valeur de k"));

            if (!Number.isInteger(n) || isNaN(n)) {
                update_resultat("Erreur type1");
                return;
            }
            if (!Number.isInteger(k) || isNaN(k)) {
                update_resultat("Erreur type1");
                return;
            }
            if (k > n || n < 0 || k < 0) {
                update_resultat("erreur type2");
                return;
            }

            try {
                const exprAffiche = `A(${n},${k})`;
                const result = factoriel(n)/(factoriel(n)-factoriel(k));

                expression = exprAffiche;
                update_calcul();

                console.log(result)
                update_resultat(result);
                add_history(`A<sub>${n}</sub>,<sup>${k}</sup>`, result);
                expression = result.toString();
               
            } catch {
                update_resultat("Erreur final");
            }
            return;
        }
        
        if (value === "Rad") {
            
            if (Deg) {
            mode.textContent = "RAD";
            Deg = false;
            } else {
                mode.textContent = "DEG";
                Deg = true;
            }
        }

        // SIN
        if (value === "sin") {
            //verifie que la zone de calcul est vide
            if (expression === "") return;
            const exprAvant = expression;  
            const exprAffiche = `sin(${exprAvant})`;
            //ici je transforme  le texte en nombre je calcule la racine cubique
            const result = Math.sin((Number(exprAvant)));
            //affichage
            expression = exprAffiche;
            update_calcul();
            //resultat
            update_resultat(result);
            add_history(exprAffiche, result);
                
            expression = result.toString();
            
            return;
        }

        // COS
        if (value === "cos") {
            //verifie que la zone de calcul est vide
            if (expression === "") return;
            const exprAvant = expression;  
            const exprAffiche = `cos(${exprAvant})`;
            //ici je transforme  le texte en nombre je calcule la racine cubique
            const result = Math.cos((Number(exprAvant)));
            //affichage
            expression = exprAffiche;
            update_calcul();
            //resultat
            update_resultat(result);
            add_history(exprAffiche, result);
                
            expression = result.toString();
            
            return;
        }

        // TAN
        if (value === "tan") {
            //verifie que la zone de calcul est vide
            if (expression === "") return;
            const exprAvant = Number(expression);  
            

            let rad = toRadians(exprAvant);

            // Vérifie si tan(x) est indéfini
            if (Math.abs(Math.cos(rad)) < 1e-10) { // cos(x) proche de 0
                update_resultat("Non défini");
                add_history(`tan(${expression})`, "Non défini");
                expression = "";
                update_calcul();
                return;
            }
            const exprAffiche = `tan(${exprAvant})`;
            //ici je transforme  le texte en nombre je calcule la racine cubique
            const result = Math.tan(rad);
            //affichage
            expression = exprAffiche;
            update_calcul();
            //resultat
            update_resultat(result);
            add_history(exprAffiche, result);
                
            expression = result.toString();
            
            return;
        }
        //sin-1
        if (value === "sin⁻¹") {
            if (expression === "") return;

            const exprAvant = Number(expression);

            if (isNaN(exprAvant) || exprAvant < -1 || exprAvant > 1) {
                update_resultat("Non défini");
                return;
            }

            const exprAffiche = `sin⁻¹(${expression})`;
            const result = toDegrees(Math.asin(exprAvant));

            expression = exprAffiche;
            update_calcul();
            update_resultat(result);
            add_history(exprAffiche, result);

            expression = result.toString();
            return;
        }
        //cos-1
        if (value === "cos⁻¹") {
            if (expression === "") return;

            const exprAvant = Number(expression);

            if (isNaN(exprAvant) || exprAvant < -1 || exprAvant > 1) {
                update_resultat("Non défini");
                return;
            }

            const exprAffiche = `cos⁻¹(${expression})`;
            const result = toDegrees(Math.acos(exprAvant));

            expression = exprAffiche;
            update_calcul();
            update_resultat(result);
            add_history(exprAffiche, result);

            expression = result.toString();
            return;
        }
        //tan-1
        if (value === "tan⁻¹") {
            if (expression === "") return;

            const exprAvant = Number(expression);

            if (isNaN(exprAvant) || exprAvant < -1 || exprAvant > 1) {
                update_resultat("Non défini");
                return;
            }

            const exprAffiche = `tan⁻¹(${expression})`;
            const result = toDegrees(Math.atan(exprAvant));

            expression = exprAffiche;
            update_calcul();
            update_resultat(result);
            add_history(exprAffiche, result);

            expression = result.toString();
            return;
        }

    });
});





