/* Contact form: front-end validation with linked, announced error messages. */
(() => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;
  const btn = form.querySelector('[type="submit"]');
  let sending = false;
  const rules = {
    name: (v) => (v.trim() ? "" : "Error: enter your name."),
    email: (v) =>
      !v.trim()
        ? "Error: enter your email address."
        : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
          ? ""
          : "Error: enter a valid email address, like name@example.com.",
    phone: (v) =>
      !v.trim() || /^[0-9+()\-\s]{7,20}$/.test(v)
        ? ""
        : "Error: enter a valid phone number.",
    message: (v) =>
      v.trim().length >= 10 ? "" : "Error: write at least 10 characters.",
  };
  const check = (el) => {
    const rule = rules[el.name];
    if (!rule) return true;
    const msg = rule(el.value);
    document.getElementById(el.id + "-error").textContent = msg;
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";
    const bad = [...form.elements].filter((el) => el.name && !check(el));
    if (bad.length) {
      status.textContent = `Error: ${bad.length} ${bad.length > 1 ? "fields need" : "field needs"} attention.`;
      bad[0].focus();
      return;
    }
    btn.disabled = true;
    status.textContent = "Sending your request...";
    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        form.reset();
        status.textContent =
          "Thank you. Your request was received. We will reply within one business day.";
      })
      .catch(() => {
        status.textContent =
          "Error: your request could not be sent. Please try again or call 281-290-4755.";
      })
      .finally(() => {
        sending = false;
        btn.removeAttribute("aria-disabled");
      });
  });
  form.addEventListener("focusout", (e) => {
    if (
      e.target.getAttribute &&
      e.target.getAttribute("aria-invalid") === "true"
    )
      check(e.target);
  });
})();
