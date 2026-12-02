//Count Positive Numbers
let numbers = [10, -5, 20, -8, 0, 15, -3];

function countPositiveNum(numbers){
    let positiveNum = 0;
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > 0) {
            positiveNum ++;
        }
    }
    return positiveNum;
};

console.log(countPositiveNum(numbers));