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