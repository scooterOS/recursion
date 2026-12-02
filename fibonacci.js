const fibs = function(n) {
    if (n < 0 || typeof n !== 'number') return [];
    if (n === 0) return [0];

    const retSeq = [0, 1];

    for (let i = 1; i < n; i++) {
        retSeq.push(retSeq[i] + retSeq[i - 1]);
    }
    return retSeq;
}

const fibsRec = function(n) {
    if (n < 0 || typeof n !== 'number') return [];
    if (n === 0) return [0];
    if (n === 1) return [0, 1];

    const lastSeq = fibsRec(n - 1);
    const nextVal = lastSeq[n - 1] + lastSeq[n - 2];

    return [...lastSeq, nextVal];
}

// just for fun
const fib = function(n) {
    const PHI = 1.61803398875;
    return Math.round((PHI ** n - (1 - PHI) ** n) / Math.sqrt(5));
}

module.exports = { fibs, fibsRec, fib };