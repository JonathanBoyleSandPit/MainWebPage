
const display = document.getElementById("display");
const previous = document.getElementById("previous");

let currentInput = "0";
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function enterNumber(number) {
    if (currentInput === "Error") {
        currentInput = "0";
    }

    if (waitingForSecondOperand) {
        currentInput = number === "." ? "0." : number;
        waitingForSecondOperand = false;
    } else if (number === "." && currentInput.includes(".")) {
        return;
    } else if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

function calculateResult() {
    const secondOperand = Number(currentInput);
    let result;

    if (operator === "+") {
        result = firstOperand + secondOperand;
    } else if (operator === "-") {
        result = firstOperand - secondOperand;
    } else if (operator === "×") {
        result = firstOperand * secondOperand;
    } else if (operator === "÷") {
        if (secondOperand === 0) {
            currentInput = "Error";
            previous.textContent = "Cannot divide by zero";
            firstOperand = null;
            operator = null;
            waitingForSecondOperand = true;
            updateDisplay();
            return;
        }

        result = firstOperand / secondOperand;
    }

    previous.textContent =
        `${firstOperand} ${operator} ${secondOperand} =`;

    currentInput = String(Number(result.toPrecision(12)));
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = true;

    updateDisplay();
}

function chooseOperator(nextOperator) {
    const inputValue = Number(currentInput);

    if (currentInput === "Error") return;

    if (operator && !waitingForSecondOperand) {
        calculateResult();
    }

    firstOperand = Number(currentInput);
    operator = nextOperator;
    waitingForSecondOperand = true;

    previous.textContent = `${firstOperand} ${operator}`;
}

function clearCalculator() {
    currentInput = "0";
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    previous.textContent = "";
    updateDisplay();
}

function deleteNumber() {
    if (waitingForSecondOperand || currentInput === "Error") return;

    currentInput = currentInput.length > 1
        ? currentInput.slice(0, -1)
        : "0";

    updateDisplay();
}

// Handle calculator button clicks

document.querySelectorAll(".calc-btn").forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {
            if (["+", "-", "×", "÷"].includes(value)) {
                chooseOperator(value);
            } else {
                enterNumber(value);
            }
        }

        if (action === "clear") clearCalculator();
        if (action === "delete") deleteNumber();
        if (action === "calculate" && operator !== null) {
            calculateResult();
        }
    });
});

// Keyboard support

document.addEventListener("keydown", event => {
    if (/^[0-9.]$/.test(event.key)) {
        enterNumber(event.key);
    } else if (event.key === "+") {
        chooseOperator("+");
    } else if (event.key === "-") {
        chooseOperator("-");
    } else if (event.key === "*") {
        chooseOperator("×");
    } else if (event.key === "/") {
        event.preventDefault();
        chooseOperator("÷");
    } else if (event.key === "Enter" || event.key === "=") {
        if (operator !== null) calculateResult();
    } else if (event.key === "Backspace") {
        deleteNumber();
    } else if (event.key === "Escape") {
        clearCalculator();
    }
});

updateDisplay();
