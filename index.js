/**
 * Main entry point for Lab 2
 * @file 'index.js'
 * @author 'Eden Tripp'
 */

import * as math from './math.js';
import * as strings from './strings.js';


//Test the functions with console.log
console.log('=== Test Math Module ===');
console.log('add(3, 5) =', math.add(3, 5));
console.log('subtract(10, 4) =', math.subtract(10, 4));
console.log('multiply(3, 7) =', math.multiply(3, 7));
console.log('divide(20, 4) =', math.divide(20, 4));
console.log('power(2, 8) =', math.power(2, 8)); //should be 256
console.log('sqrt(16) =', math.sqrt(16)); //should be 4
console.log('factorial(5) =',math.factorial(5));

console.log('\n=== Test String Module ===');
console.log('reverse("hello") = ', strings.reverse('hello));'))
console.log('capitalize("javascript") = ', strings.capitalize('javascript'));
console.log('countVowels("hello world") = ', strings.countVowels("hello world"));
console.log('isPalindrome("racecar") = ', strings.isPalindrome("racecar"));
console.log('isPalindrome("hello") = ', strings.isPalindrome("hello"));
