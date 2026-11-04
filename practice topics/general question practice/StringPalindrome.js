const IsPalindrome = function (x) {
    return x === x.toString().split("").reverse().join("")
};
const res = IsPalindrome("madam");
console.log(res)