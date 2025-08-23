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

function hasCapitalLetters(str) {
  return /[A-Z]/.test(str);
}

function isUpperCase(char) {
    return char === char.toUpperCase();
}

function isNotPunctuation(str) {
    const regex = /[^a-zA-Z]/; 
    return !regex.test(str);
}

function caesarCipher(string, shift) {
    let finalString = "";

    for (let i = 0; i < string.length; i++) {
        let char = string[i];

        if (/[a-zA-Z]/.test(char)) {
            let isUpper = char === char.toUpperCase();
            let base = isUpper ? "A".charCodeAt(0) : "a".charCodeAt(0);
            let code = char.charCodeAt(0);

            // Shift within alphabet (wrap around with % 26)
            let shiftedCode = ((code - base + shift) % 26 + 26) % 26 + base;
            finalString += String.fromCharCode(shiftedCode);
        } else {
            // Keep punctuation and spaces unchanged
            finalString += char;
        }
    }

    return finalString;
}

function findAverage(arr) {
    let totalSum = 0;
    for (let i = 0; i < arr.length; i++) {
        totalSum += arr[i];
    }
    return totalSum / arr.length;
}

function analyzeArray(arr) {
    let average = findAverage(arr);
    let minimumValue = Math.min(...arr);
    let maximumValue = Math.max(...arr);
    let length = arr.length;
    return {
        average: average,
        min: minimumValue,
        max: maximumValue,
        length: length
    }
}


module.exports = { capitalize, reverseString, calculator, caesarCipher, analyzeArray };