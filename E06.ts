// Chapitre 6 : L'Architecture (Classes et POO)
// 🎯 Objectif du chapitre : Apprendre à regrouper les données et les actions au même endroit grâce aux classes.

// 💻 Exemples de code modernes :
// Voici comment on crée un plan d'architecte en TypeScript pour gérer un utilisateur :

class ProfilUtilisateur {
  // 1. Les données (qu'on appelle "propriétés")
  nom: string;

  // 2. Le constructeur : c'est la fonction qui s'exécute automatiquement 
  // QUAND on construit une nouvelle maison (l'objet) à partir de ce plan.
  constructor(nomDonne: string) {
    this.nom = nomDonne; // "this" veut dire "ce plan spécifique"
  }

  // 3. Les actions (qu'on appelle "méthodes")
  direBonjour(): void { // void signifie que la fonction ne retourne rien
    console.log("Bonjour, je suis " + this.nom);
  }
}

// On construit un véritable objet à partir du plan avec le mot-clé "new"
const admin = new ProfilUtilisateur("Alice");
admin.direBonjour(); // Affiche : Bonjour, je suis Alice