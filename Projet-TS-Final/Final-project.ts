interface Domestique {
    donnerNom(nom: string): void;
}

abstract class Animal {
    constructor(
        public espece: string,
        protected age: number  // protected = accessible aux enfants
    ) {}

    manger(): void {
        console.log(`🍖 L'animal (${this.espece}) mange`);
    }

    abstract faireBruit(): void;
}

class Chien extends Animal implements Domestique {
    private _nom: string = "Inconnu";

    constructor(age: number) {
        super("Canin", age);
    }

    // Getter seulement (pas de setter public)
    get nom(): string {
        return this._nom;
    }

    // Setter pour Domestique
    donnerNom(nom: string): void {
        if (nom.length < 2) {
            throw new Error("Le nom est trop court !");
        }
        this._nom = nom;
        console.log(`✅ Le chien s'appelle maintenant ${this._nom}`);
    }

    faireBruit(): void {
        console.log("🐕 Wouf wouf !");
    }

    // Méthode spécifique au chien
    afficherAge(): void {
        console.log(`📅 Âge : ${this.age} ans`);
    }
}

// Test
const medor = new Chien(3);
medor.manger();           // 🍖 L'animal (Canin) mange
medor.faireBruit();       // 🐕 Wouf wouf !
medor.donnerNom("Médor"); // ✅ Le chien s'appelle maintenant Médor
console.log(medor.nom);   // Médor
medor.afficherAge();      // 📅 Âge : 3 ans