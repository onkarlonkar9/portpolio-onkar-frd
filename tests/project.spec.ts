import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("App Router marketing routes render", async ({ page }) => {
  const routes = [
    ["/", "Sometimes, being heard makes all the difference."],
    ["/about", "A little about me."],
    ["/services", "A space for honest conversations."],
    ["/approach", "Listen. Understand. Respect."],
    ["/booking", "Let's have a conversation."],
    ["/contact", "Contact Onkar Lonkar"],
    ["/safety", "Safety & Disclaimer"],
    ["/privacy", "Privacy Policy"],
    ["/terms", "Terms and Conditions"],
  ] as const;

  for (const [route, heading] of routes) {
    const response = await page.goto(route);
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
  }
});

test("production security headers and legacy redirects are active", async ({
  page,
  request,
}) => {
  const response = await request.get("/");
  expect(response.headers()["x-content-type-options"]).toBe("nosniff");
  expect(response.headers()["x-frame-options"]).toBe("DENY");
  expect(response.headers()["referrer-policy"]).toBe(
    "strict-origin-when-cross-origin",
  );
  expect(response.headers()["permissions-policy"]).toBe(
    "camera=(), microphone=(), geolocation=()",
  );

  await page.goto(
    "/stitch_webpage_redesign_project/onkar_lonkar_homepage/code.html",
  );
  await expect(page).toHaveURL(/\/$/);
});

test("contact form submits to the API contract", async ({ page }) => {
  let submittedPayload: unknown;

  await page.route("**/api/forms", async (route) => {
    submittedPayload = route.request().postDataJSON();
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ message: "Your message has been sent." }),
    });
  });

  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Test Visitor");
  await page.getByLabel("Email address").fill("visitor@example.com");
  await page.getByLabel("Topic").selectOption("general");
  await page.getByLabel("Message").fill("I would like to ask a general question.");
  await page.getByRole("button", { name: "Send Message" }).click();

  await expect(
    page.locator("main").getByRole("status"),
  ).toContainText("Message submitted");
  expect(submittedPayload).toMatchObject({
    type: "contact",
    name: "Test Visitor",
    email: "visitor@example.com",
    subject: "general",
  });
});

test("booking form submits to the API contract", async ({ page }) => {
  let submittedPayload: unknown;

  await page.route("**/api/forms", async (route) => {
    submittedPayload = route.request().postDataJSON();
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ message: "Request received." }),
    });
  });

  await page.goto("/booking");
  await page.getByLabel("Preferred name").fill("Test Visitor");
  await page.getByLabel("Email address").fill("visitor@example.com");
  await page.getByLabel("Conversation type").selectOption("friendly");
  await page.getByLabel("Preferred date").fill("2030-01-15");
  await page.getByLabel("Preferred time").selectOption("14:00");
  await page.getByLabel("Voice").check();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Request a Conversation" }).click();

  await expect(
    page.locator("main").getByRole("status"),
  ).toContainText("Request received");
  expect(submittedPayload).toMatchObject({
    type: "booking",
    preferredName: "Test Visitor",
    preferredDate: "2030-01-15",
    preferredTime: "14:00",
    modePreference: "voice",
    consent: true,
  });
});

test("cookie consent is stored and restored", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByLabel("Cookie consent")).toBeVisible();
  await page.getByRole("button", { name: "Essential only" }).click();
  await expect(page.getByLabel("Cookie consent")).toBeHidden();

  await page.reload();
  await expect(page.getByLabel("Cookie consent")).toBeHidden();
});

test("mobile navigation opens and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const mobileNavigation = page.getByRole("navigation", {
    name: "Mobile navigation",
  });
  await expect(mobileNavigation).toBeVisible();
  await mobileNavigation.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
});

test("App Router pages pass automated accessibility checks", async ({ page }) => {
  const routes = [
    "/",
    "/about",
    "/services",
    "/approach",
    "/booking",
    "/contact",
    "/safety",
    "/privacy",
    "/terms",
  ];

  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(results.violations, `Accessibility violations on ${route}`).toEqual([]);
  }
});

test("form API rejects invalid JSON payloads", async ({ request }) => {
  const response = await request.post("/api/forms", {
    data: { type: "unknown" },
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": "playwright-api-validation",
    },
  });

  expect(response.status()).toBe(400);
});

test("form API applies a per-client rate limit", async ({ request }) => {
  const headers = {
    "Content-Type": "application/json",
    "x-forwarded-for": "playwright-rate-limit",
  };

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await request.post("/api/forms", {
      data: { type: "unknown" },
      headers,
    });
    expect(response.status()).toBe(400);
  }

  const blocked = await request.post("/api/forms", {
    data: { type: "unknown" },
    headers,
  });
  expect(blocked.status()).toBe(429);
  expect(blocked.headers()["retry-after"]).toBe("600");
});
