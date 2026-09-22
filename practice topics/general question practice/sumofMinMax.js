let arr = [1, 2, 3, 4, 5];
arr.sort((a, b) => a - b);
let MinSum = arr.slice(0, 4).reduce((a, b) => a + b, 0);
let MaxSum = arr.slice(1).reduce((a, b) => a + b, 0);
console.log(MinSum, MaxSum);
console.loga("hello world")