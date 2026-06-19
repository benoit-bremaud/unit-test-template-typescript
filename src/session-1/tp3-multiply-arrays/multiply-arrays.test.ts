import { multiplyArrays } from "./multiply-arrays";

describe("multiplyArrays", () => {
  // Cas valides : produit terme à terme de deux tableaux de même taille
  it.each([
    { a: [3, 5, 2], b: [4, 3, 1], expected: [12, 15, 2] },
    { a: [2], b: [5], expected: [10] },
    { a: [-2, 3], b: [4, -1], expected: [-8, -3] },
  ])("should multiply $a and $b element-wise into $expected", ({ a, b, expected }) => {
    // arrange
    // act
    const result = multiplyArrays(a, b);

    // assert
    expect(result).toEqual(expected); // toEqual = compare le CONTENU des tableaux
  });

  it("should throw when arrays have different lengths", () => {
    // arrange
    // act
    const act = () => multiplyArrays([1, 2], [1, 2, 3]);

    // assert
    expect(act).toThrow("Arrays must have the same length");
  });

  it("should throw when arrays are empty", () => {
    // arrange
    // act
    const act = () => multiplyArrays([], []);

    // assert
    expect(act).toThrow("Arrays must not be empty");
  });
});
