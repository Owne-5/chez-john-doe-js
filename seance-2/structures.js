// Séance 2 – Atelier 3 : Map et Set.
//   node seance-2/structures.js

import { plats, commandes } from "../donnees/menu.js";
import { verifier, bilan } from "../outils/verifier.js";

// ---------- Étape 1 : Map ----------

// 1. Une Map id → plat
function indexerParId(liste) {
  let stock = new Map();
  for (let plat of liste) {
    stock.set(plat.id, plat);
  }
  return stock;
}

// 2. Une Map nom du client → nombre de commandes
function commandesParClient(liste) {
  const stock = new Map();
  for (const commande of liste) {
    const client = commande.client;
    stock.set(client, (stock.get(client) || 0) + 1);
  }
  return stock;
}

// 3. Une NOUVELLE Map où le stock du plat a diminué ; erreur "Stock insuffisant" si négatif
function retirerDuStock(stock, platId, quantite) {
  const disponible = stock.get(platId);
  if (disponible === undefined || disponible - quantite < 0) {
    return "Erreur : Stock insuffisant";
  }
  const nouveauStock = new Map(stock);
  nouveauStock.set(platId, disponible - quantite);
  return nouveauStock;
}

// ---------- Étape 2 : Set ----------

// 4. Le Set des noms de clients
function clientsUniques(liste) {
  return new Set(liste.map((commande) => commande.client));
}

// 5. Le Set des platId commandés au moins une fois
function platsCommandes(liste) {
  const stock = new Set();
  for (const commande of liste) {
    for (const ligne of commande.lignes) {
      stock.add(ligne.platId);
    }
  }
  return stock;
}

// 6. Les NOMS des plats qui ne sont dans aucune commande
function platsJamaisCommandes(carte, liste) {
  const setCommande1 = new Set(carte.map((e) => e.id));
  const setCommande2 = new Set();

  for (const commande of liste) {
    for (const ligne of commande.lignes) {
      setCommande2.add(ligne.platId);
    }
  }

  const jamaisCommandes = setCommande1.difference(setCommande2);

  return carte
    .filter((el) => jamaisCommandes.has(el.id))
    .map((el) => el.nom);
}

// ---------- Vérifications : ne pas modifier ----------se
const essayer = (fn) => {
  try {
    return fn();
  } catch (e) {
    return `Erreur : ${e.message}`;
  }
};
console.log("\nÉtape 1");
const index = essayer(() => indexerParId(plats));
verifier("1. indexerParId est une Map", index instanceof Map, true);
verifier("1. index.get('P03')", index?.get?.("P03")?.nom, "Kedjenou de poulet");
verifier("1. 12 plats indexés", index?.size, 12);
const parClient = essayer(() => commandesParClient(commandes));
verifier(
  "2. commandesParClient",
  parClient instanceof Map ? Object.fromEntries(parClient) : parClient,
  { Koffi: 2, Mariam: 2, Aya: 1, Ibrahim: 1 },
);
const stock = new Map([
  ["P01", 5],
  ["B01", 2],
]);
const nouveauStock = essayer(() => retirerDuStock(stock, "P01", 3));
verifier("3. retirerDuStock : il reste 2 Garba", nouveauStock?.get?.("P01"), 2);
verifier("3. le stock d'origine n'a pas changé", stock.get("P01"), 5);
verifier(
  "3. stock insuffisant",
  essayer(() => retirerDuStock(stock, "B01", 3)),
  "Erreur : Stock insuffisant",
);
console.log("\nÉtape 2");
const clients = essayer(() => clientsUniques(commandes));
verifier("4. clientsUniques est un Set", clients instanceof Set, true);
verifier("4. 4 clients différents", clients?.size, 4);
verifier(
  "5. platsCommandes : 11 plats différents",
  essayer(() => platsCommandes(commandes))?.size,
  11,
);
verifier(
  "6. platsJamaisCommandes",
  essayer(() => platsJamaisCommandes(plats, commandes)),
  ["Foutou sauce graine"],
);
bilan();
