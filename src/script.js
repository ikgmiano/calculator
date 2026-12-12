let firstOperand = "0";
let secondOperand = "0";
let currentOperator = "";
let result = "0";
// State = [FIRST_OPERAND, SECOND_OPERAND, OPERATOR, EQUAL, SYNTAX_ERROR];
let currState = "FIRST_OPERAND";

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
backspaceButton.addEventListener("click", truncateFromDisplay);

const clearButton = document.querySelector(".clear");
clearButton.addEventListener("click", clear);

const plusButton = document.querySelector(".plus");
plusButton.addEventListener("click", activateOperation);
const minusButton = document.querySelector(".minus");
minusButton.addEventListener("click", activateOperation);
const multiplyButton = document.querySelector(".multiply");
multiplyButton.addEventListener("click", activateOperation);
const divideButton = document.querySelector(".divide");
divideButton.addEventListener("click", activateOperation);

const equalButton = document.querySelector(".equal");
equalButton.addEventListener("click", event => {
  switch (currState) {
    case "SECOND_OPERAND":
    case "EQUAL":
      if (currentOperator === "/" && secondOperand === "0") {
        result = "Syntax Error";
        resultScreen.textContent = result;
        currState = "SYNTAX_ERROR";
        return;
      }

      result = compute(firstOperand, secondOperand, currentOperator);
      firstOperand = result;
      resultScreen.textContent = result;
      currState = "EQUAL";
      break;
  }
});

function compute(x, y, operation) {
  let result;
  switch (operation) {
    case "+":
      result = Number(x) + Number(y);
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
  if (currState === "SYNTAX_ERROR") {
    return;
  }

  // Prevent typing more than one decimal point.
  if (char === "." && result.includes(".") && currState !== "OPERATOR") {
    return;
  }

  if (char !== "." && result === "0") {
    result = "";
  }

  switch (currState) {
    case "SECOND_OPERAND":
      result += char;
      secondOperand = result;
      break;
    case "OPERATOR":
      result = char === "." ? "0" : "";
      result += char;
      secondOperand = result;
      currState = "SECOND_OPERAND";
      break;
    case "EQUAL":
      clear();
      if (char !== "." && result === "0") {
        result = "";
      }
      currState = "FIRST_OPERAND";
    case "FIRST_OPERAND":
      result += char;
      firstOperand = result;
      break;
  }
  
  resultScreen.textContent = result;
}

function truncateFromDisplay() {
  // Do nothing on empty result.
  if (result === "0" || currState === "OPERATOR") {
    return;
  }

  if (currState === "EQUAL" || currState === "SYNTAX_ERROR") {
    clear();
    return;
  }

  result = result.slice(0, -1);
  if (result === "") {
    result = "0";
  }

  switch (currState) {
    case "FIRST_OPERAND":
      firstOperand = result;
      break;
    case "SECOND_OPERAND":
      secondOperand = result;
      break;
  }
  resultScreen.textContent = result;
}

function clear() {
  firstOperand = "0";
  secondOperand = "0";
  currentOperator = "";
  result = "0";
  currState = "FIRST_OPERAND";
  resultScreen.textContent = result;
}

function activateOperation(event) {  
  const operator = event.target;
  switch (currState) {
    case "FIRST_OPERAND":
      currentOperator = operator.textContent;
      currState = "OPERATOR";
      break;
    case "SECOND_OPERAND":
      if (currentOperator === "/" && secondOperand === "0") {
        result = "Syntax Error";
        resultScreen.textContent = result;
        currState = "SYNTAX_ERROR";
        return;
      }

      result = compute(firstOperand, secondOperand, currentOperator);
      firstOperand = result;
      resultScreen.textContent = result;
      currentOperator = operator.textContent;
      currState = "OPERATOR";
      break;
    case "EQUAL":
      currState = "OPERATOR";
    case "OPERATOR":
      currentOperator = operator.textContent;
      break;
  }
}