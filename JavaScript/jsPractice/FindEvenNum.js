//Find Even Numbers
let numbers = [10, 15, 20, 25, 30];

function evenNum(numbers) {
    let evenNumbers = []
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 ===0) {
            evenNumbers.push(numbers[i]);
            
        }    
    }
    return evenNumbers;
};

console.log(evenNum(numbers));