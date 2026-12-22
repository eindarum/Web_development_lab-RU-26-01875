// Separate functions for each arithmetic operation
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
    return "Error: Cannot divide by zero.";
  }
  return a / b;
}

// DOM element references
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result");

const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");
const clearBtn = document.getElementById("clearBtn");

function readNumbers() {
  const raw1 = num1Input.value.trim();
  const raw2 = num2Input.value.trim();

  if (raw1 === "" || raw2 === "") {
    return null;
  }

  const a = Number(raw1);
  const b = Number(raw2);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return null;
  }

  return { a, b };
}

function formatNumber(value) {
  if (Number.isInteger(value) || Math.abs(value) >= 1e12) {
    return value;
  }
  return parseFloat(value.toFixed(6));
}

function showResult(message, isError = false) {
  resultBox.textContent = message;
  resultBox.classList.toggle("error", isError);
}

function handleCalculation(operationFn) {
  const numbers = readNumbers();

  if (numbers === null) {
    showResult("Error: Please enter valid numbers in both fields.", true);
    return;
  }

  const output = operationFn(numbers.a, numbers.b);

  if (typeof output === "string") {
    showResult(output, true);
  } else {
    showResult(`Result: ${formatNumber(output)}`, false);
  }
}

// Event listeners using addEventListener()
addBtn.addEventListener("click", () => handleCalculation(add));
subBtn.addEventListener("click", () => handleCalculation(subtract));
mulBtn.addEventListener("click", () => handleCalculation(multiply));
divBtn.addEventListener("click", () => handleCalculation(divide));

clearBtn.addEventListener("click", () => {
  num1Input.value = "";
  num2Input.value = "";
  showResult("Result will appear here.", false);
  num1Input.focus();
});
