//Find the Smallest Number

let numbers = [45, 12, 78, 5, 30, 19];

function findSamllestNum(numbers){
    let Smallest = numbers[0]
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] < Smallest) {
            Smallest = numbers[i];
        } 
    }
    return Smallest;
};

console.log(findSamllestNum(numbers))