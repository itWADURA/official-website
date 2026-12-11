import { NextResponse } from "next/server";
import { CONTACT_BUDGET_TIERS, CONTACT_SERVICES } from "@/lib/constants";

const MAX_BODY_BYTES = 16_384;
const fallback = "Please email us at info@itwadura.com.";
const fail = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });
const escapeHtml = (value: string) => value.replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]!);

export async function handleContact(request: Request, config: { apiKey?: string; accountId?: string; from?: string }, send: typeof fetch = fetch) {
  if (request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase() !== "application/json") {
    return fail("Please send your enquiry as JSON.", 415);
  }

  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return fail("Please provide your enquiry.", 400);
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return fail("Your enquiry is too long.", 413);
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    input = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return fail("Please provide a valid enquiry.", 400);
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) return fail("Please provide a valid enquiry.", 400);
  const body = input as Record<string, unknown>;
  const fields = ["name", "businessName", "email", "phone", "service", "budget", "message"] as const;
  if (fields.some((field) => body[field] !== undefined && typeof body[field] !== "string")) return fail("Please check the details you entered.", 400);
  const get = (field: typeof fields[number]) => ((body[field] as string | undefined) ?? "").trim();
  const name = get("name"), businessName = get("businessName"), email = get("email"), phone = get("phone"), service = get("service"), budget = get("budget"), message = get("message");
  if (!name || name.length > 100) return fail("Please enter a name of up to 100 characters.", 400);
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please provide a valid email address.", 400);
  if (!CONTACT_SERVICES.some((item) => item.value === service)) return fail("Please select a service category.", 400);
  if (budget && !CONTACT_BUDGET_TIERS.includes(budget)) return fail("Please select a valid project size.", 400);
  if (message.length < 5 || message.length > 5000 || businessName.length > 150 || phone.length > 40) return fail("Please check your project details and try again.", 400);
  if (/[\r\n]/.test(name + email + service)) return fail("Please check the details you entered.", 400);

  const { apiKey, accountId, from } = config;
  const recipient = "info@itwadura.com";
  if (!apiKey || !accountId || !/^[a-f\d]{32}$/i.test(accountId) || !from) {
    console.error("[CONTACT_DELIVERY_NOT_CONFIGURED]");
    return fail(`We could not send your message. ${fallback}`, 503);
  }
  try {
    const response = await send(`https://api.cloudflare.com/client/v4/accounts/${accountId}/email/sending/send`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from,
        to: [recipient], reply_to: email, subject: `New enquiry: ${service} from ${name}`,
        html: `<h2>New website enquiry</h2><p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Business:</b> ${escapeHtml(businessName || "Not provided")}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Phone:</b> ${escapeHtml(phone || "Not provided")}</p><p><b>Service:</b> ${escapeHtml(service)}</p><p><b>Project size:</b> ${escapeHtml(budget || "Not sure yet")}</p><p><b>Message:</b><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`,
      }),
    });
    if (!response.ok) {
      console.error("[CONTACT_DELIVERY_FAILED]", response.status);
      return fail(`We could not send your message. ${fallback}`, 502);
    }
    const result: unknown = await response.json();
    if (!result || typeof result !== "object" || !("success" in result) || result.success !== true || !("result" in result) || !result.result || typeof result.result !== "object") {
      console.error("[CONTACT_DELIVERY_NOT_ACCEPTED]");
      return fail(`We could not send your message. ${fallback}`, 502);
    }
    const delivery = result.result as { delivered?: unknown; queued?: unknown; permanent_bounces?: unknown; suppressed_recipients?: unknown };
    const includesRecipient = (value: unknown) => Array.isArray(value) && value.includes(recipient);
    if ((!includesRecipient(delivery.delivered) && !includesRecipient(delivery.queued)) || includesRecipient(delivery.permanent_bounces) || includesRecipient(delivery.suppressed_recipients)) {
      console.error("[CONTACT_DELIVERY_NOT_ACCEPTED]");
      return fail(`We could not send your message. ${fallback}`, 502);
    }
    return NextResponse.json({ success: true, message: "Thank you for reaching out. We have received your inquiry and will reply within one business day." });
  } catch {
    console.error("[CONTACT_DELIVERY_UNAVAILABLE]");
    return fail(`We could not send your message. ${fallback}`, 502);
  }
}
