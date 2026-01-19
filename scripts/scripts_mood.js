const moon = document.getElementById("lune");
const sun = document.getElementById("soleil");
const body = document.getElementById("body")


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
    setActive_lune(moon, sun)
    body.classList.remove("bg-white")
    body.classList.add("bg-[#42526c]")
    
});
sun.addEventListener("click", function (){
    setActive_soleil(sun, moon),
    body.classList.add("bg-white")
    body.classList.remove("bg-[#42526c]")
});