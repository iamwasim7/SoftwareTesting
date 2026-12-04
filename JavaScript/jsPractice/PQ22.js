//Calculate total product price
/*Create a function named calculateTotal that returns the sum of all product prices.
Requirements:
1. Use a for loop.
2. Use a variable to store the running total.
3. Return the total. */

let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 25000 },
    { name: "Tablet", price: 30000 },
    { name: "Monitor", price: 18000 },
    { name: "Keyboard", price: 3000 }
];

function calculateTotal(products){
    let sum = 0;
    for (let i = 0; i < products.length; i++) {
        sum += products[i].price;   
    }
    return sum;

};

console.log(calculateTotal(products));