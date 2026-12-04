//Reverse a string
/*Requirements:
1. Use a loop.
2. Don't use .reverse().
3. Return the reversed string. */

let text = "Playwright";

function reverseString(text) {
    let reversedString = "" 
    for (let i = 9; i >= 0; i--) {
        reversedString += text[i]; 
    }
    return reversedString;
};

console.log(reverseString(text));