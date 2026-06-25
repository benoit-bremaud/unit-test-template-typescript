import { fibonacci } from "./fibonacci";

describe("fibonacci", () => {
  it.each([
    [0, 0],
    [1, 1],
    [2, 1],
    [3, 2],
    [5, 5],
    [10, 55]
  ])("should map index %i to %i", (input, expected) => {
    // arrange
    // act
    const result = fibonacci(input);

    // assert
    expect(result).toEqual(expected);
  });

  it("should throw for a negative index", () => {
    // arrange
    // act
    const act = () => fibonacci(-1);

    // assert
    expect(act).toThrow("L'indice ne peut pas être négatif");
  });
});
