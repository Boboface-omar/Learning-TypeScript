// Chapitre 3 : Les Contrats (Interfaces et Objets Typés)
// 🎯 Objectif du chapitre : Créer tes propres types pour définir la structure exacte d'un objet.

// 📘 Explications simples :
// Jusqu'ici, nous avons rangé des éléments simples (comme du texte) dans un tableau. Mais dans la vraie vie, une tâche sur un tableau de bord, ce n'est pas juste du texte. C'est une entité complexe : elle possède un numéro d'identification, un titre, et un statut (terminée ou non). En JavaScript, cela se représente avec un objet {}.

// Le Pourquoi : En JavaScript classique, un objet est comme un sac à dos fourre-tout. Tu peux y mettre un "titre", oublier de mettre un "statut", ou ajouter une "couleur" par erreur sans que le code ne s'en plaigne... jusqu'à ce que l'application plante chez l'utilisateur car elle cherchait une donnée manquante.

// En TypeScript, nous allons créer un contrat (ou un moule). Ce contrat s'appelle une interface. Il définit à l'avance la forme exacte que doit avoir notre objet. Si l'objet que tu essaies de créer ne respecte pas le contrat (il manque une info, ou le type d'une info est mauvais), TypeScript le soulignera en rouge immédiatement.

// 💻 Exemples de code modernes :
// Imaginons que nous voulions modéliser le profil d'un utilisateur :

// 1. On crée le contrat (la définition du type)
interface Utilisateur {
  nom: string;
  age: number;
}

// 2. On utilise ce contrat pour typer notre variable
let premierUser: Utilisateur = {
  nom: "Alex",
  age: 28
};

// ❌ Si j'avais oublié la propriété "age", ou si j'avais mis age: "vingt-huit", 
// TypeScript m'aurait affiché une erreur avant même d'exécuter le code.