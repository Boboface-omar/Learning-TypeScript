// 🧠 Exercice pratique :
// Mettons en place ce contrôle de qualité dans ton Dashboard.

// Modifie ta méthode ajouterTache.

// Avant de faire le .push(), ajoute une condition if pour vérifier si le titre de la nouvelleTache est strictement égal à un texte vide "". (Rappel : tu peux accéder au titre avec nouvelleTache.titre).

// Si le titre est vide, déclenche une erreur avec throw new Error(...) et un message expliquant le problème.

// Si le titre n'est pas vide, le .push() s'exécute normalement.

// Comment réécrirais-tu la méthode ajouterTache avec cette nouvelle sécurité ?

interface Tache {
  id: number;
  titre: string;
  estTerminee: boolean;
}

let newTache: Tache = {
  id: 5,
  titre: "Sport",
  estTerminee: true
}

class Dashboard {
  listeTaches: Tache[];

  constructor() {
    this.listeTaches = [];
  }

  ajouterTache(newTache: Tache): void{

     if (newTache.titre === ""){
        throw new Error("Titre ne doit pas etre vide");
    }
    
    this.listeTaches.push(newTache);
  }
}