//  Chapitre 7 : La Fiabilité (Gestion des erreurs)
// 🎯 Objectif du chapitre : Protéger notre application contre les mauvaises données.

// Le Pourquoi : Avant d'enregistrer une donnée (avec .push()), il faut toujours faire passer un contrôle de qualité. 
// Si la matière première est défectueuse, on doit bloquer la machine et déclencher une alarme.
//  En TypeScript et JavaScript, cette alarme se déclenche avec le mot-clé throw (qui signifie "lancer").

// C'est parfait ! Ton usine est maintenant sécurisée. Tu as brillamment mis en place le contrôle qualité. 🛡️
// Nous avons couvert toutes les bases fondamentales. Tu sais maintenant typer tes variables, 
// créer des contrats stricts (Interfaces), gérer des listes (Tableaux), sécuriser tes choix (Union Types), 
// structurer ton architecture (Classes) et anticiper les problèmes (Gestion des erreurs).

// 💻 Exemples de code modernes :
// Voici comment on vérifie une condition et déclenche une alarme :
function verifierAge(age: number): void {
  // Le symbole === permet de vérifier une égalité stricte
  if (age === 0) {
    // throw arrête immédiatement la fonction ! La suite ne s'exécutera pas.
    throw new Error("L'âge ne peut pas être zéro."); 
  }
  
  // Si l'âge est valide, le code continue ici normalement
  console.log("Accès autorisé");
}