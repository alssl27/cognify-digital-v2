# Cognify Digital

Premium Next.js website and enquiry-management application for Cognify Digital. The application covers the public marketing site, services, evidence-led portfolio, structured Insights content, six-stage project enquiry, consent-gated analytics and a private Supabase-backed administration dashboard.

The original five-page static website remains in the repository root and `dist/` as a rollback reference. It is not the new Next.js application and should not be deleted until the new deployment has been accepted.

## Production status

The application builds and can be tested locally without credentials. Supabase persistence/authentication, Resend email, GA4 and the optional direct WhatsApp link activate only when their environment values are supplied.

No production database, email delivery, GA4 property, GitHub remote, Vercel project or DNS change is created by the source code alone. The existing Namesco-hosted `.uk` site and the historical `.openai` Sites project are separate deployment channels.

## Stack

- Next.js 16 App Router, React 19 and strict TypeScript 6
- Tailwind CSS 4
- Framer Motion
- Three.js and React Three Fiber
- Supabase PostgreSQL, Auth and Row Level Security
- Resend transactional email
- Vitest, Playwright and axe accessibility checks
- Vercel-ready Next.js deployment

## Local setup

Requirements: Node.js 22 or newer and npm.

```powershell
npm.cmd install
Copy-Item -LiteralPath .env.example -Destination .env.local
npm.cmd run dev
```

Open `http://localhost:3000`. With no service credentials, public content works, the enquiry endpoint fails safely with an email fallback, and the admin sign-in page reports that Supabase is not configured.

Useful commands:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
npm.cmd run check
```

## Environment variables

Copy `.env.example` to `.env.local` for local development. Add the same values to each appropriate Vercel environment. Never commit `.env.local` or a Supabase secret key.

| Variable | Visibility | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Origin for the current environment. Use `http://localhost:3000` locally and `https://www.cognifydigital.uk` for production. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Public, optional | GA4 measurement ID. The script still waits for analytics consent. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public, optional | Direct WhatsApp number in international digits. The button is omitted when blank. |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public | Current `sb_publishable_…` key used for cookie-based Auth. |
| `SUPABASE_SECRET_KEY` | Server only | Current `sb_secret_…` key used by the enquiry route. It bypasses RLS and must never reach client code. |
| `RESEND_API_KEY` | Server only | Resend API key. |
| `RESEND_FROM_EMAIL` | Server only | Verified sender, for example `Cognify Digital <enquiries@your-verified-domain>`. Do not use an unverified address. |
| `ENQUIRY_NOTIFICATION_EMAIL` | Server only | Internal mailbox that receives new-enquiry notifications. |
| `RATE_LIMIT_SALT` | Server only | Long random value used to HMAC request identifiers. Required for stable distributed rate limiting. |

## Supabase setup

1. Create a Supabase project and choose its region/data settings according to the business’s approved data-protection requirements.
2. Apply both migrations in `supabase/migrations/` in filename order through the Supabase CLI or SQL editor.
3. Confirm the migration created `enquiries`, `enquiry_notes`, `enquiry_status_history` and the private rate-limit store.
4. Create administrator users directly through trusted Supabase administration. Disable public sign-up unless it is deliberately needed elsewhere.
5. Set `app_metadata.role` to `admin` using the trusted Supabase Admin API or dashboard tooling. Do not put authorisation roles in user-editable `user_metadata`.
6. Add the public project URL/key and server-only secret key to the deployment environment.
7. Add the production URL and any deliberate preview URLs to the Supabase Auth URL configuration.
8. Test sign-in, sign-out, RLS, status changes and internal notes with a non-admin account as well as an admin account before launch.

The public browser never inserts enquiries directly. The server route validates and rate-limits the request, then uses the server-only secret client. Authenticated dashboard reads and updates use the signed-in user and are still constrained by RLS.

## Resend setup

1. Add and verify a sender domain in Resend.
2. Create a restricted API key and store it only as `RESEND_API_KEY` in the server environment.
3. Set `RESEND_FROM_EMAIL` to a verified sender and `ENQUIRY_NOTIFICATION_EMAIL` to the approved internal mailbox.
4. Submit a test enquiry in the preview environment and verify both the customer receipt and internal notification, including spam-folder behaviour.
5. Repeat a real production delivery test after the domain is live.

An enquiry is saved before email is attempted. A provider failure is logged without deleting the record. Until real credentials and verified domains are configured, email delivery is code-complete but not live-verified.

## Analytics and consent

Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` only for an approved GA4 property. The Google script is not rendered until a visitor accepts analytics. Accept, reject and manage controls are available, and the choice can be changed from the footer.

Review the privacy and cookie notices against the final processors, hosting region, retention practice and legal/business details before production activation.

## Vercel and GitHub deployment

1. Commit the completed source to a private GitHub repository. Do not include `.env*`, `.next`, the old publication checkout or credentials.
2. Import the GitHub repository into Vercel and select the Next.js framework preset. No custom build command is required beyond `npm run build`.
3. Configure preview and production environment variables separately. Keep `SUPABASE_SECRET_KEY`, `RESEND_API_KEY` and `RATE_LIMIT_SALT` server-only.
4. Deploy a preview and run `npm run test:e2e` plus manual enquiry, authentication, email and responsive checks.
5. Add `www.cognifydigital.uk` and the apex domain to Vercel only after preview acceptance. The application redirects the apex host to `www` and declares `www` as canonical.
6. Record the required DNS values from Vercel, back up the existing Namesco deployment and schedule the DNS switch. Do not assume updating the historical ChatGPT Sites project changes the actual domain.
7. After propagation, verify HTTPS, the canonical redirect, security headers, sitemap, robots file, enquiry delivery, admin access and rollback path on the real domain.

The existing `.openai/hosting.json` continues to identify the historical static Sites deployment and `dist/`; it is intentionally not the Vercel configuration for this application.

## Security notes

- Enquiry payloads are validated on the client for usability and again on the server for trust.
- The public route applies size limits, a honeypot, origin checks and a hashed request identifier.
- The database migration supplies distributed rate limiting; the bounded in-process fallback is not a substitute for the migration on serverless infrastructure.
- Admin access is checked in Next.js Proxy, in server-rendered routes/actions and in PostgreSQL RLS.
- Authorisation uses trusted `app_metadata`, not user-editable metadata.
- Security headers, HSTS in production, CSP, no-store admin responses and protected secrets are configured in source.
- The portfolio contains no production CRM data. Illustrative visuals are labelled, and unavailable demos are not represented as live.

## Content architecture

- Services: `lib/content/services.ts`
- Portfolio evidence: `lib/content/projects.ts`
- Insights: `lib/content/articles.ts`
- Public routes: `app/`
- Supabase migration: `supabase/migrations/`
- Legacy static rollback: root HTML/CSS/JS and `dist/`

When verified client outcomes, testimonials, ARCO implementation evidence or additional ABS Properties implementation evidence become available, update the structured content rather than adding unsupported claims.
