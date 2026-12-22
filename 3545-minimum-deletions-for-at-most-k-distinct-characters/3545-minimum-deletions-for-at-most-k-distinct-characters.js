/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */

var minDeletion = function(s, k) {
    const freq = {};

    for (let char of s) {
        freq[char] = (freq[char] || 0) + 1;
    }

    const counts = Object.values(freq);

    counts.sort((a, b) => a - b);

    let deletions = 0;

    while (counts.length > k) {
        deletions += counts.shift();
    }

    return deletions;
};
