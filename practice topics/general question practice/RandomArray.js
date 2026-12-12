function funnyNumber(array){
for(let i=0; i<array.length; i++){
    if(i==3){
        return array[i]
    }
}
}
let nums=[10,20,30,40]
console.time("funnyNumber")
console.log(funnyNumber(nums))
console.timeEnd("funnyNumber")