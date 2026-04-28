// EX:01
class Voiture {
    marque: string;
    annee: number;

    constructor(marque: string, annee: number){
        this.marque = marque;
        this.annee = annee;
    }
    afficherInfo(): void {
         console.log(`Marque : ${this.marque}, Année : ${this.annee}`);
    }
}

const vehicule = new Voiture("Renault", 22);
vehicule.afficherInfo()

// EX:02
class CompteBancaire {
    public titulaire: string;
    private solde: number;

    constructor(titulaire: string, soldeInitial: number) {
        this.titulaire = titulaire;
        this.solde = soldeInitial;
    }

    retirer(montant: number): void {
        if (montant <= this.solde) {
            this.solde -= montant;
        } else {
            console.log("Solde insuffisant");
        }
    }

    afficherSolde(): void {
        console.log(`Solde de ${this.titulaire} : ${this.solde} €`);
    }
}

const compte = new CompteBancaire("Sophie", 50);
compte.retirer(30);
compte.afficherSolde(); // Solde de Sophie : 20 €
compte.retirer(30);     // Solde insuffisant

// EX:03
class Employe {
    constructor(public nom: string, public salaire: number) {}
}

class Manager extends Employe {
    constructor(nom: string, salaire: number, public equipe: number) {
        super(nom, salaire); // appel du constructeur parent
    }

    afficher(): void {
        console.log(`Manager ${this.nom}, salaire: ${this.salaire}€, équipe: ${this.equipe} personnes`);
    }
}

const chef = new Manager("Karim", 50000, 5);
chef.afficher(); // Manager Karim, salaire: 50000€, équipe: 5 personnes

// EX:04
abstract class Animal {
    abstract crier(): void;
}

class Chien extends Animal {
    crier(): void {
        console.log("Wouf !");
    }
}

class Chat extends Animal {
    crier(): void {
        console.log("Miaou !");
    }
}

const medor = new Chien();
const felix = new Chat();
medor.crier(); // Wouf !
felix.crier(); // Miaou !

// EXO:05
interface Nageur {
    nager(): void;
}

class Poisson implements Nageur {
    nager(): void {
        console.log("Le poisson nage dans l'eau");
    }
}

class Canard implements Nageur {
    nager(): void {
        console.log("Le canard nage sur l'eau");
    }
}

const nemo = new Poisson();
const donald = new Canard();
nemo.nager();
donald.nager();