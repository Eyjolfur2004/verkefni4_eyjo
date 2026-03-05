import { test, expect } from "@playwright/test";

// Example test
test("should navigate to index page and have correct title", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Todo App");
});

// TODO: Add your E2E tests here
