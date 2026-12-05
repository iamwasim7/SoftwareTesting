//Sum of odd numbers
//Use a while loop to calculate the sum of all odd numbers between 1 and 15.

function sumOddNums() {
    let i = 1;
    let sum = 0;
    while (i<=15) {
        if (i %2 != 0) {
            sum+=i;
        }
        i++
    }
    return sum;
};

console.log(sumOddNums())