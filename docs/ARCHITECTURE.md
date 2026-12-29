# Architecture and validation

## Data flow and storage

Static assets are served through the Worker after authentication, not directly around it. The Worker checks the Access assertion using JOSE against the organization's JWKS. A hash of verified issuer, audience and subject scopes the visitor's Durable Object records. Browser conversation IDs distinguish chat sessions within that identity scope; they do not authenticate users.

Durable Objects persist corrective actions and conversation history. Seeded workspaces use a storage marker to prevent repeated initialization. Server-side creation and resolution timestamps support deterministic reporting. Shipment data is fictional, loaded in the browser, and anchored to the workspace snapshot date in demo mode.

## API surface

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /api/actions | Read the authenticated workspace's actions |
| POST | /api/actions | Save or edit an action |
| DELETE | /api/actions | Delete an action |
| POST | /api/action-drafts | Generate AI recommendations without persisting them |
| POST | /api/chat | Generate assistant response using shipment context |
| GET | /api/history | Retrieve a scoped conversation |
| POST | /api/clear-history | Clear a scoped conversation |
| POST | /api/management-summary | Interpret a validated reporting snapshot |

The frontend calculates management metrics and exports reports. AI summarizes the supplied report snapshot but does not decide metric values.

## Safeguards

- Access policies restrict entry to authorized users; the Worker independently verifies signed assertions.
- Production state is scoped by authenticated subject; local modes require an explicit flag and loopback hostname.
- Mutation endpoints check origin, content type, body size and relevant fields.
- AI requests have per-visitor and global, fixed-window request ceilings (10/minute and 50/day per visitor; 30/minute and 200/day globally).
- The action tracker permits up to 200 stored actions per workspace.
- AI draft approval requires human interaction; generating drafts alone does not change corrective action totals.
- Responses include a restrictive content security policy and no-store caching directives.

These are demo controls, not a guarantee of security. Access policy and binding configuration are part of the deployed security boundary. Monitor resource usage and avoid storing real confidential shipment or customer data.

## Production acceptance record

Reported passed by the author on December 29, 2026:

- Cloudflare account and one-time PIN login.
- Demo data prepopulation.
- Manual creation, editing and deletion.
- Persistence after refresh.
- Separation of visitor workspaces.
- AI drafting and approval, assistant and executive summary.
- Live reporting and both export formats.
- Sign-in enforcement and unauthenticated action API blocking.

## Automated checks

Run `npm run test:smoke` at the project root. The included test harness substitutes mocked Access verification, AI and Durable Object storage. It checks request rejection, scoped records and history, action validation and timestamps, quotas, fixture initialization and report calculations. The mock does not verify Cloudflare cryptography, infrastructure availability or model output quality. Production acceptance above was carried out separately.
