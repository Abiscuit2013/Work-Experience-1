const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
const phoneInput = document.querySelector("#phone_number");
const formStartTime = Date.now();

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (phoneInput.value.trim() !== "") {
    form.reset();
    showSuccessMessage();

    return;
  }

  const elapsedTime = Date.now() - formStartTime;

  if (elapsedTime < 3000) {
    form.reset();
    showSuccessMessage();
    return;
  }

  await submitForm();
});

function showSuccessMessage() {
  statusEl.className = "form-status";
  statusEl.textContent = "Thanks, we'll be in touch within one business day.";
  statusEl.classList.add("form-status--success");
}

async function submitForm() {
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = "";
  statusEl.className = "form-status";

  const data = Object.fromEntries(new FormData(form));
  data.timestamp = formStartTime;

  try {
    const response = await fetch("/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();

    if (!result.ok) {
      throw new Error(result.error || "Something went wrong.");
    }

    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add("form-status--success");
  } catch (error) {
    statusEl.textContent =
      error.message ||
      "Something went wrong. Please email hello@calicomedia.co instead.";
    statusEl.classList.add("form-status--error");
  } finally {
    button.disabled = false;
  }
}
