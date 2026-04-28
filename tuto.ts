// - Any Type : Peut recevoir tout les types de variables.
let useAny: any;
useAny = 22;
useAny = "bobo";
useAny = true;

// - tsc nomDuFicher : Permet de compiler le code en Javascript.

// - Parametre par defaut dans une fonction

function saluerUser(nom: string, age: number = 23) {
    console.log(`Salut ${nom}, vous avez ${age} ans`);
}

saluerUser("Oumar");