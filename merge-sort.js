const insertSorted = function(array, insertion) {
    let i = 0

    for (const value of array) {
        if (insertion < value) break;
        i++;
    }
    array.splice(i, 0, insertion);
}

const popLesser = function(left, right) {
    let retVal;

    if (left.length !== 0 && right.length !== 0)
        retVal = left[0] < right[0] ? left.splice(0, 1) : right.splice(0, 1);
    else if (left.length !== 0)
        retVal = left.splice(0, 1);
    else
        retVal = right.splice(0, 1);

    return retVal[0];
}

const merge = function(left, right) {
    const sorted = [];

    for (let i = 0; left.length !== 0 || right.length !== 0; i++) {
        insertSorted(sorted, popLesser(left, right));
    }
    return sorted;
}

const mergeSort = function(array) {
    if (array.length <= 1)
        return array;
    if (array.length <= 3)
        return merge([array[0]], array.slice(1));

    const half = Math.round(array.length / 2);
    return merge(
        mergeSort(array.slice(0, half)),
        mergeSort(array.slice(half))
    );
}

module.exports = mergeSort;