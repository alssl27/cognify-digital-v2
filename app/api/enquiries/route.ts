import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEnquiryEmails } from "@/lib/enquiry-email";
import { getRateLimitSalt } from "@/lib/env";
import { checkEnquiryRateLimit, requestIdentifier } from "@/lib/rate-limit";
import { hasAllowedOrigin } from "@/lib/request-origin";
import { enquirySchema } from "@/lib/validation/enquiry";

export const runtime = "nodejs";

const noStoreHeaders = { "Cache-Control": "private, no-store" };
const maxEnquiryBytes = 32_768;

function errorResponse(message: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json(
    { ok: false, message, ...extra },
    { status, headers: noStoreHeaders },
  );
}

async function readEnquiryPayload(request: Request) {
  const tooLarge = { kind: "too-large" } as const;
  if (Number(request.headers.get("content-length")) > maxEnquiryBytes) return tooLarge;

  const reader = request.body?.getReader();
  const invalid = { kind: "invalid" } as const;
  if (!reader) return invalid;

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let json = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxEnquiryBytes) {
        void reader.cancel().catch(() => {});
        return tooLarge;
      }
      json += decoder.decode(value, { stream: true });
    }
    const payload: unknown = JSON.parse(json + decoder.decode());
    return { kind: "parsed", payload } as const;
  } catch {
    void reader.cancel().catch(() => {});
    return invalid;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (!hasAllowedOrigin(request, process.env.NEXT_PUBLIC_SITE_URL)) {
    return errorResponse("This request did not come from an allowed website origin.", 403);
  }

  const body = await readEnquiryPayload(request);
  if (body.kind === "too-large") {
    return errorResponse("This enquiry is too large to process.", 413);
  }
  if (body.kind === "invalid") {
    return errorResponse("The enquiry could not be read.", 400);
  }
  const { payload } = body;

  if (
    payload &&
    typeof payload === "object" &&
    "website" in payload &&
    typeof payload.website === "string" &&
    payload.website.length > 0
  ) {
    return NextResponse.json({ ok: true }, { status: 202, headers: noStoreHeaders });
  }

  const supabase = createAdminClient();
  const rateLimitSalt = getRateLimitSalt();
  if (!supabase || !rateLimitSalt) {
    return errorResponse(
      "Online enquiries are not configured yet. Please email hello@cognifydigital.co.uk instead.",
      503,
    );
  }

  const rateLimit = await checkEnquiryRateLimit(requestIdentifier(request), rateLimitSalt, supabase);
  if (rateLimit.source === "memory") {
    console.warn("Using process-local enquiry rate-limit fallback; apply the Supabase migration for distributed enforcement");
  }
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, message: "Too many enquiries were submitted. Please wait before trying again." },
      {
        status: 429,
        headers: { ...noStoreHeaders, "Retry-After": String(rateLimit.retryAfterSeconds) },
      },
    );
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return errorResponse("Check the highlighted details and try again.", 422, { fieldErrors });
  }

  const enquiry = parsed.data;
  const { data, error } = await supabase
    .from("enquiries")
    .insert({
      project_type: enquiry.projectType,
      goals: enquiry.goals,
      features: enquiry.features,
      feature_details: enquiry.featureDetails,
      budget: enquiry.budget,
      timescale: enquiry.timescale,
      name: enquiry.name,
      company: enquiry.company,
      email: enquiry.email.toLowerCase(),
      phone: enquiry.phone,
      consent: enquiry.consent,
    })
    .select("id")
    .single();

  if (error || !data) {
    console.error("Enquiry persistence failed", { code: error?.code });
    return errorResponse(
      "We could not save the enquiry safely. No confirmation has been sent; please try again or email us.",
      500,
    );
  }

  try {
    const emailResult = await sendEnquiryEmails(enquiry, data.id);
    if (emailResult.configured && !emailResult.delivered) {
      console.error("Enquiry stored but one or more transactional emails failed", { enquiryId: data.id });
    }
  } catch {
    console.error("Enquiry stored but transactional email could not be attempted", { enquiryId: data.id });
  }

  return NextResponse.json(
    { ok: true, reference: data.id.slice(0, 8) },
    { status: 201, headers: noStoreHeaders },
  );
}
