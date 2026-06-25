import { StringValidation } from "./string-validation";

describe("StringValidation", () => {
  const validator = new StringValidation();

  describe("validateLettersOnly", () => {
    it("should return the input when it contains only letters", () => {
      // arrange
      // act
      const result = validator.validateLettersOnly("Hello");

      // assert
      expect(result).toEqual("Hello");
    });

    it.each([
      ["a digit", "Hello1"],
      ["a space", "Hello World"],
      ["a symbol", "Hello!"],
      ["an empty string", ""],
    ])("should throw when the input contains %s", (_label, input) => {
      // arrange
      // act
      const act = () => validator.validateLettersOnly(input);

      // assert
      expect(act).toThrow(
        "La chaîne de caractère ne doit contenir que des lettres de l'alphabet"
      );
    });
  });

  describe("validateLowercaseLettersOnly", () => {
    it("should return the input when it contains only lowercase letters", () => {
      // arrange
      // act
      const result = validator.validateLowercaseLettersOnly("hello");

      // assert
      expect(result).toEqual("hello");
    });

    it.each([
      ["an uppercase letter", "Hello"],
      ["a digit", "hello1"],
      ["a symbol", "hello!"],
      ["an empty string", ""],
    ])("should throw when the input contains %s", (_label, input) => {
      // arrange
      // act
      const act = () => validator.validateLowercaseLettersOnly(input);

      // assert
      expect(act).toThrow(
        "La chaîne de caractère ne doit contenir que des lettres minuscules de l'alphabet"
      );
    });
  });

  describe("validateUppercaseLettersOnly", () => {
    it("should return the input when it contains only uppercase letters", () => {
      // arrange
      // act
      const result = validator.validateUppercaseLettersOnly("HELLO");

      // assert
      expect(result).toEqual("HELLO");
    });

    it.each([
      ["a lowercase letter", "HELLo"],
      ["a digit", "HELLO1"],
      ["a symbol", "HELLO!"],
      ["an empty string", ""],
    ])("should throw when the input contains %s", (_label, input) => {
      // arrange
      // act
      const act = () => validator.validateUppercaseLettersOnly(input);

      // assert
      expect(act).toThrow(
        "La chaîne de caractère ne doit contenir que des lettres majuscules de l'alphabet"
      );
    });
  });

  describe("validateCapitalized", () => {
    it("should return the input when it is capitalized", () => {
      // arrange
      // act
      const result = validator.validateCapitalized("Hello");

      // assert
      expect(result).toEqual("Hello");
    });

    it.each([
      ["it starts with a lowercase letter", "hello"],
      ["it is all uppercase", "HELLO"],
      ["it has an uppercase letter after the first", "HeLLo"],
      ["it contains a digit", "Hello1"],
      ["it contains a symbol", "Hello!"],
      ["it contains a space", "Hello world"],
      ["it is empty", ""],
    ])("should throw when %s", (_label, input) => {
      // arrange
      // act
      const act = () => validator.validateCapitalized(input);

      // assert
      expect(act).toThrow(
        "Le nom doit être constitué d'une première lettre majuscule suivie de minuscules"
      );
    });
  });
});
