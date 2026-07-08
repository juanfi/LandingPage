const form = document.querySelector(".intake-form");
const submitButton = document.querySelector(".submit-button");

if (form && submitButton) {
  form.addEventListener("submit", () => {
    submitButton.textContent = "Sending...";
    submitButton.disabled = true;
  });
}
