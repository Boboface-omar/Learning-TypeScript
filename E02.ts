// // Chapitre 2 : Les Collections (Tableaux)
// // 🎯 Objectif : Apprendre à typer une liste d'éléments.
// 📘 Explications simples :
// Un tableau, c'est comme une boîte à compartiments. 
// En TypeScript, le correcteur strict veut s'assurer que tu ne ranges pas des outils dans la boîte à couverts. 
// Il faut donc lui préciser non seulement que c'est un tableau, mais aussi la nature de ce qu'il a le droit de contenir.

// Pour cela, on écrit le type du contenu, suivi de crochets [].
// Par exemple, pour un tableau qui ne doit contenir que des nombres : number[].

// 💻 Exemple :
let annees: number[] = [2023, 2024, 2025];
// annees.push("2026"); // ❌ TypeScript bloque : on ne peut pas ajouter de texte dans un tableau de nombres.