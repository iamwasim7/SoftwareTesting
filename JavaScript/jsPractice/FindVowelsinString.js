/*Write a function called countVowels(word) that counts how many vowels are present.
Vowels: a, e, i, o, u (both uppercase and lowercase). */

let word = "JavaScript";

function countVowels(word){
    let vowelCount =0;
    for (let i = 0; i < word.length; i++) {
        let vowels = "aeiouAEIOU"
        if (vowels.includes(word[i])) {
            vowelCount ++;
        }  
    }
    return vowelCount;
}

console.log(countVowels(word));