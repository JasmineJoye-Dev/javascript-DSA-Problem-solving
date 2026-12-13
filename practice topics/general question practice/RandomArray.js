// Question 2
// function funnyNumber(array){
// for(let i=0; i<array.length; i++){
//     if(i===3)
//         return array[i] 
// }
// }

// let nums=[10,20,30,40]
// console.time("funnyNumber")
// console.log(funnyNumber(nums))
// console.timeEnd("funnyNumber")


// Next practice Question 2
// function BasicCalculation(n){
// console.log("Going forward");
// for(let i=0; i<n; i++){
//     console.log(i)
// }
// console.log("At the end , going back")
// for(let i=n-1; i>=0; i--){
//     console.log(i)
// }
// console.log("At the start")
// }
// BasicCalculation(2)

// Question 3
function PrintPattern(n) {
    for (let i = 0; i< n; i++) {
        for (let j = 0; j < n; j++) {
            console.log(i, j)
        }
    }
}
PrintPattern(2)