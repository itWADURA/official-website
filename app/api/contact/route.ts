import { handleContact } from "@/lib/contact-handler";

export function POST(request: Request) {
  return handleContact(request, {
    apiKey: process.env.CLOUDFLARE_EMAIL_API_TOKEN,
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
    from: process.env.CONTACT_FROM_EMAIL,
  });
}
