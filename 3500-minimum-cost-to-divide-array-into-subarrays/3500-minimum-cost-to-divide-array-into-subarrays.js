/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */

var minimumCost = function(nums, cost, k) {
    const n = nums.length;

    const prefixNums = new Array(n + 1).fill(0);
    const prefixCost = new Array(n + 1).fill(0);

    // Calculate prefix sums
    for (let i = 0; i < n; i++) {
        prefixNums[i + 1] = prefixNums[i] + nums[i];
        prefixCost[i + 1] = prefixCost[i] + cost[i];
    }

    // dp[i] = minimum cost to divide nums[i...n-1]
    const dp = new Array(n + 1).fill(Infinity);

    dp[n] = 0;

    // Process from right to left
    for (let i = n - 1; i >= 0; i--) {

        // Cost of all elements from i to the end
        const suffixCost = prefixCost[n] - prefixCost[i];

        // Try every possible ending index
        for (let j = i; j < n; j++) {

            const numsSum = prefixNums[j + 1];

            const costSum = prefixCost[j + 1] - prefixCost[i];

            const currentCost =
                (numsSum * costSum) +
                (k * suffixCost) +
                dp[j + 1];

            dp[i] = Math.min(dp[i], currentCost);
        }
    }

    return dp[0];
};
