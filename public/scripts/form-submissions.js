const formConfigs = [
  {
    formId: "contact-form",
    statusId: "contact-confirmation",
    type: "contact",
    loadingLabel: "Sending...",
    fallbackError: "Your message could not be sent. Please try again.",
  },
  {
    formId: "conversation-form",
    statusId: "booking-confirmation",
    type: "booking",
    loadingLabel: "Submitting...",
    fallbackError: "Your request could not be sent. Please try again.",
  },
];

for (const config of formConfigs) {
  const form = document.getElementById(config.formId);
  const status = document.getElementById(config.statusId);
  const submitButton = form?.querySelector('button[type="submit"]');
  const submitLabel = submitButton?.querySelector("[data-submit-label]");
  const statusMessage = status?.querySelector("[data-form-status-message]");
  const statusIcon = status?.querySelector(".form-submission-status-icon");

  if (
    !(form instanceof HTMLFormElement) ||
    !(status instanceof HTMLElement) ||
    !(submitButton instanceof HTMLButtonElement) ||
    !(statusMessage instanceof HTMLElement)
  ) {
    continue;
  }

  const originalLabel = submitLabel?.textContent ?? submitButton.textContent ?? "";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const values = Object.fromEntries(new FormData(form).entries());
    const payload = {
      ...values,
      type: config.type,
    };

    if (config.type === "booking") {
      const consent = form.querySelector('[name="consent"]');
      payload.consent = consent instanceof HTMLInputElement && consent.checked;
    }

    status.hidden = true;
    form.setAttribute("aria-busy", "true");
    submitButton.disabled = true;
    if (submitLabel) submitLabel.textContent = config.loadingLabel;

    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error(config.fallbackError);
      }

      if (!result || typeof result !== "object" || Array.isArray(result)) {
        throw new Error(config.fallbackError);
      }

      if (!response.ok) {
        throw new Error(
          typeof result.error === "string" ? result.error : config.fallbackError,
        );
      }

      if (typeof result.message !== "string") {
        throw new Error(config.fallbackError);
      }

      status.dataset.state = "success";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      if (statusIcon) statusIcon.textContent = "check_circle";
      statusMessage.textContent = result.message;
      status.hidden = false;
      form.reset();
    } catch (error) {
      status.dataset.state = "error";
      status.setAttribute("role", "alert");
      status.setAttribute("aria-live", "assertive");
      if (statusIcon) statusIcon.textContent = "error";
      statusMessage.textContent =
        error instanceof Error && error.name === "Error"
          ? error.message
          : config.fallbackError;
      status.hidden = false;
    } finally {
      form.removeAttribute("aria-busy");
      submitButton.disabled = false;
      if (submitLabel) submitLabel.textContent = originalLabel;
    }
  });
}
