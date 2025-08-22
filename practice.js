// Code
let alphabet = "abcdefghijklmnopqrstuvwxyz"

function capitalize(string) {
    if (string.length === 0) {
        return "please input a string";
    }
    let firstLetter = string[0].toUpperCase();
    let restOfString = string.substring(1);
    return firstLetter + restOfString;
}

function reverseString(string) {
    return string.split('').reverse().join('');
}

let calculator = {
    add(a, b) {
        if ((typeof a === 'number') && (typeof b === 'number')) {
            return a + b;
        } else {
            return "You must only input numbers!";
        }
    },
    subtract(a, b) {
        if ((typeof a === 'number') && (typeof b === 'number')) {
            return a - b;
        } else {
            return "You must only input numbers!";
        }
    },
    divide(a, b) {
        if ((typeof a === 'number') && (typeof b === 'number')) {
            return a / b;
        } else {
            return "You must only input numbers!";
        }
    },
    multiply(a, b) {
        if ((typeof a === 'number') && (typeof b === 'number')) {
            return a * b;
        } else {
            return "You must only input numbers!";
        }
    }
}

function caesarCipher(string, shift) {
    let finalString;
    for (let i = 0; i < string.length; i++) {
        let index = alphabet.indexOf(string[i]);
        if (finalString === undefined) {
            if (alphabet[index + shift] === undefined) {
                // Find out how much it wraps
                let undefinedIndex = index + shift;
                let wrappedIndex = undefinedIndex - 25;
                wrappedIndex--;
                finalString = alphabet[wrappedIndex];
            } else {
                finalString = alphabet[index + shift];
            }
        } else {
            if (alphabet[index + shift] === undefined) {
                let undefinedIndex = index + shift;
                let wrappedIndex = undefinedIndex - 25;
                wrappedIndex--;
                finalString = finalString + alphabet[wrappedIndex];
            } else {
                finalString = finalString + alphabet[index + shift];
            }
        }
    }
    return finalString;
}

module.exports = { capitalize, reverseString, calculator, caesarCipher };