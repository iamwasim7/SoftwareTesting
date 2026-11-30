//Reverse a String
//Write a function called reverseString(text) that returns the reversed string.
let text = "Playwright";
function reverseString(text){
    let reversed = "";
    for (let i = text.length - 1; i >= 0; i--) {
        reversed += text[i];     
    }
    return reversed;
};

console.log(reverseString(text));
