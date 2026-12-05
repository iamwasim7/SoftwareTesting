//Find the missing number
//Write a function findMissingNumber(numbers) that returns the missing number.
let numbers = [1, 2, 3, 5, 6, 7, 8, 9, 10];

function findMissingNumber(numbers) {
    let actualSum = 0;
    let expectedSum = 55;

    for (let i = 0; i < numbers.length; i++) {
        actualSum += numbers[i];
    }
    actualSum = expectedSum - actualSum;
    return actualSum;
};

console.log(findMissingNumber(numbers))