Connect the "Contact form" form on my site to FormSubmit (a hosted form backend). Do not build any server-side form handling — FormSubmit receives the submissions.

Endpoint: https://formsubmit.app/f/YOUR_FORM_ID

Requirements:
1. Build (or update) the form in the framework this project already uses, matching the existing design system.
2. Fields:
- Name (name="name", type=text, required)
- Email (name="email", type=email, required)
- Message (name="message", type=textarea, required)
3. Submit with fetch: POST to the endpoint with a FormData body (use multipart if there are file inputs) and the header "Accept: application/json". The response is JSON: { ok: true, id } on success or { ok: false, error: { code, message } } on failure (status 4xx/5xx).
4. Spam protection: add a hidden honeypot input named "_gotcha" (display:none, tabIndex -1, autocomplete off) and send a hidden "_ts" field containing the Date.now() timestamp captured when the form first rendered.
5. UX: disable the submit button while sending, show an inline success message ("Thanks! We'll be in touch soon.") and reset the form, show error.message inline on failure. Use accessible labels, required attributes and proper input types.
6. Optional control fields FormSubmit understands: "_subject" (email subject), "_replyto" (reply-to address), "_redirect" (URL for non-JS fallback).
7. Progressive enhancement: keep action="https://formsubmit.app/f/YOUR_FORM_ID" method="POST" on the <form> so it still works without JavaScript.

This app has no backend for forms — do not add Supabase tables or edge functions for this form. Just submit directly to the FormSubmit endpoint from the browser.
