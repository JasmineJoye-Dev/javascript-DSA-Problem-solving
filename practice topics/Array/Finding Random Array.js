// just finding random array in array index 
let userChoice = prompt("enter input separated by commas :").split(',');

function FindRandomArray() {
    let randomArrayIndex = Math.floor(Math.random() * userChoice.length);
    return userChoice[randomArrayIndex];
}

console.log("random array in array index is = " + FindRandomArray());




