export class PhoneValidation {
  private readonly validSeparators = [".", " ", "/"];
  private readonly startPrefixes = /^0[4678]/;

  validatePhone(input: string): string {
    if (input.trim() === "") {
      throw new Error("Le numéro ne peut pas être vide");
    }

    // Cas sans séparateur : uniquement des chiffres
    if (/^\d+$/.test(input)) {
      if (input.length !== 10) {
        throw new Error(
          "Le numéro ne doit contenir que 10 chiffres au total s'il ne contient pas de séparateur"
        );
      }
      if (!this.startPrefixes.test(input)) {
        throw new Error("Le numéro doit commencer par 04, 06, 07 ou 08");
      }
      return input;
    }

    // Cas avec séparateurs : ils doivent être uniques et valides
    const separators = input.replace(/\d/g, "");
    const distinct = Array.from(new Set(separators.split("")));
    if (distinct.length !== 1 || !this.validSeparators.includes(distinct[0])) {
      throw new Error(
        "Les séparateurs acceptés ne sont que espaces, point ou slash et doivent être identiques"
      );
    }

    // Structure : 5 paires de 2 chiffres séparées par CE séparateur
    const separator = distinct[0];
    const escaped = separator === " " ? "\\s" : `\\${separator}`;
    const structure = new RegExp(`^\\d{2}(${escaped}\\d{2}){4}$`);
    if (!structure.test(input)) {
      throw new Error(
        "Le numéro doit être composé de 5 paires de deux chiffres quand il contient des séparateurs"
      );
    }

    if (!this.startPrefixes.test(input)) {
      throw new Error("Le numéro doit commencer par 04, 06, 07 ou 08");
    }

    return input;
  }
}
