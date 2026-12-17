/**
 * @param {number[]} nums
 * @return {number}
 */

var longestArithmetic = function(nums) {    const n = nums.length;

    if (n <= 2) return n;

    const diff = [];

    for (let i = 1; i < n; i++) {
        diff.push(nums[i] - nums[i - 1]);
    }

    const m = diff.length;

    const left = new Array(m).fill(1);

    for (let i = 1; i < m; i++) {
        if (diff[i] === diff[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }

    const right = new Array(m).fill(1);

    for (let i = m - 2; i >= 0; i--) {
        if (diff[i] === diff[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    let ans = 1;

    for (let i = 0; i < m; i++) {
        ans = Math.max(ans, left[i] + 1);
        ans = Math.max(ans, right[i] + 1);

        if (i > 0) {
            ans = Math.max(ans, left[i] + 2);
        }

        if (i < m - 1) {
            ans = Math.max(ans, right[i] + 2);
        }
    }

    for (let i = 0; i < m - 1; i++) {
        const sum = diff[i] + diff[i + 1];

        if (sum % 2 !== 0) continue;

        const d = sum / 2;

        let l = 0;
        let r = 0;

        if (i > 0 && diff[i - 1] === d) {
            l = left[i - 1];
        }

        if (i + 2 < m && diff[i + 2] === d) {
            r = right[i + 2];
        }

        ans = Math.max(ans, l + 2 + r + 1);
    }

    return Math.min(ans, n);
};
