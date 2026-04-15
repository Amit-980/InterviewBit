import { test, expect } from '@playwright/test';

test('Go to AI & ML from Services', async ({ page }) => {

  await page.goto('https://www.wissen.com/');

  const industries = page.getByRole('button', { name: 'Industries' });
  await page.mouse.move(0, 0);
  await industries.hover();
  await page.waitForTimeout(2000);

  const products = page.getByRole('button', { name: 'Products' });
  await page.mouse.move(0, 0);
  await products.hover();
  await page.waitForTimeout(2000);

   const insights = page.getByRole('button', { name: 'Insights' });
  await page.mouse.move(0, 0);
  await insights.hover();
  await page.waitForTimeout(2000);

  const contactUs = page.getByRole('button', { name: 'Contact Us' });
  await page.mouse.move(0, 0);
  await contactUs.hover();
  await page.waitForTimeout(2000);

  const aboutUs = page.getByRole('button', { name: 'About Us' });
  await page.mouse.move(0, 0);
  await aboutUs.hover();
  await page.waitForTimeout(2000);
  
  const services = page.getByRole('button', { name: 'Services' });
  await services.hover();

  const dropdown = page.locator('.w-dropdown-list:visible');

  const aiMl = dropdown.getByRole('link', { name: 'AI & ML' });

  await expect(aiMl).toBeVisible();
  await aiMl.click();

  await expect(page).toHaveURL(/artificial-intelligence-machine-learning/);






 const careersMenu = page.getByRole('button', { name: 'Careers' });
await careersMenu.hover();

const dropdown2 = page.locator('.w-dropdown-list:visible');

const oppInfotech = dropdown2.getByRole('link', { 
  name: 'Opportunities at Wissen Infotech',
  exact: true
});

await expect(oppInfotech).toBeVisible();

await Promise.all([
  page.waitForURL(/jobs\.wissen\.com/),
  oppInfotech.click()
]);

await expect(page).toHaveURL(/jobs\.wissen\.com/);


const keywordInput = page.locator('text=Search by Keyword').locator('xpath=following::input[1]');

await expect(keywordInput).toBeVisible();
await keywordInput.fill('QA Engineer');


const locationInput = page.locator('text=Search by Location').locator('xpath=following::input[1]');

await expect(locationInput).toBeVisible();
await locationInput.fill('Bangalore');





await page.getByRole('button', { name: 'Search Jobs' }).click();
await page.waitForTimeout(3000);
await page.getByRole('button', { name: 'Create Alert' }).first().click();

await page.waitForTimeout(4000);



const emailInput = page.getByLabel('Email Address');
await expect(emailInput).toBeVisible();
await emailInput.fill('test@example.com');
await page.waitForTimeout(3000);

const passwordInput = page.getByLabel('Password');
await expect(passwordInput).toBeVisible();
await passwordInput.fill('Test@123');

//await page.waitForTimeout(3000);

const signInBtn = page.getByRole('button', { name: 'Sign In' });
await expect(signInBtn).toBeVisible();
await signInBtn.click();



















await page.pause();

});
