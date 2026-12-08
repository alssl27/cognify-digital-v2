// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendEnquiryEmails } from "./enquiry-email";
import type { EnquiryInput } from "./validation/enquiry";

const provider = vi.hoisted(() => ({
  construct: vi.fn(),
  send: vi.fn(),
  config: {
    apiKey: "re_test_synthetic_only",
    fromEmail: "Cognify Digital <no-reply@example.test>",
    notificationEmail: "enquiries@example.test",
  },
}));

vi.mock("server-only", () => ({}));

vi.mock("resend", () => ({
  Resend: class MockResend {
    emails = { send: provider.send };

    constructor(apiKey: string) {
      provider.construct(apiKey);
    }
  },
}));

vi.mock("@/lib/env", () => ({
  getResendConfig: () => provider.config,
}));

type SentEmail = {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
};

const reference = "12345678-1234-4234-8234-123456789abc";
const enquiry: EnquiryInput = {
  projectType: "website",
  goals: 'Launch <b>quickly</b> & keep it "safe".',
  features: ['Bookings <svg onload="alert(2)">'],
  featureDetails: "Do not render <script>alert('details')</script>.",
  budget: "5k-10k",
  timescale: "3-6-months",
  name: '<img src=x onerror="alert(1)">',
  company: "Example <script>alert('company')</script>",
  email: "sender@example.test",
  phone: "+44 <unsafe>",
  consent: true,
  website: "",
};

function sentEmail(index: number) {
  const message = provider.send.mock.calls[index]?.[0];
  expect(message).toBeDefined();
  return message as SentEmail;
}

describe("sendEnquiryEmails provider boundary", () => {
  beforeEach(() => {
    provider.construct.mockClear();
    provider.send.mockReset();
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://preview.cognify.test");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("addresses both messages, links the private record and escapes enquiry HTML", async () => {
    provider.send
      .mockResolvedValueOnce({ data: { id: "customer-message" }, error: null })
      .mockResolvedValueOnce({ data: { id: "internal-message" }, error: null });

    await expect(sendEnquiryEmails(enquiry, reference)).resolves.toEqual({
      configured: true,
      delivered: true,
    });

    expect(provider.construct).toHaveBeenCalledWith("re_test_synthetic_only");
    expect(provider.send).toHaveBeenCalledTimes(2);

    const customer = sentEmail(0);
    const internal = sentEmail(1);

    expect(customer).toMatchObject({
      from: provider.config.fromEmail,
      to: enquiry.email,
      subject: "We received your Cognify Digital enquiry (12345678)",
    });
    expect(internal).toMatchObject({
      from: provider.config.fromEmail,
      to: provider.config.notificationEmail,
      replyTo: enquiry.email,
    });
    expect(internal.html).toContain(
      `href="https://preview.cognify.test/admin/enquiries/${reference}"`,
    );
    expect(customer.html).toContain("<strong>Reference:</strong> 12345678");
    expect(customer.text).toContain("Reference: 12345678.");
    expect(customer.text).not.toContain(reference);
    expect(internal.html).toContain(`<strong>Reference:</strong> ${reference}`);
    expect(internal.text).toContain(`New enquiry ${reference}\n`);

    expect(customer.html).toContain(
      "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;",
    );
    expect(internal.html).toContain(
      'Launch &lt;b&gt;quickly&lt;/b&gt; &amp; keep it &quot;safe&quot;.',
    );
    expect(internal.html).toContain(
      "Bookings &lt;svg onload=&quot;alert(2)&quot;&gt;",
    );
    expect(internal.html).toContain(
      "Do not render &lt;script&gt;alert(&#039;details&#039;)&lt;/script&gt;.",
    );
    expect(internal.html).not.toContain(enquiry.goals);
    expect(internal.html).not.toContain(enquiry.featureDetails);
  });

  it("reports a partial provider rejection without throwing", async () => {
    provider.send
      .mockResolvedValueOnce({ data: { id: "customer-message" }, error: null })
      .mockRejectedValueOnce(new Error("synthetic Resend rejection"));

    await expect(sendEnquiryEmails(enquiry, reference)).resolves.toEqual({
      configured: true,
      delivered: false,
    });
    expect(provider.send).toHaveBeenCalledTimes(2);
  });
});
