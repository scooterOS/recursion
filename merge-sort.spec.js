const { describe, test, expect } = require('@jest/globals');
const mergeSort = require('./merge-sort.js');

describe('Merge sort tests', () => {
    test('Sort empty array', () => {
        expect(mergeSort([])).toStrictEqual([]);
    });
    test('Sort 1 number array', () => {
        expect(mergeSort([73])).toStrictEqual([73]);
    });
    test('Sort 4 number array', () => {
        expect(mergeSort([105,79,100,110])).toStrictEqual([79,100,105,110]);
    });
    test('Sort 8 number array', () => {
        expect(mergeSort([3,2,1,13,8,5,0,1])).toStrictEqual([0,1,1,2,3,5,8,13]);
    });
});