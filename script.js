const currentOperandTextElement = document.getElementById('current-operand');
const previousOperandTextElement = document.getElementById('previous-operand');

let currentOperand = '0';
let previousOperand = '';
let shouldResetScreen = false;

/**
 * Appends a number to the display
 */
function appendNumber(number) {
    if (currentOperand === '0' || shouldResetScreen) {
        currentOperand = number;
        shouldResetScreen = false;
    } else {
        // Prevent multiple decimal points
        if (number === '.' && currentOperand.includes('.')) return;
        currentOperand += number;
    }
    updateDisplay();
}

/**
 * Appends an operator
 */
function appendOperator(operator) {
    if (shouldResetScreen) shouldResetScreen = false;
    
    // If there's already a previous operand, calculate first
    if (previousOperand !== '') {
        calculate();
    }
    
    // Prevent starting with an operator (except minus)
    if (currentOperand === '0' && operator !== '-') return;
    
    previousOperand = `${currentOperand} ${getDisplayOperator(operator)}`;
    currentOperand = '0';
    updateDisplay();
}

/**
 * Helper to convert internal '*' and '/' to display symbols
 */
function getDisplayOperator(op) {
    if (op === '*') return '×';
    if (op === '/') return '÷';
    return op;
}

/**
 * Clears the calculation
 */
function clearDisplay() {
    currentOperand = '0';
    previousOperand = '';
    shouldResetScreen = false;
    updateDisplay();
}

/**
 * Deletes the last character
 */
function deleteChar() {
    if (shouldResetScreen) {
        clearDisplay();
        return;
    }
    if (currentOperand.length === 1) {
        currentOperand = '0';
    } else {
        currentOperand = currentOperand.slice(0, -1);
    }
    updateDisplay();
}

/**
 * Performs the calculation
 */
function calculate() {
    let result;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    
    if (isNaN(prev) || isNaN(current)) return;

    // Get the operator from previousOperand string
    const operator = previousOperand.split(' ')[1];

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '−':
        case '-':
            result = prev - current;
            break;
        case '×':
        case '*':
            result = prev * current;
            break;
        case '÷':
        case '/':
            if (current === 0) {
                alert("Cannot divide by zero!");
                clearDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    // Round to 8 decimal places to avoid float precision issues
    currentOperand = Math.round(result * 100000000) / 100000000;
    previousOperand = '';
    shouldResetScreen = true;
    updateDisplay();
}

/**
 * Updates the screen
 */
function updateDisplay() {
    currentOperandTextElement.innerText = currentOperand;
    previousOperandTextElement.innerText = previousOperand;
}

/**
 * Keyboard Support
 */
window.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9) appendNumber(e.key);
    if (e.key === '.') appendNumber('.');
    if (e.key === '=' || e.key === 'Enter') {
        e.preventDefault();
        calculate();
    }
    if (e.key === 'Backspace') deleteChar();
    if (e.key === 'Escape') clearDisplay();
    if (['+', '-', '*', '/'].includes(e.key)) {
        e.preventDefault();
        appendOperator(e.key);
    }
});

// Initial display setup
updateDisplay();
