//Find the most expensive product
/*Requirements:
1. Create a function named findMostExpensive.
2. Use a for loop.
3. Return the complete product object, not just its price.
4. Don't use .sort(). */

let products = [
    { name: "Monitor", price: 18000 },
    { name: "Mobile", price: 25000 },
    { name: "Tablet", price: 30000 },
    { name: "Laptop", price: 50000 },
    { name: "Keyboard", price: 3000 }
];

function findMostExpensive(products){
    let mostExpensive = products[0];
    for (let i = 0; i < products.length; i++) {
        if (products[i].price > mostExpensive.price) {
            mostExpensive = products[i]
        }   
    }
    return mostExpensive;
};


console.log(findMostExpensive(products));