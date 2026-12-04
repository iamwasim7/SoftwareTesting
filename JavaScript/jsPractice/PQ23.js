//Count products by price
/*Using the same products array, create a function named countExpensiveProducts.
Task: Count how many products have a price greater than ₹20,000. 
Requirements:
1. Use a for loop.
2. Use an if condition.
3. Return the count, not an array.*/

let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 25000 },
    { name: "Tablet", price: 30000 },
    { name: "Monitor", price: 18000 },
    { name: "Keyboard", price: 3000 }
];

function countExpensiveProducts(products){
    let count = 0;
    for (let i = 0; i < products.length; i++) {
        if (products[i].price > 20000) {
            count++
        };  
    }
    return count;
};

console.log(countExpensiveProducts(products));
