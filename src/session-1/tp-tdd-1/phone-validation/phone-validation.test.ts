import { PhoneValidation } from "./phone-validation";

describe("PhoneValidation", () => {
  const validator = new PhoneValidation();

  describe("valid numbers", () => {
    it.each([
      "0612345678",
      "07.12.34.56.78",
      "04 12 34 56 78",
      "08/12/34/56/78",
    ])("should return %s unchanged", (input) => {
      // arrange
      // act
      const result = validator.validatePhone(input);

      // assert
      expect(result).toEqual(input);
    });
  });

  describe("invalid numbers", () => {
    it("should throw when the number is empty", () => {
      // arrange
      // act
      const act = () => validator.validatePhone("");

      // assert
      expect(act).toThrow("Le numéro ne peut pas être vide");
    });

    it("should throw when there is no separator and not exactly 10 digits", () => {
      // arrange
      // act
      const act = () => validator.validatePhone("061234567");

      // assert
      expect(act).toThrow(
        "Le numéro ne doit contenir que 10 chiffres au total s'il ne contient pas de séparateur"
      );
    });

    it.each(["06.12 34.56.78", "06-12-34-56-78"])(
      "should throw when separators are mixed or invalid: %s",
      (input) => {
        // arrange
        // act
        const act = () => validator.validatePhone(input);

        // assert
        expect(act).toThrow(
          "Les séparateurs acceptés ne sont que espaces, point ou slash et doivent être identiques"
        );
      }
    );

    it("should throw when there are not 5 pairs of two digits", () => {
      // arrange
      // act
      const act = () => validator.validatePhone("06.12.34.56");

      // assert
      expect(act).toThrow(
        "Le numéro doit être composé de 5 paires de deux chiffres quand il contient des séparateurs"
      );
    });

    it.each(["0512345678", "05.12.34.56.78"])(
      "should throw when the number does not start with 04/06/07/08: %s",
      (input) => {
        // arrange
        // act
        const act = () => validator.validatePhone(input);

        // assert
        expect(act).toThrow("Le numéro doit commencer par 04, 06, 07 ou 08");
      }
    );
  });
});
