const minimumInput = document.querySelector("#minimum");
const maximumInput = document.querySelector("#maximum");
const generateButton = document.querySelector("#generate");
const result = document.querySelector("#result");
const message = document.querySelector("#message");

generateButton.addEventListener("click", () => {
  const minimum = Number(minimumInput.value);
  const maximum = Number(maximumInput.value);

  if (
    minimumInput.value.trim() === "" ||
    maximumInput.value.trim() === "" ||
    !Number.isSafeInteger(minimum) ||
    !Number.isSafeInteger(maximum)
  ) {
    message.textContent = "Enter a whole number for both ends of the range.";
    return;
  }

  if (minimum > maximum) {
    message.textContent = "The minimum must be less than or equal to the maximum.";
    return;
  }

  if (maximum - minimum + 1 > Number.MAX_SAFE_INTEGER) {
    message.textContent = "The range is too large to generate a precise result.";
    return;
  }

  message.textContent = "";
  result.textContent = String(Math.floor(Math.random() * (maximum - minimum + 1)) + minimum);
});
