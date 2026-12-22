// app/api/formsubmit/route.js — receive FormSubmit webhooks in Next.js
import { verifyFormSubmit } from "./verify.js";

export async function POST(req) {
  const raw = await req.text();
  const ok = verifyFormSubmit(raw, req.headers.get("x-formsubmit-signature"), process.env.FORMSUBMIT_SECRET);
  if (!ok) return new Response("Invalid signature", { status: 401 });

  const payload = JSON.parse(raw);
  if (payload.event === "submission.created") {
    const { name, email, message } = payload.submission.data;
    // Save to your database, create a ticket, notify your team…
    console.log("New submission from", name, email, message);
  }
  return new Response("ok");
}
