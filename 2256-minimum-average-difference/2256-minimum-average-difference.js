/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    let n = nums.length;
    let totalSum = nums.reduce((sum, num) => sum + num, 0);

    let prefixSum = 0;
    let minDifference = Infinity;
    let answer = 0;

    for (let i = 0; i < n; i++) {
        prefixSum += nums[i];

        let leftAvg = Math.floor(prefixSum / (i + 1));

        let rightSum = totalSum - prefixSum;
        let rightCount = n - i - 1;

        let rightAvg = rightCount === 0
            ? 0
            : Math.floor(rightSum / rightCount);

        let difference = Math.abs(leftAvg - rightAvg);

        if (difference < minDifference) {
            minDifference = difference;
            answer = i;
        }
    }

    return answer;
};