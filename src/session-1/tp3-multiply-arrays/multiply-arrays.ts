export function multiplyArrays(a: number[], b: number[]): number[] {
  // 1. Les vides d'abord : sinon [] et [] (même taille 0) passeraient sans erreur
  if (a.length === 0 || b.length === 0) {
    throw new Error("Arrays must not be empty");
  }

  // 2. Puis les tailles différentes
  if (a.length !== b.length) {
    throw new Error("Arrays must have the same length");
  }

  // 3. Produit terme à terme : résultat[i] = a[i] * b[i]
  return a.map((value, index) => value * b[index]);
}
