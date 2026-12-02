### LA PORTEE LEXICALE

<strong>Explication:</strong> C'est le fait qu'une variable definie dans un bloc ne soit accessible par les element du meme bloc
<strong>Exemple:</strong>

function saluer() {
    const message = "Salut!";
    console.log(message);
}

console.log(message); -> provoque une erreur car message n'existe que dans le bloc de la fonction

### LA CLOSURE

<strong>Explication:</strong> C'est le fait qu'une fonction retourne une autre fonction et que cette fonction retourner garde en memoire les variables meme apres que la premiere fonction est fini de s'executer
<strong>Exemple:</strong>

function compter() {
    let compteur = 0;
    return () => {
        compteur += 1;
        return compteur
    }
}

### LA DESTRUCTURATION

<strong>Explication:</strong> C'est le fait d'associer des proprietes d'un objet a des variables pour les utiliser plus tard
<strong>Exemple:</strong>

let obj = {nom: "Charles", age: 25, profession: "DevOps"}

const {nom , profession} = obj (une destructuration)

console.log(nom); -> "Charles"
console.log(profession); -> "DevOps"

### LA DECOMPOSITION

<strong>Explication:</strong> C'est le fait de retirer tous le element d'une liste ou objet afin de les copier ou fusionner
<strong>Exemple:</strong>

let myList = [1, 2, 3];
let copie = [...myList, 4, 5, 6];

console.log(myList); -> [1, 2, 3] 
console.log(copie); -> [1, 2, 3, 4, 5, 6]

### L'IMMUTABILITE

<strong>Explication:</strong> C'est le fait qu'un element ne puisse plus se faire modifier
<strong>Exemple:</strong>

let myList = [1, 2, 3];
Object.freeze(myList);

myList.push(4); -> cause une erreur

### MAP & SET

<strong>Explication:</strong> Ce sont des structures de donnee, Map est un dictionnaire (keys, value pair) et Set est une structure de donnee qui empeche d'avoir des doublons
<strong>Exemple:</strong>

let myMap = new Map([[1, "Charles"], [2, "John"], [3, "Alice"]]);
let mySet = new Set([1, 2, 3, 1]);

console.log(myMap.get(2)); -> "John"
console.log(mySet.size); -> 3