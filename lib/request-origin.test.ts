import { describe, expect, it } from "vitest";
import { hasAllowedOrigin } from "./request-origin";

describe("hasAllowedOrigin", () => {
  it("accepts the request URL origin", () => {
    const request = new Request("https://preview.example/api/enquiries", {
      headers: { origin: "https://preview.example" },
    });
    expect(hasAllowedOrigin(request, "https://www.cognifydigital.uk")).toBe(true);
  });

  it("accepts the configured production origin", () => {
    const request = new Request("https://preview.example/api/enquiries", {
      headers: { origin: "https://www.cognifydigital.uk" },
    });
    expect(hasAllowedOrigin(request, "https://www.cognifydigital.uk")).toBe(true);
  });

  it("rejects missing and cross-origin requests", () => {
    expect(hasAllowedOrigin(new Request("https://preview.example/api/enquiries"))).toBe(false);
    const crossOrigin = new Request("https://preview.example/api/enquiries", {
      headers: { origin: "https://attacker.example" },
    });
    expect(hasAllowedOrigin(crossOrigin, "https://www.cognifydigital.uk")).toBe(false);
  });
});
