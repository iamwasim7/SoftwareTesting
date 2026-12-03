//Find the second largest number
/*Requirements:
1. Create a function named findSecondLargest.
2. Use a loop to solve it.
3. Return the second largest number.
4. Don't use .sort(). */

let numbers = [12, 45, 23, 67, 34, 89, 56];

function findSecondLargest(numbers){
    let largest = 45;
    let secondLargest = 12;
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            secondLargest = largest;
            largest = numbers[i];
        }else if(numbers[i] > secondLargest){
            secondLargest = numbers[i];
        };
    };
    return secondLargest;
};

console.log(findSecondLargest(numbers));