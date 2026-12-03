//Find Numbers Greater Than 50
/*Your task: Write a function called getNumbersAbove50(numbers) that returns a new array containing only numbers greater than 50. */


let numbers = [25, 60, 45, 80, 35, 90, 50];

function getNumbersAbove50(numbers){
    let numAbove50 = [];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > 50) {
            numAbove50.push(numbers[i])
        }  
    }
    return numAbove50;
};

console.log(getNumbersAbove50(numbers));
