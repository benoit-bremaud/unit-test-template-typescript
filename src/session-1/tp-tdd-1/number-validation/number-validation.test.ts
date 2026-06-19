import { NumberValidation } from "./number-validation";

describe("NumberValidation", () => {
  const validator = new NumberValidation();

  describe("validateNumber", () => {
    it.each([
      { input: "12", expected: 12 },
      { input: "12.5", expected: 12.5 },
      { input: "-3", expected: -3 },
      { input: "0", expected: 0 },
    ])("should return $expected for $input", ({ input, expected }) => {
      // arrange
      // act
      const result = validator.validateNumber(input);

      // assert
      expect(result).toEqual(expected);
    });

    it("should throw when the input is not a number", () => {
      // arrange
      // act
      const act = () => validator.validateNumber("abc");

      // assert
      expect(act).toThrow("La valeur doit représenter un nombre");
    });

    it("should throw when the input is empty", () => {
      // arrange
      // act
      const act = () => validator.validateNumber("");

      // assert
      expect(act).toThrow("La valeur doit représenter un nombre");
    });
  });

  describe("validateInteger", () => {
    it.each([
      { input: "12", expected: 12 },
      { input: "-4", expected: -4 },
    ])("should return $expected for $input", ({ input, expected }) => {
      // arrange
      // act
      const result = validator.validateInteger(input);

      // assert
      expect(result).toEqual(expected);
    });

    it("should throw when the input is not an integer", () => {
      // arrange
      // act
      const act = () => validator.validateInteger("12.5");

      // assert
      expect(act).toThrow("La valeur doit représenter un nombre entier");
    });
  });

  describe("validatePositive", () => {
    it.each([
      { input: "5", expected: 5 },
      { input: "0.5", expected: 0.5 },
    ])("should return $expected for $input", ({ input, expected }) => {
      // arrange
      // act
      const result = validator.validatePositive(input);

      // assert
      expect(result).toEqual(expected);
    });

    it.each([{ input: "-3" }, { input: "0" }])(
      "should throw when the input is not positive: $input",
      ({ input }) => {
        // arrange
        // act
        const act = () => validator.validatePositive(input);

        // assert
        expect(act).toThrow("La valeur doit représenter un nombre positif");
      }
    );
  });
});
