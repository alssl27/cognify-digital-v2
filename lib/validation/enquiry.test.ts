import { describe, expect, it } from "vitest";
import { enquirySchema } from "./enquiry";

const validEnquiry = {
  projectType: "website",
  goals: "Create a clearer website journey for our UK customers.",
  features: ["Bookings or enquiries"],
  featureDetails: "",
  budget: "5k-10k",
  timescale: "3-6-months",
  name: "Alex Morgan",
  company: "Example Ltd",
  email: "alex@example.com",
  phone: "",
  consent: true,
  website: "",
} as const;

describe("enquirySchema", () => {
  it("accepts a complete six-stage enquiry", () => {
    expect(enquirySchema.safeParse(validEnquiry).success).toBe(true);
  });

  it("rejects a populated honeypot", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, website: "spam.example" }).success).toBe(false);
  });

  it("requires explicit contact consent", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, consent: false }).success).toBe(false);
  });
});
