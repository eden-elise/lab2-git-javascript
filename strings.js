/**
 * String utilities for learning purposes
 * @file 'strings.js'
 * @author 'Eden Tripp'
 */

/**
 * Reverse a string
 * @param {string} str - string to reverse
 * @returns {string} Reverse string
 */
export function reverse(str) {
    if (typeof str !== "string") {
        throw new TypeError('str must be a string');
    }
    return str.split('').reverse().join('');
}


/**
 * Capitalize the first letter of a string
 * @param {string} str - string to capitalize
 * @returns {string} Capitalized string
 */
export function capitalize(str){
    return "stubbed";
}

/**
 * Count vowels in a string
 * @param {string} str - String to count vowels in
 * @returns {number} Number of vowels
 */
export function countVowels(str) {
    return "stubbed";
}

/**
 * Checks if string is a palindrome
 * @param {string} str - String to check
 * @returns {boolean} True if palindrome
 */
export function isPalindrome(str){
    return "stubbed";
}