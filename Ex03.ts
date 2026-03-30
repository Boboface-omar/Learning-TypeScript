// 🧠 Exercice pratique :
// Pour notre mini-dashboard, nous avons besoin de définir formellement ce qu'est une tâche.

// Crée une interface nommée Tache. Elle doit exiger trois propriétés : un id (nombre), un titre (texte), et estTerminee (vrai ou faux).

// Ensuite, déclare une variable nommée maPremiereTache en utilisant cette nouvelle interface, et assigne-lui un objet contenant les valeurs de ton choix.

// Comment écrirais-tu ce contrat et cette variable ?

interface Tache {
    id: number;
    titre: string;
    estTerminee: boolean;
}

let maPremiereTache: Tache = {
    id: 5,
    titre: "Sport",
    estTerminee: true

};

console.log(maPremiereTache);