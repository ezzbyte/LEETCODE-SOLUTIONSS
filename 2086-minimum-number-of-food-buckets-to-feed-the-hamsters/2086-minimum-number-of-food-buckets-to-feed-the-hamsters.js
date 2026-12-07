/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(hamsters) {
    let arr = hamsters.split("");
    let buckets = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 'H') continue;

        // Already fed by a bucket on the left
        if (i > 0 && arr[i - 1] === 'B') {
            continue;
        }

        // Place a bucket on the right if possible
        if (i + 1 < arr.length && arr[i + 1] === '.') {
            arr[i + 1] = 'B';
            buckets++;
        }

        // Otherwise, try placing a bucket on the left
        else if (i > 0 && arr[i - 1] === '.') {
            arr[i - 1] = 'B';
            buckets++;
        }

        // No available position to feed this hamster
        else {
            return -1;
        }
    }

    return buckets;
};