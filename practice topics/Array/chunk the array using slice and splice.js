//Using slice method 

let array = [1, 2, 3, 4, 5, 6];
let chunckSize = 2;
function UsingSlice(array, chunckSize) {
    let chunck = [];
    for (let i = 0; i < array.length; i = i + chunckSize) {
        chunck.push(array.slice(i, i + chunckSize));
    }
    return chunck;
}

//using splice method
function UsingSplice(array, chunckSize) {
    let chunck = [];
    while (array.length) {
        chunck.push(array.splice(0, chunckSize))
    }
    return chunck;
}


console.log(UsingSlice(array, chunckSize));
console.log(UsingSplice(array, chunckSize));