/*Count Word Occurrences
Let's return to a problem you struggled with earlier, but this time try applying what you've learned. 
Write a function called countFruits(fruits) that counts how many times each fruit appears.
Requirements
1. Create an empty object.
2. Loop through the fruits array.
3. Check whether the current fruit already exists in the object.
4. If it exists, increase its count.
5. Otherwise, initialize its count to 1.
6. Return the object after the loop.*/

let fruits = ["Apple", "Banana", "Apple", "Orange", "Banana", "Apple"];

function countFruits(fruits){
    let eachFruits = {};
    for (let i = 0; i < fruits.length; i++) {
        if (eachFruits[fruits[i]]) {
            eachFruits[fruits[i]]++;
        }else{
            eachFruits[fruits[i]] = 1;
        };
    };
    return eachFruits;
};

console.log(countFruits(fruits));