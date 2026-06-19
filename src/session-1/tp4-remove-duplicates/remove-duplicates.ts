export function removeDuplicates(arr: number[]): number[] {
  // 1. Cas interdit : tableau vide
  if (arr.length === 0) {
    throw new Error("Array must not be empty");
  }

  // 2. On construit le résultat à la main (pas de new Set())
  const result: number[] = [];

  // 3. On garde chaque valeur seulement si elle n'est pas déjà dans result
  for (const value of arr) {
    if (!result.includes(value)) {
      result.push(value);
    }
  }

  // 4. Le résultat conserve l'ordre de première apparition
  return result;
}
