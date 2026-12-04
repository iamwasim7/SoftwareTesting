//Count vowels in a string
//Create a function named countVowels that counts the vowels (a, e, i, o, u) in the string.
/*Requirements:
1. Use a loop.
2. Count both uppercase and lowercase vowels.
3. Return the count. */

let text = "JavaScript Automation";
function countVowels(text){
    let vowels = "aeiou";
    let vowelsCount = 0;
    for (let i = 0; i < text.length; i++) {
        if (vowels.includes(text[i].toLowerCase())) {
            vowelsCount++
        }
    }
    return vowelsCount;
};

console.log(countVowels(text));



