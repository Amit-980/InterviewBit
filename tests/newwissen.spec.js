import { test, expect } from '@playwright/test';

test('End-to-End: Services → Careers → Job Search → Login', async ({ page }) => {

  await page.goto('https://www.wissen.com/');


const industries = page.getByRole('button', { name: 'Industries' });
  await page.mouse.move(0, 0);
  await industries.hover();
  await page.waitForTimeout(2000);
    //await expect(industries).toBeVisible();


  const products = page.getByRole('button', { name: 'Products' });
  await page.mouse.move(0, 0);
  await products.hover();
  await page.waitForTimeout(2000);
    //await expect(products).toBeVisible();


   const insights = page.getByRole('button', { name: 'Insights' });
  await page.mouse.move(0, 0);
  await insights.hover();
  await page.waitForTimeout(2000);

    //await expect(insights).toBeVisible();


  const contactUs = page.getByRole('button', { name: 'Contact Us' });
  await page.mouse.move(0, 0);
  await contactUs.hover();
  await page.waitForTimeout(2000);
   //await expect(contactUs).toBeVisible();


  const aboutUs = page.getByRole('button', { name: 'About Us' });
  await page.mouse.move(0, 0);
  await aboutUs.hover();
  await page.waitForTimeout(2000);
    //await expect(aboutUs).toBeVisible();

  await page.getByRole('button', { name: 'Services' }).hover();

  const servicesDropdown = page.locator('.w-dropdown-list:visible');
  const aiMlLink = servicesDropdown.getByRole('link', { name: 'AI & ML' });

  await expect(aiMlLink).toBeVisible();
  await aiMlLink.click();

  await expect(page).toHaveURL(/artificial-intelligence-machine-learning/);

  await page.getByRole('button', { name: 'Careers' }).hover();

  const careersDropdown = page.locator('.w-dropdown-list:visible');
  const oppInfotech = careersDropdown.getByRole('link', {
    name: 'Opportunities at Wissen Infotech',
    exact: true
  });

  await expect(oppInfotech).toBeVisible();

  await Promise.all([
    page.waitForURL(/jobs\.wissen\.com/),
    oppInfotech.click()
  ]);

  await expect(page).toHaveURL(/jobs\.wissen\.com/);

  const keywordInput = page.getByLabel('Search by Keyword');
  const locationInput = page.getByLabel('Search by Location');

  await expect(keywordInput).toBeVisible();
  await keywordInput.fill('QA Engineer');

  await expect(locationInput).toBeVisible();
  await locationInput.fill('Bangalore');

  await page.getByRole('button', { name: 'Search Jobs' }).click();

  await page.waitForLoadState('networkidle');

  const createAlertBtn = page.getByRole('button', { name: 'Create Alert' }).first();
  await expect(createAlertBtn).toBeVisible();
  await createAlertBtn.click();

  const emailInput = page.getByLabel('Email Address');
  const passwordInput = page.getByLabel('Password');

  await expect(emailInput).toBeVisible();
  await emailInput.fill('test@example.com');
  await page.waitForTimeout(2000);

  await expect(passwordInput).toBeVisible();
  await passwordInput.fill('Test@123');
    await page.waitForTimeout(2000);


  const signInBtn = page.getByRole('button', { name: 'Sign In' });
  await expect(signInBtn).toBeVisible();
  await signInBtn.click();

  
await page.pause()
});