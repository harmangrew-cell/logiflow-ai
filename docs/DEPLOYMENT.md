# Deployment and security

This portfolio snapshot is intentionally separate from the live deployed project. Its Wrangler configuration excludes the author's production identity settings, and its routes start disabled.

## Local use

Install dependencies with npm and authenticate Wrangler if you intend to invoke Workers AI. Run the local demo script. Do not migrate local .wrangler data into this repository.

## Cloud deployment

Use an account you own and review Cloudflare pricing and quotas. The deployed demo uses a Worker with static assets, a Workers AI binding and a SQLite-backed Durable Object binding.

1. Deploy with workers.dev and preview URLs disabled.
2. Establish a Cloudflare Access application for this Worker, applying to all traffic. Restrict policies to approved identities; avoid Everyone or broad public email domains.
3. Configure login methods appropriate to your policy, e.g. verified individual email PIN and administrator Cloudflare account.
4. Configure the following Worker variables in your own deployment settings:
   - ACCESS_TEAM_DOMAIN: organizational HTTPS Cloudflare Access domain.
   - ACCESS_AUD: application audience tag.
5. Confirm that no deployment variables enable local bypass. Keep preview URLs disabled. Deploy configuration and enable only the intended production route after Access is in place.
6. Test in fresh browser sessions: allowed login, denied unauthorized access, action and history isolation, persistence, AI, and reporting. If unauthorized access returns protected content, disable routing and investigate before sharing.

Do not put production access configuration, account IDs, credentials, tokens, local state, exported records or private screenshots in the portfolio repository. Review staged files and repository history before making a repository public. The example configuration is a safe starting point, not a production deployment shortcut.

References:
- https://developers.cloudflare.com/workers/configuration/cloudflare-access/
- https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
- https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/
