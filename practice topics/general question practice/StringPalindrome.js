const IsPalindrome = function (x) {
   return x<0 ? false:x === +x.toString().split("").reverse().join("")
//    return x>0 ?x === +x.toString().split("").reverse().join(""):false
};
const res = IsPalindrome("madam");
console.log(res)