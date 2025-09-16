/**
 * Array utilities for Lab 2
 * @file 'arrays.js
 * @author 'Eden Tripp'
 */

/**
 * Sum all elements in array
 * @param {number[]} arr - Array of numbers
 * @returns {number} Sum of all elements
 */
export function sum(arr){
    if (!Array.isArray(arr)) {
        throw new Error('Input should be an array');
    }
    return arr.reduce((acc, num) => acc + num, 0);
}

