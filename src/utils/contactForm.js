const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkoevqya";

/**
 * Validate and sanitize contact form fields consistently across Home and Contact pages.
 */
export function validateContactForm(formData, { requireSubject = false } = {}) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const subject = String(formData.get("subject") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || name.length > 100) {
    return { valid: false, error: "Name must be between 1 and 100 characters." };
  }
  if (!email || email.length > 120 || !EMAIL_REGEX.test(email)) {
    return { valid: false, error: "Please enter a valid email address." };
  }
  if ((requireSubject || subject.length > 0) && subject.length > 150) {
    return { valid: false, error: "Subject must not exceed 150 characters." };
  }
  if (!message || message.length > 3000) {
    return { valid: false, error: "Message must be between 1 and 3000 characters." };
  }

  return { valid: true, error: "" };
}

/**
 * Submit validated FormData to Formspree with rate-limit and honeypot protection.
 */
export async function dispatchContactForm({
  form,
  lastSubmitRef,
  setFormStatus,
  setErrorMessage,
  resetDelayMs = 4000,
}) {
  setErrorMessage("");

  const now = Date.now();
  if (now - lastSubmitRef.current < 5000) {
    setErrorMessage("Please wait a few seconds before dispatching again.");
    return;
  }

  const data = new FormData(form);
  if (data.get("_gotcha")) {
    setFormStatus("SUCCESS");
    form.reset();
    setTimeout(() => setFormStatus("IDLE"), resetDelayMs);
    return;
  }

  const check = validateContactForm(data);
  if (!check.valid) {
    setErrorMessage(check.error);
    return;
  }

  lastSubmitRef.current = now;
  setFormStatus("SUBMITTING");

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      setFormStatus("SUCCESS");
      form.reset();
      setTimeout(() => setFormStatus("IDLE"), resetDelayMs);
    } else {
      setFormStatus("ERROR");
    }
  } catch {
    setFormStatus("ERROR");
  }
}
