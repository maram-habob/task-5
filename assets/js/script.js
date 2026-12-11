// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"


function reverse_string(str) {
    if (str == null) {
        return null;
    }

    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}
console.log(reverse_string("javascript"));
/* console.log(reverse_string("1234"));
 */



// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false



function palindrome(str) {
    if (str == null) {
        return false;
    }
    let left = 0;
    let right = str.length - 1;
    while (left < right) {
        if (str[left] !== str[right]) {
        return false;
        }
        left++;
        right--;
    }
    return true;
}
console.log(palindrome("maram"));
/* console.log(palindrome("1221"));
console.log(palindrome("122")); */
console.log(palindrome("hello"));



// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9


function arrMax(arr) {
    let max = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] !== "number") {
            return "the array must contain only numbers";
        }
        if (arr[i] > max) {
        max = arr[i];
        }
    }
    return max;
}
console.log(arrMax([1, 5, 3, 9, 2]));
console.log(arrMax([1, 5, "a", 9, 2]));



// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120


/* function factorial(n){
    let result = 1
    for (let i = n; i >=1; i--){
        result *= i
    }
    return  result
    console.log (result)
}
let n = prompt("enter the number")
while(n<0){
    n = prompt("enter a positive number")
}
console.log(factorial(n)) */




/* or */

function factorial(n){
    let result = 1
    while(n<0){
        return "enter a positive number"
    }
    for (let i = n; i >=1; i--){
        result *= i
    }
    return  result
}
console.log(factorial(5))
console.log(factorial(0))
console.log(factorial(-2))



// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)


function prime(num) {
    if (typeof num !== "number" || num <= 1) {
        return "enter a positive number";
    }

    for (let i = 2; i * i <= num; i++) {
        if (num % i == 0) {
        return false;
        }
    }
    return true;
}
console.log(prime(7));
console.log(prime(10));
console.log(prime(-10));



// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function remove_duplicates(arr) {
    let unique = [];
    for (let i = 0; i < arr.length; i++) {
        let duplicates = false;
        for (let j = 0; j < unique.length; j++) {
            if (arr[i] === unique[j]) {
                duplicates = true;
                break;
            }
        }
        if (!duplicates) {
        unique[unique.length] = arr[i];
        }
    }
    return unique;
}
console.log(remove_duplicates([1, 2, 2, 3, 4, 4, 5]));



// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function missing_number(arr) {
    let sum = (100 * 101) / 2;
    let sum1 = 0;
    for (let i = 0; i < arr.length; i++) {
        sum1 += arr[i];
    }
    return sum - sum1;
    }
    let numbers = [];
    let index = 0;
    for (let i = 1; i <= 100; i++) {
    if (i !== 55) {
        numbers[index] = i;
        index++;
    }
}
console.log(missing_number(numbers));



// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"


function capitalize_words(sentence) {
    let result = "";
    let new_word = true;

    for (let i = 0; i < sentence.length; i++) {
        let char = sentence[i];
        let code = char.charCodeAt(0);
        if (char == " ") {
        result += char;
        new_word = true;
        } else if (new_word && code >= 97 && code <= 122) {
        result += String.fromCharCode(code - 32);
        new_word = false;
        } else {
        result += char;
        new_word = false;
        }
    }
    return result;
}
console.log(capitalize_words("hello world from javascript"));



// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function anagram(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    let counts = [];
    for (let i = 0; i < 26; i++) {
        counts[i] = 0;
    }
    // حساب تكرار حروف النص الأول (+) وحذف تكرار حروف النص الثاني (-)
    for (let i = 0; i < str1.length; i++) {
        let code1 = str1[i].charCodeAt(0);
        if (code1 >= 65 && code1 <= 90) code1 += 32;
        if (code1 >= 97 && code1 <= 122) {
        counts[code1 - 97]++;
        }

        let code2 = str2[i].charCodeAt(0);
        if (code2 >= 65 && code2 <= 90) code2 += 32;
        if (code2 >= 97 && code2 <= 122) {
        counts[code2 - 97]--;
        }
    }

    for (let i = 0; i < 26; i++) {
        if (counts[i] !== 0) {
        return false;
        }
    }

    return true;
}
console.log(anagram("listen", "silent"));
console.log(anagram("hello", "world"));  
console.log(anagram("MARAM", "ramam"));  



// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

function chunk_array(arr, size) {
    if (arr.length == 0 || size <= 0) {
        return [];
    }
    let result = [];
    let result_index = 0;

    for (let i = 0; i < arr.length; i += size) {
        let chunk = [];
        let chunk_index = 0;
        for (let j = i; j < i + size && j < arr.length; j++) {
        chunk[chunk_index] = arr[j];
        chunk_index++;
        }
        result[result_index] = chunk;
        result_index++;
    }
    return result;
}

console.log(chunk_array([1, 2, 3, 4, 5, 6, 7], 3));
console.log(chunk_array([1, 2, 3, 4, 5, 6, 7,8,9,10,11,12], 5));



// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function pair_with_sum(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] + arr[j] == target) {
            return [arr[i], arr[j]];
        }
        }
    }
    return null;
}

console.log(pair_with_sum([10, 5, 2, 7, 8, 3], 10));
console.log(pair_with_sum([10, 5, 2, 4, 2, 3], 10));



// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotate_left(arr, n) {
    let len = arr.length;
    if (len == 0) {
        return [];
    }
    let steps = ((n % len) + len) % len;
    let rotated = [];

    for (let i = 0; i < len; i++) {
        let new_index = (i - steps + len) % len;
        rotated[new_index] = arr[i];
    }
    return rotated;
}
console.log(rotate_left([1, 2, 3, 4, 5], 2));
console.log(rotate_left([1, 2, 3, 4, 5], -2));



// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

function intersect_arrays(arr1, arr2) {
    let result = [];
    let result_index = 0;

    for (let i = 0; i < arr1.length; i++) {
        let current = arr1[i];
        let found_arr2 = false;
        for (let j = 0; j < arr2.length; j++) {
        if (arr2[j] == current) {
            found_arr2 = true;
            break;
        }
        }
        let already_result = false;
        for (let k = 0; k < result_index; k++) {
        if (result[k] == current) {
            already_result = true;
            break;
        }
        }
        if (found_arr2 && !already_result) {
        result[result_index] = current;
        result_index++;
        }
    }
    return result;
}

console.log(intersect_arrays([1, 2, 3, 4], [3, 4, 5, 6]));
console.log(intersect_arrays([1, 3, 3, 4], [3, 4, 5, 6]));



// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

function count_char_frequency(str) {
        let freq = {};
        for (let i = 0; i < str.length; i++) {
            let char = str[i];
            if (freq[char] !== undefined) {
            freq[char] = freq[char] + 1;
            } else {
            freq[char] = 1;
            }
        }
        return freq;
}
console.log(count_char_frequency("hello"));
console.log(count_char_frequency("maram"));



// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flatten_array(arr) {
    let result = [];
    let result_index = 0;

    function helper(current_arr) {
        for (let i = 0; i < current_arr.length; i++) {
        let item = current_arr[i];

        if (Array.isArray(item)) {
            helper(item);
        } else {
            result[result_index] = item;
            result_index++;
        }
        }
    }
    helper(arr);
    return result;
}

console.log(flatten_array([1, [2, 3], [4, [5, 6]]]));
console.log(flatten_array(["mn", ["kj", "mn"], [4, 5, 6]]));



// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function longest_word(sentence) {
    let current_word = "";
    let longest_word = "";
    for (let i = 0; i < sentence.length; i++) {
        let char = sentence[i];

        if (char !== " ") {
        current_word += char;
        } else {
        if (current_word.length > longest_word.length) {
            longest_word = current_word;
        }
        current_word = "";
        }
    }

    if (current_word.length > longest_word.length) {
        longest_word = current_word;
    }

    return longest_word;
}

console.log(longest_word("The quick brown fox jumped over the lazy dog"));
console.log(longest_word("The quick brown fox over the lazy dog"));



// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'


function Most_frequent(arr) {
    if (arr.length == 0) {
        return null;
    }

    let freq = {};
    let max_count = 0;
    let most_requent = arr[0];

    for (let i = 0; i < arr.length; i++) {
        let item = arr[i];

        if (freq[item] !== undefined) {
        freq[item] = freq[item] + 1;
        } else {
        freq[item] = 1;
        }

        if (freq[item] > max_count) {
        max_count = freq[item];
        most_requent = item;
        }
    }
    return most_requent;
}
console.log(Most_frequent([1, 2, 3, 2, 2, 4, 5, 2]));
console.log(Most_frequent(['a', 'b', 'c', 'a', 'b', 'a']));




// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sort_by_age(arr) {
    let len = arr.length;
    let result = [];
    for (let i = 0; i < len; i++) {
        result[i] = arr[i];
    }
    for (let i = 0; i < len - 1; i++) {
        for (let j = 0; j < len - 1 - i; j++) {
        if (result[j].age > result[j + 1].age) {
            let temp = result[j];
            result[j] = result[j + 1];
            result[j + 1] = temp;
        }
        }
    }
    return result;
}
const people = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
];
console.log(sort_by_age(people));



// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)


function first_non_repeating_char(str) {
    let freq = {};
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        if (freq[char] !== undefined) {
        freq[char] = freq[char] + 1;
        } else {
        freq[char] = 1;
        }
    }
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        if (freq[char] == 1) {
        return char;
        }
    }
    return null;
}
console.log(first_non_repeating_char("swiss"));
console.log(first_non_repeating_char("aabbcc"));



// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetric_difference(arr1, arr2) {
    let result = [];
    let result_index = 0;
    function contains(array, length, value) {
        for (let i = 0; i < length; i++) {
        if (array[i] == value) {
            return true;
        }
        }
        return false;
    }
    for (let i = 0; i < arr1.length; i++) {
        let item = arr1[i];
        if (!contains(arr2, arr2.length, item) && !contains(result, result_index, item)) {
        result[result_index] = item;
        result_index++;
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        let item = arr2[i];
        if (!contains(arr1, arr1.length, item) && !contains(result, result_index, item)) {
        result[result_index] = item;
        result_index++;
        }
    }
    return result;
}
console.log(symmetric_difference([1, 2, 3], [3, 4, 5]));
console.log(symmetric_difference([1, "m", 3], [3, -4, 5]));