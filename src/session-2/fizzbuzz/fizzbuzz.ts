export function fizzbuzz(n: number): string {
  let result = "";
  if (n % 3 === 0) result += "fizz";
  if (n % 5 === 0) result += "buzz";
  return result || String(n);
}
