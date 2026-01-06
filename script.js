let result = document.getElementById('result');
let operator = '';
let firstOperand = '';

function appendNumber(number) {
    result.value += number;
}

function setOperator(op) {
    operator = op;
    firstOperand = result.value;
    result.value = '';
}

function clearResult() {
    result.value = '';
    operator = '';
    firstOperand = '';
}

function calculateResult() {
    let secondOperand = result.value;
    let finalResult = 0;
    switch (operator) {
        case '+':
            finalResult = parseFloat(firstOperand) + parseFloat(secondOperand);
            break;
        case '-':
            finalResult = parseFloat(firstOperand) - parseFloat(secondOperand);
            break;
        case '*':
            finalResult = parseFloat(firstOperand) * parseFloat(secondOperand);
            break;
        case '/':
            finalResult = parseFloat(firstOperand) / parseFloat(secondOperand);
            break;
    }
    result.value = finalResult;
}