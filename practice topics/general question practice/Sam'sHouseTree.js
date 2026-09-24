function countApplesAndOranges(s, t, a, b, apples, oranges) {
    // Write your code here
    let apCount = 0;
    let orCount = 0;
    for (let i = 0; i < apples.length; i++) {
        let applePosition = a + apples[i];
        if (applePosition >= s && applePosition <= t) {
            apCount++;
        }
        console.log(apCount)
    }
    for (let i = 0; i < oranges.length; i++) {
        let orangePosition = b + oranges[i];
        if (orangePosition >= s && orangePosition <= t) {
            orCount++;
        }
        console.log(orCount)
    }

}
countApplesAndOranges(7, 11, 5, 15, [-2, 2, 1], [5, -2])