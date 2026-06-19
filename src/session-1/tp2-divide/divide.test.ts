import { divide } from './divide';

describe('divide', () => {
    it.each([
        { a: 10, b: 2, expected: 5 },
        { a: -12, b: 3, expected: -4 },
        { a: -6, b: -2, expected: 3 },
        { a: 10, b: 4, expected: 2.5 },
    ])('should return $expected when dividing $a by $b', ({ a, b, expected }) => {
        // arrange
        // act
        const result = divide(a, b);

        // assert
        expect(result).toEqual(expected);
    });

    it('should throw an error when dividing by zero', () => {
        // arrange
        // act
        const act = () => divide(7, 0);

        // assert
        expect(act).toThrow('Division by zero is not allowed');
    });
});
