//Find duplicate numbers
//Write a function findDuplicates(numbers) that returns only the duplicate numbers.
/*Requirements:
1. Use a loop.
2. Return each duplicate only once.
3. Don't modify the original array. */

let numbers = [10, 20, 30, 10, 40, 20, 50, 60, 30];

function findDuplicates(numbers){
    let duplicateNums = [];
    let uniqueNums = [];
    for (let i = 0; i < numbers.length; i++) {
        if (!uniqueNums.includes(numbers[i])) {
            uniqueNums.push(numbers[i]);
        }  else if (!duplicateNums.includes(numbers[i])) {
            duplicateNums.push(numbers[i]);
        }
    }
    return duplicateNums;
};

console.log(findDuplicates(numbers));