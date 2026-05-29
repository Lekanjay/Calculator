const input = document.querySelector("input");
const btn = document.querySelectorAll(".num");
const clearAll = document.querySelector(".erase-all");
const clear = document.querySelector(".erase");
const operatorBtn = document.querySelectorAll(".operator");
const equals = document.querySelector(".equals");
const decimal = document.querySelector(".decimal");

let resetDisplay = false;
btn.forEach((button) => {
  button.addEventListener("click", () => {
    if (resetDisplay) {
      input.value = "";
      resetDisplay = false;
    }
    input.value += button.textContent;
  });
});

operatorBtn.forEach((button) => {
  button.addEventListener("click", () => {
    if (resetDisplay) resetDisplay = false;
    const lastChar = input.value.slice(-1);
    const operator = ["+", "-", "*", "/"];
    if (operator.includes(lastChar)) {
      input.value = input.value.slice(0, -1) + button.textContent;
    } else {
      input.value += button.textContent;
    }
  });
});

clearAll.addEventListener("click", () => {
  input.value = "";
  resetDisplay = false;
});
clear.addEventListener("click", () => {
  input.value = input.value.slice(0, -1);
  resetDisplay = false;
});

decimal.addEventListener("click", (e) => {
  if (resetDisplay) {
    input.value = "";
    resetDisplay = false;
  }
  const lastChar = input.value.slice(-1);
  const dec = ".";
  if (dec.includes(lastChar)) {
    input.value = input.value.slice(0, -1) + dec;
  } else if (input.value.includes(dec)) {
    input.value = input.value;
  } else {
    input.value += dec;
  }
});
equals.addEventListener("click", () => {
  const expression = input.value.trim();
  const result = operate(expression);
  input.value = result;
  resetDisplay = true;
});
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
  return b === 0 ? "Error" : a / b;
}
function operate(expression) {
  try {
    const parts = expression.match(/[0-9]+|[+\-*/]/g);
    let result = parseFloat(parts[0]);
    if (isNaN(result)) return "Error";
    for (let i = 1; i < parts.length; i += 2) {
      const op = parts[i];
      const num = parseFloat(parts[i + 1]);

      if (isNaN(num)) return "Error";
      switch (op) {
        case "+":
          result = add(result, num);
          break;
        case "-":
          result = subtract(result, num);
          break;
        case "*":
          result = multiply(result, num);
          break;
        case "/":
          result = divide(result, num);
          break;
        case "%":
          result = percent(result, num);
          break;
      }
    }
    return Number.isInteger(result) ? result : parseFloat(result.toFixed(4));
  } catch (error) {
    return "Error";
  }
}
