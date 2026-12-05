//Find the second smallest number

let numbers = [45, 12, 78, 5, 30, 19, 8];

function secondSmallest(numbers) {
    let smallest = numbers[0];
    let secSmallest = numbers[1];

    if (smallest > secSmallest) {
        let temp = smallest;
        smallest = secSmallest;
        secSmallest = temp;
    }

    for (let i = 2; i < numbers.length; i++) {
        if (numbers[i] < smallest) {
            secSmallest = smallest;
            smallest = numbers[i];
        } else if (numbers[i] > smallest && numbers[i] < secSmallest) {
            secSmallest = numbers[i];
        }
    }

    return secSmallest;
}

console.log(secondSmallest(numbers));