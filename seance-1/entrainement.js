import { commandes, plats} from "../donnees/menu.js";

function creerMinuteur() {
    let startTimer = null;

    return {
        demarrer() { startTimer = Date.now()},
        arreter() { 
            if (startTimer === null) return 0;
            const tempsPasse = Math.abs(Date.now() - startTimer)
            startTimer = null;
            return tempsPasse;
        },
    }
}

let chrono = creerMinuteur();
chrono.demarrer();
setTimeout(() => {
    let time = chrono.arreter();
    console.log(time)
}, 3000);

chrono.demarrer();
setTimeout(() => {
    let time = chrono.arreter();
    console.log(time)
}, 10000);

function commandesDuClient(commandes, nom){
    return commandes.filter((val) => val.client === nom);
}

function chiffreAffaires(commandes, plats) {
    return commandes.filter((commande) => commande.statut === "livree").reduce((acc, com) => {
        for(const el of com.lignes) {
            acc += (plats.find((e) => e.id === el.platId).prix * el.quantite);
        }
        return acc;
    }, 0)
}
console.log(commandesDuClient(commandes, "Koffi"))
console.log(chiffreAffaires(commandes, plats))