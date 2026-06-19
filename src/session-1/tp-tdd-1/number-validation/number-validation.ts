export class NumberValidation {
  validateNumber(input: string): number {
    const value = Number(input);

    if (input.trim() === "" || Number.isNaN(value)) {
      throw new Error("La valeur doit représenter un nombre");
    }

    return value;
  }

  validateInteger(input: string): number {
    const value = Number(input);

    if (input.trim() === "" || !Number.isInteger(value)) {
      throw new Error("La valeur doit représenter un nombre entier");
    }

    return value;
  }

  validatePositive(input: string): number {
    const value = Number(input);

    if (input.trim() === "" || Number.isNaN(value) || value <= 0) {
      throw new Error("La valeur doit représenter un nombre positif");
    }

    return value;
  }
}
