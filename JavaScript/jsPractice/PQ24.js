//Find the longest word
//Task: Create a function named findLongestWord that returns the longest word.
/*Requirements:
1. Use a for loop.
2. Use .length.
3. Return the word itself, not its length.
4. Don't use .sort(). */

let words = ["JavaScript", "Python", "Playwright", "Selenium", "Automation"];

function findLongestWord(words) {
    let intializer = words[0];
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > intializer.length) {
            intializer = words[i];
        }   
    }
    return intializer;
};

console.log(findLongestWord(words));