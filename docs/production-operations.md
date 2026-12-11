# Production operations

The production project is `official-website` in the Vercel workspace `anuja-jayasinghes-projects`, serving `https://www.itwadura.com`. Confirm the project and target deployment before changing settings or releasing. Keep secrets in the hosting environment; do not copy values into the repository or logs.

## Current observations

On 10 December 2026, the Vercel project environment-variable list returned no entries. The production implementation observed at that time could return success without sending email when Resend settings were missing. PR #17 changes the endpoint to report delivery failure; it still requires a verified sender, recipient, and provider credentials before the form can deliver enquiries. Do not send real customer data in a test.

On 11 December 2026, Cloudflare Email Routing was configured to send mail for `info@itwadura.com` to the `itwadura-email-forwarder` Worker, which forwards to two verified team Gmail addresses. Cloudflare recorded two forwarding events for a test message; one team member also confirmed receipt of a separate message. Confirm inbox placement with the second recipient when possible. The Worker and destinations are managed in the Cloudflare account associated with `anujajayasinhe@gmail.com`.

This is inbound forwarding, not a shared mailbox or an outbound form-delivery service. Each person replies from their own inbox. The website form still needs its own sender and delivery configuration. If forwarding fails, review Email Routing activity and Worker errors without exposing message contents; if necessary, restore the previous direct rule to the verified original destination and retest. Restoring that rule forwards only to the original inbox.

## Deployment verification

1. Review the deployment commit, environment, build output, and preview. Confirm the domain resolves to the intended production deployment.
2. Check the homepage, portfolio pages, missing-page response, sitemap, and robots. Test enquiry delivery only with a controlled test and an agreed recipient.
3. Review error and delivery monitoring without printing message bodies, credentials, or customer details.
4. Record the previously verified deployment before releasing. If the new deployment fails, use Vercel's rollback or promotion controls to restore the verified deployment, then recheck the site and document the incident.

## Follow-up

Confirm account access and ownership, configure appropriate availability and delivery-failure alerts, evaluate security headers against real functionality, and rehearse the rollback procedure. Production configuration changes require review of their effect and authorized access.

## Enquiry rate-limit rollout

A Vercel Firewall rule is published for `POST /api/contact`: 30 requests per 60 seconds per IP per region, with log-only action. It records matching over-limit traffic without blocking it. Review plan eligibility and pricing, and observe traffic for legitimate shared-network usage before switching to enforcement; monitor false positives and adjust or disable the rule if needed. Region-specific counters are approximate protection, not a strict global limit. Do not publish or change this rule as part of a code merge without reviewing the live state.

The owner describes this website as a personal, non-commercial project. Reassess the hosting plan if the project's use changes: https://vercel.com/pricing.
