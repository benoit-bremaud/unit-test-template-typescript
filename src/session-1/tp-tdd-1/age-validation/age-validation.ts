import { NumberValidation } from "../number-validation/number-validation";

export class AgeValidation {
  private readonly numberValidation = new NumberValidation();

  validateAge(input: string): number {
    let value: number;

    // On réutilise validateNumber, et on TRADUIT son exception en message métier
    try {
      value = this.numberValidation.validateNumber(input);
    } catch {
      throw new Error("L'age doit représenter un nombre entier positif");
    }

    // Puis on vérifie les contraintes propres à un âge : entier ET positif
    if (!Number.isInteger(value) || value <= 0) {
      throw new Error("L'age doit représenter un nombre entier positif");
    }

    return value;
  }

  validateAdult(input: string): number {
    // On réutilise validateAge (donc entier positif garanti), puis la plage
    const age = this.validateAge(input);

    if (age < 18 || age > 130) {
      throw new Error("L'age doit être compris entre 18 et 130 ans");
    }

    return age;
  }
}
