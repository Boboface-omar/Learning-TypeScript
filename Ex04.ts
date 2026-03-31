// 🧠 Exercice pratique :
// Pour notre Dashboard, nous voulons automatiser la création de tâches pour ne pas avoir à réécrire la structure manuellement à chaque fois.

// Nous allons créer une fonction creerTache. Cette fonction doit :

// Prendre deux paramètres en entrée : un id et un titre.

// Renvoyer en sortie un objet qui respecte scrupuleusement ton interface Tache (astuce : pour une nouvelle tâche, la propriété estTerminee sera toujours false par défaut).

// Comment écrirais-tu cette fonction en précisant les types des paramètres et le type de retour ?
interface Tache {
    id: number;
    titre: string;
    estTerminee: boolean;
}

function creerTache(id: number, titre: string) : Tache {
    return {
        id: 1,
        titre: "TACHE01",
        estTerminee: false
    }
}
