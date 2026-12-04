//Sum of numbers
//Create a function named sumNumbers that calculates the sum of numbers from 1 to 10 using a while loop.

let i = 1;
let sum = 0;


function sumNumbers(){
    while (i<=10) {
    sum+=i
    i++;
}
return sum;
}

console.log(sumNumbers());
