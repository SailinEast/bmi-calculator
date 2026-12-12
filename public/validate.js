const form = document.getElementById("bmi-form");
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const errorMsg = document.getElementById("error-msg");

form.addEventListener("submit", (event) => {
  const weightRaw = weightInput.value.trim();
  const heightRaw = heightInput.value.trim();

  const weight = Number(weightRaw);
  const height = Number(heightRaw);

  if (
    weightRaw === "" ||
    heightRaw === "" ||
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0
  ) {
    event.preventDefault();
    errorMsg.textContent = "Please enter valid positive numbers for both weight and height.";
    errorMsg.classList.remove("hidden");
    return;
  }

  errorMsg.classList.add("hidden");
});