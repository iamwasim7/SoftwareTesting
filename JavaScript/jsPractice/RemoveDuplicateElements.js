/*
task
Write a function called removeDuplicates(numbers) that:
1. Takes an array as an argument.
2. Returns a new array containing only unique numbers.
3. Maintains the original order of the elements.*/

let numbers = [10, 20, 10, 30, 20, 40, 50, 30];
let uniqueArray = [];
function removeDuplicates(numbers){
    for (let i = 0; i < numbers.length; i++) {
        if (!uniqueArray.includes(numbers[i])) {
            uniqueArray.push(numbers[i]);
        };   
    };
    return uniqueArray;

};

console.log(removeDuplicates(numbers));