import { NameValidation } from "./name-validation";

describe("NameValidation", () => {
  const validator = new NameValidation();

  describe("validateName", () => {
    it.each([
      ["a simple name", "Pierre"],
      ["a hyphenated compound name", "Jean-Pierre"],
      ["a space-separated compound name", "Jean Pierre"],
    ])("should return the input for %s", (_label, input) => {
      // arrange
      // act
      const result = validator.validateName(input);

      // assert
      expect(result).toEqual(input);
    });

    it.each([
      ["a digit", "Jean1-Pierre"],
      ["a symbol", "Jean;Pierre"],
      ["an underscore", "Jean_Pierre"],
      ["nothing (empty)", ""],
    ])(
      "should throw the allowed-characters error when it contains %s",
      (_label, input) => {
        // arrange
        // act
        const act = () => validator.validateName(input);

        // assert
        expect(act).toThrow(
          "Le nom ne doit contenir que des lettres, espaces ou tirets"
        );
      }
    );

    it.each([
      ["a part starts with a lowercase letter", "jean-Pierre"],
      ["a part has an internal uppercase", "Jean-PierRe"],
      ["a hyphen part has fewer than 2 characters", "J-Pierre"],
      ["a space part has fewer than 2 characters", "Jean P"],
      ["a single-letter name", "P"],
    ])(
      "should throw the capitalization/length error when %s",
      (_label, input) => {
        // arrange
        // act
        const act = () => validator.validateName(input);

        // assert
        expect(act).toThrow(
          "Le nom peut être composé mais chacune de ses parties doit être faite d'une première lettre majuscule suivie de minuscules et doit être munie de 2 caractères minimum"
        );
      }
    );
  });
});
