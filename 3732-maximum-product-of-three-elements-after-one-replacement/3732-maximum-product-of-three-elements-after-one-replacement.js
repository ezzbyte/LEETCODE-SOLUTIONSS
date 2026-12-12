/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    const n = nums.length;
    const LIMIT = 100000;

    const absNums = nums.map(num => Math.abs(num));
    absNums.sort((a, b) => b - a);

    let answer = LIMIT * absNums[0] * absNums[1];

    if (n >= 4) {
        const sorted = [...nums].sort((a, b) => a - b);

        const option1 =
            sorted[n - 1] * sorted[n - 2] * sorted[n - 3];

        const option2 =
            sorted[0] * sorted[1] * sorted[n - 1];

        answer = Math.max(answer, option1, option2);
    }

    return answer;
};