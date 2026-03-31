// 🧠 Exercice pratique :
// Améliorons le contrat de notre tâche pour notre projet final.
// Reprends l'interface Tache que nous avons créée au Chapitre 3.

// Remplace la propriété estTerminee: boolean par une nouvelle propriété nommée statut. Ce statut doit utiliser un Union Type pour n'accepter que l'un de ces trois textes précis : "A_FAIRE", "EN_COURS", ou "TERMINEE".

// Comment réécrirais-tu l'interface Tache complète avec cette modification ?

interface Tache {
    id: number;
    titre: string;
    statut: "A_FAIRE" | "EN_COURS" | "TERMINE";
}