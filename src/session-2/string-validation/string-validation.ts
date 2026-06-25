export class StringValidation {
  validateLettersOnly(input: string): string {
    return this.validate(
      input,
      /^[a-zA-Z]+$/,
      "La chaîne de caractère ne doit contenir que des lettres de l'alphabet"
    );
  }

  validateLowercaseLettersOnly(input: string): string {
    return this.validate(
      input,
      /^[a-z]+$/,
      "La chaîne de caractère ne doit contenir que des lettres minuscules de l'alphabet"
    );
  }

  validateUppercaseLettersOnly(input: string): string {
    return this.validate(
      input,
      /^[A-Z]+$/,
      "La chaîne de caractère ne doit contenir que des lettres majuscules de l'alphabet"
    );
  }

  validateCapitalized(input: string): string {
    return this.validate(
      input,
      /^[A-Z][a-z]*$/,
      "Le nom doit être constitué d'une première lettre majuscule suivie de minuscules"
    );
  }

  private validate(input: string, pattern: RegExp, message: string): string {
    if (!pattern.test(input)) {
      throw new Error(message);
    }
    return input;
  }
}
