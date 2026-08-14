
let array = [1, 2, 3, 1, 2];
let pushNonDuplicate = [];
array.forEach(element => {
    if (pushNonDuplicate.indexOf(element) == -1) {
        pushNonDuplicate.push(element);

    }

})
console.log("removed duplicate array " + pushNonDuplicate);
let newArray = [...new Set(array)];
console.log("unique array :" + newArray)
