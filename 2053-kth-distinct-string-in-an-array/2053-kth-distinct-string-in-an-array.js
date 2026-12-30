/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
   let count = {};

   for(let item of arr){
    count[item] = (count[item] ||0) +1;
   }

   let distinct = 0;
   for(let item of arr){
    if(count[item] === 1){
        distinct++;
        if(distinct === k){
            return item;
        }
    }
   }
   return "";
};