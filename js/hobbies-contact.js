document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const btn = document.getElementById("send-btn");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = "Sending...";
    status.textContent = "";

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error("Request failed");

      status.textContent = "Thanks! Your message was sent.";
      form.reset();
    } catch (err) {
      status.textContent = "Something went wrong. Please try again or email me directly.";
    }

    btn.disabled = false;
    btn.textContent = "Send Message";
  });
});