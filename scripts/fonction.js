// ===== ZONES =====
const display_calcul = document.getElementById("display_calcul");
const display_result = document.getElementById("display_result");
const historique_zone = document.getElementById("historique");
const calcul=document.getElementById("calcul")
// Tous les boutons
const buttons = document.querySelectorAll(".btn");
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

// les bouttons
buttons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        //recupere le text ecirt sur le bouton trim permet d'enlever les espaces
        const value = btn.innerText.trim();

        // effacer
        if (value === "C") {
            expression = "";
            update_calcul();
            update_resultat("");
            return;
        }
        //gommer
        if (value === "←") {
            effacer_caractere();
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
            expression += ".";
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
    });
});
