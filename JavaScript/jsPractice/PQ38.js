//Find the most frequent number
//Write a function findMostFrequent(numbers) that returns the number appearing most frequently.
/*Requirements:
1. Use a loop.
2. You can use an object to count frequencies.
3. Return the number with the highest frequency. */

let numbers = [4, 2, 7, 2, 4, 2, 8, 4, 4, 7];

function findMostFrequent(numbers) {
    let counter = {};

    for (let i = 0; i < numbers.length; i++) {
        if (counter[numbers[i]]) {
            counter[numbers[i]]++
        }else{
            counter[numbers[i]]=1;
        }
    }
    let mostFrequent = 0;
    let highestCount = 0;

    for (let key of Object.keys(counter)) {
        if (counter[key] > highestCount) {
            highestCount = counter[key];
            mostFrequent = Number(key);
        }
    }
    return mostFrequent;
};

console.log(findMostFrequent(numbers));