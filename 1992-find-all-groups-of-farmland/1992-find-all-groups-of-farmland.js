/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function(land) {
    let m = land.length;
    let n = land[0].length;
    let result = [];

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {

            if (
                land[i][j] === 1 &&
                (i === 0 || land[i - 1][j] === 0) &&
                (j === 0 || land[i][j - 1] === 0)
            ) {
                let row = i;
                let col = j;

                while (row + 1 < m && land[row + 1][j] === 1) {
                    row++;
                }

                while (col + 1 < n && land[i][col + 1] === 1) {
                    col++;
                }

                result.push([i, j, row, col]);
            }
        }
    }

    return result;
};