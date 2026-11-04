const IsPalindrome = function (x) {
    return x === +x.toString().split("").reverse().join("")
};
const res = IsPalindrome(121);
console.log(res)
