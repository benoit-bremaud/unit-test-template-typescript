export class NameValidation {
  validateName(input: string): string {
    if (!/^[a-zA-Z -]+$/.test(input)) {
      throw new Error(
        "Le nom ne doit contenir que des lettres, espaces ou tirets"
      );
    }

    const parts = input.split(/[ -]/);
    const allPartsValid = parts.every(
      (part) => part.length >= 2 && /^[A-Z][a-z]*$/.test(part)
    );

    if (!allPartsValid) {
      throw new Error(
        "Le nom peut être composé mais chacune de ses parties doit être faite d'une première lettre majuscule suivie de minuscules et doit être munie de 2 caractères minimum"
      );
    }

    return input;
  }
}
