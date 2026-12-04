//Count even numbers
//Create a function named countEven that counts even numbers between 1 and 20 using a while loop.

let i = 1;
let count = 0;

function countEven(){
    while (i<=20) {
        if(i % 2 == 0){
            count++
        }
        i++;
    }
    return count;
};

console.log(countEven());