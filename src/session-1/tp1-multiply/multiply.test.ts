import { multiply } from "./multiply";

describe("multiply", () => {
  it.each([
    { a: 3, b: 5, expected: 15 },
    { a: 7, b: 0, expected: 0 },
    { a: -4, b: 3, expected: -12 },
    { a: -2, b: -6, expected: 12 },
    { a: 2.5, b: 4, expected: 10 },
  ])("should return $expected when multiplying $a by $b", ({ a, b, expected }) => {
    // arrange
    // act
    const result = multiply(a, b);

    // assert
    expect(result).toEqual(expected);
  });
});
