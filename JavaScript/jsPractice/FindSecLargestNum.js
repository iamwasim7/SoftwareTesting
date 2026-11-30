//Find the Second Largest Number
//Write a function called findSecondLargest(numbers) that returns the second-largest number.
let numbers = [10, 45, 25, 80, 60, 30];

function findSecondLargest(numbers){
    let largest = -Infinity;
    let secondLargest = -Infinity;
    for (let i = 0; i < numbers.length; i++) {
        if(numbers[i] > largest){
            secondLargest = largest;
            largest = numbers[i];
        }else if(numbers[i] > secondLargest){
            secondLargest = numbers[i];
        }
    }
    return secondLargest;
};

console.log(findSecondLargest(numbers));