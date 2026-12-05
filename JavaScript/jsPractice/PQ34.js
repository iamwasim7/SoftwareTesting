//Move all zeros to the end
//Write a function moveZeros(numbers) that moves all zeros to the end while keeping the order of the other numbers unchanged.
/*Requirements:
1. Use a loop.
2. Preserve the original order of non-zero numbers.
3. Return a new array. */

let numbers = [0, 5, 0, 12, 8, 0, 3, 15];

function moveZeros(numbers) {
    let nonZeros = [];
    let zeros = [];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] ===  0) {
            zeros.push(numbers[i]);
        } else{
            nonZeros.push(numbers[i]);
        };
    }const newArray = [...nonZeros, ...zeros];
    return newArray;
};

console.log(moveZeros(numbers));