const firstInput = document.getElementById("number1");
const secondInput = document.getElementById("number2");
const result = document.getElementById("result");

document.querySelectorAll("button[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    const a = Number(firstInput.value);
    const b = Number(secondInput.value);

    if (firstInput.value.trim() === "" || secondInput.value.trim() === "") {
      result.textContent = "Please enter both numbers.";
      return;
    }

    let answer;
    switch (button.dataset.operation) {
      case "add": answer = a + b; break;
      case "subtract": answer = a - b; break;
      case "multiply": answer = a * b; break;
      case "divide":
        if (b === 0) {
          result.textContent = "Cannot divide by zero.";
          return;
        }
        answer = a / b;
        break;
    }
    result.textContent = `Answer: ${answer}`;
  });
});
