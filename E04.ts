// Chapitre 4 : L'Action (Les Fonctions Typées)
// 🎯 Objectif : Contrôler ce qui entre et ce qui sort de nos fonctions.

// 📘 Explications simples :
// Une fonction est comme une machine de fabrication ⚙️. Tu y insères des matières premières (les paramètres), elle travaille, et elle ressort un produit fini (la valeur de retour).

// Le correcteur TypeScript veut inspecter les deux extrémités de la machine pour éviter les accidents. Il faut lui dire :

// Le type exact de chaque paramètre qui entre.

// Le type exact de la donnée qui va sortir.

// 💻 Exemple :
// Voici une fonction qui calcule un âge en ajoutant 1.
// "ageActuel" doit être un number. 
// Le ": number" situé juste après les parenthèses indique que la fonction DOIT renvoyer un number.
function feterAnniversaire(ageActuel: number): number {
  return ageActuel + 1;
}