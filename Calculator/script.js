const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const calculator = document.querySelector('.calculator');
let currentInput = '';
let shouldResetDisplay = false;
let lastOperator = null;

function updateDisplay() {
  display.value = currentInput || '0';
}

function clearCalculator() {
  currentInput = '';
  shouldResetDisplay = false;
  lastOperator = null;
  updateDisplay();
}

function showError(message = 'Error') {
  currentInput = message;
  updateDisplay();
  calculator.classList.add('shake');
  setTimeout(() => {
    calculator.classList.remove('shake');
    currentInput = '';
    updateDisplay();
  }, 1000);
}

function formatResult(result) {
 
  if (!isFinite(result)) {
    return 'Error';
  }
  
 
  const rounded = Math.round(result * 100000000) / 100000000;
  
  
  if (Math.abs(rounded) >= 1000000000) {
    return rounded.toExponential(6);
  }
  
  
  return rounded.toString();
}

function calculate() {
  try {
    if (!currentInput) {
      return;
    }
    
    
    let expression = currentInput
      .replace(/÷/g, '/')
      .replace(/×/g, '*')
      .replace(/−/g, '-');
    
    
    if (/[+\-*/]$/.test(expression)) {
      showError('Invalid');
      return;
    }
    
    
    const result = Function('"use strict"; return (' + expression + ')')();
    
    
    currentInput = formatResult(result);
    shouldResetDisplay = true;
    updateDisplay();
    
  } catch (error) {
    showError('Error');
  }
}

function handleOperator(operator) {
  if (currentInput === '' && operator !== '-') {
    return;
  }
  
  
  if (/[+\-×÷]$/.test(currentInput)) {
    currentInput = currentInput.slice(0, -1) + operator;
  } else {
    currentInput += operator;
  }
  
  shouldResetDisplay = false;
  updateDisplay();
}

function handleNumber(number) {
  if (shouldResetDisplay) {
    currentInput = number;
    shouldResetDisplay = false;
  } else {
    if (currentInput === '0' && number !== '.') {
      currentInput = number;
    } else {
      currentInput += number;
    }
  }
  updateDisplay();
}

function handleDecimal() {
  if (shouldResetDisplay) {
    currentInput = '0.';
    shouldResetDisplay = false;
  } else {
    
    const parts = currentInput.split(/[+\-×÷]/);
    const currentNumber = parts[parts.length - 1];
    
    if (!currentNumber.includes('.')) {
      currentInput += currentInput === '' ? '0.' : '.';
    }
  }
  updateDisplay();
}

function backspace() {
  if (currentInput.length > 0) {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
  }
}


buttons.forEach(button => {
  button.addEventListener('click', () => {
    const btnValue = button.textContent;
    
    
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
      button.style.transform = '';
    }, 100);
    
    if (button.id === 'clear') {
      clearCalculator();
      return;
    }
    
    if (button.id === 'equal') {
      calculate();
      return;
    }
    
    if (button.classList.contains('operator')) {
      handleOperator(btnValue);
      return;
    }
    
    if (button.classList.contains('number')) {
      if (btnValue === '.') {
        handleDecimal();
      } else {
        handleNumber(btnValue);
      }
      return;
    }
  });
});


document.addEventListener('keydown', (event) => {
  const key = event.key;
  
  
  if (/[0-9+\-*/.=]/.test(key) || key === 'Enter' || key === 'Backspace' || key === 'Escape') {
    event.preventDefault();
  }
  
  
  if (/[0-9]/.test(key)) {
    handleNumber(key);
  }
  
  else if (key === '+') {
    handleOperator('+');
  }
  else if (key === '-') {
    handleOperator('−');
  }
  else if (key === '*') {
    handleOperator('×');
  }
  else if (key === '/') {
    handleOperator('÷');
  }
  
  else if (key === 'Enter' || key === '=') {
    calculate();
  }
  else if (key === 'Backspace') {
    backspace();
  }
  else if (key === 'Escape' || key.toLowerCase() === 'c') {
    clearCalculator();
  }
  else if (key === '.') {
    handleDecimal();
  }
});


updateDisplay();