var example = +prompt("Enter an example:").trim();

var number1 = "";
var number2 = "";
var operator = "";
var isSecond = false;

for (var i = 0; i < input.length; i++) {
  switch (input[i]) {
    case "+":
    case "-":
    case "*":
    case "/":
      operator = input[i];
      isSecond = true;
      break;

    default:
      if (!isSecond) {
        number1 += input[i];
      } else {
        number2 += input[i];
      }
  }
}
