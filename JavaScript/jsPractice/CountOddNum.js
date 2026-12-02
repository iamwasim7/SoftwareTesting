//Count Odd Numbers
let numbers = [11, 20, 35, 40, 55, 60, 73];

function countOddNum(numbers){
    let oddNums = 0;
    for (let i = 0; i < numbers.length; i++) {
        if(numbers[i] % 2 !== 0){
            oddNums ++;
        } 
    }
    return oddNums;
};

console.log(countOddNum(numbers));