function birthdayCakeCandles(candles) {
    // Write your code here
    let count = 0;
    let Maxcandles = Math.max(...candles);
    for (let i = 0; i < candles.length; i++) {
        if (candles[i] === Maxcandles) {
            count += 1;
        }
        console.log(count)
    }
}
birthdayCakeCandles([1, 3, 5, 5])



