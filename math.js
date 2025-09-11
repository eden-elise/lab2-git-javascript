// math utility functions

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error('Cannot divide by zero');
    }
    return a / b;
}

//Test the functions with console.log
console.log('Test Math Functions');
console.log('add(3, 5) =', add(3, 5));
console.log('subtract(10, 4) =', subtract(10, 4));
console.log('multiply(3, 7) =', multiply(3, 7));
console.log('divide(20, 4) =', divide(20, 4));

