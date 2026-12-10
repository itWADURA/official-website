import { handleContact } from "@/lib/contact-handler";

export function POST(request: Request) {
  return handleContact(request, {
    apiKey: process.env.RESEND_API_KEY,
    to: process.env.CONTACT_TO_EMAIL,
    from: process.env.CONTACT_FROM_EMAIL,
  });
}
