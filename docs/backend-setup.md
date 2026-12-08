# Enquiry backend and admin setup

The enquiry form and private dashboard are implemented, but they remain intentionally inactive until real Supabase and Resend configuration is supplied. Never commit production values.

## Supabase

1. Create a Supabase project in the required UK/EU region and record its project URL, publishable key and secret key from the Connect screen.
2. Apply both migrations in `supabase/migrations/` in filename order through the Supabase CLI or SQL editor. They set up the enquiry tables, row-level policies, audit triggers, database-backed rate limiter and the server role's access for saving enquiries.
3. Create the administrator through Supabase Authentication. Disable public sign-up unless the business explicitly needs it.
4. Assign the administrator role in trusted `app_metadata`, never editable `user_metadata`. One controlled SQL-editor method is shown below; replace the address before running it:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'replace-with-admin@example.com';
   ```

5. Confirm an authenticated non-admin cannot read `enquiries`, and an administrator can read/update enquiries and manage their own internal notes.

The public form writes through a server-only Supabase secret client after Zod validation. Browser roles have no insert policy. The secret key must exist only in server environment variables.

## Resend

1. Verify a sending domain in Resend.
2. Set `RESEND_FROM_EMAIL` to an address on that verified domain.
3. Set `ENQUIRY_NOTIFICATION_EMAIL` to the private inbox that owns enquiry follow-up.
4. Submit a real production test and verify both the customer receipt and internal notification. A stored enquiry is retained even if email delivery fails, so the dashboard remains the source of truth.

## Environment variables

Copy `.env.example` to `.env.local` for local work and configure the same values in Vercel for Preview and Production as appropriate:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `ENQUIRY_NOTIFICATION_EMAIL`
- `RATE_LIMIT_SALT` (at least 32 characters, random and shared by all production instances). Submission fails closed when it is absent.

## Rate limiting

The production control is the atomic `consume_enquiry_rate_limit` database function, keyed by an HMAC of the visitor address. Raw addresses are not stored. The application contains a bounded in-memory fallback so a missing migration fails with some protection during setup; that fallback is per process and is not distributed across Vercel instances. Do not treat the fallback as production-grade enforcement.

## Verification before launch

- Submit valid and invalid enquiries and confirm validation, persistence and confirmation states.
- Confirm cross-origin POST requests are rejected with HTTP 403 on Preview and Production.
- Confirm the honeypot does not create records.
- Confirm repeated requests receive HTTP 429 after the configured limit.
- Sign in as an admin and a non-admin; verify the latter cannot access private records.
- Change every pipeline status, add an internal note and verify status history.
- Inspect Vercel logs for email or persistence errors without exposing request content or secrets.
- Complete a privacy review covering the retention period, deletion requests and who owns follow-up.
