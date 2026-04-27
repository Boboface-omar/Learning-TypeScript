// 🧠 Exercice pratique :
// Pour notre application finale, nous allons créer le moteur de notre Dashboard : un gestionnaire qui va stocker et manipuler nos tâches.

// Crée une class nommée Dashboard.

// À l'intérieur, déclare une propriété listeTaches qui doit être un tableau contenant nos fameuses tâches (donc un tableau typé avec notre interface Tache[]).

// Crée le constructor(). À l'intérieur de celui-ci, initialise this.listeTaches comme étant un tableau vide [] par défaut, pour que notre dashboard démarre sans aucune tâche.

// Comment écrirais-tu le début de cette classe ?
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
  // 1. La propriété : on exige un tableau contenant nos objets "Tache"
  listeTaches: Tache[];

  // 2. Le constructeur : il est vide car le dashboard démarre sans données
  constructor() {
    this.listeTaches = []; // On initialise avec un tableau vide
  }

  ajouterTache(nouvelleTache: Tache): void {
    this.listeTaches.push(nouvelleTache);
  }
}

const newDash = new Dashboard();

newDash.ajouterTache(newTache);
