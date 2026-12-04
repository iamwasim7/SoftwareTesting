//Filter products by price
//Task: Create a function named filterProducts that returns only products costing more than ₹20,000.
/*Requirements:
1. Use a for loop.
2. Create a new empty array.
3. Use an if condition to check the price.
4. Don't use .filter(). */


let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 25000 },
    { name: "Tablet", price: 30000 },
    { name: "Monitor", price: 18000 },
    { name: "Keyboard", price: 3000 }
];

function filterProducts(products){
    let expensiveProducts = [];
    for (let i = 0; i < products.length; i++) {
        if (products[i].price > 20000) {
            expensiveProducts.push(products[i]);
        }  
    }
    return expensiveProducts;
};

console.log(filterProducts(products));