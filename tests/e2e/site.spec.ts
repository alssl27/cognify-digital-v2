import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const publicRoutes = [
  "/",
  "/services",
  "/services/website-design-development",
  "/portfolio",
  "/portfolio/cognify-crm",
  "/about",
  "/insights",
  "/contact",
  "/privacy",
  "/cookies",
];

test.describe("public routes", () => {
  for (const route of publicRoutes) {
    test(`${route} renders a single page heading`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.ok()).toBe(true);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.locator("main#main-content")).toBeVisible();
    });
  }
});

test("mobile navigation opens, traps the experience and routes correctly", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Reject", exact: true }).click();
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  const navigation = page.getByRole("dialog", { name: "Mobile navigation" });
  await expect(navigation).toBeVisible();
  await navigation.getByRole("link", { name: "Services", exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Technology built");
});

test("enquiry completes all six stages with a mocked safe response", async ({ page }) => {
  await page.route("**/api/enquiries", async (route) => {
    await route.fulfill({ status: 201, json: { ok: true, reference: "ab12cd34" } });
  });
  await page.goto("/contact");
  await page.getByRole("button", { name: "Reject", exact: true }).click();
  await page.getByLabel("Website design & development").check();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("Project goals").fill("Replace our fragmented enquiry process with one clear journey.");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("Bookings or enquiries").check();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("£5,000–£10,000").check();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("Within 3–6 months").check();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("Name").fill("Alex Morgan");
  await page.getByLabel("Email").fill("alex@example.com");
  await page.getByLabel(/I agree that Cognify Digital/).check();
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("heading", { name: "Thank you for sharing your project." })).toBeVisible();
  await expect(page.getByText("ab12cd34", { exact: true })).toBeVisible();
});

test("analytics is not requested before consent", async ({ page }) => {
  const analyticsRequests: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("googletagmanager.com") || request.url().includes("google-analytics.com")) {
      analyticsRequests.push(request.url());
    }
  });
  await page.goto("/");
  await page.waitForTimeout(400);
  expect(analyticsRequests).toEqual([]);
  await page.getByRole("button", { name: "Reject", exact: true }).click();
  await page.reload();
  await page.waitForTimeout(300);
  expect(analyticsRequests).toEqual([]);
});

test("reduced motion keeps reveal content fully visible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const heading = page.getByRole("heading", { name: "The right technology, shaped into one useful experience." });
  await expect(heading).toBeAttached();
  await expect.poll(() => heading.evaluate((element) => {
    let current: Element | null = element;
    while (current) {
      if (Number.parseFloat(getComputedStyle(current).opacity) < 1) return false;
      current = current.parentElement;
    }
    return true;
  })).toBe(true);
});

for (const route of ["/", "/services", "/portfolio", "/contact"]) {
  test(`${route} has no automatically detectable WCAG A/AA violations`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
}
