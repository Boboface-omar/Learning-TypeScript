// Chapitre 1 : Les fondations et le typage statique
// 🎯 Objectif du chapitre : Comprendre l'utilité de TypeScript et déclarer tes premières variables de base.

// TypeScript, c'est JavaScript avec un correcteur strict en temps réel. Il t'empêche de faire des erreurs pendant que tu écris le code.
// On appelle cela le typage statique.

// 💻 Exemples de code modernes :
// En JavaScript 
let age = 25;
age = "vingt-cinq"; // JS accepte le changement de nombre à texte silencieusement.

// En TypeScript 
let ageTs: number = 25;
// ageTs = "vingt-cinq"; // ❌ TypeScript souligne en rouge : un 'string' ne peut pas aller dans un 'number'.

// Les 3 types fondamentaux sont : string (texte), number (nombres entiers ou à virgule), et boolean (vrai ou faux).