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

function power(base, power) {
    return Math.pow(base, power);
}

function sqrt(n) {
    if (n<0){
        throw new Error("Cannot calculate square root of a negative number");
    }
    return Math.sqrt(n);
}

function factorial(n) {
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



//Test the functions with console.log
console.log('Test Math Functions');
console.log('add(3, 5) =', add(3, 5));
console.log('subtract(10, 4) =', subtract(10, 4));
console.log('multiply(3, 7) =', multiply(3, 7));
console.log('divide(20, 4) =', divide(20, 4));
console.log('power(2, 8) =', power(2, 8)); //should be 256
console.log('sqrt(16) =', sqrt(16)); //should be 4
console.log('factorial(5) =',factorial(5));

