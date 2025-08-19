function addNumbers() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const result = num1 + num2;
  document.getElementById("result").innerText = "Result: " + result;
}

function subtractNumbers() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const result = num1 - num2;
  document.getElementById("result").innerText = "Result: " + result;
}

function multiplyNumbers() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const result = num1 * num2;
  document.getElementById("result").innerText = "Result: " + result;
}

function divideNumbers() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);

  if (num2 === 0) {
    document.getElementById("result").innerText = "Error: Division by 0";
  } else {
    const result = num1 / num2;
    document.getElementById("result").innerText = "Result: " + result;
  }
}
