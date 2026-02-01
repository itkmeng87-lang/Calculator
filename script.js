let currentExpression = '';

function isOperator(ch) {
  return ['+', '-', '*', '/', '×', '÷'].includes(ch);
}

function appendNumber(number) {
  currentExpression += String(number);
  document.getElementById('result').value = currentExpression;
}

function appendOperator(operator) {
  const last = currentExpression.slice(-1);

  // If empty and operator is '-', allow negative start
  if (!currentExpression && operator === '-') {
    currentExpression = '-';
  } else if (isOperator(last)) {
    // If last char is operator:
    if (operator === '-' && last !== '-') {
      // allow something like "5 * -"
      currentExpression += operator;
    } else {
      // replace the last operator with the new one
      currentExpression = currentExpression.slice(0, -1) + operator;
    }
  } else {
    currentExpression += operator;
  }

  document.getElementById('result').value = currentExpression;
}

function calculateResult() {
  // avoid eval if expression ends with an operator
  if (!currentExpression || isOperator(currentExpression.slice(-1))) {
    document.getElementById('result').value = 'Error';
    return;
  }

  try {
    const expr = currentExpression.replace(/÷/g, '/').replace(/×/g, '*');
    const value = eval(expr); // keep minimal per your code; consider safer parser for production
    currentExpression = String(value);
    document.getElementById('result').value = currentExpression;
  } catch (e) {
    document.getElementById('result').value = 'Error';
  }
}

function clearResult() {
  currentExpression = '';
  document.getElementById('result').value = '';
}