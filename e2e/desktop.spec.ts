import { test, expect } from "@playwright/test";

// Skip the boot splash before assertions.
async function skipBoot(page: import("@playwright/test").Page) {
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem("y2k-booted-v1", "1");
    } catch {}
  });
}

test.describe("Y2K desktop portfolio", () => {
  test("home boots and shows the welcome window", async ({ page }) => {
    await skipBoot(page);
    await page.goto("/");
    await expect(page.getByText("UjjwalOS 2000")).toBeVisible();
  });

  test("each window opens by direct URL", async ({ page }) => {
    await skipBoot(page);
    const cases: [string, RegExp | string][] = [
      ["/profile", "SKILLS.INI"],
      ["/work", /object\(s\)/],
      ["/work/mice", "MICE"],
      ["/stuff", "side projects"],
      ["/internet", "FAVOURITES"],
      ["/bin", "Reason for deletion"],
      ["/guestbook", "souls"],
    ];
    for (const [route, needle] of cases) {
      await page.goto(route);
      await expect(page.getByText(needle).first()).toBeVisible();
    }
  });

  test("clicking a desktop icon navigates", async ({ page }) => {
    await skipBoot(page);
    await page.goto("/");
    await page.getByRole("link", { name: "My Profile" }).first().click();
    await expect(page).toHaveURL(/\/profile$/);
    await expect(page.getByText("SKILLS.INI")).toBeVisible();
  });

  test("guestbook: build a card, publish, appears on wall, delete own card", async ({ page }) => {
    await skipBoot(page);
    await page.goto("/guestbook");
    // seeded souls render
    await expect(page.getByText("souls").first()).toBeVisible();

    // go to builder
    await page.getByRole("button", { name: /Sign the wall/ }).click();
    const uname = `xXxE2E_${Date.now().toString().slice(-6)}xXx`;
    await page.getByPlaceholder("xXxYourNameHerexXx").fill(uname);
    await page.getByPlaceholder("type ur mood...").fill("testing");
    await page.getByRole("button", { name: /Create profile/ }).click();

    // back on the wall, our card is present
    await expect(page.getByText(uname).first()).toBeVisible({ timeout: 10_000 });

    // open it and delete
    await page.getByText(uname).first().click();
    await page.getByRole("button", { name: /Delete my profile/ }).click();
    await expect(page.getByText(uname)).toHaveCount(0, { timeout: 10_000 });
  });

  test("cannot delete a seeded card (no delete control)", async ({ page }) => {
    await skipBoot(page);
    await page.goto("/guestbook");
    await page.getByText("xXxDarkAngelxXx").first().click();
    await expect(page.getByText("xXxDarkAngelxXx").first()).toBeVisible();
    await expect(page.getByRole("button", { name: /Delete my profile/ })).toHaveCount(0);
  });
});
