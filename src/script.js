let firstOperand = "";
let secondOperand = "";
let currentOperator = "";
let result = "";

const resultScreen = document.querySelector(".result-screen");
const keypad = document.querySelector(".keypad");
keypad.addEventListener("click", event => {
  const nums = "0123456789.";
  const targetContent = event.target.textContent;
  if (nums.includes(targetContent)) {
    appendToDisplay(targetContent);
  }
});

const backspaceButton = document.querySelector(".backspace");
backspaceButton.addEventListener("click", () => truncateFromDisplay());

const clearButton = document.querySelector(".clear");
clearButton.addEventListener("click", () => clear());

function compute(x, y, operation) {
  let result;
  switch (operation) {
    case "+":
      result = x + y;
      break;
    case "-":
      result = x - y;
      break;
    case "x":
      result = x * y;
      break;
    case "/":
      result = x / y;
      break;
  }
  return result;
}

function appendToDisplay(char) {
  // Prevent typing more than one decimal point.
  if (char === "." && result.includes(".")) {
    return;
  }

  result += char;
  resultScreen.textContent = result;
}

function truncateFromDisplay() {
  // Do nothing on empty result.
  if (result === "") {
    return;
  }

  result = result.slice(0, -1);
  resultScreen.textContent = result;
}

function clear() {
  firstOperand = "";
  secondOperand = "";
  currentOperator = "";
  result = "";
  resultScreen.textContent = "";
}