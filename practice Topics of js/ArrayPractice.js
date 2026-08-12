// // just finding random array in array index 
// function FindRandomArray() {
//     let randomArrayIndex = Math.floor(Math.random() * userChoice.length);
//     return userChoice[randomArrayIndex];
// }
// let userChoice = prompt("enter input separated by commas :").split(',');
// console.log("random array in array index is = " + FindRandomArray());

// //just appending object in array using three methods of array

// function appendingObjectItem() {
//     const array = [1, 2, 4, 5];
//     const obj = { x: 12, y: 15 }
//     // . appending array using push method 
//     //    using copy array


//     const pushObject = [...array];
//     pushObject.push(obj)
//     console.log(pushObject);

//     // . appending array using splice method 
//     //    using copy array
//     const spliceObject = [...array];
//     spliceObject.splice(spliceObject.length, 0, obj);
//     console.log(spliceObject);

//     // . appending array using splice method 
//     //    using copy array
//     const spreadObject = [...array, obj];
//     console.log(spreadObject)

// }
// appendingObjectItem();


//just removing whitespaces in strings
function removeWhitespaces(Sring) {
    let removeSpaces = Sring.split(' ').join('');
    console.log(removeSpaces)
}

//using regular expression for removing spaces in string
removeWhitespaces("  hello world  ")
let userString = prompt("enter your selected string here ")
console.log(userString.replace(/\s/g, ""));