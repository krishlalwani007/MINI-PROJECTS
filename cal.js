
const expressionDisplay = document.getElementById("expression");
const resultInput = document.getElementById("result");
const buttonsContainer = document.querySelector(".buttons");


let currentExpression = "";


buttonsContainer.addEventListener("click", (event) => {
  const target = event.target;
  if (!target.classList.contains("btn")) return;

  const value = target.getAttribute("data-value");
  const action = target.getAttribute("data-action");

  if (action === "clear") {
    handleClear();
  } else if (action === "backspace") {
    handleBackspace();
  } else if (action === "equals") {
    handleEquals();
  } else if (value !== null) {
    handleInput(value);
  }
});


document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (isDigit(key) || key === ".") {
    handleInput(key);
  } else if (isOperator(key)) {
    handleInput(key);
  } else if (key === "Enter") {
    event.preventDefault();
    handleEquals();
  } else if (key === "Backspace") {
    handleBackspace();
  } else if (key === "Escape") {
    handleClear();
  } else if (key === "%") {
    handleInput("%");
  }
});

function isDigit(ch) {
  return ch >= "0" && ch <= "9";
}

function isOperator(ch) {
  return ["+", "-", "*", "/"].includes(ch);
}

function handleInput(value) {
  
  const lastChar = currentExpression.slice(-1);
  const isLastOp = isOperator(lastChar) || lastChar === "%";
  const isNewOp = isOperator(value) || value === "%";

  if (isLastOp && isNewOp) {
  
    currentExpression = currentExpression.slice(0, -1) + value;
  } else {
    currentExpression += value;
  }

  updateDisplay();
}


function handleClear() {
  currentExpression = "";
  expressionDisplay.textContent = "";
  resultInput.value = "";
}


function handleBackspace() {
  currentExpression = currentExpression.slice(0, -1);
  updateDisplay();
}


function handleEquals() {
  if (!currentExpression) return;

  try {
    const preparedExpression = prepareExpression(currentExpression);
    let result = evaluateExpression(preparedExpression);

    if (!isFinite(result)) {
      resultInput.value = "Error";
    } else {
      resultInput.value = result;
      expressionDisplay.textContent = currentExpression + " =";
      currentExpression = String(result); 
    }
  } catch (error) {
    resultInput.value = "Error";
  }
}


function prepareExpression(expr) {
  return expr.replace(/(\d+(\.\d+)?)%/g, "($1/100)");
}


function evaluateExpression(expr) {
 
  const fn = new Function("return " + expr);
  return fn();
}


function updateDisplay() {
  expressionDisplay.textContent = currentExpression;
  resultInput.value = currentExpression || "0";
}
