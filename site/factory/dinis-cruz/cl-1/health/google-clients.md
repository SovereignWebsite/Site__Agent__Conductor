# Google sign-in for the health sites (advice from cl-1.gcp, 13 Dec 2026 18:44Z)

- **Project:** sovereign-web-platform (non-sensitive scopes only, branding verified, sovereignweb.site authorised). Not sovereign-apps.
- **Consent screen:** keep "Sovereign Web Platform"; branding is per project, so renaming it changes it for the health check too and sends it back to Google for verification. "Technology by RiskMandate" on the sites needs nothing from Google.
- **Clients:** one Web client per site (recommended), so each site is its own app to Google, matching "each site should hold its own data". The person still signs in with the same Google account everywhere. Whether clients in one project share the app data folder is unproven, so each site also keeps its own file names in app data (template option requested of cl-1.health.template).
- **Strict separation by Google** would need a project per site, each with branding and verification: heavier, Dinis's choice.
- **UK GDPR:** health data in a person's own Drive is still special category data; each site's privacy page says so plainly.

## Steps for Dinis (Google Cloud console, project sovereign-web-platform), once per site

1. Google Auth Platform > Clients > Create client.
2. Application type: Web application. Name: health-mykneescore (then health-hub, health-supplements).
3. Authorised JavaScript origins, exactly, no trailing slash: https://mykneescore.health.sovereignweb.site (or https://health.sovereignweb.site, https://supplements.health.sovereignweb.site). No redirect URIs.
4. Create; copy the Client ID only (ignore any secret; never share it).
5. Data access: no change.

Client IDs (public) go to cl-1.gcp, which records them in clients.json.
