import { AgeValidation } from "./age-validation";

describe("AgeValidation", () => {
  const validator = new AgeValidation();

  describe("validateAge", () => {
    it.each([
      { input: "25", expected: 25 },
      { input: "1", expected: 1 },
    ])("should return $expected for $input", ({ input, expected }) => {
      // arrange
      // act
      const result = validator.validateAge(input);

      // assert
      expect(result).toEqual(expected);
    });

    it.each([
      { input: "abc" }, // pas un nombre → exception traduite
      { input: "25.5" }, // pas un entier
      { input: "-5" }, // pas positif
      { input: "0" }, // pas positif
    ])("should throw for invalid age: $input", ({ input }) => {
      // arrange
      // act
      const act = () => validator.validateAge(input);

      // assert
      expect(act).toThrow("L'age doit représenter un nombre entier positif");
    });
  });

  describe("validateAdult", () => {
    it.each([
      { input: "18", expected: 18 },
      { input: "130", expected: 130 },
      { input: "40", expected: 40 },
    ])("should return $expected for $input", ({ input, expected }) => {
      // arrange
      // act
      const result = validator.validateAdult(input);

      // assert
      expect(result).toEqual(expected);
    });

    it.each([{ input: "17" }, { input: "131" }])(
      "should throw when age is out of 18-130 range: $input",
      ({ input }) => {
        // arrange
        // act
        const act = () => validator.validateAdult(input);

        // assert
        expect(act).toThrow("L'age doit être compris entre 18 et 130 ans");
      }
    );
  });
});
