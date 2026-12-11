import { expect, test } from "@playwright/test";
import { handleContact } from "../lib/contact-handler";

const payload = { name: "Test User", email: "test@example.com", service: "Website Development", message: "A test project", budget: "Not sure yet" };
const config = { apiKey: "test-key", accountId: "a".repeat(32), from: "website@itwadura.com" };
const request = (body: unknown) => new Request("http://localhost/api/contact", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
});

test("validates malformed and invalid enquiries", async () => {
  const malformed = new Request("http://localhost/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{" });
  expect((await handleContact(malformed, config)).status).toBe(400);
  for (const body of [null, [], { ...payload, name: 123 }, { ...payload, service: "invalid" }, { ...payload, email: "bad" }]) {
    expect((await handleContact(request(body), config)).status).toBe(400);
  }
  expect((await handleContact(request({ ...payload, message: "x".repeat(20_000) }), config)).status).toBe(413);
});

test("only reports success after provider acceptance and escapes HTML", async () => {
  let sent: Record<string, unknown> | undefined;
  const send: typeof fetch = async (url, init) => {
    expect(String(url)).toBe(`https://api.cloudflare.com/client/v4/accounts/${config.accountId}/email/sending/send`);
    sent = JSON.parse(String(init?.body));
    return Response.json({ success: true, result: { delivered: ["info@itwadura.com"], queued: [], permanent_bounces: [], suppressed_recipients: [] } });
  };
  const response = await handleContact(request({ ...payload, message: "<script>test</script>" }), config, send);
  expect(response.status).toBe(200);
  expect(sent?.html).toContain("&lt;script&gt;test&lt;/script&gt;");
  expect(sent?.reply_to).toBe(payload.email);
  expect(sent?.to).toEqual(["info@itwadura.com"]);
  expect(sent?.from).toBe(config.from);
});

test("accepts queued mail but rejects unsuccessful or ambiguous provider responses", async () => {
  const sendResult = (result: unknown): typeof fetch => async () => Response.json(result);
  const queued = { success: true, result: { queued: ["info@itwadura.com"], delivered: [] } };
  expect((await handleContact(request(payload), config, sendResult(queued))).status).toBe(200);
  for (const result of [
    { success: false, result: null },
    { success: true, result: { delivered: [], queued: [], suppressed_recipients: ["info@itwadura.com"] } },
    { success: true, result: { delivered: [], queued: [], permanent_bounces: ["info@itwadura.com"] } },
    { success: true, result: { delivered: ["someone@example.com"] } },
  ]) {
    expect((await handleContact(request(payload), config, sendResult(result))).status).toBe(502);
  }
});

test("reports missing configuration and provider errors without sending sensitive response details", async () => {
  let called = false;
  const send: typeof fetch = async () => { called = true; return new Response("secret provider detail", { status: 500 }); };
  expect((await handleContact(request(payload), {}, send)).status).toBe(503);
  expect(called).toBe(false);
  const failure = await handleContact(request(payload), config, send);
  expect(failure.status).toBe(502);
  expect(await failure.text()).not.toContain("secret provider detail");
  const unavailable: typeof fetch = async () => { throw new Error("network error"); };
  expect((await handleContact(request(payload), config, unavailable)).status).toBe(502);
});

test("HTTP endpoint validates input and reports unavailable delivery", async ({ request: http }) => {
  const malformed = await http.post("/api/contact", { headers: { "Content-Type": "application/json" }, data: "{" });
  expect(malformed.status()).toBe(400);
  const invalid = await http.post("/api/contact", { data: { ...payload, service: "invalid" } });
  expect(invalid.status()).toBe(400);
  const unconfigured = await http.post("/api/contact", { data: payload });
  expect(unconfigured.status()).toBe(503);
  const result = await unconfigured.json();
  expect(result.success).toBe(false);
  expect(result.error).toContain("info@itwadura.com");
});
