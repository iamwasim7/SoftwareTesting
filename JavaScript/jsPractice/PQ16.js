//Separate Even and Odd Numbers
//Write a function called separateEvenOdd(numbers) that separates even and odd numbers into two different arrays.
let numbers = [10, 15, 20, 25, 30, 35, 40, 45];

function separateEvenOdd(numbers){
    let odd = [];
    let even = [];

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            even.push(numbers[i]);
        }else if (numbers[i] % 2 !== 0){
            odd.push(numbers[i]);
        };
    };
    return {
        odd: odd,
        even: even
    };
};

console.log(separateEvenOdd(numbers));