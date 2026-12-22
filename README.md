# FormSubmit examples

**Copy-paste contact forms that actually send, for every framework.** Each example posts to [FormSubmit](https://formsubmit.app), a hosted form backend: submissions are emailed to you, stored in a dashboard, spam-filtered and, on paid plans, sent to Google Sheets, Slack, Discord or a webhook. No server code, no SMTP, no API keys in the browser.

Works on static hosting (GitHub Pages, Netlify, Vercel, Cloudflare Pages, S3), on AI-built sites (Lovable, Bolt, v0, Claude, ChatGPT, Cursor) and with any framework.

## Quick start

1. Create a free form at **[formsubmit.app](https://formsubmit.app)** and copy its endpoint, e.g. `https://formsubmit.app/f/k3m9p2qabx`.
2. Pick an example below and replace `https://formsubmit.app/f/YOUR_FORM_ID` with your endpoint.
3. Deploy, then send a test submission from the live site.

The smallest possible version:

```html
<form action="https://formsubmit.app/f/YOUR_FORM_ID" method="POST">
  <input type="email" name="email" required>
  <textarea name="message" required></textarea>
  <input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off">
  <button type="submit">Send</button>
</form>
```

## Examples by framework

| Framework | File | Walkthrough |
| --- | --- | --- |
| [Plain HTML](html/) | [`html/index.html`](html/index.html) | [Guide](https://formsubmit.app/guides/send-html-form-to-email) |
| [HTML + CSS](html-css/) | [`html-css/index.html`](html-css/index.html) | [Guide](https://formsubmit.app/guides/html-contact-form-without-backend) |
| [HTML + Tailwind CSS](html-tailwind/) | [`html-tailwind/index.html`](html-tailwind/index.html) | [Guide](https://formsubmit.app/guides/tailwind-contact-form) |
| [JavaScript (fetch)](javascript-fetch/) | [`javascript-fetch/form.js`](javascript-fetch/form.js) | [Guide](https://formsubmit.app/docs/ajax-javascript) |
| [React](react/) | [`react/ContactForm.tsx`](react/ContactForm.tsx) | [Guide](https://formsubmit.app/guides/react-contact-form) |
| [Next.js (App Router)](nextjs/) | [`nextjs/app/contact/contact-form.tsx`](nextjs/app/contact/contact-form.tsx) | [Guide](https://formsubmit.app/guides/nextjs-contact-form) |
| [Vue 3](vue/) | [`vue/ContactForm.vue`](vue/ContactForm.vue) | [Guide](https://formsubmit.app/guides/vue-contact-form) |
| [Nuxt](nuxt/) | [`nuxt/components/ContactForm.vue`](nuxt/components/ContactForm.vue) | [Guide](https://formsubmit.app/guides/nuxt-contact-form) |
| [Svelte / SvelteKit](svelte/) | [`svelte/ContactForm.svelte`](svelte/ContactForm.svelte) | [Guide](https://formsubmit.app/guides/svelte-sveltekit-contact-form) |
| [Astro](astro/) | [`astro/src/components/ContactForm.astro`](astro/src/components/ContactForm.astro) | [Guide](https://formsubmit.app/guides/astro-contact-form) |
| [WordPress](wordpress/) | [`wordpress/contact-form.html`](wordpress/contact-form.html) | [Guide](https://formsubmit.app/guides/wordpress-contact-form-without-plugin) |
| [Webflow](webflow/) | [`webflow/embed.html`](webflow/embed.html) | [Guide](https://formsubmit.app/guides/webflow-form-backend) |
| [Framer](framer/) | [`framer/ContactForm.tsx`](framer/ContactForm.tsx) | [Guide](https://formsubmit.app/guides/framer-form-backend) |

## Starter templates

Complete sites you can deploy in one click, with the contact form already wired up:

- [astro-formsubmit-starter](https://github.com/blackwoodenterprises/astro-formsubmit-starter): static Astro landing page
- [nextjs-formsubmit-starter](https://github.com/blackwoodenterprises/nextjs-formsubmit-starter): Next.js with `output: "export"`

## More

- [`templates/`](templates/): newsletter, waitlist, quote, RSVP, booking, job application, feedback and support forms
- [`ai-prompts/`](ai-prompts/): prompts for Claude, ChatGPT, Cursor, Lovable, Bolt and v0
- [`webhooks/`](webhooks/): verify signed webhooks in Node.js, Next.js and Python
- [`testing/curl.sh`](testing/curl.sh): send a test submission from your terminal

## How the examples work

- **JSON or redirect.** Plain HTML forms get redirected to a thank-you page. JavaScript examples send `Accept: application/json` and get `{ "ok": true, "id": "..." }` back, or `{ "ok": false, "error": { "code", "message" } }`.
- **Spam protection.** Every example includes a hidden `_gotcha` honeypot, and the JavaScript ones send `_ts` (when the form rendered) for FormSubmit's time-to-submit check. Spam never counts toward your quota. See [spam protection](https://formsubmit.app/docs/spam-protection).
- **Control fields.** Optional hidden fields: `_subject` sets the email subject, `_replyto` the reply-to address and `_redirect` the thank-you page. See [control fields](https://formsubmit.app/docs/control-fields).
- **Lock it down.** Add your domain to the form's [domain allowlist](https://formsubmit.app/docs/domain-allowlist) so only your site can submit.

## Plans

The free plan includes 1 form and 15 submissions a month with email notifications and spam protection. Paid plans start at $15/month and add integrations, webhooks, autoresponders and file uploads. See [pricing](https://formsubmit.app/pricing).

## Links

- Website: [formsubmit.app](https://formsubmit.app)
- Docs: [formsubmit.app/docs](https://formsubmit.app/docs)
- Guides for 85+ frameworks and tools: [formsubmit.app/guides](https://formsubmit.app/guides)
- Visual form builder: [formsubmit.app/form-generator](https://formsubmit.app/form-generator)

FormSubmit.app is not affiliated with FormSubmit.co. [How they differ](https://formsubmit.app/compare/formsubmit-co).

## License

[MIT](LICENSE). Copy anything here into your own projects.
