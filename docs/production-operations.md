# Production operations

The production project is `official-website` in the Vercel workspace `anuja-jayasinghes-projects`, serving `https://www.itwadura.com`. Confirm the project and target deployment before changing settings or releasing. Keep secrets in the hosting environment; do not copy values into the repository or logs.

## Current observations

On 10 December 2026, the Vercel project environment-variable list returned no entries. In the current implementation, missing Resend settings prevent email delivery while the contact endpoint can still return success. Fix the endpoint and configure a verified sender, recipient, and provider credentials before relying on the form. Do not send real customer data in a test.

## Deployment verification

1. Review the deployment commit, environment, build output, and preview. Confirm the domain resolves to the intended production deployment.
2. Check the homepage, portfolio pages, missing-page response, sitemap, and robots. Test enquiry delivery only with a controlled test and an agreed recipient.
3. Review error and delivery monitoring without printing message bodies, credentials, or customer details.
4. Record the previously verified deployment before releasing. If the new deployment fails, use Vercel's rollback or promotion controls to restore the verified deployment, then recheck the site and document the incident.

## Follow-up

Confirm account access and ownership, configure appropriate availability and delivery-failure alerts, evaluate security headers against real functionality, and rehearse the rollback procedure. Production configuration changes require review of their effect and authorized access.
