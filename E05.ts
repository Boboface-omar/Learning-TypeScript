// Chapitre 5 : La Flexibilité (Les Union Types)
// 🎯 Objectif : Apprendre à donner plusieurs choix possibles à un type.

// 📘 Explications simples :
// Parfois, la vraie vie n'est pas toute blanche ou toute noire. Dans notre interface Tache, nous avons mis estTerminee: boolean (vrai ou faux). Mais dans un vrai Dashboard professionnel, une tâche passe souvent par plusieurs étapes : elle peut être "À faire", "En cours", ou "Terminée". Un simple vrai/faux ne suffit plus.

// En TypeScript, on utilise la barre verticale | (qu'on appelle Union Type) pour dire "C'est soit ça, SOIT ça". C'est comme un menu au restaurant : tu dois choisir une option parmi celles proposées, rien d'autre.

// 💻 Exemple :
// Imaginons une variable pour la taille d'un t-shirt :

// La taille ne peut être QUE l'un de ces trois textes exacts.
let tailleTshirt: "S" | "M" | "L";

tailleTshirt = "M"; // ✅ Valide
// tailleTshirt = "XL"; // ❌ Erreur TypeScript : "XL" n'est pas dans le menu autorisé !

let union: string | number;
union = 22;

// union = true; // ❌ Erreur TypeScript : Pas de booleen dans les options predefinies