import { removeDuplicates } from "./remove-duplicates";

describe("removeDuplicates", () => {
  // Cas valides : on retire les doublons en gardant l'ordre de 1re apparition
  it.each([
    { input: [3, 2, 4, 3, 5, 2], expected: [3, 2, 4, 5] },
    { input: [1, 1, 1], expected: [1] },
    { input: [5, 4, 3], expected: [5, 4, 3] }, // aucun doublon → inchangé
    { input: [2, -2, 2, -2], expected: [2, -2] },
  ])("should return $expected for $input", ({ input, expected }) => {
    // arrange
    // act
    const result = removeDuplicates(input);

    // assert
    expect(result).toEqual(expected);
  });

  it("should throw when the array is empty", () => {
    // arrange
    // act
    const act = () => removeDuplicates([]);

    // assert
    expect(act).toThrow("Array must not be empty");
  });
});
