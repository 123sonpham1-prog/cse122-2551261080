
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypadEl = document.getElementById("keypad");

let expression = "";
let justCalculated = false;
let previewResult = "0";

function formatNumber(number) {
  const rounded = Math.round(number * 1e10) / 1e10;
  return String(rounded);
}

// Safe expression parser: no eval, supports + − × ÷ %, () and decimals.
function calculateExpression(input) {
  const s = input.replace(/\s+/g, "");
  if (!s) {
    return null;
  }

  let i = 0;

  function isDigit(c) {
    return c >= "0" && c <= "9";
  }

  function parsePrimary() {
    if (i >= s.length) {
      throw new Error("Missing operand");
    }

    if (s[i] === "(") {
      i++;
      const value = parseExpression();
      if (s[i] !== ")") {
        throw new Error("Missing closing parenthesis");
      }
      i++;
      return value;
    }

    const start = i;
    let hasDecimal = false;

    while (i < s.length && (isDigit(s[i]) || (s[i] === "." && !hasDecimal))) {
      if (s[i] === ".") {
        hasDecimal = true;
      }
      i++;
    }

    if (start === i) {
      throw new Error("Invalid character");
    }

    const number = Number(s.slice(start, i));
    if (!Number.isFinite(number)) {
      throw new Error("Invalid number");
    }
    return number;
  }

  function parseFactor() {
    let sign = 1;

    while (i < s.length && (s[i] === "+" || s[i] === "-" || s[i] === "−")) {
      if (s[i] === "-" || s[i] === "−") {
        sign = -sign;
      }
      i++;
    }

    let value = parsePrimary() * sign;

    while (i < s.length && s[i] === "%") {
      i++;
      value /= 100;
    }

    return value;
  }

  function parseTerm() {
    let value = parseFactor();

    while (i < s.length && (s[i] === "×" || s[i] === "÷")) {
      const operator = s[i];
      i++;
      const right = parseFactor();

      if (operator === "÷") {
        if (right === 0) {
          throw new Error("Cannot divide by zero");
        }
        value /= right;
      } else {
        value *= right;
      }
    }

    return value;
  }

  function parseExpression() {
    let value = parseTerm();

    while (i < s.length && (s[i] === "+" || s[i] === "-" || s[i] === "−")) {
      const operator = s[i];
      i++;
      const right = parseTerm();
      value = operator === "+" ? value + right : value - right;
    }

    return value;
  }

  const result = parseExpression();

  if (i !== s.length) {
    throw new Error("Incomplete expression");
  }

  if (!Number.isFinite(result)) {
    throw new Error("Invalid result");
  }

  return result;
}

function formatExpression(input) {
  return input
    .replace(/\s+/g, "")
    .replace(/([+−×÷])/g, " $1 ")
    .replace(/\s+/g, " ")
    .trim();
}

function updatePreview() {
  expressionEl.textContent = formatExpression(expression);

  if (!expression) {
    previewResult = "0";
    resultEl.textContent = "0";
    resultEl.classList.remove("error");
    return;
  }

  try {
    const result = calculateExpression(expression);
    previewResult = formatNumber(result);
    resultEl.textContent = previewResult;
    resultEl.classList.remove("error");
  } catch (error) {
    // Incomplete expression: keep the previous preview result.
  }
}

function clearAll() {
  expression = "";
  justCalculated = false;
  previewResult = "0";
  resultEl.classList.remove("error");
  updatePreview();
}

function deleteLastCharacter() {
  if (justCalculated) {
    clearAll();
    return;
  }

  expression = expression.slice(0, -1);
  updatePreview();
}

function calculateResult() {
  if (!expression) {
    resultEl.textContent = "0";
    return;
  }

  try {
    const result = calculateExpression(expression);
    const resultText = formatNumber(result);

    expressionEl.textContent = formatExpression(expression) + " =";
    resultEl.textContent = resultText;
    resultEl.classList.remove("error");

    expression = resultText;
    previewResult = resultText;
    justCalculated = true;
  } catch (error) {
    resultEl.textContent = error.message === "Cannot divide by zero"
      ? "Cannot divide by zero"
      : "Invalid expression";

    resultEl.classList.add("error");
    justCalculated = false;
  }
}

function isOperator(character) {
  return ["+", "−", "×", "÷", "%", ")"].includes(character);
}

function handleInput(value) {
  if (value === "C") {
    clearAll();
    return;
  }

  if (value === "=") {
    calculateResult();
    return;
  }

  if (justCalculated) {
    if (isOperator(value)) {
      justCalculated = false;
    } else {
      expression = "";
    }
    justCalculated = false;
  }

  expression += value;
  updatePreview();
}

keypadEl.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-value]");

  if (!button) {
    return;
  }

  handleInput(button.dataset.value);
  button.blur();
});

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (event.target && event.target.tagName === "BUTTON" &&
      (key === "Enter" || key === " ")) {
    return;
  }

  if (/^[0-9.]$/.test(key)) {
    handleInput(key);
  } else if (key === "+" || key === "%" || key === "(" || key === ")") {
    event.preventDefault();
    handleInput(key);
  } else if (key === "-") {
    event.preventDefault();
    handleInput("−");
  } else if (key === "*") {
    handleInput("×");
  } else if (key === "/") {
    event.preventDefault();
    handleInput("÷");
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleInput("=");
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    handleInput("C");
  } else if (key === "Backspace") {
    event.preventDefault();
    deleteLastCharacter();
  }
});

clearAll();
