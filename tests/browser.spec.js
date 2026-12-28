const { test, expect } = require('@playwright/test');

async function enterGame(page) {
  await page.goto('/');
  const firstRegion = page.locator('#regions .region').first();
  await expect(firstRegion).toBeVisible();
  await firstRegion.click();
  const firstCountry = page.locator('#countries .country').first();
  await expect(firstCountry).toBeVisible();
  const countryName = await firstCountry.textContent();
  await firstCountry.click();
  await page.locator('#confirm').click();
  await expect(page.locator('.province-view')).toHaveCount(5);
  return countryName.trim();
}

test('country selection opens the five-province management screen', async ({ page }) => {
  const country = await enterGame(page);
  await expect(page.locator('h1.heading')).toContainText(country);
  await expect(page.locator('#transferArmy')).toBeVisible();
  await expect(page.locator('#startConquest')).toBeVisible();
  await expect(page.locator('#launchAir')).toBeVisible();
  await expect(page.locator('#changeCountry')).toBeVisible();
});

test('military capacity controls respond to input', async ({ page }) => {
  await enterGame(page);
  await page.locator('#mil-soldier').fill('120');
  await expect(page.locator('#militaryUsed')).toHaveText('۱۲۰');
  await expect(page.locator('#militaryFree')).toHaveText('۴٬۸۸۰');
});

test('selected country persists after reload', async ({ page }) => {
  const country = await enterGame(page);
  await page.reload();
  await expect(page.locator('h1.heading')).toContainText(country);
  await expect(page.locator('.province-view')).toHaveCount(5);
});

test('mobile viewport has no horizontal page overflow', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await enterGame(page);
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth
  }));
  expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport);
  await expect(page.locator('#transferArmy')).toBeVisible();
});
