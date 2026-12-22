// Works with any existing <form> — add id="contact-form" to it.
const form = document.getElementById("contact-form");
const renderedAt = Date.now();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(form);
  data.set("_ts", String(renderedAt));

  const res = await fetch("https://formsubmit.app/f/YOUR_FORM_ID", {
    method: "POST",
    body: data, // or JSON.stringify(Object.fromEntries(data)) with Content-Type: application/json
    headers: { Accept: "application/json" },
  });
  const json = await res.json();

  if (json.ok) {
    form.reset();
    form.insertAdjacentHTML("afterend", "<p>Thanks! We'll be in touch soon.</p>");
  } else {
    alert(json.error?.message ?? "Something went wrong");
  }
});
