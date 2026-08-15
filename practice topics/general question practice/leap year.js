let userYear = parseInt(prompt("enter your year to check is that leap or not"));
if ((userYear % 4 == 0 && userYear % 100 !== 0) || userYear % 400 == 0) {
    console.log("this is a leap year")
} else {
    console.log("this is not a leap year")
}

