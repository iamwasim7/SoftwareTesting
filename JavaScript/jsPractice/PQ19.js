//Remove duplicate elements
/*Requirements:
1. Create a function named removeDuplicates.
2. Use a loop.
3. Return a new array containing only unique numbers.
4. Don't use Set. */

let numbers = [10, 20, 10, 30, 40, 20, 50, 30];

function removeDuplicates(numbers){
    let uniqueNumbers= [];
    for (let i = 0; i < numbers.length; i++) {
        if (!uniqueNumbers.includes(numbers[i])) {
            uniqueNumbers.push(numbers[i]);
        };
    };
    return uniqueNumbers;
};

console.log(removeDuplicates(numbers));