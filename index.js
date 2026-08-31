// Get the input fields
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");

// Get the buttons
const add = document.getElementById("add");
const subtract = document.getElementById("subtract");
const multiply = document.getElementById("multiply");
const divide = document.getElementById("divide");

// Get the result paragraph
const result = document.getElementById("result");

// Addition function
function addition(a, b) {
    return a + b;
}

// Subtraction function
function subtraction(a, b) {
    return a - b;
}

// Multiplication function
function multiplication(a, b) {
    return a * b;
}

// Division function
function division(a, b) {
    return a / b;
}

// Addition button
add.addEventListener("click", function() {
    let number1 = Number(num1.value);
    let number2 = Number(num2.value);

    result.textContent = "Result: " + addition(number1, number2);
});

// Subtraction button
subtract.addEventListener("click", function() {
    let number1 = Number(num1.value);
    let number2 = Number(num2.value);

    result.textContent = "Result: " + subtraction(number1, number2);
});

// Multiplication button
multiply.addEventListener("click", function() {
    let number1 = Number(num1.value);
    let number2 = Number(num2.value);

    result.textContent = "Result: " + multiplication(number1, number2);
});

// Division button
divide.addEventListener("click", function() {
    let number1 = Number(num1.value);
    let number2 = Number(num2.value);

    if (number2 === 0) {
        result.textContent = "Cannot divide by zero";
    } else {
        result.textContent = "Result: " + division(number1, number2);
    }
});