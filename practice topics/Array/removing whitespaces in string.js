//just removing whitespaces in strings
function removeWhitespaces(Sring) {
    let removeSpaces = Sring.split(' ').join('');
    console.log(removeSpaces)
}

//using regular expression for removing spaces in string
removeWhitespaces("  hello world  ")
let userString = prompt("enter your selected string here ")
console.log(userString.replace(/\s/g, ""));
