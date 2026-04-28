//  Étape 1 : Les classes et les attributs
// Une classe est un plan qui définit les caractéristiques (attributs) et les actions (méthodes) d'un objet.
class Personnage {
    nom: string;
    age: number;
}

// Créer un objet à partir d'une classe (instanciation)
const hero = new Personnage();
hero.nom = "Aria";
hero.age = 25;
console.log(hero.nom); // Aria

// Étape 2 : Le constructeur
// Le constructeur est une méthode spéciale appelée automatiquement à la création de l'objet. Il permet d'initialiser les attributs.
class Personnage {
    nom: string;
    age: number;
    
    // Le constructeur
    constructor(nom: string, age: number) {
        this.nom = nom;
        this.age = age;
    }
}

const hero = new Personnage("Lucas", 30);
console.log(hero.nom); // Lucas

// Étape 3 : Les méthodes
// Les méthodes sont des fonctions à l'intérieur d'une classe.
class Compteur {
    valeur: number = 0;

    incrementer(): void {
        this.valeur++;
    }

    // méthodes 
    afficher(): void {
        console.log(`Valeur : ${this.valeur}`);
    }
}

const c = new Compteur();
c.incrementer();
c.afficher(); // Valeur : 1

// Étape 4 : Modificateurs d'accès (public, private, protected)
// public (par défaut) : accessible partout

// private : accessible seulement à l'intérieur de la classe

// protected : accessible dans la classe et ses héritières
class Banque {
    public nom: string;      // visible partout
    private solde: number;   // visible seulement dans Banque

    constructor(nom: string, soldeInitial: number) {
        this.nom = nom;
        this.solde = soldeInitial;
    }

    deposer(montant: number): void {
        this.solde += montant; // OK (dans la classe)
    }

    getSolde(): number {
        return this.solde;
    }
}

const compte = new Banque("Alice", 100);
console.log(compte.nom);      // OK
// console.log(compte.solde); // ERREUR : private
console.log(compte.getSolde()); // 100

// Étape 5 : L'héritage
// Une classe peut hériter d'une autre classe avec extends. La classe enfant récupère tout (sauf le private).
class Animal {
    constructor(public nom: string) {}

    parler(): void {
        console.log(`${this.nom} fait du bruit`);
    }
}

class Chien extends Animal {
    parler(): void {  // redéfinition (override)
        console.log(`${this.nom} aboie`);
    }
}

const rex = new Chien("Rex");
rex.parler(); // Rex aboie

// Étape 6 : Classes abstraites
// Une classe abstraite ne peut pas être instanciée. Elle sert de modèle pour d'autres classes. On utilise abstract.
abstract Forme {
    abstract aire(): number;  // méthode abstraite (sans corps)
}

class Cercle extends Forme {
    constructor(public rayon: number) {
        super();
    }

    aire(): number {
        return Math.PI * this.rayon ** 2;
    }
}

// const f = new Forme(); // ERREUR : abstraction
const c = new Cercle(5);
console.log(c.aire().toFixed(2)); // 78.54

// Étape 7 : Les interfaces
// Une interface décrit la forme qu'un objet doit avoir. Une classe peut implements une ou plusieurs interfaces.
interface Volant {
    voler(): void;
}

class Oiseau implements Volant {
    voler(): void {
        console.log("L'oiseau vole");
    }
}

class Avion implements Volant {
    voler(): void {
        console.log("L'avion décolle");
    }
}