/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */

var possiblyEquals = function(s1, s2) {
    const memo = new Map();

    function dfs(i, j, diff) {
        const key = `${i},${j},${diff}`;

        if (memo.has(key)) {
            return memo.get(key);
        }

        // Both strings are completely processed
        if (i === s1.length && j === s2.length) {
            return diff === 0;
        }

        // Case 1: Process numbers in s1
        if (i < s1.length && s1[i] >= '1' && s1[i] <= '9') {
            let num = 0;

            for (let p = i; p < s1.length && p < i + 3; p++) {
                if (s1[p] < '1' || s1[p] > '9') break;

                num = num * 10 + Number(s1[p]);

                if (dfs(p + 1, j, diff + num)) {
                    memo.set(key, true);
                    return true;
                }
            }
        }

        // Case 2: Process numbers in s2
        if (j < s2.length && s2[j] >= '1' && s2[j] <= '9') {
            let num = 0;

            for (let p = j; p < s2.length && p < j + 3; p++) {
                if (s2[p] < '1' || s2[p] > '9') break;

                num = num * 10 + Number(s2[p]);

                if (dfs(i, p + 1, diff - num)) {
                    memo.set(key, true);
                    return true;
                }
            }
        }

        // Case 3: s1 has extra unmatched characters
        if (diff > 0 && j < s2.length) {
            if (s2[j] >= 'a' && s2[j] <= 'z') {
                if (dfs(i, j + 1, diff - 1)) {
                    memo.set(key, true);
                    return true;
                }
            }
        }

        // Case 4: s2 has extra unmatched characters
        else if (diff < 0 && i < s1.length) {
            if (s1[i] >= 'a' && s1[i] <= 'z') {
                if (dfs(i + 1, j, diff + 1)) {
                    memo.set(key, true);
                    return true;
                }
            }
        }

        // Case 5: Both sides are aligned
        else if (diff === 0 && i < s1.length && j < s2.length) {
            if (
                s1[i] >= 'a' && s1[i] <= 'z' &&
                s2[j] >= 'a' && s2[j] <= 'z' &&
                s1[i] === s2[j]
            ) {
                if (dfs(i + 1, j + 1, 0)) {
                    memo.set(key, true);
                    return true;
                }
            }
        }

        memo.set(key, false);
        return false;
    }

    return dfs(0, 0, 0);
};
