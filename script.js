const form = document.querySelector("#contact-form");
const statusMessage = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  statusMessage.textContent = "Thanks! Your message is ready.";
  form.reset();
});