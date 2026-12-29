# LogiFlow AI

**Infrastructure logistics intelligence | AI-assisted exception management**

A portfolio project by Harman Grewal, drawing on experience in logistics operations, process engineering and continuous improvement. Built with AI-assisted development and validated through iterative acceptance testing.

LogiFlow AI demonstrates how an operations team could move from identifying shipment risks to assigning corrective actions, monitoring resolution and reporting to management in one workflow.

**Status:** Cloud-hosted interactive demo, restricted to approved visitors. All shipment and initial action records are fictional. Request demo access from the project author; no Cloudflare account is required for approved email PIN users.

## Business problem

Shipment delays often trigger fragmented escalation messages, manual follow-ups and separate reporting spreadsheets. These make it difficult to prioritize disruptions, identify an accountable owner, track approvals and show progress to management.

LogiFlow combines these workflows without allowing AI-generated recommendations to automatically create operational commitments.

## What it demonstrates

| Capability | Implementation |
| --- | --- |
| Operations overview | Active shipments, at-risk shipments, on-time delivery and critical deployments |
| Exception prioritization | Rule-based urgency scoring for delayed or at-risk shipments |
| Corrective action tracker | Create, edit, delete, assign ownership, set deadlines, search and filter |
| AI corrective action drafts | Shipment-specific recommendations; editable review and explicit approval before saving |
| AI Operations Assistant | Operational questions and suggested next steps using shipment context, with persistent conversation history |
| Management reporting | Completion rate, average resolution time, on-time action resolution, overdue backlog, stakeholder accountability and exception breakdown |
| Reporting outputs | AI executive summary, CSV and text management report export |
| Protected demo | Cloudflare Access, server-side JWT validation, per-visitor records, request validation and AI request limits |

## Example demo

A new visitor receives 12 fictional shipments and eight seeded corrective actions. The initial scenario contains three shipment exceptions: customs clearance delay (Chicago), carrier capacity constraints (London), and missing supplier documentation (Singapore).

| Initial fictional KPI | Value |
| --- | ---: |
| Active shipments | 7 |
| At-risk or delayed shipments | 3 |
| On-time delivery (delivered shipments) | 80% |
| Total corrective actions | 8 |
| Open / in progress / resolved | 3 / 2 / 3 |
| Overdue unresolved actions | 2 |
| Corrective action completion | 38% |
| Average resolution time | 48 hours |
| On-time corrective action resolution | 67% |

These are sample values, not real operational results or quantified business outcomes. Seed dates are anchored to a new demo workspace; edits and the passage of time change its reporting metrics.

## Workflow

1. Identify a delayed or at-risk shipment in the Priority Action Center.
2. Analyze the exception or request AI-generated corrective action drafts.
3. Review the proposed action, responsible stakeholder and deadline; edit before approval.
4. Approve the draft to create a persistent record, or cancel without saving.
5. Update status and progress notes as work proceeds.
6. Review management metrics, optionally generate an AI executive summary, and export a report.

## Architecture

```mermaid
flowchart TD
    U[Approved visitor] --> A[Cloudflare Access]
    A --> W[Cloudflare Worker]
    W --> S[Static HTML CSS JavaScript]
    W --> J[JWT validation and request guards]
    J --> D[Durable Objects]
    J --> M[Cloudflare Workers AI]
    D --> P[Per-visitor actions and conversations]
    D --> Q[AI usage counters]
    M --> R[Drafts, assistant responses and summaries]
```

- **Frontend:** vanilla JavaScript, HTML and CSS.
- **Backend:** JavaScript Cloudflare Worker; REST-style JSON endpoints.
- **Persistence:** SQLite-backed Cloudflare Durable Objects, using the verified Access identity for deployed workspace scoping.
- **AI:** Workers AI, Meta Llama 3.3 70B Instruct FP8 Fast model.
- **Authentication:** Cloudflare Access and JOSE validation of signed JWTs (issuer, audience, signature, expiration and subject).
- **Operational safeguards:** human approval, request size and origin checks, per-user and global AI quotas, and no-store responses.

See [architecture and testing notes](docs/ARCHITECTURE.md) for additional implementation details.

## Run locally

Prerequisites: Node.js and npm, a Cloudflare account and Wrangler authorization for Workers AI access.

```bash
npm install
npx wrangler login
npm run dev:demo
```

Open the loopback URL printed by Wrangler (normally http://localhost:8787).

On Windows PowerShell, use `npm.cmd` and `npx.cmd` if script execution policy prevents their shorthand equivalents.

- `npm run dev`: ordinary local development workspace.
- `npm run dev:demo`: isolated local workspace seeded with fictional records.
- `npm run test:smoke`: mock-based integration checks without Cloudflare credentials or AI calls.

Local state is not part of this repository. The demo seed is applied once; deleting all records does not repopulate them automatically.

## Deployment

The repository intentionally ships with public routing and preview URLs disabled, and no live account-specific configuration. Do not enable the public route until a suitable Cloudflare Access application/policy and the corresponding `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` variables are configured. See [deployment and security notes](docs/DEPLOYMENT.md).

## Validation

The author reported all 13 production acceptance checks passing, including both login methods, persistent action lifecycle, visitor workspace isolation, AI workflows, report exports and blocking unauthenticated action API access.

The included mock smoke checks exercise validation, scopes, quota handling, action persistence, seed behavior and reporting calculations. They do not replace live authentication or real AI testing.

## Scope and limitations

- Fictional static shipment snapshot; not connected to a carrier, WMS, ERP, or live tracking API.
- Actions and notes are editable demo records, not actual shipment status changes.
- AI outputs are advisory and can be inaccurate; review before using them. No autonomous emails or operational changes are sent.
- Reporting describes the current workspace snapshot, not a longitudinal performance study.
- Access is invite-only; the public portfolio and protected app are separate.
- Not an enterprise-ready production system or a substitute for independent security review.

## Author

Harman Grewal — logistics operations, process engineering, analytics and applied AI.
