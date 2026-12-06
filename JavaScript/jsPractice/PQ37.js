//Find the frequency of each number
//Write a function countFrequency(numbers) that counts how many times each number appears.

let numbers = [2, 3, 2, 5, 3, 2, 8, 5, 8, 8];

function countFrequency(numbers) {
    let frequency = {};
    for (let i = 0; i < numbers.length; i++) {
        if (frequency[numbers[i]]) {
            frequency[numbers[i]]++
        } else {
            frequency[numbers[i]] = 1;
    }
    }
    return frequency;
};

console.log(countFrequency(numbers));