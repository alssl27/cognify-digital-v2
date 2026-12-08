// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/enquiries/route";

const services = vi.hoisted(() => ({
  createAdminClient: vi.fn(),
  getRateLimitSalt: vi.fn(),
  requestIdentifier: vi.fn(),
  checkEnquiryRateLimit: vi.fn(),
  sendEnquiryEmails: vi.fn(),
  insert: vi.fn(),
  select: vi.fn(),
  single: vi.fn(),
}));

vi.mock("@/lib/supabase/admin", () => ({ createAdminClient: services.createAdminClient }));
vi.mock("@/lib/env", () => ({ getRateLimitSalt: services.getRateLimitSalt }));
vi.mock("@/lib/rate-limit", () => ({
  requestIdentifier: services.requestIdentifier,
  checkEnquiryRateLimit: services.checkEnquiryRateLimit,
}));
vi.mock("@/lib/enquiry-email", () => ({ sendEnquiryEmails: services.sendEnquiryEmails }));

const endpoint = "http://localhost:3000/api/enquiries";
const enquiryId = "b8bb9e8f-91b1-4cc4-881c-27b6e12d67b9";
const enquiry = {
  projectType: "website",
  goals: "Make it easier to submit a project enquiry.",
  features: ["Bookings or enquiries"],
  budget: "under-5k",
  timescale: "flexible",
  name: "Preview Tester",
  email: "Preview@example.com",
  consent: true,
};

function request(payload: unknown) {
  return new Request(endpoint, {
    method: "POST",
    headers: { Origin: "http://localhost:3000", "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

beforeEach(() => {
  vi.resetAllMocks();
  services.createAdminClient.mockReturnValue({ from: () => ({ insert: services.insert }) });
  services.getRateLimitSalt.mockReturnValue("test-only");
  services.checkEnquiryRateLimit.mockResolvedValue({
    allowed: true,
    retryAfterSeconds: 0,
    source: "database",
  });
  services.insert.mockReturnValue({ select: services.select });
  services.select.mockReturnValue({ single: services.single });
  services.single.mockResolvedValue({ data: { id: enquiryId }, error: null });
  services.sendEnquiryEmails.mockResolvedValue({ configured: true, delivered: true });
});

afterEach(() => vi.restoreAllMocks());

describe("enquiry submission", () => {
  it("enforces the body limit before accessing the database even without a size header", async () => {
    const oversized = request({ goals: "é".repeat(16_384) });
    expect(oversized.headers.has("content-length")).toBe(false);
    expect((await POST(oversized)).status).toBe(413);
    expect(services.createAdminClient).not.toHaveBeenCalled();
  });

  it("acknowledges the honeypot without saving or sending email", async () => {
    expect((await POST(request({ ...enquiry, website: "example.com" }))).status).toBe(202);
    expect(services.insert).not.toHaveBeenCalled();
    expect(services.sendEnquiryEmails).not.toHaveBeenCalled();
  });

  it("returns a retry delay when the database rate limit denies the request", async () => {
    services.checkEnquiryRateLimit.mockResolvedValue({
      allowed: false,
      retryAfterSeconds: 60,
      source: "database",
    });
    const response = await POST(request(enquiry));
    expect(response.status).toBe(429);
    expect(response.headers.get("retry-after")).toBe("60");
    expect(services.insert).not.toHaveBeenCalled();
  });

  it("does not send a confirmation when the database rejects the enquiry", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    services.single.mockResolvedValue({ data: null, error: { code: "42501" } });
    expect((await POST(request(enquiry))).status).toBe(500);
    expect(services.sendEnquiryEmails).not.toHaveBeenCalled();
  });

  it("returns the stored reference even when email delivery throws", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    services.sendEnquiryEmails.mockRejectedValue(new Error("Provider unavailable"));
    const response = await POST(request(enquiry));

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ ok: true, reference: enquiryId.slice(0, 8) });
    expect(services.insert).toHaveBeenCalledWith(expect.objectContaining({
      project_type: "website",
      email: "preview@example.com",
    }));
    expect(services.sendEnquiryEmails).toHaveBeenCalledWith(expect.objectContaining(enquiry), enquiryId);
  });
});
