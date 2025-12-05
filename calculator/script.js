// Basic math functions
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
        return "Nice try! 😏";
    }
    return a / b;
}

// Operate function that calls the appropriate math function
function operate(operator, a, b) {
    a = parseFloat(a);
    b = parseFloat(b);
    
    switch(operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            return null;
    }
}

// Calculator state variables
let firstNumber = '';
let secondNumber = '';
let currentOperator = null;
let shouldResetDisplay = false;

// DOM elements
const display = document.getElementById('display');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.getElementById('equals');
const clearButton = document.getElementById('clear');
const decimalButton = document.getElementById('decimal');
const backspaceButton = document.getElementById('backspace');

// Update display
function updateDisplay(value) {
    display.textContent = value;
}

// Round long decimals
function roundResult(number) {
    return Math.round(number * 100000000) / 100000000;
}

// Handle number input
function inputNumber(number) {
    if (display.textContent === '0' || shouldResetDisplay) {
        display.textContent = number;
        shouldResetDisplay = false;
    } else {
        display.textContent += number;
    }
    
    // Update decimal button state
    updateDecimalButton();
}

// Handle operator input
function inputOperator(operator) {
    // If we already have an operator and both numbers, evaluate first
    if (currentOperator !== null && !shouldResetDisplay) {
        secondNumber = display.textContent;
        const result = operate(currentOperator, firstNumber, secondNumber);
        
        if (typeof result === 'string') {
            updateDisplay(result);
            clear();
            return;
        }
        
        updateDisplay(roundResult(result));
        firstNumber = roundResult(result).toString();
    } else {
        firstNumber = display.textContent;
    }
    
    currentOperator = operator;
    shouldResetDisplay = true;
    
    // Visual feedback for operator
    highlightOperator(operator);
}

// Handle equals
function calculate() {
    if (currentOperator === null || shouldResetDisplay) {
        return;
    }
    
    secondNumber = display.textContent;
    const result = operate(currentOperator, firstNumber, secondNumber);
    
    if (typeof result === 'string') {
        updateDisplay(result);
        clear();
        return;
    }
    
    updateDisplay(roundResult(result));
    firstNumber = roundResult(result).toString();
    currentOperator = null;
    shouldResetDisplay = true;
    
    // Remove operator highlight
    removeOperatorHighlight();
}

// Clear calculator
function clear() {
    firstNumber = '';
    secondNumber = '';
    currentOperator = null;
    shouldResetDisplay = false;
    updateDisplay('0');
    removeOperatorHighlight();
    updateDecimalButton();
}

// Handle decimal input
function inputDecimal() {
    if (shouldResetDisplay) {
        display.textContent = '0';
        shouldResetDisplay = false;
    }
    
    if (!display.textContent.includes('.')) {
        display.textContent += '.';
    }
    
    updateDecimalButton();
}

// Update decimal button state
function updateDecimalButton() {
    if (display.textContent.includes('.')) {
        decimalButton.disabled = true;
    } else {
        decimalButton.disabled = false;
    }
}

// Backspace function
function backspace() {
    if (shouldResetDisplay) {
        return;
    }
    
    if (display.textContent.length === 1 || display.textContent === 'Error') {
        display.textContent = '0';
    } else {
        display.textContent = display.textContent.slice(0, -1);
    }
    
    updateDecimalButton();
}

// Visual feedback for operators
function highlightOperator(operator) {
    removeOperatorHighlight();
    operatorButtons.forEach(button => {
        if (button.dataset.operator === operator) {
            button.classList.add('active');
        }
    });
}

function removeOperatorHighlight() {
    operatorButtons.forEach(button => {
        button.classList.remove('active');
    });
}

// Event listeners for buttons
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        inputNumber(button.dataset.number);
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        inputOperator(button.dataset.operator);
    });
});

equalsButton.addEventListener('click', calculate);
clearButton.addEventListener('click', clear);
decimalButton.addEventListener('click', inputDecimal);
backspaceButton.addEventListener('click', backspace);

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        inputNumber(e.key);
    } else if (e.key === '.') {
        inputDecimal();
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        inputOperator(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        clear();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
    }
});

// Initialize
updateDecimalButton();