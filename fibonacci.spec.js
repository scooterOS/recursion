const { describe, test, expect } = require('@jest/globals');
const { fibs, fibsRec, fib } = require('./fibonacci.js');

const fib1 = [0,1];
const fib8 = [0,1,1,2,3,5,8,13,21];
const fib44 = [
    0,1,1,2,3,5,8,13,21,34,55,89,144,233,377,610,987,1597,2584,4181,6765,10946,17711,28657,46368,75025,121393,196418,
    317811,514229,832040,1346269,2178309,3524578,5702887,9227465,14930352,24157817,39088169,63245986,102334155,
    165580141,267914296,433494437,701408733
]

describe('Fibonacci tests', () => {
    test('fib 0', () => {
        expect(fibs(0)).toStrictEqual([0]);
        expect(fibsRec(0)).toStrictEqual([0]);
        expect(fib(0)).toBe(0);
    });
    test('fib 1', () => {
        expect(fibs(1)).toStrictEqual(fib1);
        expect(fibsRec(1)).toStrictEqual(fib1);
        expect(fib(1)).toBe(1);
    })
    test('fib 8', () => {
        expect(fibs(8)).toStrictEqual(fib8);
        expect(fibsRec(8)).toStrictEqual(fib8);
        expect(fib(8)).toBe(21);
    });
    test('fib 44', () => {
        expect(fibs(44)).toStrictEqual(fib44);
        expect(fibs(44)).toStrictEqual(fib44);
        expect(fib(44)).toBe(701408733);
    });
    test('fib negative', () => {
        expect(fibs(-4)).toStrictEqual([]);
        expect(fibsRec(-4)).toStrictEqual([]);
        expect(fib(-4)).toBe(-3);
    });
    test('fib string', () => {
        expect(fibs('ten')).toStrictEqual([]);
        expect(fibsRec('ten')).toStrictEqual([]);
        expect(fib('ten')).toBeNaN();
    });
});