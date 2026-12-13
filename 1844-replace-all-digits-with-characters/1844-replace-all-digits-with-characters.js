/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    let arr = s.split("");

    for (let i = 1; i < arr.length; i += 2) {
        let shift = Number(arr[i]);
        let newChar = String.fromCharCode(
            arr[i - 1].charCodeAt(0) + shift
        );

        arr[i] = newChar;
    }

    return arr.join("");
};