//Exercise 3 – Do...While Loop
//Calculate the sum of numbers from 1 to 10 using a do...while loop.
/*Requirements:
1. Use a sum variable.
2. Use do...while.
3. Return the final sum from your function. */

function sumofNumbers() {
let i =1;
let sum = 0;
do{
    sum+=i;
    i++;
}
while(i <= 10);

return sum;
};

console.log(sumofNumbers());