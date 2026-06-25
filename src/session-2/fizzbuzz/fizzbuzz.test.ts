import { fizzbuzz } from "./fizzbuzz";

describe("fizzbuzz", () => {
  it.each([
    [1, "1"],
    [2, "2"],
    [3, "fizz"],
    [6, "fizz"],
    [5, "buzz"],
    [10, "buzz"],
    [15, "fizzbuzz"],
    [30, "fizzbuzz"],
  ])("should map %i to '%s'", (input, expected) => {
    // arrange
    // act
    const result = fizzbuzz(input);

    // assert
    expect(result).toEqual(expected);
  });
});
