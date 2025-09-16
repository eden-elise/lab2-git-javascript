/**
 * Math utilities for learning purposes
 * @file 'math.js'
 * @author 'Eden Tripp'
 */

/**
 * Add two numbers
 * @param {number} a - First Number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 */
export function add(a, b) {
    if ((typeof a !== "number") || (typeof b !== "number")) {
        throw new Error("Cannot add strings!");
    }
    return a + b;
}

/**
 * Subtract two numbers
 * @param {number} a - First Number
 * @param {number} b - Second number
 * @returns {number} Difference of a and b
 */
export function subtract(a, b) {
    return a - b;
}

/**
 * Multiply two numbers
 * @param {number} a - First Number
 * @param {number} b - Second number
 * @returns {number} Product of a and b
 */
export function multiply(a, b) {
    return a * b;
}

/**
 * Divide two numbers
 * @param {number} a - First Number
 * @param {number} b - Second number
 * @returns {number} Quotient
 * @throws {Error} If b is zero
 */
export function divide(a, b) {
    if (b === 0) {
        throw new Error('Cannot divide by zero');
    }
    return a / b;
}
/**
 * Raises a number to a power
 * @param {number} base - First Number
 * @param {number} power - power
 * @returns {number} base^power
 */
export function power(base, power) {
    return Math.pow(base, power);
}
/**
 * Takes the sqrt of a number
 * @param {number} n - Number
 * @returns {number} Sqrt(n)
 * @throws {Error} if n is less than 0
 */
export function sqrt(n) {
    if (n<0){
        throw new Error("Cannot calculate square root of negative number");
    }
    return Math.sqrt(n);
}

/**
 * Takes the factorial of a number n
 * @param {number} n - Number
 * @returns {number} n!
 * @throws {Error} if n is less than 0
 */
export function factorial(n) {
    if (n < 0) {
        throw new Error("Factorial not defined for negative number");
    }
    if (n===0 || n===1) return 1;
    let result = 1;
    for (let i=2; i<=n;i++) {
        result *= i;
    }
    return result;
}





